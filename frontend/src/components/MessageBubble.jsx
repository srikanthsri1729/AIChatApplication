import React from 'react';

export default function MessageBubble({ role, message }) {
  const isUser = role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3 fade-in`}>
      {!isUser && (
        <div className="mr-2 mt-1 h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 transition-transform hover:scale-105">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v2h16v-2c0-2.761-3.582-5-8-5z" />
          </svg>
        </div>
      )}
      <div
        className={`${isUser ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white' : 'bg-white/70 dark:bg-white/10 backdrop-blur text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-white/10'} px-4 py-2 rounded-2xl max-w-[80%] whitespace-pre-wrap break-words shadow-lg ${isUser ? 'bounce-in' : ''}`}
      >
        {message}
      </div>
      {isUser && (
        <div className="ml-2 mt-1 h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center transition-transform hover:scale-105">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v2h16v-2c0-2.761-3.582-5-8-5z" />
          </svg>
        </div>
      )}
    </div>
  );
}
