import { sampleGraph } from "./sampleGraph";

export const dijkstraCode = [
  "function dijkstra(adj, start) {",
  "  const dist = { [start]: 0 }, visited = new Set();",
  "  while (visited.size < nodes.length) {",
  "    const u = minUnvisitedNode(dist, visited);",
  "    if (u === null || dist[u] === Infinity) break;",
  "    visited.add(u);",
  "    for (const [v, w] of adj[u]) {",
  "      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;",
  "    }",
  "  }",
  "}",
];

function buildWeightedAdj(nodes, edges) {
  const adj = {};
  nodes.forEach((n) => (adj[n.id] = []));
  edges.forEach(([a, b, w = 1]) => {
    adj[a].push([b, w]);
    adj[b].push([a, w]);
  });
  Object.keys(adj).forEach((k) => adj[k].sort((x, y) => x[0] - y[0]));
  return adj;
}

export function dijkstraSteps(graph = sampleGraph, start = 0) {
  const { nodes, edges } = graph;
  const adj = buildWeightedAdj(nodes, edges);
  const steps = [];

  const dist = {};
  nodes.forEach((n) => (dist[n.id] = n.id === start ? 0 : Infinity));

  const visited = [];
  const visitedSet = new Set();
  let comparisons = 0;

  const snap = (current, activeLine, message) =>
    steps.push({
      nodes,
      edges,
      visited: [...visited],
      current,
      distances: { ...dist },
      activeLine,
      stats: { comparisons, swaps: visited.length },
      message,
    });

  snap(null, 1, `Start: Dijkstra node ${start} se (dist[${start}] = 0, baaki ∞)`);

  while (visitedSet.size < nodes.length) {
    let u = null;
    let best = Infinity;
    for (const n of nodes) {
      if (!visitedSet.has(n.id) && dist[n.id] < best) {
        best = dist[n.id];
        u = n.id;
      }
    }

    if (u === null) {
      snap(null, 4, "Baaki nodes unreachable hain, Dijkstra ruk gaya");
      break;
    }

    visitedSet.add(u);
    visited.push(u);
    snap(u, 5, `Minimum distance node ${u} (dist = ${dist[u]}) finalize kiya`);

    for (const [v, w] of adj[u]) {
      comparisons++;
      if (visitedSet.has(v)) {
        snap(u, 6, `Node ${v} already finalized hai, skip`);
        continue;
      }

      const candidate = dist[u] + w;
      if (candidate < dist[v]) {
        const prev = dist[v] === Infinity ? "∞" : dist[v];
        dist[v] = candidate;
        snap(u, 7, `Relax (${u} → ${v}, w=${w}): dist[${v}] ${prev} se ${candidate} update hua`);
      } else {
        snap(u, 7, `Edge (${u} → ${v}, w=${w}): ${candidate} >= ${dist[v]}, update nahi hua`);
      }
    }
  }

  snap(null, 10, `Dijkstra khatam! Node ${start} se saare shortest paths mil gaye`);
  return steps;
}
