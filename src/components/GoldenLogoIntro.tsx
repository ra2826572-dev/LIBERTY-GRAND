import React, { useEffect, useState } from 'react';
import { Crown } from 'lucide-react';

export const GoldenLogoIntro: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    if (phase === 'visible') {
      const exitTimer = window.setTimeout(() => {
        setPhase('exiting');
      }, 1850);
      return () => window.clearTimeout(exitTimer);
    }

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 720);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      onClick={() => setPhase('exiting')}
      role="presentation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#122D21_0%,#0B1B14_55%,#050D09_100%)] transition-all duration-700 ease-out cursor-pointer ${
        phase === 'exiting' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Ambient Golden Glow */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#C5A059]/15 blur-3xl pointer-events-none" />

      {/* Emblem & Rotating Golden Ring */}
      <div className="relative flex items-center justify-center mb-7">
        <div className="intro-ring absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#C5A059]/70 border-t-[#FFF4C4]" />
        <div className="intro-ring absolute w-22 h-22 sm:w-26 sm:h-26 rounded-full border border-[#E5C368]/35" />
        <div className="intro-emblem relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold-gradient flex items-center justify-center shadow-[0_0_35px_rgba(229,195,104,0.45)]">
          <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-[#0B1B14]" />
        </div>
      </div>

      {/* Shimmering Golden Brand Title */}
      <h1 className="intro-title-shimmer font-serif-luxury text-4xl sm:text-6xl font-bold uppercase tracking-[0.16em] text-center px-4">
        Liberty Grand
      </h1>

      {/* Expanding Gold Divider Line */}
      <div className="intro-divider w-40 sm:w-56 h-[1.5px] my-3 bg-gradient-to-r from-transparent via-[#E5C368] to-transparent" />

      {/* Subtitle */}
      <p className="intro-subtitle text-[11px] sm:text-xs font-semibold uppercase tracking-[0.38em] text-[#E5C368]/90">
        Marquee Faisalabad
      </p>
    </div>
  );
};
