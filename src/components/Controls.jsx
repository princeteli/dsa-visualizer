import React from 'react'

const Controls = ({
  onPrev,
  onNext,
  onReset,
  canPrev,
  canNext,
  isPlaying = false,
  onTogglePlay,
  speed = 1,
  onSpeedChange,
  currentStep = 0,
  totalSteps = 0,
  onSeek,
}) => {
  const hasSteps = totalSteps > 0;
  const progressPercent = hasSteps ? ((currentStep + 1) / totalSteps) * 100 : 0;

  return (
    <div className="w-full space-y-2.5">
      {/* Interactive Timeline Scrubber */}
      {hasSteps && (
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs text-[#575752]">
            <span>Progress</span>
            <span className="font-medium text-[#1C1C1A]">{Math.round(progressPercent)}%</span>
          </div>
          <div
            className="relative h-2 bg-[#E6E6E1] rounded-[4px] overflow-hidden cursor-pointer border border-[#DDDDD8] hover:border-[#B8B8B0] transition-colors"
            onClick={(e) => {
              if (!onSeek || !hasSteps) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const ratio = Math.max(0, Math.min(1, clickX / rect.width));
              const targetIdx = Math.round(ratio * (totalSteps - 1));
              onSeek(targetIdx);
            }}
          >
            <div
              className="h-full bg-[#2457D6] transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Playback Buttons */}
        <div className="flex items-center gap-1.5">
          {/* Reset Button */}
          <button
            type="button"
            onClick={onReset}
            disabled={!hasSteps}
            title="Reset to beginning"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1C1A] bg-[#FFFFFF] hover:bg-[#EAEAE6] border border-[#DDDDD8] rounded-[4px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* Previous Step Button */}
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            title="Previous step"
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1C1C1A] bg-[#FFFFFF] hover:bg-[#EAEAE6] border border-[#DDDDD8] rounded-[4px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Prev</span>
          </button>

          {/* Play / Pause Toggle Button */}
          {onTogglePlay && (
            <button
              type="button"
              onClick={onTogglePlay}
              disabled={!hasSteps}
              title={isPlaying ? "Pause" : "Auto Play"}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
                isPlaying
                  ? "bg-[#1C1C1A] hover:bg-[#333330] text-white"
                  : "bg-[#2457D6] hover:bg-[#1D48B8] text-white"
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              {isPlaying ? (
                <>
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Play</span>
                </>
              )}
            </button>
          )}

          {/* Next Step Button */}
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            title="Next step"
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1C1C1A] bg-[#FFFFFF] hover:bg-[#EAEAE6] border border-[#DDDDD8] rounded-[4px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
          >
            <span>Next</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Speed Selector Controls */}
        {onSpeedChange && (
          <div className="flex items-center gap-1 bg-[#FFFFFF] p-0.5 rounded-[4px] border border-[#DDDDD8]">
            <span className="text-xs text-[#575752] px-2">Speed:</span>
            {[0.5, 1, 2, 4].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onSpeedChange(spd)}
                className={`px-2 py-1 text-xs font-medium rounded-[3px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
                  speed === spd
                    ? "bg-[#2457D6] text-white"
                    : "text-[#575752] hover:text-[#1C1C1A] hover:bg-[#F7F7F5]"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="hidden sm:flex items-center justify-end gap-3 text-[11px] text-[#6B6B65]">
        <span><kbd className="px-1 py-0.5 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[3px] font-mono text-[10px]">Space</kbd> Play/Pause</span>
        <span><kbd className="px-1 py-0.5 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[3px] font-mono text-[10px]">←</kbd> <kbd className="px-1 py-0.5 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[3px] font-mono text-[10px]">→</kbd> Step</span>
        <span><kbd className="px-1 py-0.5 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[3px] font-mono text-[10px]">R</kbd> Reset</span>
      </div>
    </div>
  )
}

export default Controls