
import React, { useState, useEffect } from 'react';
import { NervousPart } from '../types';
import { X, BookOpen, Sparkles, Zap, ChevronRight, Loader2, PlayCircle, ExternalLink, Info, Youtube, Search, Brain } from 'lucide-react';
import { getDeepDive } from '../services/gemini';
import { sound } from '../services/sound';
import { addXP } from '../services/progress';

interface StudyModalProps {
  part: NervousPart;
  onClose: () => void;
}

const StudyModal: React.FC<StudyModalProps> = ({ part, onClose }) => {
  const [deepDive, setDeepDive] = useState<string | null>(null);
  const [deepDiveLoading, setDeepDiveLoading] = useState(false);
  const [showCuriosity, setShowCuriosity] = useState(false);

  const cleanContent = (text: string) => {
    if (!text) return "";
    return text.replace(/\*\*/g, '').replace(/\*/g, '').replace(/###/g, '').replace(/##/g, '').replace(/#/g, '');
  };

  const handleDeepDive = async () => {
    if (deepDive) return;
    sound.playClick();
    setDeepDiveLoading(true);
    const content = await getDeepDive(part.id);
    setDeepDive(content);
    setDeepDiveLoading(false);
    addXP(50);
  };

  const getSearchUrl = (query: string) => {
    return `https://www.youtube.com/results?search_query=anatomia+${query.replace(/\s+/g, '+')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-6xl max-h-[92vh] overflow-hidden flex flex-col md:flex-row border border-slate-200">
        
        {/* Sidebar Image/Graphic */}
        <div 
          className="md:w-[35%] p-8 flex flex-col items-center justify-start text-white text-center space-y-6 overflow-y-auto"
          style={{ backgroundColor: part.color }}
        >
          <div className="w-full flex justify-center py-6">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md shadow-xl border border-white/10">
              <Brain size={64} className="text-white" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight leading-tight uppercase">{part.name}</h2>
            <p className="text-sm text-white/70 leading-relaxed px-4">{part.description}</p>
          </div>
          
          <div className="w-full pt-4">
            {!showCuriosity ? (
              <button 
                onClick={() => { sound.playClick(); setShowCuriosity(true); addXP(10); }}
                className="w-full py-4 bg-white text-slate-900 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all hover:scale-[1.02] shadow-xl"
              >
                Scopri Curiosità ✨ (+10 XP)
              </button>
            ) : (
              <div className="w-full bg-white/10 p-6 rounded-2xl text-sm text-left italic animate-in slide-in-from-bottom-4 border border-white/10">
                <span className="block font-bold not-italic text-[10px] uppercase text-white/40 mb-2">Lo sapevi che?</span>
                {cleanContent(part.curiosity)}
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="md:w-[65%] p-8 md:p-12 overflow-y-auto flex flex-col bg-slate-50">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-10 dark-red-bg rounded-full"></div>
              <div>
                <h3 className="text-2xl font-black navy-text tracking-tight uppercase">Scheda di Studio</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contenuti Offline Verificati</p>
              </div>
            </div>
            <button onClick={onClose} className="p-3 hover:bg-red-50 hover:text-red-800 rounded-full transition-all group">
              <X size={28} className="text-slate-400 group-hover:rotate-90 transition-transform" />
            </button>
          </div>

          <div className="space-y-12 flex-1">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm leading-relaxed text-slate-700">
              <div className="whitespace-pre-wrap text-lg font-medium tracking-tight text-navy-bg">
                {cleanContent(part.notes)}
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center space-x-2 text-[10px] font-black navy-text uppercase tracking-widest">
                <Sparkles size={14} className="text-red-800" />
                <span>Modulo di Approfondimento Avanzato</span>
              </div>

              {!deepDive && !deepDiveLoading && (
                <button
                  onClick={handleDeepDive}
                  className="w-full flex items-center justify-between p-8 bg-white border-2 border-dashed border-slate-300 rounded-3xl text-slate-500 hover:border-red-800 hover:text-red-800 hover:bg-red-50/30 transition-all group shadow-sm"
                >
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-xl navy-text group-hover:text-red-800">Sblocca Analisi Anatomica</span>
                    <span className="text-[10px] uppercase font-black text-slate-400 group-hover:text-red-800/60 mt-1">Contenuto specialistico disponibile (+50 XP)</span>
                  </div>
                  <ChevronRight size={32} className="group-hover:translate-x-3 transition-transform" />
                </button>
              )}

              {deepDiveLoading && (
                <div className="flex flex-col items-center justify-center p-16 space-y-4 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                  <Loader2 className="animate-spin text-red-800" size={48} />
                  <p className="text-xs font-black navy-text animate-pulse uppercase tracking-widest">Accesso Archivio...</p>
                </div>
              )}

              {deepDive && (
                <div className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-md animate-in zoom-in-95 duration-500">
                  <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                    <div className="text-sm font-bold whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: cleanContent(deepDive).replace(/\n/g, '<br/>') }} />
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center">
               <p className="text-xs font-black navy-text uppercase tracking-widest mb-4">Vuoi approfondire con dei video?</p>
               <a 
                href={getSearchUrl(part.name)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-8 py-3 dark-red-bg text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-900 transition-all shadow-lg"
              >
                <Youtube size={16} />
                <span>Cerca su YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyModal;
