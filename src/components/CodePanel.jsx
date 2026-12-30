import { useEffect, useRef } from 'react';

export default function CodePanel({ code = [], activeLine = null }) {
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeLine !== null && activeLine !== undefined && activeRef.current) {
      activeRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeLine]);

  if (!code || code.length === 0) return null;

  return (
    <div className="w-full lg:w-[340px] shrink-0 border-t lg:border-t-0 lg:border-l border-[#DDDDD8] bg-[#F7F7F5]/60 flex flex-col">
      <div className="px-3.5 py-2 border-b border-[#DDDDD8] bg-[#FFFFFF] flex items-center justify-between">
        <span className="text-xs font-semibold text-[#1C1C1A]">Code trace</span>
        <span className="text-[11px] text-[#575752]">
          {activeLine !== null && activeLine !== undefined ? `Line ${activeLine + 1}` : 'Idle'}
        </span>
      </div>

      <div className="p-2 overflow-x-auto overflow-y-auto max-h-[260px] lg:max-h-[400px] font-mono text-xs leading-6">
        {code.map((line, idx) => {
          const isActive = activeLine === idx;
          return (
            <div
              key={idx}
              ref={isActive ? activeRef : null}
              className={`flex items-start gap-2.5 px-2 py-0.5 rounded-[3px] transition-colors ${
                isActive
                  ? 'bg-[#2457D6]/10 border-l-2 border-[#2457D6] text-[#1C1C1A] font-semibold'
                  : 'border-l-2 border-transparent text-[#575752]'
              }`}
            >
              <span
                className={`select-none w-5 text-right shrink-0 ${
                  isActive ? 'text-[#2457D6] font-semibold' : 'text-[#8A8A83]'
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
