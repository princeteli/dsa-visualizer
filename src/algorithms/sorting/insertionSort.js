export const insertionSortCode = [
  "function insertionSort(arr) {",
  "  for (let i = 1; i < n; i++) {",
  "    let key = arr[i], j = i - 1;",
  "    while (j >= 0 && arr[j] > key) {",
  "      arr[j + 1] = arr[j];",
  "      j--;",
  "    }",
  "    arr[j + 1] = key;",
  "  }",
  "}",
];

export function insertionSortSteps(input) {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const steps = [{ array: [...arr], comparing: [], sorted: [0], activeLine: 0, stats: { comparisons, swaps }, message: "Start: Insertion Sort (index 0 ko sorted maana)" }];

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      array: [...arr],
      comparing: [i],
      sorted: Array.from({ length: i }, (_, k) => k),
      activeLine: 2,
      stats: { comparisons, swaps },
      message: `${key} ko sorted part me insert karne ke liye chuna`,
    });

    while (j >= 0 && arr[j] > key) {
      comparisons++;
      swaps++;
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        sorted: Array.from({ length: i }, (_, k) => k),
        activeLine: 4,
        stats: { comparisons, swaps },
        message: `${arr[j]} > ${key}, to ${arr[j]} ko aage shift kiya`,
      });
      arr[j + 1] = arr[j];
      j--;
    }
    if (j >= 0) comparisons++;
    arr[j + 1] = key;

    steps.push({
      array: [...arr],
      comparing: [j + 1],
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      activeLine: 7,
      stats: { comparisons, swaps },
      message: `${key} ko index ${j + 1} pe rakh diya`,
    });
  }

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: arr.map((_, k) => k),
    activeLine: 9,
    stats: { comparisons, swaps },
    message: "Sorted! Poora array sort ho gaya",
  });
  return steps;
}