import { useEffect, useState } from "react";

export interface HeroSlide {
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
  /** Lower-resolution photos: shown sharp at a modest size over a blurred copy of themselves. */
  framed?: boolean;
  /** CSS object-position for full-bleed slides, to keep the subject in view when cropped. */
  position?: string;
}

const INTERVAL_MS = 4000;

/** Auto-advancing crossfade slideshow with a slow zoom and a progress indicator. */
export function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, paused, slides.length]);

  return (
    <div
      className="relative size-full overflow-hidden bg-mist"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => {
        const active = i === index;
        const fade = `transition-opacity duration-[1600ms] ease-in-out ${active ? "opacity-100" : "opacity-0"}`;
        if (s.framed) {
          return (
            <div key={s.src} aria-hidden={!active} className={`absolute inset-0 ${fade}`}>
              <img src={s.src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover scale-125 blur-2xl opacity-80" />
              <div className="absolute inset-0 bg-navy/25" />
              <div className="absolute inset-0 flex items-center justify-center pb-24 px-10">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className={`max-h-[62%] w-auto max-w-[min(100%,34rem)] object-contain border-[10px] border-ivory shadow-2xl ${active ? "hero-float" : ""}`}
                />
              </div>
            </div>
          );
        }
        return (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            fetchPriority={i === 0 ? "high" : "auto"}
            loading={i === 0 ? "eager" : "lazy"}
            aria-hidden={!active}
            style={s.position ? { objectPosition: s.position } : undefined}
            className={`absolute inset-0 size-full object-cover ${fade} ${active ? "hero-kenburns" : ""}`}
          />
        );
      })}

      {/* Finish: darkened edges, a deeper base for the caption, and a fine champagne-gold double frame */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(12,20,32,0.38)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 via-40% to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-[#dcc08a]/70 sm:inset-4" />
      <div aria-hidden className="pointer-events-none absolute inset-[1.05rem] border border-[#dcc08a]/25 sm:inset-[1.4rem]" />

      {/* Caption that re-animates on each slide */}
      <div key={index} className="absolute bottom-20 left-8 right-8 sm:bottom-24 sm:left-12 sm:right-12 text-ivory animate-fade-up [text-shadow:0_2px_14px_rgba(12,20,32,0.55)]">
        <p className="mb-3 flex items-center gap-3 text-[11.5px] uppercase tracking-[0.35em] text-[#e6cf9f]">
          <span aria-hidden className="h-px w-8 bg-[#dcc08a]" />
          {slides[index].eyebrow}
        </p>
        <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight max-w-md">{slides[index].caption}</p>
      </div>

      {/* Progress indicators */}
      <div className="absolute bottom-7 left-8 right-8 sm:bottom-9 sm:left-12 sm:right-12 flex gap-3">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            className="group relative h-6 flex-1 flex items-center"
          >
            <span className="relative block h-px w-full bg-ivory/35 group-hover:bg-ivory/60 transition-colors overflow-hidden">
              <span
                key={`${index}-${paused}`}
                className={`absolute inset-y-0 left-0 bg-[#e6cf9f] ${i === index && !paused ? "hero-progress" : ""}`}
                style={{ width: i < index || (i === index && paused) ? "100%" : i === index ? undefined : "0%" }}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
