"use client";
import { useEffect, useRef } from "react";

export default function BackgroundEffect2({
  isDark = false,
  orbs = 8,
  className = "",
}) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    ctx.globalCompositeOperation = "lighter";

    const paletteLight = ["255,50,50", "255,120,60", "255,200,120"];
    const paletteDark = ["120,180,255", "150,120,255", "120,255,200"];
    const pal = isDark ? paletteDark : paletteLight;

    const orbsArr = Array.from({ length: orbs }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1 + 1,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      color: pal[Math.floor(Math.random() * pal.length)],
      alpha: 0.25 + Math.random() * 0.1,
    }));

    function drawOrb(o) {
      const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      g.addColorStop(0, `rgba(${o.color},${o.alpha})`);
      g.addColorStop(0.4, `rgba(${o.color},${o.alpha * 0.6})`);
      g.addColorStop(1, `rgba(${o.color},0)`);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fill();
    }

    function fade() {
      ctx.fillStyle = isDark ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.15)";
      ctx.fillRect(0, 0, w, h);
    }

    function animate() {
      fade();

      orbsArr.forEach((o) => {
        o.x += o.vx;
        o.y += o.vy;

        if (o.x < -o.r) o.x = w + o.r;
        if (o.x > w + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = h + o.r;
        if (o.y > h + o.r) o.y = -o.r;

        drawOrb(o);
      });

      raf.current = requestAnimationFrame(animate);
    }

    animate();

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [isDark, orbs]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 mix-blend-screen pointer-events-none ${className}`}
    />
  );
}
