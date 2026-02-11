
import React, { useState, useEffect } from 'react';
import { NervousDisease } from '../types';
import { X, Loader2, Zap, AlertCircle, ShieldAlert, Sparkles, Activity, Brain, Ghost, CloudRain, ZapOff, Dna, Flame, SunMoon, Mic, Puzzle, Thermometer, Stethoscope } from 'lucide-react';
import { getDiseaseDeepDive } from '../services/gemini';
import { sound } from '../services/sound';
import { addXP } from '../services/progress';

interface DiseaseModalProps {
  disease: NervousDisease;
  onClose: () => void;
}

const DiseaseModal: React.FC<DiseaseModalProps> = ({ disease, onClose }) => {
  const [deepDive, setDeepDive] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const cleanContent = (text: string) => {
    if (!text) return "";
    return text.replace(/\*\*/g, '').replace(/\*/g, '').replace(/###/g, '').replace(/##/g, '').replace(/#/g, '');
  };

  useEffect(() => {
    const fetchInfo = async () => {
      setLoading(true);
      const content = await getDiseaseDeepDive(disease.name);
      setDeepDive(content);
      setLoading(false);
      addXP(40);
      sound.playSuccess();
    };
    fetchInfo();
  }, [disease]);

  const getDiseaseIcon = (iconName: string, size: number = 32) => {
    switch (iconName) {
      case 'Brain': return <Brain size={size} />;
      case 'Activity': return <Activity size={size} />;
      case 'ShieldAlert': return <ShieldAlert size={size} />;
      case 'CloudRain': return <CloudRain size={size} />;
      case 'Ghost': return <Ghost size={size} />;
      case 'Zap': return <Zap size={size} />;
      case 'Flame': return <Flame size={size} />;
      case 'SunMoon': return <SunMoon size={size} />;
      case 'Mic': return <Mic size={size} />;
      case 'Puzzle': return <Puzzle size={size} />;
      case 'Thermometer': return <Thermometer size={size} />;
      case 'Stethoscope': return <Stethoscope size={size} />;
      default: return <ShieldAlert size={size} />;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy-bg/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col border border-white/20">
        
        {/* Header con Colore Tipo Patologia */}
        <div className={`p-8 md:p-12 flex items-center justify-between text-white ${disease.type === 'mentale' ? 'bg-indigo-950' : 'bg-red-950'}`}>
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md border border-white/20">
              {getDiseaseIcon(disease.icon, 36)}
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Scheda Patologica</span>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${disease.type === 'mentale' ? 'bg-indigo-500' : 'bg-red-500'}`}>
                  {disease.type}
                </span>
              </div>
              <h2 className="text-4xl font-black tracking-tighter uppercase">{disease.name}</h2>
            </div>
          </div>
          <button onClick={() => { sound.playClick(); onClose(); }} className="p-4 hover:bg-white/10 rounded-2xl transition-all">
            <X size={32} />
          </button>
        </div>

        {/* Corpo del Modal */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-slate-50 space-y-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Descrizione Breve */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm h-full">
              <div className="flex items-center space-x-2 mb-4 text-xs font-black navy-text uppercase tracking-widest">
                <AlertCircle size={16} className="text-red-800" />
                <span>Panoramica Clinica</span>
              </div>
              <p className="text-lg font-medium text-slate-700 leading-relaxed italic">
                "{disease.shortDescription}"
              </p>
            </div>

            {/* SEZIONE DANNI NEUROLOGICI */}
            <div className="bg-red-50/50 p-8 rounded-[2rem] border-2 border-red-100 shadow-sm h-full group hover:border-red-300 transition-all">
              <div className="flex items-center space-x-2 mb-4 text-xs font-black text-red-900 uppercase tracking-widest">
                <ZapOff size={16} className="text-red-600" />
                <span>Impatti sul Sistema Nervoso</span>
              </div>
              <p className="text-sm font-bold text-red-800 leading-relaxed">
                {disease.neurologicalDamage}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-xs font-black navy-text uppercase tracking-widest">
              <Sparkles size={16} className="text-red-800" />
              <span>Analisi Approfondita (IA Generata)</span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center p-20 space-y-4 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                <Loader2 className="animate-spin text-red-800" size={48} />
                <p className="text-sm font-black navy-text animate-pulse">Consultazione database sinaptico...</p>
              </div>
            ) : (
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-lg animate-in slide-in-from-bottom-6 duration-700">
                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-lg font-normal tracking-tight">
                  <div dangerouslySetInnerHTML={{ __html: cleanContent(deepDive || "").replace(/\n/g, '<br/>') }} />
                </div>
              </div>
            )}
          </div>

          <div className="p-8 bg-navy-bg rounded-3xl text-center text-white/60 text-[10px] font-bold uppercase tracking-widest">
            Queste informazioni sono a scopo puramente didattico e non sostituiscono il parere medico professionale.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseModal;
