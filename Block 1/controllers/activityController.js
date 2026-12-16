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
 */
export async function getAllActivities(req, res) {
  try {
    let list = await loadActivities();
    if (req.query.category) {
      const targetCategory = String(req.query.category).trim().toLowerCase();
      list = list.filter(
        (item) => String(item.category || "").toLowerCase() === targetCategory
      );
    }
    return res.status(200).json({ count: list.length, data: list });
  } catch (err) {
    return res.status(500).json({ error: "Failed to load activities" });
  }
}

/**
 * TODO 2: Implement getActivityById(req, res)
 */
export async function getActivityById(req, res) {
  try {
    const id = Number(req.params.id);
    const list = await loadActivities();
    const activity = list.find((item) => Number(item.id) === id);

    if (!activity) {
      return res.status(404).json({ error: "Activity not found" });
    }
    return res.status(200).json({ data: activity });
  } catch (err) {
    return res.status(500).json({ error: "Failed to load activity" });
  }
}

/**
 * TODO 3: Implement createActivity(req, res)
 */
export async function createActivity(req, res) {
  const { title, category, seats } = req.body || {};

  if (
    !title ||
    typeof title !== "string" ||
    !title.trim() ||
    !category ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof seats !== "number" ||
    seats <= 0
  ) {
    return res.status(400).json({
      error: "Validation failed: title, category, and positive seats required",
    });
  }

  try {
    const list = await loadActivities();
    const nextId =
      list.length > 0 ? Math.max(...list.map((item) => item.id)) + 1 : 1;
    const newActivity = {
      id: nextId,
      title: title.trim(),
      category: category.trim(),
      seats,
    };

    list.push(newActivity);
    await saveActivities(list);

    return res.status(201).json({
      message: "Activity created",
      data: newActivity,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to persist list" });
  }
}