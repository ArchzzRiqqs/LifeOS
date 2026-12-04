from datetime import date, timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.deps import get_current_user
from app.models.habit import Habit, HabitLog
from app.models.user import User
from app.schemas.features import HabitCreate, HabitRead

router = APIRouter(prefix="/api/habits", tags=["habits"])


def _build_habit_read(habit: Habit, today: date) -> HabitRead:
    log_dates = {log.date for log in habit.logs}

    # last 7 days history (oldest → newest)
    history = [(today - timedelta(days=6 - i)).isoformat() in log_dates for i in range(7)]

    # streak: count consecutive days ending today
    streak = 0
    d = today
    while d.isoformat() in log_dates:
        streak += 1
        d -= timedelta(days=1)

    return HabitRead(
        id=habit.id,
        title=habit.title,
        streak=streak,
        completed_today=today.isoformat() in log_dates,
        history=history,
    )


@router.get("", response_model=list[HabitRead])
def list_habits(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    habits = db.query(Habit).filter(Habit.user_id == user.id).order_by(Habit.created_at).all()
    today = date.today()
    return [_build_habit_read(h, today) for h in habits]


@router.post("", response_model=HabitRead, status_code=201)
def create_habit(data: HabitCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    habit = Habit(user_id=user.id, title=data.title)
    db.add(habit)
    db.commit()
    db.refresh(habit)
    return _build_habit_read(habit, date.today())


@router.post("/{habit_id}/toggle", response_model=HabitRead)
def toggle_today(habit_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    habit = db.query(Habit).filter(Habit.id == habit_id, Habit.user_id == user.id).first()
    if not habit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Habit tidak ditemukan")

    today_str = date.today().isoformat()
    log = db.query(HabitLog).filter(HabitLog.habit_id == habit_id, HabitLog.date == today_str).first()
    if log:
        db.delete(log)
    else:
        db.add(HabitLog(habit_id=habit_id, date=today_str))
    db.commit()
    db.refresh(habit)
    return _build_habit_read(habit, date.today())


@router.delete("/{habit_id}", status_code=204)
def delete_habit(habit_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    habit = db.query(Habit).filter(Habit.id == habit_id, Habit.user_id == user.id).first()
    if not habit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Habit tidak ditemukan")
    db.delete(habit)
    db.commit()
