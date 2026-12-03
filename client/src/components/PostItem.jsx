import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/posts";

function PostItem({
  post,
  fetchPosts,
  setSelectedPost,
  isActive,
  index,
  user
}) {

  const [expanded, setExpanded] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isOwner =
    user &&
    post.userId &&
    String(post.userId) === String(user.id);

  const handleDelete = async () => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this story?"
    );

    if (!confirmed) return;

    try {

      setDeleting(true);

      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_URL}/${post._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      await fetchPosts();

    } catch (err) {

      console.error(err);

      alert(
        err.response?.data?.message ||
        "Unable to delete this post."
      );

    } finally {

      setDeleting(false);

    }

  };

  const handleEdit = () => {

    setSelectedPost(post);

    document.getElementById("write-section")?.scrollIntoView({
      behavior: "smooth"
    });

  };

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : "Date unavailable";

  const initials = post.author
    ? post.author.trim().charAt(0).toUpperCase()
    : "A";

  const content = post.content || "";

  return (

    <article
      className={`post-card ${isActive ? "active" : ""}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >

      <div className="post-card-top">

        <div className="author-info">

          <div className="author-avatar">
            {initials}
          </div>

          <div>

            <span className="author-name">
              {post.author || "Anonymous"}
            </span>

            <span className="post-date">
              {formattedDate}
            </span>

          </div>

        </div>

        <span className="post-category">
          STORY
        </span>

      </div>

      <div className="post-card-content">

        <h3>{post.title}</h3>

        <p className={`post-text ${expanded ? "expanded" : ""}`}>
          {content}
        </p>

        {content.length > 180 && (

          <button
            className="read-more-btn"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less ↑" : "Read full story →"}
          </button>

        )}

      </div>

      <div className="post-card-footer">

        <span className="post-reading-label">
          ✦ A STORY WORTH READING
        </span>

        {isOwner && (

          <div className="post-actions">

            <button
              className="edit-btn"
              onClick={handleEdit}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>

          </div>

        )}

      </div>

    </article>

  );

}

export default PostItem;