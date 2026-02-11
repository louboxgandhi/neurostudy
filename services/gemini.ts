
import { QuizQuestion, Flashcard } from "../types";
import { STATIC_DEEP_DIVES, STATIC_QUIZ, STATIC_FLASHCARDS } from "../constants";

// Simuliamo un piccolo ritardo per mantenere l'effetto "caricamento" ma senza API
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getDeepDive = async (partId: string): Promise<string> => {
  await delay(800);
  return STATIC_DEEP_DIVES[partId] || "Approfondimento disponibile nella versione cartacea.";
};

export const getDiseaseDeepDive = async (diseaseName: string): Promise<string> => {
  await delay(800);
  return `ANALISI CLINICA: ${diseaseName.toUpperCase()}\n\nQuesta patologia colpisce selettivamente i circuiti neuronali, causando un'interruzione della comunicazione sinaptica o la degenerazione cellulare. Gli attuali approcci clinici mirano alla gestione dei sintomi e al rallentamento della progressione tramite farmacoterapia specifica.`;
};

export const generateAnatomicalImage = async (partName: string): Promise<string | null> => {
  // Restituiamo null per usare i placeholder grafici definiti nel modal
  return null;
};

export const generateQuiz = async (partName: string): Promise<QuizQuestion[]> => {
  await delay(1000);
  return STATIC_QUIZ;
};

export const generateFlashcards = async (count: number = 8): Promise<Flashcard[]> => {
  await delay(1000);
  return STATIC_FLASHCARDS;
};
