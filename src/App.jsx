import React, { useState } from 'react'
import Controls from './components/Controls'
import useStepper from './hooks/useStepper'
import InputPanel from './components/InputPanel'
import StepInfo from './components/StepInfo'
import ViewToggle from './components/ViewToggle'
import CodePanel from './components/CodePanel'
import { algorithms } from "./algorithms";
import { parseArray } from "./utils/parseInput";
import { visualizers } from "./visualizers";

const App = () => {
  const stepper = useStepper();

  const [selectedAlgo, setSelectedAlgo] = useState("bubbleSort");
  const [inputText, setInputText] = useState("5, 2, 9, 1, 7, 6");
  const [targetText, setTargetText] = useState("9");
  const [viewMode, setViewMode] = useState("2D");
  const [error, setError] = useState("");

  const algo = algorithms[selectedAlgo] || algorithms.bubbleSort;
  const availableViews = visualizers[algo?.type] || {};
  const Visualizer = availableViews[viewMode] || availableViews["2D"];

  const handleVisualize = () => {
    // algorithms that don't need input like graphs
    if (algo.input === "none") {
      setError("");
      stepper.load(algo.run());
      return;
    }

    const parsed = parseArray(inputText);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }

    let arr = parsed.value;
    if (algo.sortFirst) {
      arr = [...arr].sort((a, b) => a - b);
    }

    if (algo.needsTarget) {
      const target = Number(targetText);
      if (targetText.trim() === "" || Number.isNaN(target)) {
        setError("Please enter a valid number in the Target field.");
        return;
      }
      setError("");
      stepper.load(algo.run(arr, target));
      return;
    }

    setError("");
    stepper.load(algo.run(arr));
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#1C1C1A] flex flex-col selection:bg-[#2457D6] selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-[#DDDDD8] bg-[#FFFFFF] sticky top-0 z-20">
        <div className="max-w-[1366px] mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#2457D6]" aria-hidden="true" />
            <h1 className="text-sm sm:text-base font-semibold tracking-tight text-[#1C1C1A]">
              DSA Visualizer
            </h1>
            <span className="hidden sm:inline text-xs text-[#6B6B65]">
              · 2D & 3D algorithm study tool
            </span>
          </div>

          {/* Active Algo Tag */}
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-[4px] text-xs font-medium bg-[#F7F7F5] border border-[#DDDDD8] text-[#1C1C1A]">
              {algo.name}
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-[4px] text-xs font-medium bg-[#2457D6]/10 text-[#2457D6] border border-[#2457D6]/20 capitalize">
              {algo.type}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-[1366px] w-full mx-auto px-4 py-4 flex flex-col lg:flex-row gap-4 lg:items-stretch">
        {/* Left Sidebar: Controls & Input */}
        <aside className="w-full lg:w-[300px] shrink-0 flex flex-col gap-3">
          <InputPanel
            selectedAlgo={selectedAlgo}
            onAlgoChange={(algoKey) => {
              setSelectedAlgo(algoKey);
              setError("");
            }}
            inputText={inputText}
            onInputChange={setInputText}
            targetText={targetText}
            onTargetChange={setTargetText}
            needsTarget={!!algo.needsTarget}
            isGraph={algo.input === "none"}
            onVisualize={handleVisualize}
          />

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              className="p-3 bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] rounded-[6px] text-xs font-medium flex items-start gap-2"
            >
              <svg className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}
        </aside>

        {/* Right Hero Stage: Visualization + Docked Step & Playback Controls */}
        <section className="flex-1 min-w-0 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[6px] flex flex-col justify-between overflow-hidden">
          {/* Stage Toolbar */}
          <div className="px-4 py-2.5 border-b border-[#DDDDD8] flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF]">
            <div className="text-sm font-semibold text-[#1C1C1A]">
              {algo.name}
            </div>
            {algo?.type === "array" && (
              <ViewToggle viewMode={viewMode} onChange={setViewMode} />
            )}
          </div>

          {/* Central Visualizer Canvas + Synced Code Trace */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-[280px] lg:min-h-[380px] bg-[#FFFFFF]">
            <div className="flex-1 min-w-0 flex items-center justify-center p-4">
              {Visualizer && stepper.step ? (
                <Visualizer step={stepper.step} />
              ) : (
                <div className="text-center py-10 px-4 max-w-sm mx-auto space-y-1.5">
                  <p className="text-sm font-semibold text-[#1C1C1A]">
                    No active visualization
                  </p>
                  <p className="text-xs text-[#575752] leading-relaxed">
                    Select an algorithm, adjust the input if needed, and click{" "}
                    <span className="font-semibold text-[#2457D6]">Generate &amp; Run Visualization</span>.
                  </p>
                </div>
              )}
            </div>

            <CodePanel
              code={algo.code || []}
              activeLine={stepper.step?.activeLine ?? null}
            />
          </div>

          {/* Docked Step Info & Playback Controls */}
          <div className="border-t border-[#DDDDD8] bg-[#F7F7F5] px-4 py-3 space-y-2.5">
            <StepInfo
              message={stepper.step?.message || ''}
              current={stepper.total > 0 ? stepper.i + 1 : 0}
              total={stepper.total}
            />

            <Controls
              onPrev={stepper.prev}
              onNext={stepper.next}
              onReset={stepper.reset}
              canPrev={stepper.i > 0}
              canNext={stepper.i < stepper.total - 1}
              isPlaying={stepper.isPlaying}
              onTogglePlay={stepper.togglePlay}
              speed={stepper.speed}
              onSpeedChange={stepper.setSpeed}
              currentStep={stepper.i}
              totalSteps={stepper.total}
              onSeek={stepper.goTo}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App