/**
 * Express app: routes and middleware.
 *
 * This file creates the app without starting a listener:
 * - Locally, server.js imports the app and starts the server.
 * - On Vercel, api/index.js imports the app for the function handler.
 */

import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import solveRouter from './routes/solve.js';
import solutionsRouter from './routes/solutions.js';

// Resolve client/dist relative to server/src/app.js.
const here = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.join(here, '../../client/dist');

const app = express();

/* ------------------------------------------------------------------
 * MIDDLEWARE
 * ------------------------------------------------------------------ */

// Allow cross-origin requests, such as the frontend and API running
// on different ports during development.
app.use(cors());

// Parse JSON request bodies, with a size limit of 200 KB.
app.use(express.json({ limit: '200kb' }));

/* ------------------------------------------------------------------
 * ROUTES
 * ------------------------------------------------------------------ */

// Health endpoint for checking that the API is running.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use('/api', solveRouter);               // /api/algorithms, /api/solve
app.use('/api/solutions', solutionsRouter); // /api/solutions, /api/solutions/:id

/* ------------------------------------------------------------------
 * STATIC FILES
 *
 * Serve the built React app when client/dist exists. The SPA fallback
 * supports deep links while leaving API routes to the API handlers.
 * ------------------------------------------------------------------ */
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next(); // Skip API routes
    res.sendFile(path.join(clientDist, 'index.html')); // SPA deep links
  });
}

/* ------------------------------------------------------------------
 * ERROR HANDLER
 *
 * Express recognizes the four-argument function as error middleware.
 * Return errors to the frontend in a consistent JSON format.
 * ------------------------------------------------------------------ */
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err); // Log server errors
  res.status(status).json({ error: err.message || 'Something went wrong.' });
});

export default app;