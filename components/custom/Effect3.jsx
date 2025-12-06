//<Effect3 isDark={false} className="opacity-100" />
"use client";

export default function BackgroundEffect3({ isDark = false, className = "" }) {
  // Inline CSS – optimized & cleaned
  const style = `
    .waveWrap {
      position: fixed;
      inset: 0;
      overflow: hidden;
      z-index: -1;
      pointer-events: none;
    }
    .wave {
      position: absolute;
      width: 100%;
      bottom: 0;
      left: 0;
    }
    .wave svg {
      width: 200%;
      height: 60vh;
      display: block;
      transform: translateX(-25%);
      opacity: 0.9;
    }
    .wave path {
      animation: waveAnim 8s ease-in-out infinite;
      transform-origin: center;
    }
    .wave:nth-child(2) path { animation-duration: 10s; opacity: 0.8; }
    .wave:nth-child(3) path { animation-duration: 12s; opacity: 0.6; }

    @keyframes waveAnim {
      0% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(8%) rotate(0.2deg); }
      100% { transform: translateY(0) rotate(0deg); }
    }
  `;

  const grad = isDark
    ? "linear-gradient(90deg, rgba(12,30,60,0.9), rgba(40,10,80,0.9))"
    : "linear-gradient(90deg, rgba(255,120,90,0.9), rgba(255,210,120,0.9))";

  return (
    <div className={`waveWrap ${className}`} aria-hidden>
      <style dangerouslySetInnerHTML={{ __html: style }} />

      {/* Layer 1 */}
      <div className="wave" style={{ background: grad }}>
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill={isDark ? "#0c1e3c" : "#ff786a"}
            d="M0,160 C200,220 400,100 720,150 C1040,200 1240,120 1440,160 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      {/* Layer 2 */}
      <div className="wave" style={{ background: grad }}>
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill={isDark ? "#102a4e" : "#ffb47a"}
            d="M0,200 C200,260 400,140 720,190 C1040,240 1240,160 1440,200 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      {/* Layer 3 */}
      <div className="wave" style={{ background: grad }}>
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill={isDark ? "#1b3760" : "#ffd9a0"}
            d="M0,180 C200,120 400,260 720,220 C1040,180 1240,240 1440,200 L1440,320 L0,320 Z"
          />
        </svg>
      </div>
    </div>
  );
}
