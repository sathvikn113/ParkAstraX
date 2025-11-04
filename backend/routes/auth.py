from fastapi import APIRouter, Depends, HTTPException, status, Header
from models.user import UserCreate, UserLogin, TokenResponse, UserResponse
from services.auth_service import AuthService
from utils.security import create_access_token, decode_access_token
from typing import Optional

router = APIRouter(prefix="/auth", tags=["Authentication"])

async def get_current_user(authorization: Optional[str] = Header(None)) -> str:
    if not authorization or not authorization.startswith('Bearer '):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials"
        )
    
    token = authorization.split(' ')[1]
    payload = decode_access_token(token)
    user_id = payload.get('sub')
    
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    
    return user_id

@router.post("/signup", response_model=TokenResponse)
async def signup(user_data: UserCreate):
    user = await AuthService.register_user(user_data)
    
    access_token = create_access_token(data={"sub": user.id})
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(
            id=user.id,
            email=user.email,
            full_name=user.full_name,
            phone=user.phone
        )
    )

@router.post("/login", response_model=TokenResponse)
async def login(login_data: UserLogin):
    user = await AuthService.authenticate_user(login_data)
    
    access_token = create_access_token(data={"sub": user.id})
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(
            id=user.id,
            email=user.email,
            full_name=user.full_name,
            phone=user.phone
        )
    )

@router.get("/me", response_model=UserResponse)
async def get_me(user_id: str = Depends(get_current_user)):
    user = await AuthService.get_user_by_id(user_id)
    
    return UserResponse(
        id=user.id,
        email=user.email,
        full_name=user.full_name,
        phone=user.phone
    )
