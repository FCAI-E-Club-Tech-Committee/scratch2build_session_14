import { Router } from "express";
import {
  getAllActivities,
  getActivityById,
  createActivity,
} from "../controllers/activityController.js";

const router = Router();

router.get("/", getAllActivities);
router.get("/:id", getActivityById);
router.post("/", createActivity);

export default router;
