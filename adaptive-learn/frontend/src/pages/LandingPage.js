import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import "./LandingPage.css";

const topics = [
  { id: "all", label: "All Topics", icon: "◈" },
  { id: "data-structures", label: "Data Structures", icon: "⬡" },
  { id: "algorithms", label: "Algorithms", icon: "⟳" },
  { id: "oop", label: "OOP & Design", icon: "◉" },
  { id: "databases", label: "Databases", icon: "▣" },
  { id: "system-design", label: "System Design", icon: "◫" },
];

const features = [
  {
    icon: "◈",
    title: "Adaptive Difficulty",
    desc: "Questions automatically adjust to your skill level across all types.",
  },
  {
    icon: "⬢",
    title: "AI-Powered Evaluation",
    desc: "Descriptive answers and code are graded instantly with detailed feedback.",
  },
  {
    icon: "▣",
    title: "Three Question Types",
    desc: "MCQs, coding challenges, and descriptive answers in one platform.",
  },
  {
    icon: "◉",
    title: "Instant Feedback",
    desc: "Learn from every attempt with explanations and hints.",
  },
];

export default function LandingPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [topic, setTopic] = useState("all");
  const [error, setError] = useState("");

  const { createSession, loading } = useSession();
  const navigate = useNavigate();

  const handleStart = async () => {
    // Name Validation
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    // Email Validation
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Password Validation
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");

    // Save User Details
    localStorage.setItem("userName", name.trim());
    localStorage.setItem("userEmail", email.trim());
    localStorage.setItem("userPassword", password);

    const sessionId = await createSession(name.trim(), topic);

    if (sessionId) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="landing">
      {/* Background */}
      <div className="landing-bg">
        <div className="grid-overlay" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>

      <div className="landing-inner">
        {/* Hero Section */}
        <div className="landing-hero fade-up">
          <div className="hero-badge badge badge-accent">
            Beta · Adaptive Learning
          </div>

          <h1 className="hero-title">
            Master CS
            <br />
            <span className="hero-accent">Intelligently</span>
          </h1>

          <p className="hero-sub">
            Login with your details and begin a personalized learning journey
            with MCQs, coding, and AI-based evaluations.
          </p>
        </div>

        {/* Login Form */}
        <div
          className="landing-form card fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <h2 className="form-title">Login / Start Session</h2>

          {/* Name */}
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="e.g. Priya Sharma"
              className="form-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. priya@gmail.com"
              className="form-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="form-input"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleStart()}
            />
          </div>

          {/* Topic Selection */}
          <div className="form-group">
            <label>Focus Topic</label>

            <div className="topic-grid">
              {topics.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  className={`topic-btn ${
                    topic === t.id ? "selected" : ""
                  }`}
                  onClick={() => setTopic(t.id)}
                >
                  <span className="topic-icon">{t.icon}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && <span className="form-error">{error}</span>}

          {/* Submit Button */}
          <button
            className="btn btn-primary"
            style={{ width: "100%", padding: "13px", marginTop: "18px" }}
            onClick={handleStart}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="loader" /> Starting...
              </>
            ) : (
              "Login & Begin Learning →"
            )}
          </button>
        </div>

        {/* Features */}
        <div
          className="features-grid fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}