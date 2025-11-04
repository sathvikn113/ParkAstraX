from fastapi import APIRouter, Depends
from models.booking import BookingCreate, BookingResponse
from services.booking_service import BookingService
from routes.auth import get_current_user
from typing import List

router = APIRouter(prefix="/bookings", tags=["Bookings"])

@router.post("", response_model=BookingResponse)
async def create_booking(
    booking_data: BookingCreate,
    user_id: str = Depends(get_current_user)
):
    booking = await BookingService.create_booking(user_id, booking_data)
    
    return BookingResponse(
        id=booking.id,
        slot_number=booking.slot_number,
        vehicle_number=booking.vehicle_number,
        hours=booking.hours,
        amount=booking.amount,
        status=booking.status,
        payment_id=booking.payment_id,
        start_time=booking.start_time.isoformat() if booking.start_time else None,
        end_time=booking.end_time.isoformat() if booking.end_time else None,
        created_at=booking.created_at.isoformat()
    )

@router.get("", response_model=List[BookingResponse])
async def get_my_bookings(user_id: str = Depends(get_current_user)):
    bookings = await BookingService.get_user_bookings(user_id)
    
    return [
        BookingResponse(
            id=booking.id,
            slot_number=booking.slot_number,
            vehicle_number=booking.vehicle_number,
            hours=booking.hours,
            amount=booking.amount,
            status=booking.status,
            payment_id=booking.payment_id,
            start_time=booking.start_time.isoformat() if booking.start_time else None,
            end_time=booking.end_time.isoformat() if booking.end_time else None,
            created_at=booking.created_at.isoformat()
        )
        for booking in bookings
    ]

@router.delete("/{booking_id}", response_model=BookingResponse)
async def cancel_booking(
    booking_id: str,
    user_id: str = Depends(get_current_user)
):
    booking = await BookingService.cancel_booking(booking_id, user_id)
    
    return BookingResponse(
        id=booking.id,
        slot_number=booking.slot_number,
        vehicle_number=booking.vehicle_number,
        hours=booking.hours,
        amount=booking.amount,
        status=booking.status,
        payment_id=booking.payment_id,
        start_time=booking.start_time.isoformat() if booking.start_time else None,
        end_time=booking.end_time.isoformat() if booking.end_time else None,
        created_at=booking.created_at.isoformat()
    )
