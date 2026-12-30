import { cloneTree, buildBstFromArray } from "./bstInsert";

export const bstInorderCode = [
  "function inorder(node) {",
  "  if (!node) return;",
  "  inorder(node.left);",
  "  visit(node.value);",
  "  inorder(node.right);",
  "}",
];

export const bstPreorderCode = [
  "function preorder(node) {",
  "  if (!node) return;",
  "  visit(node.value);",
  "  preorder(node.left);",
  "  preorder(node.right);",
  "}",
];

export const bstPostorderCode = [
  "function postorder(node) {",
  "  if (!node) return;",
  "  postorder(node.left);",
  "  postorder(node.right);",
  "  visit(node.value);",
  "}",
];

function createTraversalSteps(input, mode) {
  const root = buildBstFromArray(input);
  const steps = [];
  const order = [];
  let comparisons = 0;

  const snap = (highlight, activeLine, message) =>
    steps.push({
      tree: cloneTree(root),
      highlight,
      order: [...order],
      activeLine,
      stats: { comparisons, swaps: order.length },
      message,
    });

  const label = mode === "inorder" ? "Inorder (L-Root-R)" : mode === "preorder" ? "Preorder (Root-L-R)" : "Postorder (L-R-Root)";
  snap(null, 0, `Start: ${label} Traversal`);

  function walk(node) {
    if (!node) return;
    comparisons++;

    if (mode === "preorder") {
      order.push(node.value);
      snap(node.value, 2, `Visit ${node.value} (Root). Order: [${order.join(", ")}]`);
      if (node.left) snap(node.value, 3, `${node.value} ke left me jaao`);
      walk(node.left);
      if (node.right) snap(node.value, 4, `${node.value} ke right me jaao`);
      walk(node.right);
    } else if (mode === "inorder") {
      if (node.left) snap(node.value, 2, `${node.value} ke left me jaao`);
      walk(node.left);
      order.push(node.value);
      snap(node.value, 3, `Visit ${node.value}. Order: [${order.join(", ")}]`);
      if (node.right) snap(node.value, 4, `${node.value} ke right me jaao`);
      walk(node.right);
    } else {
      if (node.left) snap(node.value, 2, `${node.value} ke left me jaao`);
      walk(node.left);
      if (node.right) snap(node.value, 3, `${node.value} ke right me jaao`);
      walk(node.right);
      order.push(node.value);
      snap(node.value, 4, `Visit ${node.value}. Order: [${order.join(", ")}]`);
    }
  }

  walk(root);
  snap(null, 5, `Done! ${label}: [${order.join(", ")}]`);
  return steps;
}

export const bstInorderSteps = (input) => createTraversalSteps(input, "inorder");
export const bstPreorderSteps = (input) => createTraversalSteps(input, "preorder");
export const bstPostorderSteps = (input) => createTraversalSteps(input, "postorder");
