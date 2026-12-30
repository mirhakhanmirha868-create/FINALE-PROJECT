
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    payroll: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payroll",
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    paymentMethod: {
      type: String,
      enum: ["Stripe", "PayPal", "Manual"],
      default: "Manual"
    },
    transactionId: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ["Pending", "Completed", "Failed"],
      default: "Pending"
    },
    paidAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
