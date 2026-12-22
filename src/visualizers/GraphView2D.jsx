import React from 'react';

export default function GraphView2D({ step }) {
  if (!step || !step.nodes) return null;

  const { nodes, edges, visited = [], current = null } = step;
  const pos = (id) => nodes.find((n) => n.id === id);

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
    </div>
  );
}