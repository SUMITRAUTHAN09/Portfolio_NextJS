"use client";
import { useEffect, useRef } from "react";

export default function CursorEffect({ isDark = false }) {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const color = isDark ? "255,255,255" : "0,0,0"; // white for dark mode, black for light mode

    function addParticle() {
      particles.current.push({
        x: mouse.current.x,
        y: mouse.current.y,
        size: Math.random() * 5 + 2,
        alpha: 1,
        velocityX: (Math.random() - 0.5) * 2,
        velocityY: (Math.random() - 1.5) * 2,
      });

      // Limit trail length
      if (particles.current.length > 40) particles.current.shift();
    }

    function drawParticles() {
      ctx.clearRect(0, 0, w, h);

      particles.current.forEach((p, i) => {
        p.x += p.velocityX;
        p.y += p.velocityY;
        p.alpha -= 0.01;

        if (p.alpha <= 0) {
          particles.current.splice(i, 1);
          return;
        }

        // FIRE GLOW EFFECT
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 1
        );

        gradient.addColorStop(0, `rgba(${color},${p.alpha})`);
        gradient.addColorStop(0.5, `rgba(${color},${p.alpha * 0.5})`);
        gradient.addColorStop(1, `rgba(${color},0)`);

        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 1.5);
        ctx.fill();
      });
    }

    function animate() {
      addParticle();
      drawParticles();
      requestAnimationFrame(animate);
    }

    animate();

    const move = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener("mousemove", move);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}
