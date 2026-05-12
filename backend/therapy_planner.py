def generate_therapy_plan(risk_level, tracking_accuracy, focus_stability):
    plan = []

    if risk_level == "High Risk":
        plan.append("Recommend consultation with developmental pediatrician / neurologist.")
        plan.append("Initiate comprehensive behavioral assessment.")
    elif risk_level == "Moderate Risk":
        plan.append("Recommend professional developmental screening follow-up.")
        plan.append("Monitor symptoms with structured reassessment.")
    else:
        plan.append("Maintain periodic developmental monitoring.")

    if tracking_accuracy < 40:
        plan.append("Introduce visual attention and tracking exercises.")
        plan.append("Practice guided focus/attention-building activities.")

    if focus_stability < 70:
        plan.append("Incorporate sustained-attention and gaze-control exercises.")

    plan.append("Encourage structured social interaction activities.")
    plan.append("Track progress weekly via caregiver observations.")

    return plan