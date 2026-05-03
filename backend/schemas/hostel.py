from pydantic import BaseModel
from typing import Optional,List
from uuid import UUID
from datetime import datetime
class HostelCreate(BaseModel):
    name:str
    address:str
    city:str
    latitude:Optional[float]=None
    longitude:Optional[float]=None
    gender_type:str
    description:Optional[str]=None
    amenities:Optional[List[str]]=[]
class HostelUpdate(BaseModel):
    name:Optional[str]=None
    address:Optional[str]=None
    city:Optional[str]=None
    latitude:Optional[float]=None
    longitude:Optional[float]=None
    gender_type:Optional[str]=None
    description:Optional[str]=None
    amenities:Optional[List[str]]=None
class HostelOut(BaseModel):
    id:UUID
    owner_id:UUID
    name:str
    address:str
    city:str
    latitude:Optional[float]
    longitude:Optional[float]
    gender_type:str
    description:Optional[str]
    amenities:Optional[List[str]]
    verification_status:str
    verification_docs_url:Optional[str]
    created_at:datetime
    class Config:
        from_attributes=True
