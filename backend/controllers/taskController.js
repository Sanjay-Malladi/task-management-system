const db = require("../config/db");

// ADD TASK
exports.addTask = (req, res) => {
  const user_id = req.user.id; // from JWT

  const {
    title,
    description,
    task_date,
    task_time,
    category,
    priority,
    status
  } = req.body;

  const sql = `
    INSERT INTO tasks 
    (user_id, title, description, task_date, task_time, category, priority, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [user_id, title, description, task_date, task_time, category, priority, status || "Pending"],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error adding task" });
      }
      res.json({ message: "Task Added Successfully" });
    }
  );
};

// GET TASKS (Secure)
exports.getTasks = (req, res) => {
  const user_id = req.user.id; // from JWT

  const sql = "SELECT * FROM tasks WHERE user_id = ?";

  db.query(sql, [user_id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching tasks" });
    }
    res.json(results);
  });
};

// DELETE TASK (Secure)
exports.deleteTask = (req, res) => {
  const { id } = req.params;
  const user_id = req.user.id;

  const sql = "DELETE FROM tasks WHERE id = ? AND user_id = ?";

  db.query(sql, [id, user_id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting task" });
    }
    res.json({ message: "Task Deleted Successfully" });
  });
};

// UPDATE TASK (Secure)
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const user_id = req.user.id;

  const sql = "UPDATE tasks SET status=? WHERE id=? AND user_id=?";

  db.query(sql, [status, id, user_id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Error updating task" });
    }
    res.json({ message: "Task Updated" });
  });
};