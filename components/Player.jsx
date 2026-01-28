"use client";
import { useRef, useEffect } from 'react';

export default function Player({ isRunning }) {
  const audioRef = useRef(null);
  const audioPath = "/sounds/Less_talk...._more_action._Lo-fi_for_study_work_with_Rain_sounds_48kbps.mp4"; 

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isRunning) {
      audio.play().catch((error) => {
        // Abaikan error jika play di-interrupt oleh pause (hal yang wajar saat toggle cepat)
        if (error.name !== "AbortError") {
          console.warn("Playback failed:", error);
        }
      });
    } else {
      audio.pause();
    }
  }, [isRunning]);

  return (
    <audio
      ref={audioRef}
      src={audioPath}
      loop
      preload="auto"
      className="hidden"
    />
  );
}