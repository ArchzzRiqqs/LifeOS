from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class MilestoneCreate(BaseModel):
    label: str = Field(min_length=1, max_length=255)


class MilestoneRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    label: str
    done: bool


class GoalCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    category: str = Field(default="", max_length=100)
    deadline: date | None = None
    milestones: list[MilestoneCreate] = []


class GoalRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    category: str
    deadline: date | None
    milestones: list[MilestoneRead]
    created_at: datetime
