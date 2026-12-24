import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT5_MCQS: ComputerMcq[] = [
  {
    id: 'u05-mcq-01',
    questionNumber: 1,
    question: 'How many standard reserved keywords are defined in the ANSI C (C89) specification?',
    choices: ['24', '32', '48', '64'],
    correctIndex: 1,
    explanation:
      'Standard ANSI C89 specifies exactly 32 reserved keywords that cannot be used as user identifiers.',
  },
  {
    id: 'u05-mcq-02',
    questionNumber: 2,
    question: 'Which language translator scans and translates an entire high-level program into binary object code in one complete pass before execution?',
    choices: ['Interpreter', 'Compiler', 'Assembler', 'Linker'],
    correctIndex: 1,
    explanation:
      'A Compiler translates the entire source code file into a standalone binary object file before runtime.',
  },
  {
    id: 'u05-mcq-03',
    questionNumber: 3,
    question: 'Which geometric shape is the standard ANSI flowchart symbol for decision-making and conditional branching?',
    choices: ['Rectangle', 'Parallelogram', 'Diamond', 'Oval'],
    correctIndex: 2,
    explanation:
      'A Diamond symbol represents a logical decision test in flowcharts, with outgoing branches labeled True/Yes and False/No.',
  },
  {
    id: 'u05-mcq-04',
    questionNumber: 4,
    question: 'What is the format specifier used in scanf() to read a double precision floating-point number?',
    choices: ['%f', '%lf', '%d', '%c'],
    correctIndex: 1,
    explanation:
      'In C standard I/O, `%lf` (long float) is required to read a double-precision floating-point number into a double variable.',
  },
  {
    id: 'u05-mcq-05',
    questionNumber: 5,
    question: 'Which of the following is an exit-controlled loop in C where the body is guaranteed to execute at least once?',
    choices: ['for loop', 'while loop', 'do-while loop', 'if-else ladder'],
    correctIndex: 2,
    explanation:
      'The `do-while` loop evaluates its condition at the bottom after executing the loop body, guaranteeing at least one execution.',
  },
  {
    id: 'u05-mcq-06',
    questionNumber: 6,
    question: 'What character automatically terminates every valid character string in C?',
    choices: ['Newline (\\n)', 'Space ( )', 'Null character (\\0)', 'Semicolon (;)'],
    correctIndex: 2,
    explanation:
      'Strings in C are character arrays terminated by the null character `\\0` (ASCII value 0) to mark the end of the string.',
  },
  {
    id: 'u05-mcq-07',
    questionNumber: 7,
    question: 'What type of programming error occurs when a mathematically valid program produces incorrect output due to flawed developer reasoning?',
    choices: ['Syntax Error', 'Runtime Error', 'Logical Error', 'Compilation Error'],
    correctIndex: 2,
    explanation:
      'A logical error occurs when code compiles and runs cleanly but produces incorrect results due to flawed logic or incorrect formulas.',
  },
  {
    id: 'u05-mcq-08',
    questionNumber: 8,
    question: 'Which operator returns the remainder after integer division in C?',
    choices: ['/', '% (Modulus)', '^', '&'],
    correctIndex: 1,
    explanation:
      'The modulus operator `%` returns the remainder after integer division (e.g., `7 % 3 = 1`).',
  },
  {
    id: 'u05-mcq-09',
    questionNumber: 9,
    question: 'How many bits are used by standard ASCII to represent each character code?',
    choices: ['4 bits', '7 bits', '8 bits', '16 bits'],
    correctIndex: 1,
    explanation:
      'Standard ASCII uses 7 bits to encode 128 unique character symbols (values 0 to 127).',
  },
  {
    id: 'u05-mcq-10',
    questionNumber: 10,
    question: 'What is the index of the first element in any C array of size N?',
    choices: ['-1', '0', '1', 'N'],
    correctIndex: 1,
    explanation:
      'C arrays use zero-based indexing; the first element is at index `0` and the last element is at index `N - 1`.',
  },
];
