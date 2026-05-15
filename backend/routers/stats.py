from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
import models
import schemas
import auth

router = APIRouter(prefix="/stats", tags=["stats"])


@router.get("", response_model=schemas.StatsResponse)
def get_stats(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    destinations = db.query(models.Destination).filter(
        models.Destination.user_id == current_user.id
    ).all()
    
    total_destinations = len(destinations)
    dreaming_count = len([d for d in destinations if d.status == "DREAMING"])
    planning_count = len([d for d in destinations if d.status == "PLANNING"])
    been_there_count = len([d for d in destinations if d.status == "BEEN_THERE"])
    
    journal_entries = db.query(models.JournalEntry).filter(
        models.JournalEntry.user_id == current_user.id
    ).all()
    total_journal_entries = len(journal_entries)
    
    countries = list(set(d.country for d in destinations if d.country))
    countries.sort()
    
    newest = None
    if destinations:
        sorted_by_date = sorted(destinations, key=lambda x: x.created_at, reverse=True)
        newest = sorted_by_date[0].name if sorted_by_date else None
    
    return schemas.StatsResponse(
        total_destinations=total_destinations,
        dreaming_count=dreaming_count,
        planning_count=planning_count,
        been_there_count=been_there_count,
        total_journal_entries=total_journal_entries,
        countries_visited=countries,
        newest_destination_name=newest
    )