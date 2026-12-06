import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ */
/* Custom cursor: a dot that follows exactly and a ring that trails.   */
/* The ring grows over links/buttons and shows a label over [data-cursor]. */
/* ------------------------------------------------------------------ */
export function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled] = useState(() => hasFinePointer() && !prefersReducedMotion());

  useEffect(() => {
    if (!enabled) return undefined;
    document.documentElement.classList.add('has-custom-cursor');
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      document.documentElement.style.setProperty('--cursor-x', `${x}px`);
      document.documentElement.style.setProperty('--cursor-y', `${y}px`);
    };
    const over = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      const el = ring.current;
      if (!el) return;
      el.classList.toggle('cursor-ring--hover', Boolean(target));
      const label = target?.getAttribute('data-cursor') || '';
      el.dataset.label = label;
      el.classList.toggle('cursor-ring--label', Boolean(label));
      dot.current?.classList.toggle('cursor-dot--hidden', Boolean(label));
    };
    const down = () => ring.current?.classList.add('cursor-ring--down');
    const up = () => ring.current?.classList.remove('cursor-ring--down');
    const leave = () => document.documentElement.classList.add('cursor-hidden');
    const enter = () => document.documentElement.classList.remove('cursor-hidden');

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div className="cursor-spotlight" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Interactive particle network behind the hero.                      */
/* ------------------------------------------------------------------ */
export function ParticleField() {
  const canvas = useRef(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return undefined;
    const ctx = c.getContext('2d');
    const reduced = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let particles = [];
    let raf;
    let running = true;
    const mouse = { x: -9999, y: -9999 };

    const color = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#0f766e';

    const resize = () => {
      const rect = c.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8,
      }));
    };

    const draw = () => {
      const accent = color();
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduced) {
          // gentle push away from the cursor
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 120 * 120 && d2 > 0.01) {
            const f = (1 - Math.sqrt(d2) / 120) * 0.6;
            p.vx += (dx / Math.sqrt(d2)) * f * 0.25;
            p.vy += (dy / Math.sqrt(d2)) * f * 0.25;
          }
          p.vx *= 0.985;
          p.vy *= 0.985;
          if (Math.abs(p.vx) < 0.05) p.vx += (Math.random() - 0.5) * 0.04;
          if (Math.abs(p.vy) < 0.05) p.vy += (Math.random() - 0.5) * 0.04;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          p.x = Math.max(0, Math.min(w, p.x));
          p.y = Math.max(0, Math.min(h, p.y));
        }
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // lines between nearby particles, and to the cursor
      ctx.strokeStyle = accent;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            ctx.globalAlpha = (1 - d / 110) * 0.22;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) {
          ctx.globalAlpha = (1 - dm / 170) * 0.5;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduced && running) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = c.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduced) draw();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    // Only animate while the hero is on screen.
    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible && !running) {
        running = true;
        draw();
      } else if (!visible) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(c);

    resize();
    draw();
    window.addEventListener('resize', resize);
    const host = c.parentElement;
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvas} className="particles" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Page-wide pointer effects: 3D tilt, card spotlight, magnetic buttons. */
/* Uses event delegation, so any element with the class gets the effect. */
/* ------------------------------------------------------------------ */
export function usePointerEffects() {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;

    const onMove = (e) => {
      // Spotlight position inside cards
      const card = e.target.closest('.card, .stat');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      // 3D tilt
      const tilt = e.target.closest('[data-tilt]');
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = Number(tilt.dataset.tilt) || 8;
        tilt.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
        tilt.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
        tilt.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
        tilt.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
        tilt.classList.add('is-tilting');
      }
      // Magnetic buttons
      const mag = e.target.closest('[data-magnetic]');
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        mag.style.setProperty('--tx', `${dx * 0.25}px`);
        mag.style.setProperty('--ty', `${dy * 0.35}px`);
      }
    };
    const onOut = (e) => {
      const tilt = e.target.closest('[data-tilt]');
      if (tilt && !tilt.contains(e.relatedTarget)) {
        tilt.style.setProperty('--rx', '0deg');
        tilt.style.setProperty('--ry', '0deg');
        tilt.classList.remove('is-tilting');
      }
      const mag = e.target.closest('[data-magnetic]');
      if (mag && !mag.contains(e.relatedTarget)) {
        mag.style.setProperty('--tx', '0px');
        mag.style.setProperty('--ty', '0px');
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* Thin progress bar showing how far down the page you are.           */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Typewriter that cycles through words.                              */
/* ------------------------------------------------------------------ */
export function RotatingText({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const word = words[index];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 250;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        const next = deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
        setText(next);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  // Keep the full word list available to screen readers.
  return (
    <span className="rotating">
      <span className="sr-only">{words.join(', ')}</span>
      <span className="rotating__text" aria-hidden="true">
        {text}
      </span>
      <span className="rotating__caret" aria-hidden="true" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen photo viewer with keyboard support.                    */
/* ------------------------------------------------------------------ */
export function Lightbox({ items, index, onClose, onNav }) {
  const closeBtn = useRef(null);

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, onClose, onNav]);

  if (index === null) return null;
  const item = items[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.caption} onClick={onClose}>
      <button ref={closeBtn} className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <button
        className="lightbox__nav lightbox__nav--prev"
        onClick={(e) => {
          e.stopPropagation();
          onNav(-1);
        }}
        aria-label="Previous photo"
      >
        ‹
      </button>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img key={item.src} src={item.src} alt={item.alt} />
        <figcaption>
          {item.caption} <span>{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button
        className="lightbox__nav lightbox__nav--next"
        onClick={(e) => {
          e.stopPropagation();
          onNav(1);
        }}
        aria-label="Next photo"
      >
        ›
      </button>
    </div>
  );
}
