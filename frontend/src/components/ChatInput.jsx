import React, { useState } from 'react';

export default function ChatInput({ onSend, loading }) {
  const [text, setText] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
  };

  return (
    <form onSubmit={submit} className="sticky bottom-0 z-10 p-3 sm:p-4 bg-white/80 dark:bg-gray-900/70 backdrop-blur border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Message here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 border rounded-full px-5 py-3 bg-gray-900 text-white placeholder-gray-400 caret-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 transition"
            disabled={loading}
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow hover:shadow-md transition active:scale-95 disabled:opacity-50"
            disabled={loading}
            aria-label="Send message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M2 21l21-9L2 3l5 8-5 10zm7.5-6.5L20 12 9.5 9.5 7 13l2.5 1.5z" />
            </svg>
          </button>
        </div>
      </div>
    </form>
  );
}
