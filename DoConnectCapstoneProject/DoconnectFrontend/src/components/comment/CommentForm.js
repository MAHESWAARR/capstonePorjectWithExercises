import { useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";

function CommentForm({ answerId, refreshComments }) {

  const [text, setText] = useState("");

  const submitComment = async () => {

    if (!text.trim() || text.length > 20) {
      toast.warning("Comment must be 1-20 characters");
      return;
    }

    try {

      await API.post(`/comments/${answerId}`, {
        comment: text
      });

      setText("");
      refreshComments();

    } catch (err) {
      console.error(err);
    }

  };

  return (

    <div className="comment-box mt-2">

      <input
        type="text"
        className="form-control comment-input"
        placeholder="Write comment..."
        maxLength={12}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="btn btn-success btn-sm mt-2"
        onClick={submitComment}
      >
        Send
      </button>

    </div>

  );
}

export default CommentForm;