import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

const Home = lazy(() => import("./pages/Home"));

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-[#020617] text-white selection:bg-cyan-400/30 overflow-hidden">

        {/* 🌌 GLOBAL BACKGROUND */}
        <div className="absolute inset-0 bg-futuristic opacity-[0.08] pointer-events-none"></div>
        <div className="ai-orb top-[-150px] left-[-150px] opacity-30"></div>
        <div className="ai-orb bottom-[-150px] right-[-150px] opacity-20"></div>

        {/* 🧠 NAVBAR */}
        <Navbar />

        {/* 🚀 MAIN */}
        <main className="relative z-10">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-[80vh]">
                <div className="w-10 h-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </Suspense>
        </main>

        {/* 🧬 FOOTER */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;