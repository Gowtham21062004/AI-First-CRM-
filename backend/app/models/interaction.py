from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.orm import declarative_base
from datetime import datetime

Base = declarative_base()


class Interaction(Base):

    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    doctor = Column(String(255))

    hospital = Column(String(255))

    speciality = Column(String(255))

    products = Column(Text)

    discussion = Column(Text)

    follow_up = Column(Text)

    next_visit = Column(String(100))

    created_at = Column(DateTime, default=datetime.utcnow)