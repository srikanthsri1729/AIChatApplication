// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const chatRoutes = require('./routes/chatRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ----- Database Connection -----
connectDB()
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1); // Exit if DB fails to connect
  });

// ----- Middleware -----

// Security headers
app.use(helmet());

// Logging HTTP requests (combined format for production)
app.use(morgan('combined'));

// Body parser
app.use(express.json());

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
    credentials: true,
  })
);

// Rate limiting to prevent abuse
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, // limit each IP to 30 requests per window
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/chat', limiter);

// ----- Routes -----
app.use('/api/chat', chatRoutes);

// ----- Health Check Route -----
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// ----- Error Handling Middleware -----
app.use((err, req, res, next) => {
  console.error('Error:', err.message || err);
  const status = err.status || 500;
  res.status(status).json({
    error:
      process.env.NODE_ENV === 'production'
        ? 'Internal server error'
        : err.message,
  });
});

// ----- Start Server -----
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
