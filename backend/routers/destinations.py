from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional, List
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/destinations", tags=["destinations"])


@router.get("", response_model=List[schemas.DestinationResponse])
def get_destinations(
    status: Optional[str] = None,
    sort: Optional[str] = "recent",
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    query = db.query(models.Destination).filter(models.Destination.user_id == current_user.id)
    
    if status and status != "all":
        query = query.filter(models.Destination.status == status)
    
    if sort == "name":
        query = query.order_by(models.Destination.name.asc())
    elif sort == "date":
        query = query.order_by(models.Destination.target_date.asc().nullslast())
    else:
        query = query.order_by(models.Destination.created_at.desc())
    
    return [schemas.DestinationResponse.model_validate(d) for d in query.all()]


@router.post("", response_model=schemas.DestinationResponse)
def create_destination(
    data: schemas.DestinationCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    destination = models.Destination(
        user_id=current_user.id,
        name=data.name,
        country=data.country,
        description=data.description,
        status=data.status or "DREAMING",
        cover_image_url=data.cover_image_url,
        target_date=data.target_date
    )
    db.add(destination)
    db.commit()
    db.refresh(destination)
    return schemas.DestinationResponse.model_validate(destination)


@router.get("/{destination_id}", response_model=schemas.DestinationResponse)
def get_destination(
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
    
    return schemas.DestinationResponse.model_validate(destination)


@router.patch("/{destination_id}", response_model=schemas.DestinationResponse)
def update_destination(
    destination_id: int,
    data: schemas.DestinationUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    destination = db.query(models.Destination).filter(
        models.Destination.id == destination_id,
        models.Destination.user_id == current_user.id
    ).first()
    
    if not destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(destination, field, value)
    
    db.commit()
    db.refresh(destination)
    return schemas.DestinationResponse.model_validate(destination)


@router.delete("/{destination_id}")
def delete_destination(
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
    
    db.delete(destination)
    db.commit()
    return {"message": "Deleted"}