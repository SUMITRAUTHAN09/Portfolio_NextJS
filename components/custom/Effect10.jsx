//<Effect10 />
"use client";
import { useEffect, useRef } from "react";

export default function BackgroundEffect10({ isDark = false, className = "" }) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Ribbon layers
    const ribbons = Array.from({ length: 5 }).map(() => ({
      offset: Math.random() * Math.PI * 2,
      amp: 40 + Math.random() * 120,
      speed: 0.0008 + Math.random() * 0.0012,
      hue: isDark ? 160 + Math.random() * 80 : 20 + Math.random() * 40,
      alpha: 0.15 + Math.random() * 0.18,
    }));

    function draw(time) {
      ctx.clearRect(0, 0, w, h);

      for (const r of ribbons) {
        ctx.beginPath();

        const grad = ctx.createLinearGradient(0, h * 0.1, 0, h);
        grad.addColorStop(0, `hsla(${r.hue}, 100%, 60%, ${r.alpha})`);
        grad.addColorStop(
          0.5,
          `hsla(${(r.hue + 40) % 360}, 100%, 55%, ${r.alpha * 0.8})`
        );
        grad.addColorStop(1, `hsla(${(r.hue + 80) % 360}, 100%, 50%, 0)`);

        ctx.fillStyle = grad;

        // Bottom-left start
        ctx.moveTo(0, h);

        // Wave generation across width
        for (let x = 0; x <= w; x += 20) {
          const y =
            h * 0.4 + Math.sin(x * 0.004 + time * r.speed + r.offset) * r.amp;
          ctx.lineTo(x, y);
        }

        // Bottom-right close
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      }

      raf.current = requestAnimationFrame(draw);
    }

    raf.current = requestAnimationFrame(draw);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${className}`}
    />
  );
}
