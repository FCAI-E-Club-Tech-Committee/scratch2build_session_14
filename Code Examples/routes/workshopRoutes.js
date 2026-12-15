import { Router } from "express";
import { getAllWorkshops, createWorkshop } from "../controllers/workshopController.js";

const router = Router();

router.get("/", getAllWorkshops);
router.post("/", createWorkshop);

export default router;
