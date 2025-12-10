import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import ChatInput from './components/ChatInput.jsx';
import { getHistory, sendMessage } from './api.js';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getHistory();
        setMessages(data.messages || []);
      } catch (e) {}
    };
    fetchData();
  }, []);

  const handleSend = async (text) => {
    setLoading(true);
    const userMsg = { role: 'user', message: text, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    try {
      const data = await sendMessage(text);
      const aiMsg = { role: 'ai', message: data.reply ?? '', timestamp: new Date().toISOString() };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      const msg = e?.response?.data?.error || 'Error fetching AI response.';
      const errorMsg = { role: 'ai', message: msg, timestamp: new Date().toISOString() };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <ChatWindow messages={messages} loading={loading} />
      <ChatInput onSend={handleSend} loading={loading} />
    </div>
  );
}
