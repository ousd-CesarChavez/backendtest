const http = require('http');

// Use Render's port or fallback to 3000 for local testing
const PORT = process.env.PORT || 3000;

// In-memory message storage
let messages = [];

const server = http.createServer((req, res) => {
  const url = req.url;

  // Root route to check if server is running
  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Server running');
    return;
  }

  // Route to send a message
  if (url.startsWith('/sendMessage=')) {
    const message = decodeURIComponent(url.split('=')[1] || '');

    // Prevent empty messages
    if (!message) {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Empty message');
      return;
    }

    messages.push(message);
    console.log('New message:', message);
    

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Message saved');
    return;
  }

  // Route to get all messages
  if (url === '/messages') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Format messages as required by your app
    const formatted = messages.map(m => "MESSAGE," + m).join('\n');
    res.end(formatted);
    return;
  }

  // Fallback for unknown routes
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

// Start server on all network interfaces
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
