const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config({path: "./backend/.env"});
const connectDB = require("./config/db");
connectDB();
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");
const commentRoutes = require("./routes/commentRoutes");
const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/notifications", require("./routes/notificationRoutes"));
// test route
app.get("/", (req, res) => {
    res.send("Project Management API is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.get("/api/protected", protect, (req, res) => {

  res.json({
    message: "Protected Route Accessed ✅",
    userId: req.user,
  });

});