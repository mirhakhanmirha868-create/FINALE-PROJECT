
import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Create Employee
export const createEmployee = async (req, res) => {
  try {
    const { fullName, email, password, designation, department } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = await User.create({
      fullName,
      email,
      password: hashedPassword,
      designation,
      department: department || null,
      role: "employee"
    });

    res.status(201).json({
      message: "Employee created successfully",
      employee: {
        id: employee._id,
        fullName: employee.fullName,
        email: employee.email,
        role: employee.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Employees
export const getEmployees = async (req, res) => {
  try {
    const employees = await User.find({ role: "employee" })
      .select("-password")
      .populate("department", "name");

    res.status(200).json({ success: true, employees });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Employee
export const getEmployee = async (req, res) => {
  try {
    const employee = await User.findOne({
      _id: req.params.id,
      role: "employee"
    })
      .select("-password")
      .populate("department", "name");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Employee
export const updateEmployee = async (req, res) => {
  try {
    const { fullName, email, designation, department } = req.body;

    const employee = await User.findOneAndUpdate(
      { _id: req.params.id, role: "employee" },
      { fullName, email, designation, department },
      { new: true, runValidators: true }
    ).select("-password");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      employee
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Employee
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await User.findOneAndDelete({
      _id: req.params.id,
      role: "employee"
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
      message: "Employee deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
