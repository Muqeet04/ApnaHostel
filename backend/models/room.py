import uuid
from sqlalchemy import Column,String,Integer,Numeric,Boolean,Enum,ForeignKey
from sqlalchemy.dialects.postgresql import UUID,JSONB
from database import Base
class Room(Base):
    __tablename__="rooms"
    id=Column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    hostel_id=Column(UUID(as_uuid=True),ForeignKey("hostels.id"),nullable=False)
    room_number=Column(String,nullable=False)
    capacity=Column(Integer,nullable=False)
    occupancy=Column(Integer,default=0)
    price_per_month=Column(Numeric(10,2),nullable=False)
    is_ac=Column(Boolean,default=False)
    room_images=Column(JSONB,default=[])
    status=Column(Enum("available","full","maintenance",name="room_status"),default="available")
