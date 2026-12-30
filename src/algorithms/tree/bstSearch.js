import { cloneTree, buildBstFromArray } from "./bstInsert";

export const bstSearchCode = [
  "function bstSearch(root, target) {",
  "  let cur = root;",
  "  while (cur !== null) {",
  "    if (target === cur.value) return cur;",
  "    if (target < cur.value) cur = cur.left;",
  "    else cur = cur.right;",
  "  }",
  "  return null;",
  "}",
];

export function bstSearchSteps(input, target) {
  const root = buildBstFromArray(input);
  const steps = [];
  let comparisons = 0;

  const snap = (highlight, found, activeLine, message) =>
    steps.push({
      tree: cloneTree(root),
      highlight,
      found,
      activeLine,
      stats: { comparisons, swaps: 0 },
      message,
    });

  snap(null, null, 1, `Start: BST me ${target} search kar rahe hain`);

  let cur = root;
  while (cur !== null) {
    comparisons++;
    snap(cur.value, null, 2, `${target} ko node ${cur.value} se compare kar rahe hain`);

    if (target === cur.value) {
      snap(null, cur.value, 3, `Mil gaya! ${target} tree me maujood hai`);
      return steps;
    }

    if (target < cur.value) {
      snap(cur.value, null, 4, `${target} < ${cur.value}, to left subtree me jaao`);
      cur = cur.left;
    } else {
      snap(cur.value, null, 5, `${target} > ${cur.value}, to right subtree me jaao`);
      cur = cur.right;
    }
  }

  snap(null, null, 7, `${target} BST me nahi mila`);
  return steps;
}
