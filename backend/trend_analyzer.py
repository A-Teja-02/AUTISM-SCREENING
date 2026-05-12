import pandas as pd
import os


def analyze_trends():
    if not os.path.exists("progress_log.csv"):
        return "No progress data available."

    df = pd.read_csv("progress_log.csv")

    if len(df) < 2:
        return "Not enough sessions for trend analysis."

    latest = df.iloc[-1]
    previous = df.iloc[-2]

    insights = []

    if latest["final_score"] > previous["final_score"]:
        insights.append("Overall multimodal risk score has increased compared to the previous session.")
    else:
        insights.append("Overall multimodal risk score has improved compared to the previous session.")

    if latest["tracking_accuracy"] > previous["tracking_accuracy"]:
        insights.append("Visual attention tracking performance has improved.")
    else:
        insights.append("Visual attention tracking performance has declined.")

    if latest["focus_stability"] > previous["focus_stability"]:
        insights.append("Gaze stability has improved.")
    else:
        insights.append("Gaze stability has declined.")

    if latest["joint_attention_accuracy"] > previous["joint_attention_accuracy"]:
        insights.append("Joint attention performance has improved.")
    else:
        insights.append("Joint attention performance has declined.")

    if latest["motor_composite_score"] > previous["motor_composite_score"]:
        insights.append("Motor and gesture performance has improved.")
    else:
        insights.append("Motor and gesture performance has declined.")

    return "\n".join(insights)