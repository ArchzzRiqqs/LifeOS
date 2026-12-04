from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


# ── Tasks ──────────────────────────────────────────────────────────────────────

TaskPriority = Literal["low", "medium", "high"]


class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    priority: TaskPriority = "medium"
    due_date: str | None = None


class TaskPatch(BaseModel):
    done: bool | None = None
    title: str | None = Field(default=None, min_length=1, max_length=255)
    priority: TaskPriority | None = None
    due_date: str | None = None


class TaskRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    done: bool
    priority: str
    due_date: str | None


# ── Goals ──────────────────────────────────────────────────────────────────────

class MilestoneIn(BaseModel):
    label: str = Field(min_length=1, max_length=255)


class MilestoneRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    label: str
    done: bool


class GoalCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    category: str = ""
    deadline: str | None = None
    milestones: list[MilestoneIn] = []


class GoalRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    category: str
    deadline: str | None
    milestones: list[MilestoneRead]


# ── Habits ─────────────────────────────────────────────────────────────────────

class HabitCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)


class HabitRead(BaseModel):
    id: int
    title: str
    streak: int
    completed_today: bool
    history: list[bool]  # last 7 days, oldest first


# ── Journal ────────────────────────────────────────────────────────────────────

JournalMood = Literal["great", "good", "okay", "bad", "terrible"]


class JournalUpsert(BaseModel):
    date: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    content: str = Field(min_length=1)
    mood: JournalMood = "okay"


class JournalRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    date: str
    content: str
    mood: str
    created_at: str

    @classmethod
    def from_orm_entry(cls, entry: object) -> "JournalRead":
        from app.models.journal import JournalEntry
        e: JournalEntry = entry  # type: ignore
        return cls(
            id=e.id,
            date=e.date,
            content=e.content,
            mood=e.mood,
            created_at=e.created_at.isoformat(),
        )


# ── Schedule ───────────────────────────────────────────────────────────────────

ScheduleEventType = Literal["task", "habit", "personal", "work"]


class ScheduleEventCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    date: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    start_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    end_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    type: ScheduleEventType = "personal"


class ScheduleEventRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    date: str
    start_time: str
    end_time: str
    type: str
