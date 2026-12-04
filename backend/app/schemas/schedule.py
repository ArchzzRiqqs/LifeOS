import re
from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

ScheduleEventType = Literal["task", "habit", "personal", "work"]

_TIME_RE = re.compile(r"^\d{2}:\d{2}$")


def _validate_time(v: str) -> str:
    if not _TIME_RE.match(v):
        raise ValueError("Format waktu harus HH:MM")
    return v


class ScheduleEventCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    date: date
    start_time: str
    end_time: str
    type: ScheduleEventType = "personal"

    _vst = field_validator("start_time", "end_time")(_validate_time)  # type: ignore[misc]


class ScheduleEventRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    date: date
    start_time: str
    end_time: str
    type: ScheduleEventType
    created_at: datetime
