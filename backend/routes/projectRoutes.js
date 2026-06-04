const express = require("express");

const {
  createProject,
  getProjects,
  addMember,
  removeMember,
} = require("../controllers/projectController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createProject);

router.get("/", protect, getProjects);
router.put("/:id/members", protect, addMember);
router.put("/:id/remove-member", protect, removeMember);
module.exports = router;