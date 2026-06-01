from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
import logging
from ..database import get_db
from ..models import User as UserModel
from ..schemas import UserCreate, UserLogin, Token, User
from ..security import (
    verify_password,
    get_password_hash,
    create_access_token,
    get_current_active_user
)
from ..config import settings

logger = logging.getLogger("jira_clone")

router = APIRouter()

@router.post("/register", response_model=User)
def register(user: UserCreate, db: Session = Depends(get_db)):
    logger.info(f"Attempting to register user with email: {user.email}")
    db_user = db.query(UserModel).filter(UserModel.email == user.email).first()
    if db_user:
        logger.warning(f"Registration failed: Email {user.email} already registered")
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    user_id = f"usr-{db.query(UserModel).count() + 1}"
    db_user = UserModel(
        id=user_id,
        name=user.name,
        email=user.email,
        hashed_password=hashed_password,
        role=user.role,
        avatar=user.avatar,
        color=user.color
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    logger.info(f"User registered successfully: {user.email}")
    return db_user

@router.post("/login", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    logger.info(f"Login attempt for email: {user.email}")
    db_user = db.query(UserModel).filter(UserModel.email == user.email).first()
    if not db_user:
        logger.warning(f"Login failed: User not found for email {user.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    password_valid = verify_password(user.password, db_user.hashed_password)
    if not password_valid:
        logger.warning(f"Login failed: Invalid password for email {user.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    logger.info(f"Login successful for email: {user.email}")
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": db_user.id}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=User)
def read_users_me(current_user: User = Depends(get_current_active_user)):
    logger.info(f"Getting current user info for: {current_user.email}")
    return current_user
