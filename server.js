const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // Serve index.html for all routes
    const filePath = path.join(__dirname, 'index.html');

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500);
            res.end('Error loading index.html');
            return;
        }

        res.writeHead(200, {
            'Content-Type': 'text/html',
            'Cache-Control': 'no-cache'
        });
        res.end(data);
    });
});

const PORT = process.env.PORT || 3002;
server.listen(PORT, () => {
    console.log(`BIM-FCS application running at http://localhost:${PORT}`);
    console.log('Open your browser and navigate to the URL above to access the application.');
});