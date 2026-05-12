def generate_report(
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    joint_attention_accuracy,
    average_response_latency,
    motor_composite_score,
    final_score,
    risk_level
):
    report = []

    report.append(f"FINAL SCREENING RESULT: {risk_level}")
    report.append(f"Multimodal Risk Score: {final_score:.2f}%")
    report.append("")
    report.append("Contributing Factors:")

    if questionnaire_risk > 50:
        report.append("- Questionnaire responses indicate elevated screening risk.")
    else:
        report.append("- Questionnaire responses indicate low screening risk.")

    if tracking_accuracy < 30:
        report.append("- Reduced visual attention tracking performance observed.")
    elif tracking_accuracy < 60:
        report.append("- Moderate visual attention tracking performance observed.")
    else:
        report.append("- Visual attention tracking performance within expected range.")

    if focus_stability < 80:
        report.append("- Gaze stability was below expected threshold.")
    else:
        report.append("- Gaze stability remained strong during task.")

    if joint_attention_accuracy < 40:
        report.append("- Joint attention performance was below expected threshold.")
    elif joint_attention_accuracy < 70:
        report.append("- Joint attention performance was satisfactory.")
    else:
        report.append("- Joint attention performance was strong.")

    if average_response_latency > 1.5:
        report.append("- Response latency was slower than expected.")
    else:
        report.append("- Response latency remained within acceptable range.")

    if motor_composite_score < 40:
        report.append("- Motor and gesture task performance was significantly below expected range.")
    elif motor_composite_score < 70:
        report.append("- Motor and gesture task performance was moderately reduced.")
    else:
        report.append("- Motor and gesture task performance was within expected range.")

    return "\n".join(report)