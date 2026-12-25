import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MONTHS, PARKS, ParkId, SAFARIS } from '../data/safariData';
import { SriLankaMap } from '../components/SriLankaMap';
import { TrackIcon } from '../components/TrackIcon';
import { ClosingCTA } from '../components/ClosingCTA';

export const ParksPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ParkId>('wilpattu');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '') as ParkId;
      if (PARKS.some((p) => p.id === id)) {
        setSelectedId(id);
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  const activePark = PARKS.find((p) => p.id === selectedId) ?? PARKS[0];

  const handleSelectPin = (id: ParkId) => {
    setSelectedId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="pt-16">
      {/* Interactive Six Parks Overview Hero */}
      <section className="bg-sand text-obsidian py-14 sm:py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto grid gap-10 lg:grid-cols-12 items-center">
          {/* Left list */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.98]">
                Six parks,
                <br />
                one island.
              </h1>
              <p className="text-sm sm:text-base text-obsidian/70 mt-4 max-w-xs leading-relaxed">
                No two of them feel the same. Pick a name, look at the picture, then read on
                below.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {PARKS.map((park) => {
                const active = park.id === selectedId;
                return (
                  <button
                    key={park.id}
                    onMouseEnter={() => setSelectedId(park.id)}
                    onClick={() => handleSelectPin(park.id)}
                    className="flex items-baseline gap-3 text-left w-full group"
                  >
                    <span
                      className={`inline-block w-2 h-2 rounded-full transition-all ${
                        active ? 'bg-amber-diviya scale-100' : 'bg-transparent scale-0'
                      }`}
                    />
                    <span
                      className={`font-display font-extrabold text-xl sm:text-2xl transition-colors ${
                        active
                          ? 'text-obsidian'
                          : 'text-obsidian/75 group-hover:text-obsidian'
                      }`}
                    >
                      {park.name}
                    </span>
                    <span className="text-xs sm:text-sm text-obsidian/55">
                      {park.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Interactive Sri Lanka Map */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[400px]">
              <SriLankaMap
                mode="parks"
                selectedParkId={selectedId}
                onSelectPark={handleSelectPin}
              />
            </div>
          </div>

          {/* Right Circular Wildlife Preview */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-start">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white/70 bg-obsidian">
              <img
                key={activePark.id}
                src={activePark.image}
                alt={activePark.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="mt-4 text-center lg:text-right">
              <p className="font-display font-bold text-lg">{activePark.name}</p>
              <p className="text-xs text-obsidian/60">{activePark.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stacked Color-Blocked Park Showcase Bands */}
      {PARKS.map((park) => {
        const parkSafaris = SAFARIS.filter((s) => park.primarySafaris.includes(s.slug));
        return (
          <section
            key={park.id}
            id={park.id}
            className="grid lg:grid-cols-12 scroll-mt-16 text-white"
            style={{ backgroundColor: park.themeColor }}
          >
            {/* Left Info Block */}
            <div className="lg:col-span-5 px-6 sm:px-10 lg:px-14 py-14 sm:py-20 flex flex-col justify-between gap-10">
              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-none">
                  {park.name}
                </h2>
                <p className="text-base sm:text-lg font-semibold text-white/95">
                  {park.tagline}
                </p>
                <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md pt-1">
                  {park.description}
                </p>
              </div>

              <div className="space-y-6">
                <dl className="divide-y divide-white/15 border-t border-white/15 text-sm">
                  <div className="py-3 grid grid-cols-3 gap-2">
                    <dt className="text-white/60">Come for</dt>
                    <dd className="col-span-2 font-semibold">{park.comeFor}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-2">
                    <dt className="text-white/60">Stay in</dt>
                    <dd className="col-span-2 font-semibold">{park.stayIn}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-2">
                    <dt className="text-white/60">Give it</dt>
                    <dd className="col-span-2 font-semibold">{park.giveIt}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-2">
                    <dt className="text-white/60">Company</dt>
                    <dd className="col-span-2 font-semibold">{park.company}</dd>
                  </div>
                </dl>

                {/* Mini 12-month amber track strip */}
                <div className="bg-amber-diviya text-obsidian px-4 py-3 rounded-sm">
                  <div className="grid grid-cols-12 gap-1 text-center">
                    {MONTHS.map((m, idx) => {
                      const rating = park.months[idx];
                      const size =
                        rating >= 5 ? 18 : rating === 4 ? 14 : rating === 3 ? 11 : rating === 2 ? 8 : 0;
                      return (
                        <div key={m} className="flex flex-col items-center gap-1">
                          <span className="text-[10px] font-semibold text-obsidian/80">{m}</span>
                          <div className="h-5 flex items-center justify-center">
                            {size === 0 ? (
                              <span className="w-1 h-1 rounded-full bg-obsidian/70" />
                            ) : (
                              <TrackIcon kind={park.trackKind} size={size} color="#141410" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 pt-1">
                  {parkSafaris.map((safari) => (
                    <Link
                      key={safari.slug}
                      to={`/safaris/${safari.slug}`}
                      className="px-5 py-2.5 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors"
                    >
                      {safari.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Full-Bleed Wildlife Photo */}
            <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full overflow-hidden bg-obsidian">
              <img
                src={park.image}
                alt={park.name}
                className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </section>
        );
      })}

      <ClosingCTA />
    </main>
  );
};
