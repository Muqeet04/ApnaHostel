from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from database import engine,Base
from routes.auth import router as auth_router
from routes.hostels import router as hostels_router
from routes.rooms import router as rooms_router
from routes.bookings import router as bookings_router
from routes.search import router as search_router
from routes.analytics import router as analytics_router
from routes.verification import router as verification_router
from config import UPLOAD_DIR
Base.metadata.create_all(bind=engine)
app=FastAPI(title="ApnaHostel API",version="1.0.0")
app.add_middleware(CORSMiddleware,allow_origins=["http://localhost:5173","http://localhost:3000"],allow_credentials=True,allow_methods=["*"],allow_headers=["*"])
app.mount("/uploads",StaticFiles(directory=UPLOAD_DIR),name="uploads")
app.include_router(auth_router)
app.include_router(hostels_router)
app.include_router(rooms_router)
app.include_router(bookings_router)
app.include_router(search_router)
app.include_router(analytics_router)
app.include_router(verification_router)
@app.get("/")
def root():
    return {"message":"ApnaHostel API","version":"1.0.0","docs":"/docs"}
