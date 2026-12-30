import { bubbleSortSteps, bubbleSortCode } from "./sorting/bubbleSort";
import { selectionSortSteps, selectionSortCode } from "./sorting/selectionSort";
import { insertionSortSteps, insertionSortCode } from "./sorting/insertionSort";

import { binarySearchSteps, binarySearchCode } from "./searching/binarySearch";
import { linearSearchSteps, linearSearchCode } from "./searching/linearSearch";

import { bfsSteps, bfsCode } from "./graph/bfs";
import { dfsSteps, dfsCode } from "./graph/dfs";

import { bstInsertSteps, bstInsertCode } from "./tree/bstInsert";

export const algorithms = {
  // sorting
  bubbleSort:    { name: "Bubble Sort",    type: "array", input: "array", run: bubbleSortSteps,    code: bubbleSortCode,    complexity: { time: "O(n²)", space: "O(1)" } },
  selectionSort: { name: "Selection Sort", type: "array", input: "array", run: selectionSortSteps, code: selectionSortCode, complexity: { time: "O(n²)", space: "O(1)" } },
  insertionSort: { name: "Insertion Sort", type: "array", input: "array", run: insertionSortSteps, code: insertionSortCode, complexity: { time: "O(n²)", space: "O(1)" } },

  // searching
  linearSearch: { name: "Linear Search", type: "array", input: "array", needsTarget: true, run: linearSearchSteps, code: linearSearchCode, complexity: { time: "O(n)", space: "O(1)" } },
  binarySearch: { name: "Binary Search", type: "array", input: "array", needsTarget: true, sortFirst: true, run: binarySearchSteps, code: binarySearchCode, complexity: { time: "O(log n)", space: "O(1)" } },

  // graph
  bfs: { name: "BFS", type: "graph", input: "none", run: bfsSteps, code: bfsCode, complexity: { time: "O(V + E)", space: "O(V)" } },
  dfs: { name: "DFS", type: "graph", input: "none", run: dfsSteps, code: dfsCode, complexity: { time: "O(V + E)", space: "O(V)" } },

  // tree
  bstInsert: { name: "BST Insert", type: "tree", input: "array", run: bstInsertSteps, code: bstInsertCode, complexity: { time: "O(h)", space: "O(h)" } },
};

// dropdown ke liye list: [["bubbleSort", {...}], ...]
export const algorithmList = Object.entries(algorithms);