import { useEffect, useState, useRef } from "react";
import API from "../../api/axios";
import { io } from "socket.io-client";
import "../../assets/styles/chatList.css";
import Navbar from "../../components/layout/Navbar";

const socket = io("http://localhost:5000");

function ChatOne() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  const currentUser = JSON.parse(localStorage.getItem("user"));
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  const openChat = async (user) => {
    setSelectedUser(user);
    try {
      const res = await API.get(`/chat/${user._id}`);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    const payload = {
      senderId: currentUser._id,
      receiverId: selectedUser._id,
      message,
    };
    socket.emit("sendMessage", payload);
    setMessages((prev) => [...prev, payload]);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getInitials = (name) =>
    name ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "?";

  return (
    <div>
        <Navbar/>
      
    <div className="chat-page">
      

      {/* LEFT — User list */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <h3 className="chat-sidebar-title">Messages</h3>
          <span className="chat-sidebar-count">{users.length}</span>
        </div>

        <ul className="chat-user-list">
          {users.map((user) => (
            <li
              key={user._id}
              className={`chat-user-item ${selectedUser?._id === user._id ? "active" : ""}`}
              onClick={() => openChat(user)}
            >
              <div className="chat-user-avatar">{getInitials(user.name)}</div>
              <div className="chat-user-info">
                <span className="chat-user-name">{user.name}</span>
                <span className="chat-user-email">{user.email || "Tap to chat"}</span>
              </div>
              <div className="chat-user-dot" />
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT — Chat window */}
      <div className="chat-window">
        {!selectedUser ? (
          <div className="chat-empty">
            <div className="chat-empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <p className="chat-empty-title">No conversation selected</p>
            <p className="chat-empty-sub">Pick a user from the left to start chatting</p>
          </div>
        ) : (
          <>
            {/* Chat header */}
            <div className="chat-window-header">
              <div className="chat-window-avatar">{getInitials(selectedUser.name)}</div>
              <div>
                <p className="chat-window-name">{selectedUser.name}</p>
                <p className="chat-window-status">Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="chat-messages">
              {messages.map((msg, index) => {
                const isMine = msg.senderId === currentUser._id;
                return (
                  <div key={index} className={`chat-message-row ${isMine ? "mine" : "theirs"}`}>
                    {!isMine && (
                      <div className="chat-msg-avatar">{getInitials(selectedUser.name)}</div>
                    )}
                    <div className={`chat-bubble ${isMine ? "bubble-mine" : "bubble-theirs"}`}>
                      {msg.message}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input bar */}
            <div className="chat-input-bar">
              <input
                className="chat-input"
                value={message}
                placeholder="Type a message…"
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button className="chat-send-btn" onClick={sendMessage}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </>
        )}
      </div>

    </div>

    </div>
  );
}

export default ChatOne;