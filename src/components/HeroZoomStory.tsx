import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface StoryChapter {
  image: string;
  objectPos: string;
  title: string;
  body: string;
  scaleStart: number;
  scaleEnd: number;
  showButtons?: boolean;
  showHint?: boolean;
}

const CHAPTERS: StoryChapter[] = [
  {
    image: '/images/hero-eye.jpg',
    objectPos: '62% 50%',
    title: 'It saw\nyou first.',
    body: "Private jeep safaris in Sri Lanka's national parks, with trackers who read the bush for a living.",
    scaleStart: 1.04,
    scaleEnd: 1.18,
    showButtons: true,
    showHint: true,
  },
  {
    image: '/images/hero-face.jpg',
    objectPos: '50% 42%',
    title: 'No two faces match.',
    body: 'Every leopard wears its own pattern. In one part of Yala alone, researchers have told at least 77 of them apart by the spots on their faces and flanks.',
    scaleStart: 1.14,
    scaleEnd: 1.0,
  },
  {
    image: '/images/hero-rock.jpg',
    objectPos: '62% 45%',
    title: 'It stays as long\nas you are quiet.',
    body: 'So we stop well back, switch off the engine and wait. One jeep, one group, no convoy.',
    scaleStart: 1.12,
    scaleEnd: 1.0,
  },
  {
    image: '/images/hero-wide.jpg',
    objectPos: '54% 48%',
    title: 'Most jeeps drive\nstraight past.',
    body: '',
    scaleStart: 1.1,
    scaleEnd: 1.0,
  },
];

