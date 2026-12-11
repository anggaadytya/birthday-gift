import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  swayOffset: number;
  color: string;
  opacity: number;
  kind: 'heart' | 'petal' | 'star' | 'confetti';
}

interface AmbientRomanticLayerProps {
  burstKey: number;
  intense?: boolean;
}

const PALETTE = [
  '#F472B6',
  '#FBCFE8',
  '#EC4899',
  '#DDD6FE',
  '#C084FC',
  '#FDE68A',
  '#FDA4AF',
];

export function AmbientRomanticLayer({
  burstKey,
  intense = false,
}: AmbientRomanticLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const intenseRef = useRef(intense);
  intenseRef.current = intense;

  const spawnAmbient = (w: number, h: number, fromTop: boolean): Particle => {
    const kinds: Particle['kind'][] = ['petal', 'heart', 'star', 'petal'];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    return {
      x: Math.random() * w,
      y: fromTop ? -24 - Math.random() * 40 : Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy:
        kind === 'heart'
          ? -(0.35 + Math.random() * 0.55)
          : 0.45 + Math.random() * 0.75,
      size: 6 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      swayOffset: Math.random() * Math.PI * 2,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      opacity: 0.4 + Math.random() * 0.4,
      kind,
    };
  };

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const baseCount = window.innerWidth < 640 ? 20 : 30;
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < baseCount; i++) {
        particlesRef.current.push(
          spawnAmbient(window.innerWidth, window.innerHeight, false)
        );
      }
    }

    let raf = 0;
    let tick = 0;

    const drawParticle = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      if (p.kind === 'heart') {
        const s = p.size * 0.6;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.4);
        ctx.bezierCurveTo(s * 0.9, -s * 0.5, s * 1.4, s * 0.6, 0, s * 1.6);
        ctx.bezierCurveTo(-s * 1.4, s * 0.6, -s * 0.9, -s * 0.5, 0, s * 0.4);
        ctx.fill();
      } else if (p.kind === 'petal') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.95, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'star') {
        const spikes = 4;
        const outer = p.size * 0.85;
        const inner = p.size * 0.3;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const r = i % 2 === 0 ? outer : inner;
          const a = (i * Math.PI) / spikes;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-p.size * 0.45, -p.size * 0.25, p.size * 0.9, p.size * 0.5);
      }

      ctx.restore();
    };

    const render = () => {
      tick += 0.016;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const targetBase = intenseRef.current
        ? w < 640
          ? 28
          : 42
        : w < 640
          ? 18
          : 28;
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        const sway = Math.sin(tick * 1.4 + p.swayOffset) * 0.35;
        p.x += p.vx + sway;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.kind === 'confetti') {
          p.vy += 0.055;
          p.vx *= 0.985;
        }

        drawParticle(p);

        const outOfBounds =
          p.y > h + 30 || p.y < -40 || p.x < -40 || p.x > w + 40;
        if (outOfBounds) {
          if (list.length > targetBase) {
            list.splice(i, 1);
          } else {
            const next = spawnAmbient(w, h, p.kind !== 'heart');
            if (next.kind === 'heart') next.y = h + 15;
            list[i] = next;
          }
        }
      }

      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (burstKey === 0) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const kinds: Particle['kind'][] = ['confetti', 'heart', 'petal', 'star'];

    for (let i = 0; i < 48; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
      const speed = 3 + Math.random() * 6.5;
      particlesRef.current.push({
        x: w * (0.25 + Math.random() * 0.5),
        y: h * 0.55,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.14,
        swayOffset: Math.random() * 10,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        opacity: 0.95,
        kind: kinds[i % kinds.length],
      });
    }
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
