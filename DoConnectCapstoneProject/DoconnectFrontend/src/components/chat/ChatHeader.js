import "../../assets/styles/chat.css";

function ChatHeader({user}){

  return(

    <div className="chat-header">

      <div className="chat-avatar">
        {user?.name?.charAt(0).toUpperCase()}
      </div>

      <div className="chat-user-info">
        <h6>{user?.name}</h6>
        <span className="online-status">online</span>
      </div>

    </div>

  );
}

export default ChatHeader;