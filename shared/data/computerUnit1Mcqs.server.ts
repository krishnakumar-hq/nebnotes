import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT1_MCQS: ComputerMcq[] = [
  {
    id: 'u01-mcq-01',
    questionNumber: 1,
    question: 'The fundamental electronic switching component utilized in first-generation computers was:',
    choices: ['Transistor', 'Vacuum Tube (Thermionic Valve)', 'Integrated Circuit (IC)', 'Very Large Scale Integration (VLSI)'],
    correctIndex: 1,
    explanation:
      'First-generation computers (1940–1956), such as ENIAC and UNIVAC I, used vacuum tubes (thermionic valves) as their primary switching elements, which generated substantial heat and required frequent maintenance.',
  },
  {
    id: 'u01-mcq-02',
    questionNumber: 2,
    question: 'Who is recognized as the "Father of the Computer" for conceiving the general-purpose Analytical Engine?',
    choices: ['Blaise Pascal', 'Charles Babbage', 'John von Neumann', 'Alan Turing'],
    correctIndex: 1,
    explanation:
      'Charles Babbage designed the Analytical Engine in 1837, which incorporated an arithmetic mill, memory store, and punched card input/output, establishing the foundational architecture of digital computers.',
  },
  {
    id: 'u01-mcq-03',
    questionNumber: 3,
    question: 'Which of the following system buses is strictly unidirectional in signal transmission?',
    choices: ['Data Bus', 'Address Bus', 'Control Bus', 'Internal System Bus'],
    correctIndex: 1,
    explanation:
      'The Address Bus is unidirectional because memory and I/O addresses originate exclusively from the processor and travel outward to select target hardware locations.',
  },
  {
    id: 'u01-mcq-04',
    questionNumber: 4,
    question: 'How many bytes are equivalent to 1 Terabyte (TB) in binary computer memory notation?',
    choices: ['10^12 Bytes', '2^30 Bytes', '2^40 Bytes (1,099,511,627,776 Bytes)', '1024 x 1024 Bytes'],
    correctIndex: 2,
    explanation:
      'In binary memory hierarchy, 1 KB = 2^10 Bytes, 1 MB = 2^20 Bytes, 1 GB = 2^30 Bytes, and 1 TB = 2^40 Bytes (1,024 GB = 1,099,511,627,776 Bytes).',
  },
  {
    id: 'u01-mcq-05',
    questionNumber: 5,
    question: 'Which CPU register stores the memory address of the next sequential instruction waiting to be executed?',
    choices: ['Memory Buffer Register (MBR)', 'Instruction Register (IR)', 'Program Counter (PC)', 'Accumulator (AC)'],
    correctIndex: 2,
    explanation:
      'The Program Counter (PC) automatically holds and increments the memory address of the next machine instruction scheduled for fetching and execution.',
  },
  {
    id: 'u01-mcq-06',
    questionNumber: 6,
    question: 'Why does Dynamic RAM (DRAM) require periodic electronic refresh cycles?',
    choices: [
      'Because its flip-flops lose power every millisecond',
      'Because its storage capacitors gradually leak charge over time',
      'To prevent the magnetic core from reversing polarity',
      'To synchronize with the system clock bus speed',
    ],
    correctIndex: 1,
    explanation:
      'DRAM cells store data bits as microscopic charges on capacitors. Because capacitors naturally lose their charge through leakage currents, they must be refreshed hundreds of times per second.',
  },
  {
    id: 'u01-mcq-07',
    questionNumber: 7,
    question: 'Which peripheral is an example of an impact printer?',
    choices: ['Laser Printer', 'Inkjet Printer', 'Thermal Printer', 'Dot-Matrix Printer'],
    correctIndex: 3,
    explanation:
      'A Dot-Matrix Printer is an impact printer because it forms text and graphics through mechanical pins physically striking an inked ribbon against paper.',
  },
  {
    id: 'u01-mcq-08',
    questionNumber: 8,
    question: 'Which computer classification operates directly on continuous physical variables like voltage, pressure, and temperature?',
    choices: ['Digital Computer', 'Analog Computer', 'Hybrid Computer', 'Mainframe Computer'],
    correctIndex: 1,
    explanation:
      'Analog computers process continuous physical quantities directly without converting them to binary digits, simulating real-world physical dynamics directly.',
  },
  {
    id: 'u01-mcq-09',
    questionNumber: 9,
    question: 'The high-speed memory placed between the CPU and main DRAM memory to reduce latency is known as:',
    choices: ['Virtual Memory', 'Cache Memory', 'Flash Memory', 'Read-Only Memory (ROM)'],
    correctIndex: 1,
    explanation:
      'Cache memory is built from ultra-fast Static RAM (SRAM) and stores frequently referenced instructions and data directly on or adjacent to the CPU die.',
  },
  {
    id: 'u01-mcq-10',
    questionNumber: 10,
    question: 'Which motherboard component provides continuous battery backup to retain system time and BIOS settings when powered down?',
    choices: ['Northbridge chip', 'CMOS Battery (CR2032)', 'SMPS Power Supply', 'Expansion Bus'],
    correctIndex: 1,
    explanation:
      'The CMOS battery (typically a 3V lithium coin cell CR2032) provides trickle current to the Complementary Metal-Oxide Semiconductor chip to preserve the real-time clock and hardware setup parameters.',
  },
];
