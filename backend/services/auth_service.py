from fastapi import HTTPException, status
from models.user import User, UserCreate, UserLogin
from utils.security import get_password_hash, verify_password
from utils.database import db

class AuthService:
    @staticmethod
    async def register_user(user_data: UserCreate) -> User:
        database = db.get_db()
        
        # Check if user already exists
        existing_user = await database.users.find_one({"email": user_data.email})
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new user
        user = User(
            email=user_data.email,
            full_name=user_data.full_name,
            phone=user_data.phone
        )
        
        # Hash password and store
        user_dict = user.model_dump()
        user_dict['password'] = get_password_hash(user_data.password)
        user_dict['created_at'] = user_dict['created_at'].isoformat()
        
        await database.users.insert_one(user_dict)
        return user
    
    @staticmethod
    async def authenticate_user(login_data: UserLogin) -> User:
        database = db.get_db()
        
        user = await database.users.find_one({"email": login_data.email})
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        if not verify_password(login_data.password, user['password']):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        return User(**user)
    
    @staticmethod
    async def get_user_by_id(user_id: str) -> User:
        database = db.get_db()
        
        user = await database.users.find_one({"id": user_id}, {"_id": 0})
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
        
        return User(**user)
