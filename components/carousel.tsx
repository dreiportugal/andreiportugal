"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type Props = {
  /** What the carousel holds, for screen readers. */
  label: string;
  /** Slide names in order; used for the dot labels. */
  names: string[];
  icons: { prev: ReactNode; next: ReactNode };
  children: ReactNode;
};

// One card at a time on a native scroll-snap track, so swipe, trackpad and
// server-rendered slides all work before any JavaScript loads.
export function Carousel({ label, names, icons, children }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const slides = Children.toArray(children);
  const last = slides.length - 1;

  // Where the track rests for each slide. The last one cannot scroll all the way left.
  const stops = useCallback(() => {
    const el = track.current;
    if (!el) return [];
    const items = Array.from(el.children) as HTMLElement[];
    const max = el.scrollWidth - el.clientWidth;
    return items.map((s) => Math.min(max, s.offsetLeft - items[0].offsetLeft));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const gaps = stops().map((x) => Math.abs(x - el.scrollLeft));
      setIndex(gaps.indexOf(Math.min(...gaps)));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    return () => {
      el.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [stops]);

  const go = (to: number) => {
    const n = Math.min(last, Math.max(0, to));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({ left: stops()[n], behavior: still ? "instant" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    go(index + (e.key === "ArrowRight" ? 1 : -1));
  };

  const arrow = "btn btn-ghost size-9 rounded-full p-0 aria-disabled:cursor-default aria-disabled:opacity-40";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} data-reveal>
      <ul ref={track} tabIndex={0} aria-label={`${label}, scrollable`} className="carousel-track">
        {slides.map((slide, i) => (
          <li key={names[i]} className="card group carousel-slide">
            {slide}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <div className="-ml-2 flex">
          {names.map((name, i) => (
            <button
              key={name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${name}`}
              aria-current={i === index ? "true" : undefined}
              className="carousel-dot"
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <p className="mr-1 font-mono text-xs tabular-nums text-subtle" aria-live="polite">
            <span className="sr-only">{names[index]}, </span>
            {index + 1} / {slides.length}
          </p>
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous" aria-disabled={index === 0} className={arrow}>
            {icons.prev}
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next" aria-disabled={index === last} className={arrow}>
            {icons.next}
          </button>
        </div>
      </div>
    </div>
  );
}
