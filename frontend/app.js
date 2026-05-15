/* ─────────────────────────────────────────────
   RAG Support Assistant — Frontend Logic
   Connects to: POST http://localhost:8000/query
   ───────────────────────────────────────────── */

const API_URL = 'http://localhost:8000/query';

/* ── DOM references ── */
const messagesEl   = document.getElementById('messages');
const welcomeEl    = document.getElementById('welcome-state');
const inputEl      = document.getElementById('question-input');
const sendBtn      = document.getElementById('send-btn');
const clearBtn     = document.getElementById('clear-btn');
const charCounter  = document.getElementById('char-counter');

/* ── State ── */
let isLoading = false;

/* ─────────────────────────────────────────────
   Utility: format current time as HH:MM
   ───────────────────────────────────────────── */
function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* ─────────────────────────────────────────────
   Utility: detect HITL escalation from answer
   ───────────────────────────────────────────── */
function isEscalated(answer) {
  const lower = answer.toLowerCase();
  return (
    lower.includes("i don't know") ||
    lower.includes("i do not know") ||
    lower.includes("cannot find") ||
    lower.includes("not found in") ||
    lower.includes("escalat") ||
    lower.includes("human agent") ||
    lower.includes("please contact support")
  );
}

/* ─────────────────────────────────────────────
   Utility: auto-resize textarea
   ───────────────────────────────────────────── */
function autoResize() {
  inputEl.style.height = 'auto';
  inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
}

/* ─────────────────────────────────────────────
   Render: user message bubble
   ───────────────────────────────────────────── */
function renderUserMessage(text) {
  const row = document.createElement('div');
  row.className = 'message-row user';
  row.innerHTML = `
    <div class="msg-content">
      <div class="bubble">${escapeHtml(text)}</div>
      <div class="msg-meta">${getTime()}</div>
    </div>
    <div class="msg-avatar">🧑</div>
  `;
  messagesEl.appendChild(row);
  scrollToBottom();
}

/* ─────────────────────────────────────────────
   Render: bot message bubble (with optional HITL badge)
   ───────────────────────────────────────────── */
function renderBotMessage(answer) {
  const hitl = isEscalated(answer);
  const row = document.createElement('div');
  row.className = 'message-row bot';
  row.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-content">
      <div class="bubble">${formatAnswer(answer)}</div>
      ${hitl ? `
        <div class="hitl-badge">
          🚨 Escalated to Human Agent
        </div>` : ''}
      <div class="msg-meta">${getTime()} · Llama 3.3 via Groq</div>
    </div>
  `;
  messagesEl.appendChild(row);
  scrollToBottom();
}

/* ─────────────────────────────────────────────
   Render: typing indicator
   ───────────────────────────────────────────── */
function showTyping() {
  const row = document.createElement('div');
  row.className = 'message-row bot';
  row.id = 'typing-row';
  row.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-content">
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  messagesEl.appendChild(row);
  scrollToBottom();
}

function removeTyping() {
  const el = document.getElementById('typing-row');
  if (el) el.remove();
}

/* ─────────────────────────────────────────────
   Render: error bubble
   ───────────────────────────────────────────── */
function renderError(msg) {
  const row = document.createElement('div');
  row.className = 'message-row bot';
  row.innerHTML = `
    <div class="msg-avatar">⚠️</div>
    <div class="msg-content">
      <div class="bubble" style="border-color:rgba(255,80,80,0.3);color:#ff9999;">${escapeHtml(msg)}</div>
      <div class="msg-meta">${getTime()}</div>
    </div>
  `;
  messagesEl.appendChild(row);
  scrollToBottom();
}

/* ─────────────────────────────────────────────
   Helper: scroll to bottom of messages
   ───────────────────────────────────────────── */
function scrollToBottom() {
  messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: 'smooth' });
}

/* ─────────────────────────────────────────────
   Helper: hide welcome state on first message
   ───────────────────────────────────────────── */
function hideWelcome() {
  if (welcomeEl) {
    welcomeEl.style.display = 'none';
  }
}

/* ─────────────────────────────────────────────
   Helper: escape HTML to prevent XSS
   ───────────────────────────────────────────── */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ─────────────────────────────────────────────
   Helper: format answer (basic markdown-like)
   ───────────────────────────────────────────── */
function formatAnswer(text) {
  return escapeHtml(text)
    .replace(/\n\n/g, '</p><p style="margin-top:8px">')
    .replace(/\n/g, '<br/>');
}

/* ─────────────────────────────────────────────
   Core: send a question to the backend
   ───────────────────────────────────────────── */
async function sendQuestion(question) {
  if (isLoading || !question.trim()) return;

  isLoading = true;
  sendBtn.disabled = true;
  hideWelcome();

  renderUserMessage(question);
  showTyping();

  try {
    const url = `${API_URL}?question=${encodeURIComponent(question)}`;
    const response = await fetch(url, { method: 'POST' });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    removeTyping();
    renderBotMessage(data.answer || 'No answer returned.');

  } catch (err) {
    removeTyping();
    if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
      renderError('⚡ Could not reach the backend. Make sure the server is running on port 8000.');
    } else {
      renderError(`Something went wrong: ${err.message}`);
    }
  } finally {
    isLoading = false;
    sendBtn.disabled = false;
    inputEl.focus();
  }
}

/* ─────────────────────────────────────────────
   Event: Send button click
   ───────────────────────────────────────────── */
sendBtn.addEventListener('click', () => {
  const q = inputEl.value.trim();
  if (!q) return;
  inputEl.value = '';
  inputEl.style.height = 'auto';
  charCounter.textContent = '0';
  sendQuestion(q);
});

/* ─────────────────────────────────────────────
   Event: Enter key (Shift+Enter = new line)
   ───────────────────────────────────────────── */
inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const q = inputEl.value.trim();
    if (!q) return;
    inputEl.value = '';
    inputEl.style.height = 'auto';
    charCounter.textContent = '0';
    sendQuestion(q);
  }
});

/* ─────────────────────────────────────────────
   Event: Auto resize textarea + char counter
   ───────────────────────────────────────────── */
inputEl.addEventListener('input', () => {
  autoResize();
  charCounter.textContent = inputEl.value.length;
});

/* ─────────────────────────────────────────────
   Event: Example chips (welcome screen)
   ───────────────────────────────────────────── */
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const q = chip.dataset.question;
    if (q) sendQuestion(q);
  });
});

/* ─────────────────────────────────────────────
   Event: Clear chat
   ───────────────────────────────────────────── */
clearBtn.addEventListener('click', () => {
  // Remove all message rows
  const rows = messagesEl.querySelectorAll('.message-row');
  rows.forEach(r => r.remove());
  // Show welcome state again
  if (welcomeEl) welcomeEl.style.display = '';
});

/* ─────────────────────────────────────────────
   Init: focus input on load
   ───────────────────────────────────────────── */
inputEl.focus();
