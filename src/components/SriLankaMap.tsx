import React from 'react';
import { PARKS, ParkId, MonthRecommendation } from '../data/safariData';
import { TrackIcon } from './TrackIcon';

/**
 * Recognizable silhouette of Sri Lanka in a 400x480 viewBox.
 * Coordinates match park mapPos in safariData.ts.
 */
export const SRI_LANKA_PATH =
  'M 134 26 L 154 22 L 170 36 L 176 54 L 188 78 L 214 106 L 236 132 L 246 164 L 266 194 L 290 226 L 310 264 L 318 308 L 314 344 L 302 374 L 278 400 L 242 426 L 204 446 L 166 452 L 138 438 L 118 412 L 106 376 L 98 336 L 96 292 L 94 248 L 100 206 L 106 164 L 116 124 L 112 96 L 122 68 L 130 46 Z';

const CITIES = [
  { name: 'Anuradhapura', x: 162, y: 148, align: 'start' as const },
  { name: 'Kandy', x: 170, y: 274, align: 'end' as const },
  { name: 'Colombo', x: 96, y: 318, align: 'end' as const },
  { name: 'Ella', x: 204, y: 332, align: 'end' as const },
];

interface SriLankaMapProps {
  mode: 'parks' | 'monsoon';
  selectedParkId?: ParkId;
  onSelectPark?: (id: ParkId) => void;
  recommendation?: MonthRecommendation;
  className?: string;
}

