
import Performance from "../models/Performance.js";

// Admin submits a review
export const createReview = async (req, res) => {
  try {
    const { employee, rating, feedback } = req.body;

    if (!employee || !rating || !feedback) {
      return res.status(400).json({
        message: "Employee, rating and feedback are required"
      });
    }

    const review = await Performance.create({
      employee,
      reviewer: req.user._id,
      rating,
      feedback
    });

    res.status(201).json({
      message: "Performance review created",
      review
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all reviews
export const getReviews = async (req, res) => {
  try {
    const reviews = await Performance.find()
      .populate("employee", "fullName email")
      .populate("reviewer", "fullName");

    res.status(200).json({ reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Performance analytics
export const getPerformanceAnalytics = async (req, res) => {
  try {
    const analytics = await Performance.aggregate([
      {
        $group: {
          _id: "$employee",
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "employee"
        }
      },
      { $unwind: "$employee" },
      {
        $project: {
          _id: 0,
          employeeName: "$employee.fullName",
          averageRating: { $round: ["$averageRating", 2] },
          totalReviews: 1
        }
      }
    ]);

    res.status(200).json({ analytics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
