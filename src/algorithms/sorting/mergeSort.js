export const mergeSortCode = [
  "function mergeSort(arr, l, r) {",
  "  if (l >= r) return;",
  "  const mid = Math.floor((l + r) / 2);",
  "  mergeSort(arr, l, mid);",
  "  mergeSort(arr, mid + 1, r);",
  "  merge(arr, l, mid, r);",
  "}",
  "function merge(arr, l, mid, r) {",
  "  // compare left & right halves, write smaller to arr[k]",
  "}",
];

export function mergeSortSteps(input) {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const steps = [
    {
      array: [...arr],
      comparing: [],
      sorted: [],
      activeLine: 0,
      stats: { comparisons, swaps },
      message: "Start: Merge Sort (Divide & Conquer)",
    },
  ];

  function merge(l, mid, r) {
    const left = arr.slice(l, mid + 1);
    const right = arr.slice(mid + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;
    const isFinalMerge = l === 0 && r === n - 1;

    steps.push({
      array: [...arr],
      comparing: [l, r],
      sorted: [],
      activeLine: 5,
      stats: { comparisons, swaps },
      message: `Merge kar rahe hain: [${l}..${mid}] aur [${mid + 1}..${r}]`,
    });

    while (i < left.length && j < right.length) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [l + i, mid + 1 + j],
        sorted: isFinalMerge ? Array.from({ length: k }, (_, idx) => idx) : [],
        activeLine: 8,
        stats: { comparisons, swaps },
        message: `${left[i]} aur ${right[j]} compare kar rahe hain`,
      });

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
      }
      swaps++;
      steps.push({
        array: [...arr],
        comparing: [k],
        sorted: isFinalMerge ? Array.from({ length: k + 1 }, (_, idx) => idx) : [],
        activeLine: 8,
        stats: { comparisons, swaps },
        message: `Index ${k} pe ${arr[k]} place kiya`,
      });
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      i++;
      swaps++;
      steps.push({
        array: [...arr],
        comparing: [k],
        sorted: isFinalMerge ? Array.from({ length: k + 1 }, (_, idx) => idx) : [],
        activeLine: 8,
        stats: { comparisons, swaps },
        message: `Left half ka bacha hua ${arr[k]} index ${k} pe rakha`,
      });
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j];
      j++;
      swaps++;
      steps.push({
        array: [...arr],
        comparing: [k],
        sorted: isFinalMerge ? Array.from({ length: k + 1 }, (_, idx) => idx) : [],
        activeLine: 8,
        stats: { comparisons, swaps },
        message: `Right half ka bacha hua ${arr[k]} index ${k} pe rakha`,
      });
      k++;
    }
  }

  function sort(l, r) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);
    steps.push({
      array: [...arr],
      comparing: [l, mid, r],
      sorted: [],
      activeLine: 2,
      stats: { comparisons, swaps },
      message: `Divide: range [${l}..${r}] ko mid = ${mid} pe toda`,
    });
    sort(l, mid);
    sort(mid + 1, r);
    merge(l, mid, r);
  }

  sort(0, n - 1);

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: arr.map((_, k) => k),
    activeLine: 6,
    stats: { comparisons, swaps },
    message: "Sorted! Poora array Merge Sort se sort ho gaya",
  });
  return steps;
}
