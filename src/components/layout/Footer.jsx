import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaFacebookF, FaDev } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsGlobe } from "react-icons/bs";
import { SiWechat } from "react-icons/si";

const Footer = () => {
  const socials = [
    { Icon: FaGithub, link: "#" },
    { Icon: FaFacebookF, link: "#" },
    { Icon: SiWechat, link: "#" },
    { Icon: FaDev, link: "#" },
    { Icon: BsGlobe, link: "#" }, // portfolio
    { Icon: HiOutlineMail, link: "#" },
  ];

  return (
    <footer className="relative mt-32 md:mt-40 border-t border-white/5 bg-[#020617] overflow-hidden">

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent_70%)] animate-pulse"></div>

      {/* 🧬 ORBS */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[300px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px] animate-pulse"></div>

      {/* 🔲 MAIN */}
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-20 md:py-24 relative z-10 grid md:grid-cols-4 gap-12 md:gap-16">

        {/* 🔥 BRAND */}
        <div className="col-span-2">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-black tracking-tight mb-4"
          >
            LI AO{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              ENGINE
            </span>
          </motion.h2>

          <p className="max-w-md text-gray-400 text-sm leading-relaxed mb-8 md:mb-10">
            A next-generation human-computer interaction system powered by AI,
            enabling real-time gesture control, adaptive intelligence, and immersive digital experiences.
          </p>

          {/* 🌐 SOCIAL */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {socials.map(({ Icon, link }, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                className="relative group w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden transition"
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-r from-cyan-400/20 to-indigo-500/20 blur-xl"></div>

                {/* Ring Effect */}
                <div className="absolute inset-0 rounded-full border border-transparent group-hover:border-cyan-400/40 transition"></div>

                <Icon className="text-gray-300 group-hover:text-white transition relative z-10 text-[16px] sm:text-[18px]" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* 📚 RESOURCES */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-5 md:mb-6 text-gray-400">
            Resources
          </h4>
          <ul className="space-y-3 md:space-y-4 text-sm">
            {["Documentation", "API Reference", "Tutorials"].map((item) => (
              <li
                key={item}
                className="relative group text-gray-500 hover:text-cyan-400 transition cursor-pointer"
              >
                <span>{item}</span>
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </li>
            ))}
          </ul>
        </div>

        {/* ⚖️ LEGAL */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-5 md:mb-6 text-gray-400">
            Legal
          </h4>
          <ul className="space-y-3 md:space-y-4 text-sm">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <li
                key={item}
                className="relative group text-gray-500 hover:text-cyan-400 transition cursor-pointer"
              >
                <span>{item}</span>
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 🧠 BOTTOM */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 pb-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 border-t border-white/5 pt-6 md:pt-8 text-center md:text-left">

        <p className="text-[10px] text-gray-600 uppercase tracking-[0.25em]">
          © 2026 Lì Ào Engine — All Rights Reserved
        </p>

        <p className="text-[10px] text-gray-600 uppercase tracking-[0.25em]">
          Built with ⚡ by <span className="text-white font-semibold">Sadekul Islam</span>
        </p>
      </div>

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none 
        bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] 
        bg-[size:40px_40px]">
      </div>
    </footer>
  );
};

export default Footer;