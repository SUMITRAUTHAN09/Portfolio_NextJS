import BackgroundEffect9 from "./Effect9";
export default function SkillsRow({ items, isDark, reverse = false }) {
  // `reverse` flips direction by switching animation class
  return (
    <div className="relative overflow-hidden py-4">
      <div
        className={`flex gap-6 ${
          reverse ? "animate-scroll-right" : "animate-scroll-left"
        }`}
      >
        {[...items, ...items].map((skill, idx) => (
          <div key={idx} className="flex-shrink-0 group relative">
            <BackgroundEffect9 />
            <div
              className={`${
                isDark ? "bg-white text-black" : "bg-black text-white"
              } px-8 py-4 rounded-lg text-lg font-semibold transform hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg relative overflow-hidden`}
            >
              <div
                className={`absolute inset-0 border-2 ${
                  isDark ? "border-white/30" : "border-black/30"
                } rounded-lg pointer-events-none`}
              />
              <div
                className={`absolute -inset-1 ${
                  isDark ? "bg-white" : "bg-black"
                } opacity-0 group-hover:opacity-30 blur-xl transition-opacity -z-10`}
              />
              {skill}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-scroll-left {
          animation: scroll-left 20s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
