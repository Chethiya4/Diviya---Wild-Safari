import React from 'react';
import { Link } from 'react-router-dom';

export const ClosingCTA: React.FC = () => {
  return (
    <section className="relative min-h-[78vh] w-full flex items-end overflow-hidden bg-obsidian">
      <img
        src="/images/dusk-cta.jpg"
        alt="Sri Lankan leopard pausing on a dusk dirt track in Yala"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/88 via-obsidian/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-32">
        <div className="max-w-lg space-y-5">
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-white">
            Your turn
            <br />
            to look.
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-sm">
            Tell us the month and how many you are. We answer the same day with a park, a
            tracker and a jeep.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/safaris/yala-first-light"
              className="px-6 py-3 rounded-md bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors"
            >
              Book a jeep
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-md border border-white/60 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            >
              Ask us first
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
