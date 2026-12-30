import React from 'react'
import { algorithmList } from "../algorithms";

const PRESETS = [
  { label: "Default", val: "5, 2, 9, 1, 7, 6" },
  { label: "Reversed", val: "9, 8, 7, 5, 4, 2, 1" },
  { label: "Random", val: () => Array.from({ length: 8 }, () => Math.floor(Math.random() * 25) + 1).join(", ") },
  { label: "Nearly Sorted", val: "1, 2, 4, 3, 5, 7, 6, 8" },
];

const GRAPH_PRESETS = [
  { label: "Sample", edges: "0-1, 0-2, 1-3, 1-4, 2-5", start: "0" },
  { label: "Cycle", edges: "0-1, 1-2, 2-3, 3-0, 1-4", start: "0" },
  { label: "Weighted", edges: "0-1:4, 0-2:1, 2-1:2, 1-3:1, 2-3:5, 3-4:3", start: "0" },
];

const InputPanel = ({
  selectedAlgo,
  onAlgoChange,
  inputText,
  onInputChange,
  targetText,
  onTargetChange,
  needsTarget,
  isGraph,
  graphEdgesText,
  onGraphEdgesChange,
  startNodeText,
  onStartNodeChange,
  onVisualize
}) => {
  const handlePresetClick = (preset) => {
    const newVal = typeof preset.val === "function" ? preset.val() : preset.val;
    onInputChange(newVal);
  };

  return (
    <div className="relative w-full p-4 bg-[#090F22]/70 backdrop-blur-md border border-blue-400/50 hover:border-blue-400/75 rounded-xl shadow-[0_0_26px_rgba(37,99,235,0.28)] space-y-4 overflow-hidden transition-colors">
      <img
        src="/images/algorithm-gojo-bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top opacity-65 pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080E1E]/60 via-[#080E1E]/70 to-[#080E1E]/85 pointer-events-none" />
      <div className="relative z-10 space-y-4">
        {/* Algorithm Selector */}
        <div>
          <label
            htmlFor="algo-select"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 mb-1.5"
          >
            <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Algorithm
          </label>
          <div className="relative">
            <select
              id="algo-select"
              value={selectedAlgo}
              onChange={(e) => onAlgoChange(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950/80 text-slate-100 text-sm font-medium border border-blue-500/40 rounded-[6px] focus:outline-none focus:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 appearance-none cursor-pointer"
            >
              <optgroup label="Sorting Algorithms" className="bg-slate-950 text-slate-100">
                <option value="bubbleSort">Bubble Sort</option>
                <option value="selectionSort">Selection Sort</option>
                <option value="insertionSort">Insertion Sort</option>
                <option value="mergeSort">Merge Sort</option>
                <option value="quickSort">Quick Sort</option>
              </optgroup>
              <optgroup label="Searching Algorithms" className="bg-slate-950 text-slate-100">
                <option value="linearSearch">Linear Search</option>
                <option value="binarySearch">Binary Search</option>
              </optgroup>
              <optgroup label="Graph Algorithms" className="bg-slate-950 text-slate-100">
                <option value="bfs">Breadth-First Search (BFS)</option>
                <option value="dfs">Depth-First Search (DFS)</option>
                <option value="dijkstra">Dijkstra&apos;s Shortest Path</option>
              </optgroup>
              <optgroup label="Tree Data Structures" className="bg-slate-950 text-slate-100">
                <option value="bstInsert">BST Insert</option>
                <option value="bstSearch">BST Search</option>
                <option value="bstDelete">BST Delete</option>
                <option value="bstInorder">BST Inorder Traversal</option>
                <option value="bstPreorder">BST Preorder Traversal</option>
                <option value="bstPostorder">BST Postorder Traversal</option>
              </optgroup>
            </select>
            <div className="absolute right-2.5 top-2.5 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Input Text or Graph Notice */}
        <div>
          {!isGraph ? (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="array-input"
                  className="text-xs font-semibold text-slate-200"
                >
                  Array elements
                </label>
                <span className="text-xs text-slate-400">Comma-separated</span>
              </div>
              <input
                id="array-input"
                value={inputText}
                onChange={(e) => onInputChange(e.target.value)}
                placeholder="e.g. 5, 2, 9, 1, 7, 6"
                className="w-full px-3 py-2 bg-slate-950/80 text-slate-100 font-mono text-sm border border-blue-500/40 rounded-[6px] focus:outline-none focus:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 placeholder-slate-500"
              />
              {/* Presets */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handlePresetClick(p)}
                    className="text-xs px-2.5 py-1 rounded-[5px] bg-slate-900/80 hover:bg-blue-600/25 text-slate-200 border border-blue-500/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="graph-edges-input"
                    className="text-xs font-semibold text-slate-200"
                  >
                    Graph edges
                  </label>
                  <span className="text-xs text-slate-400">e.g. 0-1, 0-2</span>
                </div>
                <input
                  id="graph-edges-input"
                  value={graphEdgesText}
                  onChange={(e) => onGraphEdgesChange(e.target.value)}
                  placeholder="0-1, 0-2, 1-3, 1-4, 2-5"
                  className="w-full px-3 py-2 bg-slate-950/80 text-slate-100 font-mono text-sm border border-blue-500/40 rounded-[6px] focus:outline-none focus:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 placeholder-slate-500"
                />
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {GRAPH_PRESETS.map((gp) => (
                    <button
                      key={gp.label}
                      type="button"
                      onClick={() => {
                        onGraphEdgesChange(gp.edges);
                        onStartNodeChange(gp.start);
                      }}
                      className="text-xs px-2.5 py-1 rounded-[5px] bg-slate-900/80 hover:bg-blue-600/25 text-slate-200 border border-blue-500/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                      {gp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="graph-start-input"
                  className="block text-xs font-semibold text-slate-200 mb-1.5"
                >
                  Start node
                </label>
                <input
                  id="graph-start-input"
                  value={startNodeText}
                  onChange={(e) => onStartNodeChange(e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 bg-slate-950/80 text-slate-100 font-mono text-sm border border-blue-500/40 rounded-[6px] focus:outline-none focus:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Target search element if required */}
      {needsTarget && (
        <div className="p-3 bg-slate-950/60 rounded-[6px] border border-blue-500/30 space-y-1.5">
          <label
            htmlFor="target-input"
            className="block text-xs font-semibold text-slate-200"
          >
            Target value
          </label>
          <input
            id="target-input"
            value={targetText}
            onChange={(e) => onTargetChange(e.target.value)}
            placeholder="e.g. 9"
            className="w-full px-3 py-1.5 bg-slate-950 text-slate-100 font-mono text-sm border border-blue-500/40 rounded-[6px] focus:outline-none focus:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          />
          <p className="text-xs text-slate-400">
            {selectedAlgo === "binarySearch"
              ? "Requires a sorted array — unsorted input will be sorted visibly first."
              : "Specify the number to search for."}
          </p>
        </div>
      )}

      {/* Action Button */}
      <button
        type="button"
        onClick={onVisualize}
        className="relative z-10 w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-sm rounded-[6px] shadow-[0_0_22px_rgba(59,130,246,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        <span>▶ Generate &amp; Run Visualization</span>
      </button>
    </div>
  )
}

export default InputPanel