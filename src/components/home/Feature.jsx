import React from "react";
import { motion } from "framer-motion";

const Feature = () => {
  return (
    <section className="relative w-full py-20 md:py-28">

      {/* 🔲 CONTAINER (MATCH WITH NAVBAR & HERO) */}
      <div className="max-w-7xl mx-auto px-5 md:px-6 text-center">

        {/* 🔥 TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-5"
        >
          AI Capabilities
        </motion.h2>

        {/* 🧠 SUBTEXT */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-400 max-w-xl md:max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed"
        >
          Lì Ào Engine analyzes your emotions, understands gestures, and reacts in real-time.
        </motion.p>

      </div>
    </section>
  );
};

export default Feature;