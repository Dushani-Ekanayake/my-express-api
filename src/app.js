import express from 'express';
import apiRouter from './routes/index.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

// Standard middleware parser to accept JSON request payloads
app.use(express.json());

// Attach the central api router gateway under standard /api/v1 prefix
app.use('/api/v1', apiRouter);

// Base application status check
app.get('/', (req, res) => {
  res.json({ message: "Welcome to the production-ready ES Modules API boilerplate!" });
});

// 👇 ADD THIS NEW PIECE RIGHT HERE (Catch-all for 404 unhandled routes)
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error); // Sends this error straight down to your global error handler middleware
});

// The global catch-all error handling middleware (must always sit at the bottom)
app.use(errorHandler);

export default app;