const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  console.log(`Incoming request: ${req.url}`); // Log incoming requests

  // Helper to serve files
  const serveFile = (filePath, contentType, statusCode = 200) => {
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server Error');
      } else {
        res.writeHead(statusCode, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  };

  // Routing
  if (req.url === '/' || req.url === '/index.html') {
    serveFile(path.join(__dirname, 'index.html'), 'text/html');
  } else if (req.url === '/about') {
    serveFile(path.join(__dirname, 'about.html'), 'text/html');
  } else if (req.url === '/contact') {
    serveFile(path.join(__dirname, 'contact.html'), 'text/html');
  } else if (req.url === '/style.css') {
    serveFile(path.join(__dirname, 'style.css'), 'text/css');
  } else {
    // 404 Page
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - Page Not Found</h1>');
  }
});

// Start server
const PORT = 3000;
server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
