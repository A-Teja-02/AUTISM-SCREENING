import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Brain,
  ArrowRight,
  User,
  Users,
  CheckCircle2,
} from "lucide-react";

function QuestionnairePage() {

  const navigate = useNavigate();

  const questions = [
    "Does the child look at you when you call their name?",
    "Does the child maintain eye contact during interaction?",
    "Does the child point to share interest with others?",
    "Does the child engage in pretend or imaginative play?",
    "Does the child follow where others are looking?",
    "Does the child display repetitive movements frequently?",
    "Does the child react strongly to sounds, lights, or textures?",
    "Does the child interact socially with other children?",
    "Does the child understand facial emotions well?",
    "Does the child become upset with routine changes?",
  ];

  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    answers: Array(10).fill(null),
  });

  const handleAnswer = (index, value) => {

    const updatedAnswers = [...formData.answers];

    updatedAnswers[index] = value;

    setFormData({
      ...formData,
      answers: updatedAnswers,
    });
  };

  const handleContinue = async () => {

    const unanswered = formData.answers.includes(null);

    if (
      !formData.age ||
      !formData.gender ||
      unanswered
    ) {
      alert("Please complete all fields.");
      return;
    }

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/predict-questionnaire",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      console.log(result);

      localStorage.setItem(
        "questionnaireResult",
        JSON.stringify(result)
      );

      navigate("/camera");

    } catch (error) {

      console.error(error);

      alert("Backend connection failed");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:90px_90px]" />

        <div className="absolute top-[-220px] left-[-180px] h-[600px] w-[600px] rounded-full bg-cyan-500/20 blur-[180px]" />

        <div className="absolute bottom-[-220px] right-[-180px] h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[200px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            <div>

              <p className="text-sm uppercase tracking-[0.45em] text-cyan-300">
                Behavioral Screening Intake
              </p>

              <h1 className="mt-5 text-5xl font-black leading-[0.95] tracking-[-0.05em] xl:text-7xl">
                Developmental
                <br />

                <span className="bg-gradient-to-r from-cyan-300 via-white to-blue-500 bg-clip-text text-transparent">
                  Questionnaire
                </span>
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
                Complete the following screening questionnaire to help
                the AI system analyze developmental and behavioral
                indicators before the multimodal assessment begins.
              </p>

            </div>

            <div className="flex h-28 w-28 items-center justify-center rounded-[30px] bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_100px_rgba(14,165,233,0.45)]">
              <Brain size={52} className="text-slate-950" />
            </div>

          </div>

          <div className="mt-12 rounded-[40px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl">

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">

              <div>

                <label className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                  Age
                </label>

                <div className="relative mt-4">

                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-300" />

                  <input
                    type="number"
                    placeholder="Enter Age"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        age: e.target.value,
                      })
                    }
                    className="w-full rounded-[22px] border border-white/10 bg-black/20 py-5 pl-14 pr-5 text-lg outline-none transition focus:border-cyan-400/40"
                  />

                </div>

              </div>

              <div>

                <label className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                  Gender
                </label>

                <div className="relative mt-4">

                  <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-300" />

                  <select
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gender: e.target.value,
                      })
                    }
                    className="w-full appearance-none rounded-[22px] border border-white/10 bg-black/20 py-5 pl-14 pr-5 text-lg outline-none transition focus:border-cyan-400/40"
                  >
                    <option value="">Select Gender</option>

                    <option value="m">
                      Male
                    </option>

                    <option value="f">
                      Female
                    </option>

                  </select>

                </div>

              </div>

            </div>

            <div className="mt-12 space-y-6">

              {questions.map((question, index) => (

                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  className="rounded-[28px] border border-white/10 bg-black/20 p-6 transition hover:border-cyan-400/20"
                >

                  <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

                    <div className="max-w-3xl">

                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                        A{index + 1}
                      </p>

                      <h2 className="mt-3 text-xl font-bold leading-relaxed text-white">
                        {question}
                      </h2>

                    </div>

                    <div className="flex gap-4">

                      <button
                        onClick={() => handleAnswer(index, 1)}
                        className={`rounded-2xl px-8 py-4 font-bold transition ${
                          formData.answers[index] === 1
                            ? "bg-emerald-400 text-slate-950"
                            : "border border-white/10 bg-white/5 text-white hover:border-emerald-400/30"
                        }`}
                      >
                        Yes
                      </button>

                      <button
                        onClick={() => handleAnswer(index, 0)}
                        className={`rounded-2xl px-8 py-4 font-bold transition ${
                          formData.answers[index] === 0
                            ? "bg-red-400 text-slate-950"
                            : "border border-white/10 bg-white/5 text-white hover:border-red-400/30"
                        }`}
                      >
                        No
                      </button>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

            <div className="relative z-50 mt-12">

              <button
                type="button"
                onClick={handleContinue}
                className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-[26px] bg-gradient-to-r from-cyan-400 to-blue-600 px-10 py-6 text-xl font-black text-slate-950 shadow-[0_0_90px_rgba(14,165,233,0.45)] transition hover:scale-[1.01]"
              >

                <CheckCircle2 size={26} />

                Continue to Camera Assessment

                <ArrowRight className="transition group-hover:translate-x-1" />

              </button>

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}

export default QuestionnairePage;