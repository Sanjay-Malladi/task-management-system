import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import MyTasks from "./pages/MyTasks"
import Upcoming from "./pages/Upcoming"
import History from "./pages/History"
import Missed from "./pages/Missed"
import CalendarPage from "./pages/CalendarPage"
import Login from "./pages/Login"
import Signup from "./pages/Signup"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/mytasks" element={<MyTasks />} />
      <Route path="/upcoming" element={<Upcoming />} />
      <Route path="/history" element={<History />} />
      <Route path="/missed" element={<Missed />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default App