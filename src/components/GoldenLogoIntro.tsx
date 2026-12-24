import React, { useEffect, useState } from 'react';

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

      {/* Liberty Grand Marquee Official Golden Logo */}
      <div className="intro-emblem relative flex items-center justify-center px-6">
        <img
          src="/assets/liberty-logo-transparent.png"
          alt="Liberty Grand Marquee"
          className="logo-gold-enter w-64 sm:w-80 md:w-96 h-auto object-contain"
        />
      </div>

      {/* Expanding Gold Divider Line */}
      <div className="intro-divider w-44 sm:w-64 h-[1.5px] my-4 bg-gradient-to-r from-transparent via-[#E5C368] to-transparent" />

      {/* Subtitle */}
      <p className="intro-subtitle text-[11px] sm:text-xs font-semibold uppercase tracking-[0.38em] text-[#E5C368]/90 text-center px-4">
        Faisalabad's Premier Wedding Venue
      </p>
    </div>
  );
};
