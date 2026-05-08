import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSession } from "../context/SessionContext";
import "./DescriptivePage.css";

export default function DescriptivePage() {
  const { session, updateProgress } = useSession();
  const navigate = useNavigate();
  const sessionId = localStorage.getItem("sessionId");

  const [question, setQuestion] = useState(null);
  const [difficulty, setDifficulty] = useState(1);
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);

  const diffLabel = { 1: "Easy", 2: "Medium", 3: "Hard" };
  const diffClass = { 1: "easy", 2: "medium", 3: "hard" };
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  const fetchQuestion = useCallback(async () => {
    setLoading(true); setEvaluation(null); setAnswer("");
    try {
      const topic = session?.topic || "all";
      const { data } = await axios.get(`/api/questions/descriptive?sessionId=${sessionId}&topic=${topic}`);
      setQuestion(data.question);
      setDifficulty(data.difficulty);
    } catch {
      alert("Failed to load question.");
    } finally {
      setLoading(false);
    }
  }, [sessionId, session]);

  useEffect(() => {
    if (!session && !sessionId) { navigate("/"); return; }
    fetchQuestion();
  }, []);

  const handleSubmit = async () => {
    if (wordCount < 20) { alert("Please write a more complete answer (at least 20 words)."); return; }
    setEvaluating(true);
    try {
      const { data } = await axios.post("/api/evaluate/descriptive", {
        question: question.question,
        answer,
        rubric: question.rubric,
        expectedLength: question.expectedLength,
      });
      setEvaluation(data.evaluation);
      await updateProgress(sessionId, {
        type: "descriptive", questionId: question.id,
        correct: data.evaluation.score >= 6,
        score: data.evaluation.score,
        feedback: data.evaluation.summary,
      });
    } catch (err) {
      alert("Evaluation failed. Check backend and API key.");
    } finally {
      setEvaluating(false);
    }
  };

  if (loading) return (
    <div className="page-content" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div className="loader" style={{ margin: "0 auto 16px" }} />
        <p style={{ color: "var(--text-secondary)" }}>Loading question...</p>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-header desc-header fade-up">
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800 }}>Descriptive Answer</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>Write a structured, detailed response</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span className={`badge badge-${diffClass[difficulty]}`}>{diffLabel[difficulty]}</span>
          <span className="badge badge-accent">{question?.topic}</span>
        </div>
      </div>

      <div className="desc-card card fade-up">
        <div className="q-text">{question?.question}</div>
        {question?.expectedLength && (
          <div className="q-hint">Expected length: {question.expectedLength}</div>
        )}
        {question?.rubric && (
          <div className="rubric-box">
            <div className="rubric-label">Evaluation Criteria</div>
            <div className="rubric-list">
              {question.rubric.map((r, i) => (
                <span key={i} className="rubric-item">◈ {r}</span>
              ))}
            </div>
          </div>
        )}

        <div className="textarea-wrap">
          <textarea
            className="desc-textarea"
            placeholder="Write your answer here. Be structured, use examples, and explain your reasoning clearly..."
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            disabled={evaluating || !!evaluation}
            rows={12}
          />
          <div className="textarea-footer">
            <span className={`word-count ${wordCount < 20 ? "low" : wordCount >= 100 ? "good" : "ok"}`}>
              {wordCount} words
            </span>
          </div>
        </div>

        {!evaluation && (
          <div className="desc-actions">
            <button className="btn btn-primary" onClick={handleSubmit} disabled={evaluating || wordCount < 10}>
              {evaluating ? <><span className="loader" style={{ width: 14, height: 14 }} />AI is grading...</> : "Submit for AI Evaluation"}
            </button>
            <button className="btn btn-secondary" onClick={fetchQuestion} disabled={evaluating}>New Question</button>
            <button className="btn btn-ghost" onClick={() => navigate("/dashboard")}>Dashboard</button>
          </div>
        )}
      </div>

      {evaluation && (
        <div className="eval-panel card fade-up">
          <div className="eval-header">
            <div className="eval-score-wrap">
              <span className={`eval-big-score ${evaluation.score >= 7 ? "score-high" : evaluation.score >= 5 ? "score-mid" : "score-low"}`}>
                {evaluation.score}
              </span>
              <span className="eval-out">/10</span>
              <span className={`eval-grade grade-${evaluation.grade?.toLowerCase().replace(" ", "-")}`}>
                {evaluation.grade}
              </span>
            </div>
          </div>

          <p className="eval-summary">{evaluation.summary}</p>

          <div className="rubric-scores">
            {evaluation.rubricScores && Object.entries(evaluation.rubricScores).map(([key, val]) => (
              <div key={key} className="rubric-score-item">
                <div className="rs-label">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
                <div className="rs-bar-wrap">
                  <div className="rs-bar" style={{ width: `${val * 10}%`, background: val >= 7 ? "var(--green)" : val >= 5 ? "var(--amber)" : "var(--red)" }} />
                </div>
                <div className="rs-val">{val}/10</div>
              </div>
            ))}
          </div>

          <div className="eval-cols">
            {evaluation.strengths?.length > 0 && (
              <div className="eval-col">
                <div className="eval-col-title green-title">✓ Strengths</div>
                {evaluation.strengths.map((s, i) => <div key={i} className="eval-col-item green-item">{s}</div>)}
              </div>
            )}
            {evaluation.improvements?.length > 0 && (
              <div className="eval-col">
                <div className="eval-col-title amber-title">↑ Improvements</div>
                {evaluation.improvements.map((s, i) => <div key={i} className="eval-col-item amber-item">{s}</div>)}
              </div>
            )}
          </div>

          {evaluation.sampleAnswer && (
            <div className="sample-answer">
              <div className="sample-label">Model Answer Highlights</div>
              <p>{evaluation.sampleAnswer}</p>
            </div>
          )}

          <div className="desc-actions" style={{ marginTop: 24 }}>
            <button className="btn btn-primary" onClick={fetchQuestion}>Next Question →</button>
            <button className="btn btn-secondary" onClick={() => navigate("/dashboard")}>Dashboard</button>
          </div>
        </div>
      )}
    </div>
  );
}
