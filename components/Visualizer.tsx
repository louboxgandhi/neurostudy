
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { NervousPart, NervousDisease } from '../types';
import { NERVOUS_PARTS, NERVOUS_DISEASES } from '../constants';
import { Brain, Activity, Zap, Layers, Info, ZoomIn, ZoomOut, Maximize, Trophy, Timer, Star, Microscope, AlertCircle, Volume2, VolumeX, ShieldAlert, CloudRain, Ghost, Stethoscope, Flame, SunMoon, Mic, Puzzle, Thermometer } from 'lucide-react';
import { sound } from '../services/sound';
import { addXP } from '../services/progress';
import DiseaseModal from './DiseaseModal';

interface VisualizerProps {
  onSelectPart: (part: NervousPart) => void;
}

type GameState = 'IDLE' | 'PLAYING' | 'RESULT';

interface Challenge {
  clue: string;
  targetId: string;
  type: 'function' | 'clinical' | 'anatomy';
  explanation: string;
}

const Visualizer: React.FC<VisualizerProps> = ({ onSelectPart }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(false);
  const [scanning, setScanning] = useState<string | null>(null);
  
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const [selectedDisease, setSelectedDisease] = useState<NervousDisease | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const challenges: Challenge[] = useMemo(() => [
    { clue: "Coordina l'equilibrio e la precisione dei movimenti fini.", targetId: 'cerebellum', type: 'function', explanation: "Il cervelletto è essenziale per la coordinazione motoria." },
    { clue: "Sede delle funzioni cognitive superiori e della coscienza.", targetId: 'cerebrum', type: 'function', explanation: "Il telencefalo gestisce pensiero, memoria e linguaggio." },
    { clue: "Controlla il battito cardiaco e la respirazione.", targetId: 'brainstem', type: 'function', explanation: "Il tronco encefalico gestisce le funzioni vitali autonome." },
    { clue: "Un trauma qui può causare paralisi agli arti inferiori.", targetId: 'spinal-cord', type: 'clinical', explanation: "Il midollo trasmette i segnali motori dal cervello al corpo." },
    { clue: "Trasmette segnali sensoriali dalla pelle al centro di controllo.", targetId: 'pns', type: 'anatomy', explanation: "Il sistema periferico collega gli organi al sistema centrale." }
  ], []);

  const getPart = (id: string) => NERVOUS_PARTS.find(p => p.id === id);

  const toggleMute = () => {
    const newVal = !isMuted;
    setIsMuted(newVal);
    sound.setMuted(newVal);
    if (!newVal) sound.playClick();
  };

  const startLearningGame = () => {
    sound.playStart();
    setScore(0);
    setTimeLeft(45);
    setGameState('PLAYING');
    const randomIndex = Math.floor(Math.random() * challenges.length);
    setCurrentChallenge(challenges[randomIndex]);
  };

  const handlePartClick = (partId: string) => {
    setScanning(partId);
    setTimeout(() => setScanning(null), 1000);

    if (gameState === 'PLAYING' && currentChallenge) {
      if (partId === currentChallenge.targetId) {
        sound.playSuccess();
        setScore(prev => prev + 15);
        addXP(15);
        setFeedback({ type: 'success', text: 'Diagnosi Corretta! +15' });
        const nextChallenge = challenges[Math.floor(Math.random() * challenges.length)];
        setTimeout(() => setCurrentChallenge(nextChallenge), 800);
      } else {
        sound.playError();
        setScore(prev => Math.max(0, prev - 10));
        setFeedback({ type: 'error', text: 'Errore Clinico! -10' });
      }
      setTimeout(() => setFeedback(null), 1200);
    } else {
      sound.playClick();
      const part = getPart(partId);
      if (part) onSelectPart(part);
    }
  };

  const getDiseaseIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return <Brain size={14} />;
      case 'Activity': return <Activity size={14} />;
      default: return <Stethoscope size={14} />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-8">
      <div className="text-center max-w-2xl">
        <h2 className="text-4xl font-black navy-text mb-3 tracking-tight uppercase">Laboratorio Anatomico</h2>
        <div className="h-1 w-20 bg-red-800 mx-auto rounded-full mb-4"></div>
      </div>

      <div className="flex flex-col lg:flex-row items-start justify-center gap-8 w-full max-w-7xl">
        
        <div className="flex flex-col gap-6 w-full lg:flex-1">
          {/* NEURAL ENGINE HUD */}
          <div className="bg-navy-bg p-6 md:p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-white/10">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 transition-all duration-500 ${scanning ? 'bg-red-600 scale-110' : 'bg-white/10'}`}>
                  {scanning ? <Zap className="animate-pulse" size={28} /> : <Activity size={28} />}
                </div>
                <div>
                  <h3 className="text-xl font-black text-white leading-none uppercase tracking-tighter">Neural Engine</h3>
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mt-1.5">Sincronizzazione Dati... OK</p>
                </div>
              </div>
              
              <div className="w-full md:w-auto md:min-w-[340px]">
                {gameState !== 'PLAYING' ? (
                  <button 
                    onClick={startLearningGame} 
                    className="w-full md:w-auto px-8 py-4 bg-white text-navy-bg rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 hover:text-white transition-all shadow-xl active:scale-95"
                  >
                    Avvia Simulazione Diagnostica
                  </button>
                ) : (
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/10 animate-in slide-in-from-right-4 w-full">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-black text-red-500 uppercase tracking-tighter animate-pulse">Analisi in corso...</span>
                      <span className="text-[10px] font-bold text-white/60 uppercase">{timeLeft}s rimanenti</span>
                    </div>
                    <p className="text-sm font-bold text-white">{currentChallenge?.clue}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-[0.05] text-white">
              <Brain size={140} />
            </div>
          </div>

          {/* ANATOMICAL MODEL */}
          <div className="relative w-full bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden group">
            <div className="absolute top-6 right-6 z-20 flex flex-col space-y-2">
              <button onClick={toggleMute} className={`p-3 backdrop-blur shadow-lg rounded-xl transition-all border border-slate-100 ${isMuted ? 'bg-red-50 text-red-800' : 'bg-white/90 text-slate-700 hover:bg-navy-bg hover:text-white'}`}>
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>

            {feedback && (
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 font-black text-3xl uppercase tracking-tighter animate-in zoom-in fade-out duration-1000 p-8 rounded-full backdrop-blur-md ${feedback.type === 'success' ? 'text-green-500 bg-green-50/50' : 'text-red-600 bg-red-50/50'}`}>
                {feedback.text}
              </div>
            )}

            <div className="relative h-[600px] w-full flex items-center justify-center select-none bg-slate-50/30">
              <div className="w-full h-full flex items-center justify-center">
                <svg viewBox="0 0 400 650" className="w-auto h-[95%] filter drop-shadow-2xl overflow-visible">
                  {/* Human Body Outline */}
                  <path d="M200 20 C150 20 120 40 120 90 C120 120 140 140 140 155 C100 165 70 185 60 225 L50 400 C45 450 60 620 110 620 H160 L195 430 Q200 420 205 430 L240 620 H290 C340 620 355 450 350 400 L340 225 C330 185 300 165 260 155 C260 140 280 120 280 90 C280 40 250 20 200 20 Z" fill="#fcfcfc" stroke="#e2e8f0" strokeWidth="2" />
                  
                  {/* PNS */}
                  <g className="cursor-pointer group/pns" onClick={() => handlePartClick('pns')}>
                    <g stroke={scanning === 'pns' ? '#ef4444' : '#001f3f'} strokeWidth={scanning === 'pns' ? '2' : '1'} fill="none" opacity={scanning === 'pns' ? '1' : '0.2'} className="transition-all duration-300">
                      <path d="M195 180 C150 185 100 210 70 280" /><path d="M205 180 C250 185 300 210 330 280" />
                      {[210, 240, 270, 300, 330, 360, 390].map(y => (
                        <React.Fragment key={y}>
                          <path d={`M196 ${y} C160 ${y+5} 120 ${y+15} 90 ${y+25}`} />
                          <path d={`M204 ${y} C240 ${y+5} 280 ${y+15} 310 ${y+25}`} />
                        </React.Fragment>
                      ))}
                    </g>
                  </g>
                  
                  {/* Cerebrum */}
                  <g className="cursor-pointer group/brain" onClick={() => handlePartClick('cerebrum')}>
                    <path d="M200 35 C165 35 145 55 145 85 C145 115 170 130 200 130 C230 130 255 115 255 85 C255 55 235 35 200 35" fill={scanning === 'cerebrum' ? '#ef4444' : '#001f3f'} className="transition-all duration-300" />
                  </g>

                  {/* Spinal Cord */}
                  <g className="cursor-pointer group/spinal" onClick={() => handlePartClick('spinal-cord')}>
                    {Array.from({length: 19}).map((_, i) => (
                      <rect key={i} x="196.5" y={175 + (i * 13)} width="7" height="11" rx="2" fill={scanning === 'spinal-cord' ? '#ef4444' : '#8b0000'} className="transition-all duration-300" />
                    ))}
                  </g>
                  
                  {/* Cerebellum */}
                  <path d="M178 125 Q190 115 200 120 Q210 115 222 125 C227 145 212 155 200 155 C188 155 173 145 178 125" fill={scanning === 'cerebellum' ? '#ef4444' : '#8b0000'} className="cursor-pointer transition-all duration-300" onClick={() => handlePartClick('cerebellum')} />

                  {/* Brainstem */}
                  <path d="M196 154 L204 154 L201 175 L199 175 Z" fill={scanning === 'brainstem' ? '#ef4444' : '#001a33'} className="cursor-pointer transition-all duration-300" onClick={() => handlePartClick('brainstem')} />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Index */}
        <div className="flex flex-col gap-4 w-full lg:w-96 overflow-y-auto max-h-[700px] pr-2 custom-scrollbar">
          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-[10px] font-black navy-text uppercase tracking-widest mb-4 px-2 opacity-60">Indice delle Strutture</h3>
            <div className="grid grid-cols-1 gap-2">
              {NERVOUS_PARTS.map((part) => (
                <button key={part.id} onClick={() => onSelectPart(part)} className="flex items-center space-x-3 w-full bg-slate-50 p-3 rounded-2xl border border-transparent hover:border-red-800/40 hover:bg-white transition-all group">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm" style={{ backgroundColor: part.color }}><Brain size={14} /></div>
                  <span className="font-bold navy-text text-[11px] truncate uppercase tracking-tight">{part.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-[10px] font-black navy-text uppercase tracking-widest mb-4 px-2 opacity-60">Casi Clinici</h3>
            <div className="grid grid-cols-2 gap-3">
              {NERVOUS_DISEASES.map((disease) => (
                <button 
                  key={disease.id} 
                  onClick={() => setSelectedDisease(disease)}
                  className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-3xl border border-transparent hover:border-navy-bg/30 hover:bg-white transition-all group text-center space-y-2"
                >
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md ${disease.type === 'mentale' ? 'bg-indigo-900' : 'bg-red-900'}`}>
                    {getDiseaseIcon(disease.icon)}
                  </div>
                  <span className="font-black navy-text text-[10px] uppercase block leading-tight truncate w-full">{disease.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedDisease && (
        <DiseaseModal 
          disease={selectedDisease} 
          onClose={() => setSelectedDisease(null)} 
        />
      )}
    </div>
  );
};

export default Visualizer;
