import { useState, useCallback } from 'react';

const API_URL = 'http://localhost:8000/query';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = (msg) => setMessages(prev => [...prev, msg]);

  const sendQuestion = useCallback(async (question) => {
    if (isLoading) return;
    setIsLoading(true);

    // Add user message
    addMessage({ id: Date.now(), type: 'user', text: question });

    // Add typing indicator
    const typingId = Date.now() + 1;
    addMessage({ id: typingId, type: 'typing' });

    try {
      const url = `${API_URL}?question=${encodeURIComponent(question)}`;
      const response = await fetch(url, { method: 'POST' });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      setMessages(prev => [
        ...prev.filter(m => m.id !== typingId),
        { id: Date.now() + 2, type: 'bot', answer: data.answer || 'No answer returned.' },
      ]);
    } catch (err) {
      let msg = `Something went wrong: ${err.message}`;
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        msg = '⚡ Could not reach the backend. Make sure the server is running on port 8000.';
      }
      setMessages(prev => [
        ...prev.filter(m => m.id !== typingId),
        { id: Date.now() + 2, type: 'error', text: msg },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clearChat = useCallback(() => setMessages([]), []);

  return { messages, isLoading, sendQuestion, clearChat };
}
