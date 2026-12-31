"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  driftY: number;
  isGold: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

function createGlowSprite(
  innerColor: string,
  midColor: string,
  size: number,
  midStop = 0.28
): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(midStop, midColor);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");

  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

export default function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const goldSprite = createGlowSprite(
      "rgba(255, 246, 222, 1)",
      "rgba(212, 175, 55, 0.48)",
      32,
      0.24
    );
    const whiteSprite = createGlowSprite(
      "rgba(244, 246, 251, 1)",
      "rgba(214, 226, 255, 0.35)",
      24,
      0.26
    );

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastWidth = width;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let nextShootingStarAt = 1600;
    let lastTime = 0;
    let isTabVisible = !document.hidden;

    const createStars = () => {
      const isMobile = width < 768;
      const density = Math.floor((width * height) / (isMobile ? 9500 : 7800));
      const count = Math.min(Math.max(density, 70), isMobile ? 115 : 175);

      stars = Array.from({ length: count }, () => {
        const isGold = Math.random() < 0.26;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isGold
            ? Math.random() * 1.5 + 0.7
            : Math.random() * 1.2 + 0.4,
          baseAlpha: Math.random() * 0.52 + 0.25,
          twinkleSpeed: Math.random() * 0.018 + 0.005,
          phase: Math.random() * Math.PI * 2,
          driftY: isGold
            ? -(Math.random() * 0.14 + 0.05)
            : -(Math.random() * 0.045 + 0.012),
          isGold,
        };
      });
    };

    const spawnShootingStar = () => {
      const startFromLeft = Math.random() < 0.55;
      const startX = startFromLeft
        ? Math.random() * width * 0.55
        : width * 0.45 + Math.random() * width * 0.55;
      const startY = Math.random() * height * 0.38;
      const speed = Math.random() * 4.5 + 6.5;
      const angle = startFromLeft ? 0.48 : Math.PI - 0.48;

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: Math.random() * 75 + 90,
        life: 0,
        maxLife: Math.random() * 28 + 46,
      });
    };

    const renderFrame = (time: number) => {
      const dt = lastTime ? Math.min((time - lastTime) / 16.67, 2.5) : 1;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      // Garis konstelasi tipis
      const constellationCount = Math.min(stars.length, width < 768 ? 28 : 48);
      const maxDistance = width < 768 ? 105 : 120;
      const maxDistSq = maxDistance * maxDistance;
      ctx.globalAlpha = 1;
      ctx.lineWidth = 0.6;

      for (let i = 0; i < constellationCount; i++) {
        const a = stars[i];
        for (let j = i + 1; j < constellationCount; j++) {
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxDistance) * 0.085;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isGold || b.isGold
                ? `rgba(237, 212, 155, ${alpha})`
                : `rgba(186, 208, 255, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Bintang & partikel emas pakai sprite cache (tanpa shadowBlur)
      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.y += star.driftY * dt;
          if (star.y < -8) {
            star.y = height + 8;
            star.x = Math.random() * width;
          }
        }

        const twinkle = prefersReducedMotion
          ? 0
          : Math.sin(time * star.twinkleSpeed * 0.1 + star.phase) * 0.28;
        const alpha = Math.max(0.1, Math.min(0.95, star.baseAlpha + twinkle));
        const haloSize = star.radius * (star.isGold ? 7.5 : 5.2);

        ctx.globalAlpha = alpha;
        ctx.drawImage(
          star.isGold ? goldSprite : whiteSprite,
          star.x - haloSize / 2,
          star.y - haloSize / 2,
          haloSize,
          haloSize
        );
      }

      ctx.globalAlpha = 1;

      // Bintang jatuh emas sesekali
      if (!prefersReducedMotion) {
        if (time >= nextShootingStarAt) {
          spawnShootingStar();
          nextShootingStarAt = time + 3600 + Math.random() * 4400;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life += dt;

          const progress = s.life / s.maxLife;
          if (progress >= 1) {
            shootingStars.splice(i, 1);
            continue;
          }

          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(s.vx, s.vy);
          const tailX = s.x - (s.vx / mag) * s.length;
          const tailY = s.y - (s.vy / mag) * s.length;

          const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
          grad.addColorStop(0, `rgba(248, 236, 209, ${fade * 0.9})`);
          grad.addColorStop(0.35, `rgba(212, 175, 55, ${fade * 0.45})`);
          grad.addColorStop(1, "rgba(212, 175, 55, 0)");

          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.stroke();

          ctx.globalAlpha = fade;
          ctx.drawImage(goldSprite, s.x - 7, s.y - 7, 14, 14);
          ctx.globalAlpha = 1;
        }

        if (isTabVisible) {
          animationFrameId = window.requestAnimationFrame(renderFrame);
        } else {
          animationFrameId = 0;
        }
      }
    };

    const resizeCanvas = () => {
      const nextWidth = window.innerWidth;
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        nextWidth < 768 ? 1.25 : 1.5
      );
      const widthChanged = nextWidth !== lastWidth;
      width = nextWidth;
      height = window.innerHeight;
      lastWidth = nextWidth;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (widthChanged || stars.length === 0) {
        createStars();
      }
      if (prefersReducedMotion) {
        renderFrame(0);
      }
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        lastTime = 0;
        if (!prefersReducedMotion && animationFrameId === 0) {
          animationFrameId = window.requestAnimationFrame(renderFrame);
        }
      } else if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    resizeCanvas();
    if (!prefersReducedMotion && isTabVisible) {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-midnight-950"
      style={{ contain: "strict" }}
    >
      {/* Base Deep Midnight Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 0%, rgba(28, 49, 98, 0.56) 0%, rgba(7, 13, 31, 0.85) 58%, rgba(3, 7, 18, 1) 100%)",
        }}
      />

      {/* Aurora Nebula Orbs — pure radial-gradient tanpa CSS filter blur */}
      <div
        className="animate-aurora-a absolute -top-44 left-[4%] h-[680px] w-[780px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 91, 176, 0.34) 0%, rgba(28, 49, 98, 0.14) 40%, rgba(15, 26, 54, 0) 70%)",
        }}
      />
      <div
        className="animate-aurora-b absolute bottom-0 right-[0%] h-[640px] w-[740px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(178, 139, 34, 0.08) 42%, rgba(15, 26, 54, 0) 70%)",
        }}
      />

      {/* Warm Gold Horizon Glow */}
      <div
        className="absolute -bottom-56 left-1/2 h-[660px] w-[1120px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212, 175, 55, 0.18) 0%, rgba(178, 139, 34, 0.06) 44%, rgba(15, 26, 54, 0) 72%)",
        }}
      />

      {/* Starfield + Constellation + Shooting Stars Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle Cinematic Film Grain */}
      <div className="bg-film-grain absolute inset-0" />

      {/* Soft Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 42%, rgba(3, 7, 18, 0.68) 100%)",
        }}
      />
    </div>
  );
}