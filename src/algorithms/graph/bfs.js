import { sampleGraph } from "./sampleGraph";

function buildAdj(nodes, edges) {
  const adj = {};
  nodes.forEach((n) => (adj[n.id] = []));
  edges.forEach(([a, b]) => {
    adj[a].push(b);
    adj[b].push(a); // undirected graph
  });
  Object.keys(adj).forEach((k) => adj[k].sort((x, y) => x - y));
  return adj;
}

export const bfsCode = [
  "function bfs(adj, start) {",
  "  const queue = [start], seen = new Set([start]);",
  "  while (queue.length > 0) {",
  "    const node = queue.shift();",
  "    visit(node);",
  "    for (const nb of adj[node]) {",
  "      if (!seen.has(nb)) {",
  "        seen.add(nb); queue.push(nb);",
  "      }",
  "    }",
  "  }",
  "}",
];

export function bfsSteps(graph = sampleGraph, start = 0) {
  const { nodes, edges } = graph;
  const adj = buildAdj(nodes, edges);
  const steps = [];

  const visited = [];       // jinko process kar liya
  const seen = new Set([start]); // jo queue me aa chuke hain (dobara na daalne ke liye)
  const queue = [start];
  let comparisons = 0;

  const snap = (current, activeLine, message) =>
    steps.push({ nodes, edges, visited: [...visited], current, queue: [...queue], activeLine, stats: { comparisons, swaps: visited.length }, message });

  snap(null, 1, `Start: BFS, node ${start} se shuru. Queue: [${queue}]`);

  while (queue.length > 0) {
    const node = queue.shift(); // sabse aage wala nikalo
    visited.push(node);
    snap(node, 4, `Node ${node} nikala aur visit kiya. Queue: [${queue}]`);

    for (const nb of adj[node]) {
      comparisons++;
      if (!seen.has(nb)) {
        seen.add(nb);
        queue.push(nb);
        snap(node, 7, `Node ${node} ka padosi ${nb} naya hai, queue me daala. Queue: [${queue}]`);
      } else {
        snap(node, 6, `Node ${node} ka padosi ${nb} pehle se dekha hua hai, skip`);
      }
    }
  }

  snap(null, 11, "BFS khatam! Saare nodes visit ho gaye");
  return steps;
}