"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  fadeSpeed: number;
  fadeIn: boolean;
  isGold: boolean;
  hasCross: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  alpha: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const starCount = Math.floor((width * height) / 2200);
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.8 + 0.4,
      baseAlpha: Math.random() * 0.7 + 0.3,
      alpha: Math.random(),
      fadeSpeed: Math.random() * 0.02 + 0.005,
      fadeIn: Math.random() > 0.5,
      isGold: Math.random() > 0.7,
      hasCross: Math.random() > 0.85,
    }));

    const shootingStars: ShootingStar[] = [];
    const createShootingStar = () => {
      if (shootingStars.length < 3 && Math.random() < 0.04) {
        shootingStars.push({
          x: Math.random() * width,
          y: Math.random() * (height * 0.5),
          len: Math.random() * 100 + 60,
          speed: Math.random() * 10 + 7,
          angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
          alpha: 1,
        });
      }
    };

    const dustParticles: DustParticle[] = Array.from({ length: 25 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -Math.random() * 0.5 - 0.2,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.2,
    }));

    let animationFrameId = 0;

    const renderStars = () => {
      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        80,
        width * 0.5,
        height * 0.5,
        width * 0.9
      );
      grad.addColorStop(0, "#0f1738");
      grad.addColorStop(0.4, "#080d21");
      grad.addColorStop(1, "#02040a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 3) {
        for (let j = i + 1; j < stars.length; j += 4) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 85) {
            const lineAlpha =
              (1 - dist / 85) * 0.12 * Math.min(stars[i].alpha, stars[j].alpha);
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.strokeStyle = `rgba(245, 208, 97, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        if (s.fadeIn) {
          s.alpha += s.fadeSpeed;
          if (s.alpha >= s.baseAlpha) s.fadeIn = false;
        } else {
          s.alpha -= s.fadeSpeed;
          if (s.alpha <= 0.05) {
            s.fadeIn = true;
            if (Math.random() > 0.6) {
              s.x = Math.random() * width;
              s.y = Math.random() * height;
            }
          }
        }

        const a = Math.max(0, Math.min(1, s.alpha));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isGold
          ? `rgba(245, 208, 97, ${a})`
          : `rgba(224, 235, 255, ${a})`;
        ctx.shadowBlur = s.isGold ? 10 * a : 5 * a;
        ctx.shadowColor = s.isGold ? "#F5D061" : "#A0C4FF";
        ctx.fill();

        if (s.hasCross && a > 0.5) {
          const arm = s.radius * 3.5 * a;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.strokeStyle = s.isGold
            ? `rgba(255, 230, 153, ${a * 0.7})`
            : `rgba(255, 255, 255, ${a * 0.7})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      dustParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 208, 97, ${p.alpha * 0.4})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#F5D061";
        ctx.fill();
      });

      createShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
          s.x - s.len * Math.cos(s.angle),
          s.y - s.len * Math.sin(s.angle)
        );
        ctx.strokeStyle = `rgba(245, 208, 97, ${s.alpha})`;
        ctx.lineWidth = 2.5;
        ctx.shadowBlur = 14;
        ctx.shadowColor = "#F5D061";
        ctx.stroke();

        s.x += s.speed * Math.cos(s.angle);
        s.y += s.speed * Math.sin(s.angle);
        s.alpha -= 0.022;

        if (s.alpha <= 0 || s.x > width || s.y > height) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(renderStars);
    };

    renderStars();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
