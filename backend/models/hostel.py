import uuid
from sqlalchemy import Column,String,Float,Text,Enum,DateTime,ForeignKey
from sqlalchemy.dialects.postgresql import UUID,JSONB
from sqlalchemy.sql import func
from database import Base
class Hostel(Base):
    __tablename__="hostels"
    id=Column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    owner_id=Column(UUID(as_uuid=True),ForeignKey("users.id"),nullable=False)
    name=Column(String,nullable=False)
    address=Column(String,nullable=False)
    city=Column(String,nullable=False,index=True)
    latitude=Column(Float,nullable=True)
    longitude=Column(Float,nullable=True)
    gender_type=Column(Enum("boys","girls","co-living",name="gender_type"),nullable=False)
    description=Column(Text)
    amenities=Column(JSONB,default=[])
    verification_status=Column(Enum("pending","verified","rejected",name="verification_status"),default="pending")
    verification_docs_url=Column(String)
    created_at=Column(DateTime(timezone=True),server_default=func.now())
