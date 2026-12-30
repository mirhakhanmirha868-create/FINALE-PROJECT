
import User from "../models/User.js";

// Get My Profile
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("department", "name");

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update My Profile
export const updateMyProfile = async (req, res) => {
  try {
    const { fullName, designation } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { fullName, designation },
      { new: true, runValidators: true }
    )
      .select("-password")
      .populate("department", "name");

    res.status(200).json({
      message: "Profile updated successfully",
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
