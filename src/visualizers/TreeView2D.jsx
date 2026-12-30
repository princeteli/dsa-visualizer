import React from 'react';

function layout(node, depth, counter, list, parent) {
  if (!node) return;
  layout(node.left, depth + 1, counter, list, node);
  const me = { value: node.value, x: counter.n++, y: depth, parentValue: parent ? parent.value : null };
  list.push(me);
  layout(node.right, depth + 1, counter, list, node);
}

export default function TreeView2D({ step, onSelectNode }) {
  if (!step || !step.tree) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-300 text-sm">
        Binary Search Tree is empty
      </div>
    );
  }

  const list = [];
  layout(step.tree, 0, { n: 0 }, list, null);

  const GAP_X = 64;
  const GAP_Y = 68;
  const px = (n) => n.x * GAP_X + 50;
  const py = (n) => n.y * GAP_Y + 50;

  const width = Math.max(...list.map(px)) + 50;
  const height = Math.max(...list.map(py)) + 50;

  return (
    <div className="overflow-x-auto w-full py-2 flex flex-col items-center">
      <svg width={Math.max(width, 300)} height={height} className="mx-auto">
        {/* Tree Edges */}
        {list.map((n) => {
          if (n.parentValue === null) return null;
          const p = list.find((m) => m.value === n.parentValue);
          if (!p) return null;
          return (
            <line
              key={`l-${n.value}`}
              x1={px(p)}
              y1={py(p)}
              x2={px(n)}
              y2={py(n)}
              stroke="#475569"
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}

        {/* Tree Nodes */}
        {list.map((n) => {
          const isFound = n.value === step.found;
          const isHighlight = n.value === step.highlight;
          const fill = isFound ? "#7C3AED" : isHighlight ? "#EA580C" : "#2563EB";
          const stroke = isFound ? "#A78BFA" : isHighlight ? "#FB923C" : "#60A5FA";
          return (
            <g
              key={n.value}
              onClick={onSelectNode ? () => onSelectNode(n.value) : undefined}
              className={onSelectNode ? "cursor-pointer" : undefined}
            >
              <circle
                cx={px(n)}
                cy={py(n)}
                r={isFound || isHighlight ? "22" : "20"}
                fill={fill}
                stroke={stroke}
                strokeWidth="2"
              />
              <text
                x={px(n)}
                y={py(n) + 5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="600"
                fontFamily="'IBM Plex Mono', monospace"
              >
                {n.value}
              </text>
            </g>
          );
        })}
      </svg>

      {Array.isArray(step.order) && (
        <div className="w-full max-w-lg mt-3 p-2.5 bg-slate-950/75 backdrop-blur-md border border-blue-500/30 rounded-[6px]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-white">Traversal order</span>
            <span className="text-[11px] text-slate-400">{step.order.length} visited</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 min-h-[26px]">
            {step.order.length === 0 ? (
              <span className="text-xs text-slate-400">None yet</span>
            ) : (
              step.order.map((val, idx) => (
                <span key={`${val}-${idx}`} className="inline-flex items-center gap-1">
                  <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded-[4px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    {val}
                  </span>
                  {idx < step.order.length - 1 && (
                    <span className="text-xs text-slate-400">→</span>
                  )}
                </span>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}