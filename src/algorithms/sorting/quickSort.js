export const quickSortCode = [
  "function quickSort(arr, lo, hi) {",
  "  if (lo >= hi) return;",
  "  const p = partition(arr, lo, hi);",
  "  quickSort(arr, lo, p - 1);",
  "  quickSort(arr, p + 1, hi);",
  "}",
  "function partition(arr, lo, hi) {",
  "  const pivot = arr[hi]; let i = lo;",
  "  for (let j = lo; j < hi; j++) {",
  "    if (arr[j] < pivot) swap(arr[i++], arr[j]);",
  "  }",
  "  swap(arr[i], arr[hi]); return i;",
  "}",
];

export function quickSortSteps(input) {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const fixed = new Set();

  const steps = [
    {
      array: [...arr],
      comparing: [],
      sorted: [],
      activeLine: 0,
      stats: { comparisons, swaps },
      message: "Start: Quick Sort (Pivot & Partition)",
    },
  ];

  function partition(lo, hi) {
    const pivot = arr[hi];
    let i = lo;

    steps.push({
      array: [...arr],
      comparing: [hi],
      sorted: Array.from(fixed),
      activeLine: 7,
      stats: { comparisons, swaps },
      message: `Range [${lo}..${hi}], pivot = ${pivot} (index ${hi}) chuna`,
    });

    for (let j = lo; j < hi; j++) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [j, hi],
        sorted: Array.from(fixed),
        activeLine: 9,
        stats: { comparisons, swaps },
        message: `${arr[j]} ko pivot ${pivot} se compare kar rahe hain`,
      });

      if (arr[j] < pivot) {
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          steps.push({
            array: [...arr],
            comparing: [i, j],
            sorted: Array.from(fixed),
            activeLine: 9,
            stats: { comparisons, swaps },
            message: `${arr[i]} < ${pivot}, isliye index ${i} aur ${j} swap kiya`,
          });
        }
        i++;
      }
    }

    if (i !== hi) {
      [arr[i], arr[hi]] = [arr[hi], arr[i]];
      swaps++;
    }
    fixed.add(i);

    steps.push({
      array: [...arr],
      comparing: [i],
      sorted: Array.from(fixed),
      activeLine: 11,
      stats: { comparisons, swaps },
      message: `Pivot ${pivot} apni sahi jagah (index ${i}) pe aa gaya`,
    });

    return i;
  }

  function sort(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      fixed.add(lo);
      return;
    }
    const p = partition(lo, hi);
    sort(lo, p - 1);
    sort(p + 1, hi);
  }

  sort(0, n - 1);

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: arr.map((_, k) => k),
    activeLine: 5,
    stats: { comparisons, swaps },
    message: "Sorted! Poora array Quick Sort se sort ho gaya",
  });
  return steps;
}
