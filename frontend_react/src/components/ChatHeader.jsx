export default function ChatHeader({ onClear }) {
  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <div className="header-avatar">🤖</div>
        <div>
          <div className="header-title">Support Assistant</div>
          <div className="header-subtitle">Grounded in your official documents</div>
        </div>
      </div>
      <div className="chat-header-right">
        <div className="header-badge">⚡ Llama 3.3 · Groq</div>
        <button className="clear-btn" onClick={onClear} title="Clear chat history">
          Clear chat
        </button>
      </div>
    </header>
  );
}
