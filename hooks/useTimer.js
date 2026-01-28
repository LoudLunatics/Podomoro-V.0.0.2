"use client";
import { useState, useEffect, useRef } from 'react';

export const useTimer = (initialMinutes = 25) => {
  // Pastikan input selalu angka untuk mencegah NaN
  const startSeconds = Number(initialMinutes) * 60;
  const [seconds, setSeconds] = useState(startSeconds);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => {
          // Jika waktu habis (mencapai 1 ke 0)
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setRunning(false); // Menghentikan timer
            
            // Trigger audio bell saat waktu habis
            new Audio('/sounds/bell.mp3').play().catch(() => {});
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [running]);

  const toggle = () => {
    if (seconds <= 0) {
      setSeconds(startSeconds);
    }
    setRunning(!running);
  };

  const reset = () => {
    setRunning(false);
    clearInterval(timerRef.current);
    setSeconds(startSeconds);
  };

  const formatTime = () => {
    // Validasi anti-NaN
    const current = isNaN(seconds) ? 0 : seconds;
    const m = Math.floor(current / 60);
    const s = current % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return {
    isRunning: running,
    toggle,
    reset,
    formatTime: formatTime(),
    progress: seconds / startSeconds || 0
  };
};