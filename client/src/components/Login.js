import { useState } from "react";
import axios from "axios";
import API_URL from "../config";

function Login({ onLogin, onSwitch, onBack }) {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

    try {
      const response = await axios.post(
        `${API_URL}/auth/login`,
        form
      );

      onLogin(response.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <button className="auth-back" onClick={onBack}>
          ← Back to stories
        </button>

        <div className="auth-logo">
          <span className="logo-icon">i</span>
          inkwell.
        </div>

        <span className="section-label">WELCOME BACK</span>

        <h1>Continue your story.</h1>

        <p className="auth-description">
          Sign in to share your thoughts and explore your creative space.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="login-email">EMAIL ADDRESS</label>

            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">PASSWORD</label>

            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <div className="form-error">{error}</div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?

          <button onClick={onSwitch}>
            Create an account
          </button>
        </p>

      </div>

    </div>
  );
}

export default Login;