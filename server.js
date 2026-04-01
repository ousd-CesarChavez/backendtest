const http = require('http');

const PORT = process.env.PORT || 3000;

let messages = [];

// Reset at midnight
function scheduleReset() {
  const now = new Date();

  const nextMidnight = new Date();
  nextMidnight.setHours(24, 0, 0, 0);

  const timeUntilMidnight = nextMidnight - now;

  setTimeout(() => {
    messages = [];
    console.log("Messages reset at midnight!");

    scheduleReset();
  }, timeUntilMidnight);
}

scheduleReset();

const server = http.createServer((req, res) => {
  const url = req.url;

  // Home
  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Server running!');
    return;
  }

  // Send message
  if (url.startsWith('/sendMessage=')) {
    const message = decodeURIComponent(url.split('=')[1]);

    messages.push(message);
    console.log('New message:', message);

    // 🔥 RESET IF 10 MESSAGES
    if (messages.length >= 10) {
      console.log("Reached 10 messages. Resetting...");
      messages = [];
    }

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Message saved');
    return;
  }

  // Get messages
  if (url === '/messages') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    const formatted = messages.map(m => "MESSAGE," + m).join('\n');
    res.end(formatted);
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});