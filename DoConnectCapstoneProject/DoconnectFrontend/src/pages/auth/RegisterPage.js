import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "../../assets/styles/auth.css";
import { toast } from "react-toastify";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", formData);
      toast.success("Registration successful!");
      navigate("/login");
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
    }
  };

  return (
    <div className="auth-container">

      {/* App branding above the card */}
      <div className="auth-brand">
        <div className="auth-brand-text">
          <span className="auth-brand-name">DO - Connect</span>
          <span className="auth-brand-slogan">Ask · Answer · Connect</span>
        </div>
      </div>

      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join the club today</p>

        <form onSubmit={handleSubmit}>

          <div className="auth-input">
            <label className="auth-label">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Full Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-input">
            <label className="auth-label">Email</label>
            <input
              type="email"
              name="email"
              placeholder="mahi@google.com"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-input">
            <label className="auth-label">Password</label>
            <div className="auth-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="eye-toggle"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-btn">Create Account</button>

        </form>

        <div className="auth-switch">
          Already have an account?{" "}
          <a onClick={() => navigate("/login")}>Sign in</a>
        </div>
      </div>

    </div>
  );
}

export default RegisterPage;