const http = require('http');

// Use Render's port or fallback to 3000 for local testing
const PORT = process.env.PORT || 3000;

// Store messages as objects instead of just text
// Example: { type: "ME", text: "hello" }
let messages = [];

const server = http.createServer((req, res) => {
  const url = req.url;

  // Root route to check if server is running
  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Server running');
    return;
  }

  // Route for normal user messages
  if (url.startsWith('/sendMessagefromMe=')) {
    const message = decodeURIComponent(url.split('=')[1] || '');

    if (!message) {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Empty message');
      return;
    }

    // Store message with type "ME"
    messages.push({ type: "ME", text: message });
    console.log('Message from ME:', message);

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Message saved');
    return;
  }

  // Route for admin messages
  if (url.startsWith('/sendMessagefromAdmin=')) {
    const message = decodeURIComponent(url.split('=')[1] || '');

    if (!message) {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Empty message');
      return;
    }

    // Store message with type "ADMIN"
    messages.push({ type: "ADMIN", text: message });
    console.log('Message from ADMIN:', message);

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Message saved');
    return;
  }

  // Route to get all messages
  if (url === '/messages') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Format based on type
    const formatted = messages.map(m => {
      if (m.type === "ME") {
        return "MESSAGEFROMME," + m.text;
      } else if (m.type === "ADMIN") {
        return "MESSAGEFROMADMIN," + m.text;
      }
    }).join('\n');

    res.end(formatted);
    return;
  }

  // Fallback for unknown routes
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

// Start server
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
