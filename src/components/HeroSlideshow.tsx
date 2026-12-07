"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type Slide = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** contain keeps dashboards and screenshots uncropped; cover suits artwork and photographs */
  fit?: "contain" | "cover";
  label?: string;
  caption?: string;
};

/** Accessible slideshow: autoplay with a pause button, arrows, dots, swipe and keyboard. Autoplay is off for reduced motion. */
export function HeroSlideshow({ slides, label, interval = 5500, aspect = "aspect-[3/2]", priority = false }: { slides: Slide[]; label: string; interval?: number; aspect?: string; priority?: boolean }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!playing || hover || reduced || n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), interval);
    return () => clearInterval(t);
  }, [playing, hover, reduced, n, interval]);

  const s = slides[i];
  return (
    <div
      role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)} onBlur={() => setHover(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current == null) return; const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); touch.current = null; }}
      className="card overflow-hidden"
    >
      <div className={`relative ${aspect} bg-bg`}>
        {slides.map((sl, k) => (
          <figure
            key={sl.src} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`} aria-hidden={k !== i}
            className="absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out"
            style={{ opacity: k === i ? 1 : 0, transform: k === i ? "scale(1)" : "scale(1.04)" }}
          >
            <Image src={sl.src} alt={k === i ? sl.alt : ""} fill sizes="(min-width:1024px) 600px, 100vw" priority={priority && k === 0} className={sl.fit === "cover" ? "object-cover" : "object-contain"} />
          </figure>
        ))}
        {n > 1 ? (
          <>
            <button type="button" aria-label="Previous slide" onClick={() => go(i - 1)} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-bg/80 text-gold backdrop-blur transition hover:bg-gold hover:text-on-gold"><ChevronLeft size={20} aria-hidden /></button>
            <button type="button" aria-label="Next slide" onClick={() => go(i + 1)} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-bg/80 text-gold backdrop-blur transition hover:bg-gold hover:text-on-gold"><ChevronRight size={20} aria-hidden /></button>
          </>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
        <div aria-live={playing && !hover ? "off" : "polite"} className="min-w-0">
          {s.label ? <p className="t-meta uppercase tracking-[0.18em]">{s.label}</p> : null}
          {s.caption ? <p className="mt-1 text-sm text-body">{s.caption}</p> : null}
        </div>
        {n > 1 ? (
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex gap-1.5" role="group" aria-label="Choose slide">
              {slides.map((sl, k) => (
                <button key={sl.src} type="button" aria-label={`Show slide ${k + 1}`} aria-current={k === i} onClick={() => go(k)} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-gold" : "w-2.5 bg-line-strong hover:bg-gold-muted"}`} />
              ))}
            </div>
            <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)} className="grid size-8 place-items-center rounded-full border border-line-strong text-gold-muted hover:text-gold-bright">
              {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
