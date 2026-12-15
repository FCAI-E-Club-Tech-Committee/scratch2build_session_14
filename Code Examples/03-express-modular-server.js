import express from "express";
import workshopRoutes from "./routes/workshopRoutes.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use("/api/workshops", workshopRoutes);

app.use((err, req, res, next) => {
  console.error("[Reference Server Error]:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`[Demo 3] Modular Express API running at http://localhost:${PORT}`);
});