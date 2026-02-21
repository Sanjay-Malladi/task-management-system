import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import AddTaskModal from "../components/AddTaskModal"
import {
  FiGrid,
  FiPlus,
  FiCheckCircle,
  FiClock,
  FiCalendar,
  FiLogOut
} from "react-icons/fi"
import "../styles/Dashboard.css"

function Upcoming() {

  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [username, setUsername] = useState("User")
  const [showModal, setShowModal] = useState(false)

  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"

  const reloadTasks = async () => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")

    const res = await fetch(`http://localhost:5000/api/tasks/${userId}`, {
      headers: { Authorization: token }
    })

    const data = await res.json()
    const now = new Date()

    const upcomingTasks = (Array.isArray(data) ? data : []).filter(task => {
      const taskDate = new Date(task.task_date) // ✅ FIXED

      return task.status === "Pending" && taskDate > now
    })

    setTasks(upcomingTasks)
  }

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

    const interval = setInterval(() => {
      reloadTasks()
    }, 30000) // refresh every 30 sec

    return () => clearInterval(interval)

  }, [navigate])

  const handleLogout = () => {
    localStorage.clear()
    navigate("/login")
  }

  return (
    <div className="dashboard-layout">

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

          <div className="menu-item" onClick={() => navigate("/mytasks")}>
            <FiCheckCircle />
            {sidebarOpen && <span>My Tasks</span>}
          </div>

          <div className="menu-item active">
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

      <div className="dashboard-content">

        <div className="page-header">
          <div>
            <h1>Upcoming Tasks</h1>
            <p>{tasks.length} tasks scheduled</p>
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
            <div className="empty-icon">⏰</div>
            <h2>No upcoming tasks</h2>
            <p>You're all caught up!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-card-modern">
              <div>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <div className="task-meta">
                  <span>
                    📅 {new Date(task.task_date).toLocaleDateString()}
                  </span>
                  <span>
                    ⏰ {new Date(task.task_date).toLocaleTimeString()}
                  </span>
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

export default Upcoming