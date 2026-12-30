
import express from "express";

import {
  createPayment,
  getPayments,
  getMyPayments,
  completePayment
} from "../controllers/paymentController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin Routes
router.post("/", protect, authorize("admin"), createPayment);
router.get("/", protect, authorize("admin"), getPayments);
router.put("/:id/complete", protect, authorize("admin"), completePayment);

// Employee Route
router.get("/my-payments", protect, getMyPayments);

export default router;
