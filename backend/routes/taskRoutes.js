const express = require("express");


const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const protect = require("../middleware/authMiddleware");
const router = express.Router();
const Task = require("../models/Task");


router.post("/", protect, createTask);

router.get("/", protect, async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignedTo","name email");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:projectId", protect, getTasks);

router.put("/:id", protect, updateTaskStatus);
router.delete("/:id", protect, deleteTask);

module.exports = router;