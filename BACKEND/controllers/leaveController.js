
import Leave from "../models/Leave.js";

// Employee applies for leave
export const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        message: "End date cannot be before start date"
      });
    }

    const leave = await Leave.create({
      employee: req.user._id,
      leaveType,
      startDate,
      endDate,
      reason
    });

    res.status(201).json({
      message: "Leave application submitted",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin views all leave requests
export const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("employee", "fullName email")
      .populate("firstApprovedBy finalApprovedBy", "fullName");

    res.status(200).json({ leaves });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// First-level approval
export const firstApproval = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    if (leave.status !== "Pending" || leave.approvalLevel !== 1) {
      return res.status(400).json({ message: "Leave is not awaiting first approval" });
    }

    leave.firstApprovedBy = req.user._id;
    leave.approvalLevel = 2;

    await leave.save();

    res.status(200).json({
      message: "First approval completed. Waiting for final approval.",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Final approval
export const finalApproval = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    if (leave.status !== "Pending" || leave.approvalLevel !== 2) {
      return res.status(400).json({ message: "Leave is not awaiting final approval" });
    }

    leave.finalApprovedBy = req.user._id;
    leave.status = "Approved";

    await leave.save();

    res.status(200).json({
      message: "Leave finally approved",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject leave
export const rejectLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    if (leave.status !== "Pending") {
      return res.status(400).json({ message: "Leave is already processed" });
    }

    leave.status = "Rejected";
    await leave.save();

    res.status(200).json({
      message: "Leave rejected",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
