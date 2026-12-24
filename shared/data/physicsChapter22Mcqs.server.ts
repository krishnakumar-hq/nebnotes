import type { PhysicsMCQ } from './physicsChapter22Learning';

export const PHYSICS_CHAPTER22_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-22-1',
    questionNumber: 1,
    question: 'What is the charge stored on a $220\\ \\mu\\text{F}$ capacitor with a $6\\text{ V}$ potential difference across it?',
    choices: [
      '36.6 mC',
      '1.32 mC',
      '2.70 mC',
      '3.96 mC',
    ],
    correctIndex: 1, // Option B: 1.32 mC
    explanation: 'Using $Q = C V$: $Q = (220 \\times 10^{-6}\\text{ F}) \\times 6\\text{ V} = 1.32 \\times 10^{-3}\\text{ C} = 1.32\\text{ mC}$. Hence, option B is correct.',
  },
  {
    id: 'mcq-22-2',
    questionNumber: 2,
    question: 'Two capacitors, P and Q, are both charged by the same $12\\text{ V}$ battery. The capacitance of P is $4200\\ \\mu\\text{F}$, and the capacitance of Q is $420\\ \\mu\\text{F}$. What are the ratios of energy stored ($W_P / W_Q$) and charge stored ($Q_P / Q_Q$)?',
    choices: [
      'Energy ratio = 1 : 10, Charge ratio = 1 : 10',
      'Energy ratio = 10 : 1, Charge ratio = 10 : 1',
      'Energy ratio = 100 : 1, Charge ratio = 10 : 1',
      'Energy ratio = 10 : 1, Charge ratio = 1 : 1',
    ],
    correctIndex: 1, // Option B: 10:1 and 10:1
    explanation: 'Since both capacitors are connected across the same voltage $V = 12\\text{ V}$: Charge ratio $Q_P / Q_Q = (C_P V) / (C_Q V) = C_P / C_Q = 4200 / 420 = 10 : 1$. Energy ratio $W_P / W_Q = (\\frac{1}{2} C_P V^2) / (\\frac{1}{2} C_Q V^2) = C_P / C_Q = 10 : 1$. Both ratios are 10 : 1.',
  },
  {
    id: 'mcq-22-3',
    questionNumber: 3,
    question: 'A capacitor shows a charge of $24\\ \\mu\\text{C}$ when charged to a potential difference of $12\\text{ V}$. Which row gives the correct values for its capacitance and the energy stored at $12\\text{ V}$?',
    choices: [
      'Capacitance = 0.5 μF, Energy stored = 144 μJ',
      'Capacitance = 2.0 μF, Energy stored = 144 μJ',
      'Capacitance = 2.0 μF, Energy stored = 288 μJ',
      'Capacitance = 4.0 μF, Energy stored = 288 μJ',
    ],
    correctIndex: 1, // Option B: C = 2.0 μF, W = 144 μJ
    explanation: 'Capacitance $C = Q / V = (24\\ \\mu\\text{C}) / (12\\text{ V}) = 2.0\\ \\mu\\text{F}$. Energy stored $W = \\frac{1}{2} Q V = \\frac{1}{2} (24\\ \\mu\\text{C})(12\\text{ V}) = 144\\ \\mu\\text{J}$.',
  },
];
