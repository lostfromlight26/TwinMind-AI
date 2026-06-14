# backend/main.py
from routes.pdf_chat import router as pdf_router

from models.attendance_model import (
    attendance_predictor,
    safe_bunk_count
)

from models.risk_model import (
    calculate_health_score,
    get_risk_level
)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.agent_chat import router as agent_router


app = FastAPI(
    title="TwinMind AI",
    description="Autonomous Academic Digital Twin Platform",
    version="1.0.0"
)
app.include_router(agent_router)
app.include_router(pdf_router)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change later in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Root Route
# ----------------------------
@app.get("/")
def root():
    return {
        "message": "TwinMind AI Backend Running 🚀",
        "status": "success"
    }


# ----------------------------
# Health Check
# ----------------------------
@app.get("/health")
def health_check():
    return {
        "server": "online",
        "database": "connected",
        "ai_model": "Gemini 2.5 Flash"
    }


# ----------------------------
# Dashboard Data
# ----------------------------
@app.get("/dashboard")
def dashboard():

    attendance = 82
    marks = 78
    assignments = 90
    study_hours = 80

    health_score = calculate_health_score(
        attendance,
        marks,
        assignments,
        study_hours
    )

    risk_level = get_risk_level(
        health_score
    )

    return {
        "student_name": "Demo Student",
        "attendance": attendance,
        "marks": marks,
        "assignments": assignments,
        "health_score": health_score,
        "risk_level": risk_level,
        "cgpa": 8.1
    }


# ----------------------------
# Attendance Prediction
# ----------------------------
@app.get("/attendance")
def attendance():

    attended = 82
    conducted = 100

    predicted = attendance_predictor(
        82,
        attended,
        conducted,
        classes_to_skip=3
    )

    safe_bunks = safe_bunk_count(
        attended,
        conducted
    )

    return {
        "current_attendance": 82,
        "predicted_attendance": predicted,
        "safe_bunks": safe_bunks,
        "classes_needed": 5
    }


# ----------------------------
# Academic Risk Prediction
# ----------------------------
@app.get("/prediction")
def prediction():
    return {
        "backlog_probability": "15%",
        "expected_cgpa": 8.2,
        "exam_readiness": 80,
        "risk_score": 22
    }


# ----------------------------
# Digital Twin Simulation
# ----------------------------
@app.get("/simulation")
def simulation():
    return {
        "target_cgpa": 8.5,
        "scenario_a": {
            "study_hours": 1,
            "predicted_cgpa": 7.4
        },
        "scenario_b": {
            "study_hours": 2,
            "predicted_cgpa": 8.2
        },
        "scenario_c": {
            "study_hours": 3,
            "predicted_cgpa": 8.8
        }
    }


# ----------------------------
# Study Planner
# ----------------------------
@app.get("/planner")
def planner():
    return {
        "today_tasks": [
            "DBMS Revision - 1 Hour",
            "Operating System MCQs - 30 mins",
            "CN Notes Review - 45 mins"
        ]
    }


# ----------------------------
# PDF Chat Placeholder
# ----------------------------
@app.get("/pdf-chat")
def pdf_chat():
    return {
        "message": "PDF Chat API Ready"
    }


