
import express from "express";

import {
  createTask,
  getTasks,
  getMyTasks,
  updateTaskStatus
} from "../controllers/taskController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin routes
router.post("/", protect, authorize("admin"), createTask);
router.get("/", protect, authorize("admin"), getTasks);

// Employee routes
router.get("/my-tasks", protect, getMyTasks);
router.put("/:id/status", protect, updateTaskStatus);

export default router;
