
import Task from "../models/Task.js";

// Admin creates a task
export const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, dueDate, priority } = req.body;

    if (!title || !assignedTo || !dueDate) {
      return res.status(400).json({
        message: "Title, employee and due date are required"
      });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo,
      dueDate,
      priority,
      assignedBy: req.user._id
    });

    res.status(201).json({
      message: "Task assigned successfully",
      task
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin sees all tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "fullName email")
      .populate("assignedBy", "fullName");

    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Employee sees own tasks
export const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.user._id
    }).populate("assignedBy", "fullName");

    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Employee updates own task status
export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "In Progress", "Completed"].includes(status)) {
      return res.status(400).json({
        message: "Invalid task status"
      });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, assignedTo: req.user._id },
      { status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task status updated",
      task
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
