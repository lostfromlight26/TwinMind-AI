# backend/models/attendance_model.py

def attendance_predictor(
    current_attendance,
    total_classes_attended,
    total_classes_conducted,
    classes_to_skip=0
):
    future_conducted = total_classes_conducted + classes_to_skip
    future_attended = total_classes_attended

    predicted_attendance = (
        future_attended / future_conducted
    ) * 100

    return round(predicted_attendance, 2)


def safe_bunk_count(
    attended,
    conducted,
    target=75
):
    bunks = 0

    while True:
        next_attendance = (
            attended / (conducted + bunks + 1)
        ) * 100

        if next_attendance < target:
            break

        bunks += 1

    return bunks