# AI Customer Support Processor

An intelligent, client-side message analysis system that classifies customer inquiries, detects sentiment, and generates professional auto-replies — all running locally in the browser with zero API dependencies.

---

## Overview

This project demonstrates a lightweight AI-based customer support pipeline built entirely with HTML, CSS, and vanilla JavaScript. It processes raw customer messages and produces three structured outputs:

1. **Category Classification** — Complaint, Refund/Return, Sales Inquiry, Delivery Question, Account/Technical Issue, General Query, or Spam
2. **Sentiment Analysis** — Positive, Neutral, or Negative
3. **Auto-Reply Generation** — Context-aware, professional response tailored to the category and sentiment

The system uses a custom NLP rule engine with keyword matching, regex pattern detection, negation handling, and intensifier scoring to simulate real AI processing without requiring any external APIs, backend servers, or API keys.

---

## Features

- **8 Pre-loaded Test Samples** covering all message categories
- **Real-time Processing Animation** with step-by-step AI pipeline visualization
- **Confidence Scoring** with animated progress bars for both category and sentiment
- **Typewriter Reply Effect** with typing indicator animation
- **Session History Table** tracking all processed messages with timestamps
- **Live Statistics Dashboard** showing total processed count and average processing time
- **Fully Responsive Design** — works on desktop, tablet, and mobile
- **Dark Glassmorphism UI** with animated gradient mesh background

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Styling | CSS Grid, Flexbox, Glassmorphism, CSS Animations |
| NLP Engine | Custom client-side rule-based engine |
| Dependencies | None (100% standalone) |

---

## How to Run

### Option 1: VS Code + Live Server (Recommended for Demo Recording)
1. Extract the zip file to a folder
2. Open the folder in VS Code: `code ai-support-v3`
3. Install the **Live Server** extension by Ritwick Dey
4. Right-click `index.html` → **Open with Live Server**
5. The app opens automatically in your browser

### Option 2: Direct Browser Open
1. Extract the zip file
2. Double-click `index.html`
3. The app runs directly in Chrome, Firefox, Edge, or Safari

### Option 3: Any Static File Server
```bash
cd MuhammadHamza_AI
npx serve .
# or
python -m http.server 8000