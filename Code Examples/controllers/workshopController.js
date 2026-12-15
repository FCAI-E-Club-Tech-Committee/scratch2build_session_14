import { readFile, writeFile } from "node:fs/promises";

const DATA_FILE = new URL("../data/workshops.json", import.meta.url);

async function loadWorkshops() {
  return JSON.parse(await readFile(DATA_FILE, "utf-8"));
}

async function saveWorkshops(workshops) {
  await writeFile(DATA_FILE, JSON.stringify(workshops, null, 2), "utf-8");
}

export async function getAllWorkshops(req, res) {
  try {
    const workshops = await loadWorkshops();
    return res.status(200).json({ count: workshops.length, data: workshops });
  } catch (err) {
    return res.status(500).json({ error: "Failed to read workshops storage" });
  }
}

export async function createWorkshop(req, res) {
  const { title, room, seats } = req.body || {};

  if (!title || typeof title !== "string" || !room || typeof room !== "string" || typeof seats !== "number" || seats <= 0) {
    return res.status(400).json({
      error: "Validation failed: title, room, and positive seats required",
    });
  }

  try {
    const workshops = await loadWorkshops();
    const nextId = workshops.length > 0 ? Math.max(...workshops.map((w) => w.id)) + 1 : 1;
    const newWorkshop = { id: nextId, title: title.trim(), room: room.trim(), seats };

    workshops.push(newWorkshop);
    await saveWorkshops(workshops);

    return res.status(201).json({
      message: "Workshop persisted",
      data: newWorkshop,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to persist workshop" });
  }
}
