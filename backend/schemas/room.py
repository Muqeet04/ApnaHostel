from pydantic import BaseModel
from typing import Optional,List
from uuid import UUID
class RoomCreate(BaseModel):
    hostel_id:UUID
    room_number:str
    capacity:int
    price_per_month:float
    is_ac:bool=False
    status:str="available"
class RoomUpdate(BaseModel):
    room_number:Optional[str]=None
    capacity:Optional[int]=None
    price_per_month:Optional[float]=None
    is_ac:Optional[bool]=None
    status:Optional[str]=None
class RoomOut(BaseModel):
    id:UUID
    hostel_id:UUID
    room_number:str
    capacity:int
    occupancy:int
    price_per_month:float
    is_ac:bool
    room_images:Optional[List[str]]
    status:str
    class Config:
        from_attributes=True
