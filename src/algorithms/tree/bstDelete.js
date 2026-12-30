import { cloneTree, buildBstFromArray } from "./bstInsert";

export const bstDeleteCode = [
  "function bstDelete(node, target) {",
  "  if (!node) return null;",
  "  if (target < node.value) node.left = bstDelete(node.left, target);",
  "  else if (target > node.value) node.right = bstDelete(node.right, target);",
  "  else {",
  "    if (!node.left) return node.right;",
  "    if (!node.right) return node.left;",
  "    const succ = minNode(node.right);",
  "    node.value = succ.value;",
  "    node.right = bstDelete(node.right, succ.value);",
  "  }",
  "  return node;",
  "}",
];

export function bstDeleteSteps(input, target) {
  let root = buildBstFromArray(input);
  const steps = [];
  let comparisons = 0;
  let swaps = 0;

  const snap = (highlight, activeLine, message) =>
    steps.push({
      tree: cloneTree(root),
      highlight,
      activeLine,
      stats: { comparisons, swaps },
      message,
    });

  snap(null, 0, `Start: BST se ${target} delete karne ke liye dhundh rahe hain`);

  function remove(node, val) {
    if (!node) {
      snap(null, 1, `${val} tree me nahi mila`);
      return null;
    }

    comparisons++;
    snap(node.value, 2, `${val} ko node ${node.value} se compare kar rahe hain`);

    if (val < node.value) {
      snap(node.value, 2, `${val} < ${node.value}, left subtree me jaao`);
      node.left = remove(node.left, val);
      return node;
    }

    if (val > node.value) {
      snap(node.value, 3, `${val} > ${node.value}, right subtree me jaao`);
      node.right = remove(node.right, val);
      return node;
    }

    // Found node to delete
    if (!node.left && !node.right) {
      swaps++;
      snap(node.value, 5, `${node.value} leaf node hai, seedha remove kiya`);
      return null;
    }

    if (!node.left) {
      swaps++;
      snap(node.value, 5, `${node.value} ka sirf right child hai, usse replace kiya`);
      return node.right;
    }

    if (!node.right) {
      swaps++;
      snap(node.value, 6, `${node.value} ka sirf left child hai, usse replace kiya`);
      return node.left;
    }

    // Two children: find inorder successor
    let succ = node.right;
    while (succ.left) {
      comparisons++;
      succ = succ.left;
    }
    snap(succ.value, 7, `${node.value} ke 2 children hain — inorder successor ${succ.value} mila`);

    node.value = succ.value;
    swaps++;
    snap(node.value, 8, `Node ko successor ${succ.value} se replace kiya, ab right se duplicate ${succ.value} delete karenge`);

    node.right = remove(node.right, succ.value);
    return node;
  }

  root = remove(root, target);
  snap(null, 11, `Done! BST Delete complete`);
  return steps;
}
