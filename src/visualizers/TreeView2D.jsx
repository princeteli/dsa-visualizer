import React from 'react';

function layout(node, depth, counter, list, parent) {
  if (!node) return;
  layout(node.left, depth + 1, counter, list, node);
  const me = { value: node.value, x: counter.n++, y: depth, parentValue: parent ? parent.value : null };
  list.push(me);
  layout(node.right, depth + 1, counter, list, node);
}

export default function TreeView2D({ step }) {
  if (!step || !step.tree) {
    return (
      <div className="flex items-center justify-center h-64 text-[#575752] text-sm">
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
              stroke="#CCCCCC"
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}

        {/* Tree Nodes */}
        {list.map((n) => {
          const isHighlight = n.value === step.highlight;
          return (
            <g key={n.value}>
              <circle
                cx={px(n)}
                cy={py(n)}
                r={isHighlight ? "22" : "20"}
                fill={isHighlight ? "#EA580C" : "#5C728A"}
                stroke={isHighlight ? "#C2410C" : "#475A6E"}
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
    </div>
  );
}