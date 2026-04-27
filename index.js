require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes         = require('./routes/auth');
const userRoutes         = require('./routes/users');
const cropRoutes         = require('./routes/crops');
const auctionRoutes      = require('./routes/auctions');
const orderRoutes        = require('./routes/orders');
const notificationRoutes = require('./routes/notifications');
const adminRoutes        = require('./routes/admin');

const app = express();

// ──────────────────────────────────────────
// Middlewares
// ──────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ──────────────────────────────────────────
// Health check
// ──────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ success: true, message: '🌾 OnlyFarmer API is running.' });
});

// ──────────────────────────────────────────
// Routes
// ──────────────────────────────────────────
app.use('/api/auth',          authRoutes);
app.use('/api/users',         userRoutes);
app.use('/api/crops',         cropRoutes);
app.use('/api/auctions',      auctionRoutes);
app.use('/api/orders',        orderRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin',         adminRoutes);

// ──────────────────────────────────────────
// 404 handler
// ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found.` });
});

// ──────────────────────────────────────────
// Global error handler
// ──────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error.', error: err.message });
});

const { startEngine } = require('./services/auctionEngine');

// ──────────────────────────────────────────
// Start server
// ──────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 OnlyFarmer API running on http://localhost:${PORT}`);
  
  // Start the background auction engine
  startEngine();
});
