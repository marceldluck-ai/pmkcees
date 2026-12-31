"use client";

import { useEffect, useRef } from "react";

interface CelebrationCanvasProps {
  active: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const GOLD_PALETTE = [
  "248, 236, 209", // Champagne light
  "237, 212, 155", // Soft gold
  "212, 175, 55",  // Classic gold
  "244, 246, 251", // Starlight white
];

export default function CelebrationCanvas({ active }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let sparks: Spark[] = [];
    let animationFrameId = 0;
    let burstIntervalId: ReturnType<typeof setInterval>;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createBurst = (originX: number, originY: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = Math.random() * 3.4 + 1.1;
        const color =
          GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];

        sparks.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          alpha: 1,
          decay: Math.random() * 0.011 + 0.008,
          size: Math.random() * 2 + 0.8,
          color,
        });
      }
    };

    const triggerOpeningSequence = () => {
      createBurst(width * 0.5, height * 0.34, 48);
      setTimeout(() => createBurst(width * 0.26, height * 0.28, 34), 380);
      setTimeout(() => createBurst(width * 0.74, height * 0.3, 34), 760);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.032; // Gravitasi halus
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(212, 175, 55, ${s.alpha * 0.6})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    resize();
    triggerOpeningSequence();
    animationFrameId = window.requestAnimationFrame(render);

    // Burst berkala yang tenang (tidak memenuhi layar)
    let periodicCount = 0;
    burstIntervalId = setInterval(() => {
      periodicCount += 1;
      if (periodicCount > 6) {
        clearInterval(burstIntervalId);
        return;
      }
      const x = width * (0.2 + Math.random() * 0.6);
      const y = height * (0.18 + Math.random() * 0.28);
      createBurst(x, y, 28);
    }, 2800);

    window.addEventListener("resize", resize);

    return () => {
      clearInterval(burstIntervalId);
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}