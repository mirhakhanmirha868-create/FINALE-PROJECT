
import express from "express";

import {
  createPayroll,
  getPayrolls,
  updatePayrollStatus
} from "../controllers/payrollController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin only
router.use(protect, authorize("admin"));

router.post("/", createPayroll);
router.get("/", getPayrolls);
router.put("/:id/status", updatePayrollStatus);

export default router;
