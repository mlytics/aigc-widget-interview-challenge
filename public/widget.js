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

  // ============================================================
  // TODO: implement the widget
  // ============================================================

  // Suggested skeleton (delete/rewrite as you like):
  //
  // const articleEl = document.querySelector('[data-aigc-article]');
  // const mount     = document.getElementById('aigc-widget');
  // if (!articleEl || !mount) return;
  //
  // const content = articleEl.innerText.trim();
  //
  // async function loadQuestions() { /* fetch /api/questions, render list */ }
  // async function loadAnswer(question, el) { /* fetch /api/answer, expand */ }
  //
  // loadQuestions();

  console.log('[aigc-widget] loaded — implement me!');
})();
