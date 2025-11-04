from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime, timezone
import uuid

class PaymentOrderCreate(BaseModel):
    booking_id: str
    amount: float

class PaymentOrder(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    booking_id: str
    razorpay_order_id: str
    amount: float
    currency: str = "INR"
    status: str = "created"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PaymentVerification(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    booking_id: str
