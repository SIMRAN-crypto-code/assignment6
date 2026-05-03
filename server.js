// Import required modules
const http = require('http');
const fs = require('fs');
const path = require('path');

// Define port number
const PORT = 3000;

// Function to serve HTML files
const serveFile = (filePath, contentType, response, statusCode = 200) => {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // If file not found, serve 404 page
            fs.readFile(path.join(__dirname, 'pages', '404.html'), (error, notFoundData) => {
                response.writeHead(404, { 'Content-Type': 'text/html' });
                response.end(notFoundData);
            });
        } else {
            response.writeHead(statusCode, { 'Content-Type': contentType });
            response.end(data);
        }
    });
};

// Create server
const server = http.createServer((req, res) => {

    console.log(`Request URL: ${req.url}`);

    // Serve CSS file
    if (req.url === '/style.css') {
        const cssPath = path.join(__dirname, 'public', 'style.css');
        serveFile(cssPath, 'text/css', res);
    }

    // Routing
    else if (req.url === '/' || req.url === '/home') {
        const homePath = path.join(__dirname, 'pages', 'home.html');
        serveFile(homePath, 'text/html', res);
    }

    else if (req.url === '/about') {
        const aboutPath = path.join(__dirname, 'pages', 'about.html');
        serveFile(aboutPath, 'text/html', res);
    }

    else if (req.url === '/contact') {
        const contactPath = path.join(__dirname, 'pages', 'contact.html');
        serveFile(contactPath, 'text/html', res);
    }

    // Invalid route
    else {
        const notFoundPath = path.join(__dirname, 'pages', '404.html');
        serveFile(notFoundPath, 'text/html', res, 404);
    }
});

// Start server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});