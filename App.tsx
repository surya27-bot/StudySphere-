
import React, { useState, useEffect } from 'react';
import SectionCard from './components/SectionCard';
import TutorChat from './components/TutorChat';
import LiveTutor from './components/LiveTutor';
import Translator from './components/Translator';
import StudyTools from './components/StudyTools';
import MagicSlate from './components/MagicSlate';
import History from './components/History';
import { TabType } from './types';

type ThemeType = 'white' | 'black' | 'pink' | 'green' | 'purple';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('tutor');
  const [theme, setTheme] = useState<ThemeType>('white');

  useEffect(() => {
    const root = document.documentElement;
    const themes = {
      white: {
        '--bg-color': '#f4f7f6',
        '--container-bg': '#ffffff',
        '--text-color': '#333333',
        '--primary-color': '#007bff',
        '--nav-bg': '#ffffff',
        '--nav-text': '#555555',
        '--border-color': '#ddd',
      },
      black: {
        '--bg-color': '#121212',
        '--container-bg': '#1e1e1e',
        '--text-color': '#e0e0e0',
        '--primary-color': '#bb86fc',
        '--nav-bg': '#1e1e1e',
        '--nav-text': '#94a3b8',
        '--border-color': '#334155',
      },
      pink: {
        '--bg-color': '#fff0f5',
        '--container-bg': '#ffffff',
        '--text-color': '#880e4f',
        '--primary-color': '#e91e63',
        '--nav-bg': '#ffffff',
        '--nav-text': '#ad1457',
        '--border-color': '#f8bbd0',
      },
      green: {
        '--bg-color': '#e8f5e9',
        '--container-bg': '#ffffff',
        '--text-color': '#1b5e20',
        '--primary-color': '#4caf50',
        '--nav-bg': '#ffffff',
        '--nav-text': '#2e7d32',
        '--border-color': '#c8e6c9',
      },
      purple: {
        '--bg-color': '#f3e5f5',
        '--container-bg': '#ffffff',
        '--text-color': '#4a148c',
        '--primary-color': '#9c27b0',
        '--nav-bg': '#ffffff',
        '--nav-text': '#6a1b9a',
        '--border-color': '#e1bee7',
      }
    };

    const selectedTheme = themes[theme];
    Object.entries(selectedTheme).forEach(([prop, value]) => {
      root.style.setProperty(prop, value);
    });
  }, [theme]);

  const tabs = [
    { id: 'tutor' as TabType, label: 'AI Tutor', icon: '🤖' },
    { id: 'voice' as TabType, label: 'Voice Guru', icon: '🎤' },
    { id: 'translator' as TabType, label: 'Translator', icon: '🌐' },
    { id: 'studylab' as TabType, label: 'Study Lab', icon: '📚' },
    { id: 'slate' as TabType, label: 'Magic Slate', icon: '🎨' },
    { id: 'history' as TabType, label: 'History', icon: '📜' },
  ];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {/* Main App Header */}
      <div className="text-center my-6">
        <h1 className="text-[darkgreen] font-[900] text-[2.5em] tracking-wide drop-shadow-sm leading-none study-sphere-title inline-flex items-center justify-center gap-2">
          SᴛᴜᴅʏSᴘʜᴇʀᴇ🎓
        </h1>
        <p className="text-slate-500 text-base mt-2 font-medium opacity-80">
          Navel Digital Rural Learning Hub
        </p>
      </div>

      {/* Navigation Bar */}
      <nav className="themed-nav sticky top-0 z-50 border-b shadow-sm flex items-center transition-colors duration-300 px-2 lg:px-10">
        <div className="flex-1 flex overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 px-5 transition-all duration-200 border-b-3 font-bold text-[15px] whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[var(--primary-color)] text-[var(--primary-color)]'
                  : 'border-transparent text-[var(--nav-text)] hover:bg-black/5'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        
        <select 
          className="ml-4 bg-[var(--container-bg)] border border-[var(--border-color)] rounded-lg px-2 py-1.5 text-xs font-bold outline-none cursor-pointer themed-text shadow-sm"
          value={theme}
          onChange={(e) => setTheme(e.target.value as ThemeType)}
        >
          <option value="white">⚪ White</option>
          <option value="black">⚫ Black</option>
          <option value="pink">🌸 Pink</option>
          <option value="green">🌿 Green</option>
          <option value="purple">💜 Purple</option>
        </select>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-[1000px]">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'tutor' && (
            <SectionCard title="Interactive AI Tutor" icon="🤖">
              <TutorChat />
            </SectionCard>
          )}
          
          {activeTab === 'voice' && (
            <SectionCard title="Voice Guru" icon="🎤" gradient="from-purple-600 to-indigo-500">
              <LiveTutor />
            </SectionCard>
          )}

          {activeTab === 'translator' && (
            <SectionCard title="Smart Translator" icon="🌐" gradient="from-emerald-600 to-teal-500">
              <Translator />
            </SectionCard>
          )}

          {activeTab === 'studylab' && (
            <SectionCard title="Study Lab & Summarizer" icon="📚" gradient="from-amber-500 to-orange-400">
              <StudyTools />
            </SectionCard>
          )}

          {activeTab === 'slate' && (
            <SectionCard title="Magic Slate (Writing Practice)" icon="✏️" gradient="from-cyan-600 to-blue-500">
              <MagicSlate />
            </SectionCard>
          )}

          {activeTab === 'history' && (
            <SectionCard title="Your Activity History" icon="📜" gradient="from-slate-600 to-slate-400">
              <History />
            </SectionCard>
          )}
        </div>
      </main>

      <footer className="text-slate-400 py-8 px-6 text-center text-[12px] uppercase tracking-widest font-bold opacity-60">
        StudySphere Learning Hub © 2025
      </footer>
    </div>
  );
};

export default App;
