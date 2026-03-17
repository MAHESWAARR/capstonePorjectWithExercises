import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";
import useSocket from "../../hooks/useSocket";

import ChatHeader from "../../components/chat/ChatHeader";
import ChatMessage from "../../components/chat/ChatMessage";
import ChatInput from "../../components/chat/ChatInput";
import Navbar from "../../components/layout/Navbar";

import "../../assets/styles/chat.css";

function ChatPage() {
  const { userId } = useParams();
  const socket = useSocket();

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [chatUser, setChatUser] = useState(null);

  const fetchUser = async () => {
    try{
    const res = await API.get(`/users/${userId}`);

    setChatUser(res.data);
    }catch(err){
        console.error(err)
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchUser();
  }, []);

  const bottomRef = useRef();

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("typing", () => {
      setTyping(true);
      setTimeout(() => setTyping(false), 1500);
    });
  }, [socket]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchHistory = async () => {
    const res = await API.get(`/chat/${userId}`);
    setMessages(res.data);
  };

  const sendMessage = (text) => {
    const msg = {
      senderId: currentUser._id,
      receiverId: userId,
      message: text,
    };

    socket.emit("sendMessage", msg);

    setMessages((prev) => [...prev, msg]);
  };

  return (
    <div className="chat-wrapper">
        <Navbar/>
      <ChatHeader user={chatUser} />

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} currentUser={currentUser} />
        ))}

        {typing && <div className="typing-indicator">typing...</div>}

        <div ref={bottomRef}></div>
      </div>

      <ChatInput sendMessage={sendMessage} socket={socket} />
    </div>
  );
}

export default ChatPage;
