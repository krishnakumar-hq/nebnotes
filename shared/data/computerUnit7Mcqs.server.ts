import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT7_MCQS: ComputerMcq[] = [
  {
    id: 'u07-mcq-01',
    questionNumber: 1,
    question: 'How many fundamental media components make up a complete multimedia title?',
    choices: ['3', '4', '5 (Text, Graphics, Audio, Video, Animation)', '7'],
    correctIndex: 2,
    explanation:
      'Multimedia comprises five fundamental building blocks: Text, Graphics, Audio, Video, and Animation.',
  },
  {
    id: 'u07-mcq-02',
    questionNumber: 2,
    question: 'Which graphic category is defined by mathematical vectors and can scale infinitely without pixelation?',
    choices: ['Bitmap graphics', 'Vector graphics', 'Raster images', 'JPEG images'],
    correctIndex: 1,
    explanation:
      'Vector graphics are defined by mathematical formulas (lines, curves, points), allowing infinite scaling without losing sharpness.',
  },
  {
    id: 'u07-mcq-03',
    questionNumber: 3,
    question: 'What biological optical phenomenon allows human eyes to perceive smooth motion from consecutive still drawings displayed at high speed?',
    choices: ['Refraction', 'Persistence of Vision', 'Visual Accommodation', 'Diffraction'],
    correctIndex: 1,
    explanation:
      'Persistence of Vision retains images on the retina for ~1/16th of a second, causing the brain to fuse rapid successive images into continuous motion.',
  },
  {
    id: 'u07-mcq-04',
    questionNumber: 4,
    question: 'Which of the following audio file formats does NOT store sound waveforms, but instead records musical performance instructions?',
    choices: ['WAV', 'MP3', 'MIDI', 'AAC'],
    correctIndex: 2,
    explanation:
      'MIDI (Musical Instrument Digital Interface) records musical note values, pitch, and timing instructions for synthesizers rather than digitized audio waveforms.',
  },
  {
    id: 'u07-mcq-05',
    questionNumber: 5,
    question: 'What is the standard sampling rate used for audio recorded on commercial Compact Discs (CDs)?',
    choices: ['22.05 kHz', '44.1 kHz', '96 kHz', '192 kHz'],
    correctIndex: 1,
    explanation:
      'Standard CD digital audio utilizes a sampling frequency of 44.1 kHz (44,100 samples per second per channel).',
  },
];
