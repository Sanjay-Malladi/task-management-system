import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import AddTaskModal from "../components/AddTaskModal"
import {
  FiGrid,
  FiPlus,
  FiCheckCircle,
  FiClock,
  FiCalendar,
  FiLogOut,
  FiTrash2
} from "react-icons/fi"
import "../styles/Dashboard.css"

function MyTasks() {

  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [username, setUsername] = useState("User")
  const [showModal, setShowModal] = useState(false)

  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"

  // ✅ SINGLE reloadTasks function
  const reloadTasks = async () => {
    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")

    const res = await fetch(`http://localhost:5000/api/tasks/${userId}`, {
      headers: { Authorization: token }
    })

    const data = await res.json()
    const now = new Date()

    const updated = (Array.isArray(data) ? data : []).map(task => {
      const taskDate = new Date(task.task_date + "T" + task.task_time)

      if (task.status === "Pending" && taskDate < now) {
        return { ...task, status: "Missed" }
      }

      return task
    })

    setTasks(updated)
  }

  // ✅ Load user + tasks
  useEffect(() => {
    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")

    if (!userId || !token) {
      navigate("/login")
      return
    }

    const storedUser = localStorage.getItem("username")
    const storedImage = localStorage.getItem("profileImage")

    if (storedUser) setUsername(storedUser)
    if (storedImage) setProfileImage(storedImage)

    reloadTasks()

  }, [navigate])

  // ✅ Mark Done
  const markDone = async (id) => {
    const token = localStorage.getItem("token")

    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token
      },
      body: JSON.stringify({ status: "Done" })
    })

    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, status: "Done" } : task
      )
    )
  }

  // ✅ Delete Task
  const deleteTask = async (id) => {
    const token = localStorage.getItem("token")

    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
      headers: { "Authorization": token }
    })

    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const handleLogout = () => {
    localStorage.clear()
    navigate("/login")
  }

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="top-logo">
          {sidebarOpen && <h3>TaskFlow</h3>}
        </div>

        <div
          className="profile-section"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <img src={profileImage || defaultAvatar} alt="profile" />
          {sidebarOpen && <span>{username}</span>}
        </div>

        <div className="menu">
          <div className="menu-item" onClick={() => navigate("/dashboard")}>
            <FiGrid />
            {sidebarOpen && <span>Dashboard</span>}
          </div>

          <div className="menu-item" onClick={() => setShowModal(true)}>
            <FiPlus />
            {sidebarOpen && <span>Add Task</span>}
          </div>

          <div className="menu-item active">
            <FiCheckCircle />
            {sidebarOpen && <span>My Tasks</span>}
          </div>

          <div className="menu-item" onClick={() => navigate("/upcoming")}>
            <FiClock />
            {sidebarOpen && <span>Upcoming</span>}
          </div>

          <div className="menu-item" onClick={() => navigate("/history")}>
            <FiCheckCircle />
            {sidebarOpen && <span>History</span>}
          </div>

          <div className="menu-item" onClick={() => navigate("/missed")}>
            <FiClock />
            {sidebarOpen && <span>Missed</span>}
          </div>

          <div className="menu-item" onClick={() => navigate("/calendar")}>
            <FiCalendar />
            {sidebarOpen && <span>Calendar</span>}
          </div>
        </div>

        <div className="logout" onClick={handleLogout}>
          <FiLogOut />
          {sidebarOpen && <span>Logout</span>}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-content">

        <div className="page-header">
          <div>
            <h1>My Tasks</h1>
            <p>{tasks.length} total tasks</p>
          </div>

          <button
            className="add-task-btn-modern"
            onClick={() => setShowModal(true)}
          >
            + Add Task
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-modern">
            <div className="empty-icon">📂</div>
            <h2>No tasks yet</h2>
            <p>Add your first task to get started</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-card-modern">

              <div className="task-left">
                <div className="task-icon-box">📁</div>

                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <div className="task-meta">
                    <span>📅 {task.task_date}</span>
                    <span>⏰ {task.task_time}</span>
                    <span>📂 {task.category}</span>
                  </div>
                </div>
              </div>

              <div className="task-right">

                <span className={`priority-badge ${task.priority}`}>
                  {task.priority}
                </span>

                <div className="task-actions">

                  {task.status !== "Done" ? (
                    <button
                      className="done-btn"
                      onClick={() => markDone(task.id)}
                    >
                      ✔ Done
                    </button>
                  ) : (
                    <span className="done-label">✔ Done</span>
                  )}

                  <FiTrash2
                    className="delete-icon"
                    onClick={() => deleteTask(task.id)}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <AddTaskModal 
          closeModal={() => {
            setShowModal(false)
            reloadTasks()
          }} 
        />
      )}

    </div>
  )
}

export default MyTasks