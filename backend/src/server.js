const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const internshipRoutes = require('./routes/internshipRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

dotenv.config();

/**
 * Creates and configures the Express application without starting the HTTP listener.
 */
function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests without an Origin header (e.g. curl, Postman, server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} is not allowed by CORS.`));
      },
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );

  app.use(express.json({ limit: '1mb' }));

  // Lightweight health check endpoint
  app.get('/api/health', (req, res) => {
    const dbStates = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };

    const dbStatus = dbStates[mongoose.connection.readyState] || 'unknown';
    const isHealthy = mongoose.connection.readyState === 1;

    return res.status(isHealthy ? 200 : 503).json({
      success: isHealthy,
      service: 'InternTrack API',
      database: dbStatus,
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/internships', internshipRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

/**
 * Connects to MongoDB and starts listening for incoming HTTP requests.
 */
async function startServer() {
  const PORT = Number(process.env.PORT) || 5000;

  try {
    await connectDB();
    const app = createApp();

    const server = app.listen(PORT, () => {
      console.log(`InternTrack API running on http://localhost:${PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`\n${signal} received. Closing server and database connection...`);
      server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    console.error('Failed to start InternTrack backend:', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { createApp, startServer };
