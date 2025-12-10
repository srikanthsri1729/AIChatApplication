import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({ baseURL });

export const sendMessage = async (message) => {
  const res = await api.post('/api/chat/send', { message });
  return res.data;
};

export const getHistory = async () => {
  const res = await api.get('/api/chat/history');
  return res.data;
};

export default api;

