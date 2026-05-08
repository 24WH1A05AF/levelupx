
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const questionsRouter = require("./routes/questions");
const evaluateRouter = require("./routes/evaluate");
const sessionRouter = require("./routes/session");
const PORT = process.env.PORT || 5000;

const app = express();

// ✅ ADD THIS LINE
app.set("trust proxy", 1);

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Rate limiter
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { error: "Too many requests. Please slow down." },
});
app.use("/api/", limiter);

// Routes
app.use("/api/questions", questionsRouter);
app.use("/api/evaluate", evaluateRouter);
app.use("/api/session", sessionRouter);

// ✅ FIXED HEALTH ROUTE
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 AdaptiveLearn backend running on http://localhost:${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health\n`);
});