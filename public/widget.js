/**
 * AIGC Widget — frontend skeleton
 *
 * This script is loaded by demo-article.html via:
 *   <script src="/widget.js" defer></script>
 *
 * Your job:
 *   1. On load, find the article container and extract its text
 *   2. POST it to /api/questions, render the 3 questions
 *   3. On click of a question, POST to /api/answer, expand the answer inline
 *
 * Tips:
 *   - The article container in demo-article.html is <article data-aigc-article>
 *   - A target mount point exists at <div id="aigc-widget"></div>
 *   - Decide your API base URL strategy — same origin? configurable? data-attr?
 *   - Be careful how you render LLM output (XSS!)
 */

(function () {
  'use strict';

  const articleEl = document.querySelector('[data-aigc-article]');
  const mount = document.getElementById('aigc-widget');
  if (!articleEl || !mount) return;

  // API base: same-origin by default; a host page can override via the script
  // tag's data-api-base, since this widget may be embedded on a third-party site.
  const scriptEl = document.currentScript || document.querySelector('script[src*="widget.js"]');
  const API_BASE = (scriptEl && scriptEl.getAttribute('data-api-base')) || '';

  const content = articleEl.innerText.trim();

  // --- tiny DOM helpers (textContent only — never innerHTML, LLM output is untrusted) ---
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  async function postJSON(path, body) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await fetch(API_BASE + path, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function renderError(parent, message, onRetry) {
    parent.textContent = '';
    parent.appendChild(el('p', 'aigc-error', message));
    if (onRetry) {
      const btn = el('button', 'aigc-retry', '重試');
      btn.addEventListener('click', onRetry);
      parent.appendChild(btn);
    }
  }

  async function loadQuestions() {
    mount.textContent = '';
    mount.appendChild(el('p', 'aigc-title', '延伸閱讀'));
    const status = el('p', 'aigc-loading', '產生延伸問題中…');
    mount.appendChild(status);

    try {
      const { questions } = await postJSON('/api/questions', { content });
      status.remove();
      const list = el('ul', 'aigc-questions');
      questions.forEach((q) => list.appendChild(renderQuestion(q)));
      mount.appendChild(list);
    } catch (err) {
      renderError(mount, '無法載入問題，請稍後再試。', loadQuestions);
    }
  }

  function renderQuestion(question) {
    const li = el('li', 'aigc-item');
    const btn = el('button', 'aigc-q', question);
    const notice = el('div', 'aigc-note');
    notice.hidden = true;

    btn.addEventListener('click', async () => {
      notice.hidden = true;

      // Open the tab synchronously (inside the user gesture) or the popup
      // blocker eats it; fill it after the answer arrives.
      const tab = window.open('', '_blank');
      if (!tab) {
        notice.hidden = false;
        notice.textContent = '請允許彈出視窗以開啟答案分頁。';
        return;
      }
      const a = paintAnswerTab(tab, question);
      a.body.textContent = '產生答案中…';

      try {
        const { answer } = await postJSON('/api/answer', { question, content });
        a.body.textContent = answer;
        tab.document.title = question;
      } catch (err) {
        a.body.textContent = '無法載入答案，請關閉此分頁後重試。';
      }
    });

    li.appendChild(btn);
    li.appendChild(notice);
    return li;
  }

  // Paint a minimal, self-contained answer page into a freshly opened tab.
  // textContent only — the answer is untrusted LLM output.
  function paintAnswerTab(tab, question) {
    const doc = tab.document;
    doc.title = '答案載入中…';
    const style = doc.createElement('style');
    style.textContent =
      'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang TC","Noto Sans TC",sans-serif;' +
      'max-width:640px;margin:0 auto;padding:40px 24px;line-height:1.7;color:#1a1a1a}' +
      'h1{font-size:20px;margin:0 0 20px;color:#0f172a}' +
      '.a{font-size:16px;color:#334155;border-left:3px solid #6366f1;padding-left:16px}';
    doc.head.appendChild(style);
    const h = doc.createElement('h1');
    h.textContent = question;
    const body = doc.createElement('div');
    body.className = 'a';
    doc.body.appendChild(h);
    doc.body.appendChild(body);
    return { body };
  }

  // Minimal scoped styles (aigc- prefixed to avoid clashing with the host page).
  const style = el('style');
  style.textContent = [
    '#aigc-widget .aigc-title{font-weight:600;margin:0 0 12px;font-size:15px;color:#0f172a}',
    '#aigc-widget .aigc-questions{list-style:none;margin:0;padding:0}',
    '#aigc-widget .aigc-item{margin:0 0 8px}',
    '#aigc-widget .aigc-q{display:block;width:100%;text-align:left;cursor:pointer;background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:10px 12px;font:inherit;color:#1e293b}',
    '#aigc-widget .aigc-q:hover{border-color:#6366f1;background:#f5f3ff}',
    '#aigc-widget .aigc-note{padding:6px 12px;margin:4px 0 0;color:#b45309;font-size:13px}',
    '#aigc-widget .aigc-loading{color:#94a3b8;font-size:14px}',
    '#aigc-widget .aigc-error{color:#dc2626;font-size:14px;margin:0 0 8px}',
    '#aigc-widget .aigc-retry{cursor:pointer;border:1px solid #cbd5e1;border-radius:6px;background:#fff;padding:4px 10px;font:inherit}',
  ].join('');
  document.head.appendChild(style);

  loadQuestions();
})();
