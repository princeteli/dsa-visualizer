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
          <div className="flex justify-between items-center text-xs text-slate-300">
            <span>Progress</span>
            <span className="font-medium text-blue-300">{Math.round(progressPercent)}%</span>
          </div>
          <div
            className="relative h-2 bg-slate-900/90 rounded-[4px] overflow-hidden cursor-pointer border border-blue-500/30 hover:border-blue-400/60 transition-colors"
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
              className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-150 shadow-[0_0_10px_rgba(59,130,246,0.6)]"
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
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-slate-900/85 hover:bg-blue-600/25 border border-blue-500/40 rounded-[6px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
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
            className="flex items-center gap-1 px-3.5 py-2 text-xs font-medium text-slate-200 bg-slate-900/85 hover:bg-blue-600/25 border border-blue-500/40 rounded-[6px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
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
              className={`flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-[6px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                isPlaying
                  ? "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-[0_0_16px_rgba(245,158,11,0.55)]"
                  : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white shadow-[0_0_18px_rgba(59,130,246,0.6)]"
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
            className="flex items-center gap-1 px-3.5 py-2 text-xs font-medium text-slate-200 bg-slate-900/85 hover:bg-blue-600/25 border border-blue-500/40 rounded-[6px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <span>Next</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Speed Selector Controls */}
        {onSpeedChange && (
          <div className="flex items-center gap-1 bg-slate-950/80 p-0.5 rounded-[6px] border border-blue-500/35">
            <span className="text-xs text-slate-400 px-2">Speed:</span>
            {[0.5, 1, 2, 4].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onSpeedChange(spd)}
                className={`px-2 py-1 text-xs font-medium rounded-[4px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                  speed === spd
                    ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.6)]"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/70"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="hidden sm:flex items-center justify-end gap-3 text-[11px] text-slate-400">
        <span><kbd className="px-1.5 py-0.5 bg-slate-900 border border-blue-500/30 rounded-[3px] font-mono text-[10px] text-slate-200">Space</kbd> Play/Pause</span>
        <span><kbd className="px-1.5 py-0.5 bg-slate-900 border border-blue-500/30 rounded-[3px] font-mono text-[10px] text-slate-200">←</kbd> <kbd className="px-1.5 py-0.5 bg-slate-900 border border-blue-500/30 rounded-[3px] font-mono text-[10px] text-slate-200">→</kbd> Step</span>
        <span><kbd className="px-1.5 py-0.5 bg-slate-900 border border-blue-500/30 rounded-[3px] font-mono text-[10px] text-slate-200">R</kbd> Reset</span>
      </div>
    </div>
  )
}

export default Controls