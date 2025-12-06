//<Effect4 isDark={true} stars={250} className="opacity-90" />

"use client";
import { useEffect, useRef } from "react";

export default function BackgroundEffect4({
  isDark = false,
  stars = 200,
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

    const starColor = isDark ? "255,255,255" : "20,24,30";

    // ⭐ generate star field
    const arr = Array.from({ length: stars }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      tw: Math.random() * 1.2 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // background dim layer for depth
      ctx.fillStyle = isDark ? "rgba(0,0,0,0.0)" : "rgba(255,255,255,0.0)";
      ctx.fillRect(0, 0, w, h);

      // ⭐ draw stars + twinkle effect
      for (let i = 0; i < arr.length; i++) {
        const s = arr[i];
        const twinkle = (Math.sin(s.phase + Date.now() / 500) + 1) / 2;

        ctx.fillStyle = `rgba(${starColor},${0.5 + twinkle * 0.5})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.7 + twinkle), 0, Math.PI * 2);
        ctx.fill();
      }

      // ✨ connecting lines between close stars
      for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          const a = arr[i];
          const b = arr[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < 120) {
            const alpha = 0.08 * (1 - d / 120);
            ctx.strokeStyle = `rgba(${
              isDark ? "120,170,255" : "100,120,160"
            },${alpha})`;

            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 🌙 slow drifting motion
      for (const s of arr) {
        s.x += Math.cos(s.phase) * 0.02;
        s.y += Math.sin(s.phase) * 0.01;
        s.phase += 0.002;

        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;
      }

      raf.current = requestAnimationFrame(draw);
    }

    draw();

    // 📏 handle window resizing
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [isDark, stars]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${className}`}
    />
  );
}
