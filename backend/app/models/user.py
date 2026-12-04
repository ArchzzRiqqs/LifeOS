from datetime import datetime

from sqlalchemy import DateTime, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.connection import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)

    tasks: Mapped[list["Task"]] = relationship("Task", back_populates="user", cascade="all, delete-orphan")  # type: ignore[name-defined]
    goals: Mapped[list["Goal"]] = relationship("Goal", back_populates="user", cascade="all, delete-orphan")  # type: ignore[name-defined]
    habits: Mapped[list["Habit"]] = relationship("Habit", back_populates="user", cascade="all, delete-orphan")  # type: ignore[name-defined]
    journal_entries: Mapped[list["JournalEntry"]] = relationship("JournalEntry", back_populates="user", cascade="all, delete-orphan")  # type: ignore[name-defined]
    schedule_events: Mapped[list["ScheduleEvent"]] = relationship("ScheduleEvent", back_populates="user", cascade="all, delete-orphan")  # type: ignore[name-defined]
