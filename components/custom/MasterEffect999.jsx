{
  /* 
  USES
  <BackgroundEffects effectType={5} isDark={true} />
  */
}

// components/backgrounds/BackgroundEffects.jsx
("use client");
import dynamic from "next/dynamic";

// dynamic imports to avoid server-side bundle issues if you use Next.js
const Effect1 = dynamic(() => import("./BackgroundEffect1"), { ssr: false });
const Effect2 = dynamic(() => import("./BackgroundEffect2"), { ssr: false });
const Effect3 = dynamic(() => import("./BackgroundEffect3"), { ssr: false });
const Effect4 = dynamic(() => import("./BackgroundEffect4"), { ssr: false });
const Effect5 = dynamic(() => import("./BackgroundEffect5"), { ssr: false });
const Effect6 = dynamic(() => import("./BackgroundEffect6"), { ssr: false });
const Effect7 = dynamic(() => import("./BackgroundEffect7"), { ssr: false });
const Effect8 = dynamic(() => import("./BackgroundEffect8"), { ssr: false });
const Effect9 = dynamic(() => import("./BackgroundEffect9"), { ssr: false });
const Effect10 = dynamic(() => import("./BackgroundEffect10"), { ssr: false });

export default function BackgroundEffects({
  effectType = 1,
  isDark = false,
  className = "",
  props = {},
}) {
  const cfg = { isDark, className, ...props };

  switch (effectType) {
    case 1:
      return <Effect1 {...cfg} />;
    case 2:
      return <Effect2 {...cfg} />;
    case 3:
      return <Effect3 {...cfg} />;
    case 4:
      return <Effect4 {...cfg} />;
    case 5:
      return <Effect5 {...cfg} />;
    case 6:
      return <Effect6 {...cfg} />;
    case 7:
      return <Effect7 {...cfg} />;
    case 8:
      return <Effect8 {...cfg} />;
    case 9:
      return <Effect9 {...cfg} />;
    case 10:
      return <Effect10 {...cfg} />;
    default:
      return <Effect1 {...cfg} />;
  }
}
