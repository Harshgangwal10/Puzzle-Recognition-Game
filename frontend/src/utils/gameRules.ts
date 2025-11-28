import type { Level } from '../types/Game.ts'

// Check if a number is prime

export const isPrime = (num: number): boolean => {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
};

// Converting row/column coordinates in 5x5 grid

export const indexToCoords = (index: number): { row: number; col: number } => {
  return {
    row: Math.floor(index / 5),
    col: index % 5
  };
};

// Game levels and there rules
 
export const levels: Level[] = [
  {
    id: 1,
    name: "Even Indices",
    description: "Squares at even positions are answer",
    rule: (index: number) => index % 2 === 0
  },
  {
    id: 2,
    name: "Diagonals",
    description: "Both diagonal lines flash",
    rule: (index: number) => {
      const { row, col } = indexToCoords(index);
      return row === col || row + col === 4;
    }
  },
  {
    id: 3,
    name: "Prime Numbers",
    description: "Positions with prime indices flash",
    rule: (index: number) => isPrime(index)
  },
  {
    id: 4,
    name: "Center Cluster",
    description: "Center and its neighbors flash",
    rule: (index: number) => {
      const center = 12;
      const neighbors = [7, 11, 13, 17];
      return index === center || neighbors.includes(index);
    }
  },
  {
    id: 5,
    name: "Modulo Pattern",
    description: "Squares where (row + col) divisible by 3",
    rule: (index: number) => {
      const { row, col } = indexToCoords(index);
      return (row + col) % 3 === 0;
    }
  }
];


 // Getting flashing squares for a given level
 
export const getFlashingSquares = (levelIndex: number): Set<number> => {
  const level = levels[levelIndex];
  const flashingSquares = new Set<number>();

  for (let i = 0; i < 25; i++) {
    if (level.rule(i)) {
      flashingSquares.add(i);
    }
  }

  return flashingSquares;
};

// generating feedback by comparing user selection with correct answer

export const calculateFeedback = (
  selected: Set<number>,
  correct: Set<number>
) => {
  const correctPicks: number[] = [];
  const incorrectPicks: number[] = [];
  const missedSquares: number[] = [];

  selected.forEach(index => {
    if (correct.has(index)) {
      correctPicks.push(index);
    } else {
      incorrectPicks.push(index);
    }
  });

  correct.forEach(index => {
    if (!selected.has(index)) {
      missedSquares.push(index);
    }
  });

  return {
    correct: correctPicks,
    missed: missedSquares,
    incorrect: incorrectPicks
  };
};
