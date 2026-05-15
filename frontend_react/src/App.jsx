import { useEffect, useRef } from 'react';
import './App.css';

import Sidebar from './components/Sidebar';
import ChatHeader from './components/ChatHeader';
import WelcomeScreen from './components/WelcomeScreen';
import InputBar from './components/InputBar';
import { UserMessage, BotMessage, ErrorMessage, TypingIndicator } from './components/MessageBubbles';
import { useChat } from './hooks/useChat';

export default function App() {
  const { messages, isLoading, sendQuestion, clearChat } = useChat();
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="chat-area">
        <ChatHeader onClear={clearChat} />

        <div className="messages-container">
          {messages.length === 0 ? (
            <WelcomeScreen onChipClick={sendQuestion} />
          ) : (
            messages.map((msg) => {
              if (msg.type === 'user')   return <UserMessage    key={msg.id} text={msg.text} />;
              if (msg.type === 'bot')    return <BotMessage     key={msg.id} answer={msg.answer} />;
              if (msg.type === 'error')  return <ErrorMessage   key={msg.id} text={msg.text} />;
              if (msg.type === 'typing') return <TypingIndicator key={msg.id} />;
              return null;
            })
          )}
          <div ref={bottomRef} />
        </div>

        <InputBar onSend={sendQuestion} disabled={isLoading} />
      </main>
    </div>
  );
}
