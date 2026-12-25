import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { FULL_MONTHS, MONTHS, MONTH_RECOMMENDATIONS, PARKS } from '../data/safariData';
import { SriLankaMap } from '../components/SriLankaMap';
import { TrackMatrix } from '../components/TrackMatrix';
import { ClosingCTA } from '../components/ClosingCTA';

export const WhenToGoPage: React.FC = () => {
  const [monthIdx, setMonthIdx] = useState(1); // February default like video
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setMonthIdx((m) => (m + 1) % 12);
    }, 1500);
    return () => clearInterval(id);
  }, [playing]);

  const rec = MONTH_RECOMMENDATIONS[monthIdx];
  const bestPark = PARKS.find((p) => p.id === rec.bestPark) ?? PARKS[0];

  return (
    <main className="pt-16">
      {/* Interactive Monsoon Map Section */}
      <section className="bg-monsoon text-white min-h-[78vh] flex flex-col justify-between pt-14 sm:pt-20 pb-8 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] w-full mx-auto grid gap-10 lg:grid-cols-12 items-center flex-1">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[4.25rem] leading-[0.98]">
              The rain moves.
              <br />
              So do we.
            </h1>
            <p className="text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
              Sri Lanka has two rainy seasons, and they never cover the whole island for long.
              Somewhere it is always dry.
            </p>

            <div className="pt-4 space-y-2 border-t border-white/15 max-w-md">
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <span className="font-bold text-amber-diviya">{FULL_MONTHS[monthIdx]}</span>
                <span className="text-white/55">{rec.rainLabel}</span>
              </div>

              <div className="font-display font-extrabold text-3xl sm:text-5xl pt-1">
                Go to{' '}
                <Link
                  to={`/parks#${bestPark.id}`}
                  className="underline decoration-amber-diviya decoration-4 underline-offset-8 hover:text-amber-diviya transition-colors"
                >
                  {bestPark.name}
                </Link>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed pt-2">
                {rec.blurb}
              </p>
            </div>
          </div>

          {/* Right Animated Monsoon Map */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[410px]">
              <SriLankaMap
                mode="monsoon"
                recommendation={rec}
                selectedParkId={bestPark.id}
                onSelectPark={(id) => {
                  const foundIdx = MONTH_RECOMMENDATIONS.findIndex((r) => r.bestPark === id);
                  if (foundIdx >= 0) setMonthIdx(foundIdx);
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Month Scrubber Bar */}
        <div className="max-w-[1440px] w-full mx-auto pt-10 flex flex-col sm:flex-row sm:items-center gap-5 border-t border-white/10 mt-8">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors shrink-0"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? 'Pause' : 'Play the year'}
          </button>

          <div className="relative flex-1 grid grid-cols-12 items-center gap-1">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-white/15 pointer-events-none" />
            {MONTHS.map((m, idx) => {
              const active = idx === monthIdx;
              return (
                <button
                  key={m}
                  onClick={() => {
                    setPlaying(false);
                    setMonthIdx(idx);
                  }}
                  className="relative z-10 flex flex-col items-center justify-center py-2 group"
                >
                  <span
                    className={`px-2 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-obsidian text-white ring-2 ring-amber-diviya scale-110'
                        : 'text-white/60 group-hover:text-white'
                    }`}
                  >
                    {m}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Year Track Matrix */}
      <TrackMatrix variant="full" initialMonth={monthIdx} />

      <ClosingCTA />
    </main>
  );
};
