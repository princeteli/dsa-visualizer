export function parseArray(text) {
  const parts = text
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");

  if (parts.length === 0) {
    return { ok: false, error: "Input khali hai, numbers dalein" };
  }

  const nums = parts.map(Number);

  if (nums.some((n) => Number.isNaN(n))) {
    return { ok: false, error: "Sirf numbers likho, comma se alag karke (jaise: 5, 3, 8, 1)" };
  }

  if (nums.length > 20) {
    return { ok: false, error: "Zyada se zyada 20 numbers rakho" };
  }

  return { ok: true, value: nums };
}

export function parseGraph(edgesText, startText, defaultGraph) {
  const raw = edgesText
    .split(/[,\n]+/)
    .map((s) => s.trim())
    .filter((s) => s !== "");

  if (raw.length === 0) {
    return { ok: false, error: "Graph edges khali hain (jaise: 0-1, 0-2, 1-3)" };
  }

  const edges = [];
  const nodeIds = new Set();

  for (const token of raw) {
    const match = token.match(/^(\d+)\s*[-:\s]\s*(\d+)(?:\s*[:=]\s*(\d+))?$/);
    if (!match) {
      return { ok: false, error: `Invalid edge "${token}". Format: 0-1 or 0-1:4` };
    }
    const a = Number(match[1]);
    const b = Number(match[2]);
    const w = match[3] !== undefined ? Number(match[3]) : undefined;
    if (a === b) {
      return { ok: false, error: `Self-loop (${a}-${b}) allowed nahi hai` };
    }
    if (w !== undefined && w <= 0) {
      return { ok: false, error: `Edge weight (${w}) positive hona chahiye` };
    }
    edges.push(w !== undefined ? [a, b, w] : [a, b]);
    nodeIds.add(a);
    nodeIds.add(b);
  }

  if (nodeIds.size > 12) {
    return { ok: false, error: "Zyada se zyada 12 nodes rakho" };
  }

  const start = Number(startText);
  if (String(startText).trim() === "" || Number.isNaN(start) || !Number.isInteger(start)) {
    return { ok: false, error: "Start node ek valid number hona chahiye" };
  }

  if (!nodeIds.has(start)) {
    return { ok: false, error: `Start node ${start} graph me maujood nahi hai` };
  }

  const sortedIds = Array.from(nodeIds).sort((x, y) => x - y);

  // Use defaultGraph layout when nodes match sampleGraph exactly
  const isDefaultNodes =
    defaultGraph &&
    sortedIds.length === defaultGraph.nodes.length &&
    sortedIds.every((id, idx) => defaultGraph.nodes[idx]?.id === id);

  const nodes = isDefaultNodes
    ? defaultGraph.nodes
    : sortedIds.map((id, idx) => {
        const angle = (2 * Math.PI * idx) / sortedIds.length - Math.PI / 2;
        return {
          id,
          x: Math.round(250 + 130 * Math.cos(angle)),
          y: Math.round(180 + 120 * Math.sin(angle)),
        };
      });

  return { ok: true, graph: { nodes, edges }, start };
}
