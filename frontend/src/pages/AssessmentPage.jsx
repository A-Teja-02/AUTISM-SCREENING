import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  ClipboardList,
  Camera,
  Brain,
  ArrowRight,
  Activity,
  Eye,
  Cpu,
  Orbit,
  Radar,
  Sparkles,
  Waves,
} from "lucide-react";

function AssessmentPage() {

  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

     <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:90px_90px]" />

        <div className="absolute top-[-250px] left-[-200px] h-[700px] w-[700px] rounded-full bg-cyan-500/20 blur-[220px]" />

        <div className="absolute bottom-[-250px] right-[-200px] h-[700px] w-[700px] rounded-full bg-blue-600/20 blur-[240px]" />

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-[50%] top-[45%] h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/5"
        />
      </div>

      <div className="relative z-10 px-8 py-8 xl:px-12">

        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

          <div>
            <p className="text-sm uppercase tracking-[0.45em] text-cyan-300">
              Intelligent Developmental Workflow
            </p>

            <h1 className="mt-5 text-6xl font-black leading-[0.9] tracking-[-0.06em] xl:text-7xl">
              Multimodal AI
              <br />

              <span className="bg-gradient-to-r from-cyan-300 via-white to-blue-500 bg-clip-text text-transparent">
                Assessment Hub
              </span>
            </h1>

            <p className="mt-7 max-w-4xl text-xl leading-relaxed text-slate-400">
              Advanced behavioral intelligence platform combining
              questionnaire analytics, gaze tracking, gesture
              recognition, motor coordination, and explainable
              multimodal fusion intelligence.
            </p>
          </div>

          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(16,185,129,0.2)",
                "0 0 45px rgba(16,185,129,0.45)",
                "0 0 20px rgba(16,185,129,0.2)",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="flex items-center gap-4 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-6 py-4 backdrop-blur-xl"
          >
            <div className="h-3 w-3 animate-pulse rounded-full bg-emerald-400" />

            <span className="text-sm font-semibold text-emerald-300">
              AI Systems Operational
            </span>
          </motion.div>

        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 xl:grid-cols-4">

          {[
            {
              title: "Modules Active",
              value: "06",
              icon: Cpu,
            },
            {
              title: "Tracking Engine",
              value: "LIVE",
              icon: Radar,
            },
            {
              title: "Fusion State",
              value: "READY",
              icon: Brain,
            },
            {
              title: "Assessment Mode",
              value: "SMART",
              icon: Sparkles,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <motion.div
                whileHover={{
                  y: -5,
                }}
                key={item.title}
                className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl"
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm text-slate-400">
                      {item.title}
                    </p>

                    <h2 className="mt-3 text-4xl font-black">
                      {item.value}
                    </h2>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                    <Icon size={26} />
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>

        <div className="mt-10 grid grid-cols-12 gap-8">

          <div className="col-span-12 xl:col-span-7">

            <div className="rounded-[38px] border border-white/10 bg-white/[0.04] backdrop-blur-3xl">

              <div className="border-b border-white/5 px-8 py-7">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                      Assessment Workflow
                    </p>

                    <h2 className="mt-4 text-5xl font-black">
                      Intelligent Pipeline
                    </h2>
                  </div>

                  <div className="hidden xl:flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-[0_0_70px_rgba(14,165,233,0.45)]">
                    <Waves size={36} />
                  </div>

                </div>

              </div>

              <div className="space-y-6 p-8">

                {[
                  {
                    icon: ClipboardList,
                    title: "Behavioral Questionnaire",
                    desc: "Developmental intake and cognitive response analysis.",
                  },
                  {
                    icon: Eye,
                    title: "Visual Attention Tracking",
                    desc: "Eye focus, attention span, and gaze movement analytics.",
                  },
                  {
                    icon: Orbit,
                    title: "Motor Coordination Mapping",
                    desc: "Gesture, posture, and movement synchronization analysis.",
                  },
                  {
                    icon: Brain,
                    title: "Explainable AI Fusion",
                    desc: "Multimodal intelligence fusion and behavioral interpretation.",
                  },
                ].map((step, index) => {

                  const Icon = step.icon;

                  return (
                    <motion.div
                      whileHover={{
                        x: 8,
                      }}
                      key={step.title}
                      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-black/20 p-6 transition hover:border-cyan-400/20"
                    >
                      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-r from-cyan-500/[0.08] to-blue-500/[0.05]" />

                      <div className="relative z-10 flex gap-5">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                          <Icon size={30} />
                        </div>

                        <div className="flex-1">

                          <div className="flex items-center justify-between">

                            <h3 className="text-2xl font-black">
                              {step.title}
                            </h3>

                            <div className="flex items-center gap-2 text-emerald-300">
                              <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

                              Ready
                            </div>

                          </div>

                          <p className="mt-3 text-slate-400">
                            {step.desc}
                          </p>

                          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/5">

                            <motion.div
                              animate={{
                                width: ["10%", "100%", "65%"],
                              }}
                              transition={{
                                duration: 5 + index,
                                repeat: Infinity,
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                            />

                          </div>

                        </div>

                      </div>
                    </motion.div>
                  );
                })}

              </div>

            </div>

          </div>

          <div className="col-span-12 xl:col-span-5">

            <div className="relative overflow-hidden rounded-[40px] border border-cyan-400/10 bg-gradient-to-br from-[#07111f] via-[#081424] to-[#091827] backdrop-blur-3xl">

              <div className="absolute inset-0 overflow-hidden">

                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/5"
                />

                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 70,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-400/5"
                />

              </div>

              <div className="relative z-10 border-b border-white/5 px-8 py-7">

                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                  Neural Intelligence
                </p>

                <h2 className="mt-4 text-6xl font-black leading-[0.95]">
                  Cognitive
                  <br />
                  Core
                </h2>

              </div>

              <div className="relative flex h-[520px] items-center justify-center overflow-hidden">

                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -40, 0],
                      opacity: [0.2, 0.9, 0.2],
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                    }}
                    className="absolute h-2 w-2 rounded-full bg-cyan-400"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                  />
                ))}

                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute h-[320px] w-[320px] rounded-full border border-cyan-400/10"
                />

                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute h-[250px] w-[250px] rounded-full border border-blue-400/10"
                />

                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                  className="relative flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-cyan-300 shadow-[0_0_140px_rgba(14,165,233,0.55)]"
                >

                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-[-20px] rounded-full border border-cyan-300/20"
                  />

                  <Brain size={82} className="text-slate-950" />

                </motion.div>

              </div>

              <div className="p-8">

                <div className="relative z-[9999] p-8">

  <button
    type="button"
    onClick={() => navigate("/questionnaire")}
    className="group relative z-[9999] flex w-full cursor-pointer items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-cyan-400 to-blue-600 px-10 py-6 text-xl font-black text-slate-950 shadow-[0_0_90px_rgba(14,165,233,0.45)] transition hover:scale-[1.02]"
  >
    Launch Intelligent Assessment

    <ArrowRight className="transition group-hover:translate-x-1" />
  </button>

</div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AssessmentPage;