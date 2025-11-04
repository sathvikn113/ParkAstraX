from fastapi import HTTPException, status
import razorpay
from models.payment import PaymentOrder, PaymentOrderCreate, PaymentVerification
from utils.database import db
from config import settings

class PaymentService:
    def __init__(self):
        if settings.RAZORPAY_KEY_ID and settings.RAZORPAY_KEY_SECRET:
            self.client = razorpay.Client(
                auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
            )
        else:
            self.client = None
    
    async def create_payment_order(self, payment_data: PaymentOrderCreate) -> PaymentOrder:
        if not self.client:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Razorpay is not configured. Please add API keys."
            )
        
        database = db.get_db()
        
        # Check if booking exists
        booking = await database.bookings.find_one({"id": payment_data.booking_id})
        if not booking:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Booking not found"
            )
        
        # Create Razorpay order
        try:
            amount_in_paise = int(payment_data.amount * 100)  # Convert to paise
            razorpay_order = self.client.order.create({
                "amount": amount_in_paise,
                "currency": "INR",
                "payment_capture": 1
            })
            
            # Save payment order
            payment_order = PaymentOrder(
                booking_id=payment_data.booking_id,
                razorpay_order_id=razorpay_order['id'],
                amount=payment_data.amount
            )
            
            payment_dict = payment_order.model_dump()
            payment_dict['created_at'] = payment_dict['created_at'].isoformat()
            
            await database.payments.insert_one(payment_dict)
            
            return payment_order
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to create payment order: {str(e)}"
            )
    
    async def verify_payment(self, verification_data: PaymentVerification) -> bool:
        if not self.client:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Razorpay is not configured"
            )
        
        database = db.get_db()
        
        try:
            # Verify signature
            params_dict = {
                'razorpay_order_id': verification_data.razorpay_order_id,
                'razorpay_payment_id': verification_data.razorpay_payment_id,
                'razorpay_signature': verification_data.razorpay_signature
            }
            
            self.client.utility.verify_payment_signature(params_dict)
            
            # Update payment status
            await database.payments.update_one(
                {"razorpay_order_id": verification_data.razorpay_order_id},
                {"$set": {"status": "completed"}}
            )
            
            return True
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Payment verification failed: {str(e)}"
            )

payment_service = PaymentService()
