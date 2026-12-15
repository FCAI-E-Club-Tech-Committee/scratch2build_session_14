import express from "express";
import activityRoutes from "./routes/activityRoutes.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use("/api/activities", activityRoutes);

app.listen(PORT, () => {
  console.log(`[Block 1 Server] Running on http://localhost:${PORT}/api/activities`);
});
