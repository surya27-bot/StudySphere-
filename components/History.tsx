
import React, { useState, useEffect } from 'react';
import { HistoryItem } from '../types';

const HISTORY_KEY = 'navel_learning_history';

const History: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        setHistory([]);
      }
    }
  };

  const deleteItem = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    setHistory(updated);
  };

  const clearAll = () => {
    if (confirm("Are you sure you want to delete all history?")) {
      localStorage.removeItem(HISTORY_KEY);
      setHistory([]);
    }
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-12 opacity-50 italic themed-text">
        No recent activity found. Start learning to see your history here!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button 
          onClick={clearAll}
          className="text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-widest px-3 py-1 border border-red-200 rounded-lg transition-colors"
        >
          Clear All
        </button>
      </div>
      <div className="space-y-4">
        {history.map((item) => (
          <div 
            key={item.id} 
            className="themed-card bg-[var(--primary-color)]/5 border border-[var(--primary-color)]/10 p-4 rounded-xl shadow-sm relative group animate-in slide-in-from-left-2 duration-300"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <span className="bg-[var(--primary-color)] text-white px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest">
                  {item.type}
                </span>
                <span className="text-[10px] opacity-40 font-bold uppercase tracking-widest">
                  {item.timestamp}
                </span>
              </div>
              <button 
                onClick={() => deleteItem(item.id)}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-opacity p-1"
                title="Delete item"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            <div 
              className="text-sm themed-text leading-relaxed whitespace-pre-wrap max-h-32 overflow-hidden relative"
              dangerouslySetInnerHTML={{ __html: item.content }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;

export const addToHistory = (type: HistoryItem['type'], content: string) => {
  const HISTORY_KEY = 'navel_learning_history';
  const saved = localStorage.getItem(HISTORY_KEY);
  let history: HistoryItem[] = [];
  if (saved) {
    try {
      history = JSON.parse(saved);
    } catch (e) {}
  }

  const newItem: HistoryItem = {
    id: Date.now().toString(),
    type,
    content,
    timestamp: new Date().toLocaleString()
  };

  history.unshift(newItem);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
};
