'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateSudoku, checkSolution, type SudokuGrid } from '@/lib/sudoku';
import { getMessage } from '@/lib/messages';
import CompletionModal from '@/components/CompletionModal';
import ThemeToggle from '@/components/ThemeToggle';

export default function GamePage() {
  const router = useRouter();
  const [currentLevel, setCurrentLevel] = useState(1);
  const [puzzle, setPuzzle] = useState<SudokuGrid>([]);
  const [solution, setSolution] = useState<SudokuGrid>([]);
  const [userGrid, setUserGrid] = useState<SudokuGrid>([]);
  const [initialPuzzle, setInitialPuzzle] = useState<SudokuGrid>([]);
  const [showCompletion, setShowCompletion] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);

  useEffect(() => {
    // Check authentication
    if (typeof window !== 'undefined') {
      const isAuthenticated = sessionStorage.getItem('authenticated');
      if (!isAuthenticated) {
        router.push('/');
        return;
      }
    }

    // Load saved level or start at 1
    const savedLevel = localStorage.getItem('currentLevel');
    const level = savedLevel ? parseInt(savedLevel) : 1;
    setCurrentLevel(level);
    loadPuzzle(level);
  }, [router]);

  const loadPuzzle = (level: number) => {
    const { puzzle, solution } = generateSudoku(level);
    setPuzzle(puzzle);
    setSolution(solution);
    setUserGrid(puzzle.map(row => [...row]));
    setInitialPuzzle(puzzle.map(row => [...row]));
    setSelectedCell(null);
  };

  const handleCellClick = (row: number, col: number) => {
    if (initialPuzzle[row][col] === 0) {
      setSelectedCell({ row, col });
    }
  };

  const handleNumberInput = (num: number) => {
    if (selectedCell) {
      const newGrid = userGrid.map(row => [...row]);
      newGrid[selectedCell.row][selectedCell.col] = num;
      setUserGrid(newGrid);

      // Check if puzzle is complete
      if (isPuzzleComplete(newGrid) && checkSolution(newGrid, solution)) {
        setShowCompletion(true);
      }
    }
  };

  const isPuzzleComplete = (grid: SudokuGrid): boolean => {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (grid[i][j] === 0) return false;
      }
    }
    return true;
  };

  const handleNextLevel = () => {
    const nextLevel = currentLevel + 1;
    setCurrentLevel(nextLevel);
    localStorage.setItem('currentLevel', nextLevel.toString());
    loadPuzzle(nextLevel);
    setShowCompletion(false);
  };

  const handleClear = () => {
    if (selectedCell) {
      handleNumberInput(0);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('authenticated');
    router.push('/');
  };

  const getCellClass = (row: number, col: number) => {
    const isInitial = initialPuzzle[row][col] !== 0;
    const isSelected = selectedCell?.row === row && selectedCell?.col === col;
    const isWrong = userGrid[row][col] !== 0 && userGrid[row][col] !== solution[row][col];
    
    let classes = 'w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center text-sm sm:text-base md:text-lg font-semibold cursor-pointer transition-all box-border ';
    
    if (isInitial) {
      classes += 'bg-romantic-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 cursor-not-allowed ';
    } else {
      classes += 'bg-white dark:bg-gray-800 hover:bg-romantic-50 dark:hover:bg-gray-700 ';
    }
    
    if (isSelected) {
      classes += 'ring-2 ring-inset ring-romantic-500 dark:ring-romantic-400 bg-romantic-100 dark:bg-romantic-900/30 ';
    }
    
    if (isWrong) {
      classes += 'text-red-500 dark:text-red-400 ';
    } else if (!isInitial && userGrid[row][col] !== 0) {
      classes += 'text-romantic-600 dark:text-romantic-400 ';
    }

    // Add borders for 3x3 boxes
    if (row % 3 === 0) classes += 'border-t-2 border-gray-400 dark:border-gray-600 ';
    if (col % 3 === 0) classes += 'border-l-2 border-gray-400 dark:border-gray-600 ';
    if (row === 8) classes += 'border-b-2 border-gray-400 dark:border-gray-600 ';
    if (col === 8) classes += 'border-r-2 border-gray-400 dark:border-gray-600 ';
    
    if (row % 3 !== 0) classes += 'border-t border-gray-300 dark:border-gray-600 ';
    if (col % 3 !== 0) classes += 'border-l border-gray-300 dark:border-gray-600 ';

    return classes;
  };

  if (puzzle.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-romantic-100 via-romantic-50 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-romantic-600 dark:text-romantic-400 text-2xl">Loading...</div>
      </div>
    );
  }

  const completionMessage = getMessage(currentLevel);

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-100 via-romantic-50 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-2 sm:p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-romantic-600 dark:text-romantic-400">💕 Sudoku for My Love 💕</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">Level {currentLevel}</p>
            </div>
            <div className="flex gap-2">
              <ThemeToggle />
              <button
                onClick={handleLogout}
                className="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-3 sm:p-6 md:p-8">
          {/* Sudoku Grid */}
          <div className="flex justify-center mb-4 sm:mb-6 overflow-x-auto">
            <div className="inline-block bg-gray-100 dark:bg-gray-700 p-1 sm:p-2 rounded-lg">
              {puzzle.map((row, rowIndex) => (
                <div key={rowIndex} className="flex">
                  {row.map((cell, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={getCellClass(rowIndex, colIndex)}
                      onClick={() => handleCellClick(rowIndex, colIndex)}
                    >
                      {userGrid[rowIndex][colIndex] !== 0 ? userGrid[rowIndex][colIndex] : ''}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Number Input Buttons */}
          <div className="flex justify-center gap-1 sm:gap-2 mb-3 sm:mb-4 flex-wrap">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button
                key={num}
                onClick={() => handleNumberInput(num)}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-romantic-500 dark:bg-romantic-600 text-white font-bold rounded-lg hover:bg-romantic-600 dark:hover:bg-romantic-700 transition-colors shadow-md hover:shadow-lg text-sm sm:text-base"
              >
                {num}
              </button>
            ))}
          </div>

          {/* Clear Button */}
          <div className="flex justify-center">
            <button
              onClick={handleClear}
              className="px-4 sm:px-6 py-2 bg-gray-400 dark:bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 dark:hover:bg-gray-700 transition-colors text-sm sm:text-base"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      {showCompletion && (
        <CompletionModal
          title={completionMessage.title}
          message={completionMessage.message}
          level={currentLevel}
          onNext={handleNextLevel}
        />
      )}
    </div>
  );
}
