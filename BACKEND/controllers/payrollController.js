
import Payroll from "../models/Payroll.js";

// Create Salary Record
export const createPayroll = async (req, res) => {
  try {
    const {
      employee,
      basicSalary,
      allowances = 0,
      deductions = 0,
      month
    } = req.body;

    if (!employee || basicSalary == null || !month) {
      return res.status(400).json({
        message: "Employee, basic salary and month are required"
      });
    }

    const netSalary = Number(basicSalary) +
      Number(allowances) - Number(deductions);

    if (netSalary < 0) {
      return res.status(400).json({
        message: "Deductions cannot exceed total salary"
      });
    }

    const payroll = await Payroll.create({
      employee,
      basicSalary,
      allowances,
      deductions,
      netSalary,
      month
    });

    res.status(201).json({
      message: "Payroll created successfully",
      payroll
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Payroll Records
export const getPayrolls = async (req, res) => {
  try {
    const payrolls = await Payroll.find()
      .populate("employee", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json({ payrolls });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Payment Status
export const updatePayrollStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    if (!["Pending", "Paid"].includes(paymentStatus)) {
      return res.status(400).json({
        message: "Invalid payment status"
      });
    }

    const payroll = await Payroll.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true, runValidators: true }
    );

    if (!payroll) {
      return res.status(404).json({
        message: "Payroll not found"
      });
    }

    res.status(200).json({
      message: "Payroll status updated",
      payroll
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
