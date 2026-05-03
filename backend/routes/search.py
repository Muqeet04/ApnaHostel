from fastapi import APIRouter,Depends,Query
from sqlalchemy.orm import Session
from database import get_db
from models.room import Room
from models.hostel import Hostel
from typing import Optional,List
from core.search_engine import filter_rooms,search_by_location,sort_by_key
router=APIRouter(prefix="/api/search",tags=["search"])
@router.get("")
def search_rooms(
    city:Optional[str]=None,
    lat:Optional[float]=None,
    lon:Optional[float]=None,
    radius:Optional[float]=10.0,
    price_min:Optional[float]=None,
    price_max:Optional[float]=None,
    gender_type:Optional[str]=None,
    is_ac:Optional[bool]=None,
    sort_by:Optional[str]="price",
    db:Session=Depends(get_db)
):
    hostels=db.query(Hostel).filter(Hostel.verification_status=="verified").all()
    hostel_map={}
    i=0
    while i<len(hostels):
        hostel_map[str(hostels[i].id)]=hostels[i]
        i+=1
    rooms=db.query(Room).filter(Room.hostel_id.in_([h.id for h in hostels]),Room.status!="maintenance").all()
    combined=[]
    i=0
    while i<len(rooms):
        r=rooms[i]
        h=hostel_map.get(str(r.hostel_id))
        if h:
            combined.append({
                "id":str(r.id),"hostel_id":str(r.hostel_id),"room_number":r.room_number,
                "capacity":r.capacity,"occupancy":r.occupancy,"price_per_month":float(r.price_per_month),
                "is_ac":r.is_ac,"room_images":r.room_images or [],"status":r.status,
                "hostel_name":h.name,"city":h.city,"address":h.address,
                "gender_type":h.gender_type,"latitude":h.latitude,"longitude":h.longitude,
                "amenities":h.amenities or [],"verification_status":h.verification_status
            })
        i+=1
    if city or (lat is not None and lon is not None):
        combined=search_by_location(combined,lat=lat,lon=lon,city=city,radius_km=radius)
    combined=filter_rooms(combined,price_min=price_min,price_max=price_max,is_ac=is_ac,gender_type=gender_type)
    if sort_by=="price":
        combined=sort_by_key(combined,key=lambda x:x["price_per_month"])
    elif sort_by=="distance" and lat is not None:
        combined=sort_by_key(combined,key=lambda x:x.get("distance_km",9999))
    return {"count":len(combined),"results":combined}
