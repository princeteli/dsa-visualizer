export const bubbleSortCode = [
  "function bubbleSort(arr) {",
  "  for (let i = 0; i < n - 1; i++) {",
  "    for (let j = 0; j < n - i - 1; j++) {",
  "      if (arr[j] > arr[j + 1]) {",
  "        swap(arr[j], arr[j + 1]);",
  "      }",
  "    }",
  "  }",
  "}",
];

export function bubbleSortSteps(input) {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const steps = [{ array: [...arr], comparing: [], sorted: [], activeLine: 0, stats: { comparisons, swaps }, message: "Start: Bubble Sort" }];

  for (let i = 0; i < n - 1; i++) {
    // pichle i elements already apni jagah pe hain (end me)
    const sortedNow = Array.from({ length: i }, (_, k) => n - 1 - k);

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        sorted: sortedNow,
        activeLine: 3,
        stats: { comparisons, swaps },
        message: `${arr[j]} aur ${arr[j + 1]} compare kar rahe hain`,
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        steps.push({
          array: [...arr],
          comparing: [j, j + 1],
          sorted: sortedNow,
          activeLine: 4,
          stats: { comparisons, swaps },
          message: `${arr[j + 1]} bada tha, swap kiya`,
        });
      }
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: arr.map((_, k) => k),
    activeLine: 8,
    stats: { comparisons, swaps },
    message: "Sorted! Poora array sort ho gaya",
  });
  return steps;
}