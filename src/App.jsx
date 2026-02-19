import React, { useState, useEffect, useRef } from 'react';
import './SoukStyles.css';
import { chatService } from './ChatService';

function App() {
  const [messages, setMessages] = useState([
    { role: 'agent', content: 'Salam ! Bienvenue dans notre boutique. Je suis votre guide personnel du souk. Comment puis-je vous aider aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const sessionId = chatService.getSessionId();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(userMessage, sessionId);
      setMessages(prev => [...prev, { role: 'agent', content: response.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'agent', content: "Désolé, j'ai rencontré un petit problème technique. Pourriez-vous répéter ?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="souk-background"></div>
      
      <div className="chat-container">
        <header className="chat-header">
          <div className="avatar">🏛️</div>
          <div>
            <h1>Agent Commercial IA</h1>
            <p>L'âme du Souk, l'intelligence de la tech</p>
          </div>
        </header>

        <main className="messages-area">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              {msg.content}
            </div>
          ))}
          {isLoading && <div className="typing">L'agent réfléchit...</div>}
          <div ref={messagesEndRef} />
        </main>

        <form className="input-area" onSubmit={handleSend}>
          <input
            type="text"
            className="chat-input"
            placeholder="Écrivez votre message ici..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button type="submit" className="send-button" disabled={isLoading || !input.trim()}>
            {isLoading ? '...' : 'Envoyer'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
