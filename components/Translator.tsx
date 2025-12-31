
import React, { useState } from 'react';
import { translateText } from '../services/geminiService';
import { Language } from '../types';
import { addToHistory } from './History';

const Translator: React.FC = () => {
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState(Language.TAMIL);
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    try {
      const langName = targetLang === Language.RURAL_DIALECT 
        ? "a mix of simple local dialect and common colloquial terms used by rural students" 
        : targetLang;
        
      const translation = await translateText(text, langName);
      setResult(translation || 'Translation failed.');
      
      if (translation) {
        addToHistory('Translator', `[${targetLang}] ${translation}`);
      }
    } catch (error) {
      setResult('Error connecting to translation service. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div>
          <label className="flex items-center gap-2 text-xs font-bold opacity-60 uppercase mb-2 tracking-wider">
            <span>🇬🇧</span> Source Text (English)
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="themed-input w-full border-2 rounded-xl p-4 h-32 focus:border-[var(--primary-color)] focus:outline-none transition-all resize-none"
            placeholder="Type text to translate..."
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full">
            <label className="block text-xs font-bold opacity-60 uppercase mb-2 tracking-wider">Target Language</label>
            <div className="relative">
              <select 
                className="themed-input w-full appearance-none border-2 rounded-xl p-3 pr-10 focus:border-[var(--primary-color)] focus:outline-none cursor-pointer font-medium"
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value as Language)}
              >
                {Object.values(Language)
                  .filter(lang => lang !== Language.ENGLISH)
                  .map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))
                }
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          <div className="w-full sm:w-auto self-end">
            <button
              onClick={handleTranslate}
              disabled={isLoading || !text.trim()}
              className="w-full sm:w-40 bg-[var(--primary-color)] text-white font-bold py-3.5 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md disabled:opacity-40"
            >
              {isLoading ? 'Working...' : 'Translate'}
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="bg-[var(--primary-color)]/5 border border-[var(--primary-color)]/20 p-6 rounded-2xl relative animate-in fade-in slide-in-from-bottom-2">
          <div className="flex justify-between items-start mb-3">
            <h4 className="text-xs font-bold text-[var(--primary-color)] uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--primary-color)] animate-pulse"></span>
              {targetLang} Result
            </h4>
            <button 
              onClick={handleCopy}
              className="text-[var(--primary-color)] hover:opacity-70 text-xs font-bold flex items-center gap-1 transition-opacity"
            >
              Copy
            </button>
          </div>
          <p className="text-lg themed-text leading-relaxed font-medium">
            {result}
          </p>
        </div>
      )}
    </div>
  );
};

export default Translator;
