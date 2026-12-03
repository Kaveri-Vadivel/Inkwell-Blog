import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config";

const initialForm = {
  title: "",
  content: ""
};

function PostForm({
  fetchPosts,
  selectedPost,
  setSelectedPost,
  setMessage
}) {

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    if (selectedPost) {

      setForm({
        _id: selectedPost._id,
        title: selectedPost.title || "",
        content: selectedPost.content || ""
      });

    } else {

      setForm(initialForm);

    }

  }, [selectedPost]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    const token = localStorage.getItem("token");

    try {

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      if (form._id) {

        await axios.put(
          `${API_URL}/posts/${form._id}`,
          form,
          config
        );

        setMessage("Your story has been updated successfully!");

      } else {

        await axios.post(
          `${API_URL}/posts`,
          form,
          config
        );

        setMessage("Your story has been published successfully!");

      }

      setForm(initialForm);
      setSelectedPost(null);

      await fetchPosts();

      setTimeout(() => setMessage(""), 3000);

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.message ||
        "Unable to save your story."
      );

    } finally {

      setLoading(false);

    }

  };

  const handleCancel = () => {

    setForm(initialForm);
    setSelectedPost(null);
    setError("");

  };

  return (

    <div className="editor-card">

      <form onSubmit={handleSubmit} className="post-form">

        <div className="editor-top">

          <span className="editor-icon">✍</span>

          <div>

            <h3>
              {form._id
                ? "Refine your story"
                : "Create something wonderful"}
            </h3>

            <p>
              Your thoughts deserve to be heard.
            </p>

          </div>

        </div>

        <div className="form-group">

          <label htmlFor="title">STORY TITLE</label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="Give your story a meaningful title..."
            value={form.title}
            onChange={handleChange}
            required
            maxLength={150}
          />

        </div>

        <div className="form-group">

          <label htmlFor="content">YOUR STORY</label>

          <textarea
            id="content"
            name="content"
            placeholder="Start writing your thoughts here..."
            value={form.content}
            onChange={handleChange}
            required
          />

          <div className="character-count">
            {form.content.length} characters
          </div>

        </div>

        {error && (
          <div className="form-error">{error}</div>
        )}

        <div className="form-actions">

          <button
            type="submit"
            className="publish-btn"
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : form._id
                ? "Update Story →"
                : "Publish Story →"}
          </button>

          {form._id && (

            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel Editing
            </button>

          )}

        </div>

      </form>

    </div>

  );

}

export default PostForm;