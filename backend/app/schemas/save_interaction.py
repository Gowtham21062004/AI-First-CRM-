from pydantic import BaseModel
from typing import Optional


class InteractionCreate(BaseModel):
    doctor: str
    hospital: str
    speciality: Optional[str] = None
    products: str
    discussion: str
    follow_up: Optional[str] = None
    next_visit: Optional[str] = None