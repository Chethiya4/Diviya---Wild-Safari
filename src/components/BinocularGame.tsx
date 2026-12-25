import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BINOCULAR_ANIMALS, HiddenAnimal } from '../data/safariData';

const STATUS_MESSAGES = [
  'Move slowly. Hold still on anything that looks wrong.',
  'That is one.',
  'Two. You are getting it.',
  'Three down, three to go.',
  'Four. The next ones are harder.',
  'Five. One left.',
  'You found every single one.',
];

export const BinocularGame: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [cursor, setCursor] = useState({ x: 52, y: 50 }); // percentage
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [hoveredAnimal, setHoveredAnimal] = useState<HiddenAnimal | null>(null);
  const [showComplete, setShowComplete] = useState(false);

  const updatePointer = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setCursor({ x, y });

    // Check proximity to any hidden animal
    let nearest: HiddenAnimal | null = null;
    let bestDist = Infinity;
    for (const animal of BINOCULAR_ANIMALS) {
      const dx = x - animal.x;
      const dy = (y - animal.y) * 0.85; // account for aspect ratio
      const d = Math.hypot(dx, dy);
      if (d <= animal.radius && d < bestDist) {
        bestDist = d;
        nearest = animal;
      }
    }
    setHoveredAnimal(nearest);
  };

  // Auto-mark animal after holding over it briefly
  useEffect(() => {
    if (!active || !hoveredAnimal) return;
    if (foundIds.includes(hoveredAnimal.id)) return;

    const timer = setTimeout(() => {
      setFoundIds((prev) => {
        if (prev.includes(hoveredAnimal.id)) return prev;
        const next = [...prev, hoveredAnimal.id];
        if (next.length === BINOCULAR_ANIMALS.length) {
          setTimeout(() => setShowComplete(true), 700);
        }
        return next;
      });
    }, 340);

    return () => clearTimeout(timer);
  }, [active, hoveredAnimal, foundIds]);

  const handleStart = () => {
    setActive(true);
    setShowComplete(false);
  };

  const handleStop = () => {
    setActive(false);
    setShowComplete(false);
    setHoveredAnimal(null);
  };

  const handleReset = () => {
    setFoundIds([]);
    setShowComplete(false);
    setHoveredAnimal(null);
    setActive(true);
  };

  // Twin-circle SVG mask coordinates in percentage/viewBox space
  const maskStyle = active
    ? {
        WebkitMaskImage:
          'radial-gradient(circle 128px at calc(var(--bx) - 82px) var(--by), #000 72%, rgba(0,0,0,0.4) 90%, transparent 100%), radial-gradient(circle 128px at calc(var(--bx) + 82px) var(--by), #000 72%, rgba(0,0,0,0.4) 90%, transparent 100%)',
        maskImage:
          'radial-gradient(circle 128px at calc(var(--bx) - 82px) var(--by), #000 72%, rgba(0,0,0,0.4) 90%, transparent 100%), radial-gradient(circle 128px at calc(var(--bx) + 82px) var(--by), #000 72%, rgba(0,0,0,0.4) 90%, transparent 100%)',
      }
    : undefined;

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => active && updatePointer(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (!active || !e.touches[0]) return;
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }}
      className={`relative w-full h-[82vh] min-h-[540px] max-h-[820px] overflow-hidden bg-obsidian select-none ${
        active && !showComplete ? 'binocular-active' : ''
      }`}
      style={
        {
          '--bx': `${cursor.x}%`,
          '--by': `${cursor.y}%`,
        } as React.CSSProperties
      }
    >
      {/* Base scene (darkened when binoculars are active) */}
      <img
        src="/images/binocular-scene.jpg"
        alt="Dawn safari scene viewed from the back of a jeep"
        draggable={false}
        className={`w-full h-full object-cover object-center transition-all duration-500 ${
          active ? 'brightness-[0.22] contrast-110' : 'brightness-100'
        }`}
      />

      {/* Magnified bright view inside the dual binocular lenses */}
      {active && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            ...maskStyle,
            transformOrigin: `${cursor.x}% ${cursor.y}%`,
          }}
        >
          <img
            src="/images/binocular-scene.jpg"
            alt=""
            draggable={false}
            className="w-full h-full object-cover object-center"
            style={{
              transformOrigin: `${cursor.x}% ${cursor.y}%`,
              transform: 'scale(1.16)',
            }}
          />
          {/* Subtle glass optical tint inside binocular ring */}
          <div className="absolute inset-0 bg-amber-diviya/5" />
        </div>
      )}

      {/* Subtle golden lens bezel ring following cursor */}
      {active && !showComplete && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20"
          style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
        >
          <svg width="390" height="260" viewBox="0 0 390 260" className="overflow-visible">
            <defs>
              <radialGradient id="lens-rim" cx="50%" cy="50%" r="50%">
                <stop offset="86%" stopColor="rgba(0,0,0,0)" />
                <stop offset="96%" stopColor="rgba(0,0,0,0.65)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.9)" />
              </radialGradient>
            </defs>
            <circle cx="113" cy="130" r="122" fill="url(#lens-rim)" stroke="rgba(233,173,59,0.22)" strokeWidth="1.5" />
            <circle cx="277" cy="130" r="122" fill="url(#lens-rim)" stroke="rgba(233,173,59,0.22)" strokeWidth="1.5" />
            {/* Tiny center rangefinder crosshair */}
            <circle cx="195" cy="130" r="2.5" fill="#E9AD3B" opacity="0.65" />
          </svg>
        </div>
      )}

      {/* Live Sinhala + English spotting badge */}
      {active && hoveredAnimal && !showComplete && (
        <div
          className="pointer-events-none absolute z-30 -translate-x-1/2 transition-all duration-150"
          style={{
            left: `${hoveredAnimal.x}%`,
            top: `calc(${hoveredAnimal.y}% + 36px)`,
          }}
        >
          <div className="px-4 py-1.5 rounded-sm bg-amber-diviya text-obsidian shadow-xl whitespace-nowrap flex items-baseline gap-2">
            <span className="font-display font-extrabold text-lg">{hoveredAnimal.sinhala}</span>
            <span className="text-sm font-medium text-obsidian/85">{hoveredAnimal.english}</span>
          </div>
        </div>
      )}

      {/* Initial Editorial Intro Overlay */}
      {!active && (
        <div className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-14 sm:pt-20 flex flex-col items-end text-right pointer-events-none">
          <div className="max-w-lg space-y-4 pointer-events-auto">
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[4rem] leading-[1.0] text-obsidian/90 drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]">
              Now find it again.
            </h2>
            <p className="text-sm sm:text-base text-obsidian/80 leading-relaxed max-w-sm ml-auto">
              Five more animals are out there this morning. Take the binoculars and look for
              yourself.
            </p>
            <div className="pt-1 flex justify-end gap-3">
              <button
                onClick={handleStart}
                className="px-5 py-2.5 rounded-sm bg-obsidian hover:bg-obsidian/85 text-white font-semibold text-sm transition-colors shadow-lg"
              >
                Take the binoculars
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Completion Card ("Six out of six.") */}
      {active && showComplete && (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-6 bg-obsidian/35 backdrop-blur-[2px]">
          <div className="bg-cream text-obsidian max-w-md w-full p-8 sm:p-10 shadow-2xl space-y-4">
            <h3 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em]">
              Six out of six.
            </h3>
            <p className="text-sm sm:text-base text-obsidian/75 leading-relaxed">
              You have a tracker's eyes. The real thing starts at a quarter past five in the
              morning.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/safaris/yala-first-light"
                className="px-5 py-2.5 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors"
              >
                Plan a morning
              </Link>
              <button
                onClick={handleReset}
                className="px-4 py-2.5 rounded-sm border border-obsidian/20 hover:bg-obsidian/5 text-obsidian font-semibold text-sm transition-colors"
              >
                Look again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Spotting HUD Bar when binoculars are up */}
      {active && (
        <div className="absolute bottom-0 inset-x-0 z-30 bg-obsidian/92 border-t border-white/10 backdrop-blur-md px-5 sm:px-8 lg:px-12 py-4">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-[200px]">
              <div className="text-sm font-bold text-white">
                {foundIds.length} of {BINOCULAR_ANIMALS.length} spotted
              </div>
              <div className="text-xs text-white/60 mt-0.5">
                {STATUS_MESSAGES[foundIds.length]}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              {BINOCULAR_ANIMALS.map((a) => {
                const found = foundIds.includes(a.id);
                return (
                  <div key={a.id} className="flex flex-col items-center min-w-[66px]">
                    <span
                      className={`h-1.5 w-full rounded-full transition-colors duration-300 ${
                        found ? 'bg-amber-diviya' : 'bg-white/20'
                      }`}
                    />
                    <span
                      className={`text-[11px] font-semibold mt-1.5 transition-opacity ${
                        found ? 'text-white opacity-100' : 'text-white/25 opacity-70'
                      }`}
                    >
                      {found ? a.sinhala.replace('!', '') : '—'}
                    </span>
                    <span className="text-[10px] text-white/50">
                      {found ? a.english : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleStop}
              className="px-4 py-2 rounded-sm bg-white hover:bg-white/90 text-obsidian font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Put them down
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
