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
    <div className="w-full p-4 bg-[#FFFFFF] border border-[#DDDDD8] rounded-[6px] space-y-4">
      <div className="space-y-4">
        {/* Algorithm Selector */}
        <div>
          <label
            htmlFor="algo-select"
            className="block text-xs font-semibold text-[#1C1C1A] mb-1.5"
          >
            Algorithm
          </label>
          <div className="relative">
            <select
              id="algo-select"
              value={selectedAlgo}
              onChange={(e) => onAlgoChange(e.target.value)}
              className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] text-sm font-medium border border-[#DDDDD8] rounded-[4px] shadow-sm focus:outline-none focus:border-[#2457D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] appearance-none cursor-pointer"
            >
              <optgroup label="Sorting Algorithms" className="bg-[#FFFFFF] text-[#1C1C1A]">
                <option value="bubbleSort">Bubble Sort</option>
                <option value="selectionSort">Selection Sort</option>
                <option value="insertionSort">Insertion Sort</option>
                <option value="mergeSort">Merge Sort</option>
                <option value="quickSort">Quick Sort</option>
              </optgroup>
              <optgroup label="Searching Algorithms" className="bg-[#FFFFFF] text-[#1C1C1A]">
                <option value="linearSearch">Linear Search</option>
                <option value="binarySearch">Binary Search</option>
              </optgroup>
              <optgroup label="Graph Algorithms" className="bg-[#FFFFFF] text-[#1C1C1A]">
                <option value="bfs">Breadth-First Search (BFS)</option>
                <option value="dfs">Depth-First Search (DFS)</option>
                <option value="dijkstra">Dijkstra&apos;s Shortest Path</option>
              </optgroup>
              <optgroup label="Tree Data Structures" className="bg-[#FFFFFF] text-[#1C1C1A]">
                <option value="bstInsert">BST Insert</option>
                <option value="bstSearch">BST Search</option>
                <option value="bstDelete">BST Delete</option>
                <option value="bstInorder">BST Inorder Traversal</option>
                <option value="bstPreorder">BST Preorder Traversal</option>
                <option value="bstPostorder">BST Postorder Traversal</option>
              </optgroup>
            </select>
            <div className="absolute right-2.5 top-2.5 pointer-events-none text-[#575752]">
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
                  className="text-xs font-semibold text-[#1C1C1A]"
                >
                  Array elements
                </label>
                <span className="text-xs text-[#575752]">Comma-separated</span>
              </div>
              <input
                id="array-input"
                value={inputText}
                onChange={(e) => onInputChange(e.target.value)}
                placeholder="e.g. 5, 2, 9, 1, 7, 6"
                className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] font-mono text-sm border border-[#DDDDD8] rounded-[4px] focus:outline-none focus:border-[#2457D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] placeholder-[#8A8A83]"
              />
              {/* Presets */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handlePresetClick(p)}
                    className="text-xs px-2 py-1 rounded-[4px] bg-[#F7F7F5] hover:bg-[#EAEAE6] text-[#1C1C1A] border border-[#DDDDD8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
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
                    className="text-xs font-semibold text-[#1C1C1A]"
                  >
                    Graph edges
                  </label>
                  <span className="text-xs text-[#575752]">e.g. 0-1, 0-2</span>
                </div>
                <input
                  id="graph-edges-input"
                  value={graphEdgesText}
                  onChange={(e) => onGraphEdgesChange(e.target.value)}
                  placeholder="0-1, 0-2, 1-3, 1-4, 2-5"
                  className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] font-mono text-sm border border-[#DDDDD8] rounded-[4px] focus:outline-none focus:border-[#2457D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] placeholder-[#8A8A83]"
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
                      className="text-xs px-2 py-1 rounded-[4px] bg-[#F7F7F5] hover:bg-[#EAEAE6] text-[#1C1C1A] border border-[#DDDDD8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
                    >
                      {gp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="graph-start-input"
                  className="block text-xs font-semibold text-[#1C1C1A] mb-1.5"
                >
                  Start node
                </label>
                <input
                  id="graph-start-input"
                  value={startNodeText}
                  onChange={(e) => onStartNodeChange(e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 bg-[#FFFFFF] text-[#1C1C1A] font-mono text-sm border border-[#DDDDD8] rounded-[4px] focus:outline-none focus:border-[#2457D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Target search element if required */}
      {needsTarget && (
        <div className="p-3 bg-[#F7F7F5] rounded-[4px] border border-[#DDDDD8] space-y-1.5">
          <label
            htmlFor="target-input"
            className="block text-xs font-semibold text-[#1C1C1A]"
          >
            Target value
          </label>
          <input
            id="target-input"
            value={targetText}
            onChange={(e) => onTargetChange(e.target.value)}
            placeholder="e.g. 9"
            className="w-full px-3 py-1.5 bg-[#FFFFFF] text-[#1C1C1A] font-mono text-sm border border-[#DDDDD8] rounded-[4px] focus:outline-none focus:border-[#2457D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
          />
          <p className="text-xs text-[#575752]">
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
        className="w-full py-2.5 px-4 bg-[#2457D6] hover:bg-[#1D48B8] text-white font-semibold text-sm rounded-[5px] transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6]"
      >
        <span>Generate &amp; Run Visualization</span>
      </button>
    </div>
  )
}

export default InputPanel