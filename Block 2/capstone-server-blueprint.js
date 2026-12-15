/**
 * Block 2 — Track B: Squad Capstone Backend Core Blueprint
 * Copy into `squad-[name]-capstone/server/src/server.js` and wire your squad's
 * routes (`server/src/routes/`) and controllers (`server/src/controllers/`).
 */

import express from "express";

const app = express();
const PORT = process.env.PORT || 8000;

// Built-in JSON body parser
app.use(express.json());

// Request telemetry middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`,
    );
  });
  next();
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "capstone-backend",
    timestamp: new Date().toISOString(),
  });
});

// TODO: Mount your squad's domain routes from server/src/routes/
// import resourceRoutes from "./routes/resourceRoutes.js";
// app.use("/api/resources", resourceRoutes);

// Centralized 404 handler for unknown API routes
app.use((req, res) => {
  res
    .status(404)
    .json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`[Capstone Server] Listening on http://localhost:${PORT}`);
});
