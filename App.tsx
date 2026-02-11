
import React, { useState, useEffect } from 'react';
import { AppSection, NervousPart } from './types';
import Visualizer from './components/Visualizer';
import StudyModal from './components/StudyModal';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import { Brain, LayoutGrid, Layers, GraduationCap, Trophy, Zap, Activity } from 'lucide-react';
import { getProgress, getLevelTitle, XP_GOAL_PER_LEVEL, UserProgress } from './services/progress';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.EXPLORE);
  const [selectedPart, setSelectedPart] = useState<NervousPart | null>(null);
  const [progress, setProgress] = useState<UserProgress>(getProgress());

  useEffect(() => {
    const handleXPUpdate = (e: any) => {
      setProgress(e.detail);
    };
    window.addEventListener('xp-updated', handleXPUpdate);
    return () => window.removeEventListener('xp-updated', handleXPUpdate);
  }, []);

  const progressPercent = (progress.xp / XP_GOAL_PER_LEVEL) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation Header */}
      <header className="navy-bg text-white p-4 sticky top-0 z-40 shadow-xl">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                <Brain className="navy-text" size={32} />
              </div>
              <div>
                <h1 className="text-xl font-black uppercase tracking-tighter">NeuroStudy</h1>
                <p className="text-[10px] text-white/60 font-bold uppercase tracking-[0.2em] -mt-1 flex items-center gap-1">
                  <Activity size={10} className="text-red-500" /> Atlas Anatomico Offline
                </p>
              </div>
            </div>

            <nav className="flex items-center bg-white/10 rounded-2xl p-1 backdrop-blur-md border border-white/5">
              <button 
                onClick={() => setActiveSection(AppSection.EXPLORE)}
                className={`flex items-center space-x-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeSection === AppSection.EXPLORE ? 'bg-white navy-text shadow-lg scale-105' : 'hover:bg-white/10'}`}
              >
                <LayoutGrid size={18} />
                <span className="hidden sm:inline">Anatomia</span>
              </button>
              <button 
                onClick={() => setActiveSection(AppSection.FLASHCARDS)}
                className={`flex items-center space-x-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeSection === AppSection.FLASHCARDS ? 'bg-white navy-text shadow-lg scale-105' : 'hover:bg-white/10'}`}
              >
                <Layers size={18} />
                <span className="hidden sm:inline">Memoria</span>
              </button>
              <button 
                onClick={() => setActiveSection(AppSection.QUIZ)}
                className={`flex items-center space-x-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeSection === AppSection.QUIZ ? 'bg-white navy-text shadow-lg scale-105' : 'hover:bg-white/10'}`}
              >
                <GraduationCap size={18} />
                <span className="hidden sm:inline">Esami</span>
              </button>
            </nav>
          </div>

          {/* Motivation & Progress Bar */}
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-2 px-2">
              <div className="flex items-center space-x-2">
                <Trophy size={14} className="text-yellow-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/80">
                  Rango: <span className="text-yellow-400">{getLevelTitle(progress.level)}</span> (Lvl {progress.level})
                </span>
              </div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1 sm:mt-0">
                {XP_GOAL_PER_LEVEL - progress.xp} XP al grado successivo
              </div>
            </div>
            <div className="h-2 w-full bg-navy-bg/50 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-red-800 to-red-500 transition-all duration-1000 ease-out relative"
                style={{ width: `${progressPercent}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {activeSection === AppSection.EXPLORE && (
          <Visualizer onSelectPart={(part) => setSelectedPart(part)} />
        )}
        
        {activeSection === AppSection.FLASHCARDS && (
          <Flashcards />
        )}
        
        {activeSection === AppSection.QUIZ && (
          <Quiz />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
          NeuroStudy Explorer &bull; Digital Neuroscience Lab &bull; 2025
        </p>
      </footer>

      {/* Modal for Details */}
      {selectedPart && (
        <StudyModal 
          part={selectedPart} 
          onClose={() => setSelectedPart(null)} 
        />
      )}
    </div>
  );
};

export default App;
