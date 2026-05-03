from sqlalchemy.orm import Session
from models.hostel import Hostel
from models.verification import VerificationRequest
from datetime import datetime
from fastapi import HTTPException
VALID_TRANSITIONS={
    "pending":["verified","rejected"],
    "rejected":["pending"],
    "verified":[]
}
def transition_hostel_status(db:Session,hostel_id,new_status:str,user_id=None):
    hostel=db.query(Hostel).filter(Hostel.id==hostel_id).first()
    if not hostel:
        raise HTTPException(status_code=404,detail="Hostel not found")
    current=hostel.verification_status
    if new_status not in VALID_TRANSITIONS.get(current,[]):
        raise HTTPException(status_code=400,detail=f"Cannot transition from {current} to {new_status}")
    hostel.verification_status=new_status
    vr=db.query(VerificationRequest).filter(VerificationRequest.hostel_id==hostel_id).order_by(VerificationRequest.submitted_at.desc()).first()
    if vr:
        if new_status=="verified":
            vr.status="approved"
        elif new_status=="rejected":
            vr.status="rejected"
        vr.reviewed_at=datetime.utcnow()
    db.commit()
    db.refresh(hostel)
    return hostel
def can_list_rooms(hostel):
    return hostel.verification_status=="verified"
