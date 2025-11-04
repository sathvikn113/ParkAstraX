from fastapi import APIRouter, Depends
from models.payment import PaymentOrderCreate, PaymentVerification
from services.payment_service import payment_service
from routes.auth import get_current_user
from services.booking_service import BookingService

router = APIRouter(prefix="/payments", tags=["Payments"])

@router.post("/create-order")
async def create_payment_order(
    payment_data: PaymentOrderCreate,
    user_id: str = Depends(get_current_user)
):
    payment_order = await payment_service.create_payment_order(payment_data)
    
    return {
        "order_id": payment_order.razorpay_order_id,
        "amount": payment_order.amount,
        "currency": payment_order.currency
    }

@router.post("/verify")
async def verify_payment(
    verification_data: PaymentVerification,
    user_id: str = Depends(get_current_user)
):
    is_valid = await payment_service.verify_payment(verification_data)
    
    if is_valid:
        # Confirm the booking
        booking = await BookingService.confirm_booking(
            verification_data.booking_id,
            verification_data.razorpay_payment_id
        )
        
        return {
            "success": True,
            "message": "Payment verified successfully",
            "booking": {
                "id": booking.id,
                "status": booking.status,
                "start_time": booking.start_time.isoformat() if booking.start_time else None,
                "end_time": booking.end_time.isoformat() if booking.end_time else None
            }
        }
    
    return {"success": False, "message": "Payment verification failed"}
