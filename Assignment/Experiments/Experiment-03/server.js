const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Experiment": "Experiment-03"
  });

  res.end("Hello World");
});

server.listen(3001, () => {
  console.log("HTTP server running at http://localhost:3001");
});
