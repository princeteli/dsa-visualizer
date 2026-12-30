export const linearSearchCode = [
  "function linearSearch(arr, target) {",
  "  for (let i = 0; i < arr.length; i++) {",
  "    if (arr[i] === target) {",
  "      return i;",
  "    }",
  "  }",
  "  return -1;",
  "}",
];

export function linearSearchSteps(input, target) {
  const arr = [...input];
  const steps = [
    { array: [...arr], comparing: [], sorted: [], found: null, activeLine: 0, message: `Start: Linear Search, ${target} dhundh rahe hain` },
  ];

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      array: [...arr],
      comparing: [i],
      sorted: [],
      found: null,
      activeLine: 2,
      message: `Index ${i} pe ${arr[i]} hai, ${target} se compare kar rahe hain`,
    });

    if (arr[i] === target) {
      steps.push({
        array: [...arr],
        comparing: [],
        sorted: [],
        found: i,
        activeLine: 3,
        message: `Mil gaya! ${target} index ${i} pe hai`,
      });
      return steps;
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    sorted: [],
    found: null,
    activeLine: 6,
    message: `${target} array me nahi mila`,
  });
  return steps;
}