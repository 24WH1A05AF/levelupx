import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import "./NavBar.css";

const navItems = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/mcq", label: "MCQ" },
  { path: "/coding", label: "Coding" },
  { path: "/descriptive", label: "Descriptive" },
  { path: "/results", label: "Results" },
];

export default function NavBar() {
  const { pathname } = useLocation();
  const { session } = useSession();
  const navigate = useNavigate();

  const totalScore = session
    ? Object.values(session.score || {}).reduce((a, b) => a + b, 0)
    : 0;
  const totalAttempts = session
    ? Object.values(session.attempts || {}).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="navbar-brand">
          <span className="brand-icon">⬡</span>
          <span>AdaptiveLearn</span>
        </Link>
        <div className="navbar-links">
          {navItems.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${pathname === path ? "active" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="navbar-right">
          {session && (
            <div className="session-badge">
              <span className="session-name">{session.name}</span>
              <span className="session-score">{totalScore}/{totalAttempts}</span>
            </div>
          )}
          {!session && (
            <button className="btn btn-primary" style={{fontSize:13,padding:'7px 16px'}} onClick={() => navigate("/")}>
              Start Session
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
