from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    name: Optional[str] = None
    avatar_url: Optional[str] = None
    bio: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    avatar_url: Optional[str] = None
    bio: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    token: str
    user: UserResponse


class DestinationCreate(BaseModel):
    name: str
    country: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = "DREAMING"
    cover_image_url: Optional[str] = None
    target_date: Optional[str] = None


class DestinationUpdate(BaseModel):
    name: Optional[str] = None
    country: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    cover_image_url: Optional[str] = None
    target_date: Optional[str] = None


class DestinationResponse(BaseModel):
    id: int
    user_id: int
    name: str
    country: Optional[str] = None
    description: Optional[str] = None
    status: str
    cover_image_url: Optional[str] = None
    target_date: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class JournalCreate(BaseModel):
    title: Optional[str] = None
    body: str
    photo_urls: Optional[List[str]] = []
    visited_date: Optional[str] = None


class JournalUpdate(BaseModel):
    title: Optional[str] = None
    body: Optional[str] = None
    photo_urls: Optional[List[str]] = None
    visited_date: Optional[str] = None


class JournalResponse(BaseModel):
    id: int
    destination_id: int
    user_id: int
    title: Optional[str] = None
    body: str
    photo_urls: List[str] = []
    visited_date: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class StatsResponse(BaseModel):
    total_destinations: int
    dreaming_count: int
    planning_count: int
    been_there_count: int
    total_journal_entries: int
    countries_visited: List[str]
    newest_destination_name: Optional[str] = None