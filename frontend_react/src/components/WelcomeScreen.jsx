const EXAMPLE_QUESTIONS = [
  { label: 'Reset password',    question: 'How do I reset my password?' },
  { label: 'Contact support',   question: 'How do I contact support?' },
  { label: 'System requirements', question: 'What are the system requirements?' },
  { label: 'Update account',    question: 'How do I update my account details?' },
];

export default function WelcomeScreen({ onChipClick }) {
  return (
    <div className="welcome-state">
      <div className="welcome-icon">🤖</div>
      <h2>How can I help you?</h2>
      <p>Ask me anything from the support documentation. I'll find the right answer in seconds.</p>
      <div className="example-chips">
        {EXAMPLE_QUESTIONS.map(({ label, question }) => (
          <button
            key={label}
            className="chip"
            onClick={() => onChipClick(question)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
