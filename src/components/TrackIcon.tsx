import React from 'react';
import { TrackKind } from '../data/safariData';

interface TrackIconProps {
  kind: TrackKind;
  size?: number;
  className?: string;
  color?: string;
}

export const TrackIcon: React.FC<TrackIconProps> = ({
  kind,
  size = 24,
  className = '',
  color = 'currentColor',
}) => {
  if (kind === 'leopard') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill={color}
        className={className}
        aria-hidden="true"
      >
        {/* Main pad */}
        <path d="M16 15.5c-4.2 0-7.5 3.6-7.5 7.4 0 2.6 1.8 4.4 4.1 4.4 1.3 0 2.3-.8 3.4-.8s2.1.8 3.4.8c2.3 0 4.1-1.8 4.1-4.4 0-3.8-3.3-7.4-7.5-7.4z" />
        {/* Four toes */}
        <ellipse cx="6.2" cy="14.2" rx="2.7" ry="3.6" transform="rotate(-24 6.2 14.2)" />
        <ellipse cx="12.2" cy="8.4" rx="2.8" ry="3.8" transform="rotate(-8 12.2 8.4)" />
        <ellipse cx="19.8" cy="8.4" rx="2.8" ry="3.8" transform="rotate(8 19.8 8.4)" />
        <ellipse cx="25.8" cy="14.2" rx="2.7" ry="3.6" transform="rotate(24 25.8 14.2)" />
      </svg>
    );
  }

  if (kind === 'elephant') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill={color}
        className={className}
        aria-hidden="true"
      >
        {/* Broad round elephant cushion */}
        <ellipse cx="16" cy="18.2" rx="10.2" ry="9.8" />
        {/* Subtle front toenail scallops */}
        <circle cx="9.2" cy="9.2" r="2.2" />
        <circle cx="13.8" cy="7.0" r="2.3" />
        <circle cx="18.8" cy="7.2" r="2.3" />
        <circle cx="23.0" cy="9.6" r="2.1" />
      </svg>
    );
  }

  // Wading bird track (Kumana)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 19.5V5.5" />
      <path d="M16 19.5L7.5 10.5" />
      <path d="M16 19.5L24.5 10.5" />
      <path d="M16 19.5V26.5" />
    </svg>
  );
};
