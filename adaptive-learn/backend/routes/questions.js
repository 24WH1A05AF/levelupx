const express = require("express");
const router = express.Router();
const questionBank = require("../models/questionBank");
const { sessions } = require("./session");

// Get next question based on session adaptive difficulty
router.get("/:type", (req, res) => {
  const { type } = req.params; // mcq, coding, descriptive
  const { sessionId, topic } = req.query;

  if (!["mcq", "coding", "descriptive"].includes(type)) {
    return res.status(400).json({ error: "Invalid question type" });
  }

  const pool = questionBank[type];
  if (!pool) return res.status(404).json({ error: "Question pool not found" });

  let session = sessionId ? sessions[sessionId] : null;
  const difficulty = session ? session.difficulty[type] : 1;
  const answeredIds = session ? session.answeredIds : [];

  // Filter by difficulty and topic
  let filtered = pool.filter(q => q.difficulty === difficulty && !answeredIds.includes(q.id));
  if (topic && topic !== "all") {
    filtered = filtered.filter(q => q.topic === topic);
  }

  // Fallback: any difficulty if none found
  if (filtered.length === 0) {
    filtered = pool.filter(q => !answeredIds.includes(q.id));
    if (topic && topic !== "all") {
      filtered = filtered.filter(q => q.topic === topic);
    }
  }

  // Final fallback: allow repeats
  if (filtered.length === 0) {
    filtered = pool;
  }

  const question = filtered[Math.floor(Math.random() * filtered.length)];

  // Don't expose answer for MCQ
  if (type === "mcq") {
    const { answer, explanation, ...safeQ } = question;
    return res.json({ question: safeQ, difficulty });
  }

  res.json({ question, difficulty });
});

// Get all topics
router.get("/meta/topics", (req, res) => {
  const topics = new Set();
  Object.values(questionBank).forEach(pool => {
    pool.forEach(q => topics.add(q.topic));
  });
  res.json({ topics: [...topics] });
});

// Check MCQ answer
router.post("/mcq/check", (req, res) => {
  const { questionId, selectedAnswer } = req.body;
  const question = questionBank.mcq.find(q => q.id === questionId);

  if (!question) return res.status(404).json({ error: "Question not found" });

  const correct = selectedAnswer === question.answer;
  res.json({
    correct,
    correctAnswer: question.answer,
    explanation: question.explanation,
    selectedAnswer
  });
});

module.exports = router;
