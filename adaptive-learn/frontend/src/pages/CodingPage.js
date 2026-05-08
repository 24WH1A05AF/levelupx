import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Editor from "@monaco-editor/react";
import { useSession } from "../context/SessionContext";
import "./CodingPage.css";

const LANGS = ["python", "javascript", "java"];

export default function CodingPage() {
  const { session, updateProgress } = useSession();
  const navigate = useNavigate();
  const sessionId = localStorage.getItem("sessionId");

  const [question, setQuestion] = useState(null);
  const [difficulty, setDifficulty] = useState(1);
  const [lang, setLang] = useState("python");
  const [code, setCode] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [hinting, setHinting] = useState(false);
  const [hints, setHints] = useState([]);
  const [activeTab, setActiveTab] = useState("problem");

  const diffLabel = { 1: "Easy", 2: "Medium", 3: "Hard" };
  const diffClass = { 1: "easy", 2: "medium", 3: "hard" };

  const fetchQuestion = useCallback(async () => {
    setLoading(true); setEvaluation(null); setHints([]); setActiveTab("problem");
    try {
      const topic = session?.topic || "all";
      const { data } = await axios.get(`/api/questions/coding?sessionId=${sessionId}&topic=${topic}`);
      setQuestion(data.question);
      setDifficulty(data.difficulty);
      setCode(data.question.starterCode?.[lang] || "");
    } catch {
      alert("Failed to load question.");
    } finally {
      setLoading(false);
    }
  }, [sessionId, session, lang]);

  useEffect(() => {
    if (!session && !sessionId) { navigate("/"); return; }
    fetchQuestion();
  }, []);

  const handleLangChange = (newLang) => {
    setLang(newLang);
    if (question?.starterCode?.[newLang]) setCode(question.starterCode[newLang]);
  };

  const handleEvaluate = async () => {
    if (!code.trim() || code === question?.starterCode?.[lang]) {
      alert("Please write your solution before submitting."); return;
    }
    setEvaluating(true); setActiveTab("feedback");
    try {
      const { data } = await axios.post("/api/evaluate/coding", {
        question: question.question, title: question.title,
        code, language: lang,
      });
      setEvaluation(data.evaluation);
      await updateProgress(sessionId, {
        type: "coding", questionId: question.id,
        correct: data.evaluation.correct,
        score: data.evaluation.score,
        feedback: data.evaluation.summary,
      });
    } catch {
      alert("Evaluation failed. Check backend and API key.");
    } finally {
      setEvaluating(false);
    }
  };

  const handleHint = async () => {
    setHinting(true);
    try {
      const { data } = await axios.post("/api/evaluate/hint", {
        question: question.question, code, hintNumber: hints.length + 1,
      });
      setHints(h => [...h, data.hint]);
    } finally {
      setHinting(false);
    }
  };

  if (loading) return (
    <div className="page-content" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div className="loader" style={{ margin: "0 auto 16px" }} />
        <p style={{ color: "var(--text-secondary)" }}>Loading challenge...</p>
      </div>
    </div>
  );

  return (
    <div className="coding-layout">
      <div className="coding-sidebar">
        <div className="sidebar-header">
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800 }}>
              {question?.title}
            </h1>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              <span className={`badge badge-${diffClass[difficulty]}`}>{diffLabel[difficulty]}</span>
              <span className="badge badge-accent">{question?.topic}</span>
            </div>
          </div>
        </div>

        <div className="sidebar-tabs">
          {["problem", "hints", "feedback"].map(t => (
            <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
              {t === "hints" && hints.length > 0 && <span className="tab-badge">{hints.length}</span>}
            </button>
          ))}
        </div>

        <div className="sidebar-body">
          {activeTab === "problem" && question && (
            <div className="problem-content">
              <p className="q-desc">{question.question}</p>
              {question.examples?.map((ex, i) => (
                <div key={i} className="example-block">
                  <div className="ex-label">Example {i + 1}</div>
                  <div className="ex-io"><span>Input:</span> <code>{ex.input}</code></div>
                  <div className="ex-io"><span>Output:</span> <code>{ex.output}</code></div>
                  {ex.explanation && <div className="ex-explanation">{ex.explanation}</div>}
                </div>
              ))}
            </div>
          )}

          {activeTab === "hints" && (
            <div className="hints-content">
              {hints.length === 0 && <p className="empty-text">No hints used yet. Click "Get Hint" when you're stuck.</p>}
              {hints.map((h, i) => (
                <div key={i} className="hint-item">
                  <span className="hint-num">Hint {i + 1}</span>
                  <p>{h}</p>
                </div>
              ))}
              {hints.length < 3 && (
                <button className="btn btn-secondary" onClick={handleHint} disabled={hinting} style={{ marginTop: 12 }}>
                  {hinting ? <><span className="loader" style={{ width: 14, height: 14 }} /> Getting hint...</> : "Get Hint"}
                </button>
              )}
            </div>
          )}

          {activeTab === "feedback" && (
            <div className="feedback-content">
              {evaluating && (
                <div className="evaluating-state">
                  <div className="loader" />
                  <p>AI is reviewing your code...</p>
                </div>
              )}
              {!evaluating && !evaluation && <p className="empty-text">Submit your solution to get AI feedback.</p>}
              {evaluation && !evaluating && (
                <div className="eval-result">
                  <div className="eval-score-row">
                    <div className="eval-score">
                      <span className={`score-num ${evaluation.score >= 7 ? "score-high" : evaluation.score >= 4 ? "score-mid" : "score-low"}`}>
                        {evaluation.score}
                      </span>
                      <span className="score-denom">/10</span>
                    </div>
                    <div>
                      <div className={`eval-verdict ${evaluation.correct ? "verdict-correct" : "verdict-wrong"}`}>
                        {evaluation.correct ? "✓ Correct" : "✗ Needs work"}
                      </div>
                      <div className="eval-complexity">
                        Time: {evaluation.timeComplexity} · Space: {evaluation.spaceComplexity}
                      </div>
                    </div>
                  </div>

                  <p className="eval-summary">{evaluation.summary}</p>

                  {evaluation.strengths?.length > 0 && (
                    <div className="eval-section">
                      <div className="eval-sec-title green">✓ Strengths</div>
                      {evaluation.strengths.map((s, i) => <div key={i} className="eval-item green-item">{s}</div>)}
                    </div>
                  )}

                  {evaluation.issues?.length > 0 && evaluation.issues[0] && (
                    <div className="eval-section">
                      <div className="eval-sec-title red">Issues</div>
                      {evaluation.issues.map((s, i) => <div key={i} className="eval-item red-item">{s}</div>)}
                    </div>
                  )}

                  {evaluation.optimizations?.length > 0 && (
                    <div className="eval-section">
                      <div className="eval-sec-title amber">Optimizations</div>
                      {evaluation.optimizations.map((s, i) => <div key={i} className="eval-item amber-item">{s}</div>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <button className="btn btn-secondary" onClick={fetchQuestion}>New Problem</button>
          <button className="btn btn-secondary" onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div className="coding-editor">
        <div className="editor-toolbar">
          <div className="lang-tabs">
            {LANGS.map(l => (
              <button key={l} className={`lang-tab ${lang === l ? "active" : ""}`} onClick={() => handleLangChange(l)}>
                {l}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={handleEvaluate} disabled={evaluating}>
            {evaluating ? <><span className="loader" style={{ width: 14, height: 14 }} />Evaluating...</> : "Submit & Evaluate"}
          </button>
        </div>
        <div className="editor-wrap">
          <Editor
            height="100%"
            language={lang === "javascript" ? "javascript" : lang}
            value={code}
            onChange={v => setCode(v || "")}
            theme="vs-dark"
            options={{
              fontSize: 14, minimap: { enabled: false },
              lineNumbers: "on", wordWrap: "on",
              fontFamily: "Space Mono, monospace",
              padding: { top: 16 },
              scrollBeyondLastLine: false,
            }}
          />
        </div>
      </div>
    </div>
  );
}
