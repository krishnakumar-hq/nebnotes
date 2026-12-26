import type { PhysicsMcq } from './physicsChapter13Learning';

export const PHYSICS_CHAPTER13_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-13-1',
    questionNumber: 1,
    question: 'To which of the following is the rms speed of gas molecules proportional?',
    choices: ['T', 'T^2', 'sqrt(T)', '1/M'],
    correctIndex: 2, // c
    explanation:
      'From kinetic theory, C_rms = sqrt(3RT/M), so C_rms is directly proportional to the square root of absolute temperature, sqrt(T).',
  },
  {
    id: 'mcq-13-2',
    questionNumber: 2,
    question: 'To which of the following, the pressure exerted by a gas on the wall of the container, is proportional?',
    choices: ['C_rms', '(C_rms)^-1', '(C_rms)^(1/2)', '(C_rms)^2'],
    correctIndex: 3, // d
    explanation:
      'The pressure formula is P = (1/3) * rho * (C_rms)^2, showing that pressure is proportional to the square of rms speed, (C_rms)^2.',
  },
  {
    id: 'mcq-13-3',
    questionNumber: 3,
    question: 'What is the ratio of root mean square velocity of oxygen to hydrogen at NTP?',
    choices: ['1:16', '4:1', '1:4', '16:1'],
    correctIndex: 2, // c
    explanation:
      'At the same temperature, C_rms is inversely proportional to sqrt(M). Therefore, C_O2 / C_H2 = sqrt(M_H2 / M_O2) = sqrt(2 / 32) = sqrt(1/16) = 1/4 (Ratio is 1:4).',
  },
  {
    id: 'mcq-13-4',
    questionNumber: 4,
    question: 'Which of the following is the kinetic energy per unit volume of a gas?',
    choices: ['P', '(3/2) P', '(2/3) P', '(4/3) P'],
    correctIndex: 1, // b in book is 3/2 P (choice b: 3/2 P)
    explanation:
      'Since P = (2/3) E_v, the kinetic energy per unit volume is E_v = (3/2) P.',
  },
  {
    id: 'mcq-13-5',
    questionNumber: 5,
    question: 'The kinetic energy of a molecule of an ideal gas at 0°C is E. If the temperature is raised to 273°C, what will be the kinetic energy?',
    choices: ['E', 'E/2', '2E', '4E'],
    correctIndex: 2, // c
    explanation:
      'Average kinetic energy is directly proportional to absolute temperature: T1 = 0°C = 273 K, T2 = 273°C = 546 K = 2 * T1. Thus, E2 = 2 * E1 = 2E.',
  },
  {
    id: 'mcq-13-6',
    questionNumber: 6,
    question: 'What is the ratio of the kinetic energy of oxygen to hydrogen molecule at NTP?',
    choices: ['1:16', '4:1', '1:4', '1:1'],
    correctIndex: 3, // d
    explanation:
      'The average kinetic energy of a single gas molecule depends exclusively on temperature (E = 3/2 k_B T). At NTP, both gases are at 273 K, so their average kinetic energy is identical (1:1).',
  },
  {
    id: 'mcq-13-7',
    questionNumber: 7,
    question: 'Which of the following quantities remains the same for all gases at a given temperature?',
    choices: ['rms speed', 'density', 'potential energy', 'kinetic energy'],
    correctIndex: 3, // d
    explanation:
      'Average translational kinetic energy per molecule (3/2 k_B T) is universal and depends solely on absolute temperature, being identical for all ideal gases.',
  },
  {
    id: 'mcq-13-8',
    questionNumber: 8,
    question: 'At what temperature, will the root mean square velocity of a gas molecule be double to that of 0°C?',
    choices: ['546°C', '1096°C', '819°C', '546 K'],
    correctIndex: 2, // c
    explanation:
      'C_rms varies as sqrt(T). To double the speed, T2 = 4 * T1 = 4 * 273 K = 1092 K. In Celsius: 1092 - 273 = 819°C.',
  },
  {
    id: 'mcq-13-9',
    questionNumber: 9,
    question: 'Boltzmann constant (k_B) is 1.36 x 10^-23 J/K. What is the KE of a molecule of hydrogen gas at 527°C?',
    choices: ['1.088 x 10^-20 J', '1.632 x 10^-20 J', '1.075 x 10^-20 J', '0.725 x 10^-20 J'],
    correctIndex: 1, // b
    explanation:
      'T = 527 + 273 = 800 K. KE = (3/2) * k_B * T = 1.5 * (1.36 x 10^-23) * 800 = 1.632 x 10^-20 J.',
  },
  {
    id: 'mcq-13-10',
    questionNumber: 10,
    question: 'What is the temperature at which the nitrogen molecule will have the same rms speed as the oxygen molecule has at 127°C?',
    choices: ['77°C', '127°C', '273°C', '350°C'],
    correctIndex: 0, // a
    explanation:
      'C_rms = sqrt(3RT/M). For equal rms speed: T_N2 / M_N2 = T_O2 / M_O2. T_O2 = 127 + 273 = 400 K. T_N2 = (28 / 32) * 400 = 350 K. In Celsius: 350 - 273 = 77°C.',
  },
  {
    id: 'mcq-13-11',
    questionNumber: 11,
    question: 'At 273 K temperature and 1.01 x 10^5 N/m^2 pressure, 2.70 x 10^25 molecules are present per cubic meter. What will be the number of molecules per cubic meter at 223 K temperature and 1.33 x 10^-4 N/m^2 pressure?',
    choices: ['4.30 x 10^12', '4.35 x 10^16', '4.35 x 10^20', '4.35 x 10^22'],
    correctIndex: 1, // b
    explanation:
      'n = N/V = P / (k_B T). Thus n2 / n1 = (P2 / P1) * (T1 / T2) = (1.33 x 10^-4 / 1.01 x 10^5) * (273 / 223) = 1.61 x 10^-9. n2 = 2.70 x 10^25 * 1.61 x 10^-9 ≈ 4.35 x 10^16 molecules/m³.',
  },
  {
    id: 'mcq-13-12',
    questionNumber: 12,
    question: 'A cylinder contains 150 cc of ideal gas at 27°C and 650 mm pressure. What is the volume of the gas at 0°C if the pressure is constant?',
    choices: ['130 cc', '136.5 cc', '140 cc', '150 cc'],
    correctIndex: 1, // b
    explanation:
      'At constant pressure, Charles law applies: V1 / T1 = V2 / T2. V2 = V1 * (T2 / T1) = 150 * (273 / 300) = 150 * 0.91 = 136.5 cc.',
  },
  {
    id: 'mcq-13-13',
    questionNumber: 13,
    question: 'Which of the following is a universal constant?',
    choices: ['Cp / Cv', 'Cp + Cv', 'Cp - Cv', 'Cv / Cp'],
    correctIndex: 2, // c
    explanation:
      'According to Mayer relation, for 1 mole of any ideal gas, Cp - Cv = R, where R is the universal gas constant.',
  },
  {
    id: 'mcq-13-14',
    questionNumber: 14,
    question: 'A gas at pressure 1 x 10^5 N/m^2 and temperature 27°C has density rho = 0.09 kg/m^3. What will be the density of the gas if the pressure and the temperature change to 4.0 x 10^5 N/m^2 and 127°C respectively?',
    choices: ['0.94', '0.27', '0.36', '0.15'],
    correctIndex: 1, // b
    explanation:
      'From ideal gas law, rho = P M / (RT). Thus rho2 / rho1 = (P2 / P1) * (T1 / T2) = (4.0 x 10^5 / 1.0 x 10^5) * (300 / 400) = 4 * 0.75 = 3. rho2 = 0.09 * 3 = 0.27 kg/m³.',
  },
  {
    id: 'mcq-13-15',
    questionNumber: 15,
    question: 'A box contains N molecules of a gas. The number of molecules is increased to 2N at constant volume and temperature. What will be the pressure of the gas?',
    choices: ['become half', 'become 4 times', 'remain unchanged', 'become twice'],
    correctIndex: 3, // d
    explanation:
      'From microscopic equation P = N k_B T / V, pressure is directly proportional to the number of molecules N. Doubling N doubles the pressure.',
  },
];
