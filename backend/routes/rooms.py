from fastapi import APIRouter,Depends,HTTPException,UploadFile,File
from sqlalchemy.orm import Session
from database import get_db
from models.room import Room
from models.hostel import Hostel
from models.user import User
from schemas.room import RoomCreate,RoomUpdate,RoomOut
from services.auth_service import get_current_user,require_role
from services.verification import can_list_rooms
from config import UPLOAD_DIR
from typing import List
import uuid,os,shutil
router=APIRouter(prefix="/api/rooms",tags=["rooms"])
@router.post("",response_model=RoomOut)
def create_room(data:RoomCreate,db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    hostel=db.query(Hostel).filter(Hostel.id==data.hostel_id,Hostel.owner_id==current_user.id).first()
    if not hostel:
        raise HTTPException(status_code=404,detail="Hostel not found")
    if not can_list_rooms(hostel):
        raise HTTPException(status_code=403,detail="Hostel must be verified before adding rooms")
    room=Room(hostel_id=data.hostel_id,room_number=data.room_number,capacity=data.capacity,price_per_month=data.price_per_month,is_ac=data.is_ac,status=data.status)
    db.add(room)
    db.commit()
    db.refresh(room)
    return room
@router.get("/hostel/{hostel_id}",response_model=List[RoomOut])
def list_rooms(hostel_id:str,db:Session=Depends(get_db)):
    return db.query(Room).filter(Room.hostel_id==hostel_id).all()
@router.get("/{room_id}",response_model=RoomOut)
def get_room(room_id:str,db:Session=Depends(get_db)):
    room=db.query(Room).filter(Room.id==room_id).first()
    if not room:
        raise HTTPException(status_code=404,detail="Room not found")
    return room
@router.patch("/{room_id}",response_model=RoomOut)
def update_room(room_id:str,data:RoomUpdate,db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    room=db.query(Room).filter(Room.id==room_id).first()
    if not room:
        raise HTTPException(status_code=404,detail="Room not found")
    hostel=db.query(Hostel).filter(Hostel.id==room.hostel_id,Hostel.owner_id==current_user.id).first()
    if not hostel:
        raise HTTPException(status_code=403,detail="Not your hostel")
    update_data=data.model_dump(exclude_unset=True)
    for k,v in update_data.items():
        setattr(room,k,v)
    db.commit()
    db.refresh(room)
    return room
@router.post("/{room_id}/images",response_model=RoomOut)
async def upload_room_images(room_id:str,files:List[UploadFile]=File(...),db:Session=Depends(get_db),current_user:User=Depends(require_role("owner"))):
    room=db.query(Room).filter(Room.id==room_id).first()
    if not room:
        raise HTTPException(status_code=404,detail="Room not found")
    hostel=db.query(Hostel).filter(Hostel.id==room.hostel_id,Hostel.owner_id==current_user.id).first()
    if not hostel:
        raise HTTPException(status_code=403,detail="Not your hostel")
    images=room.room_images or []
    i=0
    while i<len(files):
        f=files[i]
        ext=f.filename.split(".")[-1] if "." in f.filename else "jpg"
        fname=f"{uuid.uuid4()}.{ext}"
        fpath=os.path.join(UPLOAD_DIR,fname)
        with open(fpath,"wb") as buf:
            shutil.copyfileobj(f.file,buf)
        images.append(f"/uploads/{fname}")
        i+=1
    room.room_images=images
    db.commit()
    db.refresh(room)
    return room
