import React from 'react'

export default function ArrayView2D({ step, onSelectIndex }) {
  if (!step || !step.array) return null;

  const { array, comparing = [], sorted = [], found = null } = step;
  const isSearch = "found" in step;
  const max = Math.max(...array.map((n) => Math.abs(n)), 1);

  const getBarStyle = (idx) => {
    if (found === idx) {
      return {
        bg: "bg-[#7C3AED]",
        text: "text-[#7C3AED]",
        badge: "bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/30",
      };
    }
    if (comparing.includes(idx)) {
      return {
        bg: "bg-[#EA580C]",
        text: "text-[#EA580C]",
        badge: "bg-[#EA580C]/10 text-[#EA580C] border-[#EA580C]/30",
      };
    }
    if (sorted.includes(idx)) {
      return {
        bg: "bg-[#16A34A]",
        text: "text-[#16A34A]",
        badge: "bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/30",
      };
    }
    return {
      bg: "bg-[#5C728A]",
      text: "text-[#1C1C1A]",
      badge: "bg-[#F7F7F5] text-[#575752] border-[#DDDDD8]",
    };
  };

  return (
    <div className="w-full flex flex-col items-center justify-between p-2">
      {/* Visual Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-5 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-[2px] bg-[#5C728A]" aria-hidden="true" />
          <span className="text-[#575752]">Default</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-[2px] bg-[#EA580C]" aria-hidden="true" />
          <span className="text-[#1C1C1A] font-medium">Comparing</span>
        </div>
        {!isSearch && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[2px] bg-[#16A34A]" aria-hidden="true" />
            <span className="text-[#1C1C1A] font-medium">Sorted</span>
          </div>
        )}
        {isSearch && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[2px] bg-[#7C3AED]" aria-hidden="true" />
            <span className="text-[#1C1C1A] font-medium">Found</span>
          </div>
        )}
      </div>

      {/* Bars Container */}
      <div className="flex items-end justify-center gap-2 sm:gap-3 h-60 w-full max-w-2xl px-4 pb-2 border-b border-[#DDDDD8]">
        {array.map((val, idx) => {
          const style = getBarStyle(idx);
          const barHeight = Math.max((Math.abs(val) / max) * 180, 16);

          return (
            <div
              key={idx}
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