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
import "../styles/ModernCalendar.css"

function CalendarPage() {

  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const [username, setUsername] = useState("User")
  const [profileImage, setProfileImage] = useState(null)

  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"

  // 🔥 Fetch tasks from backend
  const reloadTasks = async () => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")

    const res = await fetch(`http://localhost:5000/api/tasks/${userId}`, {
      headers: { Authorization: token }
    })

    const data = await res.json()
    setTasks(Array.isArray(data) ? data : [])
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

  }, [navigate])

  const today = new Date()

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const changeMonth = (offset) => {
    setCurrentDate(new Date(year, month + offset, 1))
  }

  const goToday = () => {
    setCurrentDate(new Date())
  }

  // 🔥 Check if task exists on that day
  const hasTaskOnDate = (day) => {
    return tasks.some(task => {
      const taskDate = new Date(task.task_date)
      return (
        taskDate.getDate() === day &&
        taskDate.getMonth() === month &&
        taskDate.getFullYear() === year
      )
    })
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

          <div className="menu-item" onClick={() => navigate("/mytasks")}>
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

          <div className="menu-item active">
            <FiCalendar />
            {sidebarOpen && <span>Calendar</span>}
          </div>

        </div>

        <div className="logout" onClick={handleLogout}>
          <FiLogOut />
          {sidebarOpen && <span>Logout</span>}
        </div>

      </div>

      {/* CONTENT */}
      <div className="calendar-content">

        <h1>Calendar</h1>
        <p className="calendar-subtitle">
          Click a date to see tasks · Dates with tasks show their icon
        </p>

        <div className="calendar-header">
          <h2>
            {currentDate.toLocaleString("default", { month: "long" })} {year}
          </h2>

          <div className="calendar-controls">
            <button onClick={() => changeMonth(-1)}>‹</button>
            <button onClick={goToday}>Today</button>
            <button onClick={() => changeMonth(1)}>›</button>
          </div>
        </div>

        <div className="calendar-grid">

          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
            <div key={day} className="calendar-day-name">{day}</div>
          ))}

          {[...Array(firstDay)].map((_, i) => (
            <div key={"empty" + i}></div>
          ))}

          {[...Array(daysInMonth)].map((_, index) => {

            const day = index + 1

            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear()

            return (
              <div
                key={day}
                className={`calendar-cell ${isToday ? "today" : ""}`}
              >
                <span>{day}</span>

                {hasTaskOnDate(day) && (
                  <div className="task-dot"></div>
                )}
              </div>
            )
          })}

        </div>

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

export default CalendarPage