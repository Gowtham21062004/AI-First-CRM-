from app.services.groq_service import extract_interaction
import json

def extract_node(state):

    response = extract_interaction(state["message"])

    response = response.replace("```json", "")
    response = response.replace("```", "")
    response = response.strip()

    state["result"] = json.loads(response)

    return state