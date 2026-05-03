import uuid
from sqlalchemy import Column,Date,Numeric,Enum,DateTime,ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from database import Base
class Booking(Base):
    __tablename__="bookings"
    id=Column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    tenant_id=Column(UUID(as_uuid=True),ForeignKey("users.id"),nullable=False)
    room_id=Column(UUID(as_uuid=True),ForeignKey("rooms.id"),nullable=False)
    check_in_date=Column(Date,nullable=False)
    check_out_date=Column(Date,nullable=True)
    monthly_rent=Column(Numeric(10,2),nullable=False)
    booking_status=Column(Enum("pending","confirmed","cancelled","completed",name="booking_status"),default="pending")
    payment_status=Column(Enum("unpaid","paid",name="payment_status"),default="unpaid")
    created_at=Column(DateTime(timezone=True),server_default=func.now())
