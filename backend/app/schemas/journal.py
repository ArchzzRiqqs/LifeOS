from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

JournalMood = Literal["great", "good", "okay", "bad", "terrible"]


class JournalSave(BaseModel):
    date: date
    content: str = Field(min_length=1)
    mood: JournalMood = "okay"


class JournalRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    date: date
    content: str
    mood: JournalMood
    created_at: datetime
