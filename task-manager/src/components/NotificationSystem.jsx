import { useEffect } from "react"

function NotificationSystem() {

  useEffect(() => {

    const interval = setInterval(() => {

      const stored = JSON.parse(localStorage.getItem("tasks")) || []
      const now = new Date()

      const updatedTasks = stored.map(task => {

        if (task.status === "Done") return task

        const taskTime = new Date(task.date + "T" + task.time)
        const diff = (taskTime - now) / 60000

        // 🔔 15 minute reminder
        if (diff <= 15 && diff > 14) {
          showToast(`Reminder: ${task.taskName} in 15 minutes`)
        }

        // ⏰ Exact time alarm
        if (Math.abs(diff) < 0.5) {
          showToast(`Time for: ${task.taskName}`)
          playAlarm()
        }

        // ❌ Auto move to Missed
        if (taskTime < now && task.status !== "Done") {
          return {
            ...task,
            status: "Missed"
          }
        }

        return task
      })

      localStorage.setItem("tasks", JSON.stringify(updatedTasks))

    }, 60000)

    return () => clearInterval(interval)

  }, [])

  const showToast = (message) => {
    const toast = document.createElement("div")
    toast.className = "custom-toast"
    toast.innerText = message
    document.body.appendChild(toast)

    setTimeout(() => {
      toast.remove()
    }, 4000)
  }

  const playAlarm = () => {
    const audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg")
    audio.play()
  }

  return null
}

export default NotificationSystem