const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  addTask,
  getTasks,
  deleteTask,
  updateTask
} = require("../controllers/taskController");
router.post("/", authMiddleware, addTask);
router.get("/:userId", authMiddleware, getTasks);
router.delete("/:id", authMiddleware, deleteTask);
router.put("/:id", authMiddleware, updateTask);
module.exports = router;