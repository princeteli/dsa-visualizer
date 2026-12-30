import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ArrayView2D({ step, onSelectIndex }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!step || !containerRef.current) return;
    const activeBars = containerRef.current.querySelectorAll('[data-active="true"]');
    if (activeBars.length > 0) {
      gsap.fromTo(
        activeBars,
        { y: -5 },
        { y: 0, duration: 0.24, ease: 'back.out(2)', stagger: 0.03 }
      );
    }
  }, [step]);

  if (!step || !step.array) return null;

  const { array, comparing = [], sorted = [], found = null } = step;
  const isSearch = "found" in step;
  const max = Math.max(...array.map((n) => Math.abs(n)), 1);

  const getBarStyle = (idx) => {
    if (found === idx) {
      return {
        bg: "bg-gradient-to-t from-purple-600 to-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.65)]",
        text: "text-violet-300",
        badge: "bg-purple-500/20 text-violet-200 border-purple-400/50",
      };
    }
    if (comparing.includes(idx)) {
      return {
        bg: "bg-gradient-to-t from-orange-600 to-amber-400 shadow-[0_0_16px_rgba(251,146,60,0.65)]",
        text: "text-amber-300",
        badge: "bg-orange-500/20 text-amber-200 border-orange-400/50",
      };
    }
    if (sorted.includes(idx)) {
      return {
        bg: "bg-gradient-to-t from-emerald-600 to-green-400 shadow-[0_0_14px_rgba(52,211,153,0.5)]",
        text: "text-emerald-300",
        badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/50",
      };
    }
    return {
      bg: "bg-gradient-to-t from-blue-600 to-cyan-400 shadow-[0_0_12px_rgba(59,130,246,0.35)]",
      text: "text-slate-100",
      badge: "bg-slate-900/85 text-slate-300 border-blue-500/35",
    };
  };

  return (
    <div className="w-full flex flex-col items-center justify-between p-2">
      {/* Visual Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-5 text-xs px-3 py-1.5 rounded-lg bg-slate-950/65 border border-blue-500/25 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-[2px] bg-blue-500" aria-hidden="true" />
          <span className="text-slate-300">Default</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-[2px] bg-orange-500" aria-hidden="true" />
          <span className="text-slate-100 font-medium">Comparing</span>
        </div>
        {!isSearch && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[2px] bg-emerald-500" aria-hidden="true" />
            <span className="text-slate-100 font-medium">Sorted</span>
          </div>
        )}
        {isSearch && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[2px] bg-purple-500" aria-hidden="true" />
            <span className="text-slate-100 font-medium">Found</span>
          </div>
        )}
      </div>

      {/* Bars Container */}
      <div
        ref={containerRef}
        className="flex items-end justify-center gap-2 sm:gap-3 h-60 w-full max-w-2xl px-4 pb-2 border-b border-blue-500/35"
      >
        {array.map((val, idx) => {
          const style = getBarStyle(idx);
          const barHeight = Math.max((Math.abs(val) / max) * 180, 16);
          const isActiveBar = found === idx || comparing.includes(idx);

          return (
            <div
              key={idx}
              data-active={isActiveBar ? "true" : "false"}
              onClick={onSelectIndex ? () => onSelectIndex(idx) : undefined}
              className={`flex flex-col items-center flex-1 max-w-[48px] ${
                onSelectIndex ? "cursor-pointer hover:opacity-85" : ""
              }`}
            >
              {/* Value Label */}
              <span className={`text-xs font-mono font-semibold mb-1.5 ${style.text}`}>
                {val}
              </span>

              {/* Graphical Bar */}
              <div
                className={`w-full rounded-t-[4px] transition-all duration-200 ease-out ${style.bg}`}
                style={{ height: `${barHeight}px` }}
              />

              {/* Index Badge */}
              <span className={`text-[11px] px-1.5 py-0.5 rounded-[4px] border mt-1.5 ${style.badge}`}>
                {idx}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}