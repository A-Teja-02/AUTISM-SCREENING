import joblib
import pandas as pd

from gaze_analysis import run_behavioral_test
from joint_attention import run_joint_attention_task
from motor_coordination import run_motor_coordination_task
from gesture_imitation import run_gesture_imitation_task
from motor_fusion import compute_motor_composite

from fusion_engine import fuse_scores
from report_generator import generate_report
from llm_therapy_agent import generate_llm_therapy_plan
from progress_monitor import save_progress
from trend_analyzer import analyze_trends


print("Loading model...")
model = joblib.load("models/screening_model.pkl")

print("Loading feature columns...")
feature_columns = joblib.load("models/feature_columns.pkl")


user_data = {
    "A1_Score": 1,
    "A2_Score": 1,
    "A3_Score": 1,
    "A4_Score": 1,
    "A5_Score": 1,
    "A6_Score": 1,
    "A7_Score": 1,
    "A8_Score": 1,
    "A9_Score": 1,
    "A10_Score": 1,
    "age": 6,
    "gender": "m",
    "ethnicity": "Asian",
    "jundice": "no",
    "austim": "no",
    "contry_of_res": "India",
    "used_app_before": "no",
    "relation": "Self"
}


print("Preparing questionnaire input...")
input_df = pd.DataFrame([user_data])

input_encoded = pd.get_dummies(input_df)
input_encoded = input_encoded.reindex(columns=feature_columns, fill_value=0)


print("Predicting questionnaire risk...")
questionnaire_risk = model.predict_proba(input_encoded)[0][1] * 100

print(f"\nQuestionnaire Risk Score: {questionnaire_risk:.2f}%")


print("\nStarting Behavioral Attention Test...")
tracking_accuracy, focus_stability = run_behavioral_test()

print("\nBehavioral Test Complete")
print(f"Tracking Accuracy: {tracking_accuracy:.2f}%")
print(f"Focus Stability: {focus_stability:.2f}%")


print("\nStarting Joint Attention Task...")
joint_attention_results = run_joint_attention_task()

joint_attention_accuracy = joint_attention_results["joint_attention_accuracy"]
average_response_latency = joint_attention_results["average_response_latency"]

print("\nJoint Attention Complete")
print(f"Joint Attention Accuracy: {joint_attention_accuracy:.2f}%")
print(f"Average Response Latency: {average_response_latency:.2f}s")


print("\nStarting Motor Coordination Task...")
motor_results = run_motor_coordination_task()

motor_accuracy = motor_results["motor_accuracy"]
average_reach_time = motor_results["average_reach_time"]

print("\nMotor Coordination Complete")
print(f"Motor Accuracy: {motor_accuracy:.2f}%")
print(f"Average Reach Time: {average_reach_time:.2f}s")


print("\nStarting Gesture Imitation Task...")
gesture_results = run_gesture_imitation_task()

gesture_accuracy = gesture_results["gesture_accuracy"]
gesture_response_time = gesture_results["gesture_response_time"]

print("\nGesture Imitation Complete")
print(f"Gesture Accuracy: {gesture_accuracy:.2f}%")
print(f"Gesture Response Time: {gesture_response_time:.2f}s")


motor_composite_score = compute_motor_composite(
    motor_accuracy,
    average_reach_time,
    gesture_accuracy,
    gesture_response_time
)

print(f"\nMotor/Gesture Composite Score: {motor_composite_score:.2f}")


print("\nRunning fusion engine...")
final_score, risk_level = fuse_scores(
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    joint_attention_accuracy,
    average_response_latency,
    motor_composite_score
)


print("\n===== FINAL MULTIMODAL ASSESSMENT =====")
print(f"Final Risk Score: {final_score:.2f}%")
print(f"Risk Level: {risk_level}")


report = generate_report(
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    joint_attention_accuracy,
    average_response_latency,
    motor_composite_score,
    final_score,
    risk_level
)
print("\n===== EXPLAINABLE REPORT =====")
print(report)


llm_therapy_plan = generate_llm_therapy_plan(
    risk_level,
    final_score,
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    report
)

print("\n===== LLM THERAPY AGENT OUTPUT =====")
print(llm_therapy_plan)


save_progress(
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    joint_attention_accuracy,
    average_response_latency,
    motor_composite_score,
    final_score,
    risk_level
)

print("\nAssessment saved to progress log.")


trend_summary = analyze_trends()

print("\n===== PROGRESS TREND ANALYSIS =====")
print(trend_summary)