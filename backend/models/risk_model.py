# backend/models/risk_model.py

def calculate_health_score(
    attendance: float,
    marks: float,
    assignments: float,
    study_hours: float
):
    """
    Health Score Formula

    Attendance  : 40%
    Marks       : 30%
    Assignments : 20%
    Study Hours : 10%
    """

    score = (
        (attendance * 0.40)
        + (marks * 0.30)
        + (assignments * 0.20)
        + (study_hours * 0.10)
    )

    return round(score, 2)


def get_risk_level(score):
    if score >= 80:
        return "Low"

    elif score >= 60:
        return "Medium"

    else:
        return "High"