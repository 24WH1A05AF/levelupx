import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { useSession } from "../context/SessionContext";
import "./ResultsPage.css";

export default function ResultsPage() {
  const { session } = useSession();
  const navigate = useNavigate();
  const sessionId = localStorage.getItem("sessionId");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) { navigate("/"); return; }
    axios.get(`/api/session/${sessionId}/stats`)
      .then(({ data }) => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [sessionId, navigate]);

  if (loading) return (
    <div className="page-content" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
      <div className="loader" />
    </div>
  );

  if (!stats) return <div className="page-content"><p>No session data found.</p></div>;

  const { stats: s, history = [], difficulty = {} } = stats;
  const diffLabel = { 1: "Easy", 2: "Medium", 3: "Hard" };

  const radarData = [
    { subject: "MCQ", score: s?.mcqAccuracy || 0, fullMark: 100 },
    { subject: "Coding", score: s?.codingAccuracy || 0, fullMark: 100 },
    { subject: "Descriptive", score: s?.descriptiveAvg ? s.descriptiveAvg * 10 : 0, fullMark: 100 },
  ];

  // Timeline of scores
  const timeline = history.slice(-10).map((h, i) => ({
    name: `#${i + 1}`,
    score: h.type === "descriptive" ? (h.score || 0) * 10 : (h.correct ? 100 : 0),
    type: h.type?.toUpperCase().slice(0, 3),
  }));

  const COLORS = { MCQ: "var(--accent)", COD: "var(--green)", DES: "var(--amber)" };

  return (
    <div className="page-content">
      <div className="page-header fade-up">
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800 }}>Your Results</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>Session overview for {stats.name}</p>
      </div>

      <div className="results-top fade-up">
        <div className="big-stat-card">
          <span className={`big-stat ${s?.accuracy >= 70 ? "score-high" : s?.accuracy >= 40 ? "score-mid" : "score-low"}`}>
            {s?.accuracy || 0}%
          </span>
          <span className="big-stat-label">Overall Accuracy</span>
          <span className="big-stat-sub">{s?.totalCorrect || 0} of {s?.totalAttempts || 0} correct</span>
        </div>
        <div className="type-stats">
          {[
            { label: "MCQ", correct: stats.score?.mcq || 0, total: stats.attempts?.mcq || 0, acc: s?.mcqAccuracy || 0, color: "accent" },
            { label: "Coding", correct: stats.score?.coding || 0, total: stats.attempts?.coding || 0, acc: s?.codingAccuracy || 0, color: "green" },
            { label: "Descriptive", correct: null, total: stats.attempts?.descriptive || 0, acc: s?.descriptiveAvg || 0, color: "amber", isDesc: true },
          ].map(t => (
            <div key={t.label} className={`type-stat-card tc-${t.color}`}>
              <div className="ts-label">{t.label}</div>
              {t.isDesc
                ? <div className="ts-score">{t.acc}<span className="ts-unit">/10 avg</span></div>
                : <div className="ts-score">{t.acc}<span className="ts-unit">%</span></div>
              }
              <div className="ts-sub">{t.total} attempted</div>
              <div className={`badge badge-${difficulty[t.label.toLowerCase()] === 1 ? "easy" : difficulty[t.label.toLowerCase()] === 2 ? "medium" : "hard"}`} style={{ marginTop: 8 }}>
                Level: {diffLabel[difficulty[t.label.toLowerCase()]] || "Easy"}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="charts-row fade-up">
        <div className="chart-card card">
          <h3 className="chart-title">Performance Radar</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--text-secondary)", fontSize: 12 }} />
              <Radar name="Score" dataKey="score" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card card">
          <h3 className="chart-title">Recent Attempts</h3>
          {timeline.length === 0
            ? <p style={{ color: "var(--text-muted)", fontSize: 13, padding: "32px 0", textAlign: "center" }}>No attempts yet</p>
            : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={timeline} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                    formatter={(v, n, p) => [`${v}%`, p.payload.type]}
                  />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {timeline.map((t, i) => <Cell key={i} fill={COLORS[t.type] || "var(--accent)"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )
          }
        </div>
      </div>

      <div className="results-actions fade-up">
        <button className="btn btn-primary" onClick={() => navigate("/dashboard")}>← Dashboard</button>
        <button className="btn btn-secondary" onClick={() => navigate("/mcq")}>Continue MCQ</button>
        <button className="btn btn-secondary" onClick={() => navigate("/coding")}>Continue Coding</button>
        <button className="btn btn-secondary" onClick={() => navigate("/descriptive")}>Continue Descriptive</button>
      </div>
    </div>
  );
}
