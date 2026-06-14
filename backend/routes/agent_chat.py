from fastapi import APIRouter
from pydantic import BaseModel

from services.agent_router import route_query
from services.pdf_processor import retrieve_relevant_chunks
from services.gemini_service import generate_answer

router = APIRouter()


class AgentRequest(BaseModel):
    question: str


@router.post("/agent-chat")
def agent_chat(request: AgentRequest):

    route = route_query(request.question)

    if route == "rag":

        chunks = retrieve_relevant_chunks(
            request.question
        )

        context = "\n".join(chunks)

        answer = generate_answer(
            request.question,
            context
        )

        return {
            "agent": "RAG Agent",
            "answer": answer
        }

    elif route == "simulator":

        return {
            "agent": "Simulator Agent",
            "answer": (
                "Based on current logic, "
                "increasing study hours and attendance "
                "should improve CGPA."
            )
        }

    elif route == "dashboard":

        return {
            "agent": "Dashboard Agent",
            "answer": (
                "Your academic performance and risk "
                "can be viewed from dashboard metrics."
            )
        }

    return {
        "agent": "General Agent",
        "answer": "Please ask a more specific question."
    }