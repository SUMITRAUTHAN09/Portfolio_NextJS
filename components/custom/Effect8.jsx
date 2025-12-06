//<Effect8 count={80} isDark={false} />

"use client";

import { useEffect, useRef } from "react";

export default function BackgroundEffect8({
  count = 60, // total fireflies
  className = "",
  isDark = false, // toggle color mode
}) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Light-yellow for light mode, greenish for dark mode
    const color = isDark ? "200,255,200" : "255,220,140";

    // Fireflies array
    const fireflies = Array.from({ length: count }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 1,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      phase: Math.random() * Math.PI * 2, // flicker animation
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);

      for (const f of fireflies) {
        // Movement
        f.x += f.vx;
        f.y += f.vy;
        f.phase += 0.03;

        // Flicker effect
        const alpha = 0.4 + (Math.sin(f.phase) + 1) * 0.25;

        ctx.shadowBlur = 18;
        ctx.shadowColor = `rgba(${color},${alpha})`;
        ctx.fillStyle = `rgba(${color},${alpha})`;

        // Draw firefly
        ctx.beginPath();
        ctx.arc(
          f.x,
          f.y,
          f.r * (1 + Math.abs(Math.sin(f.phase)) * 1.2),
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.shadowBlur = 0;

        // Screen wrapping
        if (f.x < 0) f.x = w;
        if (f.x > w) f.x = 0;
        if (f.y < 0) f.y = h;
        if (f.y > h) f.y = 0;
      }

      raf.current = requestAnimationFrame(draw);
    }

    draw();

    // Resize handler
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [count, isDark]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${className}`}
    />
  );
}
