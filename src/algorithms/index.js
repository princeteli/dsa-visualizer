import { bubbleSortSteps, bubbleSortCode } from "./sorting/bubbleSort";
import { selectionSortSteps, selectionSortCode } from "./sorting/selectionSort";
import { insertionSortSteps, insertionSortCode } from "./sorting/insertionSort";
import { mergeSortSteps, mergeSortCode } from "./sorting/mergeSort";
import { quickSortSteps, quickSortCode } from "./sorting/quickSort";

import { binarySearchSteps, binarySearchCode } from "./searching/binarySearch";
import { linearSearchSteps, linearSearchCode } from "./searching/linearSearch";

import { bfsSteps, bfsCode } from "./graph/bfs";
import { dfsSteps, dfsCode } from "./graph/dfs";
import { dijkstraSteps, dijkstraCode } from "./graph/dijkstra";

import { bstInsertSteps, bstInsertCode } from "./tree/bstInsert";
import { bstSearchSteps, bstSearchCode } from "./tree/bstSearch";
import { bstDeleteSteps, bstDeleteCode } from "./tree/bstDelete";
import {
  bstInorderSteps,
  bstInorderCode,
  bstPreorderSteps,
  bstPreorderCode,
  bstPostorderSteps,
  bstPostorderCode,
} from "./tree/bstTraversals";

export const algorithms = {
  // sorting
  bubbleSort:    { name: "Bubble Sort",    type: "array", input: "array", run: bubbleSortSteps,    code: bubbleSortCode,    complexity: { time: "O(n²)", space: "O(1)" } },
  selectionSort: { name: "Selection Sort", type: "array", input: "array", run: selectionSortSteps, code: selectionSortCode, complexity: { time: "O(n²)", space: "O(1)" } },
  insertionSort: { name: "Insertion Sort", type: "array", input: "array", run: insertionSortSteps, code: insertionSortCode, complexity: { time: "O(n²)", space: "O(1)" } },
  mergeSort:     { name: "Merge Sort",     type: "array", input: "array", run: mergeSortSteps,     code: mergeSortCode,     complexity: { time: "O(n log n)", space: "O(n)" } },
  quickSort:     { name: "Quick Sort",     type: "array", input: "array", run: quickSortSteps,     code: quickSortCode,     complexity: { time: "O(n log n)", space: "O(log n)" } },

  // searching
  linearSearch: { name: "Linear Search", type: "array", input: "array", needsTarget: true, run: linearSearchSteps, code: linearSearchCode, complexity: { time: "O(n)", space: "O(1)" } },
  binarySearch: { name: "Binary Search", type: "array", input: "array", needsTarget: true, sortFirst: true, run: binarySearchSteps, code: binarySearchCode, complexity: { time: "O(log n)", space: "O(1)" } },

  // graph
  bfs:      { name: "BFS",      type: "graph", input: "none", run: bfsSteps,      code: bfsCode,      complexity: { time: "O(V + E)", space: "O(V)" } },
  dfs:      { name: "DFS",      type: "graph", input: "none", run: dfsSteps,      code: dfsCode,      complexity: { time: "O(V + E)", space: "O(V)" } },
  dijkstra: { name: "Dijkstra", type: "graph", input: "none", run: dijkstraSteps, code: dijkstraCode, complexity: { time: "O((V + E) log V)", space: "O(V)" } },

  // tree
  bstInsert:    { name: "BST Insert",    type: "tree", input: "array", run: bstInsertSteps,    code: bstInsertCode,    complexity: { time: "O(h)", space: "O(h)" } },
  bstSearch:    { name: "BST Search",    type: "tree", input: "array", needsTarget: true, run: bstSearchSteps, code: bstSearchCode, complexity: { time: "O(h)", space: "O(1)" } },
  bstDelete:    { name: "BST Delete",    type: "tree", input: "array", needsTarget: true, run: bstDeleteSteps, code: bstDeleteCode, complexity: { time: "O(h)", space: "O(h)" } },
  bstInorder:   { name: "BST Inorder",   type: "tree", input: "array", run: bstInorderSteps,   code: bstInorderCode,   complexity: { time: "O(n)", space: "O(h)" } },
  bstPreorder:  { name: "BST Preorder",  type: "tree", input: "array", run: bstPreorderSteps,  code: bstPreorderCode,  complexity: { time: "O(n)", space: "O(h)" } },
  bstPostorder: { name: "BST Postorder", type: "tree", input: "array", run: bstPostorderSteps, code: bstPostorderCode, complexity: { time: "O(n)", space: "O(h)" } },
};

// dropdown ke liye list: [["bubbleSort", {...}], ...]
export const algorithmList = Object.entries(algorithms);