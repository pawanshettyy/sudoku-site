// Deterministic Sudoku generator using seed-based algorithm
// No random numbers - generates puzzles based on a seed value

export type SudokuGrid = number[][];

class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed % 2147483647;
    if (this.seed <= 0) this.seed += 2147483646;
  }

  next(): number {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed;
  }

  nextFloat(): number {
    return (this.next() - 1) / 2147483646;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.nextFloat() * (max - min + 1)) + min;
  }

  shuffle<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = this.nextInt(0, i);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
}

function isValid(grid: SudokuGrid, row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i + startRow][j + startCol] === num) return false;
    }
  }

  return true;
}

function fillGrid(grid: SudokuGrid, rng: SeededRandom): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        const numbers = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of numbers) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (fillGrid(grid, rng)) {
              return true;
            }
            grid[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function removeNumbers(grid: SudokuGrid, difficulty: number, rng: SeededRandom): SudokuGrid {
  const puzzle = grid.map(row => [...row]);
  const cellsToRemove = difficulty;
  let removed = 0;

  while (removed < cellsToRemove) {
    const row = rng.nextInt(0, 8);
    const col = rng.nextInt(0, 8);

    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removed++;
    }
  }

  return puzzle;
}

export function generateSudoku(level: number): { puzzle: SudokuGrid; solution: SudokuGrid } {
  // Use level as seed for deterministic generation
  const seed = 1000 + level;
  const rng = new SeededRandom(seed);

  // Create empty grid
  const solution: SudokuGrid = Array(9).fill(0).map(() => Array(9).fill(0));

  // Fill the grid with a valid solution
  fillGrid(solution, rng);

  // Determine difficulty based on level
  const difficulties = [35, 40, 45, 50, 55];
  const difficultyIndex = (level - 1) % difficulties.length;
  const cellsToRemove = difficulties[difficultyIndex];

  // Create puzzle by removing numbers
  const puzzle = removeNumbers(solution, cellsToRemove, rng);

  return { puzzle, solution };
}

export function checkSolution(userGrid: SudokuGrid, solution: SudokuGrid): boolean {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (userGrid[i][j] !== solution[i][j]) {
        return false;
      }
    }
  }
  return true;
}
