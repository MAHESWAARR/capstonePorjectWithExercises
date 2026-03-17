import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminAppLayout from "./AdminAppLayout";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [pendingQuestions, setPendingQuestions] = useState([]);
  const [pendingAnswers, setPendingAnswers] = useState([]);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchUsers();
    fetchPendingQuestions();
    fetchPendingAnswers();
    fetchComments();
  }, []);

  /* ---------------- USERS ---------------- */
  const fetchUsers = async () => {
    const res = await API.get("/admin/users");
    setUsers(res.data.users || []);
  };
  const deactivateUser = async (id) => { await API.put(`/admin/deactivate/${id}`); fetchUsers(); };
  const activateUser   = async (id) => { await API.put(`/admin/activate/${id}`);   fetchUsers(); };

  /* ---------------- QUESTIONS ---------------- */
  const fetchPendingQuestions = async () => {
    const res = await API.get("/admin/pending-qns");
    setPendingQuestions(res.data.questions);
  };
  const approveQuestion = async (id) => { await API.put(`/admin/approve-question/${id}`);  fetchPendingQuestions(); };
  const resolveQuestion = async (id) => { await API.put(`/admin/resolve-question/${id}`);  fetchPendingQuestions(); };
  const deleteQuestion  = async (id) => { await API.delete(`/admin/del-question/${id}`);   fetchPendingQuestions(); };

  /* ---------------- ANSWERS ---------------- */
  const fetchPendingAnswers = async () => {
    const res = await API.get("/admin/pending-ans");
    setPendingAnswers(res.data.answers);
  };
  const approveAnswer = async (id) => { await API.put(`/admin/approve-answer/${id}`);    fetchPendingAnswers(); };
  const deleteAnswer  = async (id) => { await API.delete(`/admin/delete-answer/${id}`); fetchPendingAnswers(); };

  /* ---------------- COMMENTS ---------------- */
  const fetchComments = async () => {
    const res = await API.get("/admin/comments/all");
    setComments(res.data.comments);
  };
  const deleteComment = async (id) => { await API.delete(`/admin/comments/delete/${id}`); fetchComments(); };

  /* ---------------- Derived stats ---------------- */
  const activeUsers   = users.filter((u) => u.isActive).length;
  const inactiveUsers = users.length - activeUsers;

  const statCards = [
    { label: "Total Users",        value: users.length,               color: "#6366f1", bg: "rgba(99,102,241,0.12)",  icon: <UsersIcon /> },
    { label: "Active Users",       value: activeUsers,                color: "#22c55e", bg: "rgba(34,197,94,0.12)",   icon: <CheckIcon /> },
    { label: "Inactive Users",     value: inactiveUsers,              color: "#f59e0b", bg: "rgba(245,158,11,0.12)",  icon: <BanIcon /> },
    { label: "Pending Questions",  value: pendingQuestions.length,    color: "#3b82f6", bg: "rgba(59,130,246,0.12)",  icon: <QuestionIcon /> },
    { label: "Pending Answers",    value: pendingAnswers.length,      color: "#a855f7", bg: "rgba(168,85,247,0.12)",  icon: <AnswerIcon /> },
    { label: "Total Comments",     value: comments.length,            color: "#ef4444", bg: "rgba(239,68,68,0.12)",   icon: <CommentIcon /> },
  ];

  return (
    <AdminAppLayout>

      {/* Bootstrap 5 */}
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
      {/* Font */}
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div style={{ background: "#0d1117", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", padding: "28px 24px" }}>

        {/* Page heading */}
        <div className="mb-4">
          <h4 style={{ color: "#f1f5f9", fontWeight: 700, margin: 0 }}>Admin Dashboard</h4>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px", margin: "4px 0 0" }}>Overview of all platform activity</p>
        </div>

        {/* ── STAT CARDS ── */}
        <div className="row g-3 mb-5">
          {statCards.map((card) => (
            <div key={card.label} className="col-6 col-md-4 col-lg-2">
              <div
                style={{
                  background: "#0f1318",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  padding: "18px 16px",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: "36px", height: "36px", borderRadius: "8px",
                    background: card.bg, color: card.color,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: "12px",
                  }}
                >
                  {card.icon}
                </div>
                <p style={{ fontSize: "24px", fontWeight: 700, color: "#f1f5f9", margin: "0 0 2px", lineHeight: 1 }}>
                  {card.value}
                </p>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.38)", margin: 0, fontWeight: 500 }}>
                  {card.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── USERS ── */}
        <SectionHeader title="Users" count={users.length} color="#6366f1" />
        <div className="row g-3 mb-5">
          {users.map((user) => (
            <div key={user._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div style={cardStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <div style={{ ...avatarStyle, background: "linear-gradient(135deg,#6366f1,#4f46e5)" }}>
                    {user.name?.[0]?.toUpperCase() || "?"}
                  </div>
                  <div style={{ overflow: "hidden" }}>
                    <p style={cardName}>{user.name}</p>
                    <p style={cardSub}>{user.email}</p>
                  </div>
                </div>
                <div style={{ marginBottom: "12px" }}>
                  <span style={{
                    fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: "20px",
                    background: user.isActive ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
                    color: user.isActive ? "#4ade80" : "#f87171",
                  }}>
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                {user.isActive ? (
                  <button style={btnDanger} onClick={() => deactivateUser(user._id)}>Deactivate</button>
                ) : (
                  <button style={btnSuccess} onClick={() => activateUser(user._id)}>Activate</button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ── PENDING QUESTIONS ── */}
        <SectionHeader title="Pending Questions" count={pendingQuestions.length} color="#3b82f6" />
        <div className="row g-3 mb-5">
          {pendingQuestions.map((q) => (
            <div key={q._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div style={cardStyle}>
                <p style={cardName} className="mb-1">{q.title}</p>
                <p style={{ ...cardSub, marginBottom: "14px", WebkitLineClamp: 3, display: "-webkit-box", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {q.description}
                </p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <button style={btnSuccess} onClick={() => approveQuestion(q._id)}>Approve</button>
                  <button style={btnWarning} onClick={() => resolveQuestion(q._id)}>Resolve</button>
                  <button style={btnDanger}  onClick={() => deleteQuestion(q._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── PENDING ANSWERS ── */}
        <SectionHeader title="Pending Answers" count={pendingAnswers.length} color="#a855f7" />
        <div className="row g-3 mb-5">
          {pendingAnswers.map((ans) => (
            <div key={ans._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div style={cardStyle}>
                <p style={{ ...cardSub, marginBottom: "14px", WebkitLineClamp: 4, display: "-webkit-box", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {ans.answers}
                </p>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button style={btnSuccess} onClick={() => approveAnswer(ans._id)}>Approve</button>
                  <button style={btnDanger}  onClick={() => deleteAnswer(ans._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── COMMENTS ── */}
        <SectionHeader title="Comments" count={comments.length} color="#ef4444" />
        <div className="row g-3 mb-5">
          {comments.map((c) => (
            <div key={c._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div style={cardStyle}>
                <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "6px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px" }}>
                  Comment by
                </p>
                <p style={cardName}>{c.userId?.name || "Unknown"}</p>
                <p style={{ ...cardSub, fontStyle: "italic", marginBottom: "14px" }}>"{c.comment}"</p>
                <button style={btnDanger} onClick={() => deleteComment(c._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </AdminAppLayout>
  );
}

/* ── Sub-components ── */

function SectionHeader({ title, count, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
      <h5 style={{ color: "#f1f5f9", fontWeight: 700, margin: 0, fontSize: "16px" }}>{title}</h5>
      <span style={{ fontSize: "11px", fontWeight: 600, padding: "2px 9px", borderRadius: "20px", background: `${color}22`, color }}>{count}</span>
      <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
    </div>
  );
}

/* ── Shared style objects ── */
const cardStyle = {
  background: "#0f1318",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: "12px",
  padding: "18px",
  height: "100%",
};

const avatarStyle = {
  width: "38px", height: "38px", borderRadius: "50%", flexShrink: 0,
  color: "#fff", fontSize: "15px", fontWeight: 700,
  display: "flex", alignItems: "center", justifyContent: "center",
};

const cardName = { color: "#e2e8f0", fontWeight: 600, fontSize: "14px", margin: 0 };
const cardSub  = { color: "rgba(255,255,255,0.38)", fontSize: "13px", margin: 0 };

const btnBase = {
  fontSize: "12px", fontWeight: 600, padding: "5px 12px",
  borderRadius: "7px", border: "none", cursor: "pointer",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
};
const btnSuccess = { ...btnBase, background: "rgba(34,197,94,0.15)",  color: "#4ade80" };
const btnDanger  = { ...btnBase, background: "rgba(239,68,68,0.15)",  color: "#f87171" };
const btnWarning = { ...btnBase, background: "rgba(245,158,11,0.15)", color: "#fbbf24" };

/* ── SVG Icons ── */
const UsersIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const CheckIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const BanIcon      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>;
const QuestionIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>;
const AnswerIcon   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const CommentIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>;

export default AdminDashboard;