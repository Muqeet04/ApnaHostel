import os
SECRET_KEY=os.getenv("SECRET_KEY","apnahostel-secret-key-change-in-production")
DATABASE_URL=os.getenv("DATABASE_URL","postgresql+psycopg://postgres:postgres@localhost:5432/apnahostel")
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=1440
UPLOAD_DIR=os.path.join(os.path.dirname(__file__),"uploads")
os.makedirs(UPLOAD_DIR,exist_ok=True)
