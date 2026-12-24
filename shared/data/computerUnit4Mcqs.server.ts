import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT4_MCQS: ComputerMcq[] = [
  {
    id: 'u04-mcq-01',
    questionNumber: 1,
    question: 'What is the default file extension for documents saved in Microsoft Word 2010 and newer?',
    choices: ['.doc', '.docx', '.txt', '.rtf'],
    correctIndex: 1,
    explanation:
      'Microsoft Word 2007 onwards uses the OpenXML compressed archive format with the default file extension .docx.',
  },
  {
    id: 'u04-mcq-02',
    questionNumber: 2,
    question: 'How many total rows are available in an Excel 2010 worksheet?',
    choices: ['65,536', '256', '1,048,576', '16,384'],
    correctIndex: 2,
    explanation:
      'Modern Excel worksheets contain exactly 1,048,576 rows (numbered 1 to 1048576) and 16,384 columns (A to XFD).',
  },
  {
    id: 'u04-mcq-03',
    questionNumber: 3,
    question: 'What does a red wavy underline beneath a word indicate in MS Word?',
    choices: ['Grammar error', 'Potential spelling error', 'Hyperlink', 'Tracked revision'],
    correctIndex: 1,
    explanation:
      'In Word proofing, a red wavy underline indicates a potential spelling error, whereas a blue wavy underline indicates a grammatical inconsistency.',
  },
  {
    id: 'u04-mcq-04',
    questionNumber: 4,
    question: 'Which Excel cell reference format represents an absolute reference where both row and column are locked?',
    choices: ['A1', '$A1', 'A$1', '$A$1'],
    correctIndex: 3,
    explanation:
      'Preceding both the column letter and row number with a dollar sign ($A$1) creates an absolute reference that does not change when copied.',
  },
  {
    id: 'u04-mcq-05',
    questionNumber: 5,
    question: 'Which presentation view displays all slides as a grid of thumbnails, optimized for reordering and timing slides?',
    choices: ['Normal View', 'Slide Sorter View', 'Notes Page View', 'Reading View'],
    correctIndex: 1,
    explanation:
      'Slide Sorter View presents a thumbnail grid of all slides, allowing easy drag-and-drop reorganization and transition management.',
  },
  {
    id: 'u04-mcq-06',
    questionNumber: 6,
    question: 'In Microsoft PowerPoint, what is the master template slide that controls styles, fonts, and background layouts across all slides called?',
    choices: ['First Slide', 'Slide Master', 'Title Slide', 'Design Slide'],
    correctIndex: 1,
    explanation:
      'The Slide Master acts as the universal hierarchy template governing formatting, color palettes, and logos across every slide.',
  },
  {
    id: 'u04-mcq-07',
    questionNumber: 7,
    question: 'Which feature in Microsoft Word merges a master letter template with a database to produce customized letters in bulk?',
    choices: ['Macro', 'Mail Merge', 'AutoCorrect', 'Thesaurus'],
    correctIndex: 1,
    explanation:
      'Mail Merge combines a main document with a structured recipient data source to generate personalized letters, envelopes, and certificates.',
  },
  {
    id: 'u04-mcq-08',
    questionNumber: 8,
    question: 'Which keyboard shortcut starts a full-screen slideshow presentation from the first slide in PowerPoint?',
    choices: ['F1', 'F5', 'Shift + F5', 'Ctrl + S'],
    correctIndex: 1,
    explanation:
      'Pressing F5 launches the slide show from the very first slide; Shift + F5 starts the show from the currently active slide.',
  },
  {
    id: 'u04-mcq-09',
    questionNumber: 9,
    question: 'In a relational database table, what is a horizontal row containing all data for a single entity termed?',
    choices: ['Field', 'Attribute', 'Record (Tuple)', 'Key'],
    correctIndex: 2,
    explanation:
      'A row in a relational database represents a Record (or Tuple), containing all attribute data describing a single entity.',
  },
  {
    id: 'u04-mcq-10',
    questionNumber: 10,
    question: 'Which domain-specific tool tracks inventory levels, automatically generating purchase orders when stock hits safety thresholds?',
    choices: [
      'School Management System',
      'Inventory Control System',
      'Weather Forecasting System',
      'Payroll System',
    ],
    correctIndex: 1,
    explanation:
      'An Inventory Control System tracks product stocks, monitoring Reorder Points (ROP) to automate replenishments.',
  },
];
