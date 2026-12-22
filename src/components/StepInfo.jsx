import React from 'react'

const StepInfo = ({ message, current, total }) => {
  const hasSteps = total > 0;

  return (
    <div className="w-full">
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
    </div>
  )
}

export default StepInfo