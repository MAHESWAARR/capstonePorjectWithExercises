import { useEffect, useState } from "react";
import API from "../../api/axios";
import ChatUserCard from "../../components/chat/ChatUserCard";

function ChatListPage() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {

      const res = await API.get("/admin/users");

      setUsers(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  return (

    <div className="chat-list-container">

      <h3 className="chat-list-title">
        Chats
      </h3>

      {users.map((user) => (
        <ChatUserCard key={user._id} user={user} />
      ))}

    </div>

  );
}

export default ChatListPage;