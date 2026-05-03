from fastapi import APIRouter,Depends,Query
from sqlalchemy.orm import Session
from database import get_db
from models.booking import Booking
from models.room import Room
from models.hostel import Hostel
from models.user import User
from services.auth_service import require_role
from core.analytics_engine import calculate_monthly_revenue,calculate_occupancy_rate,revenue_by_hostel
from typing import Optional
from datetime import datetime
router=APIRouter(prefix="/api/analytics",tags=["analytics"])
@router.get("/revenue")
def get_revenue(
    month:Optional[int]=None,
    year:Optional[int]=None,
    db:Session=Depends(get_db),
    current_user:User=Depends(require_role("owner","admin"))
):
    if month is None:
        month=datetime.utcnow().month
    if year is None:
        year=datetime.utcnow().year
    hostels=db.query(Hostel).filter(Hostel.owner_id==current_user.id).all()
    hostel_ids=[h.id for h in hostels]
    rooms=db.query(Room).filter(Room.hostel_id.in_(hostel_ids)).all()
    room_ids=[r.id for r in rooms]
    bookings=db.query(Booking).filter(Booking.room_id.in_(room_ids)).all()
    booking_dicts=[]
    i=0
    while i<len(bookings):
        b=bookings[i]
        booking_dicts.append({"room_id":str(b.room_id),"monthly_rent":float(b.monthly_rent),"booking_status":b.booking_status,"check_in_date":b.check_in_date,"check_out_date":b.check_out_date})
        i+=1
    room_dicts=[]
    room_hostel_map={}
    i=0
    while i<len(rooms):
        r=rooms[i]
        room_dicts.append({"status":r.status,"occupancy":r.occupancy,"capacity":r.capacity})
        room_hostel_map[str(r.id)]=str(r.hostel_id)
        i+=1
    total_revenue=calculate_monthly_revenue(booking_dicts,month,year)
    occupancy=calculate_occupancy_rate(room_dicts)
    by_hostel=revenue_by_hostel(booking_dicts,room_hostel_map)
    hostel_breakdown=[]
    i=0
    while i<len(hostels):
        h=hostels[i]
        h_rooms=[r for r in rooms if r.hostel_id==h.id]
        h_room_dicts=[{"status":r.status,"occupancy":r.occupancy,"capacity":r.capacity} for r in h_rooms]
        hostel_breakdown.append({
            "hostel_id":str(h.id),"hostel_name":h.name,
            "revenue":by_hostel.get(str(h.id),0),
            "occupancy":calculate_occupancy_rate(h_room_dicts),
            "total_rooms":len(h_rooms)
        })
        i+=1
    return {
        "month":month,"year":year,
        "total_revenue":total_revenue,
        "overall_occupancy":occupancy,
        "total_rooms":len(rooms),
        "hostel_breakdown":hostel_breakdown
    }
