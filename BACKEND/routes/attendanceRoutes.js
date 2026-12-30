
import express from "express";

import {
  markAttendance,
  getAttendance,
  getMyAttendance
} from "../controllers/attendanceController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin routes
router.post("/", protect, authorize("admin"), markAttendance);
router.get("/", protect, authorize("admin"), getAttendance);

// Employee route
router.get("/my-attendance", protect, getMyAttendance);

export default router;
