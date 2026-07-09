from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.langgraph.workflow import graph
from app.database import get_db

from app.models.interaction import Interaction

from app.schemas.interaction import ChatRequest
from app.schemas.save_interaction import InteractionCreate

from sqlalchemy.orm import Session
from fastapi import Depends

from app.database import get_db
from app.models.interaction import Interaction

router = APIRouter(
    prefix="/interaction",
    tags=["Interaction"]
)


# -----------------------------
# AI Chat Endpoint
# -----------------------------
@router.post("/chat")
def chat(request: ChatRequest):

    result = graph.invoke(
        {
            "message": request.message,
            "result": {}
        }
    )

    return result["result"]


# -----------------------------
# Save Interaction
# -----------------------------
@router.post("/save")
def save_interaction(
    interaction: InteractionCreate,
    db: Session = Depends(get_db)
):

    new_interaction = Interaction(
        doctor=interaction.doctor,
        hospital=interaction.hospital,
        speciality=interaction.speciality,
        products=interaction.products,
        discussion=interaction.discussion,
        follow_up=interaction.follow_up,
        next_visit=interaction.next_visit,
    )

    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)

    return {
        "message": "Interaction saved successfully",
        "id": new_interaction.id
    }


# -----------------------------
# Get Interaction History
# -----------------------------
@router.get("/history")
def get_history(db: Session = Depends(get_db)):
    interactions = (
        db.query(Interaction)
        .order_by(Interaction.id.desc())
        .all()
    )

    return interactions