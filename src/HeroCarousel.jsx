import { useCallback, useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Photo slideshow for the hero. Cross-fades with a slow zoom, auto-advances,
 * pauses on hover/focus, and supports arrows, dots, keyboard and swipe.
 */
export default function HeroCarousel({ slides, interval = 4500 }) {
  // prev = the slide that stays fully visible underneath while the new one fades in.
  const [{ index, prev }, setState] = useState({ index: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(prefersReducedMotion);
  const touchX = useRef(null);
  const count = slides.length;

  const step = useCallback(
    (toIndex) =>
      setState((s) => {
        const n = ((toIndex(s.index) % count) + count) % count;
        return n === s.index ? s : { index: n, prev: s.index };
      }),
    [count],
  );
  const go = useCallback((i) => step(() => i), [step]);
  const next = useCallback(() => step((i) => i + 1), [step]);
  const back = useCallback(() => step((i) => i - 1), [step]);

  // Auto-advance (not for visitors who prefer reduced motion).
  const autoplay = !paused && !reduced;
  useEffect(() => {
    if (!autoplay) return undefined;
    const t = setTimeout(next, interval);
    return () => clearTimeout(t);
  }, [autoplay, index, interval, next]);

  // Preload the next photo so the fade is smooth.
  useEffect(() => {
    const img = new Image();
    img.src = slides[(index + 1) % count].src;
  }, [index, count, slides]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      back();
    }
  };
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : back)();
    touchX.current = null;
  };

  return (
    <div
      className={`carousel ${autoplay ? 'carousel--playing' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Oana Nica"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((s, i) => (
        <img
          key={s.src}
          className={`carousel__slide ${i === index ? 'is-active' : i === prev ? 'is-prev' : ''}`}
          src={s.src}
          alt={i === index ? s.alt : ''}
          aria-hidden={i !== index}
          loading={i === 0 ? 'eager' : 'lazy'}
          style={{ objectPosition: s.position || '50% 28%' }}
          draggable="false"
        />
      ))}

      <span className="hero__photo-glare" aria-hidden="true" />

      <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={back} aria-label="Previous photo">
        ‹
      </button>
      <button type="button" className="carousel__arrow carousel__arrow--next" onClick={next} aria-label="Next photo">
        ›
      </button>

      <div className="carousel__dots">
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.src}
            className={`carousel__dot ${i === index ? 'is-active' : ''}`}
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === index ? 'true' : undefined}
          />
        ))}
      </div>

      {/* Restarts on every slide change (key) and fills over the interval. */}
      <span
        key={index}
        className="carousel__progress"
        style={{ animationDuration: `${interval}ms` }}
        aria-hidden="true"
      />
    </div>
  );
}
