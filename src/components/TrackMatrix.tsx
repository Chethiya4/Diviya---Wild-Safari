import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FULL_MONTHS,
  MONTHS,
  MONTH_RECOMMENDATIONS,
  PARKS,
  ParkId,
} from '../data/safariData';
import { TrackIcon } from './TrackIcon';

interface TrackMatrixProps {
  /** Split layout (with right photo recommendation card) or full-width matrix */
  variant?: 'split' | 'full';
  initialMonth?: number;
}

const getTrackSize = (rating: number): number => {
  switch (rating) {
    case 5:
      return 28;
    case 4:
      return 21;
    case 3:
      return 15;
    case 2:
      return 11;
    default:
      return 0;
  }
};

export const TrackMatrix: React.FC<TrackMatrixProps> = ({
  variant = 'split',
  initialMonth = 11, // December default like video opening
}) => {
  const [selectedMonth, setSelectedMonth] = useState(initialMonth);
  const [selectedParkOverride, setSelectedParkOverride] = useState<ParkId | null>(null);

  const rec = MONTH_RECOMMENDATIONS[selectedMonth];
  const displayParkId = selectedParkOverride ?? rec.bestPark;
  const displayPark = PARKS.find((p) => p.id === displayParkId) ?? PARKS[0];
  const secondPark = PARKS.find((p) => p.id === rec.secondChoice) ?? PARKS[0];

  const handleSelectMonth = (idx: number) => {
    setSelectedMonth(idx);
    setSelectedParkOverride(null);
  };

  if (variant === 'full') {
    return (
      <section className="bg-amber-diviya text-obsidian py-16 sm:py-24 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-10">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em]">
              The whole year at once
            </h2>
            <p className="text-sm sm:text-base text-obsidian/80 mt-2">
              Bigger track, better park.
            </p>
          </div>

          <div className="overflow-x-auto pb-2">
            <table className="w-full min-w-[780px] border-collapse">
              <thead>
                <tr>
                  <th className="text-left pb-4 pr-6 w-52 font-medium text-xs uppercase tracking-wider text-obsidian/60" />
                  {MONTHS.map((m, idx) => {
                    const active = idx === selectedMonth;
                    return (
                      <th key={m} className="pb-4 px-1 text-center">
                        <button
                          onClick={() => handleSelectMonth(idx)}
                          className={`px-2.5 py-1 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                            active
                              ? 'bg-obsidian text-amber-diviya'
                              : 'text-obsidian/80 hover:text-obsidian'
                          }`}
                        >
                          {m}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {PARKS.map((park) => (
                  <tr key={park.id} className="border-t border-obsidian/10">
                    <td className="py-5 pr-6">
                      <Link
                        to={`/parks#${park.id}`}
                        className="group block"
                      >
                        <div className="font-display font-extrabold text-lg group-hover:underline">
                          {park.name}
                        </div>
                        <div className="text-xs text-obsidian/70">
                          {park.shortSubtitle}
                        </div>
                      </Link>
                    </td>
                    {park.months.map((rating, mIdx) => {
                      const size = getTrackSize(rating);
                      const activeCol = mIdx === selectedMonth;
                      return (
                        <td
                          key={mIdx}
                          onClick={() => {
                            setSelectedMonth(mIdx);
                            setSelectedParkOverride(park.id);
                          }}
                          className={`py-4 px-1 text-center cursor-pointer transition-colors ${
                            activeCol ? 'bg-obsidian/10' : 'hover:bg-obsidian/5'
                          }`}
                        >
                          <div className="flex items-center justify-center h-8">
                            {rating <= 1 ? (
                              <span
                                className="inline-block w-1.5 h-1.5 rounded-full bg-obsidian/70"
                                title={`${park.name} in ${FULL_MONTHS[mIdx]}: quiet or closed`}
                              />
                            ) : (
                              <TrackIcon
                                kind={park.trackKind}
                                size={size}
                                color="#141410"
                              />
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="when-to-go-matrix"
      className="grid lg:grid-cols-12 min-h-[700px] bg-amber-diviya text-obsidian"
    >
      {/* Left Interactive Amber Matrix */}
      <div className="lg:col-span-8 px-6 sm:px-10 lg:px-14 py-16 sm:py-20 flex flex-col justify-between">
        <div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.02]">
            Which month are
            <br />
            you coming?
          </h2>
          <p className="text-sm sm:text-base text-obsidian/80 mt-3 max-w-md">
            Bigger track, better park. Pick your month and we will tell you where we would go.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto pb-2">
          <table className="w-full min-w-[660px] border-collapse">
            <thead>
              <tr>
                <th className="w-36 sm:w-44 text-left pb-3" />
                {MONTHS.map((m, idx) => {
                  const active = idx === selectedMonth;
                  return (
                    <th key={m} className="pb-3 text-center px-0.5">
                      <button
                        onClick={() => handleSelectMonth(idx)}
                        className={`px-2 py-1 rounded-t-md text-xs sm:text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-obsidian/15 text-obsidian'
                            : 'text-obsidian/75 hover:text-obsidian'
                        }`}
                      >
                        {m}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {PARKS.map((park) => {
                const isRowActive = selectedParkOverride === park.id;
                return (
                  <tr
                    key={park.id}
                    className={`border-t border-obsidian/10 transition-colors ${
                      isRowActive ? 'bg-obsidian/5' : ''
                    }`}
                  >
                    <td className="py-3.5 pr-4">
                      <button
                        onClick={() => setSelectedParkOverride(park.id)}
                        className="text-left group"
                      >
                        <div className="font-display font-extrabold text-sm sm:text-base leading-tight group-hover:underline">
                          {park.name}
                        </div>
                        <div className="text-[11px] text-obsidian/65 leading-tight mt-0.5">
                          {park.shortSubtitle}
                        </div>
                      </button>
                    </td>
                    {park.months.map((rating, mIdx) => {
                      const activeCol = mIdx === selectedMonth;
                      const size = getTrackSize(rating);
                      return (
                        <td
                          key={mIdx}
                          onMouseEnter={() => {
                            setSelectedMonth(mIdx);
                            setSelectedParkOverride(null);
                          }}
                          onClick={() => {
                            setSelectedMonth(mIdx);
                            setSelectedParkOverride(null);
                          }}
                          className={`py-3 text-center cursor-pointer transition-colors ${
                            activeCol
                              ? 'bg-obsidian/12'
                              : 'hover:bg-obsidian/5'
                          }`}
                        >
                          <div className="flex items-center justify-center h-7">
                            {rating <= 1 ? (
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-obsidian/75" />
                            ) : (
                              <TrackIcon
                                kind={park.trackKind}
                                size={size}
                                color="#141410"
                              />
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Dynamic Park Recommendation Card */}
      <div className="lg:col-span-4 flex flex-col bg-obsidian text-white">
        <div className="relative h-64 sm:h-80 lg:h-[58%] overflow-hidden bg-charcoal">
          <img
            key={displayPark.id}
            src={displayPark.image}
            alt={displayPark.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
        </div>

        <div className="flex-1 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-amber-diviya tracking-wide">
              {FULL_MONTHS[selectedMonth]}
            </p>
            <h3 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-1">
              {displayPark.name}
            </h3>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mt-3">
              {selectedParkOverride ? displayPark.description : rec.blurb}
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-white/15 flex items-center justify-between text-sm">
            <div>
              <span className="text-white/55">Second choice: </span>
              <button
                onClick={() => setSelectedParkOverride(secondPark.id)}
                className="text-white font-semibold underline decoration-white/40 underline-offset-4 hover:text-amber-diviya"
              >
                {secondPark.name}
              </button>
            </div>
            <Link
              to={`/parks#${displayPark.id}`}
              className="text-amber-diviya font-semibold hover:underline"
            >
              Read →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
