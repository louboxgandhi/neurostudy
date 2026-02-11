
import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { generateQuiz } from '../services/gemini';
import { Loader2, CheckCircle, AlertCircle, RefreshCw, Trophy, Save } from 'lucide-react';
import { addXP } from '../services/progress';
import { sound } from '../services/sound';

const STORAGE_KEY = 'neurostudy_quiz_state';

interface QuizState {
  questions: QuizQuestion[];
  currentIdx: number;
  score: number;
  quizFinished: boolean;
}

const Quiz: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isRestored, setIsRestored] = useState(false);

  // Carica lo stato dal localStorage all'avvio
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsed: QuizState = JSON.parse(savedState);
        setQuestions(parsed.questions);
        setCurrentIdx(parsed.currentIdx);
        setScore(parsed.score);
        setQuizFinished(parsed.quizFinished);
        setIsRestored(true);
        setLoading(false);
      } catch (e) {
        console.error("Errore nel caricamento del quiz salvato", e);
        startQuiz();
      }
    } else {
      startQuiz();
    }
  }, []);

  // Salva lo stato ogni volta che cambiano le variabili chiave
  useEffect(() => {
    if (!loading && questions.length > 0) {
      const state: QuizState = {
        questions,
        currentIdx,
        score,
        quizFinished
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [questions, currentIdx, score, quizFinished, loading]);

  const startQuiz = async () => {
    setLoading(true);
    setQuizFinished(false);
    setScore(0);
    setCurrentIdx(0);
    setSelectedOption(null);
    setShowResult(false);
    setIsRestored(false);
    localStorage.removeItem(STORAGE_KEY);
    
    const data = await generateQuiz("Neuroscienze Generali");
    setQuestions(data);
    setLoading(false);
  };

  const handleOptionClick = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);
    if (idx === questions[currentIdx].correctAnswer) {
      sound.playSuccess();
      setScore(score + 1);
      addXP(25); // Guadagna 25 XP per risposta corretta
    } else {
      sound.playError();
    }
  };

  const nextQuestion = () => {
    sound.playClick();
    setSelectedOption(null);
    setShowResult(false);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="animate-spin text-red-800" size={48} />
        <p className="text-xl font-medium navy-text">Compilando il tuo test personalizzato...</p>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center animate-in zoom-in-95">
        <div className="bg-white p-12 rounded-3xl shadow-2xl border border-slate-100">
          <Trophy size={80} className="text-yellow-500 mx-auto mb-6" />
          <h2 className="text-4xl font-bold navy-text mb-4">Quiz Completato!</h2>
          <p className="text-2xl font-medium text-slate-500 mb-8">
            Il tuo punteggio finale: <span className="dark-red-text font-bold">{score} / {questions.length}</span>
          </p>
          <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden mb-12">
            <div 
              className="h-full dark-red-bg transition-all duration-1000" 
              style={{ width: `${(score / questions.length) * 100}%` }}
            />
          </div>
          <button 
            onClick={startQuiz}
            className="px-12 py-4 dark-red-bg text-white font-bold rounded-2xl shadow-xl hover:bg-red-900 transition-all flex items-center mx-auto space-x-2"
          >
            <RefreshCw size={20} />
            <span>Nuovo Quiz</span>
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold navy-text uppercase tracking-widest bg-slate-200 px-3 py-1 rounded-full">
            Domanda {currentIdx + 1} di {questions.length}
          </span>
          {isRestored && (
            <div className="flex items-center space-x-1 text-[10px] font-bold text-green-600 uppercase tracking-tighter bg-green-50 px-2 py-1 rounded-md border border-green-100">
              <Save size={10} />
              <span>Sessione Ripristinata</span>
            </div>
          )}
        </div>
        <div className="text-sm font-bold navy-text">Punteggio: <span className="dark-red-text">{score}</span></div>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
          <div 
            className="h-full navy-bg transition-all duration-500" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>

        <h3 className="text-2xl font-bold navy-text mb-10 leading-snug">{q?.question}</h3>

        <div className="grid grid-cols-1 gap-4">
          {q?.options.map((opt, i) => {
            const isCorrect = i === q.correctAnswer;
            const isSelected = i === selectedOption;
            
            let btnClass = "text-left p-6 rounded-2xl border-2 transition-all flex justify-between items-center group ";
            
            // Logica colori per il testo e i bordi
            if (!showResult) {
              // Stato neutro: testo Navy Blue scuro su fondo bianco
              btnClass += "border-slate-100 bg-white navy-text hover:border-red-800 hover:bg-red-50 hover:shadow-md cursor-pointer";
            } else if (isCorrect) {
              // Risposta corretta: testo verde scuro
              btnClass += "border-green-500 bg-green-50 text-green-900 shadow-sm";
            } else if (isSelected && !isCorrect) {
              // Risposta errata selezionata: testo rosso scuro
              btnClass += "border-red-500 bg-red-50 text-red-900";
            } else {
              // Altre opzioni non selezionate dopo il risultato
              btnClass += "border-slate-100 text-slate-400 opacity-50";
            }

            return (
              <button key={i} onClick={() => handleOptionClick(i)} className={btnClass} disabled={showResult}>
                <span className="font-bold text-lg">{opt}</span>
                {showResult && isCorrect && <CheckCircle className="text-green-600 shrink-0" size={24} />}
                {showResult && isSelected && !isCorrect && <AlertCircle className="text-red-600 shrink-0" size={24} />}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-8 p-6 bg-slate-50 rounded-2xl border-l-4 dark-red-border animate-in slide-in-from-top-4">
            <h4 className="font-bold navy-text mb-2 text-sm uppercase">Spiegazione Scientifica:</h4>
            <p className="text-slate-700 text-sm leading-relaxed">{q.explanation}</p>
            <button 
              onClick={nextQuestion}
              className="mt-6 w-full py-4 navy-bg text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
            >
              {currentIdx + 1 < questions.length ? "Prossima Domanda" : "Vedi Risultati Finali"}
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <button 
          onClick={startQuiz}
          className="text-xs font-bold text-slate-400 hover:text-red-800 uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 mx-auto"
        >
          <RefreshCw size={14} />
          <span>Reset e ricomincia da zero</span>
        </button>
      </div>
    </div>
  );
};

export default Quiz;
