export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Sidebar">

      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">🤖</div>
          <div className="logo-text">
            <h1>RAG Support</h1>
            <p>AI Customer Assistant</p>
          </div>
        </div>
        <div className="sidebar-status">
          <span className="status-dot" />
          Backend connected · port 8000
        </div>
      </div>

      {/* About */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">About</div>
        <div className="sidebar-card">
          <div className="card-title">🧠 How it works</div>
          <div className="card-desc">
            Ask any question. The AI searches through official support documents and crafts a precise
            answer using Llama 3.3 via Groq.
          </div>
        </div>
        <div className="sidebar-card">
          <div className="card-title">🔍 Retrieval-Augmented</div>
          <div className="card-desc">
            Answers are grounded in your documents — no hallucinations. If it's not in the docs, it says so.
          </div>
        </div>
        <div className="sidebar-card">
          <div className="card-title">🚨 Human Safety Net</div>
          <div className="card-desc">
            Low-confidence responses are flagged and escalated to a human agent automatically.
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Tips for best results</div>
        <ul className="tip-list">
          <li>Ask specific, clear questions</li>
          <li>Use keywords from the manual</li>
          <li>One question at a time works best</li>
          <li>Watch for 🚨 escalation badges</li>
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Tech Stack</div>
        <div className="sidebar-card">
          <div className="card-title">⚡ Groq · Llama 3.3</div>
          <div className="card-desc">Near-instant LLM inference.</div>
        </div>
        <div className="sidebar-card">
          <div className="card-title">🗂️ ChromaDB · LangChain</div>
          <div className="card-desc">Vector search + AI orchestration.</div>
        </div>
        <div className="sidebar-card">
          <div className="card-title">🚀 FastAPI · LangGraph</div>
          <div className="card-desc">Stateful API with graph-based workflow.</div>
        </div>
      </div>

      <div className="sidebar-footer">
        <p>RAG Support Assistant<br />Powered by Groq + LangGraph</p>
      </div>

    </aside>
  );
}
