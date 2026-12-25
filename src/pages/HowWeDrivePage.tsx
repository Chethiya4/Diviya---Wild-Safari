import React, { useState } from 'react';
import { EthicsSection } from '../components/EthicsSection';
import { ClosingCTA } from '../components/ClosingCTA';

export const HowWeDrivePage: React.FC = () => {
  // 50 metres (far left) to 0 metres (far right)
  const [metres, setMetres] = useState(50);

  const isAwake = metres < 30 && metres > 10;
  const isGone = metres <= 10;

  const stateTitle = isGone ? 'Gone.' : isAwake ? 'Awake.' : 'Asleep.';
  const stateBody = isGone
    ? 'Gone for you, and gone for every jeep that comes after you.'
    : isAwake
    ? 'It has stopped resting and started watching. Its morning is now about you.'
    : 'At 30 metres we stop, engine off. It knows we are here and does not care.';

  // Position along track: 50m -> 6%, 0m -> 94%
  const progress = (50 - metres) / 50; // 0 to 1
  const jeepLeft = 6 + progress * 88;
  // 30m marker corresponds to progress = (50 - 30) / 50 = 0.4
  const stopLineLeft = 6 + 0.4 * 88;

  // Dynamic photo feel
  const imgScale = isGone ? 1.18 : isAwake ? 1.09 + (30 - metres) * 0.004 : 1.02 + progress * 0.04;
  const imgOpacity = isGone ? 0.14 : 1;

  return (
    <main className="pt-16 bg-obsidian text-white">
      {/* Interactive 30-Metre Distance Simulator */}
      <section className="relative h-[86vh] min-h-[580px] max-h-[820px] w-full overflow-hidden flex flex-col justify-between bg-[#1b2217]">
        {/* Branch Leopard Background */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/branch-leopard.jpg"
            alt="Sri Lankan leopard resting on a tree branch"
            className="w-full h-full object-cover object-[28%_48%] transition-all duration-700 ease-out"
            style={{
              transform: `scale(${imgScale.toFixed(3)})`,
              opacity: imgOpacity,
              filter: isAwake
                ? 'contrast(1.12) saturate(1.15) brightness(0.92)'
                : isGone
                ? 'blur(6px) grayscale(0.45) brightness(0.6)'
                : 'brightness(0.94)',
            }}
          />
          {/* Subtle empty-canopy haze when gone */}
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: isGone ? 1 : 0,
              background:
                'radial-gradient(ellipse at 50% 42%, rgba(56,64,46,0.68) 0%, rgba(17,19,15,0.92) 78%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/65 via-transparent to-obsidian/35" />
        </div>

        {/* Top-Left Dynamic Editorial Narrative */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 pt-12 sm:pt-16">
          <div className="max-w-md space-y-4">
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[4.25rem] leading-[0.98] text-white">
              Drag the
              <br />
              jeep closer.
            </h1>

            <div className="pt-2 space-y-2">
              <div
                className={`font-display font-extrabold text-2xl sm:text-3xl transition-colors duration-300 ${
                  isGone
                    ? 'text-red-400'
                    : isAwake
                    ? 'text-amber-diviya'
                    : 'text-amber-diviya'
                }`}
              >
                {stateTitle}
              </div>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {stateBody}
              </p>
            </div>

            {isGone && (
              <div className="pt-2">
                <button
                  onClick={() => setMetres(50)}
                  className="px-5 py-2.5 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors shadow-lg"
                >
                  Let it sleep again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Subtle alert glow on branch when awake */}
        {isAwake && (
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex justify-center pointer-events-none">
            <div className="px-4 py-1.5 rounded-full bg-obsidian/70 border border-amber-diviya/50 text-amber-diviya text-xs font-semibold backdrop-blur-md">
              Too close — inside the 30 metre line
            </div>
          </div>
        )}

        {/* Bottom Dusty Track Ruler + Draggable Jeep */}
        <div
          className="relative z-30 w-full h-36 sm:h-40 select-none flex flex-col justify-end"
          style={{
            background:
              'linear-gradient(180deg, rgba(164,120,76,0.92) 0%, rgba(190,140,86,0.96) 55%, rgba(128,88,52,0.98) 100%)',
            borderTop: '4px solid rgba(58,64,42,0.9)',
          }}
        >
          {/* Tyre track texture strips */}
          <div className="absolute inset-x-0 top-[44%] h-2 bg-obsidian/10 pointer-events-none" />
          <div className="absolute inset-x-0 top-[62%] h-2 bg-obsidian/10 pointer-events-none" />

          {/* 30-metre ethical stop dashed vertical line */}
          <div
            className="absolute top-0 bottom-0 border-l-2 border-dashed border-amber-diviya z-10 pointer-events-none"
            style={{ left: `${stopLineLeft}%` }}
          >
            <span className="absolute top-3 left-2 text-[11px] sm:text-xs font-bold text-white bg-obsidian/70 px-2 py-0.5 rounded-sm whitespace-nowrap">
              We stop here
            </span>
          </div>

          {/* Ruler ticks 50 -> 0 */}
          <div className="absolute inset-x-0 bottom-3 pointer-events-none">
            {[50, 40, 30, 20, 10, 0].map((val) => {
              const left = 6 + ((50 - val) / 50) * 88;
              return (
                <div
                  key={val}
                  className="absolute -translate-x-1/2 flex flex-col items-center gap-1"
                  style={{ left: `${left}%` }}
                >
                  <span className="w-[1.5px] h-3 bg-white/70" />
                  <span className="text-[11px] font-bold text-white tabular-nums drop-shadow">
                    {val}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Draggable Jeep Indicator */}
          <div
            className="absolute top-[34%] -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center"
            style={{ left: `${jeepLeft}%` }}
          >
            {/* Distance Badge */}
            <div
              className={`mb-2 px-3 py-1 rounded-sm text-xs sm:text-sm font-extrabold tabular-nums shadow-lg whitespace-nowrap transition-colors ${
                isGone
                  ? 'bg-red-500 text-white'
                  : isAwake
                  ? 'bg-amber-diviya text-obsidian ring-2 ring-obsidian/20'
                  : 'bg-amber-diviya text-obsidian'
              }`}
            >
              {metres} {metres === 1 ? 'metre' : 'metres'}
            </div>

            {/* Clean Top-Down Side-Facing Safari Jeep SVG */}
            <svg
              width="92"
              height="44"
              viewBox="0 0 92 44"
              className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.55)]"
            >
              {/* Spare tire left rear */}
              <rect x="2" y="13" width="6" height="18" rx="2" fill="#1F1F1D" />
              {/* Chassis */}
              <rect x="8" y="6" width="76" height="32" rx="6" fill="#4B5840" stroke="#22291E" strokeWidth="2" />
              {/* Open rear bed seats */}
              <rect x="13" y="10" width="38" height="24" rx="2" fill="#2A3124" />
              <rect x="16" y="12" width="10" height="8" rx="1.5" fill="#8B6847" />
              <rect x="16" y="24" width="10" height="8" rx="1.5" fill="#8B6847" />
              <rect x="30" y="12" width="10" height="8" rx="1.5" fill="#8B6847" />
              <rect x="30" y="24" width="10" height="8" rx="1.5" fill="#8B6847" />
              {/* Front canopy roof */}
              <rect x="52" y="8" width="14" height="28" rx="2" fill="#5D6B4F" stroke="#2E3626" strokeWidth="1.2" />
              {/* Windshield & hood */}
              <rect x="66" y="10" width="4" height="24" rx="1" fill="#A6BDC9" opacity="0.7" />
              <rect x="70" y="9" width="14" height="26" rx="4" fill="#4B5840" />
              {/* Headlights */}
              <circle cx="84" cy="14" r="2.2" fill="#FFF3B0" />
              <circle cx="84" cy="30" r="2.2" fill="#FFF3B0" />
              {/* Bull bar */}
              <rect x="85" y="10" width="3" height="24" rx="1" fill="#1B1E18" />
            </svg>
          </div>

          {/* Invisible Full-Width Range Input for effortless mouse & touch drag */}
          <input
            type="range"
            min={0}
            max={50}
            step={1}
            value={50 - metres}
            onChange={(e) => setMetres(50 - Number(e.target.value))}
            aria-label="Drag the jeep closer to the leopard (50 metres to 0 metres)"
            className="diviya-range absolute inset-0 w-full h-full z-30 opacity-0"
          />
        </div>
      </section>

      <EthicsSection showLink={false} />
      <ClosingCTA />
    </main>
  );
};
