import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CodePanel({ code = [], activeLine = null }) {
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeLine !== null && activeLine !== undefined && activeRef.current) {
      activeRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      gsap.fromTo(
        activeRef.current,
        { x: -5, opacity: 0.7 },
        { x: 0, opacity: 1, duration: 0.2, ease: 'power2.out' }
      );
    }
  }, [activeLine]);

  if (!code || code.length === 0) return null;

  return (
    <div className="relative w-full lg:w-[370px] xl:w-[420px] shrink-0 border-t lg:border-t-0 lg:border-l border-blue-400/45 bg-[#070B14]/70 backdrop-blur-md flex flex-col overflow-hidden">
      {/* Crisp Anime Artwork Background inside Code Trace */}
      <img
        src="/images/code-editor-itachi-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-70 pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/65 via-[#070B14]/60 to-[#070B14]/75 pointer-events-none" />

      <div className="relative z-10 px-4 py-2.5 border-b border-blue-500/35 bg-slate-950/70 flex items-center justify-between">
        <span className="text-xs font-semibold text-white">Code trace</span>
        <span className="text-xs text-slate-300 flex items-center gap-1.5">
          <span>{activeLine !== null && activeLine !== undefined ? `Line ${activeLine + 1}` : 'Idle'}</span>
          <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.95)]" />
        </span>
      </div>

      <div className="relative z-10 p-3 overflow-x-auto overflow-y-auto max-h-[280px] lg:max-h-[490px] font-mono text-[13px] leading-6">
        {code.map((line, idx) => {
          const isActive = activeLine === idx;
          return (
            <div
              key={idx}
              ref={isActive ? activeRef : null}
              className={`flex items-start gap-2.5 px-2 py-0.5 rounded-[4px] transition-colors ${
                isActive
                  ? 'bg-blue-500/20 border-l-2 border-blue-400 text-white font-semibold shadow-[0_0_12px_rgba(59,130,246,0.2)]'
                  : 'border-l-2 border-transparent text-slate-200/90'
              }`}
            >
              <span
                className={`select-none w-5 text-right shrink-0 ${
                  isActive ? 'text-blue-300 font-semibold' : 'text-slate-500'
                }`}
              >
                {idx + 1}
              </span>
              <span className="whitespace-pre">{line}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
