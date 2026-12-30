import React, { useState, useEffect, useCallback } from 'react'
import Controls from './components/Controls'
import useStepper from './hooks/useStepper'
import InputPanel from './components/InputPanel'
import StepInfo from './components/StepInfo'
import ViewToggle from './components/ViewToggle'
import CodePanel from './components/CodePanel'
import ArrayView2D from './visualizers/ArrayView2D'
import { algorithms } from "./algorithms";
import { sampleGraph } from "./algorithms/graph/sampleGraph";
import { parseArray, parseGraph } from "./utils/parseInput";
import { visualizers } from "./visualizers";

const COMPARE_PRESETS = [
  { label: "Default", val: "5, 2, 9, 1, 7, 6" },
  { label: "Reversed", val: "9, 8, 7, 5, 4, 2, 1" },
  { label: "Random", val: () => Array.from({ length: 8 }, () => Math.floor(Math.random() * 25) + 1).join(", ") },
  { label: "Nearly Sorted", val: "1, 2, 4, 3, 5, 7, 6, 8" },
];

const ARRAY_ALGOS = Object.entries(algorithms).filter(([, a]) => a.type === "array");

const App = () => {
  const stepper = useStepper();
  const compareStepper = useStepper();

  const [mode, setMode] = useState("single"); // "single" | "compare"
  const [selectedAlgo, setSelectedAlgo] = useState("bubbleSort");
  const [compareAlgoA, setCompareAlgoA] = useState("bubbleSort");
  const [compareAlgoB, setCompareAlgoB] = useState("insertionSort");
  const [inputText, setInputText] = useState("5, 2, 9, 1, 7, 6");
  const [targetText, setTargetText] = useState("9");
  const [graphEdgesText, setGraphEdgesText] = useState("0-1, 0-2, 1-3, 1-4, 2-5");
  const [startNodeText, setStartNodeText] = useState("0");
  const [viewMode, setViewMode] = useState("2D");
  const [error, setError] = useState("");
  const [predictMode, setPredictMode] = useState(false);
  const [predictFeedback, setPredictFeedback] = useState(null); // { ok: boolean, text: string } | null
  const [predictScore, setPredictScore] = useState({ correct: 0, total: 0 });

  const algo = algorithms[selectedAlgo] || algorithms.bubbleSort;
  const algoA = algorithms[compareAlgoA] || algorithms.bubbleSort;
  const algoB = algorithms[compareAlgoB] || algorithms.insertionSort;
  const availableViews = visualizers[algo?.type] || {};
  const Visualizer = availableViews[viewMode] || availableViews["2D"];

  const secondaryLabel =
    algo.type === "graph" ? "Visits" : algo.type === "tree" ? "Inserts" : "Swaps / Shifts";

  const runArrayAlgo = (targetAlgo, baseArr, target) => {
    return targetAlgo.needsTarget ? targetAlgo.run(baseArr, target) : targetAlgo.run(baseArr);
  };

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setError("");
    stepper.load([]);
    compareStepper.load([]);
  };

  const handleVisualize = () => {
    setPredictFeedback(null);
    setPredictScore({ correct: 0, total: 0 });
    if (mode === "compare") {
      const parsed = parseArray(inputText);
      if (!parsed.ok) {
        setError(parsed.error);
        return;
      }

      let target = null;
      if (algoA.needsTarget || algoB.needsTarget) {
        target = Number(targetText);
        if (targetText.trim() === "" || Number.isNaN(target)) {
          setError("Please enter a valid number in the Target field.");
          return;
        }
      }

      setError("");
      stepper.load(runArrayAlgo(algoA, parsed.value, target));
      compareStepper.load(runArrayAlgo(algoB, parsed.value, target));
      return;
    }

    // graph algorithms with custom edges & start node
    if (algo.input === "none") {
      const parsedGraph = parseGraph(graphEdgesText, startNodeText, sampleGraph);
      if (!parsedGraph.ok) {
        setError(parsedGraph.error);
        return;
      }
      setError("");
      stepper.load(algo.run(parsedGraph.graph, parsedGraph.start));
      return;
    }

    const parsed = parseArray(inputText);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }

    const arr = parsed.value;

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

  const compareTotal = Math.max(stepper.total, compareStepper.total);
  const compareCurrent = Math.max(stepper.i, compareStepper.i);
  const comparePlaying = stepper.isPlaying || compareStepper.isPlaying;

  const handleCompareTogglePlay = useCallback(() => {
    if (compareTotal === 0) return;
    if (comparePlaying) {
      if (stepper.isPlaying) stepper.togglePlay();
      if (compareStepper.isPlaying) compareStepper.togglePlay();
      return;
    }
    const aDone = stepper.i >= stepper.total - 1;
    const bDone = compareStepper.i >= compareStepper.total - 1;
    if (aDone && bDone) {
      stepper.togglePlay();
      compareStepper.togglePlay();
    } else {
      if (!aDone) stepper.togglePlay();
      if (!bDone) compareStepper.togglePlay();
    }
  }, [compareTotal, comparePlaying, stepper, compareStepper]);

  // Clear prediction feedback whenever step changes
  useEffect(() => {
    setPredictFeedback(null);
  }, [stepper.i, selectedAlgo, mode]);

  // Global Keyboard Shortcuts: Space (Play/Pause), ArrowLeft/Right (Prev/Next), R (Reset)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        if (mode === "compare") {
          handleCompareTogglePlay();
        } else {
          stepper.togglePlay();
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (mode === "compare") {
          stepper.next();
          compareStepper.next();
        } else {
          stepper.next();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (mode === "compare") {
          stepper.prev();
          compareStepper.prev();
        } else {
          stepper.prev();
        }
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        if (mode === "compare") {
          stepper.reset();
          compareStepper.reset();
        } else {
          stepper.reset();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, stepper, compareStepper, handleCompareTogglePlay]);

  // Compute current prediction prompt & expected target(s) for Predict Mode
  const getPredictionTarget = () => {
    if (!predictMode || mode !== "single" || !stepper.step || !stepper.nextStep) return null;
    const cur = stepper.step;
    const nxt = stepper.nextStep;

    if (algo.type === "array") {
      if (nxt.found !== null && nxt.found !== undefined) {
        return { prompt: "Click the bar that will be FOUND next.", expected: [nxt.found], kind: "index" };
      }
      if (nxt.comparing && nxt.comparing.length > 0) {
        return { prompt: "Click an element that will be compared or moved next.", expected: nxt.comparing, kind: "index" };
      }
      return null;
    }

    if (algo.type === "graph") {
      if (nxt.current !== null && nxt.current !== undefined && nxt.current !== cur.current) {
        return { prompt: "Click the node that will become CURRENT next.", expected: [nxt.current], kind: "node" };
      }
      if (nxt.visited && nxt.visited.length > (cur.visited?.length || 0)) {
        return { prompt: "Click the node that will be VISITED next.", expected: [nxt.visited[nxt.visited.length - 1]], kind: "node" };
      }
      if (nxt.queue && nxt.queue.length > (cur.queue?.length || 0)) {
        return { prompt: "Click the neighbor that will be added to the QUEUE next.", expected: [nxt.queue[nxt.queue.length - 1]], kind: "node" };
      }
      if (nxt.stack && nxt.stack.length > (cur.stack?.length || 0)) {
        return { prompt: "Click the neighbor that will be pushed to the STACK next.", expected: [nxt.stack[nxt.stack.length - 1]], kind: "node" };
      }
      return null;
    }

    if (algo.type === "tree") {
      const targetVal = nxt.found ?? nxt.highlight;
      if (targetVal !== null && targetVal !== undefined) {
        return { prompt: "Click the tree node that will be visited / highlighted next.", expected: [targetVal], kind: "node" };
      }
      return null;
    }

    return null;
  };

  const prediction = getPredictionTarget();

  const handlePredictPick = (value) => {
    if (!prediction) return;
    const isCorrect = prediction.expected.includes(value);
    setPredictScore((s) => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      total: s.total + 1,
    }));
    if (isCorrect) {
      setPredictFeedback({ ok: true, text: "Correct! Advancing to next step..." });
      setTimeout(() => {
        stepper.next();
      }, 450);
    } else {
      setPredictFeedback({ ok: false, text: "Not quite — try clicking another element or click Reveal & Next." });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#1C1C1A] flex flex-col selection:bg-[#2457D6] selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-[#DDDDD8] bg-[#FFFFFF] sticky top-0 z-20">
        <div className="max-w-[1366px] mx-auto px-4 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#2457D6]" aria-hidden="true" />
            <h1 className="text-sm sm:text-base font-semibold tracking-tight text-[#1C1C1A]">
              DSA Visualizer
            </h1>
            <span className="hidden md:inline text-xs text-[#6B6B65]">
              · 2D & 3D algorithm study tool
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Single vs Compare Mode Switcher */}
            <div className="inline-flex p-0.5 bg-[#F7F7F5] rounded-[5px] border border-[#DDDDD8]">
              <button
                type="button"
                onClick={() => handleModeChange("single")}
                className={`px-2.5 py-1 text-xs font-medium rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
                  mode === "single" ? "bg-[#2457D6] text-white" : "text-[#575752] hover:text-[#1C1C1A]"
                }`}
              >
                Single
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("compare")}
                className={`px-2.5 py-1 text-xs font-medium rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
                  mode === "compare" ? "bg-[#2457D6] text-white" : "text-[#575752] hover:text-[#1C1C1A]"
                }`}
              >
                Compare
              </button>
            </div>

            {mode === "single" && (
              <>
                <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-[4px] text-xs font-medium bg-[#F7F7F5] border border-[#DDDDD8] text-[#1C1C1A]">
                  {algo.name}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-[4px] text-xs font-medium bg-[#2457D6]/10 text-[#2457D6] border border-[#2457D6]/20 capitalize">
                  {algo.type}
                </span>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-[1366px] w-full mx-auto px-4 py-4 flex flex-col lg:flex-row gap-4 lg:items-stretch">
        {/* Left Sidebar: Controls & Input */}
        <aside className="w-full lg:w-[300px] shrink-0 flex flex-col gap-3">
          {mode === "single" ? (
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
              graphEdgesText={graphEdgesText}
              onGraphEdgesChange={setGraphEdgesText}
              startNodeText={startNodeText}
              onStartNodeChange={setStartNodeText}
              onVisualize={handleVisualize}
            />
          ) : (
            <div className="w-full p-4 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[6px] space-y-4">
              <div>
                <label htmlFor="compare-algo-a" className="block text-xs font-semibold text-[#1C1C1A] mb-1.5">
                  Algorithm A
                </label>
                <select
                  id="compare-algo-a"
                  value={compareAlgoA}
                  onChange={(e) => { setCompareAlgoA(e.target.value); setError(""); }}
                  className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] text-sm font-medium border border-[#DDDDD8] rounded-[4px] shadow-sm focus:outline-none focus:border-[#2457D6] cursor-pointer"
                >
                  {ARRAY_ALGOS.map(([k, a]) => (
                    <option key={k} value={k}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="compare-algo-b" className="block text-xs font-semibold text-[#1C1C1A] mb-1.5">
                  Algorithm B
                </label>
                <select
                  id="compare-algo-b"
                  value={compareAlgoB}
                  onChange={(e) => { setCompareAlgoB(e.target.value); setError(""); }}
                  className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] text-sm font-medium border border-[#DDDDD8] rounded-[4px] shadow-sm focus:outline-none focus:border-[#2457D6] cursor-pointer"
                >
                  {ARRAY_ALGOS.map(([k, a]) => (
                    <option key={k} value={k}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="compare-array-input" className="text-xs font-semibold text-[#1C1C1A]">
                    Shared array input
                  </label>
                  <span className="text-xs text-[#575752]">Comma-separated</span>
                </div>
                <input
                  id="compare-array-input"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="e.g. 9, 8, 7, 5, 4, 2, 1"
                  className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] font-mono text-sm border border-[#DDDDD8] rounded-[4px] focus:outline-none focus:border-[#2457D6]"
                />
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {COMPARE_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setInputText(typeof p.val === "function" ? p.val() : p.val)}
                      className="text-xs px-2 py-1 rounded-[4px] bg-[#F7F7F5] hover:bg-[#EAEAE6] text-[#1C1C1A] border border-[#DDDDD8] transition-colors cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {(algoA.needsTarget || algoB.needsTarget) && (
                <div className="p-3 bg-[#F7F7F5] rounded-[4px] border border-[#DDDDD8] space-y-1.5">
                  <label htmlFor="compare-target-input" className="block text-xs font-semibold text-[#1C1C1A]">
                    Target value
                  </label>
                  <input
                    id="compare-target-input"
                    value={targetText}
                    onChange={(e) => setTargetText(e.target.value)}
                    placeholder="e.g. 9"
                    className="w-full px-3 py-1.5 bg-[#FFFFFF] text-[#1C1C1A] font-mono text-sm border border-[#DDDDD8] rounded-[4px] focus:outline-none focus:border-[#2457D6]"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={handleVisualize}
                className="w-full py-2.5 px-4 bg-[#2457D6] hover:bg-[#1D48B8] text-white font-semibold text-sm rounded-[5px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
              >
                Compare Side-by-Side
              </button>
            </div>
          )}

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

        {/* Right Hero Stage */}
        {mode === "single" ? (
          <section className="flex-1 min-w-0 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[6px] flex flex-col justify-between overflow-hidden">
            {/* Stage Toolbar */}
            <div className="px-4 py-2.5 border-b border-[#DDDDD8] flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF]">
              <div className="text-sm font-semibold text-[#1C1C1A]">
                {algo.name}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPredictMode((v) => !v);
                    setPredictFeedback(null);
                    if (stepper.isPlaying) stepper.togglePlay();
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
                    predictMode
                      ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                      : "bg-[#F7F7F5] text-[#1C1C1A] border-[#DDDDD8] hover:bg-[#EAEAE6]"
                  }`}
                  title="Pause and predict the next step by clicking on the visualization"
                >
                  {predictMode ? "Predict Mode: On" : "Predict Mode"}
                </button>
                {algo?.type === "array" && (
                  <ViewToggle viewMode={viewMode} onChange={setViewMode} />
                )}
              </div>
            </div>

            {/* Predict Mode Prompt Bar */}
            {predictMode && stepper.step && (
              <div className="px-4 py-2 border-b border-[#DDDDD8] bg-[#F7F7F5] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#7C3AED]/10 text-[#7C3AED] font-semibold">
                    Quiz
                  </span>
                  <span className="font-medium text-[#1C1C1A]">
                    {prediction ? prediction.prompt : "End of algorithm reached — click Reset to try again."}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {predictFeedback && (
                    <span className={`font-semibold ${predictFeedback.ok ? "text-[#16A34A]" : "text-[#DC2626]"}`}>
                      {predictFeedback.text}
                    </span>
                  )}
                  {prediction && !predictFeedback?.ok && (
                    <button
                      type="button"
                      onClick={() => stepper.next()}
                      className="px-2 py-0.5 rounded-[4px] bg-[#FFFFFF] border border-[#DDDDD8] hover:bg-[#EAEAE6] text-[#1C1C1A] font-medium cursor-pointer"
                    >
                      Reveal &amp; Next
                    </button>
                  )}
                  <span className="font-mono text-[#575752]">
                    Score: <strong className="text-[#1C1C1A]">{predictScore.correct}/{predictScore.total}</strong>
                  </span>
                </div>
              </div>
            )}

            {/* Central Visualizer Canvas + Synced Code Trace */}
            <div className="flex-1 flex flex-col lg:flex-row min-h-[280px] lg:min-h-[380px] bg-[#FFFFFF]">
              <div className="flex-1 min-w-0 flex items-center justify-center p-4">
                {Visualizer && stepper.step ? (
                  <Visualizer
                    step={stepper.step}
                    onSelectIndex={prediction?.kind === "index" ? handlePredictPick : undefined}
                    onSelectNode={prediction?.kind === "node" ? handlePredictPick : undefined}
                  />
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
                stats={stepper.step?.stats || null}
                secondaryLabel={secondaryLabel}
                complexity={algo.complexity}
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
        ) : (
          <section className="flex-1 min-w-0 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[6px] flex flex-col justify-between overflow-hidden">
            {/* Compare Stage Toolbar */}
            <div className="px-4 py-2.5 border-b border-[#DDDDD8] flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF]">
              <div className="text-sm font-semibold text-[#1C1C1A]">
                {algoA.name} vs {algoB.name}
              </div>
              {compareTotal > 0 && (
                <div className="text-xs text-[#575752]">
                  {algoA.name}: <span className="font-mono font-semibold text-[#1C1C1A]">{stepper.total}</span> steps ·{" "}
                  {algoB.name}: <span className="font-mono font-semibold text-[#1C1C1A]">{compareStepper.total}</span> steps
                </div>
              )}
            </div>

            {/* Side-by-Side Visualizers */}
            {compareTotal > 0 ? (
              <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-[#DDDDD8] bg-[#FFFFFF]">
                <div className="flex flex-col justify-between p-4 gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#1C1C1A]">{algoA.name}</span>
                    <span className="text-xs font-mono text-[#575752]">{algoA.complexity?.time}</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <ArrayView2D step={stepper.step} />
                  </div>
                  <StepInfo
                    message={stepper.step?.message || ''}
                    current={stepper.total > 0 ? stepper.i + 1 : 0}
                    total={stepper.total}
                    stats={stepper.step?.stats || null}
                    complexity={algoA.complexity}
                  />
                </div>

                <div className="flex flex-col justify-between p-4 gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#1C1C1A]">{algoB.name}</span>
                    <span className="text-xs font-mono text-[#575752]">{algoB.complexity?.time}</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <ArrayView2D step={compareStepper.step} />
                  </div>
                  <StepInfo
                    message={compareStepper.step?.message || ''}
                    current={compareStepper.total > 0 ? compareStepper.i + 1 : 0}
                    total={compareStepper.total}
                    stats={compareStepper.step?.stats || null}
                    complexity={algoB.complexity}
                  />
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-[280px] flex items-center justify-center p-4">
                <div className="text-center py-10 px-4 max-w-sm mx-auto space-y-1.5">
                  <p className="text-sm font-semibold text-[#1C1C1A]">
                    Compare two algorithms side by side
                  </p>
                  <p className="text-xs text-[#575752] leading-relaxed">
                    Pick Algorithm A and Algorithm B, choose a shared array (try <span className="font-semibold text-[#1C1C1A]">Reversed</span>), and click{" "}
                    <span className="font-semibold text-[#2457D6]">Compare Side-by-Side</span>.
                  </p>
                </div>
              </div>
            )}

            {/* Shared Playback Controls */}
            <div className="border-t border-[#DDDDD8] bg-[#F7F7F5] px-4 py-3">
              <Controls
                onPrev={() => { stepper.prev(); compareStepper.prev(); }}
                onNext={() => { stepper.next(); compareStepper.next(); }}
                onReset={() => { stepper.reset(); compareStepper.reset(); }}
                canPrev={compareCurrent > 0}
                canNext={compareCurrent < compareTotal - 1}
                isPlaying={comparePlaying}
                onTogglePlay={handleCompareTogglePlay}
                speed={stepper.speed}
                onSpeedChange={(spd) => { stepper.setSpeed(spd); compareStepper.setSpeed(spd); }}
                currentStep={compareCurrent}
                totalSteps={compareTotal}
                onSeek={(idx) => { stepper.goTo(idx); compareStepper.goTo(idx); }}
              />
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App