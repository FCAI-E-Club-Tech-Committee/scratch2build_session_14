import express from "express";
import { readFile, writeFile } from "node:fs/promises";
import { requestLogger } from "./loggerMiddleware.js";

const app = express();
const PORT = 8000;
const DATA_FILE = new URL("./data/activities.json", import.meta.url);

async function loadActivities() {
  return JSON.parse(await readFile(DATA_FILE, "utf-8"));
}

async function saveActivities(activities) {
  await writeFile(DATA_FILE, JSON.stringify(activities, null, 2), "utf-8");
}

app.use(express.json());

// TODO 1: Mount requestLogger above all routes
// app.use(requestLogger);

app.get("/api/activities", async (req, res) => {
  try {
    const list = await loadActivities();

    return res.status(200).json({
      count: list.length,
      data: list
    });

  } catch (err) {
    return res.status(500).json({
      error: "Failed to read activities storage"
    });
  }
});

/**
 * TODO 2: Implement PATCH /api/activities/:id/seats
 *  - Parse `Number(req.params.id)` and validate `req.body.seats` (positive number).
 *  - Find the matching activity; return 404 `{ error: "Activity not found" }` if missing.
 *  - Update `activity.seats`, persist with `await saveActivities(list)`, and return 200 `{ message: "Seats updated", data: activity }`.
 */
app.patch("/api/activities/:id/seats", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { seats } = req.body;

    // Validate seats
    if (typeof seats !== "number" || seats <= 0) {
      return res.status(400).json({
        error: "Positive seats number required"
      });
    }

    const list = await loadActivities();

    // Find activity
    const activity = list.find((item) => item.id === id);

    if (!activity) {
      return res.status(404).json({
        error: "Activity not found"
      });
    }

    // Update seats
    activity.seats = seats;

    // Save changes
    await saveActivities(list);

    return res.status(200).json({
      message: "Seats updated",
      data: activity
    });

  } catch (err) {
    return res.status(500).json({
      error: "Failed to update seats"
    });
  }
});

/**
 * TODO 3: Implement DELETE /api/activities/:id
 *  - Parse `Number(req.params.id)` and find the matching activity index.
 *  - Return 404 `{ error: "Activity not found" }` if missing.
 *  - Remove the item from the list, persist with `await saveActivities(list)`,
 *    and return 200 `{ message: "Activity deleted", data: deletedItem }`.
 */
app.delete("/api/activities/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const list = await loadActivities();

    // Find activity index
    const index = list.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({
        error: "Activity not found"
      });
    }

    // Remove activity
    const deletedItem = list.splice(index, 1)[0];

    // Save changes
    await saveActivities(list);

    return res.status(200).json({
      message: "Activity deleted",
      data: deletedItem
    });

  } catch (err) {
    return res.status(500).json({
      error: "Failed to delete activity"
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `[Block 2 Server] Running on http://localhost:${PORT}/api/activities`,
  );
});
