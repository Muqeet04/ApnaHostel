import uuid
from sqlalchemy import Column,String,Enum,DateTime,ForeignKey
from sqlalchemy.dialects.postgresql import UUID,JSONB
from sqlalchemy.sql import func
from database import Base
class VerificationRequest(Base):
    __tablename__="verification_requests"
    id=Column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    hostel_id=Column(UUID(as_uuid=True),ForeignKey("hostels.id"),nullable=False)
    owner_id=Column(UUID(as_uuid=True),ForeignKey("users.id"),nullable=False)
    cnic_image_url=Column(String)
    ownership_proof_url=Column(String)
    room_images=Column(JSONB,default=[])
    status=Column(Enum("pending","approved","rejected",name="vr_status"),default="pending")
    submitted_at=Column(DateTime(timezone=True),server_default=func.now())
    reviewed_at=Column(DateTime(timezone=True),nullable=True)
