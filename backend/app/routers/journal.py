from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.deps import get_current_user
from app.models.journal import JournalEntry
from app.models.user import User
from app.schemas.features import JournalRead, JournalUpsert

router = APIRouter(prefix="/api/journal", tags=["journal"])


@router.get("", response_model=list[JournalRead])
def list_entries(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    entries = db.query(JournalEntry).filter(JournalEntry.user_id == user.id).order_by(JournalEntry.date.desc()).all()
    return [JournalRead.from_orm_entry(e) for e in entries]


@router.put("", response_model=JournalRead)
def upsert_entry(data: JournalUpsert, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    entry = db.query(JournalEntry).filter(JournalEntry.user_id == user.id, JournalEntry.date == data.date).first()
    if entry:
        entry.content = data.content
        entry.mood = data.mood
    else:
        entry = JournalEntry(user_id=user.id, date=data.date, content=data.content, mood=data.mood)
        db.add(entry)
    db.commit()
    db.refresh(entry)
    return JournalRead.from_orm_entry(entry)


@router.delete("/{entry_id}", status_code=204)
def delete_entry(entry_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    entry = db.query(JournalEntry).filter(JournalEntry.id == entry_id, JournalEntry.user_id == user.id).first()
    if not entry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Entry tidak ditemukan")
    db.delete(entry)
    db.commit()
