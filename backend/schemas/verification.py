from pydantic import BaseModel
from typing import Optional,List
from uuid import UUID
from datetime import datetime
class VerificationCreate(BaseModel):
    hostel_id:UUID
class VerificationOut(BaseModel):
    id:UUID
    hostel_id:UUID
    owner_id:UUID
    cnic_image_url:Optional[str]
    ownership_proof_url:Optional[str]
    room_images:Optional[List[str]]
    status:str
    submitted_at:datetime
    reviewed_at:Optional[datetime]
    class Config:
        from_attributes=True
