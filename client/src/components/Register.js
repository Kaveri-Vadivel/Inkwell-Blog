import { useState } from "react";
import axios from "axios";
import API_URL from "../config";

function Register({ onSwitch, onBack }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        `${API_URL}/auth/register`,
        {
          username: form.username,
          email: form.email,
          password: form.password
        }
      );

      setSuccess("Account created successfully! Please log in.");

      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

      setTimeout(() => {
        onSwitch();
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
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

        <span className="section-label">JOIN THE COMMUNITY</span>

        <h1>Your story starts here.</h1>

        <p className="auth-description">
          Create an account and become part of a community
          that loves sharing ideas.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="register-username">USERNAME</label>

            <input
              id="register-username"
              type="text"
              name="username"
              placeholder="Choose a username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email">EMAIL ADDRESS</label>

            <input
              id="register-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password">PASSWORD</label>

            <input
              id="register-password"
              type="password"
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">CONFIRM PASSWORD</label>

            <input
              id="confirm-password"
              type="password"
              name="confirmPassword"
              placeholder="Enter your password again"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <div className="form-error">{error}</div>
          )}

          {success && (
            <div className="success-msg">{success}</div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create Account →"}
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?

          <button onClick={onSwitch}>
            Sign in
          </button>
        </p>

      </div>

    </div>
  );
}

export default Register;