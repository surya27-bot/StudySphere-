
import React, { useState } from 'react';
import { generateQuiz, summarizeText } from '../services/geminiService';
import { addToHistory } from './History';

const StudyTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'summary'>('quiz');
  
  // Quiz State
  const [quizTopic, setQuizTopic] = useState('');
  const [quizData, setQuizData] = useState<any>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Summarizer State
  const [sumInput, setSumInput] = useState('');
  const [sumResult, setSumResult] = useState('');
  const [sumLoading, setSumLoading] = useState(false);

  const handleStartQuiz = async () => {
    if (!quizTopic.trim()) return;
    setQuizLoading(true);
    setQuizData(null);
    setQuizFinished(false);
    setCurrentQ(0);
    setScore(0);
    try {
      const data = await generateQuiz(quizTopic);
      setQuizData(data);
    } catch (e) {
      alert("Failed to create quiz. Try again.");
    } finally {
      setQuizLoading(false);
    }
  };

  const handleAnswer = (index: number) => {
    if (index === quizData.questions[currentQ].correct_answer) {
      setScore(s => s + 1);
    }
    
    if (currentQ + 1 < quizData.questions.length) {
      setCurrentQ(c => c + 1);
    } else {
      setQuizFinished(true);
      addToHistory('Quiz', `Topic: ${quizTopic}\nScore: ${score + (index === quizData.questions[currentQ].correct_answer ? 1 : 0)} / ${quizData.questions.length}`);
    }
  };

  const handleSummarize = async () => {
    if (!sumInput.trim()) return;
    setSumLoading(true);
    try {
      const result = await summarizeText(sumInput);
      setSumResult(result || '');
      
      // Save formatted version to history
      if (result) {
        let historyContent = result
          .replace(/\*\*(.*?)\*\*/g, '<span style="color: red; font-weight: bold;">$1</span>')
          .replace(/\*/g, '➮')
          .replace(/\n/g, '<br>');
        addToHistory('Summarizer', historyContent);
      }
    } catch (e) {
      alert("Failed to summarize.");
    } finally {
      setSumLoading(false);
    }
  };

  // Helper to render markdown bold as styled spans (Red & Bold)
  const renderFormattedSummary = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-red-600 font-bold">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="flex flex-col min-h-[400px]">
      <div className="flex bg-slate-100 p-1 rounded-xl mb-6 self-start">
        <button 
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'quiz' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Dynamic Quiz
        </button>
        <button 
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'summary' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Study Summarizer
        </button>
      </div>

      {activeTab === 'quiz' ? (
        <div className="space-y-4 animate-in fade-in duration-300">
          {!quizData ? (
            <div className="space-y-4">
              <p className="text-slate-600 text-sm">Enter a topic (like "Gravity" or "Indian History") to generate a fresh quiz.</p>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={quizTopic}
                  onChange={e => setQuizTopic(e.target.value)}
                  placeholder="e.g. Parts of a Plant"
                  className="flex-1 border-2 border-slate-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none"
                />
                <button 
                  onClick={handleStartQuiz}
                  disabled={quizLoading || !quizTopic.trim()}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50"
                >
                  {quizLoading ? 'Creating...' : 'Start'}
                </button>
              </div>
            </div>
          ) : quizFinished ? (
            <div className="text-center p-8 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="text-4xl mb-2">🎉</div>
              <h4 className="text-xl font-bold text-slate-800">Quiz Completed!</h4>
              <p className="text-slate-600 mb-6">You scored {score} out of {quizData.questions.length}</p>
              <button 
                onClick={() => setQuizData(null)}
                className="bg-blue-600 text-white px-8 py-2 rounded-full font-bold shadow-md hover:bg-blue-700"
              >
                Try Another
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                <span>Question {currentQ + 1} of {quizData.questions.length}</span>
                <span>Score: {score}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-500" 
                  style={{ width: `${((currentQ + 1) / quizData.questions.length) * 100}%` }}
                ></div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 leading-relaxed">
                {quizData.questions[currentQ].question}
              </h3>
              <div className="grid gap-3">
                {quizData.questions[currentQ].options.map((opt: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className="w-full text-left p-4 rounded-xl border-2 border-slate-100 hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-slate-700"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in duration-300">
          <p className="text-slate-600 text-sm">Paste your lesson notes here for an expert study summary with highlighted terms.</p>
          <textarea
            value={sumInput}
            onChange={e => setSumInput(e.target.value)}
            className="w-full border-2 border-slate-200 rounded-xl p-4 h-40 focus:border-blue-500 focus:outline-none resize-none text-slate-700 text-sm"
            placeholder="Paste your lesson or textbook excerpt here..."
          />
          <button 
            onClick={handleSummarize}
            disabled={sumLoading || !sumInput.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50"
          >
            {sumLoading ? 'Expert Guru is Summarizing...' : 'Summarize for Study'}
          </button>
          
          {sumResult && (
            <div id="sum-result-box" className="mt-6 p-6 bg-white border border-slate-100 rounded-2xl shadow-sm animate-in slide-in-from-top-4 duration-300">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest">Study Guide</span>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Exam Revision Notes</h4>
              </div>
              <div id="sum-output" className="text-slate-700 leading-relaxed space-y-4 whitespace-pre-line text-base">
                {sumResult.split('\n').map((line, i) => {
                  const trimmedLine = line.trim();
                  if (!trimmedLine) return null;

                  // Identify bullet points from model output
                  const isBullet = trimmedLine.startsWith('-') || trimmedLine.startsWith('*');
                  
                  return (
                    <div key={i} className="flex gap-3">
                      {isBullet ? (
                        // Updated to arrow ➮ icon as per latest logic snippet
                        <span className="text-blue-600 mt-0.5 text-lg flex-shrink-0">➮</span>
                      ) : null}
                      <span className="flex-1">
                        {renderFormattedSummary(trimmedLine.replace(/^[-*]\s*/, ''))}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 pt-4 border-t border-slate-50 text-[11px] text-slate-400 italic flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                <span>Tip: Key terms are highlighted in <span className="text-red-600 font-bold">Red Bold</span> for exam focus.</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StudyTools;
