interface CompletionModalProps {
  title: string;
  message: string;
  level: number;
  onNext: () => void;
}

export default function CompletionModal({ title, message, level, onNext }: CompletionModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 animate-scale-in">
        <div className="text-center">
          {/* Celebration Icon */}
          <div className="text-5xl sm:text-6xl mb-4 animate-bounce">🎉</div>
          
          {/* Title */}
          <h2 className="text-2xl sm:text-3xl font-bold text-romantic-600 dark:text-romantic-400 mb-4">{title}</h2>
          
          {/* Level Info */}
          <div className="bg-romantic-50 dark:bg-romantic-900/30 rounded-lg p-3 mb-4">
            <p className="text-romantic-700 dark:text-romantic-300 font-semibold">Level {level} Completed!</p>
          </div>
          
          {/* Romantic Message */}
          <div className="bg-gradient-to-r from-romantic-50 to-pink-50 dark:from-gray-700 dark:to-gray-700 rounded-xl p-4 sm:p-6 mb-6 border-2 border-romantic-200 dark:border-romantic-700">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic text-sm sm:text-base">{message}</p>
          </div>
          
          {/* Next Button */}
          <button
            onClick={onNext}
            className="w-full bg-gradient-to-r from-romantic-500 to-romantic-600 text-white py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:from-romantic-600 hover:to-romantic-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Next Level 💖
          </button>
        </div>
      </div>
    </div>
  );
}
