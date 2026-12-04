from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.deps import get_current_user
from app.models.schedule import ScheduleEvent
from app.models.user import User
from app.schemas.features import ScheduleEventCreate, ScheduleEventRead

router = APIRouter(prefix="/api/schedule", tags=["schedule"])


@router.get("", response_model=list[ScheduleEventRead])
def list_events(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return (
        db.query(ScheduleEvent)
        .filter(ScheduleEvent.user_id == user.id)
        .order_by(ScheduleEvent.date, ScheduleEvent.start_time)
        .all()
    )


@router.post("", response_model=ScheduleEventRead, status_code=201)
def create_event(data: ScheduleEventCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    event = ScheduleEvent(
        user_id=user.id,
        title=data.title,
        date=data.date,
        start_time=data.start_time,
        end_time=data.end_time,
        type=data.type,
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.delete("/{event_id}", status_code=204)
def delete_event(event_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    event = db.query(ScheduleEvent).filter(ScheduleEvent.id == event_id, ScheduleEvent.user_id == user.id).first()
    if not event:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Event tidak ditemukan")
    db.delete(event)
    db.commit()
