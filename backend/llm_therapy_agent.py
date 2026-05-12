import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def generate_llm_therapy_plan(
    risk_level,
    final_score,
    questionnaire_risk,
    tracking_accuracy,
    focus_stability,
    explainable_report
):
    prompt = f"""
You are an AI developmental support assistant helping generate structured developmental guidance.

Based ONLY on the provided screening assessment data, generate a professional and cautious personalized intervention summary.

Important Rules:
- Do NOT use markdown formatting or asterisks.
- Do NOT make definitive diagnoses.
- Refer to results as screening indicators / assessment findings.
- Keep recommendations directly tied to the observed findings.
- Be concise, professional, and clinically responsible.

Assessment Data:
Final Risk Level: {risk_level}
Final Multimodal Risk Score: {final_score}
Questionnaire Risk: {questionnaire_risk}
Tracking Accuracy: {tracking_accuracy}
Focus Stability: {focus_stability}

Explainable Report:
{explainable_report}

Generate output in this exact structure:

Summary of Findings:
[brief professional summary]

Recommended Intervention Areas:
[list recommendations]

Home Activities:
[list practical activities]

Professional Follow-Up Suggestions:
[list follow-up suggestions]
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "user", "content": prompt}
        ],
        temperature=0.4
    )

    return response.choices[0].message.content