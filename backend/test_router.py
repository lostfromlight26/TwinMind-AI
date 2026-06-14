from services.agent_router import route_query

questions = [
    "Summarize Unit 2",
    "Will my CGPA improve if I study 3 hours?",
    "What is my academic risk?",
    "Hello"
]

for q in questions:
    print(q, "->", route_query(q))