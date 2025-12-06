//<Effect9 />
"use client";

export default function BackgroundEffect9({ className = "", isDark = false }) {
  // Light (neon pink + cyan) vs Dark (purple + blue)
  const gradient = isDark
    ? "linear-gradient(90deg, rgba(140,0,255,0.6), rgba(0,100,255,0.6))"
    : "linear-gradient(90deg, rgba(255,0,120,0.7), rgba(0,200,255,0.7))";

  const style = `
    .glitchWrap { 
      position: fixed; 
      inset: 0; 
      z-index:-1; 
      pointer-events:none; 
      overflow:hidden; 
    }

    .glitchLine {
      position:absolute; 
      left:-20%; 
      width:140%; 
      height:2px;
      background:${gradient};
      opacity:0.35; 
      filter:blur(6px);
      animation: glide 6s linear infinite;
    }

    .glitchLine:nth-child(2) { animation-duration:5s; opacity:0.25; transform:scaleX(1.2); }
    .glitchLine:nth-child(3) { animation-duration:7s; opacity:0.22; transform:scaleX(0.9); }
    .glitchLine:nth-child(4) { animation-duration:4s; opacity:0.28; transform:scaleX(1.05); }
    .glitchLine:nth-child(5) { animation-duration:8s; opacity:0.18; transform:scaleX(1.15); }

    @keyframes glide {
      0% { transform: translateX(-140%) translateY(0); }
      50% { transform: translateX(0%) translateY(0); }
      100% { transform: translateX(140%) translateY(0); }
    }
  `;

  return (
    <div className={`glitchWrap ${className}`} aria-hidden>
      <style dangerouslySetInnerHTML={{ __html: style }} />

      {/* Lines with controlled vertical placement */}
      <div className="glitchLine" style={{ top: "15%" }} />
      <div className="glitchLine" style={{ top: "30%" }} />
      <div className="glitchLine" style={{ top: "50%" }} />
      <div className="glitchLine" style={{ top: "70%" }} />
      <div className="glitchLine" style={{ top: "85%" }} />
    </div>
  );
}
