from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import date,datetime
class BookingCreate(BaseModel):
    room_id:UUID
    check_in_date:date
    check_out_date:Optional[date]=None
    monthly_rent:float
class BookingOut(BaseModel):
    id:UUID
    tenant_id:UUID
    room_id:UUID
    check_in_date:date
    check_out_date:Optional[date]
    monthly_rent:float
    booking_status:str
    payment_status:str
    created_at:datetime
    class Config:
        from_attributes=True
