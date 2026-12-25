import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { SAFARIS } from '../data/safariData';

/** Exact seat centers measured on public/images/jeep-topdown.jpg (3:4 portrait) */
const SEAT_SLOTS = [
  { x: 41.5, y: 55.2, hatColor: '#C8A977', shirt: '#495E42', hair: '#2A1D15' },
  { x: 58.5, y: 55.2, hatColor: '#DED4BE', shirt: '#9A5B3C', hair: '#3B281B' },
  { x: 41.5, y: 65.2, hatColor: '#5C6F52', shirt: '#2E4357', hair: '#1E1612' },
  { x: 58.5, y: 65.2, hatColor: '#C69D5E', shirt: '#D7CBB1', hair: '#4A3423' },
  { x: 41.5, y: 75.5, hatColor: '#E5DEC9', shirt: '#6C4B32', hair: '#2B201A' },
  { x: 58.5, y: 75.5, hatColor: '#7A6848', shirt: '#3B4837', hair: '#1A1412' },
];

export const FillTheJeep: React.FC = () => {
  const [people, setPeople] = useState(2);

  const fmtPrice = (total: number) => {
    const each = total / people;
    return Number.isInteger(each) ? `$${each}` : `$${each.toFixed(1).replace(/\.0$/, '')}`;
  };

  return (
    <section className="grid lg:grid-cols-12 bg-cream text-obsidian">
      {/* Left: Overhead Jeep Drone Photo with Dynamic Seated Travelers */}
      <div className="lg:col-span-5 relative bg-[#6E563B] flex items-center justify-center overflow-hidden min-h-[520px] lg:min-h-full">
        <div className="relative w-full h-full max-w-[680px] aspect-[3/4] lg:aspect-auto lg:h-full">
          <img
            src="/images/jeep-topdown.jpg"
            alt="Top-down view of an open safari jeep on a red-earth track"
            className="w-full h-full object-cover object-center"
          />

          {/* Top-down SVG passenger tokens seated in exact seat positions */}
          {SEAT_SLOTS.map((seat, idx) => {
            const occupied = idx < people;
            return (
              <div
                key={idx}
                className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                style={{
                  left: `${seat.x}%`,
                  top: `${seat.y}%`,
                  width: '12.5%',
                  opacity: occupied ? 1 : 0,
                  transform: occupied
                    ? 'translate(-50%, -50%) scale(1)'
                    : 'translate(-50%, -50%) scale(0.55)',
                  pointerEvents: 'none',
                }}
              >
                <svg viewBox="0 0 80 80" className="w-full h-auto drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]">
                  {/* Shoulders */}
                  <ellipse cx="40" cy="44" rx="28" ry="18" fill={seat.shirt} />
                  {/* Small shoulder bag / backpack */}
                  <rect x="26" y="18" width="28" height="14" rx="5" fill="#29241D" opacity="0.65" />
                  {/* Sun hat brim */}
                  <ellipse cx="40" cy="44" rx="19" ry="17" fill={seat.hatColor} />
                  {/* Hat ribbon */}
                  <ellipse cx="40" cy="43" rx="12.5" ry="11" fill="none" stroke="rgba(30,24,18,0.42)" strokeWidth="2.4" />
                  {/* Hat crown */}
                  <ellipse cx="40" cy="42.5" rx="11.5" ry="10" fill={seat.hatColor} filter="brightness(0.95)" />
                  {/* Tiny hair edge peek */}
                  <path
                    d="M27 36 Q40 27 53 36"
                    fill="none"
                    stroke={seat.hair}
                    strokeWidth="2.5"
                    opacity="0.3"
                  />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Tiny floating seat indicator chip */}
        <button
          onClick={() => setPeople((p) => (p >= 6 ? 1 : p + 1))}
          className="absolute bottom-5 left-5 px-3.5 py-2 rounded-full bg-obsidian/80 hover:bg-obsidian text-white text-xs font-semibold backdrop-blur-md transition-colors shadow-lg"
        >
          {people} of 6 seats filled — click to add
        </button>
      </div>

      {/* Right: Interactive Pricing List */}
      <div className="lg:col-span-7 px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.0]">
            Fill the jeep.
          </h2>
          <p className="text-sm sm:text-base text-obsidian/70 mt-3 max-w-md leading-relaxed">
            You pay for the jeep, not for each person. Take a seat, add your people, and every
            price below changes with you.
          </p>

          {/* Group Size Stepper */}
          <div className="mt-8 pb-6 border-b border-obsidian/15 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setPeople((p) => Math.max(1, p - 1))}
                disabled={people <= 1}
                className="w-10 h-10 rounded-full bg-obsidian text-white flex items-center justify-center hover:bg-obsidian/85 disabled:opacity-30 transition-colors"
                aria-label="Remove person"
              >
                <Minus size={18} />
              </button>
              <div className="font-display font-extrabold text-xl sm:text-2xl min-w-[104px] text-center tabular-nums">
                {people} {people === 1 ? 'person' : 'people'}
              </div>
              <button
                onClick={() => setPeople((p) => Math.min(6, p + 1))}
                disabled={people >= 6}
                className="w-10 h-10 rounded-full bg-obsidian text-white flex items-center justify-center hover:bg-obsidian/85 disabled:opacity-30 transition-colors"
                aria-label="Add person"
              >
                <Plus size={18} />
              </button>
            </div>
            <span className="text-xs sm:text-sm text-obsidian/55">
              Driver and tracker sit in front and are included.
            </span>
          </div>

          {/* Live Safari Pricing List */}
          <div className="divide-y divide-obsidian/12">
            {SAFARIS.map((safari) => (
              <div
                key={safari.slug}
                className="py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 group"
              >
                <Link
                  to={`/safaris/${safari.slug}`}
                  className="w-full sm:w-32 h-24 sm:h-20 shrink-0 overflow-hidden bg-sand"
                >
                  <img
                    src={safari.image}
                    alt={safari.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/safaris/${safari.slug}`}
                    className="font-display font-bold text-lg text-obsidian hover:text-yala transition-colors"
                  >
                    {safari.title}
                  </Link>
                  <p className="text-xs sm:text-sm text-obsidian/65 leading-snug mt-0.5 line-clamp-2">
                    {safari.shortDesc}
                  </p>
                  <p className="text-xs font-semibold text-obsidian/80 mt-1.5">
                    {safari.timeRange}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                  <div className="text-right">
                    <div className="font-display font-extrabold text-xl sm:text-2xl text-obsidian tabular-nums">
                      {fmtPrice(safari.jeepPrice)}
                    </div>
                    <div className="text-[11px] text-obsidian/55 tabular-nums">
                      each, ${safari.jeepPrice} the jeep
                    </div>
                  </div>
                  <Link
                    to={`/safaris/${safari.slug}?people=${people}`}
                    className="px-4 py-1.5 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-xs sm:text-sm transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-obsidian/55">
            Park tickets are extra, at the government price. Sample prices for this demo.
          </p>
        </div>
      </div>
    </section>
  );
};
