const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

const server = http.createServer((req, res) => {

    // HOME ROUTE
    if (req.url === "/home") {

        fs.readFile(path.join(__dirname, "pages", "home.html"), (err, data) => {

            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }

        });

    }

    // ABOUT ROUTE
    else if (req.url === "/about") {

        fs.readFile(path.join(__dirname, "pages", "about.html"), (err, data) => {

            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }

        });

    }

    // CONTACT ROUTE
    else if (req.url === "/contact") {

        fs.readFile(path.join(__dirname, "pages", "contact.html"), (err, data) => {

            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }

        });

    }

    // CSS FILE
    else if (req.url === "/style.css") {

        fs.readFile(path.join(__dirname, "pages", "style.css"), (err, data) => {

            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("CSS File Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/css" });
                res.end(data);
            }

        });

    }

    // 404 PAGE
    else {

        fs.readFile(path.join(__dirname, "pages", "404.html"), (err, data) => {

            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(data);

        });

    }

});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});