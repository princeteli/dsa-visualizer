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
  bubbleSort:    { name: "Bubble Sort",    type: "array", input: "array", run: bubbleSortSteps,    code: bubbleSortCode },
  selectionSort: { name: "Selection Sort", type: "array", input: "array", run: selectionSortSteps, code: selectionSortCode },
  insertionSort: { name: "Insertion Sort", type: "array", input: "array", run: insertionSortSteps, code: insertionSortCode },

  // searching
  linearSearch: { name: "Linear Search", type: "array", input: "array", needsTarget: true, run: linearSearchSteps, code: linearSearchCode },
  binarySearch: { name: "Binary Search", type: "array", input: "array", needsTarget: true, sortFirst: true, run: binarySearchSteps, code: binarySearchCode },

  // graph
  bfs: { name: "BFS", type: "graph", input: "none", run: bfsSteps, code: bfsCode },
  dfs: { name: "DFS", type: "graph", input: "none", run: dfsSteps, code: dfsCode },

  // tree
  bstInsert: { name: "BST Insert", type: "tree", input: "array", run: bstInsertSteps, code: bstInsertCode },
};

// dropdown ke liye list: [["bubbleSort", {...}], ...]
export const algorithmList = Object.entries(algorithms);