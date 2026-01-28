"use client";
import { useTimer } from '@/hooks/useTimer';
import Timer from '@/components/Timer';
import Controls from '@/components/Controls';
import Player from '@/components/Player';
import Rain from '@/components/Rain';

export default function DeepWorkPage() {
  const { isRunning, toggle, reset, formatTime, progress } = useTimer(25);

  return (
    <main className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-slate-900 via-[#1e293b] to-slate-900 overflow-hidden">
      <div className="mesh-gradient" />
      <Rain />
      
      <div className="glass p-16 rounded-[60px] animate-float flex flex-col items-center z-10">
        <div className="timer-number text-8xl font-extralight text-white mb-12">
          {formatTime}
        </div>

        <Controls 
          isRunning={isRunning} 
          onToggle={toggle} 
          onReset={reset} 
        />
      </div>

      {/* Cukup panggil tanpa URL */}
      <Player isRunning={isRunning} />
    </main>
  );
}