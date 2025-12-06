//<Effect7 layers={5} className="opacity-80" />

"use client";
import { useEffect, useRef } from "react";

export default function BackgroundEffect7({ layers = 4, className = "" }) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Create layered parallax cloud objects
    let clouds = createClouds();

    function createClouds() {
      return Array.from({ length: layers }).map((_, i) => {
        const alpha = 0.05 + i * 0.03; // Depth opacity
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 350 + 200,
          vx: (Math.random() - 0.5) * 0.15 * (i + 1), // Parallax movement
          color: `rgba(200,200,200,${alpha})`,
        };
      });
    }

    function drawCloud(c) {
      const g = ctx.createRadialGradient(c.x, c.y, 20, c.x, c.y, c.r);
      g.addColorStop(0, c.color); // center bright
      g.addColorStop(0.6, c.color.replace(/[\d.]+\)$/g, "0.02)")); // soft edges
      g.addColorStop(1, "rgba(255,255,255,0)");

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);

      for (const c of clouds) {
        c.x += c.vx;

        // Loop cloud from right → left
        if (c.x - c.r > w) c.x = -c.r;
        if (c.x + c.r < 0) c.x = w + c.r;

        drawCloud(c);
      }

      raf.current = requestAnimationFrame(animate);
    }

    animate();

    // Handle Resize
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;

      // regenerate clouds correctly based on new canvas size
      clouds = createClouds();
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [layers]);

  return (
    <canvas
      ref={ref}
      className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${className}`}
    />
  );
}
