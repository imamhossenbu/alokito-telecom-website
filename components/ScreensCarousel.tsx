"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type Screen = { src: string; label: string; alt: string };

/**
 * Wide screens: the phones sit in a row.
 * Small screens: a swipe slider, one phone at a time, snapping to the
 * centre, with dots and arrows instead of a scrollbar.
 */
export default function ScreensCarousel({ screens }: { screens: Screen[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The slide whose centre is nearest the track's centre is the active one.
  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement;
      const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const goTo = (i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div
        ref={track}
        aria-roledescription="carousel"
        aria-label="অ্যাপের স্ক্রিনশট"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50vw-120px)] pb-2 md:mx-auto md:grid md:max-w-[1000px] md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0"
      >
        {screens.map((s, i) => (
          <figure
            key={s.src}
            data-reveal
            aria-label={`${i + 1} / ${screens.length}: ${s.label}`}
            className="group flex w-[240px] shrink-0 snap-center flex-col items-center gap-4 md:w-auto"
          >
            <div className="w-full rounded-[30px] border border-line-strong bg-phone p-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition-[transform,border-color] duration-500 ease-out group-hover:-translate-y-2 group-hover:border-brand/60">
              <Image
                src={s.src}
                alt={s.alt}
                width={540}
                height={1200}
                sizes="(min-width: 768px) 240px, 240px"
                className="aspect-[9/19.5] w-full rounded-[23px] object-cover object-top"
              />
            </div>
            <figcaption className="text-base font-semibold text-slate-200">{s.label}</figcaption>
          </figure>
        ))}
      </div>

      {/* Slider controls: phones only */}
      <div className="mt-6 flex items-center justify-center gap-4 md:hidden">
        <button
          type="button"
          aria-label="আগের স্ক্রিন"
          onClick={() => goTo(Math.max(0, active - 1))}
          disabled={active === 0}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-panel text-white transition-opacity disabled:opacity-30"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          {screens.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`${s.label} দেখুন`}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className="flex h-11 items-center justify-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-brand" : "w-2 bg-slate-600"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="পরের স্ক্রিন"
          onClick={() => goTo(Math.min(screens.length - 1, active + 1))}
          disabled={active === screens.length - 1}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-panel text-white transition-opacity disabled:opacity-30"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
