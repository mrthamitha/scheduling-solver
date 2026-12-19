/**
 * Vercel Function entry point.
 *
 * The rewrite in vercel.json sends API requests here. The handler
 * reconstructs the API path from the "path" query parameter and
 * passes the request to the Express app.
 */

import app from '../server/src/app.js';

export default function handler(req, res) {
    const url = new URL(req.url, 'http://localhost'); // Parse the rewritten URL
  const rest = url.searchParams.get('path');

  if (rest) {
        url.searchParams.delete('path'); // Remove the path parameter from the query string
    const query = url.searchParams.toString();
    req.url = `/api/${rest}${query ? `?${query}` : ''}`;
  }

    return app(req, res); // Pass the request to Express
}