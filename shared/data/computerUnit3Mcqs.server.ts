import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT3_MCQS: ComputerMcq[] = [
  {
    id: 'u03-mcq-01',
    questionNumber: 1,
    question: 'Which of the following is an example of system software?',
    choices: ['Web Browser', 'Spreadsheet Package', 'Operating System', 'Word Processor'],
    correctIndex: 2,
    explanation:
      'An Operating System is system software because it manages hardware resources and provides the platform upon which applications execute.',
  },
  {
    id: 'u03-mcq-02',
    questionNumber: 2,
    question: 'Software that is permanently recorded into ROM chips by manufacturers is termed:',
    choices: ['Freeware', 'Firmware', 'Shareware', 'Malware'],
    correctIndex: 1,
    explanation:
      'Firmware is low-level software permanently embedded into non-volatile memory (ROM/EEPROM) to provide direct hardware control.',
  },
  {
    id: 'u03-mcq-03',
    questionNumber: 3,
    question: 'The core component of the UNIX/Linux operating system that interacts directly with hardware is the:',
    choices: ['Shell', 'Kernel', 'Terminal', 'Desktop Environment'],
    correctIndex: 1,
    explanation:
      'The Kernel is the central, lowest layer of the OS that directly manages physical hardware (CPU, memory, storage, devices).',
  },
  {
    id: 'u03-mcq-04',
    questionNumber: 4,
    question: 'An operating system that guarantees responses within strict, deterministic timing constraints is called a:',
    choices: [
      'Batch Operating System',
      'Time-Sharing Operating System',
      'Real-Time Operating System (RTOS)',
      'Distributed Operating System',
    ],
    correctIndex: 2,
    explanation:
      'A Real-Time Operating System (RTOS) executes tasks within strictly defined timing deadlines, essential for safety-critical and embedded control systems.',
  },
  {
    id: 'u03-mcq-05',
    questionNumber: 5,
    question: 'What is the primary role of a device driver in a computer system?',
    choices: [
      'To scan and eliminate computer viruses',
      'To translate OS commands into device-specific hardware signals',
      'To compress large disk files',
      'To provide web browsing access',
    ],
    correctIndex: 1,
    explanation:
      'Device drivers bridge the operating system and hardware peripherals by translating standard OS I/O instructions into specific electronic device signals.',
  },
  {
    id: 'u03-mcq-06',
    questionNumber: 6,
    question: 'Which Windows 10 administrative tool is used to monitor real-time CPU, RAM, and Disk utilization and terminate unresponsive apps?',
    choices: ['Device Manager', 'Task Manager', 'Disk Management', 'Event Viewer'],
    correctIndex: 1,
    explanation:
      'Task Manager (Ctrl+Shift+Esc) displays real-time resource usage graphs and allows terminating frozen processes.',
  },
  {
    id: 'u03-mcq-07',
    questionNumber: 7,
    question: 'The Linux kernel was originally created in 1991 by:',
    choices: ['Dennis Ritchie', 'Richard Stallman', 'Linus Torvalds', 'Ken Thompson'],
    correctIndex: 2,
    explanation:
      'Linus Torvalds released the original Linux kernel in 1991, combining it with GNU tools to create the GNU/Linux OS.',
  },
  {
    id: 'u03-mcq-08',
    questionNumber: 8,
    question: 'Commercial software distributed freely on a limited trial basis is classified as:',
    choices: ['Freeware', 'Open Source Software', 'Shareware', 'Firmware'],
    correctIndex: 2,
    explanation:
      'Shareware is software distributed freely for evaluation on a trial basis; users must purchase a license for continued use.',
  },
  {
    id: 'u03-mcq-09',
    questionNumber: 9,
    question: 'In the WIMP user interface model, what does the letter "M" represent?',
    choices: ['Memory', 'Menu', 'Mouse', 'Monitor'],
    correctIndex: 1,
    explanation:
      'WIMP stands for Windows, Icons, Menus, and Pointer.',
  },
  {
    id: 'u03-mcq-10',
    questionNumber: 10,
    question: 'Which mobile operating system is open-source and built on top of a modified Linux kernel?',
    choices: ['Apple iOS', 'Android', 'Windows Mobile', 'BlackBerry OS'],
    correctIndex: 1,
    explanation:
      'Android is an open-source mobile OS developed by Google and built upon a customized Linux kernel.',
  },
];
