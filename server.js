/**
 * AIGC Widget Interview — Express server skeleton
 *
 * What's done for you:
 *   - Express + CORS + JSON body parser
 *   - Static hosting of /public (so widget.js and demo-article.html are reachable)
 *   - Anthropic SDK initialised from .env
 *
 * What you need to do:
 *   - Implement POST /api/questions   (TODO #1)
 *   - Implement POST /api/answer      (TODO #2)
 *
 * Recommended model: 'claude-haiku-4-5-20251001'
 * Docs: https://docs.claude.com/
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk').default;

const app = express();
const PORT = process.env.PORT || 3000;

// --- middleware ---
app.use(cors());                       // wide-open CORS for the exercise; tighten in real life
app.use(express.json({ limit: '1mb' })); // article bodies can be a few KB

// --- static files (demo-article.html, widget.js) ---
app.use(express.static(path.join(__dirname, 'public')));

// --- Anthropic client (lazy: only fails if you actually call it without a key) ---
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ============================================================
// TODO #1:  POST /api/questions
// ------------------------------------------------------------
// Input:   { content: "<article text>" }
// Output:  { questions: ["...", "...", "..."] }
//
// Hints:
//  - Use anthropic.messages.create({ model, max_tokens, messages: [...] })
//  - Think about how to make the LLM return parseable JSON reliably
//  - What happens when the LLM ignores your format instructions?
// ============================================================
app.post('/api/questions', async (req, res) => {
  // YOUR CODE HERE
  res.status(501).json({ error: 'not implemented' });
});

// ============================================================
// TODO #2:  POST /api/answer
// ------------------------------------------------------------
// Input:   { question: "...", content: "<article text>" }
// Output:  { answer: "..." }
//
// Hints:
//  - The LLM needs the article as context, not just the question
//  - Decide: plain text answer? markdown? streaming?
// ============================================================
app.post('/api/answer', async (req, res) => {
  // YOUR CODE HERE
  res.status(501).json({ error: 'not implemented' });
});

// --- health check ---
app.get('/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`▶ AIGC widget interview server: http://localhost:${PORT}/demo-article.html`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠ ANTHROPIC_API_KEY not set — copy .env.example to .env and add your key');
  }
});
