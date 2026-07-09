from langgraph.graph import StateGraph, END
from app.langgraph.state import CRMState
from app.langgraph.nodes import extract_node

builder = StateGraph(CRMState)

builder.add_node("extract", extract_node)

builder.set_entry_point("extract")

builder.add_edge("extract", END)

graph = builder.compile()