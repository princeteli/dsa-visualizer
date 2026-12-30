import React from 'react';

export default function GraphView2D({ step }) {
  if (!step || !step.nodes) return null;

  const { nodes, edges, visited = [], current = null, queue, stack } = step;
  const pos = (id) => nodes.find((n) => n.id === id);
  const isQueue = Array.isArray(queue);
  const isStack = Array.isArray(stack);

  const getNodeTheme = (id) => {
    if (id === current) {
      return {
        fill: "#EA580C",
        stroke: "#C2410C",
        text: "#FFFFFF",
      };
    }
    if (visited.includes(id)) {
      return {
        fill: "#16A34A",
        stroke: "#15803D",
        text: "#FFFFFF",
      };
    }
    return {
      fill: "#5C728A",
      stroke: "#475A6E",
      text: "#FFFFFF",
    };
  };

  return (
    <div className="w-full flex flex-col items-center p-2">
      {/* Legend */}
      <div className="flex items-center gap-4 mb-3 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#5C728A]" aria-hidden="true" />
          <span className="text-[#575752]">Unvisited</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#EA580C]" aria-hidden="true" />
          <span className="text-[#1C1C1A] font-medium">Current</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#16A34A]" aria-hidden="true" />
          <span className="text-[#1C1C1A] font-medium">Visited</span>
        </div>
      </div>

      <svg viewBox="0 0 500 360" className="w-full max-w-lg h-72">
        {/* Edges */}
        {edges.map(([a, b], idx) => {
          const p = pos(a);
          const q = pos(b);
          if (!p || !q) return null;
          const isEdgeActive =
            (a === current && visited.includes(b)) ||
            (b === current && visited.includes(a));

          return (
            <line
              key={idx}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke={isEdgeActive ? "#EA580C" : "#CCCCCC"}
              strokeWidth={isEdgeActive ? "3" : "2"}
              className="transition-colors duration-200"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((n) => {
          const theme = getNodeTheme(n.id);
          return (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.id === current ? "24" : "22"}
                fill={theme.fill}
                stroke={theme.stroke}
                strokeWidth="2"
                className="transition-all duration-200"
              />
              <text
                x={n.x}
                y={n.y + 5}
                textAnchor="middle"
                fill={theme.text}
                fontSize="14"
                fontWeight="600"
                fontFamily="'IBM Plex Mono', monospace"
              >
                {n.id}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Live Queue / Stack & Visited Order */}
      <div className="w-full max-w-lg mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {(isQueue || isStack) && (
          <div className="p-2.5 bg-[#F7F7F5] border border-[#DDDDD8] rounded-[5px]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-[#1C1C1A]">
                {isQueue ? "Queue (FIFO)" : "Stack (LIFO)"}
              </span>
              <span className="text-[11px] text-[#575752]">
                {isQueue ? "Front → Back" : "Bottom → Top"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 min-h-[28px]">
              {(isQueue ? queue : stack).length === 0 ? (
                <span className="text-xs text-[#8A8A83]">Empty</span>
              ) : (
                (isQueue ? queue : stack).map((id, idx, arr) => {
                  const isNextOut = isQueue ? idx === 0 : idx === arr.length - 1;
                  return (
                    <span
                      key={`${id}-${idx}`}
                      className={`px-2 py-0.5 text-xs font-mono font-semibold rounded-[4px] border ${
                        isNextOut
                          ? "bg-[#2457D6] text-white border-[#2457D6]"
                          : "bg-[#FFFFFF] text-[#1C1C1A] border-[#DDDDD8]"
                      }`}
                      title={isNextOut ? (isQueue ? "Next to dequeue" : "Top of stack (next to pop)") : undefined}
                    >
                      {id}
                    </span>
                  );
                })
              )}
            </div>
          </div>
        )}

        <div className="p-2.5 bg-[#F7F7F5] border border-[#DDDDD8] rounded-[5px]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-[#1C1C1A]">Visited order</span>
            <span className="text-[11px] text-[#575752]">{visited.length} nodes</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 min-h-[28px]">
            {visited.length === 0 ? (
              <span className="text-xs text-[#8A8A83]">None yet</span>
            ) : (
              visited.map((id, idx) => (
                <span key={`${id}-${idx}`} className="inline-flex items-center gap-1">
                  <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded-[4px] bg-[#16A34A]/15 text-[#15803D] border border-[#16A34A]/30">
                    {id}
                  </span>
                  {idx < visited.length - 1 && (
                    <span className="text-xs text-[#8A8A83]">→</span>
                  )}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}