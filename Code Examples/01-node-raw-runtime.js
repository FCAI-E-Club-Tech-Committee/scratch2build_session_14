import http from "node:http";

const PORT = 8000;

console.log(`[Runtime Info] Node ${process.version} | PID: ${process.pid} | CWD: ${process.cwd()}`);

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/api/runtime") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        runtime: "Node.js Raw HTTP",
        nodeVersion: process.version,
        uptimeSeconds: Math.floor(process.uptime()),
        port: PORT,
      })
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found in raw http server" }));
});

server.listen(PORT, () => {
  console.log(`[Demo 1: Raw Node HTTP] Listening on http://localhost:${PORT}/api/runtime`);
});
