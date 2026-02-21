import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import "../styles/Auth.css"

function Login() {

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const password = e.target[1].value;

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

if (res.ok) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("userId", data.userId);
  localStorage.setItem("username", data.username);
  localStorage.setItem("profileImage", data.profileImage);

  toast.success("Login Successful 🎉");
  navigate("/dashboard");
} else {
  toast.error(data.message);
}
  };
  return (
    <div className="auth-container">
      <div className="auth-box">

        <div className="logo-circle">✓</div>
        <h1 className="brand-title">TaskFlow</h1>
        <p className="subtitle">Sign in to your workspace</p>

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit" className="primary-btn">
            Sign In
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="secondary-btn"
          >
            Don't have an account? Register
          </button>
        </form>

      </div>
    </div>
  )
}

export default Login