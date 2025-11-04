from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging
from config import settings
from utils.database import db
from routes import auth, booking, payment, slot

# Create FastAPI app
app = FastAPI(title="ParkAstraX API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=settings.CORS_ORIGINS.split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Startup event
@app.on_event("startup")
async def startup_event():
    await db.connect_db()
    logger.info("Connected to MongoDB")
    
    # Initialize slots if not exists
    database = db.get_db()
    slot_count = await database.slots.count_documents({})
    
    if slot_count == 0:
        logger.info("Initializing parking slots...")
        slots = [
            {"slot_number": i, "is_available": True, "current_booking_id": None}
            for i in range(1, settings.TOTAL_SLOTS + 1)
        ]
        await database.slots.insert_many(slots)
        logger.info(f"Initialized {settings.TOTAL_SLOTS} parking slots")

# Shutdown event
@app.on_event("shutdown")
async def shutdown_event():
    await db.close_db()
    logger.info("Disconnected from MongoDB")

# Include routers with /api prefix
app.include_router(auth.router, prefix="/api")
app.include_router(booking.router, prefix="/api")
app.include_router(payment.router, prefix="/api")
app.include_router(slot.router, prefix="/api")

# Root endpoint
@app.get("/api")
async def root():
    return {"message": "Welcome to ParkAstraX API"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}
