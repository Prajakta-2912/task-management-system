const Comment = require("../models/Comment");

// Add Comment
const addComment = async (req, res) => {
  try {
    const { text, task } = req.body;

    const comment = await Comment.create({
      text,
      task,
      user: req.user,
    });

    res.status(201).json(comment);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Comments By Task
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      task: req.params.taskId,
    }).populate("user", "name");

    res.json(comments);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addComment,
  getComments,
};