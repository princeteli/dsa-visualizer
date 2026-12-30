import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const StepInfo = ({ message, current, total, stats = null, secondaryLabel = "Swaps / Shifts", complexity = null, companion = null }) => {
  const hasSteps = total > 0;
  const msgRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    if (!hasSteps) return;
    if (msgRef.current) {
      gsap.fromTo(
        msgRef.current,
        { opacity: 0.45, x: 8 },
        { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out' }
      );
    }
    if (avatarRef.current) {
      gsap.fromTo(
        avatarRef.current,
        { scale: 0.9 },
        { scale: 1, duration: 0.25, ease: 'back.out(2)' }
      );
    }
  }, [current, hasSteps]);

  return (
    <div className="w-full space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-950/75 border border-blue-500/35 rounded-[6px]">
        {/* Step Badge + Companion Avatar */}
        <div className="flex items-center gap-2.5 shrink-0">
          {companion && (
            <img
              ref={avatarRef}
              src={companion.src}
              alt={companion.name}
              title={`Companion: ${companion.name}`}
              className="w-7 h-7 rounded-[4px] object-cover border border-blue-400/40 shrink-0"
            />
          )}
          <span
            className={`inline-block rounded-full h-2 w-2 ${hasSteps ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'}`}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-white">
            {hasSteps ? `Step ${current} of ${total}` : 'Ready'}
          </span>
        </div>

        {/* Dynamic Explanation Text */}
        <p
          ref={msgRef}
          className="text-sm font-medium text-slate-100 sm:text-right flex-1 truncate"
          title={message}
        >
          {message || (hasSteps ? "Algorithm step execution" : "Click 'Generate & Run Visualization' to begin.")}
        </p>
      </div>

      {/* Live Operation Counters & Complexity */}
      {(stats || complexity) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-slate-950/60 border border-blue-500/25 rounded-[6px] text-xs">
          <div className="flex items-center gap-4">
            {stats && (
              <>
                <span className="text-slate-300">
                  Comparisons: <span className="font-mono font-semibold text-white">{stats.comparisons ?? 0}</span>
                </span>
                <span className="text-slate-300">
                  {secondaryLabel}: <span className="font-mono font-semibold text-white">{stats.swaps ?? 0}</span>
                </span>
              </>
            )}
          </div>
          {complexity && (
            <div className="flex items-center gap-3 text-slate-300">
              <span>
                Time: <span className="font-mono font-semibold text-blue-300">{complexity.time}</span>
              </span>
              <span>
                Space: <span className="font-mono font-semibold text-blue-300">{complexity.space}</span>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default StepInfo