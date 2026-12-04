from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class HabitCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)


class HabitRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    streak: int
    completed_today: bool
    history: list[bool]
    created_at: datetime
