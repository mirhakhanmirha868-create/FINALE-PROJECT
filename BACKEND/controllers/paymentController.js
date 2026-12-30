
import Payment from "../models/Payment.js";
import Payroll from "../models/Payroll.js";

// Create Payment Record
export const createPayment = async (req, res) => {
  try {
    const { payroll } = req.body;

    const salary = await Payroll.findById(payroll);

    if (!salary) {
      return res.status(404).json({
        message: "Payroll record not found"
      });
    }

    if (salary.paymentStatus === "Paid") {
      return res.status(400).json({
        message: "Salary already paid"
      });
    }

    const payment = await Payment.create({
      employee: salary.employee,
      payroll: salary._id,
      amount: salary.netSalary,
      paymentMethod: "Manual",
      status: "Pending"
    });

    res.status(201).json({
      message: "Payment record created",
      payment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Payments
export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("employee", "fullName email")
      .populate("payroll");

    res.status(200).json({ payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get My Payments
export const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({
      employee: req.user._id
    }).populate("payroll");

    res.status(200).json({ payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Complete Manual Payment
export const completePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        message: "Payment not found"
      });
    }

    if (payment.status !== "Pending") {
      return res.status(400).json({
        message: "Payment already processed"
      });
    }

    payment.status = "Completed";
    payment.paidAt = new Date();

    await payment.save();

    await Payroll.findByIdAndUpdate(payment.payroll, {
      paymentStatus: "Paid"
    });

    res.status(200).json({
      message: "Payment completed",
      payment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
