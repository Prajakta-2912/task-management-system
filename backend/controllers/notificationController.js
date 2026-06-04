const Notification = require("../models/Notification");

const createNotification = async (req, res) => {
  try {
    const { user, message } = req.body;

    const notification = await Notification.create({
      user,
      message,
    });

    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.user,
    }).sort({ createdAt: -1 });

    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createNotification, getNotifications };