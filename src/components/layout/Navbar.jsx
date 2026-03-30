import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Menu, X, Globe } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState("EN");

  const navItems = ["Technology", "Features", "Docs", "Community"];
  const languages = ["EN", "JP", "CN", "BN"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#020617]/80 backdrop-blur-2xl border-b border-white/10 shadow-[0_0_30px_rgba(0,240,255,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-6 h-16 md:h-20 flex items-center justify-between">

        {/* 🔥 LOGO */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center 
            bg-gradient-to-br from-cyan-400 to-indigo-500 
            shadow-[0_0_20px_rgba(0,240,255,0.4)] 
            group-hover:scale-110 transition-all duration-300"
          >
            <Cpu size={18} className="text-white" />
          </div>

          <div className="leading-tight">
            <h1 className="text-sm md:text-lg font-black tracking-tight">
              LI AO <span className="text-gradient">ENGINE</span>
            </h1>
            <p className="text-[7px] md:text-[8px] tracking-[0.3em] uppercase opacity-50 font-bold">
              The Future of HCI
            </p>
          </div>
        </motion.div>

        {/* 🧠 DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-cyan-400 transition-colors group"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* ⚡ RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* 🌍 LANGUAGE SELECTOR */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 px-3 py-2 text-[11px] border border-white/10 rounded-full hover:bg-white/5 transition"
            >
              <Globe size={14} />
              {language}
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-24 bg-[#020617] border border-white/10 rounded-xl backdrop-blur-xl overflow-hidden"
                >
                  {languages.map((lang) => (
                    <div
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setLangOpen(false);
                      }}
                      className="px-4 py-2 text-xs cursor-pointer hover:bg-white/10 rounded-md transition"
                    >
                      {lang}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LOGIN */}
          <button className="hidden sm:block text-[10px] md:text-[11px] font-bold uppercase tracking-widest px-5 py-2 border border-white/10 rounded-full hover:bg-white/5 transition">
            Login
          </button>

          {/* ❌ Experience hidden on mobile */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block btn-glow text-[11px] font-black uppercase tracking-widest px-5 py-2"
          >
            Experience
          </motion.button>

          {/* 📱 Hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden w-9 h-9 flex items-center justify-center border border-white/10 rounded-lg"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* 📱 MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <>
            {/* backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[90]"
            />

            {/* panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 120 }}
              className="fixed top-0 right-0 w-[85%] max-w-sm h-full 
              bg-[#020617] border-l border-white/10 
              backdrop-blur-2xl z-[100] p-6 flex flex-col"
            >
              {/* header */}
              <div className="flex justify-between items-center mb-10">
                <span className="text-sm font-bold tracking-widest opacity-60">
                  MENU
                </span>
                <button onClick={() => setOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              {/* nav */}
              <div className="flex flex-col gap-4">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-sm font-bold uppercase tracking-widest text-gray-300 px-3 py-2 rounded-md hover:bg-white/10 hover:text-cyan-400 transition"
                  >
                    {item}
                  </motion.a>
                ))}
              </div>

              {/* 🌍 language mobile */}
              <div className="mt-10">
                <p className="text-xs opacity-50 mb-3">Language</p>
                <div className="flex gap-3">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1 text-xs rounded-full border ${
                        language === lang
                          ? "bg-cyan-400 text-black"
                          : "border-white/10 hover:bg-white/10 transition"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* bottom */}
              <div className="mt-auto pt-10 flex flex-col gap-4">
                <button className="w-full text-xs font-bold uppercase tracking-widest px-6 py-3 border border-white/10 rounded-full hover:bg-white/10 transition">
                  Login
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;