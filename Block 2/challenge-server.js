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
app.use(requestLogger);
app.get("/api/activities", async (req, res) => {
  try {

    const list = await loadActivities();
     
    return res.status(200).json({ count: list.length, data: list });
  } catch (err) {
    return res.status(500).json({ error: "Failed to read activities storage" });
  }
});

/**
 * TODO 2: Implement PATCH /api/activities/:id/seats
 *  - Parse `Number(req.params.id)` and validate `req.body.seats` (positive number).
 *  - Find the matching activity; return 404 `{ error: "Activity not found" }` if missing.
 *  - Update `activity.seats`, persist with `await saveActivities(list)`, and return 200 `{ message: "Seats updated", data: activity }`.
 */
app.patch("/api/activities/:id/seats", async (req, res) => {
  // Your implementation here...
  try{
    const id =Number(req.params.id);
    const seats=req.body.seats;
    if(seats <=0){
      res.status(404).json({ error: "Activity not found" })
     }
     const data= await loadActivities();
     const activity=data.find((item)=>{
      if(item.id==id){
        item.seats=seats;
        return true;
      }
      return false;
     });
     if(!activity){
      res.status(404).json({ error: "Activity not found" });
     }
    
     const saved= await saveActivities(data);
     res.status(200).json({ message: "Seats updated", data: activity });
  }
  catch(error){
  res.status(501).json({ error: "Not implemented yet" });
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
  // Your implementation here...
  try{
    const id=Number(req.params.id);
    const data= await loadActivities();
    const index= data.findIndex((item)=>{return item.id==id});
    if(!index){ res.status(404).json({ error: "Activity not found" });}
    const deletedItem=data.splice(index,1);
    const saved= await saveActivities(data);
    res.status(200).json({ message: "Activity deleted", data: deletedItem });
  }
  catch(error){
  res.status(501).json({ error: "Not implemented yet" });
  }
});

app.listen(PORT, () => {
  console.log(
    `[Block 2 Server] Running on http://localhost:${PORT}/api/activities`,
  );
});
