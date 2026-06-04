const Project = require("../models/Project");
const createProject = async (req, res) => {

  try {

    const { title, description } = req.body;

    const project = await Project.create({
      title,
      description,
      createdBy: req.user,
      members: [req.user],
    });

    res.status(201).json(project);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};
const getProjects = async (req, res) => {

  try {

    const projects = await Project.find({
      members: req.user,
    }).populate("members", "name email")

    res.status(200).json(projects);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


const removeMember = async (req, res) => {
  try {
    const { userId } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    project.members = project.members.filter(
      (m) => m.toString() !== userId
    );

    await project.save();

    res.status(200).json({
      message: "Member removed successfully",
      project,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const addMember = async (req, res) => {

  try {

    const { userId } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    if (!project.members.includes(userId)) {
      project.members.push(userId);
    }

    await project.save();

    res.status(200).json({
      message: "Member added successfully",
      project,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};
module.exports = {
  createProject,
  getProjects,
  addMember,
  removeMember,
};