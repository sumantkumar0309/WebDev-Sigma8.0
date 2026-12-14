 import { useState } from "react";
import "./Comment.css";
import CommentsForm from "./CommentsForm";

export default function Comment() {
  const [comments, setComments] = useState([
    {
      username: "Sumant",
      Remarks: "This is a good product",
      Rating: 4,
    },
  ]);

  function addNewComment(newComment) {
    console.log("New Comment Added:", newComment);

    setComments((prevComments) => [
      ...prevComments,
      newComment,
    ]);
  }

  return (
    <>
      <div>
        <h3>All Comments</h3>
        <hr />

        {comments.map((comment, index) => (
          <div className="comment" key={index}>
            <span>{comment.username}</span>
            <p>{comment.Remarks}</p>
            <p>Rating: {comment.Rating}/5</p>
          </div>
        ))}
      </div>

      <hr />

      <CommentsForm onAddComment={addNewComment} />
    </>
  );
}