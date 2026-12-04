from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.deps import get_current_user
from app.models.goal import Goal, Milestone
from app.models.user import User
from app.schemas.goal import GoalCreate, GoalRead, MilestoneCreate, MilestoneRead

router = APIRouter(prefix="/api/goals", tags=["goals"])


def _get_goal_or_404(goal_id: int, user: User, db: Session) -> Goal:
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == user.id).first()
    if not goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal tidak ditemukan")
    return goal


def _serialize(goal: Goal, db: Session) -> GoalRead:
    milestones = db.query(Milestone).filter(Milestone.goal_id == goal.id).all()
    return GoalRead(
        id=goal.id,
        title=goal.title,
        category=goal.category,
        deadline=goal.deadline,
        milestones=[MilestoneRead.model_validate(m) for m in milestones],
        created_at=goal.created_at,
    )


@router.get("", response_model=list[GoalRead])
def list_goals(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    goals = db.query(Goal).filter(Goal.user_id == current_user.id).order_by(Goal.created_at.desc()).all()
    return [_serialize(g, db) for g in goals]


@router.post("", response_model=GoalRead, status_code=201)
def create_goal(data: GoalCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    goal = Goal(user_id=current_user.id, title=data.title, category=data.category, deadline=data.deadline)
    db.add(goal)
    db.flush()
    for m in data.milestones:
        db.add(Milestone(goal_id=goal.id, label=m.label))
    db.commit()
    db.refresh(goal)
    return _serialize(goal, db)


@router.delete("/{goal_id}", status_code=204)
def delete_goal(goal_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    goal = _get_goal_or_404(goal_id, current_user, db)
    db.delete(goal)
    db.commit()


@router.post("/{goal_id}/milestones", response_model=MilestoneRead, status_code=201)
def add_milestone(goal_id: int, data: MilestoneCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    _get_goal_or_404(goal_id, current_user, db)
    milestone = Milestone(goal_id=goal_id, label=data.label)
    db.add(milestone)
    db.commit()
    db.refresh(milestone)
    return milestone


@router.patch("/{goal_id}/milestones/{milestone_id}", response_model=MilestoneRead)
def toggle_milestone(goal_id: int, milestone_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    _get_goal_or_404(goal_id, current_user, db)
    milestone = db.query(Milestone).filter(Milestone.id == milestone_id, Milestone.goal_id == goal_id).first()
    if not milestone:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Milestone tidak ditemukan")
    milestone.done = not milestone.done
    db.commit()
    db.refresh(milestone)
    return milestone
