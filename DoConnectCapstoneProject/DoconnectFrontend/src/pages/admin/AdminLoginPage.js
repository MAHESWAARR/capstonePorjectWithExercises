/* import { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await API.post("/auth/login", {
      email,
      password,
    });
    toast.success("Welcome ADMIN")

    if (res.data.user.role !== "ADMIN") {
      toast.warning("Not an admin account");
      return;
    }

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    setTimeout(()=>{
        navigate("/admin/dashboard");
    }, 1000)
    
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLoginPage;
 */

import { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });

      if (res.data.user.role !== "ADMIN") {
        toast.warning("Not an admin account");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Welcome, Admin");
      setTimeout(() => { navigate("/admin/dashboard"); }, 1000);

    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);
    }
  };

  return (
    <>
      {/* Bootstrap 5 CDN */}
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <div
        className="d-flex align-items-center justify-content-center vh-100"
        style={{ background: "#0d1117" }}
      >
        <div style={{ width: "100%", maxWidth: "420px", padding: "0 16px" }}>

          {/* Header branding */}
          <div className="text-center mb-4">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
              style={{
                width: "52px", height: "52px",
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.25)",
              }}
            >
              {/* Shield icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <h5 className="fw-bold mb-1" style={{ color: "#f1f5f9", fontSize: "20px" }}>
              Admin Portal
            </h5>
            <p className="mb-0" style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px" }}>
              Restricted access — authorised personnel only
            </p>
          </div>

          {/* Card */}
          <div
            className="rounded-4 p-4"
            style={{
              background: "#0f1318",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
            }}
          >
            <form onSubmit={handleLogin}>

              {/* Email */}
              <div className="mb-3">
                <label
                  className="form-label fw-semibold"
                  style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.4px" }}
                >
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#f1f5f9",
                    fontSize: "14px",
                    padding: "10px 14px",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(239,68,68,0.45)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label
                  className="form-label fw-semibold"
                  style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.4px" }}
                >
                  Password
                </label>
                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRight: "none",
                      borderRadius: "8px 0 0 8px",
                      color: "#f1f5f9",
                      fontSize: "14px",
                      padding: "10px 14px",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(239,68,68,0.45)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                  <button
                    type="button"
                    className="input-group-text"
                    onClick={() => setShowPassword((v) => !v)}
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderLeft: "none",
                      borderRadius: "0 8px 8px 0",
                      color: "rgba(255,255,255,0.35)",
                      cursor: "pointer",
                      padding: "0 14px",
                    }}
                  >
                    {showPassword ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn w-100 fw-bold"
                style={{
                  background: "linear-gradient(135deg, #dc2626, #b91c1c)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "11px",
                  fontSize: "14px",
                  letterSpacing: "0.2px",
                }}
              >
                Sign In
              </button>

            </form>
          </div>

        </div>
      </div>
    </>
  );
}

export default AdminLoginPage;