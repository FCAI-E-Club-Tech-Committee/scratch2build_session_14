import { readFile, writeFile } from "node:fs/promises";

const WORKSHOPS_FILE = new URL("./data/workshops.json", import.meta.url);

async function demoFileStorage() {
  console.log("1. Dispatching async readFile() to libuv thread pool...");
  const raw = await readFile(WORKSHOPS_FILE, "utf-8");
  const workshops = JSON.parse(raw);
  console.log(`2. Loaded ${workshops.length} persisted workshop(s) from disk.`);

  const nextId = workshops.length > 0 ? Math.max(...workshops.map((w) => w.id)) + 1 : 1;
  workshops.push({
    id: nextId,
    title: "Async File I/O",
    room: "Hall 9",
    seats: 50,
  });

  await writeFile(WORKSHOPS_FILE, JSON.stringify(workshops, null, 2), "utf-8");
  console.log("3. Persisted updated array to reference/data/workshops.json without blocking!");
}

demoFileStorage();
