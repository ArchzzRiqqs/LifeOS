from datetime import date, timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.deps import get_current_user
from app.models.habit import Habit, HabitLog
from app.models.user import User
from app.schemas.habit import HabitCreate, HabitRead

router = APIRouter(prefix="/api/habits", tags=["habits"])


def _build_habit_read(habit: Habit, logs: set[date], today: date) -> HabitRead:
    # history: last 7 days ending today
    history = [((today - timedelta(days=6 - i)) in logs) for i in range(7)]

    # streak: count consecutive days ending today
    streak = 0
    d = today
    while d in logs:
        streak += 1
        d -= timedelta(days=1)

    return HabitRead(
        id=habit.id,
        title=habit.title,
        streak=streak,
        completed_today=today in logs,
        history=history,
        created_at=habit.created_at,
    )


def _get_logs_set(habit_id: int, db: Session) -> set[date]:
    rows = db.query(HabitLog.date).filter(HabitLog.habit_id == habit_id).all()
    return {r.date for r in rows}


def _get_habit_or_404(habit_id: int, user: User, db: Session) -> Habit:
    habit = db.query(Habit).filter(Habit.id == habit_id, Habit.user_id == user.id).first()
    if not habit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Habit tidak ditemukan")
    return habit


@router.get("", response_model=list[HabitRead])
def list_habits(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    habits = db.query(Habit).filter(Habit.user_id == current_user.id).order_by(Habit.created_at).all()
    today = date.today()
    return [_build_habit_read(h, _get_logs_set(h.id, db), today) for h in habits]


@router.post("", response_model=HabitRead, status_code=201)
def create_habit(data: HabitCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    habit = Habit(user_id=current_user.id, title=data.title)
    db.add(habit)
    db.commit()
    db.refresh(habit)
    return _build_habit_read(habit, set(), date.today())


@router.post("/{habit_id}/toggle", response_model=HabitRead)
def toggle_today(habit_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    habit = _get_habit_or_404(habit_id, current_user, db)
    today = date.today()
    log = db.query(HabitLog).filter(HabitLog.habit_id == habit_id, HabitLog.date == today).first()
    if log:
        db.delete(log)
    else:
        db.add(HabitLog(habit_id=habit_id, date=today))
    db.commit()
    return _build_habit_read(habit, _get_logs_set(habit_id, db), today)


@router.delete("/{habit_id}", status_code=204)
def delete_habit(habit_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    habit = _get_habit_or_404(habit_id, current_user, db)
    db.delete(habit)
    db.commit()
