import { readFile, writeFile } from "node:fs/promises";

const DATA_FILE = new URL("../data/activities.json", import.meta.url);

async function loadActivities() {
  return JSON.parse(await readFile(DATA_FILE, "utf-8"));
}

async function saveActivities(activities) {
  await writeFile(DATA_FILE, JSON.stringify(activities, null, 2), "utf-8");
}

/**
 * TODO 1: Implement getAllActivities(req, res)
 *  - Load activities with `await loadActivities()` inside try/catch.
 *  - Optional bonus: filter by `req.query.category` if provided (case-insensitive).
 *  - Return HTTP 200 with `{ count: list.length, data: list }`.
 */
export async function getAllActivities(req, res) {
  try{
    let list = await loadActivities();
    if (req.query.category){
      const targetCategory = String(req.query.category).trim().toLowerCase();
      list = list.filter((item) => String(item.category || "").toLowerCase() === targetCategory);
    }
    return res.status(200).json({ count: list.length, data: list });
  } catch(err) {
    return res.status(500).json({error: "Failed to load activities",});
  }
}

/**
 * TODO 2: Implement getActivityById(req, res)
 *  - Parse `Number(req.params.id)` and find the matching record in the loaded list.
 *  - If not found, return HTTP 404 with `{ error: "Activity not found" }`.
 *  - Otherwise return HTTP 200 with `{ data: activity }`.
 */
export async function getActivityById(req, res) {
  const id = Number(req.params.id);
  const list = await loadActivities();
  const activity = list.find((item)=> Number(item.id === id));

  if (!activity){
    return res.status(404).json({error: "Activity Not Found",});
  }
  return res.status(200).json({ data: activity });
}

/**
 * TODO 3: Implement createActivity(req, res)
 *  - Validate `title` (non-empty string), `category` (non-empty string), and `seats` (number > 0).
 *  - If invalid, return HTTP 400 with `{ error: "Validation failed: title, category, and positive seats required" }`.
 *  - Load current list, append new record with auto-incremented `id`, await `saveActivities(list)`,
 *    and return HTTP 201 with `{ message: "Activity created", data: newActivity }`.
 */
export async function createActivity(req, res) {
  const { title, room, seats } = req.body || {};

  if (!title || typeof title !== "string" || !room || typeof room !== "string" || typeof seats !== "number" || seats <= 0) {
    return res.status(400).json({
      error: "Validation failed: title, category, and positive seats required",
    });
  }

  try {
    const list = await loadWorkshops();
    const nextId = list.length > 0 ? Math.max(...workshops.map((w) => w.id)) + 1 : 1;
    const newWorkshop = { id: nextId, title: title.trim(), room: room.trim(), seats };

    list.push(newWorkshop);
    await saveActivities(list);

    return res.status(201).json({
      message: "Activity created",
      data: newActivity,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to persist list" });
  }
}