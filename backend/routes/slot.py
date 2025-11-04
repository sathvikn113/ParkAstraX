from fastapi import APIRouter, Depends
from models.slot import SlotResponse
from utils.database import db
from typing import List
from routes.auth import get_current_user

router = APIRouter(prefix="/slots", tags=["Slots"])

@router.get("", response_model=List[SlotResponse])
async def get_all_slots():
    database = db.get_db()
    slots = await database.slots.find({}, {"_id": 0}).sort("slot_number", 1).to_list(100)
    
    if not slots:
        return []
    
    return [SlotResponse(**slot) for slot in slots]
