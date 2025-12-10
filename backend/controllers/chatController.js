const axios = require('axios');
const Message = require('../models/Message');

const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message' });
    }

    // Save user's message
    await Message.create({ role: 'user', message, timestamp: new Date() });

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      const err = new Error('GROQ_API_KEY not set');
      err.status = 500;
      throw err;
    }

    const url = 'https://api.groq.com/openai/v1/chat/completions';

    const body = {
      model: 'llama-3.3-70b-versatile',  // or any model from Groq you prefer
      messages: [
        // Optionally you could pass full chat history here to support context
        { role: 'user', content: message }
      ],
      temperature: 0.7,
      max_tokens: 512,
    };

    let aiText = '';
    try {
      const response = await axios.post(url, body, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
      });
      aiText = response?.data?.choices?.[0]?.message?.content ?? '';
    } catch (apiErr) {
      const apiMsg =
        apiErr?.response?.data?.error?.message || apiErr.message || 'Groq request failed';
      console.error('Groq API error:', apiErr?.response?.data || apiErr.message);
      const err = new Error(apiMsg);
      err.status = apiErr?.response?.status || 502;
      return next(err);
    }

    if (!aiText) {
      aiText = 'Sorry, I could not generate a response.';
    }

    // Save AI's response
    await Message.create({ role: 'ai', message: aiText, timestamp: new Date() });

    res.json({ reply: aiText });
  } catch (err) {
    next(err);
  }
};

const getHistory = async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ timestamp: 1 });
    res.json({ messages });
  } catch (err) {
    next(err);
  }
};

module.exports = { sendMessage, getHistory };
