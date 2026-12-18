"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

export function StarrySkyCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const stars: Star[] = Array.from({ length: 110 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.6,
      color: i % 3 === 0 ? "#F5B041" : i % 5 === 0 ? "#F2E6CE" : "#E6D3A7",
    }));

    let shooter: ShootingStar | null = null;
    let nextShooterAt = 3.5 + Math.random() * 5;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = 0.35 + (Math.sin(t * s.speed + s.phase) + 1) * 0.32;
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shooter) {
        const alpha = Math.sin((shooter.life / shooter.maxLife) * Math.PI);
        ctx.globalAlpha = alpha * 0.85;
        const grad = ctx.createLinearGradient(
          shooter.x,
          shooter.y,
          shooter.x - shooter.vx * shooter.len,
          shooter.y - shooter.vy * shooter.len
        );
        grad.addColorStop(0, "#F5B041");
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shooter.x, shooter.y);
        ctx.lineTo(
          shooter.x - shooter.vx * shooter.len,
          shooter.y - shooter.vy * shooter.len
        );
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    if (mediaQuery.matches) {
      draw(0);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) * 0.001;

      if (!shooter && t > nextShooterAt) {
        shooter = {
          x: width * (0.2 + Math.random() * 0.65),
          y: height * (0.04 + Math.random() * 0.25),
          vx: 4.5 + Math.random() * 2,
          vy: 1.8 + Math.random() * 1.2,
          len: 14,
          life: 0,
          maxLife: 38,
        };
      }

      if (shooter) {
        shooter.x += shooter.vx;
        shooter.y += shooter.vy;
        shooter.life += 1;
        if (shooter.life >= shooter.maxLife) {
          shooter = null;
          nextShooterAt = t + 5 + Math.random() * 7;
        }
      }

      draw(t);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
