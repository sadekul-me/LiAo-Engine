import React from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Feature from "../components/home/Feature";
import Docs from "../components/home/Docs";
import BackgroundParticles from "../components/common/BackgroundParticles";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* 🔥 AI PARTICLE BACKGROUND */}
      <BackgroundParticles />

      {/* 🧬 AI GLOW ORBS (DEPTH + CINEMATIC FEEL) */}
      <div className="ai-orb top-[-100px] left-[-100px] opacity-40"></div>
      <div className="ai-orb bottom-[-120px] right-[-120px] opacity-30"></div>

      {/* 🧠 NAVBAR */}
      <Navbar />

      {/* 🚀 MAIN CONTENT */}
      <main className="relative z-10">

        {/* 🔥 HERO SECTION */}
        <section className="min-h-screen flex items-center justify-center px-6">
          <Hero />
        </section>

        {/* ⚡ FEATURE SECTION */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <Feature />
        </section>

        {/* 🧩 DOCS / TECH SECTION */}
        <section className="py-32 px-6 max-w-6xl mx-auto">
          <Docs />
        </section>

      </main>

      {/* 🌌 FUTURISTIC GRID OVERLAY */}
      <div className="absolute inset-0 bg-futuristic opacity-[0.15] pointer-events-none"></div>

      {/* 🌫️ SOFT GRADIENT OVERLAY (DEPTH BOOST) */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020617] opacity-80 pointer-events-none"></div>

    </div>
  );
};

export default Home;