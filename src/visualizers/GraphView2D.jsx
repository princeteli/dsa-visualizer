import React from 'react';

export default function GraphView2D({ step, onSelectNode }) {
  if (!step || !step.nodes) return null;

  const { nodes, edges, visited = [], current = null, queue, stack, distances } = step;
  const pos = (id) => nodes.find((n) => n.id === id);
  const isQueue = Array.isArray(queue);
  const isStack = Array.isArray(stack);
  const hasDistances = distances && typeof distances === "object";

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
      fill: "#2563EB",
      stroke: "#60A5FA",
      text: "#FFFFFF",
    };
  };

  return (
    <div className="w-full flex flex-col items-center p-2">
      {/* Legend */}
      <div className="flex items-center gap-4 mb-3 text-xs px-3 py-1.5 rounded-lg bg-slate-950/65 border border-blue-500/25 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-blue-600 border border-blue-400" aria-hidden="true" />
          <span className="text-slate-300">Unvisited</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-orange-500" aria-hidden="true" />
          <span className="text-slate-100 font-medium">Current</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500" aria-hidden="true" />
          <span className="text-slate-100 font-medium">Visited</span>
        </div>
      </div>

      <svg viewBox="0 0 500 360" className="w-full max-w-lg h-72">
        {/* Edges */}
        {edges.map(([a, b, w], idx) => {
          const p = pos(a);
          const q = pos(b);
          if (!p || !q) return null;
          const isEdgeActive =
            (a === current && visited.includes(b)) ||
            (b === current && visited.includes(a));
          const midX = (p.x + q.x) / 2;
          const midY = (p.y + q.y) / 2;

          return (
            <g key={idx}>
              <line
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                stroke={isEdgeActive ? "#F97316" : "#475569"}
                strokeWidth={isEdgeActive ? "3" : "2"}
                className="transition-colors duration-200"
              />
              {w !== undefined && (
                <>
                  <rect
                    x={midX - 10}
                    y={midY - 9}
                    width="20"
                    height="18"
                    rx="3"
                    fill="#0F172A"
                    stroke="#3B82F6"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                  />
                  <text
                    x={midX}
                    y={midY + 4}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="'IBM Plex Mono', monospace"
                  >
                    {w}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((n) => {
          const theme = getNodeTheme(n.id);
          return (
            <g
              key={n.id}
              onClick={onSelectNode ? () => onSelectNode(n.id) : undefined}
              className={onSelectNode ? "cursor-pointer" : undefined}
            >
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
          <div className="p-2.5 bg-slate-950/75 backdrop-blur-md border border-blue-500/30 rounded-[6px]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-white">
                {isQueue ? "Queue (FIFO)" : "Stack (LIFO)"}
              </span>
              <span className="text-[11px] text-slate-400">
                {isQueue ? "Front → Back" : "Bottom → Top"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 min-h-[28px]">
              {(isQueue ? queue : stack).length === 0 ? (
                <span className="text-xs text-slate-400">Empty</span>
              ) : (
                (isQueue ? queue : stack).map((id, idx, arr) => {
                  const isNextOut = isQueue ? idx === 0 : idx === arr.length - 1;
                  return (
                    <span
                      key={`${id}-${idx}`}
                      className={`px-2 py-0.5 text-xs font-mono font-semibold rounded-[4px] border ${
                        isNextOut
                          ? "bg-blue-600 text-white border-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                          : "bg-slate-900 text-slate-200 border-blue-500/30"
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

        <div className="p-2.5 bg-slate-950/75 backdrop-blur-md border border-blue-500/30 rounded-[6px]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-white">Visited order</span>
            <span className="text-[11px] text-slate-400">{visited.length} nodes</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 min-h-[28px]">
            {visited.length === 0 ? (
              <span className="text-xs text-slate-400">None yet</span>
            ) : (
              visited.map((id, idx) => (
                <span key={`${id}-${idx}`} className="inline-flex items-center gap-1">
                  <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded-[4px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    {id}
                  </span>
                  {idx < visited.length - 1 && (
                    <span className="text-xs text-slate-400">→</span>
                  )}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {hasDistances && (
        <div className="w-full max-w-lg mt-2.5 p-2.5 bg-slate-950/75 backdrop-blur-md border border-blue-500/30 rounded-[6px]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-white">Shortest distances from start</span>
            <span className="text-[11px] text-slate-400">Node : Distance</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(distances).map(([id, d]) => (
              <span
                key={id}
                className={`px-2 py-0.5 text-xs font-mono rounded-[4px] border ${
                  Number(id) === current
                    ? "bg-orange-500/20 text-orange-300 border-orange-400/50 font-semibold"
                    : visited.includes(Number(id))
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 font-semibold"
                    : "bg-slate-900 text-slate-200 border-blue-500/30"
                }`}
              >
                {id}: {d === Infinity ? "∞" : d}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}