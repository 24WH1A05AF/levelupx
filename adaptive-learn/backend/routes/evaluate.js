const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// =====================================================
// Initialize Gemini
// =====================================================
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// =====================================================
// Helper: Parse JSON safely
// =====================================================
function extractJSON(text) {
  try {
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Invalid JSON response");
    return JSON.parse(match[0]);
  }
}

// =====================================================
// Helper: Delay
// =====================================================
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// =====================================================
// Helper: Retry Gemini if rate limited
// =====================================================
async function generateWithRetry(model, prompt, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await model.generateContent(prompt);
    } catch (err) {
      const status = err.status || err.code;

      if (status === 429 && attempt < retries) {
        console.log(`429 hit. Retry ${attempt}/${retries} after 15 sec`);
        await sleep(15000);
      } else {
        throw err;
      }
    }
  }
}

// =====================================================
// DESCRIPTIVE EVALUATION
// =====================================================
router.post("/descriptive", async (req, res) => {
  const { question, answer } = req.body;

  if (!question || !answer) {
    return res.status(400).json({
      error: "Question and answer are required",
    });
  }

  if (answer.trim().length < 20) {
    return res.status(400).json({
      error: "Answer is too short to evaluate",
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are an expert computer science educator.

Evaluate the student's answer.

QUESTION:
${question}

STUDENT ANSWER:
${answer}

Respond ONLY in valid JSON.

{
  "score": number,
  "grade": "Excellent|Good|Satisfactory|Needs Improvement|Poor",
  "summary": "text",
  "strengths": ["text"],
  "improvements": ["text"]
}
`;

    const result = await generateWithRetry(model, prompt);

    const text =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const evaluation = extractJSON(text);

    return res.json({
      evaluation,
      wordCount: answer.trim().split(/\s+/).length,
    });
  } catch (err) {
    console.error("DESCRIPTIVE ERROR:", err);

    if (err.status === 429) {
      return res.status(429).json({
        error: "Too many requests. Please wait and try again.",
      });
    }

    return res.status(500).json({
      error: err.message || "Failed to evaluate answer",
    });
  }
});

// =====================================================
// CODING EVALUATION
// =====================================================
router.post("/coding", async (req, res) => {
  const { question, code, language, title } = req.body;

  if (!question || !code) {
    return res.status(400).json({
      error: "Code and question are required",
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are an expert software engineer reviewing code.

PROBLEM:
${title || question}

${question}

STUDENT CODE (${language || "python"}):
${code}

Respond ONLY in valid JSON.

{
  "correct": true,
  "score": number,
  "timeComplexity": "O(...)",
  "spaceComplexity": "O(...)",
  "summary": "text",
  "issues": ["text"],
  "improvements": ["text"]
}
`;

    const result = await generateWithRetry(model, prompt);

    const text =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const evaluation = extractJSON(text);

    return res.json({
      evaluation,
    });
  } catch (err) {
    console.error("CODING ERROR:", err);

    if (err.status === 429) {
      return res.status(429).json({
        error: "Too many requests. Please wait and try again.",
      });
    }

    return res.status(500).json({
      error: err.message || "Failed to evaluate code",
    });
  }
});

// =====================================================
// HINT GENERATION
// =====================================================
router.post("/hint", async (req, res) => {
  const { question, code, hintNumber } = req.body;

  if (!question) {
    return res.status(400).json({
      error: "Question is required",
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
A student is solving this coding problem.

PROBLEM:
${question}

CURRENT CODE:
${code || "No code yet"}

Give hint #${hintNumber || 1}.
Keep it short, clear and helpful.
`;

    const result = await generateWithRetry(model, prompt);

    const text =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    return res.json({
      hint: text.trim(),
    });
  } catch (err) {
    console.error("HINT ERROR:", err);

    if (err.status === 429) {
      return res.status(429).json({
        error: "Too many requests. Please wait and try again.",
      });
    }

    return res.status(500).json({
      error: err.message || "Failed to generate hint",
    });
  }
});

// =====================================================
// Debug
// =====================================================
console.log("Gemini Key Loaded:", !!process.env.GEMINI_API_KEY);

module.exports = router;