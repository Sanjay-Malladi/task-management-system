import { useNavigate, useLocation } from "react-router-dom"
import {
    FiGrid,
    FiPlus,
    FiCheckCircle,
    FiClock,
    FiCalendar,
    FiLogOut
} from "react-icons/fi"

function Sidebar({ sidebarOpen, setSidebarOpen, setShowModal }) {

    const navigate = useNavigate()
    const location = useLocation()

    const username = localStorage.getItem("username") || "User"
    const profileImage = localStorage.getItem("profileImage")

    const defaultAvatar =
        "https://cdn-icons-png.flaticon.com/512/149/149071.png"

    const handleLogout = () => {
        localStorage.clear()
        navigate("/login")
    }

    const isActive = (path) => location.pathname === path

    return (
        <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>

            <div>
                <div className="top-logo">
                    {sidebarOpen && <h3>TaskFlow</h3>}
                </div>

                <div
                    className="profile-section"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    <img
                        src={profileImage || defaultAvatar}
                        alt="profile"
                        onError={(e) => (e.target.src = defaultAvatar)}
                    />
                    {sidebarOpen && <span>{username}</span>}
                </div>

                <div className="menu">

                    <div
                        className={`menu-item ${isActive("/dashboard") ? "active" : ""}`}
                        onClick={() => navigate("/dashboard")}
                    >
                        <FiGrid />
                        {sidebarOpen && <span>Dashboard</span>}
                    </div>

                    <div
                        className="menu-item"
                        onClick={() => setShowModal(true)}
                    >
                        <FiPlus />
                        {sidebarOpen && <span>Add Task</span>}
                    </div>

                    <div
                        className={`menu-item ${isActive("/mytasks") ? "active" : ""}`}
                        onClick={() => navigate("/mytasks")}
                    >
                        <FiCheckCircle />
                        {sidebarOpen && <span>My Tasks</span>}
                    </div>

                    <div
                        className={`menu-item ${isActive("/upcoming") ? "active" : ""}`}
                        onClick={() => navigate("/upcoming")}
                    >
                        <FiClock />
                        {sidebarOpen && <span>Upcoming</span>}
                    </div>

                    <div
                        className={`menu-item ${isActive("/history") ? "active" : ""}`}
                        onClick={() => navigate("/history")}
                    >
                        <FiCheckCircle />
                        {sidebarOpen && <span>History</span>}
                    </div>

                    <div
                        className={`menu-item ${isActive("/missed") ? "active" : ""}`}
                        onClick={() => navigate("/missed")}
                    >
                        <FiClock />
                        {sidebarOpen && <span>Missed</span>}
                    </div>

                    <div
                        className={`menu-item ${isActive("/calendar") ? "active" : ""}`}
                        onClick={() => navigate("/calendar")}
                    >
                        <FiCalendar />
                        {sidebarOpen && <span>Calendar</span>}
                    </div>

                </div>
            </div>

            <div className="logout" onClick={handleLogout}>
                <FiLogOut />
                {sidebarOpen && <span>Logout</span>}
            </div>

        </div>
    )
}

export default Sidebar