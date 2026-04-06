import React, { useState, useRef, useEffect } from 'react';
import './AIAgent.css';

const INITIAL_MESSAGES = [
  { role: 'assistant', content: 'Hello! I am the AlphaFold AI Guide. How can I help you understand protein folding today?' }
];

export default function AIAgent() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateSimulatedResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('what is alphafold')) {
      return "AlphaFold is an AI system developed by Google DeepMind that predicts a protein's 3D structure from its amino acid sequence. It effectively solved the 50-year-old protein folding grand challenge!";
    }
    if (lowerQuery.includes('drug') || lowerQuery.includes('medicine')) {
      return "In drug discovery, AlphaFold helps researchers understand the structure of target proteins without time-consuming lab experiments, allowing them to design drugs that fit into those proteins like a key in a lock.";
    }
    if (lowerQuery.includes('how does it work')) {
      return "It uses a deep learning neural network. By training on a massive database of known protein structures, it learned the spatial relationships between amino acids and can infer the complete 3D structure of unknown proteins.";
    }
    return "That's a fascinating question about protein folding! AlphaFold's database currently contains over 200 million protein structures, encompassing almost all known proteins. What else would you like to know?";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const response = generateSimulatedResponse(userMessage.content);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <section id="agent" className="agent-section container section-margin">
      <div className="section-header">
        <h2 className="section-title">Interactive <span className="gradient-text">Agent</span></h2>
        <p className="section-subtitle">Ask anything about AlphaFold or Protein Folding.</p>
      </div>

      <div className="chat-container glass-panel">
        <div className="chat-window">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-bubble-wrapper ${msg.role}`}>
              <div className="chat-avatar">{msg.role === 'assistant' ? '🤖' : '👤'}</div>
              <div className={`chat-bubble ${msg.role}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-bubble-wrapper assistant">
              <div className="chat-avatar">🤖</div>
              <div className="chat-bubble typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form className="chat-input-area" onSubmit={handleSend}>
          <input
            type="text"
            className="chat-input"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="chat-submit btn-primary" disabled={isTyping || !input.trim()}>
            Send 
          </button>
        </form>
      </div>
    </section>
  );
}
