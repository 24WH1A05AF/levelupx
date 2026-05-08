# AdaptiveLearn — Technical Mastery Platform

A full-stack adaptive learning platform combining MCQs, coding challenges, and AI-evaluated descriptive answers in a single unified environment.

## Features
- **Adaptive Difficulty** — questions level up/down automatically based on your performance
- **3 Question Types** — MCQ (auto-graded), Coding (AI code review), Descriptive (AI essay evaluation)
- **AI Evaluation** — powered by Claude (Anthropic) for code and descriptive answers
- **Performance Analytics** — radar charts, timelines, per-type accuracy tracking
- **Monaco Editor** — VS Code-like editor for coding challenges with Python/JS/Java support

---

## Prerequisites
- Node.js v18+
- npm v9+
- Anthropic API key → https://console.anthropic.com

---

## Setup

### 1. Clone / open the project
```
cd adaptive-learn
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
npm run dev
```
Backend runs on: **http://localhost:5000**

### 3. Frontend setup (new terminal)
```bash
cd frontend
npm install
npm start
```
Frontend runs on: **http://localhost:3000**

---

## Project Structure
```
adaptive-learn/
├── backend/
│   ├── server.js              # Express server entry
│   ├── .env.example           # Environment template
│   ├── models/
│   │   └── questionBank.js    # All questions (MCQ, coding, descriptive)
│   └── routes/
│       ├── questions.js       # Question fetching + MCQ checking
│       ├── evaluate.js        # AI evaluation endpoints (Claude API)
│       └── session.js         # Session management + adaptive difficulty
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js             # Router
        ├── context/
        │   └── SessionContext.js   # Global session state
        ├── components/
        │   └── NavBar.js
        └── pages/
            ├── LandingPage.js      # Session creation
            ├── Dashboard.js        # Overview + navigation
            ├── MCQPage.js          # Multiple choice
            ├── CodingPage.js       # Code editor + AI review
            ├── DescriptivePage.js  # Essay + AI grading
            └── ResultsPage.js      # Charts + analytics
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/session/create | Start new learning session |
| GET | /api/session/:id | Get session data |
| PATCH | /api/session/:id/progress | Update score + adjust difficulty |
| GET | /api/session/:id/stats | Full stats with computed accuracy |
| GET | /api/questions/:type | Get adaptive question (mcq/coding/descriptive) |
| POST | /api/questions/mcq/check | Check MCQ answer |
| POST | /api/evaluate/descriptive | AI grade descriptive answer |
| POST | /api/evaluate/coding | AI review code solution |
| POST | /api/evaluate/hint | Get AI hint for coding problem |

---

## Adding Questions
Edit `backend/models/questionBank.js` — questions are organized by type (`mcq`, `coding`, `descriptive`) with `difficulty: 1|2|3` and `topic` fields.

## Tech Stack
- **Frontend**: React 18, React Router, Monaco Editor, Recharts
- **Backend**: Node.js, Express
- **AI**: Anthropic Claude API (claude-sonnet-4)
- **State**: React Context API + localStorage for session persistence
