
export const XP_GOAL_PER_LEVEL = 500;

export const LEVELS = [
  "Iniziando la Sinapsi",
  "Apprendista Neurologo",
  "Esploratore Cerebrale",
  "Specialista dei Nervi",
  "Maestro della Materia Grigia",
  "Neuroscienziato Senior",
  "Architetto Sinaptico",
  "Genio del Sistema Nervoso"
];

export interface UserProgress {
  xp: number;
  level: number;
  totalPoints: number;
}

const STORAGE_KEY = 'neurostudy_progress';

export const getProgress = (): UserProgress => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return { xp: 0, level: 1, totalPoints: 0 };
};

export const addXP = (amount: number): UserProgress => {
  const current = getProgress();
  let newXP = current.xp + amount;
  let newLevel = current.level;
  let totalPoints = current.totalPoints + amount;

  while (newXP >= XP_GOAL_PER_LEVEL) {
    newXP -= XP_GOAL_PER_LEVEL;
    newLevel++;
  }

  const newState = { xp: newXP, level: newLevel, totalPoints };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  
  // Custom event per notificare i componenti del cambiamento
  window.dispatchEvent(new CustomEvent('xp-updated', { detail: newState }));
  return newState;
};

export const getLevelTitle = (level: number) => {
  return LEVELS[Math.min(level - 1, LEVELS.length - 1)];
};
