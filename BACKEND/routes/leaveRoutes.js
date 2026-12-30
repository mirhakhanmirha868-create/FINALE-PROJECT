
import express from "express";

import {
  applyLeave,
  getLeaves,
  firstApproval,
  finalApproval,
  rejectLeave
} from "../controllers/leaveController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Employee can apply for leave
router.post("/", protect, applyLeave);

// Only Admin can manage approvals
router.get("/", protect, authorize("admin"), getLeaves);
router.put("/:id/first-approval", protect, authorize("admin"), firstApproval);
router.put("/:id/final-approval", protect, authorize("admin"), finalApproval);
router.put("/:id/reject", protect, authorize("admin"), rejectLeave);

export default router;
