
import React, { useState, useRef, useEffect } from 'react';
import { askTutor } from '../services/geminiService';
import { Message } from '../types';

const TutorChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: "Welcome! 👋 \nI hope you're having a wonderful day! ☀️😊 \nWhat would you like to learn today? 📖🤔 \nI am here to clarify your doubts. 🤖💡", 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const response = await askTutor(currentInput, history);
      const modelMsg: Message = { role: 'model', text: response || "I'm sorry, I couldn't understand that. Could you try again?", timestamp: new Date() };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "There was an error connecting to the guru. Please check your internet.", timestamp: new Date() }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col ai-tutor-box" style={{ minHeight: '300px', padding: '1px 0' }}>
      <div 
        ref={scrollRef}
        id="chat-container"
        className="h-[300px] overflow-y-auto mb-4 p-[25px] bg-white border border-slate-200 rounded-lg shadow-[inset_0_0_5px_rgba(0,0,0,0.05)] custom-scrollbar space-y-4"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              style={{
                backgroundColor: msg.role === 'user' ? '#dcf8c6' : '#e1f5fe',
                color: msg.role === 'user' ? '#333' : '#0277bd',
                borderRadius: msg.role === 'user' ? '15px 15px 0 15px' : '15px 15px 15px 0',
                fontSize: '1.1em',
                lineHeight: msg.role === 'model' ? '1.6' : '1.5'
              }}
              className="max-w-[90%] px-5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.1)] leading-relaxed whitespace-pre-wrap"
            >
              {msg.role === 'model' && i === 0 ? (
                <>
                  <strong className="block mb-1">Welcome! 👋</strong>
                  {msg.text.split('\n').slice(1).map((line, idx) => (
                    <React.Fragment key={idx}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                </>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div 
              style={{
                backgroundColor: '#e1f5fe',
                color: '#0277bd',
                borderRadius: '15px 15px 15px 0',
                fontSize: '1.1em'
              }}
              className="px-5 py-3 animate-pulse font-medium"
            >
              Thinking... 🤖
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your question here..."
          className="flex-1 themed-input border rounded-md px-4 py-3 focus:ring-1 focus:ring-[var(--primary-color)] focus:outline-none transition-all text-[1.1em]"
        />
        <button
          onClick={handleSend}
          disabled={isTyping}
          className="bg-[#007bff] text-white px-8 py-2 rounded-md font-bold hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 whitespace-nowrap text-sm shadow-sm"
        >
          Send ➤
        </button>
      </div>
    </div>
  );
};

export default TutorChat;
