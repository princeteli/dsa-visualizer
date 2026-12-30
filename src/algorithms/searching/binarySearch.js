export const binarySearchCode = [
  "function binarySearch(arr, target) {",
  "  let lo = 0, hi = arr.length - 1;",
  "  while (lo <= hi) {",
  "    let mid = Math.floor((lo + hi) / 2);",
  "    if (arr[mid] === target) return mid;",
  "    if (arr[mid] < target) lo = mid + 1;",
  "    else hi = mid - 1;",
  "  }",
  "  return -1;",
  "}",
];

export function binarySearchSteps(input, target) {
  const isAlreadySorted = input.every((v, idx) => idx === 0 || input[idx - 1] <= v);
  const arr = isAlreadySorted ? [...input] : [...input].sort((a, b) => a - b);
  const n = arr.length;
  const steps = [];
  let comparisons = 0;
  const swaps = 0;

  // search range ke bahar wale indexes ko "sorted" me daal ke dhundhla dikhayenge
  const outside = (lo, hi) =>
    arr.map((_, k) => k).filter((k) => k < lo || k > hi);

  if (!isAlreadySorted) {
    steps.push({
      array: [...input],
      comparing: [],
      sorted: [],
      found: null,
      activeLine: 0,
      stats: { comparisons, swaps },
      message: `Input [${input.join(", ")}] unsorted tha — Binary Search ke liye pehle sort kar rahe hain`,
    });
    steps.push({
      array: [...arr],
      comparing: [],
      sorted: arr.map((_, k) => k),
      found: null,
      activeLine: 1,
      stats: { comparisons, swaps },
      message: `Array sort ho gaya: [${arr.join(", ")}] (indexes ab sorted order me hain)`,
    });
  } else {
    steps.push({
      array: [...arr],
      comparing: [],
      sorted: [],
      found: null,
      activeLine: 1,
      stats: { comparisons, swaps },
      message: `Start: Binary Search, ${target} dhundh rahe hain`,
    });
  }

  let lo = 0;
  let hi = n - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    comparisons++;

    steps.push({
      array: [...arr],
      comparing: [mid],
      sorted: outside(lo, hi),
      found: null,
      activeLine: 3,
      stats: { comparisons, swaps },
      message: `Range [${lo}..${hi}], mid = ${mid}, value ${arr[mid]} ko ${target} se compare kar rahe hain`,
    });

    if (arr[mid] === target) {
      steps.push({
        array: [...arr],
        comparing: [],
        sorted: [],
        found: mid,
        activeLine: 4,
        stats: { comparisons, swaps },
        message: `Mil gaya! ${target} index ${mid} pe hai`,
      });
      return steps;
    }

    if (arr[mid] < target) {
      steps.push({
        array: [...arr],
        comparing: [mid],
        sorted: outside(lo, hi),
        found: null,
        activeLine: 5,
        stats: { comparisons, swaps },
        message: `${arr[mid]} chhota hai ${target} se, to left half chhod do (lo = ${mid + 1})`,
      });
      lo = mid + 1;
    } else {
      steps.push({
        array: [...arr],
        comparing: [mid],
        sorted: outside(lo, hi),
        found: null,
        activeLine: 6,
        stats: { comparisons, swaps },
        message: `${arr[mid]} bada hai ${target} se, to right half chhod do (hi = ${mid - 1})`,
      });
      hi = mid - 1;
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: [],
    found: null,
    activeLine: 8,
    stats: { comparisons, swaps },
    message: `${target} array me nahi mila`,
  });
  return steps;
}