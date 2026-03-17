import { useState } from "react";

function ChatInput({sendMessage,socket}){

  const [text,setText] = useState("");

  const handleSend=()=>{

    if(!text.trim()) return;

    sendMessage(text);

    setText("");
  };

  const handleTyping=()=>{
    socket.emit("typing");
  };

  return(

    <div className="chat-input">

      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e)=>{
          setText(e.target.value);
          handleTyping();
        }}
      />

      <button onClick={handleSend}>
        Send
      </button>

    </div>
  );
}

export default ChatInput;