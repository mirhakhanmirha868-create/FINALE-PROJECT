
import express from "express";

import {
  createReview,
  getReviews,
  getPerformanceAnalytics
} from "../controllers/performanceController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorize("admin"), createReview);
router.get("/", protect, authorize("admin"), getReviews);
router.get("/analytics", protect, authorize("admin"), getPerformanceAnalytics);

export default router;
