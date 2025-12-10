import React from 'react';

export default function Navbar() {
  return (
    <div className="sticky top-0 z-10 h-14 bg-white/80 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200 dark:border-gray-800 px-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md text-lg">
        🤖
      </span>
        <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-100 dark:to-gray-400 drop-shadow-sm">AI ChatBot</span>
      </div>
      <div className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border">Groq</div>
    </div>
  );
}
