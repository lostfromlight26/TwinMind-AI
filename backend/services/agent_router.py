# backend/services/agent_router.py

def route_query(question: str):
    """
    Simple rule-based agent router.
    Later we can upgrade this using Gemini.
    """

    question = question.lower()

    # PDF / RAG Queries
    if any(word in question for word in [
        "pdf",
        "chapter",
        "unit",
        "notes",
        "document",
        "summarize",
        "summary"
    ]):
        return "rag"

    # Simulator Queries
    if any(word in question for word in [
        "cgpa",
        "study",
        "hours",
        "attendance",
        "improve",
        "predict",
        "simulation"
    ]):
        return "simulator"

    # Dashboard Queries
    if any(word in question for word in [
        "risk",
        "health score",
        "dashboard",
        "performance",
        "academic"
    ]):
        return "dashboard"

    return "general"