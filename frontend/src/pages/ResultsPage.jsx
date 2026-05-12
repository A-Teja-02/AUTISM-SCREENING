import { motion } from "framer-motion";

import { useEffect, useState } from "react";

import {
  Brain,
  ShieldAlert,
  Activity,
  Eye,
  Orbit,
  Hand,
  CheckCircle2,
} from "lucide-react";

function ResultsPage() {

  const storedResult = JSON.parse(
    localStorage.getItem("questionnaireResult")
  );

  const riskScore =
    storedResult?.risk_score || 0;

  const [gazeResults, setGazeResults] =
    useState({
      tracking_accuracy: 0,
      focus_stability: 0,
    });

  const [
    jointAttentionResults,
    setJointAttentionResults
  ] = useState({
    joint_attention_accuracy: 0,
    average_response_latency: 0,
  });

  const [
    motorResults,
    setMotorResults
  ] = useState({
    motor_accuracy: 0,
    targets_hit: 0,
  });

  const [
    gestureResults,
    setGestureResults
  ] = useState({
    gesture_accuracy: 0,
    gesture_response_time: 0,
  });

  const [therapyPlan, setTherapyPlan] =
    useState("");

  const [
    therapyLoading,
    setTherapyLoading
  ] = useState(false);

  useEffect(() => {

    fetch(
      "http://127.0.0.1:5000/gaze-results"
    )

      .then((res) => res.json())

      .then((data) => {

        setGazeResults(data);
      })

      .catch((err) => {

        console.log(err);
      });

  }, []);

  useEffect(() => {

    fetch(
      "http://127.0.0.1:5000/joint-attention-results"
    )

      .then((res) => res.json())

      .then((data) => {

        setJointAttentionResults(data);
      })

      .catch((err) => {

        console.log(err);
      });

  }, []);

  useEffect(() => {

    fetch(
      "http://127.0.0.1:5000/motor-results"
    )

      .then((res) => res.json())

      .then((data) => {

        setMotorResults(data);
      })

      .catch((err) => {

        console.log(err);
      });

  }, []);

  useEffect(() => {

    fetch(
      "http://127.0.0.1:5000/gesture-results"
    )

      .then((res) => res.json())

      .then((data) => {

        setGestureResults(data);
      })

      .catch((err) => {

        console.log(err);
      });

  }, []);

  const jointAttention =
    jointAttentionResults
      .joint_attention_accuracy;

  const motorScore =
    motorResults.motor_accuracy;

  const gestureScore =
    gestureResults.gesture_accuracy;

  const finalRiskScore = Math.round(

    riskScore * 0.1 +

    gazeResults.tracking_accuracy * 0.4 +

    gazeResults.focus_stability * 0.18 +

    jointAttention * 0.15 +

    motorScore * 0.1 +

    gestureScore * 0.07
  );

  let finalRiskLevel = "";

  if (finalRiskScore < 40) {

    finalRiskLevel = "Low Risk";

  } else if (finalRiskScore < 70) {

    finalRiskLevel =
      "Moderate Risk";

  } else {

    finalRiskLevel = "High Risk";
  }

  const generateTherapyPlan =
    async () => {

      setTherapyLoading(true);

      try {

        const explainableReport = `
Tracking Accuracy:
${gazeResults.tracking_accuracy}

Focus Stability:
${gazeResults.focus_stability}

Joint Attention:
${jointAttention}

Motor Coordination:
${motorScore}

Gesture Imitation:
${gestureScore}
`;

        const response = await fetch(

          "http://127.0.0.1:5000/generate-therapy-plan",

          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({

              risk_level:
                finalRiskLevel,

              final_score:
                finalRiskScore,

              questionnaire_risk:
                riskScore,

              tracking_accuracy:
                gazeResults
                  .tracking_accuracy,

              focus_stability:
                gazeResults
                  .focus_stability,

              explainable_report:
                explainableReport,
            }),
          }
        );

        const data =
          await response.json();

        setTherapyPlan(
          data.therapy_plan
        );

      } catch (error) {

        console.log(error);

      } finally {

        setTherapyLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-[#020617] text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-12">

          <div>

            <p className="uppercase tracking-[0.35em] text-cyan-300 text-sm">
              Multimodal AI Assessment
            </p>

            <h1 className="text-6xl font-black mt-4">
              Results Dashboard
            </h1>

          </div>

          <Brain
            size={70}
            className="text-cyan-300"
          />

        </div>

        <div className="grid grid-cols-12 gap-8">

          <div className="col-span-12 xl:col-span-4">

            <div className="rounded-[40px] bg-white/[0.05] border border-white/10 p-10 h-full">

              <div className="flex items-center justify-between">

                <div>

                  <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm">
                    Final Assessment
                  </p>

                  <h2 className="text-4xl font-black mt-4">
                    Fusion Score
                  </h2>

                </div>

                <ShieldAlert
                  size={42}
                  className="text-cyan-300"
                />

              </div>

              <div className="mt-16 flex justify-center">

                <div className="h-72 w-72 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex flex-col items-center justify-center shadow-[0_0_100px_rgba(14,165,233,0.5)]">

                  <h1 className="text-7xl font-black text-slate-950">
                    {finalRiskScore}%
                  </h1>

                  <p className="text-2xl font-black text-slate-950 mt-4">
                    {finalRiskLevel}
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="col-span-12 xl:col-span-8">

            <div className="rounded-[40px] bg-white/[0.05] border border-white/10 p-10">

              <div className="flex items-center justify-between">

                <div>

                  <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm">
                    Behavioral Metrics
                  </p>

                  <h2 className="text-4xl font-black mt-4">
                    Module Scores
                  </h2>

                </div>

                <Activity
                  size={42}
                  className="text-cyan-300"
                />

              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-12">

                {[
                  {
                    icon: ShieldAlert,
                    title: "Questionnaire Score",
                    value:
                      `${riskScore}%`,
                  },

                  {
                    icon: Eye,
                    title: "Tracking Accuracy",
                    value:
                      `${gazeResults.tracking_accuracy}%`,
                  },

                  {
                    icon: Brain,
                    title: "Focus Stability",
                    value:
                      `${gazeResults.focus_stability}%`,
                  },

                  {
                    icon: Activity,
                    title: "Joint Attention",
                    value:
                      `${jointAttention}%`,
                  },

                  {
                    icon: Orbit,
                    title: "Motor Coordination",
                    value:
                      `${motorScore}%`,
                  },

                  {
                    icon: Hand,
                    title: "Gesture Imitation",
                    value:
                      `${gestureScore}%`,
                  },

                  {
                    icon: Brain,
                    title: "Final Fusion Score",
                    value:
                      `${finalRiskScore}%`,
                  },

                ].map((metric) => {

                  const Icon =
                    metric.icon;

                  return (

                    <motion.div
                      whileHover={{
                        y: -4,
                      }}
                      key={metric.title}
                      className="rounded-[30px] border border-white/10 bg-black/20 p-8"
                    >

                      <div className="flex items-center justify-between">

                        <div>

                          <p className="text-slate-400 text-lg">
                            {metric.title}
                          </p>

                          <h2 className="text-5xl font-black mt-5">
                            {metric.value}
                          </h2>

                        </div>

                        <div className="h-20 w-20 rounded-3xl bg-cyan-500/10 flex items-center justify-center text-cyan-300">

                          <Icon size={36} />

                        </div>

                      </div>

                    </motion.div>
                  );
                })}

              </div>

            </div>

            <div className="rounded-[40px] bg-white/[0.05] border border-white/10 p-10 mt-8">

              <div className="flex items-center justify-between">

                <div>

                  <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm">
                    AI Therapy Engine
                  </p>

                  <h2 className="text-4xl font-black mt-4">
                    Personalized Therapy
                  </h2>

                </div>

                <CheckCircle2
                  size={42}
                  className="text-cyan-300"
                />

              </div>

              <button
                onClick={
                  generateTherapyPlan
                }
                className="w-full mt-10 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-8 py-5 text-xl font-black text-slate-950 transition hover:scale-[1.01]"
              >

                {therapyLoading

                  ? "Generating AI Therapy Plan..."

                  : "Generate AI Therapy Plan"}

              </button>

              {therapyPlan && (

                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  className="mt-10 rounded-[30px] border border-cyan-400/10 bg-black/30 p-8"
                >

                  <h2 className="text-3xl font-black text-cyan-300">
                    AI Personalized Therapy Report
                  </h2>

                  <div className="mt-6 whitespace-pre-wrap text-lg leading-relaxed text-slate-300">

                    {therapyPlan}

                  </div>

                </motion.div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ResultsPage;