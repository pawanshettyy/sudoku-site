'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // TODO: Replace these with your personalized credentials
  const VALID_USERNAME = 'alisha_shetty';
  const VALID_PASSWORD = 'at2405';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      sessionStorage.setItem('authenticated', 'true');
      router.push('/game');
    } else {
      setError('Invalid credentials. Try again! 💕');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-romantic-100 via-romantic-50 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border-2 border-romantic-200 dark:border-gray-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-romantic-600 dark:text-romantic-400 mb-2">💕 Sudoku 💕</h1>
          <p className="text-romantic-400 dark:text-romantic-300 text-sm">A game made with love, just for you</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-romantic-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-romantic-400 dark:bg-gray-700 dark:text-white"
              placeholder="Enter username"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-romantic-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-romantic-400 dark:bg-gray-700 dark:text-white"
              placeholder="Enter password"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-romantic-500 to-romantic-600 text-white py-3 rounded-lg font-semibold hover:from-romantic-600 hover:to-romantic-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Enter 💖
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
          <p>Made with ❤️ for someone special</p>
        </div>
      </div>
    </div>
  );
}
