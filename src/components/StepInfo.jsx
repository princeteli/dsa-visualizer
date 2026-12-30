import React from 'react'

const StepInfo = ({ message, current, total, stats = null, secondaryLabel = "Swaps / Shifts", complexity = null }) => {
  const hasSteps = total > 0;

  return (
    <div className="w-full space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[5px]">
        {/* Step Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`inline-block rounded-full h-2 w-2 ${hasSteps ? 'bg-[#2457D6]' : 'bg-[#B8B8B0]'}`}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-[#1C1C1A]">
            {hasSteps ? `Step ${current} of ${total}` : 'Ready'}
          </span>
        </div>

        {/* Dynamic Explanation Text */}
        <p className="text-sm font-medium text-[#1C1C1A] sm:text-right flex-1 truncate" title={message}>
          {message || (hasSteps ? "Algorithm step execution" : "Click 'Generate & Run Visualization' to begin.")}
        </p>
      </div>

      {/* Live Operation Counters & Complexity */}
      {(stats || complexity) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[5px] text-xs">
          <div className="flex items-center gap-4">
            {stats && (
              <>
                <span className="text-[#575752]">
                  Comparisons: <span className="font-mono font-semibold text-[#1C1C1A]">{stats.comparisons ?? 0}</span>
                </span>
                <span className="text-[#575752]">
                  {secondaryLabel}: <span className="font-mono font-semibold text-[#1C1C1A]">{stats.swaps ?? 0}</span>
                </span>
              </>
            )}
          </div>
          {complexity && (
            <div className="flex items-center gap-3 text-[#575752]">
              <span>
                Time: <span className="font-mono font-semibold text-[#1C1C1A]">{complexity.time}</span>
              </span>
              <span>
                Space: <span className="font-mono font-semibold text-[#1C1C1A]">{complexity.space}</span>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default StepInfo