function CommentList({ comments, currentUser, deleteComment }) {

  if (!comments.length) return null;

  return (

    <div className="comment-list mt-3">

      {comments.map((c) => (

        <div key={c._id} className="comment-item">

          <span className="comment-user">
            {c.userId?.name}
          </span>

          : {c.comment}

          {c.userId?._id === currentUser?._id && (

            <button
              className="btn btn-sm btn-link text-danger"
              onClick={() => deleteComment(c._id)}
            >
              delete
            </button>

          )}

        </div>

      ))}

    </div>

  );
}

export default CommentList;