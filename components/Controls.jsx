// src/components/Controls.jsx
"use client";
import { motion } from "framer-motion";

export default function Controls({ isRunning, onToggle, onReset }) {
  return (
    <div className="flex items-center gap-8 mt-4">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        className={`px-12 py-4 rounded-full font-medium transition-all duration-500 ${
          isRunning 
            ? "bg-white/5 text-white border border-white/20 backdrop-blur-md" 
            : "bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.3)]"
        }`}
      >
        {isRunning ? "Pause Session" : "Start Focus"}
      </motion.button>

      <motion.button
        whileHover={{ rotate: 180, color: "#ef4444" }}
        transition={{ duration: 0.5 }}
        onClick={onReset}
        className="p-4 text-white/30"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
          <path d="M3 3v5h5"/>
        </svg>
      </motion.button>
    </div>
  );
}