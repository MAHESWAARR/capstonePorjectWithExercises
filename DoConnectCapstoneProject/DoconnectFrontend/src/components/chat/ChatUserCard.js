import { useNavigate } from "react-router-dom";
import "../../assets/styles/chat.css";

function ChatUserCard({ user }) {

  const navigate = useNavigate();

  return (
    <div
      className="chat-user-card"
      onClick={() => navigate(`/chat/${user._id}`)}
    >

      {/* Avatar */}

      <div className="chat-user-avatar">
        {user.name?.charAt(0).toUpperCase()}
      </div>

      {/* User Info */}

      <div className="chat-user-details">

        <h6 className="chat-user-name">
          {user.name}
        </h6>

        <span className="chat-user-status">
          Start conversation
        </span>

      </div>

    </div>
  );
}

export default ChatUserCard;