import React from "react";
import { motion } from "framer-motion";

const Docs = () => {
  const cards = [
    {
      title: "Emotion Engine",
      code: `detectEmotion(frame) {
  const mood = model.predict(frame);
  return mood.label;
}`,
      desc: "Real-time facial analysis to detect user emotions instantly.",
    },
    {
      title: "Gesture Engine",
      code: `trackHand() {
  const hand = mediapipe.detect();
  return hand.gesture;
}`,
      desc: "Control the interface using hand gestures with precision tracking.",
    },
    {
      title: "Decision Engine",
      code: `decide(state) {
  if(state.mood === "sad") return "play music";
  if(state.focus) return "minimal UI";
}`,
      desc: "Adaptive intelligence system that modifies UI based on user behavior.",
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6">

      {/* 🔥 TITLE */}
      <div className="text-center mb-14 sm:mb-20">
        <h2 className="
          text-3xl 
          sm:text-4xl 
          md:text-5xl 
          font-bold 
          bg-gradient-to-r from-cyan-400 to-indigo-500 
          bg-clip-text text-transparent 
          mb-4
        ">
          Engine Architecture
        </h2>

        <p className="
          text-gray-400 
          max-w-md sm:max-w-xl mx-auto 
          text-sm sm:text-base 
          leading-relaxed
        ">
          Built with real-time intelligence, Li Ao Engine processes human signals
          and responds instantly with adaptive behavior.
        </p>
      </div>

      {/* 🧬 CARDS */}
      <div className="
        grid 
        gap-6 sm:gap-8 
        grid-cols-1 
        md:grid-cols-2 
        lg:grid-cols-3
      ">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.3 }}
            className="
              relative group
              p-5 sm:p-6 
              rounded-2xl 
              border border-white/10
              bg-white/[0.03] backdrop-blur-xl
              overflow-hidden
            "
          >
            {/* 🌌 HOVER GLOW */}
            <div className="
              absolute inset-0 opacity-0 group-hover:opacity-100 transition
              bg-gradient-to-r from-cyan-400/10 to-indigo-500/10 blur-xl
            "></div>

            {/* 🔥 TITLE */}
            <h3 className="
              text-lg sm:text-xl 
              font-semibold 
              mb-4 
              text-white
            ">
              {card.title}
            </h3>

            {/* 💻 CODE BLOCK */}
            <pre className="
              text-[11px] sm:text-sm 
              text-cyan-300 
              bg-black/50 
              p-4 
              rounded-lg 
              overflow-auto 
              border border-white/5
            ">
              {card.code}
            </pre>

            {/* 🧠 DESCRIPTION */}
            <p className="
              text-gray-400 
              mt-4 
              text-xs sm:text-sm 
              leading-relaxed
            ">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* 🚀 FOOT TEXT */}
      <div className="text-center mt-16 sm:mt-20">
        <p className="
          text-gray-500 
          text-[10px] sm:text-xs 
          tracking-[0.3em] 
          uppercase
        ">
          Powered by Real-Time Human Interaction Intelligence
        </p>
      </div>

    </section>
  );
};

export default Docs;