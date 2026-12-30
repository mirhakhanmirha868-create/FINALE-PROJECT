
import Attendance from "../models/Attendance.js";

// Mark Attendance (Admin)
export const markAttendance = async (req, res) => {
  try {
    const { employee, status } = req.body;

    if (!employee) {
      return res.status(400).json({
        message: "Employee ID is required"
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existing = await Attendance.findOne({
      employee,
      date: { $gte: today, $lt: tomorrow }
    });

    if (existing) {
      return res.status(400).json({
        message: "Attendance already marked today"
      });
    }

    const attendance = await Attendance.create({
      employee,
      status: status || "Present",
      checkIn: new Date()
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get All Attendance
export const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate("employee", "fullName email")
      .sort({ date: -1 });

    res.status(200).json({ attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Employee: Get Own Attendance
export const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      employee: req.user._id
    }).sort({ date: -1 });

    res.status(200).json({ attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
