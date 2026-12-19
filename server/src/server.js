/**
 * Local server entry point.
 *
 * Imports the Express app and starts listening on a port.
 * On Vercel, api/index.js imports the app instead.
 */

import app from './app.js';

const port = process.env.PORT ?? 4000; // Use the provided port, or default to 4000.
app.listen(port, () => {
  console.log(`✅ API listening on http://localhost:${port}`);
  console.log(`   try: http://localhost:${port}/api/health`);
});