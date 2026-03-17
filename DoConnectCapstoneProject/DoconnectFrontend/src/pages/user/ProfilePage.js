import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import { toast } from "react-toastify";
import Navbar from "../../components/layout/Navbar";

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [saving, setSaving] = useState(false);

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put("/users/me", formData);
      toast.success("Profile updated");
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const s = styles;

  return (
    <div>

      <Navbar/>

    <div style={s.page}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div style={s.wrapper}>

        {/* Card */}
        <div style={s.card}>

          {/* Banner */}
          <div style={s.banner} />

          {/* Avatar + Name */}
          <div style={s.cardBody}>
            <div style={s.avatar}>{initials}</div>
            <h4 style={s.userName}>{user?.name}</h4>
            <p style={s.userEmail}>{user?.email}</p>
          </div>

          {/* Divider */}
          <div style={s.divider} />

          {/* Info rows */}
          <div style={s.infoSection}>
            <InfoRow
              label="Full name"
              value={user?.name}
              icon={<UserIcon />}
            />
            <InfoRow
              label="Email address"
              value={user?.email}
              icon={<EmailIcon />}
            />
            <InfoRow
              label="Member since"
              value={joinedDate}
              icon={<CalendarIcon />}
              last
            />
          </div>

          {/* Action buttons */}
          <div style={s.actions}>
            <ActionBtn
              onClick={() => setEditing(true)}
              color="indigo"
            >
              Edit Details
            </ActionBtn>
            <ActionBtn
              onClick={handleLogout}
              color="red"
            >
              Logout
            </ActionBtn>
          </div>

        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div
          style={s.overlay}
          onClick={(e) => { if (e.target === e.currentTarget) setEditing(false); }}
        >
          <div style={s.modal}>
            <h5 style={s.modalTitle}>Edit Details</h5>

            <ModalField label="Full Name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your full name" />
            <ModalField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />

            <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
              <button style={s.cancelBtn} onClick={() => setEditing(false)}>Cancel</button>
              <button style={{ ...s.saveBtn, opacity: saving ? 0.7 : 1, cursor: saving ? "not-allowed" : "pointer" }} onClick={handleSave} disabled={saving}>
                {saving ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>

    </div>
  );
}

/* ── Helper sub-components ── */

function InfoRow({ label, value, icon, last }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "13px",
      padding: "12px 0",
      borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.05)",
    }}>
      <span style={{ color: "rgba(255,255,255,0.28)", flexShrink: 0 }}>{icon}</span>
      <div>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: "600" }}>
          {label}
        </p>
        <p style={{ fontSize: "14px", color: "#e2e8f0", fontWeight: "500", margin: 0 }}>
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

function ActionBtn({ onClick, color, children }) {
  const isIndigo = color === "indigo";
  const base = {
    flex: 1, padding: "10px", borderRadius: "9px",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontWeight: "600", fontSize: "14px", cursor: "pointer",
    transition: "background 0.15s",
    border: isIndigo ? "1px solid rgba(99,102,241,0.35)" : "1px solid rgba(239,68,68,0.3)",
    background: isIndigo ? "rgba(99,102,241,0.1)" : "rgba(239,68,68,0.08)",
    color: isIndigo ? "#a5b4fc" : "#fca5a5",
  };
  return (
    <button style={base} onClick={onClick}
      onMouseEnter={(e) => e.currentTarget.style.background = isIndigo ? "rgba(99,102,241,0.18)" : "rgba(239,68,68,0.15)"}
      onMouseLeave={(e) => e.currentTarget.style.background = isIndigo ? "rgba(99,102,241,0.1)" : "rgba(239,68,68,0.08)"}
    >
      {children}
    </button>
  );
}

function ModalField({ label, name, type, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: "6px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        {label}
      </label>
      <input
        type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
        style={{ width: "100%", padding: "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#f1f5f9", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
      />
    </div>
  );
}

/* ── SVG Icons ── */
const UserIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const EmailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);
const CalendarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

/* ── Style object ── */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#0d1117",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingTop: "60px",
    paddingBottom: "60px",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  },
  wrapper: {
    width: "100%",
    maxWidth: "480px",
    padding: "0 16px",
  },
  card: {
    background: "#0f1318",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 8px 40px rgba(0,0,0,0.45)",
  },
  banner: {
    height: "88px",
    background: "linear-gradient(135deg, #1e1b4b, #312e81)",
  },
  cardBody: {
    padding: "0 28px 20px",
  },
  avatar: {
    width: "74px",
    height: "74px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "#fff",
    fontSize: "25px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "3px solid #0f1318",
    marginTop: "-37px",
    marginBottom: "14px",
    letterSpacing: "1px",
  },
  userName: {
    color: "#f1f5f9",
    fontWeight: "700",
    fontSize: "19px",
    margin: "0 0 3px",
  },
  userEmail: {
    color: "rgba(255,255,255,0.36)",
    fontSize: "13px",
    margin: 0,
  },
  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.07)",
    margin: "0 28px",
  },
  infoSection: {
    padding: "6px 28px 4px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    padding: "20px 28px 28px",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.65)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "16px",
  },
  modal: {
    width: "100%",
    maxWidth: "420px",
    background: "#0f1318",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: "14px",
    padding: "28px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
  },
  modalTitle: {
    color: "#f1f5f9",
    fontWeight: "700",
    fontSize: "17px",
    marginBottom: "20px",
    margin: "0 0 20px",
  },
  cancelBtn: {
    flex: 1, padding: "10px", borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "transparent", color: "rgba(255,255,255,0.4)",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontWeight: "600", fontSize: "14px", cursor: "pointer",
  },
  saveBtn: {
    flex: 1, padding: "10px", borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "#fff",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontWeight: "700", fontSize: "14px",
  },
};

export default ProfilePage;