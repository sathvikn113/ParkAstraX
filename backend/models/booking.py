from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime, timezone
import uuid

class BookingCreate(BaseModel):
    slot_number: int
    hours: float
    vehicle_number: str

class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    slot_number: int
    vehicle_number: str
    hours: float
    amount: float
    status: str = "pending"  # pending, confirmed, completed, cancelled
    payment_id: Optional[str] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    
class BookingResponse(BaseModel):
    id: str
    slot_number: int
    vehicle_number: str
    hours: float
    amount: float
    status: str
    payment_id: Optional[str] = None
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    created_at: str
