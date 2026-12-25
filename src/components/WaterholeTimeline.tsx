import React, { useRef, useState } from 'react';
import { WATERHOLE_MOMENTS } from '../data/safariData';

/**
 * Quadratic Bezier sun arc matching the sweeping left-to-top curve from the video.
 * ViewBox: 0 0 1200 500
 */
const P0 = { x: 112, y: 420 };
const P1 = { x: 100, y: 95 };
const P2 = { x: 480, y: 58 };

function pointOnArc(t: number) {
  const mt = 1 - t;
  return {
    x: mt * mt * P0.x + 2 * mt * t * P1.x + t * t * P2.x,
    y: mt * mt * P0.y + 2 * mt * t * P1.y + t * t * P2.y,
  };
}

function closestT(px: number, py: number) {
  let bestT = 0;
  let bestD = Infinity;
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const pt = pointOnArc(t);
    const d = Math.hypot(pt.x - px, pt.y - py);
    if (d < bestD) {
      bestD = d;
      bestT = t;
    }
  }
  return bestT;
}

function formatTime(progress: number): string {
  const startMin = 4 * 60 + 45;
  const endMin = 10 * 60 + 30;
  const total = Math.round(startMin + (endMin - startMin) * progress);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export const WaterholeTimeline: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [arcProgress, setArcProgress] = useState(0.04); // 04:45 default
  const [dragging, setDragging] = useState(false);

  // Pick nearest discrete wildlife moment for crisp storytelling
  const activeMoment = WATERHOLE_MOMENTS.reduce((prev, curr) =>
    Math.abs(curr.arcProgress - arcProgress) < Math.abs(prev.arcProgress - arcProgress)
      ? curr
      : prev
  );

  const sunPos = pointOnArc(arcProgress);
  const isBrightSky = arcProgress > 0.36;

  const updateFromClient = (clientX: number, clientY: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 1200;
    const y = ((clientY - rect.top) / rect.height) * 500;
    setArcProgress(closestT(x, y));
  };

  return (
    <section className="relative bg-obsidian overflow-hidden select-none">
      {/* Main Waterhole Canvas */}
      <div
        className="relative h-[68vh] min-h-[480px] max-h-[680px] w-full overflow-hidden"
        onPointerMove={(e) => dragging && updateFromClient(e.clientX, e.clientY)}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        {/* Crossfading wildlife moments */}
        {WATERHOLE_MOMENTS.map((m) => {
          const isCurrent = m.id === activeMoment.id;
          return (
            <div
              key={m.id}
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: isCurrent ? 1 : 0 }}
            >
              <img
                src={m.image}
                alt={m.callout}
                draggable={false}
                className="w-full h-full object-cover object-center transition-all duration-700"
                style={{ filter: m.filter }}
              />
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{ background: m.skyTint }}
              />
            </div>
          );
        })}

        {/* Sun Arc SVG */}
        <svg
          ref={svgRef}
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        >
          <defs>
            <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7CC" stopOpacity="1" />
              <stop offset="35%" stopColor="#F4BC43" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#E9AD3B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E9AD3B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Curved track arc */}
          <path
            d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2"
            strokeDasharray="1 0"
          />

          {/* Preset ticks */}
          {WATERHOLE_MOMENTS.map((m) => {
            const p = pointOnArc(m.arcProgress);
            return (
              <circle
                key={m.id}
                cx={p.x}
                cy={p.y}
                r="4"
                fill={m.id === activeMoment.id ? '#E9AD3B' : 'rgba(255,255,255,0.65)'}
              />
            );
          })}

          {/* Draggable Glowing Sun Orb */}
          <g
            transform={`translate(${sunPos.x}, ${sunPos.y})`}
            className="pointer-events-auto"
            style={{ cursor: dragging ? 'grabbing' : 'grab' }}
            onPointerDown={(e) => {
              e.stopPropagation();
              (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
              setDragging(true);
            }}
          >
            <circle r="48" fill="url(#sun-glow)" />
            <circle r="20" fill="#FFF3BD" stroke="#E9AD3B" strokeWidth="3" />
            <circle r="9" fill="#E9AD3B" />
          </g>
        </svg>

        {/* Wildlife annotation callout card */}
        <div
          key={activeMoment.id}
          className="hidden sm:flex absolute z-20 flex-col items-start pointer-events-none transition-all duration-500"
          style={{
            left: activeMoment.calloutPos.left,
            top: activeMoment.calloutPos.top,
          }}
        >
          <div className="bg-amber-diviya text-obsidian px-4 py-2.5 text-xs sm:text-sm font-semibold max-w-[230px] shadow-xl leading-snug">
            {activeMoment.callout}
          </div>
          <div
            className="ml-6 w-[2px] bg-amber-diviya/90"
            style={{ height: `${activeMoment.pointerHeight}px` }}
          />
          <span className="ml-[21px] w-2 h-2 rounded-full bg-amber-diviya shadow" />
        </div>

        {/* Right Headline */}
        <div className="absolute top-12 sm:top-16 right-6 sm:right-12 lg:right-16 z-20 max-w-md text-right pointer-events-none">
          <h2
            className={`font-display font-extrabold text-4xl sm:text-6xl leading-[0.98] transition-colors duration-500 ${
              isBrightSky
                ? 'text-obsidian drop-shadow-[0_1px_16px_rgba(255,255,255,0.65)]'
                : 'text-white'
            }`}
          >
            Drag the sun.
          </h2>
          <p
            className={`text-sm sm:text-base mt-3 max-w-xs ml-auto leading-relaxed transition-colors duration-500 ${
              isBrightSky ? 'text-obsidian/80' : 'text-white/80'
            }`}
          >
            One waterhole in Yala, and who comes to drink while you are on your way.
          </p>
        </div>
      </div>

      {/* Bottom Time & Story Strip */}
      <div className="bg-obsidian text-white border-t border-white/10 px-6 sm:px-8 lg:px-12 py-6">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6 sm:gap-10">
            <div className="font-display font-extrabold text-4xl sm:text-5xl text-amber-diviya tabular-nums min-w-[130px]">
              {formatTime(arcProgress)}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-white/50 font-medium">
                Where you are
              </p>
              <p className="text-sm sm:text-base font-medium text-white/95 mt-0.5 max-w-md">
                {activeMoment.note}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
            {WATERHOLE_MOMENTS.map((m) => {
              const active = m.id === activeMoment.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setArcProgress(m.arcProgress)}
                  className={`relative pb-1.5 text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                    active ? 'text-amber-diviya' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {m.time}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-amber-diviya rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
