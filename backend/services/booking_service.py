from fastapi import HTTPException, status
from models.booking import Booking, BookingCreate
from models.slot import Slot
from utils.database import db
from config import settings
from datetime import datetime, timezone, timedelta
from typing import List

class BookingService:
    @staticmethod
    async def create_booking(user_id: str, booking_data: BookingCreate) -> Booking:
        database = db.get_db()
        
        # Check if slot is available
        slot = await database.slots.find_one({"slot_number": booking_data.slot_number})
        if not slot or not slot['is_available']:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Slot is not available"
            )
        
        # Calculate amount
        amount = booking_data.hours * settings.HOURLY_RATE
        
        # Create booking
        booking = Booking(
            user_id=user_id,
            slot_number=booking_data.slot_number,
            vehicle_number=booking_data.vehicle_number,
            hours=booking_data.hours,
            amount=amount
        )
        
        booking_dict = booking.model_dump()
        booking_dict['created_at'] = booking_dict['created_at'].isoformat()
        
        await database.bookings.insert_one(booking_dict)
        
        # Mark slot as unavailable
        await database.slots.update_one(
            {"slot_number": booking_data.slot_number},
            {"$set": {"is_available": False, "current_booking_id": booking.id}}
        )
        
        return booking
    
    @staticmethod
    async def confirm_booking(booking_id: str, payment_id: str) -> Booking:
        database = db.get_db()
        
        booking = await database.bookings.find_one({"id": booking_id})
        if not booking:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Booking not found"
            )
        
        start_time = datetime.now(timezone.utc)
        end_time = start_time + timedelta(hours=booking['hours'])
        
        await database.bookings.update_one(
            {"id": booking_id},
            {"$set": {
                "status": "confirmed",
                "payment_id": payment_id,
                "start_time": start_time.isoformat(),
                "end_time": end_time.isoformat()
            }}
        )
        
        updated_booking = await database.bookings.find_one({"id": booking_id}, {"_id": 0})
        return Booking(**updated_booking)
    
    @staticmethod
    async def get_user_bookings(user_id: str) -> List[Booking]:
        database = db.get_db()
        
        bookings = await database.bookings.find({"user_id": user_id}, {"_id": 0}).sort("created_at", -1).to_list(100)
        return [Booking(**booking) for booking in bookings]
    
    @staticmethod
    async def cancel_booking(booking_id: str, user_id: str) -> Booking:
        database = db.get_db()
        
        booking = await database.bookings.find_one({"id": booking_id, "user_id": user_id})
        if not booking:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Booking not found"
            )
        
        if booking['status'] == "cancelled":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Booking already cancelled"
            )
        
        # Update booking status
        await database.bookings.update_one(
            {"id": booking_id},
            {"$set": {"status": "cancelled"}}
        )
        
        # Free up the slot
        await database.slots.update_one(
            {"slot_number": booking['slot_number']},
            {"$set": {"is_available": True, "current_booking_id": None}}
        )
        
        updated_booking = await database.bookings.find_one({"id": booking_id}, {"_id": 0})
        return Booking(**updated_booking)
