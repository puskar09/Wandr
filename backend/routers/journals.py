from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models
import schemas
import auth

router = APIRouter(tags=["journals"])


@router.get("/destinations/{destination_id}/journals", response_model=List[schemas.JournalResponse])
def get_journals(
    destination_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    destination = db.query(models.Destination).filter(
        models.Destination.id == destination_id,
        models.Destination.user_id == current_user.id
    ).first()
    
    if not destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    
    entries = db.query(models.JournalEntry).filter(
        models.JournalEntry.destination_id == destination_id
    ).order_by(models.JournalEntry.created_at.desc()).all()
    
    return [schemas.JournalResponse.model_validate(e) for e in entries]


@router.post("/destinations/{destination_id}/journals", response_model=schemas.JournalResponse)
def create_journal(
    destination_id: int,
    data: schemas.JournalCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    destination = db.query(models.Destination).filter(
        models.Destination.id == destination_id,
        models.Destination.user_id == current_user.id
    ).first()
    
    if not destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    
    entry = models.JournalEntry(
        destination_id=destination_id,
        user_id=current_user.id,
        title=data.title,
        body=data.body,
        photo_urls=data.photo_urls or [],
        visited_date=data.visited_date
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return schemas.JournalResponse.model_validate(entry)


@router.get("/journals/{journal_id}", response_model=schemas.JournalResponse)
def get_journal(
    journal_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    entry = db.query(models.JournalEntry).filter(
        models.JournalEntry.id == journal_id,
        models.JournalEntry.user_id == current_user.id
    ).first()
    
    if not entry:
        raise HTTPException(status_code=404, detail="Journal entry not found")
    
    return schemas.JournalResponse.model_validate(entry)


@router.patch("/journals/{journal_id}", response_model=schemas.JournalResponse)
def update_journal(
    journal_id: int,
    data: schemas.JournalUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    entry = db.query(models.JournalEntry).filter(
        models.JournalEntry.id == journal_id,
        models.JournalEntry.user_id == current_user.id
    ).first()
    
    if not entry:
        raise HTTPException(status_code=404, detail="Journal entry not found")
    
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(entry, field, value)
    
    db.commit()
    db.refresh(entry)
    return schemas.JournalResponse.model_validate(entry)


@router.delete("/journals/{journal_id}")
def delete_journal(
    journal_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    entry = db.query(models.JournalEntry).filter(
        models.JournalEntry.id == journal_id,
        models.JournalEntry.user_id == current_user.id
    ).first()
    
    if not entry:
        raise HTTPException(status_code=404, detail="Journal entry not found")
    
    db.delete(entry)
    db.commit()
    return {"message": "Deleted"}