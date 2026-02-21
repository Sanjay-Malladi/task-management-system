  import { useState } from "react"
  import { useNavigate } from "react-router-dom"
  import { toast } from "react-toastify"
  import "../styles/Auth.css"

  function Signup() {

    const navigate = useNavigate()
    const [photoPreview, setPhotoPreview] = useState(null)

    const handlePhotoChange = (e) => {
      const file = e.target.files[0]
      if (file) {
        setPhotoPreview(URL.createObjectURL(file))
      }
    }

    const handleRegister = async (e) => {
  e.preventDefault();

  const username = e.target[0].value;
  const email = e.target[1].value;
  const password = e.target[2].value;
  const confirmPassword = e.target[3].value;

  if (password !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username,
      email,
      password,
      profile_image: photoPreview
    })
  });

  const data = await res.json();

  if (res.ok) {
    toast.success("Registered Successfully 🎉");
    navigate("/login");
  } else {
    toast.error(data.message);
  }
};
    return (
      <div className="auth-container">
        <div className="auth-box">

          <div className="logo-circle">✓</div>
          <h1 className="brand-title">TaskFlow</h1>
          <p className="subtitle">Create your account to get started</p>

          <div className="photo-upload">
            <label htmlFor="photoInput">
              {photoPreview ? (
                <img src={photoPreview} alt="preview" />
              ) : (
                <span>Upload Photo</span>
              )}
            </label>
            <input 
              type="file" 
              id="photoInput" 
              accept="image/*"
              onChange={handlePhotoChange}
              hidden
            />
          </div>

          <form onSubmit={handleRegister}>
            <input type="text" placeholder="Username" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <input type="password" placeholder="Confirm Password" required />

            <button type="submit" className="primary-btn">
              Create Account
            </button>

            <button 
              type="button"
              onClick={() => navigate("/login")}
              className="secondary-btn"
            >
              Already have an account? Sign In
            </button>
          </form>

        </div>
      </div>
    )
  }

  export default Signup