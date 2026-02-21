import { useState } from "react"
import "../styles/AddTaskModal.css"
import { toast } from "react-toastify";
function AddTaskModal({ closeModal }) {

  const [taskName, setTaskName] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [category, setCategory] = useState("Work")
  const [priority, setPriority] = useState("Medium")

  const today = new Date().toISOString().split("T")[0]

  const handleSubmit = async (e) => {
  e.preventDefault();

  const userId = localStorage.getItem("userId");

  if (!userId) {
    toast.error("Session expired. Please login again.");
    return;
  }

  const res = await fetch("http://localhost:5000/api/tasks", {
    method: "POST",
    headers: {
  "Content-Type": "application/json",
  "Authorization": localStorage.getItem("token")
},
    body: JSON.stringify({
      // user_id: userId,
      title: taskName,
      description,
      task_date: date,
      task_time: time,
      category,
      priority,
      status: "Pending"
    })
  });

  const data = await res.json();

  if (res.ok) {
    closeModal();
  } else {
    alert(data.message);
  }
};

  const getPriorityColor = () => {
    if (priority === "Low") return "priority-low"
    if (priority === "Medium") return "priority-medium"
    if (priority === "High") return "priority-high"
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <div className="modal-header">
          <h2>Add New Task</h2>
          <span onClick={closeModal} style={{ cursor: "pointer" }}>✕</span>
        </div>

        <form onSubmit={handleSubmit}>

          <label>📝 Task Name *</label>
          <input
            type="text"
            placeholder="Enter task name..."
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            required
          />

          <label>📄 Description</label>
          <textarea
            placeholder="Add details about this task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="row">
            <div className="field">
              <label>📅 Date *</label>
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label>⏰ Time *</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>🏷 Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Work</option>
                <option>Personal</option>
                <option>Study</option>
                <option>Health</option>
                <option>Finance</option>
              </select>
            </div>

            <div className="field">
              <label>🚩 Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div className={`priority-badge ${getPriorityColor()}`}>
            🚩 {priority} Priority
          </div>

          <div className="modal-buttons">
            <button type="button" className="cancel-btn" onClick={closeModal}>
              Cancel
            </button>

            <button type="submit" className="add-btn">
              Add Task
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default AddTaskModal