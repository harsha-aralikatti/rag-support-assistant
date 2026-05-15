function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function isEscalated(answer) {
  const lower = answer.toLowerCase();
  return (
    lower.includes("i don't know") ||
    lower.includes("i do not know") ||
    lower.includes("cannot find") ||
    lower.includes("not found in") ||
    lower.includes("escalat") ||
    lower.includes("human agent") ||
    lower.includes("human assistance") ||
    lower.includes("please contact support")
  );
}

export function UserMessage({ text }) {
  return (
    <div className="message-row user">
      <div className="msg-content">
        <div className="bubble">{text}</div>
        <div className="msg-meta">{getTime()}</div>
      </div>
      <div className="msg-avatar">🧑</div>
    </div>
  );
}

export function BotMessage({ answer }) {
  const hitl = isEscalated(answer);
  return (
    <div className="message-row bot">
      <div className="msg-avatar">🤖</div>
      <div className="msg-content">
        <div className="bubble">{answer}</div>
        {hitl && (
          <div className="hitl-badge">
            🚨 Escalated to Human Agent
          </div>
        )}
        <div className="msg-meta">{getTime()} · Llama 3.3 via Groq</div>
      </div>
    </div>
  );
}

export function ErrorMessage({ text }) {
  return (
    <div className="message-row bot">
      <div className="msg-avatar">⚠️</div>
      <div className="msg-content">
        <div className="bubble error">{text}</div>
        <div className="msg-meta">{getTime()}</div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="message-row bot">
      <div className="msg-avatar">🤖</div>
      <div className="msg-content">
        <div className="typing-indicator">
          <span /><span /><span />
        </div>
      </div>
    </div>
  );
}
