from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime, timezone

class Slot(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    slot_number: int
    is_available: bool = True
    current_booking_id: Optional[str] = None
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SlotResponse(BaseModel):
    slot_number: int
    is_available: bool
    current_booking_id: Optional[str] = None
