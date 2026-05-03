import uuid
from sqlalchemy import Column,String,Boolean,Enum,DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from database import Base
class User(Base):
    __tablename__="users"
    id=Column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    email=Column(String,unique=True,nullable=False,index=True)
    password_hash=Column(String,nullable=False)
    full_name=Column(String,nullable=False)
    phone_number=Column(String)
    role=Column(Enum("owner","tenant","admin",name="user_role"),nullable=False)
    profile_type=Column(Enum("student","professional",name="profile_type"),nullable=True)
    cnic_number=Column(String,unique=True)
    is_verified=Column(Boolean,default=False)
    created_at=Column(DateTime(timezone=True),server_default=func.now())
