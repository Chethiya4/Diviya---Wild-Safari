import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { SAFARIS } from '../data/safariData';
import { ClosingCTA } from '../components/ClosingCTA';

const DAY_START = 4.5; // 04:30
const DAY_END = 19.5;  // 19:30
const SPAN = DAY_END - DAY_START;

function pct(hour: number) {
  return Math.max(0, Math.min(100, ((hour - DAY_START) / SPAN) * 100));
}

export const SafarisPage: React.FC = () => {
  const [people, setPeople] = useState(3);
  const [nowHour, setNowHour] = useState(10.33); // fallback 10:20
  const [nowLabel, setNowLabel] = useState('10:20');

  useEffect(() => {
    const tick = () => {
      try {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Colombo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(new Date());
        const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 10);
        const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 20);
        setNowLabel(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
        const clamped = Math.max(5.5, Math.min(18.5, h + m / 60));
        setNowHour(clamped);
      } catch {
        setNowHour(10.33);
        setNowLabel('10:20');
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const fmtEach = (total: number) => {
    const val = total / people;
    return Number.isInteger(val) ? `$${val}` : `$${val.toFixed(2).replace(/\.00$/, '')}`;
  };

  const nowLeft = pct(nowHour);

  return (
    <main className="pt-16 bg-cream text-obsidian">
      {/* Header */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-xl">
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl leading-[0.98]">
            Seven ways to
            <br />
            spend the light.
          </h1>
        </div>

        <div className="space-y-4 max-w-md">
          <p className="text-sm sm:text-base text-obsidian/70 leading-relaxed">
            Each strip is one safari, laid over the hours it takes. You pay for the whole jeep,
            so set your group and see what it costs each of you.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setPeople((p) => Math.max(1, p - 1))}
              disabled={people <= 1}
              className="w-9 h-9 rounded-full bg-obsidian text-white flex items-center justify-center hover:bg-obsidian/85 disabled:opacity-30 transition-colors"
              aria-label="Remove person"
            >
              <Minus size={16} />
            </button>
            <span className="font-display font-extrabold text-xl tabular-nums min-w-[96px] text-center">
              {people} {people === 1 ? 'person' : 'people'}
            </span>
            <button
              onClick={() => setPeople((p) => Math.min(6, p + 1))}
              disabled={people >= 6}
              className="w-9 h-9 rounded-full bg-obsidian text-white flex items-center justify-center hover:bg-obsidian/85 disabled:opacity-30 transition-colors"
              aria-label="Add person"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Daylight Gantt Strip Timeline */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pb-16 overflow-x-auto">
        <div className="min-w-[820px]">
          {/* Time Axis Labels */}
          <div className="grid grid-cols-12 items-end pb-3 border-b border-obsidian/15">
            <div className="col-span-3" />
            <div className="col-span-7 relative h-6 text-xs font-medium text-obsidian/55">
              <span
                className="absolute -translate-x-1/2"
                style={{ left: `${pct(6)}%` }}
              >
                06:00
              </span>
              <span
                className="absolute -translate-x-1/2"
                style={{ left: `${pct(12)}%` }}
              >
                12:00
              </span>
              <span
                className="absolute -translate-x-1/2"
                style={{ left: `${pct(18)}%` }}
              >
                18:00
              </span>

              {/* Now pill badge */}
              <span
                className="absolute -top-1 -translate-x-1/2 px-2 py-0.5 rounded-sm bg-obsidian text-white text-[11px] font-semibold whitespace-nowrap z-20"
                style={{ left: `${nowLeft}%` }}
              >
                Now, {nowLabel}
              </span>
            </div>
            <div className="col-span-2" />
          </div>

          {/* Rows */}
          <div className="divide-y divide-obsidian/10">
            {SAFARIS.map((safari) => {
              const left = pct(safari.startHour);
              const width = Math.max(8, pct(safari.endHour) - left);
              return (
                <Link
                  key={safari.slug}
                  to={`/safaris/${safari.slug}?people=${people}`}
                  className="grid grid-cols-12 items-center py-2.5 group hover:bg-obsidian/[0.03] transition-colors"
                >
                  {/* Title & time */}
                  <div className="col-span-3 pr-4">
                    <div className="font-display font-extrabold text-base sm:text-lg text-obsidian group-hover:text-yala transition-colors leading-tight">
                      {safari.title}
                    </div>
                    <div className="text-xs text-obsidian/55 mt-0.5">
                      {safari.timeRange}
                    </div>
                  </div>

                  {/* Daylight Gradient + Photo Strip */}
                  <div
                    className="col-span-7 relative h-[76px] overflow-hidden"
                    style={{
                      background:
                        'linear-gradient(90deg, #162238 0%, #5B636E 14%, #D7C2A3 26%, #D7E5F0 45%, #E7EFF4 62%, #D4CFC5 78%, #A5725C 90%, #1F2638 100%)',
                    }}
                  >
                    {/* Safari span photo */}
                    <div
                      className="absolute top-1.5 bottom-1.5 overflow-hidden shadow-md ring-1 ring-white/25 group-hover:scale-[1.01] transition-transform"
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <img
                        src={safari.image}
                        alt={safari.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Vertical live Now line */}
                    <div
                      className="absolute top-0 bottom-0 w-[1.5px] bg-obsidian/70 z-10 pointer-events-none"
                      style={{ left: `${nowLeft}%` }}
                    />
                  </div>

                  {/* Live price */}
                  <div className="col-span-2 pl-5 text-right">
                    <div className="font-display font-extrabold text-xl text-obsidian tabular-nums">
                      {fmtEach(safari.jeepPrice)}{' '}
                      <span className="font-sans text-xs font-medium text-obsidian/60">
                        each
                      </span>
                    </div>
                    <div className="text-[11px] text-obsidian/55 tabular-nums">
                      ${safari.jeepPrice} the jeep
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-obsidian/55 mt-6">
          Times are pick-up and return in Sri Lanka. Park tickets are extra, at the government
          price. Sample prices for this demo.
        </p>
      </section>

      <ClosingCTA />
    </main>
  );
};
