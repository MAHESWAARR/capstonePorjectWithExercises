import { useEffect, useState } from "react";
import API from "../../api/axios";
import CommentList from "../comment/CommentList";
import CommentForm from "../comment/CommentForm";
import { FaComment } from "react-icons/fa6";
import { IoThumbsUp } from "react-icons/io5";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function AnswerCard({ ans }) {
  const navigate = useNavigate();
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [showCommentBox, setShowCommentBox] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchLikes();
    fetchComments();
  }, []);

  const fetchLikes = async () => {
    try {
      const res = await API.get(`/likes/${ans._id}`);
      setLikes(res.data.likes);
    } catch (err) {
      console.error(err);
    }
  };

  const likeAnswer = async () => {
    try {
      await API.post(`/likes/${ans._id}`);
      fetchLikes();
    } catch (err) {
      alert("You already liked this answer");
    }
  };

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${ans._id}`);
      setComments(res.data.comments || []);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`);
      fetchComments();
      toast.success(`Comment Added!!`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="answer-card p-3 mb-3">
      {/* LIKE COUNT */}
      <div className="like-count">👍 {likes}</div>

      <p className="answer-text">{ans.answers}</p>

      <small className="text-muted">
        Answered by {ans.userId?.name} •{" "}
        {new Date(ans.createdAt).toLocaleString()}
      </small>

      {/* ACTION BUTTONS */}

      <div className="answer-actions mt-2">
        <button
          className="btn btn-sm btn-outline-primary me-2"
          onClick={likeAnswer}
        >
          <div className="row">
            <IoThumbsUp></IoThumbsUp>
            <span>Like</span>
          </div>
        </button>

        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => setShowCommentBox(!showCommentBox)}
        >
          <div className="row">
            <FaComment></FaComment>
            <span>Comment</span>
          </div>
        </button>
        <button
        className="btn btn-md btn-outline-warning ms-2"
        onClick={() => navigate(`/chat/${ans.userId._id}`)}
      >
        Chat
      </button>
      </div>
      

      {/* COMMENT INPUT */}

      {showCommentBox && (
        <CommentForm answerId={ans._id} refreshComments={fetchComments} />
      )}

      {/* COMMENTS LIST */}

      <CommentList
        comments={comments}
        currentUser={currentUser}
        deleteComment={deleteComment}
      />
    </div>
  );
}

export default AnswerCard;
