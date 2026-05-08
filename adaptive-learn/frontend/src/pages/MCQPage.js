import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSession } from "../context/SessionContext";
import "./MCQPage.css";

export default function MCQPage() {
  const { session, updateProgress } = useSession();
  const navigate = useNavigate();
  const sessionId = localStorage.getItem("sessionId");

  const [question, setQuestion] = useState(null);
  const [difficulty, setDifficulty] = useState(1);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [streak, setStreak] = useState(0);
  const [count, setCount] = useState(0);

  const diffLabel = { 1: "Easy", 2: "Medium", 3: "Hard" };
  const diffClass = { 1: "easy", 2: "medium", 3: "hard" };

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setSelected(null);
    setResult(null);

    try {
      const topic = session?.topic || "all";

      const { data } = await axios.get(
        `/api/questions/mcq?sessionId=${sessionId}&topic=${topic}`
      );

      setQuestion(data.question);
      setDifficulty(data.difficulty);
    } catch {
      alert("Failed to load question. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [sessionId, session]);

  useEffect(() => {
    if (!session && !sessionId) {
      navigate("/");
      return;
    }

    fetchQuestion();
  }, []);

  const handleSelect = async (option) => {
    if (result || checking) return;

    setSelected(option);
    setChecking(true);

    try {
      const { data } = await axios.post("/api/questions/mcq/check", {
        questionId: question.id,
        selectedAnswer: option,
      });

      setResult(data);
      setCount((c) => c + 1);

      if (data.correct) {
        setStreak((s) => s + 1);
      } else {
        setStreak(0);
      }

      await updateProgress(sessionId, {
        type: "mcq",
        questionId: question.id,
        correct: data.correct,
        score: data.correct ? 1 : 0,
        feedback: data.explanation,
      });
    } finally {
      setChecking(false);
    }
  };

  if (loading) {
    return (
      <div
        className="page-content"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div className="loader" style={{ margin: "0 auto 16px" }} />
          <p style={{ color: "var(--text-secondary)" }}>
            Loading question...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="mcq-header fade-up">
        <div>
          <h1
            className="page-header"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            MCQ Challenge
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
            Select the best answer
          </p>
        </div>

        <div className="mcq-meta">
          <span className={`badge badge-${diffClass[difficulty]}`}>
            {diffLabel[difficulty]}
          </span>

          {streak >= 2 && (
            <span className="streak-badge">🔥 {streak} streak</span>
          )}

          <span className="count-badge">{count} answered</span>
        </div>
      </div>

      {question && (
        <div className="mcq-card card fade-up">
          <div
            className="q-topic badge badge-accent"
            style={{ marginBottom: 16 }}
          >
            {question.topic}
          </div>

          <h2 className="q-text">{question.question}</h2>

          <div className="options-grid">
            {question.options.map((opt, i) => {
              let cls = "option-btn";

              // ✅ FIXED LOGIC
              if (selected === opt && result) {
                cls += result.correct ? " correct" : " incorrect";
              } else if (
                result &&
                opt === result.correctAnswer &&
                !result.correct
              ) {
                cls += " reveal-correct";
              }

              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => handleSelect(opt)}
                  disabled={!!result || checking}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + i)}
                  </span>

                  <span className="option-text">{opt}</span>

                  {result && opt === result.correctAnswer && (
                    <span className="option-check">✓</span>
                  )}
                </button>
              );
            })}
          </div>

          {result && (
            <div
              className={`feedback-box ${
                result.correct
                  ? "feedback-correct"
                  : "feedback-incorrect"
              }`}
            >
              <div className="feedback-header">
                {result.correct ? "✓ Correct!" : "✗ Incorrect"}
              </div>

              <p className="feedback-text">{result.explanation}</p>
            </div>
          )}

          <div className="mcq-actions">
            <button className="btn btn-primary" onClick={fetchQuestion}>
              {result ? "Next Question →" : "Skip"}
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}