from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.deps import get_current_user
from app.models.goal import Goal, Milestone
from app.models.user import User
from app.schemas.features import GoalCreate, GoalRead, MilestoneIn, MilestoneRead

router = APIRouter(prefix="/api/goals", tags=["goals"])


@router.get("", response_model=list[GoalRead])
def list_goals(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return db.query(Goal).filter(Goal.user_id == user.id).order_by(Goal.created_at.desc()).all()


@router.post("", response_model=GoalRead, status_code=201)
def create_goal(data: GoalCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    goal = Goal(user_id=user.id, title=data.title, category=data.category, deadline=data.deadline)
    for m in data.milestones:
        goal.milestones.append(Milestone(label=m.label))
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


@router.delete("/{goal_id}", status_code=204)
def delete_goal(goal_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == user.id).first()
    if not goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal tidak ditemukan")
    db.delete(goal)
    db.commit()


@router.patch("/{goal_id}/milestones/{milestone_id}", response_model=MilestoneRead)
def toggle_milestone(goal_id: int, milestone_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == user.id).first()
    if not goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal tidak ditemukan")
    milestone = db.query(Milestone).filter(Milestone.id == milestone_id, Milestone.goal_id == goal_id).first()
    if not milestone:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Milestone tidak ditemukan")
    milestone.done = not milestone.done
    db.commit()
    db.refresh(milestone)
    return milestone


@router.post("/{goal_id}/milestones", response_model=MilestoneRead, status_code=201)
def add_milestone(goal_id: int, data: MilestoneIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == user.id).first()
    if not goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal tidak ditemukan")
    milestone = Milestone(goal_id=goal_id, label=data.label)
    db.add(milestone)
    db.commit()
    db.refresh(milestone)
    return milestone
