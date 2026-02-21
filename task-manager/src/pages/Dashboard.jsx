import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import AddTaskModal from "../components/AddTaskModal"
import NotificationSystem from "../components/NotificationSystem"

import {
  FiGrid,
  FiPlus,
  FiCheckCircle,
  FiClock,
  FiCalendar,
  FiLogOut
} from "react-icons/fi"
import "../styles/Dashboard.css"

function Dashboard() {

  const navigate = useNavigate()
  const [username, setUsername] = useState("User")
  const [tasks, setTasks] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    const storedImage = localStorage.getItem("profileImage");

    if (storedUser) setUsername(storedUser);
    if (storedImage) setProfileImage(storedImage);

    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username")
    localStorage.removeItem("profileImage")
    navigate("/login")
  }

  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"

  const now = new Date()

  const totalTasks = tasks.length

  const upcomingTasks = tasks.filter(task => {
    const taskDate = new Date(task.task_date + "T" + task.task_time);
    return task.status === "Pending" && taskDate > now;
  }).length;
  const completedTasks = tasks.filter(
    task => task.status === "Done"
  ).length

  const missedTasks = tasks.filter(task => {
    const taskDate = new Date(task.task_date + "T" + task.task_time);
    return task.status !== "Done" && taskDate < now;
  }).length;


  const fetchTasks = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const res = await fetch(`http://localhost:5000/api/tasks/${userId}`, {
      headers: { Authorization: token }
    });

    const data = await res.json();
    const now = new Date();

    const updatedTasks = (Array.isArray(data) ? data : []).map(task => {
      const taskDate = new Date(task.task_date + "T" + task.task_time);

      if (task.status === "Pending" && taskDate < now) {
        return { ...task, status: "Missed" };
      }

      return task;
    });

    setTasks(updatedTasks);
  };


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

      {/* MAIN CONTENT */}
      <div className="dashboard-content">
        <div className="top-section">
          <p className="date">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric"
            })}
          </p>

          <h1>Welcome Back, {username} 👋</h1>

          <p className="summary">
            You have <span className="blue-text">{missedTasks}</span> pending tasks and{" "}
            <span className="cyan-text">{upcomingTasks}</span> upcoming this week.
          </p>
        </div>

        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-icon blue"><FiGrid /></div>
            <h2>{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-box">
            <div className="stat-icon cyan"><FiClock /></div>
            <h2>{upcomingTasks}</h2>
            <p>Upcoming</p>
          </div>

          <div className="stat-box">
            <div className="stat-icon green"><FiCheckCircle /></div>
            <h2>{completedTasks}</h2>
            <p>Completed</p>
          </div>

          <div className="stat-box">
            <div className="stat-icon red"><FiGrid /></div>
            <h2>{missedTasks}</h2>
            <p>Missed</p>
          </div>
        </div>

        <h3 className="quick-title">QUICK ACTIONS</h3>

        <div className="quick-actions-row">
          <div className="quick-card primary" onClick={() => setShowModal(true)}>
            <FiPlus size={24} />
            <p>Add Task</p>
          </div>

          <div className="quick-card" onClick={() => navigate("/mytasks")}>
            <FiCheckCircle size={20} />
            <p>My Tasks</p>
          </div>

          <div className="quick-card" onClick={() => navigate("/upcoming")}>
            <FiClock size={20} />
            <p>Upcoming</p>
          </div>

          <div className="quick-card" onClick={() => navigate("/calendar")}>
            <FiCalendar size={20} />
            <p>Calendar</p>
          </div>
        </div>
      </div>
{showModal && (
  <AddTaskModal
    closeModal={() => {
      setShowModal(false);
      fetchTasks();   // 🔥 refresh dashboard instantly
    }}
  />
)}
      <NotificationSystem />
    </div>
  )
}

export default Dashboard