export const bstInsertCode = [
  "function bstInsert(root, val) {",
  "  if (!root) return new Node(val);",
  "  let cur = root;",
  "  while (true) {",
  "    if (val === cur.value) return root;",
  "    if (val < cur.value) {",
  "      if (!cur.left) { cur.left = new Node(val); break; }",
  "      cur = cur.left;",
  "    } else {",
  "      if (!cur.right) { cur.right = new Node(val); break; }",
  "      cur = cur.right;",
  "    }",
  "  }",
  "}",
];

// tree ka deep copy, taaki har step ka apna alag tree rahe
export function cloneTree(node) {
  if (!node) return null;
  return {
    value: node.value,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

export function buildBstFromArray(input) {
  let root = null;
  for (const val of input) {
    if (root === null) {
      root = { value: val, left: null, right: null };
      continue;
    }
    let cur = root;
    while (true) {
      if (val === cur.value) break;
      if (val < cur.value) {
        if (!cur.left) { cur.left = { value: val, left: null, right: null }; break; }
        cur = cur.left;
      } else {
        if (!cur.right) { cur.right = { value: val, left: null, right: null }; break; }
        cur = cur.right;
      }
    }
  }
  return root;
}

export function bstInsertSteps(input) {
  const steps = [];
  let root = null;
  let comparisons = 0;
  let swaps = 0;

  const snap = (highlight, activeLine, message) =>
    steps.push({ tree: cloneTree(root), highlight, activeLine, stats: { comparisons, swaps }, message });

  steps.push({ tree: null, highlight: null, activeLine: 0, stats: { comparisons, swaps }, message: "Start: BST Insert, tree abhi khali hai" });

  for (const val of input) {
    // pehla element seedha root banta hai
    if (root === null) {
      root = { value: val, left: null, right: null };
      swaps++;
      snap(val, 1, `${val} pehla element hai, to ye root ban gaya`);
      continue;
    }

    let cur = root;
    let placed = false;

    while (!placed) {
      comparisons++;
      snap(cur.value, 3, `${val} ko ${cur.value} se compare kar rahe hain`);

      if (val === cur.value) {
        snap(cur.value, 4, `${val} pehle se tree me hai, duplicate skip kiya`);
        placed = true; // loop band karne ke liye
      } else if (val < cur.value) {
        if (cur.left === null) {
          cur.left = { value: val, left: null, right: null };
          swaps++;
          snap(val, 6, `${val} < ${cur.value}, left khali tha, yahan insert kiya`);
          placed = true;
        } else {
          snap(cur.value, 7, `${val} < ${cur.value}, to left me jaao`);
          cur = cur.left;
        }
      } else {
        if (cur.right === null) {
          cur.right = { value: val, left: null, right: null };
          swaps++;
          snap(val, 9, `${val} > ${cur.value}, right khali tha, yahan insert kiya`);
          placed = true;
        } else {
          snap(cur.value, 10, `${val} > ${cur.value}, to right me jaao`);
          cur = cur.right;
        }
      }
    }
  }

  snap(null, 13, "Done! Saare numbers BST me insert ho gaye");
  return steps;
}