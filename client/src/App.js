import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import axios from "axios";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import Login from "./components/Login";
import Register from "./components/Register";

import "./App.css";
import API_URL from "./config";

function App() {

  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [authView, setAuthView] = useState(null);

  // Restore token
  const token = localStorage.getItem("token");

  // Fetch posts
  const fetchPosts = useCallback(async () => {
    try {
      setError("");

      const res = await axios.get(`${API_URL}/posts`);

      const sortedPosts = res.data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setPosts(sortedPosts);

    } catch (err) {
      console.error(err);
      setError("Unable to load blog posts.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Login
  const handleLogin = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);
    setAuthView(null);

    setMessage(`Welcome back, ${data.user.username}!`);

    fetchPosts();
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setSelectedPost(null);
    setAuthView(null);

    setMessage("You have logged out successfully.");
  };

  // Search
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const search = searchTerm.toLowerCase();

      return (
        post.title?.toLowerCase().includes(search) ||
        post.content?.toLowerCase().includes(search) ||
        post.author?.toLowerCase().includes(search)
      );
    });
  }, [posts, searchTerm]);

  // Write navigation
  const handleWriteClick = () => {

    if (!user || !token) {
      setAuthView("login");
      return;
    }

    document.getElementById("write-section")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // Authentication pages
  if (authView === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onSwitch={() => setAuthView("register")}
        onBack={() => setAuthView(null)}
      />
    );
  }

  if (authView === "register") {
    return (
      <Register
        onSwitch={() => setAuthView("login")}
        onBack={() => setAuthView(null)}
      />
    );
  }

  return (

    <div className="app-container">

      {/* Navigation */}

      <nav className="navbar">

        <div className="nav-logo">
          <span className="logo-icon">i</span>
          <span>inkwell.</span>
        </div>

        <div className="nav-links">

          <a href="#home">Home</a>
          <a href="#stories">Stories</a>

          {user && token ? (

            <>
              <span className="welcome-user">
                Hello, {user.username}
              </span>

              <button
                className="nav-write-btn"
                onClick={handleWriteClick}
              >
                Start Writing ↗
              </button>

              <button
                className="auth-nav-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>

          ) : (

            <>
              <button
                className="auth-nav-btn"
                onClick={() => setAuthView("login")}
              >
                Login
              </button>

              <button
                className="nav-write-btn"
                onClick={() => setAuthView("register")}
              >
                Join Inkwell ↗
              </button>
            </>

          )}

        </div>

      </nav>

      <main>

        {/* Hero */}

        <section className="hero-section" id="home">

          <div className="hero-content">

            <p className="hero-label">
              A SPACE FOR YOUR THOUGHTS
            </p>

            <h1>
              Ideas worth
              <br />
              <span>sharing.</span>
            </h1>

            <p className="hero-description">
              Every great story starts with a thought.
              Share your ideas, express your creativity,
              and discover stories that inspire.
            </p>

            <button
              className="hero-button"
              onClick={handleWriteClick}
            >
              {user ? "Write a new story" : "Start your journey"}
              <span> →</span>
            </button>

          </div>

          <div className="hero-visual">

            <div className="hero-decoration decoration-one"></div>
            <div className="hero-decoration decoration-two"></div>

            <div className="hero-note">

              <span className="note-icon">✦</span>

              <p>Words have the power to inspire.</p>

              <span className="note-author">
                — The Inkwell Community
              </span>

            </div>

            <div className="hero-circle">✍</div>

          </div>

        </section>

        {/* Writing Section */}

        {user && token && (

          <section className="write-section" id="write-section">

            <div className="section-heading">

              <div>

                <span className="section-label">
                  YOUR CREATIVE SPACE
                </span>

                <h2>
                  {selectedPost
                    ? "Edit your story"
                    : "What's on your mind?"}
                </h2>

              </div>

              <span className="section-number">
                01 / WRITE
              </span>

            </div>

            {message && (
              <div className="success-msg">
                ✓ {message}
              </div>
            )}

            <PostForm
              fetchPosts={fetchPosts}
              selectedPost={selectedPost}
              setSelectedPost={setSelectedPost}
              setMessage={setMessage}
            />

          </section>

        )}

        {/* Stories */}

        <section className="stories-section" id="stories">

          <div className="section-heading stories-heading">

            <div>

              <span className="section-label">
                THE LATEST STORIES
              </span>

              <h2>Explore ideas.</h2>

            </div>

            <span className="section-number">
              02 / DISCOVER
            </span>

          </div>

          {/* Search */}

          <div className="search-container">

            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search stories, topics or authors..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (

              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>

            )}

          </div>

          <div className="feed-info">

            <span>
              {searchTerm ? "SEARCH RESULTS" : "RECENTLY PUBLISHED"}
            </span>

            <span>
              {filteredPosts.length} STORIES
            </span>

          </div>

          {error && (
            <div className="error-msg">{error}</div>
          )}

          {loading ? (

            <div className="loading-state">
              <div className="loader"></div>
              <p>Discovering stories...</p>
            </div>

          ) : (

            <PostList
              posts={filteredPosts}
              fetchPosts={fetchPosts}
              setSelectedPost={setSelectedPost}
              selectedPost={selectedPost}
              user={user}
            />

          )}

        </section>

      </main>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-logo">
          <span className="logo-icon">i</span>
          inkwell.
        </div>

        <p>A little space for big ideas.</p>

        <span className="footer-copy">
          © {new Date().getFullYear()} Inkwell. All Rights Reserved. Developed by Kaveri V.
        </span>

      </footer>

    </div>
  );
}

export default App;