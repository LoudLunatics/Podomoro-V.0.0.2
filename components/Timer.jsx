// src/components/Timer.jsx
"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function Timer({ timeString, progress }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        {/* Progress Circle (Aesthetic Indicator) */}
        <svg className="w-80 h-80 -rotate-90">
          <circle
            cx="160" cy="160" r="150"
            className="stroke-white/5 fill-none"
            strokeWidth="4"
          />
          <motion.circle
            cx="160" cy="160" r="150"
            className="stroke-white/40 fill-none"
            strokeWidth="4"
            strokeDasharray="942"
            animate={{ strokeDashoffset: 942 - (942 * progress) }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>

        {/* Time Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={timeString}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-7xl font-mono font-extralight text-white tracking-tighter"
            >
              {timeString}
            </motion.h1>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}