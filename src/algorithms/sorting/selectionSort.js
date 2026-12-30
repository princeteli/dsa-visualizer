export const selectionSortCode = [
  "function selectionSort(arr) {",
  "  for (let i = 0; i < n; i++) {",
  "    let minIdx = i;",
  "    for (let j = i + 1; j < n; j++) {",
  "      if (arr[j] < arr[minIdx]) {",
  "        minIdx = j;",
  "      }",
  "    }",
  "    if (minIdx !== i) swap(arr[i], arr[minIdx]);",
  "  }",
  "}",
];

export function selectionSortSteps(input) {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const steps = [{ array: [...arr], comparing: [], sorted: [], activeLine: 0, stats: { comparisons, swaps }, message: "Start: Selection Sort" }];

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [minIdx, j],
        sorted: Array.from({ length: i }, (_, k) => k),
        activeLine: 4,
        stats: { comparisons, swaps },
        message: `Compare kar rahe hain: min (${arr[minIdx]}) aur index ${j} (${arr[j]})`,
      });

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push({
          array: [...arr],
          comparing: [minIdx],
          sorted: Array.from({ length: i }, (_, k) => k),
          activeLine: 5,
          stats: { comparisons, swaps },
          message: `Naya minimum mila: ${arr[minIdx]} at index ${minIdx}`,
        });
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        array: [...arr],
        comparing: [i, minIdx],
        sorted: Array.from({ length: i }, (_, k) => k),
        activeLine: 8,
        stats: { comparisons, swaps },
        message: `Swap kiya: ${arr[i]} aur ${arr[minIdx]}`,
      });
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: arr.map((_, k) => k),
    activeLine: 10,
    stats: { comparisons, swaps },
    message: "Sorted! Poora array sort ho gaya",
  });
  return steps;
}