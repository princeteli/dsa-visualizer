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

export const dfsCode = [
  "function dfs(adj, start) {",
  "  const stack = [start], seen = new Set();",
  "  while (stack.length > 0) {",
  "    const node = stack.pop();",
  "    if (seen.has(node)) continue;",
  "    seen.add(node); visit(node);",
  "    for (const nb of [...adj[node]].reverse()) {",
  "      if (!seen.has(nb)) stack.push(nb);",
  "    }",
  "  }",
  "}",
];

export function dfsSteps(graph = sampleGraph, start = 0) {
  const { nodes, edges } = graph;
  const adj = buildAdj(nodes, edges);
  const steps = [];

  const visited = [];
  const seen = new Set();
  const stack = [start];
  let comparisons = 0;

  const snap = (current, activeLine, message) =>
    steps.push({ nodes, edges, visited: [...visited], current, stack: [...stack], activeLine, stats: { comparisons, swaps: visited.length }, message });

  snap(null, 1, `Start: DFS, node ${start} se shuru. Stack: [${stack}]`);

  while (stack.length > 0) {
    const node = stack.pop();

    if (seen.has(node)) {
      continue;
    }

    seen.add(node);
    visited.push(node);
    snap(node, 5, `Node ${node} visit kiya. Stack: [${stack}]`);

    // push neighbors in reverse order so smaller node ids are processed first
    const neighbors = [...adj[node]].reverse();
    for (const nb of neighbors) {
      comparisons++;
      if (!seen.has(nb)) {
        stack.push(nb);
        snap(node, 7, `Node ${node} ka padosi ${nb} stack me daala. Stack: [${stack}]`);
      } else {
        snap(node, 7, `Node ${node} ka padosi ${nb} pehle se dekha hua hai, skip`);
      }
    }
  }

  snap(null, 10, "DFS khatam! Saare nodes visit ho gaye");
  return steps;
}