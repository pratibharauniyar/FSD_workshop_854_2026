const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // 1. GET / - Return plain text greeting with 200 status code
  if (method === 'GET' && url === '/') {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.writeHead(200);
    res.end('Welcome to the Node.js Static File & Custom Header Server!\n');
    return;
  }

  // 2. GET /about - Return simple HTML page with custom headers
  if (method === 'GET' && url === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'max-age=3600',
      'X-Custom-Header': 'Assignment-3-NodeJS'
    });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>About - Node.js HTTP Server</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; background: #f4f6f8; color: #1e293b; }
          .card { background: #fff; padding: 24px; border-radius: 10px; max-width: 600px; margin: auto; box-shadow: 0 4px 10px rgba(0,0,0,0.08); }
          h1 { color: #2563eb; margin-top: 0; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>About This Server</h1>
          <p>This page is served using Node.js's built-in <code>http.createServer()</code> module with custom HTTP headers.</p>
          <p><strong>Headers included:</strong> Content-Type, Cache-Control, and X-Custom-Header.</p>
        </div>
      </body>
      </html>
    `);
    return;
  }

  // 3. GET /info - Return server & request metadata in JSON
  if (method === 'GET' && url === '/info') {
    const info = {
      server: 'Node.js Built-in HTTP Server',
      nodeVersion: process.version,
      port: PORT,
      timestamp: new Date().toISOString(),
      request: {
        method: req.method,
        url: req.url,
        host: req.headers.host,
        userAgent: req.headers['user-agent']
      }
    };

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify(info, null, 2));
    return;
  }

  // 4. ANY /* - Return 404 Not Found with error message
  res.writeHead(404, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store'
  });
  res.end(
    JSON.stringify({
      statusCode: 404,
      error: 'Not Found',
      message: `Route '${method} ${url}' does not exist on this server.`
    })
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});