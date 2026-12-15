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
  // Your implementation here...
}

/**
 * TODO 2: Implement getActivityById(req, res)
 *  - Parse `Number(req.params.id)` and find the matching record in the loaded list.
 *  - If not found, return HTTP 404 with `{ error: "Activity not found" }`.
 *  - Otherwise return HTTP 200 with `{ data: activity }`.
 */
export async function getActivityById(req, res) {
  // Your implementation here...
}

/**
 * TODO 3: Implement createActivity(req, res)
 *  - Validate `title` (non-empty string), `category` (non-empty string), and `seats` (number > 0).
 *  - If invalid, return HTTP 400 with `{ error: "Validation failed: title, category, and positive seats required" }`.
 *  - Load current list, append new record with auto-incremented `id`, await `saveActivities(list)`,
 *    and return HTTP 201 with `{ message: "Activity created", data: newActivity }`.
 */
export async function createActivity(req, res) {
  // Your implementation here...
}
