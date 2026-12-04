import { useEffect, useRef } from 'react';
import { cn } from '@/utils/classNames';
import styles from './Spoiler.module.css';

interface SpoilerProps {
  /** Hidden text: stays in the DOM to size the spoiler but is not visible */
  text: string;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
}

/** Particle density (per pt²), speed (pt/s) and lifetime (s), tuned to match Telegram */
const DENSITY = 0.16;
const SPEED = 7;
const LIFE_MIN = 0.4;
const LIFE_MAX = 1.4;
/** The particle band is slightly shorter than the text line, as in Telegram */
const INSET_Y = 1.5;

const random = (min: number, max: number) => min + Math.random() * (max - min);

function spawn(p: Partial<Particle>, width: number, height: number): Particle {
  const angle = Math.random() * Math.PI * 2;
  const speed = random(0.2, 1) * SPEED;
  return Object.assign(p, {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    age: 0,
    life: random(LIFE_MIN, LIFE_MAX),
    size: random(0.45, 0.6),
  }) as Particle;
}

/**
 * Telegram-style spoiler: the text is hidden behind twinkling particles
 * that drift randomly, fade in and fade out.
 */
export function Spoiler({ text, className }: SpoilerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const color = getComputedStyle(canvas).color;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      // the screen is scaled on desktop; account for it to keep particles crisp
      const scale = (rect.width / (width || 1)) * window.devicePixelRatio;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.round(width * height * DENSITY);
      particles = Array.from({ length: count }, () => {
        const p = spawn({}, width, height);
        p.age = Math.random() * p.life;
        return p;
      });
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const p of particles) {
        p.age += dt;
        if (p.age >= p.life) spawn(p, width, height);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.globalAlpha = Math.sin((p.age / p.life) * Math.PI);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(tick);
    };
    if (reduced) draw(0);
    else frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <span className={cn(styles.spoiler, className)} aria-label="Hidden message">
      <span className={styles.text} aria-hidden="true">
        {text}
      </span>
      <canvas ref={canvasRef} className={styles.particles} style={{ top: INSET_Y, height: `calc(100% - ${INSET_Y * 2}px)` }} aria-hidden="true" />
    </span>
  );
}
