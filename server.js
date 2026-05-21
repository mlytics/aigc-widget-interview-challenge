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
const { generateQuestions, generateAnswer } = require('./lib/llm');

const app = express();
const PORT = process.env.PORT || 3000;

// --- middleware ---
app.use(cors());                       // wide-open CORS for the exercise; tighten in real life
app.use(express.json({ limit: '1mb' })); // article bodies can be a few KB

// --- static files (demo-article.html, widget.js) ---
app.use(express.static(path.join(__dirname, 'public')));

// LLM provider lives in ./lib/llm (Gemini via REST — see that file for why).

// POST /api/questions  { content } -> { questions: [3] }
app.post('/api/questions', async (req, res) => {
  const { content } = req.body || {};
  if (typeof content !== 'string' || content.trim().length < 20) {
    return res.status(400).json({ error: 'content is required (min 20 chars)' });
  }
  try {
    const questions = await generateQuestions(content);
    res.json({ questions });
  } catch (err) {
    console.error('[questions]', err.message);
    res.status(502).json({ error: 'failed to generate questions' });
  }
});

// POST /api/answer  { question, content } -> { answer }
app.post('/api/answer', async (req, res) => {
  const { question, content } = req.body || {};
  if (typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ error: 'question is required' });
  }
  if (typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'content is required' });
  }
  try {
    const answer = await generateAnswer(question, content);
    res.json({ answer });
  } catch (err) {
    console.error('[answer]', err.message);
    res.status(502).json({ error: 'failed to generate answer' });
  }
});

// --- health check ---
app.get('/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`▶ AIGC widget interview server: http://localhost:${PORT}/demo-article.html`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠ ANTHROPIC_API_KEY not set — copy .env.example to .env and add your key');
  }
});
