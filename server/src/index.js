require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const repoRoutes = require('./routes/repoRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const contributorRoutes = require('./routes/contributorRoutes');
const reportRoutes = require('./routes/reportRoutes');
const { extractAuthToken } = require('./middlewares/authMiddleware');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(morgan('dev'));
app.use(extractAuthToken);

// Health Check (both /api/health and /health)
const healthHandler = (req, res) => {
  res.json({
    status: 'online',
    service: 'DevPulse Analytics API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
};
app.get('/api/health', healthHandler);
app.get('/health', healthHandler);
app.get('/', healthHandler);

// API Routes mounted on both /api/* and root /* for bulletproof frontend compatibility
app.use('/api/auth', authRoutes);
app.use('/auth', authRoutes);

app.use('/api/repos', repoRoutes);
app.use('/repos', repoRoutes);

app.use('/api/analytics', analyticsRoutes);
app.use('/analytics', analyticsRoutes);

app.use('/api/contributors', contributorRoutes);
app.use('/contributors', contributorRoutes);

app.use('/api/reports', reportRoutes);
app.use('/reports', reportRoutes);

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.originalUrl} not found`,
  });
});

// Global Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 DevPulse API server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
  console.log(`=========================================`);
});
