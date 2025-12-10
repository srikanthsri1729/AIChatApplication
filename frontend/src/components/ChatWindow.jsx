import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';

export default function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 scroll-smooth">
      <div className="max-w-3xl mx-auto h-full">
        <div className="rounded-2xl bg-white/80 dark:bg-gray-900/60 backdrop-blur border border-gray-200 dark:border-gray-800 shadow-sm h-full p-3 sm:p-4">
          {messages.map((m, idx) => (
            <MessageBubble key={idx} role={m.role} message={m.message} />
          ))}
          {loading && (
            <div className="flex justify-start mb-2">
              <div className="bg-white/70 dark:bg-white/10 backdrop-blur border text-gray-700 dark:text-gray-200 px-4 py-2 rounded-2xl shadow inline-flex items-center">
                <span className="mr-2">Typing</span>
                <span className="typing-dots">
                  <span></span>
                  <span style={{ animationDelay: '0.2s' }}></span>
                  <span style={{ animationDelay: '0.4s' }}></span>
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