export const HeroZoomStory: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const raw = -rect.top / scrollable;
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Occasional subtle natural eye blink on frame 0
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 210);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  const seg = 1 / CHAPTERS.length;
  const activeIdx = Math.min(CHAPTERS.length - 1, Math.floor(progress / seg));

  return (
    <section ref={containerRef} className="relative h-[420vh] bg-obsidian">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-obsidian">
        {/* Stacked photo layers with smooth scroll-driven scale & opacity */}
        {CHAPTERS.map((ch, idx) => {
          const start = idx * seg;
          const end = (idx + 1) * seg;
          const local = (progress - start) / seg;

          let opacity = 0;
          if (idx === 0) {
            opacity = local <= 0.72 ? 1 : Math.max(0, 1 - (local - 0.72) / 0.28);
          } else if (idx === CHAPTERS.length - 1) {
            opacity = local < -0.2 ? 0 : Math.min(1, (local + 0.2) / 0.28);
          } else {
            if (local >= -0.22 && local <= 0.08) {
              opacity = (local + 0.22) / 0.3;
            } else if (local > 0.08 && local <= 0.78) {
              opacity = 1;
            } else if (local > 0.78 && local <= 1.08) {
              opacity = 1 - (local - 0.78) / 0.3;
            }
          }
          opacity = Math.max(0, Math.min(1, opacity));

          const clampedLocal = Math.max(0, Math.min(1, local));
          const scale = ch.scaleStart + (ch.scaleEnd - ch.scaleStart) * clampedLocal;

          // Keep inactive layers mounted only near view for smooth blending
          return (
            <div
              key={ch.title}
              className="absolute inset-0 will-change-[opacity,transform]"
              style={{ opacity, pointerEvents: activeIdx === idx ? 'auto' : 'none' }}
            >
              <img
                src={ch.image}
                alt={ch.title.replace('\n', ' ')}
                className="w-full h-full object-cover will-change-transform"
                style={{
                  objectPosition: ch.objectPos,
                  transform: `scale(${scale.toFixed(4)})`,
                }}
              />
              {/* Subtle eyelid blink vignette on the eye close-up */}
              {idx === 0 && (
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-150"
                  style={{
                    opacity: blink ? 0.85 : 0,
                    background:
                      'radial-gradient(ellipse 38% 12% at 64% 48%, rgba(18,14,10,0.92) 0%, rgba(18,14,10,0.98) 65%, rgba(0,0,0,0) 100%)',
                  }}
                />
              )}
              {/* Editorial contrast gradients */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    idx === 2
                      ? 'linear-gradient(125deg, rgba(14,16,12,0.82) 0%, rgba(14,16,12,0.3) 48%, transparent 78%)'
                      : 'linear-gradient(180deg, rgba(14,16,12,0.38) 0%, transparent 32%, rgba(14,16,12,0.82) 100%)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/20 to-transparent" />
            </div>
          );
        })}

        {/* Story Copy Overlays */}
        {CHAPTERS.map((ch, idx) => {
          const start = idx * seg;
          const local = (progress - start) / seg;
          let textOpacity = 0;
          if (idx === 0) {
            textOpacity = local < 0.65 ? 1 : Math.max(0, 1 - (local - 0.65) / 0.25);
          } else if (idx === CHAPTERS.length - 1) {
            textOpacity = local < 0 ? 0 : Math.min(1, local / 0.25);
          } else {
            if (local >= -0.05 && local <= 0.16) {
              textOpacity = (local + 0.05) / 0.21;
            } else if (local > 0.16 && local <= 0.72) {
              textOpacity = 1;
            } else if (local > 0.72 && local <= 0.94) {
              textOpacity = 1 - (local - 0.72) / 0.22;
            }
          }
          textOpacity = Math.max(0, Math.min(1, textOpacity));

          const isTopLeft = idx === 2;

          return (
            <div
              key={`copy-${idx}`}
              className={`absolute inset-x-0 z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 transition-transform duration-300 ${
                isTopLeft
                  ? 'top-24 sm:top-28'
                  : 'bottom-12 sm:bottom-16 lg:bottom-20'
              }`}
              style={{
                opacity: textOpacity,
                transform: `translateY(${(1 - textOpacity) * 18}px)`,
                pointerEvents: textOpacity > 0.5 ? 'auto' : 'none',
              }}
            >
              <div className="max-w-xl space-y-4">
                <h1
                  className={`font-display font-extrabold text-white whitespace-pre-line leading-[0.98] tracking-[-0.04em] ${
                    idx === 0
                      ? 'text-5xl sm:text-7xl lg:text-[5.5rem]'
                      : 'text-4xl sm:text-6xl lg:text-[4rem]'
                  }`}
                >
                  {ch.title}
                </h1>
                {ch.body && (
                  <p className="text-sm sm:text-base lg:text-[17px] text-white/85 leading-relaxed max-w-md">
                    {ch.body}
                  </p>
                )}
                {ch.showButtons && (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to="/safaris/yala-first-light"
                      className="px-5 py-3 rounded-md bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors"
                    >
                      Plan a morning
                    </Link>
                    <a
                      href="#when-to-go-matrix"
                      className="px-5 py-3 rounded-md border border-white/65 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                    >
                      Which park, which month
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Bottom-right Scroll Hint */}
        <div
          className="absolute bottom-8 right-6 sm:right-10 z-20 flex items-center gap-2.5 text-white/85 text-xs font-medium pointer-events-none transition-opacity duration-500"
          style={{ opacity: progress < 0.14 ? 1 : 0 }}
        >
          <div className="w-5 h-8 rounded-full border border-white/65 flex justify-center pt-1.5">
            <span className="w-1 h-1.5 rounded-full bg-white animate-scroll-dot" />
          </div>
          <span>Back away slowly</span>
        </div>

        {/* Minimal chapter progress indicator dots */}
        <div className="hidden sm:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 flex-col gap-2.5 pointer-events-none">
          {CHAPTERS.map((_, i) => (
            <span
              key={i}
              className={`block rounded-full transition-all duration-300 ${
                i === activeIdx
                  ? 'w-1.5 h-6 bg-amber-diviya'
                  : 'w-1.5 h-1.5 bg-white/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
