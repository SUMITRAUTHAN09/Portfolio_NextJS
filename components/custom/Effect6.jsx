//<Effect6 speed={60} className="opacity-90" />

"use client";
import { useEffect, useRef } from "react";

export default function BackgroundEffect6({ speed = 50, className = "" }) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const fontSize = 8;
    const columns = Math.floor(w / fontSize) + 1;

    // Each column has a vertical y position
    let ypos = Array.from({ length: columns }).map(() => 0);

    function draw() {
      // fade trail
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < ypos.length; i++) {
        const char = String.fromCharCode(0x30a0 + Math.random() * 96);
        const x = i * fontSize;
        const y = ypos[i] * fontSize;

        // neon text
        ctx.fillStyle = "#0aff99";
        ctx.fillText(char, x, y);

        // speed-controlled fall
        if (y > h && Math.random() > 0.975) {
          ypos[i] = 0; // reset
        } else {
          ypos[i] += speed / 100; // FALL SPEED BASED ON PROP ✔
        }
      }

      raf.current = requestAnimationFrame(draw);
    }

    draw();

    // Resize Fix — rebuild columns and y positions
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;

      const cols = Math.floor(w / fontSize) + 1;
      ypos = Array.from({ length: cols }).map(() => 0);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [speed]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${className}`}
    />
  );
}
