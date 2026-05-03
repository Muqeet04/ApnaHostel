from fastapi import APIRouter,Depends,HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.hostel import Hostel
from models.user import User
from schemas.hostel import HostelCreate,HostelUpdate,HostelOut
from services.auth_service import get_current_user,require_role
from services.verification import transition_hostel_status
from typing import List
router=APIRouter(prefix="/api/hostels",tags=["hostels"])
@router.post("",response_model=HostelOut)
def create_hostel(data:HostelCreate,db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    hostel=Hostel(owner_id=current_user.id,name=data.name,address=data.address,city=data.city,latitude=data.latitude,longitude=data.longitude,gender_type=data.gender_type,description=data.description,amenities=data.amenities,verification_status="pending")
    db.add(hostel)
    db.commit()
    db.refresh(hostel)
    return hostel
@router.get("",response_model=List[HostelOut])
def list_hostels(db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    if current_user.role=="owner":
        return db.query(Hostel).filter(Hostel.owner_id==current_user.id).all()
    return db.query(Hostel).filter(Hostel.verification_status=="verified").all()
@router.get("/{hostel_id}",response_model=HostelOut)
def get_hostel(hostel_id:str,db:Session=Depends(get_db)):
    hostel=db.query(Hostel).filter(Hostel.id==hostel_id).first()
    if not hostel:
        raise HTTPException(status_code=404,detail="Hostel not found")
    return hostel
@router.patch("/{hostel_id}",response_model=HostelOut)
def update_hostel(hostel_id:str,data:HostelUpdate,db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    hostel=db.query(Hostel).filter(Hostel.id==hostel_id,Hostel.owner_id==current_user.id).first()
    if not hostel:
        raise HTTPException(status_code=404,detail="Hostel not found")
    update_data=data.model_dump(exclude_unset=True)
    for k,v in update_data.items():
        setattr(hostel,k,v)
    db.commit()
    db.refresh(hostel)
    return hostel
@router.patch("/{hostel_id}/status")
def update_status(hostel_id:str,new_status:str,db:Session=Depends(get_db),current_user:User=Depends(require_role("admin","owner"))):
    return transition_hostel_status(db,hostel_id,new_status,current_user.id)
