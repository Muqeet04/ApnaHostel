from fastapi import APIRouter,Depends,HTTPException,status
from sqlalchemy.orm import Session
from database import get_db
from models.user import User
from schemas import UserRegister,UserLogin,UserOut,Token
from services.auth_service import hash_password,verify_password,create_access_token,get_current_user
router=APIRouter(prefix="/api/auth",tags=["auth"])
@router.post("/register",response_model=Token)
def register(data:UserRegister,db:Session=Depends(get_db)):
    existing=db.query(User).filter(User.email==data.email).first()
    if existing:
        raise HTTPException(status_code=400,detail="Email already registered")
    if data.cnic_number:
        cnic_exists=db.query(User).filter(User.cnic_number==data.cnic_number).first()
        if cnic_exists:
            raise HTTPException(status_code=400,detail="CNIC already registered")
    user=User(email=data.email,password_hash=hash_password(data.password),full_name=data.full_name,phone_number=data.phone_number,role=data.role,profile_type=data.profile_type,cnic_number=data.cnic_number)
    db.add(user)
    db.commit()
    db.refresh(user)
    token=create_access_token({"sub":str(user.id),"role":user.role})
    return Token(access_token=token,user=UserOut.model_validate(user))
@router.post("/login",response_model=Token)
def login(data:UserLogin,db:Session=Depends(get_db)):
    user=db.query(User).filter(User.email==data.email).first()
    if not user or not verify_password(data.password,user.password_hash):
        raise HTTPException(status_code=401,detail="Invalid credentials")
    token=create_access_token({"sub":str(user.id),"role":user.role})
    return Token(access_token=token,user=UserOut.model_validate(user))
@router.get("/me",response_model=UserOut)
def me(current_user:User=Depends(get_current_user)):
    return current_user
