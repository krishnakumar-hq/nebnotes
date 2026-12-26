import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT2_MCQS: ComputerMcq[] = [
  {
    id: 'u02-mcq-01',
    questionNumber: 1,
    question: 'What is the radix (base) of the hexadecimal number system?',
    choices: ['2', '8', '10', '16'],
    correctIndex: 3,
    explanation:
      'The hexadecimal number system has a base of 16, utilizing 16 unique symbols: the decimal digits 0 through 9 and letters A through F (representing values 10 to 15).',
  },
  {
    id: 'u02-mcq-02',
    questionNumber: 2,
    question: 'How many binary bits are required to represent a single octal digit?',
    choices: ['2 bits', '3 bits', '4 bits', '8 bits'],
    correctIndex: 1,
    explanation:
      'Since 2³ = 8, each octal digit (0 to 7) maps exactly to a unique 3-bit binary group (000₂ to 111₂).',
  },
  {
    id: 'u02-mcq-03',
    questionNumber: 3,
    question: 'Which of the following Boolean expressions represents De Morgan\'s First Law?',
    choices: [
      '(A · B)\' = A\' · B\'',
      '(A + B)\' = A\' · B\'',
      '(A + B)\' = A\' + B\'',
      'A + A\' = 1',
    ],
    correctIndex: 1,
    explanation:
      'De Morgan\'s First Law states that the complement of a logical sum equals the logical product of the complements: (A + B)\' = A\' · B\'.',
  },
  {
    id: 'u02-mcq-04',
    questionNumber: 4,
    question: 'Which of the following logic gates produces an output of 1 ONLY when all its inputs are 0?',
    choices: ['AND gate', 'NAND gate', 'NOR gate', 'XOR gate'],
    correctIndex: 2,
    explanation:
      'A NOR gate (NOT-OR) outputs 1 only when all inputs are 0; if any input is 1, the OR operation produces 1, which the inverter turns into 0.',
  },
  {
    id: 'u02-mcq-05',
    questionNumber: 5,
    question: 'What is the 2\'s complement of the binary number 101100₂?',
    choices: ['010011₂', '010100₂', '010101₂', '101101₂'],
    correctIndex: 1,
    explanation:
      '1\'s complement of 101100₂ is 010011₂. Adding 1: 010011₂ + 1 = 010100₂.',
  },
  {
    id: 'u02-mcq-06',
    questionNumber: 6,
    question: 'Which logic gates are referred to as "universal gates"?',
    choices: ['AND and OR', 'NOT and XOR', 'NAND and NOR', 'XOR and XNOR'],
    correctIndex: 2,
    explanation:
      'NAND and NOR gates are universal gates because any combinational logic function (AND, OR, NOT) can be synthesized using exclusively NAND or exclusively NOR gates.',
  },
  {
    id: 'u02-mcq-07',
    questionNumber: 7,
    question: 'The output of an XOR (Exclusive-OR) gate is 1 when:',
    choices: [
      'Both inputs are 1',
      'Both inputs are 0',
      'The inputs are different (one is 1 and the other is 0)',
      'Neither input is 1',
    ],
    correctIndex: 2,
    explanation:
      'An XOR gate acts as an odd parity detector and inequality detector: its output is 1 when the inputs differ ($0 \\oplus 1 = 1$ and $1 \\oplus 0 = 1$), and 0 when they match ($0 \\oplus 0 = 0$ and $1 \\oplus 1 = 0$).',
  },
  {
    id: 'u02-mcq-08',
    questionNumber: 8,
    question: 'In 1\'s complement binary subtraction, what step must be taken if an end-around carry occurs?',
    choices: [
      'Discard the carry and attach a negative sign',
      'Add 1 to the least significant bit (LSB) of the sum',
      'Invert all the bits of the result',
      'Multiply the result by 2',
    ],
    correctIndex: 1,
    explanation:
      'In 1\'s complement subtraction, an end-around carry signifies a positive difference; adding that carry bit to the LSB (end-around carry addition) yields the correct final answer.',
  },
  {
    id: 'u02-mcq-09',
    questionNumber: 9,
    question: 'What is the decimal equivalent of the binary number (10101)₂?',
    choices: ['17', '19', '21', '23'],
    correctIndex: 2,
    explanation:
      'Position expansion: 1 x 2⁴ + 0 x 2³ + 1 x 2² + 0 x 2¹ + 1 x 2⁰ = 16 + 0 + 4 + 0 + 1 = 21.',
  },
  {
    id: 'u02-mcq-10',
    questionNumber: 10,
    question: 'According to the Boolean Absorption Law, what does A + A · B simplify to?',
    choices: ['A · B', 'A + B', 'A', 'B'],
    correctIndex: 2,
    explanation:
      'By factoring: A + A · B = A · (1 + B). Since 1 + B = 1, A · 1 = A. Thus, A + A · B = A.',
  },
];
