"use client";
import { useEffect, useState } from 'react';

export default function Rain() {
  const [drops, setDrops] = useState([]);
  const [splashes, setSplashes] = useState([]);

  useEffect(() => {
    // Lapisan belakang: gerimis, lambat
    const backDrops = Array.from({ length: 80 }).map((_, i) => ({
      id: `back-${i}`,
      left: Math.random() * 120 - 10,
      delay: Math.random() * 4,
      duration: 0.9 + Math.random() * 0.6,
      type: 'back'
    }));

    // Lapisan tengah: hujan normal
    const midDrops = Array.from({ length: 50 }).map((_, i) => ({
      id: `mid-${i}`,
      left: Math.random() * 120 - 10,
      delay: Math.random() * 4,
      duration: 0.6 + Math.random() * 0.4,
      type: 'mid'
    }));

    // Lapisan depan: tetesan besar, cepat
    const frontDrops = Array.from({ length: 30 }).map((_, i) => ({
      id: `front-${i}`,
      left: Math.random() * 120 - 10,
      delay: Math.random() * 4,
      duration: 0.4 + Math.random() * 0.2,
      type: 'front'
    }));

    setDrops([...backDrops, ...midDrops, ...frontDrops]);

    const newSplashes = Array.from({ length: 40 }).map((_, i) => ({
      id: `splash-${i}`,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 0.5 + Math.random() * 0.3
    }));
    setSplashes(newSplashes);
  }, []);

  const getDropClassName = (type) => {
    if (type === 'front') return 'w-0.5 h-20 bg-gradient-to-b from-transparent via-blue-200/80 to-blue-200/80';
    if (type === 'mid') return 'w-px h-12 bg-gradient-to-b from-transparent via-blue-200/50 to-blue-200/50';
    return 'w-px h-8 bg-gradient-to-b from-transparent via-blue-200/30 to-blue-200/30';
  };

  const getAnimationName = (type) => {
    if (type === 'front') return 'fall-front';
    if (type === 'mid') return 'fall-mid';
    return 'fall-back';
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Lantai Basah (Glow Effect) */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-blue-400/15 via-blue-400/5 to-transparent blur-lg" />

      {drops.map((drop) => (
        <div
          key={drop.id}
          className={`absolute ${getDropClassName(drop.type)}`}
          style={{
            left: `${drop.left}%`,
            top: '-30%',
            animationName: getAnimationName(drop.type),
            animationDuration: `${drop.duration}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationDelay: `-${drop.delay}s`
          }}
        />
      ))}

      {/* Cipratan (Splashes) */}
      {splashes.map((splash) => (
        <div
          key={splash.id}
          className="absolute bottom-0 w-1 h-px bg-blue-200/50 rounded-full"
          style={{
            left: `${splash.left}%`,
            animation: `splash ${splash.duration}s ease-out infinite`,
            animationDelay: `-${splash.delay}s`
          }}
        />
      ))}

      <style jsx global>{`
        @keyframes fall-back {
          from { transform: translateY(0vh) translateX(-5vw) rotate(15deg); }
          to { transform: translateY(120vh) translateX(5vw) rotate(15deg); }
        }
        @keyframes fall-mid {
          from { transform: translateY(0vh) translateX(-10vw) rotate(15deg); }
          to { transform: translateY(120vh) translateX(10vw) rotate(15deg); }
        }
        @keyframes fall-front {
          from { transform: translateY(0vh) translateX(-15vw) rotate(15deg); }
          to { transform: translateY(120vh) translateX(15vw) rotate(15deg); }
        }
        @keyframes splash {
          0% {
            transform: scale(0, 0);
            opacity: 1;
          }
          80% {
            transform: scale(3, 0.3);
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}