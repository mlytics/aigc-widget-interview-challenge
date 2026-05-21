# AIGC Widget — 1 小時實作題

> 歡迎來面試！這是一份 **1 小時、可以使用 AI 工具（Cursor / Claude Code / ChatGPT 等）** 的現場實作題。我們想看的不是你能不能背 API，而是你怎麼**和 AI 協作把東西做出來**。

## 情境

你加入了一個內容平台團隊。出版商（想像成新聞網站、財經媒體）想在文章頁底部嵌入一個 JS widget：

1. Widget 載入時，自動讀取目前文章的內容
2. 呼叫後端 → 後端用 LLM 生成 **3 個延伸問題**
3. Widget 把 3 個問題渲染在頁面上
4. 讀者點任一題 → 呼叫後端 → 用 LLM 生成答案 → 展開顯示

你的工作：在 60 分鐘內讓這件事在 `demo-article.html` 上 demo 給我看。

## 你要交付什麼

**Must-have（demo 必須看到的）：**

1. `POST /api/questions` — 收文章內容，回 3 題
2. `POST /api/answer` — 收問題 + 文章 context，回答案
3. `public/widget.js` — 嵌入到 `demo-article.html`，自動載入 3 題、點擊展開答案

**Nice-to-have（如果還有時間）：**

- 答案串流顯示
- loading / 失敗的 UI
- 簡單快取
- 漂亮一點的樣式

## Starter 提供什麼

- ✅ Express server 已搭好（含 CORS）
- ✅ Anthropic SDK 已裝、`.env` 範本已備
- ✅ 一篇 demo 文章 (`public/demo-article.html`)
- ⚠️ 兩個 API 端點是空殼（`server.js` 裡標了 `TODO`）
- ⚠️ `public/widget.js` 是空殼（也標了 `TODO`）

## 環境設定（< 3 分鐘）

```bash
# 1. 安裝依賴
npm install

# 2. 設定 API key（面試官會給你一張）
cp .env.example .env
# 編輯 .env，貼上 ANTHROPIC_API_KEY

# 3. 啟動
npm start

# 4. 開瀏覽器
open http://localhost:3000/demo-article.html
```

啟動成功後 `demo-article.html` 會出現一篇文章 + 一個還沒做完的 widget 區塊。你的任務是讓 widget 跑起來。

## 推薦 LLM model

```
claude-haiku-4-5-20251001
```

便宜、快、JSON 輸出穩定。SDK 用法：

```js
const Anthropic = require('@anthropic-ai/sdk').default;
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const msg = await anthropic.messages.create({
  model: 'claude-haiku-4-5-20251001',
  max_tokens: 500,
  messages: [{ role: 'user', content: 'your prompt here' }]
});
console.log(msg.content[0].text);
```

更多文件：https://docs.claude.com/

## 評分維度（給你參考，不是 checklist）

| 我們在看什麼 | 比重 |
|------|------|
| 功能能不能跑、能不能 demo | 40% |
| 工程基本功（錯誤處理、CORS、loading state） | 20% |
| Prompt 與 LLM 使用品質 | 20% |
| 你跟 AI 協作的決策展現（不是 accept all 就好） | 20% |

**重要**：1 小時不夠把所有事情做完是**預期的**。我們想看你怎麼**取捨**——哪些先做、哪些放掉、為什麼。Demo 時請主動跟我聊這些選擇。

## 一些誠實的提醒

- 我們會看 git commit history。歡迎在過程中 commit 多次，記錄你的思考。
- 不需要寫測試，但如果有時間寫一個你會被加分。
- **請不要把 `ANTHROPIC_API_KEY` 寫死在 widget.js 或任何前端 code 裡。** Widget 會跑在第三方頁面上。
- 如果你想用 Python / Go / 其他語言，可以——但你要自己處理環境，starter 只有 Node 版。

## Demo（最後 5 分鐘）

請準備跟我聊：
- 你做了什麼、放棄了什麼、為什麼
- 跟 AI 協作時最有趣 / 最卡的一個段落
- 再給你 1 小時你會做什麼

祝你玩得開心。
