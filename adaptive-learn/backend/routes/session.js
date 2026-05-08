const express = require("express");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();

// In-memory session store (use DB in production)
const sessions = {};

// ---------------- CREATE SESSION ----------------
router.post("/create", (req, res) => {
  const { topic, name } = req.body;
  const sessionId = uuidv4();

  sessions[sessionId] = {
    id: sessionId,
    name: name || "Learner",
    topic: topic || "data-structures",
    startedAt: new Date().toISOString(),
    score: { mcq: 0, coding: 0, descriptive: 0 },
    attempts: { mcq: 0, coding: 0, descriptive: 0 },
    difficulty: { mcq: 1, coding: 1, descriptive: 1 },
    answeredIds: [],
    history: [],
  };

  res.json({ sessionId, session: sessions[sessionId] });
});

// ---------------- GET STATS (⚠️ MUST COME FIRST) ----------------
router.get("/:sessionId/stats", (req, res) => {
  const session = sessions[req.params.sessionId];

  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  const totalAttempts = Object.values(session.attempts).reduce((a, b) => a + b, 0);
  const totalCorrect = Object.values(session.score).reduce((a, b) => a + b, 0);

  const accuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const descriptiveScores = session.history
    .filter((h) => h.type === "descriptive")
    .map((h) => h.score || 0);

  const descriptiveAvg =
    descriptiveScores.length > 0
      ? Math.round(
          descriptiveScores.reduce((a, b) => a + b, 0) /
            descriptiveScores.length
        )
      : 0;

  res.json({
    ...session,
    stats: {
      totalAttempts,
      totalCorrect,
      accuracy,
      mcqAccuracy:
        session.attempts.mcq > 0
          ? Math.round((session.score.mcq / session.attempts.mcq) * 100)
          : 0,
      codingAccuracy:
        session.attempts.coding > 0
          ? Math.round((session.score.coding / session.attempts.coding) * 100)
          : 0,
      descriptiveAvg,
      currentLevel: session.difficulty,
    },
  });
});

// ---------------- GET SESSION ----------------
router.get("/:sessionId", (req, res) => {
  const session = sessions[req.params.sessionId];

  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  res.json(session);
});

// ---------------- UPDATE PROGRESS ----------------
router.patch("/:sessionId/progress", (req, res) => {
  const session = sessions[req.params.sessionId];

  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  const { type, questionId, correct, score, feedback } = req.body;

  // ✅ Validate type
  if (!["mcq", "coding", "descriptive"].includes(type)) {
    return res.status(400).json({ error: "Invalid type" });
  }

  // ✅ Avoid duplicate question IDs
  if (questionId && !session.answeredIds.includes(questionId)) {
    session.answeredIds.push(questionId);
  }

  // ✅ Update attempts
  session.attempts[type] = (session.attempts[type] || 0) + 1;

  // ✅ Update score
  if (correct) {
    session.score[type] = (session.score[type] || 0) + 1;
  }

  // ✅ Adaptive difficulty
  const attempts = session.attempts[type];
  const correctRate = attempts > 0 ? session.score[type] / attempts : 0;

  if (attempts >= 2) {
    if (correctRate >= 0.75 && session.difficulty[type] < 3) {
      session.difficulty[type] += 1;
    } else if (correctRate < 0.4 && session.difficulty[type] > 1) {
      session.difficulty[type] -= 1;
    }
  }

  // ✅ Save history
  session.history.push({
    type,
    questionId,
    correct,
    score,
    feedback,
    timestamp: new Date().toISOString(),
    difficulty: session.difficulty[type],
  });

  res.json({
    session,
    newDifficulty: session.difficulty[type],
  });
});

// ---------------- EXPORT ----------------
module.exports = router;
module.exports.sessions = sessions;