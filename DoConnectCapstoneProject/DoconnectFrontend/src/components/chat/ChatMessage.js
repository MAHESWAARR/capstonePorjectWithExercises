function ChatMessage({message,currentUser}){

  const isSender = message.senderId === currentUser._id;

  return(

    <div className={isSender ? "msg-row sender" : "msg-row receiver"}>

      <div className="msg-bubble">

        {message.message}

        <span className="msg-time">
          {new Date(message.createdAt || Date.now()).toLocaleTimeString()}
        </span>

      </div>

    </div>

  );
}

export default ChatMessage;