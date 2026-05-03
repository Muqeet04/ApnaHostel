from pydantic import BaseModel,EmailStr
from typing import Optional
from uuid import UUID
from datetime import datetime
class UserRegister(BaseModel):
    email:EmailStr
    password:str
    full_name:str
    phone_number:Optional[str]=None
    role:str
    profile_type:Optional[str]=None
    cnic_number:Optional[str]=None
class UserLogin(BaseModel):
    email:EmailStr
    password:str
class UserOut(BaseModel):
    id:UUID
    email:str
    full_name:str
    phone_number:Optional[str]
    role:str
    profile_type:Optional[str]
    cnic_number:Optional[str]
    is_verified:bool
    created_at:datetime
    class Config:
        from_attributes=True
class Token(BaseModel):
    access_token:str
    token_type:str="bearer"
    user:UserOut
