import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import "./Dashboard.css";

const modeCards = [
  {
    path: "/mcq", label: "MCQ Challenge",
    icon: "◈", desc: "Test conceptual knowledge with adaptive multiple-choice questions.",
    color: "accent", badge: "Auto-graded"
  },
  {
    path: "/coding", label: "Coding Problems",
    icon: "⌥", desc: "Solve algorithm problems with AI code review and hints.",
    color: "green", badge: "AI Reviewed"
  },
  {
    path: "/descriptive", label: "Descriptive Answers",
    icon: "✦", desc: "Write structured explanations graded by AI on clarity and completeness.",
    color: "amber", badge: "AI Graded"
  },
];

export default function Dashboard() {
  const { session, refreshSession } = useSession();
  const navigate = useNavigate();

  const sessionId = localStorage.getItem("sessionId");

  useEffect(() => {
    if (!session && sessionId) refreshSession(sessionId);
    else if (!session && !sessionId) navigate("/");
  }, [session, sessionId, navigate, refreshSession]);

  if (!session) return <div className="page-content"><div className="loader" /></div>;

  const totalAttempts = Object.values(session.attempts || {}).reduce((a, b) => a + b, 0);
  const totalCorrect = Object.values(session.score || {}).reduce((a, b) => a + b, 0);
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const diffMap = { 1: "Easy", 2: "Medium", 3: "Hard" };

  return (
    <div className="page-content">
      <div className="page-header fade-up">
        <h1>Welcome back, {session.name} 👋</h1>
        <p>Your adaptive learning session — difficulty adjusts as you improve.</p>
      </div>

      <div className="stats-row fade-up">
        <div className="stat-card">
          <span className="stat-value">{totalAttempts}</span>
          <span className="stat-label">Total Attempts</span>
        </div>
        <div className="stat-card">
          <span className="stat-value score-high">{totalCorrect}</span>
          <span className="stat-label">Correct</span>
        </div>
        <div className="stat-card">
          <span className={`stat-value ${accuracy >= 70 ? "score-high" : accuracy >= 40 ? "score-mid" : "score-low"}`}>
            {accuracy}%
          </span>
          <span className="stat-label">Accuracy</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: "var(--accent)" }}>
            {diffMap[session.difficulty?.mcq] || "Easy"}
          </span>
          <span className="stat-label">Current Level</span>
        </div>
      </div>

      <div className="diff-row fade-up">
        {["mcq", "coding", "descriptive"].map(type => (
          <div key={type} className="diff-pill">
            <span className="diff-type">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
            <span className={`badge badge-${session.difficulty?.[type] === 1 ? "easy" : session.difficulty?.[type] === 2 ? "medium" : "hard"}`}>
              {diffMap[session.difficulty?.[type]] || "Easy"}
            </span>
            <span className="diff-score">{session.score?.[type] || 0}/{session.attempts?.[type] || 0}</span>
          </div>
        ))}
      </div>

      <div className="mode-grid fade-up">
        {modeCards.map(card => (
          <Link key={card.path} to={card.path} className={`mode-card mode-card--${card.color}`}>
            <div className="mode-card-top">
              <span className="mode-icon">{card.icon}</span>
              <span className="badge badge-accent">{card.badge}</span>
            </div>
            <h2 className="mode-label">{card.label}</h2>
            <p className="mode-desc">{card.desc}</p>
            <span className="mode-arrow">Start →</span>
          </Link>
        ))}
      </div>

      {session.history && session.history.length > 0 && (
        <div className="recent-section fade-up">
          <h2 className="section-title">Recent Activity</h2>
          <div className="recent-list">
            {[...session.history].reverse().slice(0, 5).map((h, i) => (
              <div key={i} className="recent-item">
                <span className={`recent-dot ${h.correct || (h.score > 6) ? "dot-green" : "dot-red"}`} />
                <span className="recent-type">{h.type?.toUpperCase()}</span>
                <span className="recent-status">
                  {h.type === "descriptive" ? `Score: ${h.score}/10` : h.correct ? "Correct" : "Incorrect"}
                </span>
                <span className={`recent-diff badge-${h.difficulty === 1 ? "easy" : h.difficulty === 2 ? "medium" : "hard"} badge`}>
                  {diffMap[h.difficulty]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
