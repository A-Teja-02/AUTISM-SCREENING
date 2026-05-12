def fuse_scores(
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    joint_attention_accuracy,
    average_response_latency,
    motor_composite_score
):
    behavioral_risk = 100 - tracking_accuracy
    stability_risk = 100 - focus_stability
    joint_attention_risk = 100 - joint_attention_accuracy
    latency_risk = min(100, average_response_latency * 50)
    motor_risk = 100 - motor_composite_score

    final_score = (
        0.30 * questionnaire_risk +
        0.20 * behavioral_risk +
        0.10 * stability_risk +
        0.15 * joint_attention_risk +
        0.10 * latency_risk +
        0.15 * motor_risk
    )

    if final_score < 35:
        risk_level = "Low Risk"
    elif final_score < 65:
        risk_level = "Moderate Risk"
    else:
        risk_level = "High Risk"

    print("\n--- Fusion Debug ---")
    print(f"Questionnaire Risk: {questionnaire_risk}")
    print(f"Tracking Accuracy: {tracking_accuracy}")
    print(f"Focus Stability: {focus_stability}")
    print(f"Joint Attention Accuracy: {joint_attention_accuracy}")
    print(f"Average Response Latency: {average_response_latency}")
    print(f"Motor Composite Score: {motor_composite_score}")
    print(f"Behavioral Risk: {behavioral_risk}")
    print(f"Stability Risk: {stability_risk}")
    print(f"Joint Attention Risk: {joint_attention_risk}")
    print(f"Latency Risk: {latency_risk}")
    print(f"Motor Risk: {motor_risk}")
    print(f"Computed Final Score: {final_score}")

    return round(final_score, 2), risk_level