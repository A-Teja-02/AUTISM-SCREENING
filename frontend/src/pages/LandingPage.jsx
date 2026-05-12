import {

  ArrowRight,

  BrainCircuit,

  Sparkles,

  ShieldCheck,

  ScanSearch,

  Cpu,

  Orbit,

  Eye,

  Activity,

} from "lucide-react";



import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";



function LandingPage() {

  const navigate = useNavigate();



  const [mousePosition, setMousePosition] = useState({

    x: 0,

    y: 0,

  });



  useEffect(() => {

    const handleMouseMove = (e) => {

      setMousePosition({

        x: e.clientX,

        y: e.clientY,

      });

    };



    window.addEventListener("mousemove", handleMouseMove);



    return () => {

      window.removeEventListener("mousemove", handleMouseMove);

    };

  }, []);



  return (

    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      <div

        className="pointer-events-none fixed inset-0 opacity-40"

        style={{

          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(14,165,233,0.18), transparent 80%)`,

        }}

      />



      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />



      <div className="absolute top-[-200px] left-[-150px] h-[550px] w-[550px] rounded-full bg-cyan-500/20 blur-[180px]" />

      <div className="absolute bottom-[-220px] right-[-150px] h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[220px]" />



      <header className="relative z-20 flex items-center justify-between border-b border-white/5 bg-white/[0.03] px-10 py-7 backdrop-blur-2xl">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_60px_rgba(14,165,233,0.5)]">

            <BrainCircuit size={28} />

          </div>



          <div>

            <h1 className="text-3xl font-black tracking-wide">

              NeuroAssess AI

            </h1>



            <p className="mt-1 text-xs uppercase tracking-[0.35em] text-cyan-300">

              Multimodal Intelligence Platform

            </p>

          </div>

        </div>



        <nav className="hidden items-center gap-10 text-sm text-slate-300 lg:flex">

          <span className="cursor-pointer transition hover:text-cyan-300">

            Platform

          </span>

          <span className="cursor-pointer transition hover:text-cyan-300">

            Workflow

          </span>

          <span className="cursor-pointer transition hover:text-cyan-300">

            AI Engine

          </span>

          <span className="cursor-pointer transition hover:text-cyan-300">

            Research

          </span>

          <span className="cursor-pointer transition hover:text-cyan-300">

            Contact

          </span>

        </nav>



        <div className="flex items-center gap-4">

          <div className="hidden rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300 md:flex">

            ● AI Systems Operational

          </div>



          <button className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm backdrop-blur-xl transition hover:border-cyan-400/30 hover:bg-cyan-500/10">

            Sign In

          </button>

        </div>

      </header>



      <main className="relative z-10 mx-auto max-w-[1600px] px-10 pb-24 pt-16">

        <div className="grid grid-cols-12 gap-8 items-center">

          <motion.div

            initial={{ opacity: 0, y: 50 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 1 }}

            className="col-span-12 lg:col-span-7"

          >

            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 text-sm text-cyan-300 backdrop-blur-xl shadow-[0_0_80px_rgba(34,211,238,0.12)]">

              <Sparkles size={18} />

              Next-Generation Developmental Screening Intelligence

            </div>



            <h1 className="mt-10 text-7xl font-black leading-[0.9] tracking-[-0.05em] xl:text-8xl">

              <span className="bg-gradient-to-r from-white via-cyan-100 to-blue-400 bg-clip-text text-transparent">

                Redefining

              </span>

              <br />

              <span className="text-white">

                Behavioral

              </span>

              <br />

              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">

                AI Diagnostics

              </span>

            </h1>



            <p className="mt-10 max-w-3xl text-xl leading-relaxed text-slate-400">

              A flagship AI platform integrating gaze analysis, behavioral attention,

              motor coordination, multimodal fusion intelligence, explainable

              developmental analytics, and longitudinal behavioral monitoring.

            </p>



            <div className="mt-12 flex flex-wrap gap-5">

              <button

                onClick={() => navigate("/assessment")}

                className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-9 py-5 text-lg font-bold text-slate-950 shadow-[0_0_70px_rgba(14,165,233,0.45)] transition hover:scale-105"

              >

                Begin Assessment

                <ArrowRight className="transition group-hover:translate-x-1" />

              </button>



              <button className="rounded-2xl border border-white/10 bg-white/[0.03] px-9 py-5 text-lg backdrop-blur-xl transition hover:border-cyan-400/30 hover:bg-cyan-500/10">

                Explore Technology

              </button>

            </div>



            <div className="mt-16 grid max-w-4xl grid-cols-3 gap-5">

              {[

                {

                  title: "Behavioral Intelligence",

                  icon: Eye,

                  desc: "Real-time gaze and attention analytics.",

                },

                {

                  title: "AI Fusion Engine",

                  icon: Cpu,

                  desc: "Multimodal explainable risk computation.",

                },

                {

                  title: "Clinical Monitoring",

                  icon: Activity,

                  desc: "Longitudinal developmental trend tracking.",

                },

              ].map((item) => {

                const Icon = item.icon;



                return (

                  <motion.div

                    whileHover={{ y: -8 }}

                    key={item.title}

                    className="group rounded-[30px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-2xl transition hover:border-cyan-400/20 hover:bg-cyan-500/[0.05]"

                  >

                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 transition group-hover:shadow-[0_0_50px_rgba(34,211,238,0.25)]">

                      <Icon size={26} />

                    </div>



                    <h3 className="text-xl font-bold">

                      {item.title}

                    </h3>



                    <p className="mt-3 leading-relaxed text-slate-400">

                      {item.desc}

                    </p>

                  </motion.div>

                );

              })}

            </div>

          </motion.div>



          <motion.div

            initial={{ opacity: 0, scale: 0.92 }}

            animate={{ opacity: 1, scale: 1 }}

            transition={{ duration: 1.1 }}

            className="col-span-12 lg:col-span-5"

          >

            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-3xl shadow-[0_0_120px_rgba(15,23,42,0.9)]">

              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-500/10" />



              <div className="relative z-10">

                <div className="mb-10 flex items-start justify-between">

                  <div>

                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">

                      Live Platform Preview

                    </p>



                    <h2 className="mt-4 text-5xl font-black leading-tight">

                      Adaptive

                      <br />

                      AI Workflow

                    </h2>

                  </div>



                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_60px_rgba(14,165,233,0.5)]">

                    <ShieldCheck size={30} />

                  </div>

                </div>



                <div className="space-y-5">

                  {[

                    {

                      title: "Questionnaire Intelligence",

                      subtitle: "Behavioral screening intake",

                      icon: ScanSearch,

                    },

                    {

                      title: "Gaze Attention Tracking",

                      subtitle: "Visual engagement modeling",

                      icon: Eye,

                    },

                    {

                      title: "Motor Coordination Analysis",

                      subtitle: "Movement and gesture analytics",

                      icon: Orbit,

                    },

                    {

                      title: "Explainable Fusion Engine",

                      subtitle: "Multimodal AI risk reasoning",

                      icon: Cpu,

                    },

                  ].map((item) => {

                    const Icon = item.icon;



                    return (

                      <motion.div

                        whileHover={{ scale: 1.02 }}

                        key={item.title}

                        className="flex items-center gap-5 rounded-3xl border border-white/5 bg-black/20 px-6 py-5 backdrop-blur-xl transition hover:border-cyan-400/20 hover:bg-cyan-500/[0.05]"

                      >

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">

                          <Icon size={24} />

                        </div>



                        <div>

                          <h3 className="font-semibold text-white">

                            {item.title}

                          </h3>



                          <p className="mt-1 text-sm text-slate-400">

                            {item.subtitle}

                          </p>

                        </div>

                      </motion.div>

                    );

                  })}

                </div>



                <div className="mt-10 rounded-[30px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-7 backdrop-blur-xl">

                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">

                    Explainable AI Engine

                  </p>



                  <h3 className="mt-4 text-2xl font-bold leading-snug">

                    Dynamic multimodal behavioral intelligence with adaptive clinical analytics.

                  </h3>



                  <button

                    onClick={() => navigate("/assessment")}

                    className="mt-6 flex items-center gap-3 text-cyan-300 transition hover:gap-4"

                  >

                    Launch Interactive Workflow

                    <ArrowRight size={18} />

                  </button>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </main>

    </div>

  );

}



export default LandingPage;