export const SriLankaMap: React.FC<SriLankaMapProps> = ({
  mode,
  selectedParkId,
  onSelectPark,
  recommendation,
  className = '',
}) => {
  const isMonsoon = mode === 'monsoon';

  const getGradientStops = () => {
    if (!recommendation) {
      return {
        x1: '0%',
        y1: '0%',
        x2: '100%',
        y2: '100%',
        stops: [
          { offset: '0%', color: '#E9AD3B' },
          { offset: '100%', color: '#E9AD3B' },
        ],
      };
    }

    switch (recommendation.wetMode) {
      case 'leaving':
        return {
          x1: '0%',
          y1: '0%',
          x2: '100%',
          y2: '100%',
          stops: [
            { offset: '0%', color: '#4B6B46' },
            { offset: '42%', color: '#A5983E' },
            { offset: '78%', color: '#E9AD3B' },
            { offset: '100%', color: '#F0B642' },
          ],
        };
      case 'south-west':
        return {
          x1: '0%',
          y1: '100%',
          x2: '100%',
          y2: '0%',
          stops: [
            { offset: '0%', color: '#395A42' },
            { offset: '40%', color: '#6E7F3E' },
            { offset: '66%', color: '#DDA437' },
            { offset: '100%', color: '#E9AD3B' },
          ],
        };
      case 'north-east':
        return {
          x1: '100%',
          y1: '0%',
          x2: '0%',
          y2: '100%',
          stops: [
            { offset: '0%', color: '#33534A' },
            { offset: '45%', color: '#62763F' },
            { offset: '76%', color: '#E5AA38' },
            { offset: '100%', color: '#F0B642' },
          ],
        };
      case 'island':
        return {
          x1: '50%',
          y1: '0%',
          x2: '50%',
          y2: '100%',
          stops: [
            { offset: '0%', color: '#6E7E3E' },
            { offset: '55%', color: '#5D703A' },
            { offset: '100%', color: '#4E6235' },
          ],
        };
      case 'inter':
      default:
        return {
          x1: '20%',
          y1: '100%',
          x2: '80%',
          y2: '0%',
          stops: [
            { offset: '0%', color: '#5B7440' },
            { offset: '50%', color: '#B79C3B' },
            { offset: '100%', color: '#E9AD3B' },
          ],
        };
    }
  };

  const grad = getGradientStops();

  // Generate subtle deterministic raindrop coordinates inside wet region
  const rainDrops = isMonsoon && recommendation
    ? Array.from({ length: Math.round(recommendation.rainIntensity * 32) }, (_, i) => {
        let baseX = 110 + ((i * 53) % 190);
        let baseY = 60 + ((i * 71) % 360);
        if (recommendation.wetMode === 'south-west') {
          baseX = 100 + ((i * 37) % 130);
          baseY = 230 + ((i * 47) % 190);
        } else if (recommendation.wetMode === 'north-east') {
          baseX = 150 + ((i * 41) % 155);
          baseY = 60 + ((i * 43) % 240);
        } else if (recommendation.wetMode === 'leaving') {
          baseX = 115 + ((i * 43) % 90);
          baseY = 90 + ((i * 61) % 150);
        }
        return { x: baseX, y: baseY, delay: (i % 8) * 0.18 };
      })
    : [];

  return (
    <svg
      viewBox="40 10 330 460"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Map of Sri Lanka national parks"
    >
      <defs>
        <clipPath id="sl-clip">
          <path d={SRI_LANKA_PATH} />
        </clipPath>
        <linearGradient
          id="monsoon-grad"
          x1={grad.x1}
          y1={grad.y1}
          x2={grad.x2}
          y2={grad.y2}
        >
          {grad.stops.map((s) => (
            <stop key={s.offset} offset={s.offset} stopColor={s.color} />
          ))}
        </linearGradient>
        <filter id="pin-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Island Base */}
      <path
        d={SRI_LANKA_PATH}
        fill={isMonsoon ? 'url(#monsoon-grad)' : '#E9AD3B'}
        stroke={isMonsoon ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,16,0.08)'}
        strokeWidth="1.5"
        style={{ transition: 'fill 600ms ease' }}
      />

      {/* Monsoon subtle rain streaks clipped to island */}
      {isMonsoon && rainDrops.length > 0 && (
        <g clipPath="url(#sl-clip)" pointerEvents="none">
          {rainDrops.map((d, idx) => (
            <line
              key={idx}
              x1={d.x}
              y1={d.y}
              x2={d.x - 5}
              y2={d.y + 13}
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="rain-streak"
              style={{ animationDelay: `${d.delay}s` }}
            />
          ))}
        </g>
      )}

      {/* Subtle Cities on Parks map */}
      {!isMonsoon &&
        CITIES.map((c) => (
          <g key={c.name}>
            <circle cx={c.x} cy={c.y} r="2.6" fill="#2A261B" opacity="0.65" />
            <text
              x={c.align === 'end' ? c.x - 7 : c.x + 7}
              y={c.y + 3}
              textAnchor={c.align}
              fontSize="10"
              fontWeight="500"
              fill="#2A261B"
              opacity="0.72"
            >
              {c.name}
            </text>
          </g>
        ))}

      {/* Park Markers */}
      {PARKS.map((park) => {
        const isSelected = selectedParkId === park.id;
        const isRecommended = recommendation?.bestPark === park.id;

        if (isMonsoon) {
          return (
            <g
              key={park.id}
              onClick={() => onSelectPark?.(park.id)}
              style={{ cursor: onSelectPark ? 'pointer' : 'default' }}
            >
              {isRecommended && (
                <circle
                  cx={park.mapPos.x}
                  cy={park.mapPos.y}
                  r="14"
                  fill="rgba(255,255,255,0.18)"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  filter="url(#pin-glow)"
                />
              )}
              <circle
                cx={park.mapPos.x}
                cy={park.mapPos.y}
                r={isRecommended ? 6.5 : 3.8}
                fill={isRecommended ? '#11130F' : 'rgba(17,19,15,0.65)'}
                stroke={isRecommended ? '#E9AD3B' : 'rgba(255,255,255,0.55)'}
                strokeWidth={isRecommended ? 2.5 : 1.2}
              />
              <text
                x={
                  park.labelAlign === 'left'
                    ? park.mapPos.x - 10
                    : park.labelAlign === 'right'
                    ? park.mapPos.x + 11
                    : park.mapPos.x
                }
                y={
                  park.labelAlign === 'bottom'
                    ? park.mapPos.y + 20
                    : park.labelAlign === 'top'
                    ? park.mapPos.y - 12
                    : park.mapPos.y + 4
                }
                textAnchor={
                  park.labelAlign === 'left'
                    ? 'end'
                    : park.labelAlign === 'right'
                    ? 'start'
                    : 'middle'
                }
                fontSize={isRecommended ? '12.5' : '11'}
                fontWeight={isRecommended ? '800' : '600'}
                fill="#FFFFFF"
                style={{
                  textShadow: '0 1px 4px rgba(0,0,0,0.65)',
                }}
              >
                {park.name}
              </text>
            </g>
          );
        }

        // Parks page: clickable track pins
        return (
          <g
            key={park.id}
            transform={`translate(${park.mapPos.x}, ${park.mapPos.y})`}
            onClick={() => onSelectPark?.(park.id)}
            style={{ cursor: 'pointer' }}
            className="group"
          >
            {isSelected && (
              <circle
                r="20"
                fill="rgba(255,255,255,0.32)"
                stroke="#11130F"
                strokeWidth="1.5"
              />
            )}
            <g transform="translate(-13, -13)">
              <TrackIcon
                kind={park.trackKind}
                size={26}
                color={isSelected ? '#11130F' : '#242117'}
              />
            </g>
            <text
              x={
                park.labelAlign === 'left'
                  ? -18
                  : park.labelAlign === 'right'
                  ? 18
                  : 0
              }
              y={
                park.labelAlign === 'bottom'
                  ? 26
                  : park.labelAlign === 'top'
                  ? -18
                  : 4
              }
              textAnchor={
                park.labelAlign === 'left'
                  ? 'end'
                  : park.labelAlign === 'right'
                  ? 'start'
                  : 'middle'
              }
              fontSize={isSelected ? '13.5' : '12.5'}
              fontWeight={isSelected ? '800' : '700'}
              fill="#11130F"
            >
              {park.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
