
import { NervousPart, NervousDisease, Flashcard, QuizQuestion } from './types';

export const NERVOUS_PARTS: NervousPart[] = [
  {
    id: 'cerebrum',
    name: 'Cervello (Telencefalo)',
    description: 'La parte più voluminosa dell\'encefalo, sede delle funzioni cognitive superiori.',
    notes: 'Il Telencefalo rappresenta l\'apice dell\'evoluzione neurale. È costituito da due emisferi cerebrali separati dalla fessura longitudinale.',
    curiosity: 'Il cervello umano contiene circa 86 miliardi di neuroni.',
    color: '#001f3f'
  },
  {
    id: 'cerebellum',
    name: 'Cervelletto',
    description: 'Centro di coordinazione motoria, equilibrio e precisione del movimento.',
    notes: 'Situato nella fossa cranica posteriore, coordina l\'attività motoria volontaria e integra i dati dai fusi neuromuscolari.',
    curiosity: 'Il cervelletto può predire la posizione futura dei tuoi arti mentre ti muovi.',
    color: '#8b0000'
  },
  {
    id: 'brainstem',
    name: 'Tronco Encefalico',
    description: 'Il centro di controllo vitale che gestisce le funzioni automatiche essenziali.',
    notes: 'Collega il proencefalo al midollo spinale. Si suddivide in Mesencefalo, Ponte di Varolio e Bulbo.',
    curiosity: 'Gestisce il battito cardiaco e la respirazione in modo totalmente autonomo.',
    color: '#001f3f'
  },
  {
    id: 'spinal-cord',
    name: 'Midollo Spinale',
    description: 'Il condotto principale per i segnali nervosi e sede dei riflessi rapidi.',
    notes: 'Racchiuso nel canale vertebrale, si estende fino alla vertebra L1-L2. È sede dell\'arco riflesso.',
    curiosity: 'Nonostante il suo ruolo, il midollo spinale adulto è lungo spesso solo 45 cm.',
    color: '#8b0000'
  },
  {
    id: 'pns',
    name: 'Sistema Nervoso Periferico',
    description: 'Rete di comunicazione che collega il Centro agli organi e ai tessuti.',
    notes: 'Costituito dai nervi cranici e spinali. Si divide in sistema somatico ed autonomo (simpatico e parasimpatico).',
    curiosity: 'Il nervo vago collega il cervello direttamente all\'intestino.',
    color: '#001f3f'
  }
];

export const STATIC_DEEP_DIVES: Record<string, string> = {
  'cerebrum': 'ANATOMIA E FISIOLOGIA DEL TELENCEFALO\n\nLa corteccia cerebrale è divisa in quattro lobi principali. Il lobo frontale gestisce le funzioni esecutive e motorie. Il lobo parietale elabora le informazioni sensoriali spaziali. Il lobo temporale è cruciale per la memoria e il linguaggio (area di Wernicke). Il lobo occipitale è dedicato interamente alla visione.\n\nPATOLOGIE CORRELATE\nDanni alla corteccia possono portare ad afasie, agnosie o disturbi della personalità.',
  'cerebellum': 'IL SISTEMA DI CONTROLLO MOTORIO\n\nIl cervelletto riceve informazioni dai sistemi sensoriali, dal midollo spinale e da altre parti del cervello. Regola i movimenti volontari, come la postura, l\'equilibrio e la parola, garantendo un\'esecuzione fluida e precisa.\n\nMICROCIRCUITI\nLe cellule di Purkinje rappresentano l\'unica via d\'uscita dalla corteccia cerebellare, inviando segnali inibitori ai nuclei profondi.',
  'brainstem': 'I CENTRI VITALI DEL TRONCO\n\nIl bulbo (midollo allungato) contiene i centri riflessi per il vomito, lo starnuto e, soprattutto, la regolazione della pressione arteriosa. La formazione reticolare attraversa tutto il tronco e regola lo stato di vigilanza e il ciclo sonno-veglia.',
  'spinal-cord': 'LA VIA DEL SEGNALE\n\nI tratti ascendenti (sensoriali) portano informazioni al talamo e alla corteccia. I tratti discendenti (motori) portano i comandi dalla corteccia ai muscoli. Un danno completo a livello cervicale causa tetraplegia, mentre a livello toracico o lombare causa paraplegia.',
  'pns': 'SISTEMA NERVOSO AUTONOMO\n\nIl sistema simpatico prepara il corpo all\'azione (Lotta o Fuga) aumentando la frequenza cardiaca e dilatando i bronchi. Il parasimpatico favorisce il riposo, la digestione e il recupero delle energie.'
};

export const STATIC_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Quale parte del cervello è responsabile dell\'equilibrio?',
    options: ['Cervello', 'Cervelletto', 'Tronco Encefalico', 'Midollo Spinale'],
    correctAnswer: 1,
    explanation: 'Il cervelletto è il centro principale per la coordinazione e l\'equilibrio.'
  },
  {
    id: 'q2',
    question: 'Cosa controlla il Bulbo nel tronco encefalico?',
    options: ['Linguaggio', 'Visione', 'Battito Cardiaco', 'Memoria a lungo termine'],
    correctAnswer: 2,
    explanation: 'Il bulbo gestisce le funzioni vitali autonome come respiro e battito cardiaco.'
  },
  {
    id: 'q3',
    question: 'Quanti lobi principali ha la corteccia cerebrale?',
    options: ['2', '4', '6', '8'],
    correctAnswer: 1,
    explanation: 'La corteccia è divisa in Lobi: Frontale, Parietale, Temporale e Occipitale.'
  }
];

export const STATIC_FLASHCARDS: Flashcard[] = [
  { id: 'f1', question: 'Cos\'è la mielina?', answer: 'Una guaina isolante che accelera il segnale nervoso.', category: 'BIOCHIMICA' },
  { id: 'f2', question: 'Cos\'è una sinapsi?', answer: 'Il punto di giunzione tra due neuroni per lo scambio di segnali.', category: 'ANATOMIA' },
  { id: 'f3', question: 'Funzione del Lobo Occipitale?', answer: 'Elaborazione delle informazioni visive.', category: 'FISIOLOGIA' },
  { id: 'f4', question: 'Differenza tra SNC e SNP?', answer: 'Il SNC include encefalo e midollo; il SNP i nervi periferici.', category: 'STRUTTURA' }
];

export const NERVOUS_DISEASES: NervousDisease[] = [
  {
    id: 'alzheimer',
    name: 'Alzheimer',
    type: 'fisica',
    shortDescription: 'Patologia neurodegenerativa che causa declino cognitivo.',
    neurologicalDamage: 'Accumulo di placche beta-amiloidi e proteina Tau.',
    icon: 'Brain'
  },
  {
    id: 'parkinson',
    name: 'Parkinson',
    type: 'fisica',
    shortDescription: 'Disturbo del movimento da perdita di dopamina.',
    neurologicalDamage: 'Degenerazione della Sostanza Nera nel mesencefalo.',
    icon: 'Activity'
  }
];
