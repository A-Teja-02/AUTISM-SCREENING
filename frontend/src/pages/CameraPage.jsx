import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  Camera,
  Eye,
  Brain,
  Orbit,
  Hand,
  ArrowRight,
  Activity,
  CheckCircle2,
  Radar,
} from "lucide-react";

function CameraPage() {

  const navigate = useNavigate();

  const [gazeOn, setGazeOn] = useState(false);

  const [jointAttentionOn, setJointAttentionOn] =
    useState(false);

  const [motorOn, setMotorOn] =
    useState(false);

  const [gestureOn, setGestureOn] =
    useState(false);

  const handleAttentionTracking = () => {

    alert(
      "Visual Attention Tracking Started"
    );
  };

  const handleJointAttention = () => {

    alert(
      "Joint Attention Task Started"
    );
  };

  const handleMotorCoordination = () => {

    alert(
      "Motor Coordination Started"
    );
  };

  const handleGestureImitation = () => {

    alert(
      "Gesture Imitation Task Started"
    );
  };

  return (

    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:90px_90px]" />

        <div className="absolute top-[-220px] left-[-180px] h-[600px] w-[600px] rounded-full bg-cyan-500/20 blur-[180px]" />

        <div className="absolute bottom-[-220px] right-[-180px] h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[200px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            <div>

              <p className="text-sm uppercase tracking-[0.45em] text-cyan-300">
                AI Behavioral Camera Assessment
              </p>

              <h1 className="mt-5 text-5xl font-black leading-[0.95] tracking-[-0.05em] xl:text-7xl">
                Intelligent
                <br />

                <span className="bg-gradient-to-r from-cyan-300 via-white to-blue-500 bg-clip-text text-transparent">
                  Vision Analysis
                </span>
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
                The AI system analyzes behavioral attention,
                gaze tracking, gesture imitation, motor coordination,
                and multimodal interaction patterns using real-time
                computer vision intelligence.
              </p>

            </div>

            <div className="flex h-28 w-28 items-center justify-center rounded-[30px] bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_100px_rgba(14,165,233,0.45)]">
              <Camera size={52} className="text-slate-950" />
            </div>

          </div>

          <div className="mt-12 grid grid-cols-12 gap-8">

            <div className="col-span-12 xl:col-span-7">

              <div className="rounded-[40px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                      Live AI Stream
                    </p>

                    <h2 className="mt-4 text-4xl font-black">
                      Behavioral Vision Analysis
                    </h2>

                  </div>

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                    <Radar size={30} />
                  </div>

                </div>

                <div className="relative mt-8 overflow-hidden rounded-[34px] border border-cyan-400/10 bg-black">

                  {gazeOn ? (

                    <img
                      src="http://127.0.0.1:5000/gaze-feed"
                      alt="Gaze Tracking"
                      className="h-[520px] w-full object-contain bg-white"
                    />

                  ) : jointAttentionOn ? (

                    <img
                      src="http://127.0.0.1:5000/joint-attention-feed"
                      alt="Joint Attention"
                      className="h-[520px] w-full object-contain bg-white"
                    />

                  ) : motorOn ? (

                    <img
                      src="http://127.0.0.1:5000/motor-feed"
                      alt="Motor Coordination"
                      className="h-[520px] w-full object-contain bg-white"
                    />

                  ) : gestureOn ? (

                    <img
                      src="http://127.0.0.1:5000/gesture-feed"
                      alt="Gesture Imitation"
                      className="h-[520px] w-full object-contain bg-white"
                    />

                  ) : (

                    <div className="flex h-[520px] items-center justify-center">

                      <div className="text-center">

                        <p className="text-2xl font-bold text-cyan-300">
                          AI Vision Modules Ready
                        </p>

                        <p className="mt-4 text-slate-400">
                          Start any behavioral analysis module
                        </p>

                      </div>

                    </div>

                  )}

                </div>

              </div>

            </div>

            <div className="col-span-12 xl:col-span-5">

              <div className="rounded-[40px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                      Assessment Tasks
                    </p>

                    <h2 className="mt-4 text-4xl font-black">
                      AI Modules
                    </h2>

                  </div>

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                    <Brain size={30} />
                  </div>

                </div>

                <div className="mt-10 space-y-6">

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-6 transition hover:border-cyan-400/20"
                  >

                    <div className="flex items-center gap-5">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                        <Eye size={30} />
                      </div>

                      <div>

                        <h3 className="text-xl font-black">
                          Visual Attention Tracking
                        </h3>

                        <p className="mt-2 text-slate-400">
                          AI gaze calibration module
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={handleAttentionTracking}
                      className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-4 font-bold text-slate-950 transition hover:scale-[1.01]"
                    >

                      Start Module

                      <ArrowRight size={20} />

                    </button>

                    <div className="mt-4 flex gap-4">

                      <button
                        onClick={() => {

                          setJointAttentionOn(false);
                          setMotorOn(false);
                          setGestureOn(false);

                          setGazeOn(true);
                        }}
                        className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-bold text-black"
                      >
                        ON
                      </button>

                      <button
                        onClick={() => {

                          setGazeOn(false);
                        }}
                        className="flex-1 rounded-xl bg-red-500 px-4 py-3 font-bold text-white"
                      >
                        OFF
                      </button>

                    </div>

                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-6 transition hover:border-cyan-400/20"
                  >

                    <div className="flex items-center gap-5">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                        <Activity size={30} />
                      </div>

                      <div>

                        <h3 className="text-xl font-black">
                          Joint Attention Analysis
                        </h3>

                        <p className="mt-2 text-slate-400">
                          Joint interaction tracking
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={handleJointAttention}
                      className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-4 font-bold text-slate-950 transition hover:scale-[1.01]"
                    >

                      Start Module

                      <ArrowRight size={20} />

                    </button>

                    <div className="mt-4 flex gap-4">

                      <button
                        onClick={() => {

                          setGazeOn(false);
                          setMotorOn(false);
                          setGestureOn(false);

                          setJointAttentionOn(true);
                        }}
                        className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-bold text-black"
                      >
                        ON
                      </button>

                      <button
                        onClick={() => {

                          setJointAttentionOn(false);
                        }}
                        className="flex-1 rounded-xl bg-red-500 px-4 py-3 font-bold text-white"
                      >
                        OFF
                      </button>

                    </div>

                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-6 transition hover:border-cyan-400/20"
                  >

                    <div className="flex items-center gap-5">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                        <Orbit size={30} />
                      </div>

                      <div>

                        <h3 className="text-xl font-black">
                          Motor Coordination
                        </h3>

                        <p className="mt-2 text-slate-400">
                          Hand-eye coordination AI
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={handleMotorCoordination}
                      className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-4 font-bold text-slate-950 transition hover:scale-[1.01]"
                    >

                      Start Module

                      <ArrowRight size={20} />

                    </button>

                    <div className="mt-4 flex gap-4">

                      <button
                        onClick={() => {

                          setGazeOn(false);
                          setJointAttentionOn(false);
                          setGestureOn(false);

                          setMotorOn(true);
                        }}
                        className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-bold text-black"
                      >
                        ON
                      </button>

                      <button
                        onClick={() => {

                          setMotorOn(false);
                        }}
                        className="flex-1 rounded-xl bg-red-500 px-4 py-3 font-bold text-white"
                      >
                        OFF
                      </button>

                    </div>

                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-6 transition hover:border-cyan-400/20"
                  >

                    <div className="flex items-center gap-5">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                        <Hand size={30} />
                      </div>

                      <div>

                        <h3 className="text-xl font-black">
                          Gesture Imitation
                        </h3>

                        <p className="mt-2 text-slate-400">
                          Gesture replication AI
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={handleGestureImitation}
                      className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-4 font-bold text-slate-950 transition hover:scale-[1.01]"
                    >

                      Start Module

                      <ArrowRight size={20} />

                    </button>

                    <div className="mt-4 flex gap-4">

                      <button
                        onClick={() => {

                          setGazeOn(false);
                          setJointAttentionOn(false);
                          setMotorOn(false);

                          setGestureOn(true);
                        }}
                        className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-bold text-black"
                      >
                        ON
                      </button>

                      <button
                        onClick={() => {

                          setGestureOn(false);
                        }}
                        className="flex-1 rounded-xl bg-red-500 px-4 py-3 font-bold text-white"
                      >
                        OFF
                      </button>

                    </div>

                  </motion.div>

                </div>

                <div className="relative z-50 mt-10">

                  <button
                    type="button"
                    onClick={() => navigate("/results")}
                    className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-[26px] bg-gradient-to-r from-cyan-400 to-blue-600 px-10 py-6 text-xl font-black text-slate-950 shadow-[0_0_90px_rgba(14,165,233,0.45)] transition hover:scale-[1.01]"
                  >

                    <CheckCircle2 size={26} />

                    Continue to Results

                    <ArrowRight className="transition group-hover:translate-x-1" />

                  </button>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}

export default CameraPage;