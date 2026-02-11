
import React, { useState, useEffect } from 'react';
import { Flashcard } from '../types';
import { generateFlashcards } from '../services/gemini';
import { RefreshCcw, Loader2, Brain, CheckCircle2 } from 'lucide-react';
import { sound } from '../services/sound';
import { addXP } from '../services/progress';

const Flashcards: React.FC = () => {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchCards = async () => {
    setLoading(true);
    const newCards = await generateFlashcards();
    setCards(newCards);
    setLoading(false);
    setCurrentIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    fetchCards();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="animate-spin text-red-800" size={48} />
        <p className="text-xl font-medium navy-text">Preparando le tue flashcards...</p>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  const toggleFlip = () => {
    sound.playClick();
    if (!flipped) {
      addXP(5); // 5 XP per ogni volta che impari una nuova carta
    }
    setFlipped(!flipped);
  };

  const nextCard = () => {
    sound.playClick();
    setFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col items-center space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold navy-text mb-2">Flashcards di Studio</h2>
        <p className="text-slate-500">Metti alla prova la tua memoria. Clicca sulla carta per girarla.</p>
      </div>

      <div className="w-full relative h-[400px] [perspective:1000px]">
        <div 
          onClick={toggleFlip}
          className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] cursor-pointer ${flipped ? '[transform:rotateY(180deg)]' : ''}`}
        >
          {/* Front */}
          <div className="absolute inset-0 bg-white border-4 dark-red-border rounded-3xl flex flex-col items-center justify-center p-12 text-center shadow-xl [backface-visibility:hidden]">
            <Brain size={48} className="text-slate-100 absolute top-8" />
            <span className="text-xs font-bold navy-text tracking-widest uppercase mb-4">{currentCard?.category || 'SISTEMA NERVOSO'}</span>
            <h3 className="text-2xl font-bold navy-text">{currentCard?.question}</h3>
            <p className="mt-8 text-xs text-slate-400 font-semibold uppercase">Clicca per scoprire la risposta</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 navy-bg rounded-3xl flex flex-col items-center justify-center p-12 text-center shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <CheckCircle2 size={48} className="text-white/10 absolute top-8" />
            <span className="text-xs font-bold text-white/40 tracking-widest uppercase mb-4">RISPOSTA</span>
            <p className="text-2xl text-white font-medium">{currentCard?.answer}</p>
            <p className="mt-8 text-xs text-white/30 font-semibold uppercase">Hai indovinato? Passa alla prossima!</p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <button 
          onClick={() => { sound.playClick(); fetchCards(); }}
          className="p-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
          title="Genera nuove carte"
        >
          <RefreshCcw size={24} />
        </button>
        
        <button 
          onClick={nextCard}
          className="px-10 py-4 dark-red-bg text-white font-bold rounded-2xl shadow-lg hover:bg-red-900 transition-all hover:scale-105"
        >
          Prossima Carta ({currentIndex + 1} / {cards.length})
        </button>
      </div>
    </div>
  );
};

export default Flashcards;
