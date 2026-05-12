from flask import Flask, request, jsonify, Response
from flask_cors import CORS

import joblib
import pandas as pd

from gaze_analysis import (
    generate_gaze_frames,
    gaze_metrics
)
from joint_attention import (
    generate_joint_attention_frames,
    joint_attention_metrics
)
from motor_coordination import (
    generate_motor_frames,
    motor_metrics
)
from gesture_imitation import (
    generate_gesture_frames,
    gesture_metrics
)
from llm_therapy_agent import (
    generate_llm_therapy_plan
)

app = Flask(__name__)

CORS(app)

print("Loading model...")

model = joblib.load(
    "models/screening_model.pkl"
)

print("Loading feature columns...")

feature_columns = joblib.load(
    "models/feature_columns.pkl"
)


@app.route("/")
def home():

    return {
        "message": "NeuroAssess AI Backend Running"
    }


@app.route(
    "/predict-questionnaire",
    methods=["POST"]
)
def predict_questionnaire():

    data = request.json

    user_data = {

        "A1_Score": data["answers"][0],
        "A2_Score": data["answers"][1],
        "A3_Score": data["answers"][2],
        "A4_Score": data["answers"][3],
        "A5_Score": data["answers"][4],
        "A6_Score": data["answers"][5],
        "A7_Score": data["answers"][6],
        "A8_Score": data["answers"][7],
        "A9_Score": data["answers"][8],
        "A10_Score": data["answers"][9],

        "age": int(data["age"]),

        "gender": data["gender"],

        "ethnicity": "Asian",
        "jundice": "no",
        "austim": "no",
        "contry_of_res": "India",
        "used_app_before": "no",
        "relation": "Self"
    }

    input_df = pd.DataFrame([user_data])

    input_encoded = pd.get_dummies(
        input_df
    )

    input_encoded = input_encoded.reindex(
        columns=feature_columns,
        fill_value=0
    )

    probability = model.predict_proba(
        input_encoded
    )[0][1] * 100

    if probability < 35:

        risk_level = "Low Risk"

    elif probability < 65:

        risk_level = "Moderate Risk"

    else:

        risk_level = "High Risk"

    return jsonify({

        "risk_score": round(
            probability,
            2
        ),

        "risk_level": risk_level
    })


@app.route("/gaze-feed")
def gaze_feed():

    return Response(

        generate_gaze_frames(),

        mimetype=
        "multipart/x-mixed-replace; boundary=frame"
    )
@app.route("/gaze-results")
def gaze_results():

    return jsonify(gaze_metrics)
@app.route("/joint-attention-feed")
def joint_attention_feed():

    return Response(
        generate_joint_attention_frames(),
        mimetype="multipart/x-mixed-replace; boundary=frame"
    )


@app.route("/joint-attention-results")
def joint_attention_results():

    return jsonify(
        joint_attention_metrics
    )
@app.route("/motor-feed")
def motor_feed():

    return Response(
        generate_motor_frames(),
        mimetype=
        "multipart/x-mixed-replace; boundary=frame"
    )


@app.route("/motor-results")
def motor_results():

    return jsonify(
        motor_metrics
    )
@app.route("/gesture-feed")
def gesture_feed():

    return Response(
        generate_gesture_frames(),
        mimetype=
        "multipart/x-mixed-replace; boundary=frame"
    )


@app.route("/gesture-results")
def gesture_results():

    return jsonify(
        gesture_metrics
    )
@app.route(
    "/generate-therapy-plan",
    methods=["POST"]
)
def generate_therapy_plan():

    data = request.json

    therapy = generate_llm_therapy_plan(

        risk_level=data["risk_level"],

        final_score=data["final_score"],

        questionnaire_risk=data[
            "questionnaire_risk"
        ],

        tracking_accuracy=data[
            "tracking_accuracy"
        ],

        focus_stability=data[
            "focus_stability"
        ],

        explainable_report=data[
            "explainable_report"
        ]
    )

    return jsonify({

        "therapy_plan": therapy
    })


if __name__ == "__main__":

    app.run(debug=True)