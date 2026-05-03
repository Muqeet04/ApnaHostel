from fastapi import APIRouter,Depends,HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.booking import Booking
from models.room import Room
from models.user import User
from schemas.booking import BookingCreate,BookingOut
from services.auth_service import get_current_user,require_role
from typing import List
router=APIRouter(prefix="/api/bookings",tags=["bookings"])
@router.post("",response_model=BookingOut)
def create_booking(data:BookingCreate,db:Session=Depends(get_db),current_user:User=Depends(require_role("tenant"))):
    room=db.query(Room).filter(Room.id==data.room_id).first()
    if not room:
        raise HTTPException(status_code=404,detail="Room not found")
    if room.status!="available":
        raise HTTPException(status_code=400,detail="Room not available")
    if room.occupancy>=room.capacity:
        raise HTTPException(status_code=400,detail="Room at full capacity")
    booking=Booking(tenant_id=current_user.id,room_id=data.room_id,check_in_date=data.check_in_date,check_out_date=data.check_out_date,monthly_rent=data.monthly_rent)
    db.add(booking)
    room.occupancy+=1
    if room.occupancy>=room.capacity:
        room.status="full"
    db.commit()
    db.refresh(booking)
    return booking
@router.get("",response_model=List[BookingOut])
def list_bookings(db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    if current_user.role=="tenant":
        return db.query(Booking).filter(Booking.tenant_id==current_user.id).order_by(Booking.created_at.desc()).all()
    if current_user.role=="owner":
        from models.hostel import Hostel
        hostel_ids=[h.id for h in db.query(Hostel).filter(Hostel.owner_id==current_user.id).all()]
        room_ids=[r.id for r in db.query(Room).filter(Room.hostel_id.in_(hostel_ids)).all()]
        return db.query(Booking).filter(Booking.room_id.in_(room_ids)).order_by(Booking.created_at.desc()).all()
    return db.query(Booking).order_by(Booking.created_at.desc()).all()
@router.patch("/{booking_id}/cancel",response_model=BookingOut)
def cancel_booking(booking_id:str,db:Session=Depends(get_db),current_user:User=Depends(get_current_user)):
    booking=db.query(Booking).filter(Booking.id==booking_id).first()
    if not booking:
        raise HTTPException(status_code=404,detail="Booking not found")
    if current_user.role=="tenant" and booking.tenant_id!=current_user.id:
        raise HTTPException(status_code=403,detail="Not your booking")
    if booking.booking_status=="cancelled":
        raise HTTPException(status_code=400,detail="Already cancelled")
    booking.booking_status="cancelled"
    room=db.query(Room).filter(Room.id==booking.room_id).first()
    if room:
        room.occupancy=max(0,room.occupancy-1)
        if room.status=="full":
            room.status="available"
    db.commit()
    db.refresh(booking)
    return booking
@router.patch("/{booking_id}/confirm",response_model=BookingOut)
def confirm_booking(booking_id:str,db:Session=Depends(get_db),current_user:User=Depends(require_role("owner","admin"))):
    booking=db.query(Booking).filter(Booking.id==booking_id).first()
    if not booking:
        raise HTTPException(status_code=404,detail="Booking not found")
    booking.booking_status="confirmed"
    db.commit()
    db.refresh(booking)
    return booking
