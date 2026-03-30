import React from "react";
import BackgroundParticles from "../common/BackgroundParticles";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Activity, ChevronRight } from "lucide-react";

const Hero = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">

      {/* 🌌 BACKGROUND */}
      <BackgroundParticles />

      {/* 🧠 STATUS BAR */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-24 sm:top-28 z-20 flex items-center gap-4 px-5 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl"
      >
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </div>
          <span className="text-[10px] text-white/70 font-black tracking-[0.25em] uppercase">
            Engine Online
          </span>
        </div>

        <div className="h-3 w-[1px] bg-white/20"></div>

        <div className="flex items-center gap-2 text-[10px] text-white/70 font-black tracking-[0.25em] uppercase">
          <Activity size={12} className="text-purple-400" />
          <span className="tabular-nums">0.002ms</span>
        </div>
      </motion.div>

      {/* 🚀 MAIN CONTAINER */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 flex flex-col items-center text-center">

        {/* 🔥 BADGE */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="mb-6 sm:mb-8"
        >
          <span className="px-5 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-[10px] font-black tracking-[0.35em] uppercase">
            Neural Interface V1.0
          </span>
        </motion.div>

        {/* 💎 HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-white mb-6"
        >
          CONTROL WITH <br />
          <span className="text-gradient drop-shadow-[0_0_25px_rgba(0,240,255,0.25)]">
            GESTURES
          </span>
        </motion.h1>

        {/* 🧠 SUBTEXT */}
        <motion.p
          {...fadeInUp}
          transition={{ delay: 0.4 }}
          className="max-w-lg md:max-w-2xl text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-8"
        >
          Lì Ào Engine redefines interaction through spatial intelligence.
          Experience seamless control with{" "}
          <span className="text-white font-medium">
            zero touch and zero latency.
          </span>
        </motion.p>

        {/* ⚡ BUTTONS */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button className="btn-glow group px-8 py-3 w-full sm:w-auto flex items-center justify-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">
              Initialize Core
            </span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition" />
          </button>

          <button className="px-8 py-3 w-full sm:w-auto border border-white/10 rounded-full text-[11px] font-black uppercase tracking-[0.2em] text-white/80 hover:bg-white/[0.05] hover:border-white/20 transition">
            Documentation
          </button>
        </motion.div>
      </div>

      {/* 🔻 BOTTOM BAR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 w-full hidden lg:block"
      >
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">

          <div className="flex gap-8 items-center">
            <div className="flex items-center gap-2 group">
              <Zap size={14} className="text-cyan-500" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 group-hover:text-white/60">
                Throughput
              </span>
            </div>

            <div className="flex items-center gap-2 group">
              <ShieldCheck size={14} className="text-cyan-500" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 group-hover:text-white/60">
                Secure Link
              </span>
            </div>
          </div>

          <div className="text-[10px] uppercase tracking-[0.4em] text-white/20">
            Lì Ào Protocol • Phase 01
          </div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;