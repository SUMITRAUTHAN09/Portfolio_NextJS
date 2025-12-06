//<Effect5 isDark={true} spacing={70} speed={0.4} className="opacity-80"/>

"use client";
import { useEffect, useRef } from "react";

export default function BackgroundEffect5({
  isDark = false,
  spacing = 80,
  speed = 0.3,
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

    const neon = isDark ? "rgba(0,220,255," : "rgba(0,100,220,";

    let offset = 0;

    function draw() {
      ctx.clearRect(0, 0, w, h);
      offset += speed;

      /** ---------------------------
       *       🔵 VERTICAL LINES
       * --------------------------*/
      for (
        let x = -spacing + (offset % spacing);
        x < w + spacing;
        x += spacing
      ) {
        // main neon line
        ctx.beginPath();
        ctx.strokeStyle = neon + "0.10)";
        ctx.lineWidth = 1.2;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();

        // glow
        ctx.beginPath();
        ctx.strokeStyle = neon + "0.025)";
        ctx.lineWidth = 12;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      /** ---------------------------
       *       🔵 HORIZONTAL LINES
       * --------------------------*/
      for (
        let y = -spacing + (offset % spacing);
        y < h + spacing;
        y += spacing
      ) {
        ctx.beginPath();
        ctx.strokeStyle = neon + "0.10)";
        ctx.lineWidth = 1.2;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();

        ctx.beginPath();
        ctx.strokeStyle = neon + "0.025)";
        ctx.lineWidth = 12;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      /** ---------------------------
       *       🌐 CENTER PULSE
       * --------------------------*/
      const cx = w / 2;
      const cy = h / 2;

      ctx.beginPath();
      ctx.strokeStyle = neon + "0.22)";
      ctx.lineWidth = 3;

      const pulse = 200 + Math.sin(Date.now() / 400) * 40;

      ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
      ctx.stroke();

      raf.current = requestAnimationFrame(draw);
    }

    draw();

    // 📏 Resize Fix
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [isDark, spacing, speed]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${className}`}
    />
  );
}
