from fastapi import APIRouter,Depends,HTTPException,UploadFile,File
from sqlalchemy.orm import Session
from database import get_db
from models.verification import VerificationRequest
from models.hostel import Hostel
from models.user import User
from schemas.verification import VerificationCreate,VerificationOut
from services.auth_service import get_current_user,require_role
from config import UPLOAD_DIR
from typing import List
import uuid,os,shutil
router=APIRouter(prefix="/api/verification",tags=["verification"])
@router.post("",response_model=VerificationOut)
def create_request(data:VerificationCreate,db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    hostel=db.query(Hostel).filter(Hostel.id==data.hostel_id,Hostel.owner_id==current_user.id).first()
    if not hostel:
        raise HTTPException(status_code=404,detail="Hostel not found")
    vr=VerificationRequest(hostel_id=data.hostel_id,owner_id=current_user.id)
    db.add(vr)
    db.commit()
    db.refresh(vr)
    return vr
@router.post("/{vr_id}/upload-cnic")
async def upload_cnic(vr_id:str,file:UploadFile=File(...),db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    vr=db.query(VerificationRequest).filter(VerificationRequest.id==vr_id,VerificationRequest.owner_id==current_user.id).first()
    if not vr:
        raise HTTPException(status_code=404,detail="Not found")
    ext=file.filename.split(".")[-1] if "." in file.filename else "jpg"
    fname=f"cnic_{uuid.uuid4()}.{ext}"
    fpath=os.path.join(UPLOAD_DIR,fname)
    with open(fpath,"wb") as buf:
        shutil.copyfileobj(file.file,buf)
    vr.cnic_image_url=f"/uploads/{fname}"
    db.commit()
    return {"url":vr.cnic_image_url}
@router.post("/{vr_id}/upload-proof")
async def upload_proof(vr_id:str,file:UploadFile=File(...),db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    vr=db.query(VerificationRequest).filter(VerificationRequest.id==vr_id,VerificationRequest.owner_id==current_user.id).first()
    if not vr:
        raise HTTPException(status_code=404,detail="Not found")
    ext=file.filename.split(".")[-1] if "." in file.filename else "jpg"
    fname=f"proof_{uuid.uuid4()}.{ext}"
    fpath=os.path.join(UPLOAD_DIR,fname)
    with open(fpath,"wb") as buf:
        shutil.copyfileobj(file.file,buf)
    vr.ownership_proof_url=f"/uploads/{fname}"
    db.commit()
    return {"url":vr.ownership_proof_url}
@router.post("/{vr_id}/upload-images")
async def upload_images(vr_id:str,files:List[UploadFile]=File(...),db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    vr=db.query(VerificationRequest).filter(VerificationRequest.id==vr_id,VerificationRequest.owner_id==current_user.id).first()
    if not vr:
        raise HTTPException(status_code=404,detail="Not found")
    imgs=vr.room_images or []
    i=0
    while i<len(files):
        f=files[i]
        ext=f.filename.split(".")[-1] if "." in f.filename else "jpg"
        fname=f"room_{uuid.uuid4()}.{ext}"
        fpath=os.path.join(UPLOAD_DIR,fname)
        with open(fpath,"wb") as buf:
            shutil.copyfileobj(f.file,buf)
        imgs.append(f"/uploads/{fname}")
        i+=1
    vr.room_images=imgs
    db.commit()
    return {"urls":imgs}
@router.get("",response_model=List[VerificationOut])
def list_requests(db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    if current_user.role=="owner":
        return db.query(VerificationRequest).filter(VerificationRequest.owner_id==current_user.id).all()
    return db.query(VerificationRequest).all()
