import { ModelPaper } from '../types';

/**
 * Basic (Grades 6–8) and Grade 9 Model Question Papers
 * Conforming strictly to ModelPaper in shared/types.ts
 */
export const BASIC_SECONDARY_MODEL_PAPERS: ModelPaper[] = [
  // ==========================================
  // GRADE 8 BLE SCIENCE & TECHNOLOGY
  // ==========================================
  {
    id: 'mp-g8-ble-sci-2081',
    subjectId: 'g8-sci',
    grade: '8',
    title: 'Grade 8 Basic Level Examination (BLE) Science & Technology Model Paper 2081',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'BLE Municipality Model Examination: Group A (15 VSAQs × 1 = 15 Marks), Group B (10 SAQs × 3 = 30 Marks), Group C (5 LAQs × 6 = 30 Marks).',
    officialSourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=11102&ext=pdf&k=',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer Questions — 15 × 1 = 15 Marks]',
        instructions: 'Answer all questions in one sentence.',
        totalMarks: 15,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'What is the SI unit of force?',
            answerHint: 'Newton (N).',
            fullSolution: 'The SI unit of force is the Newton (N).',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'Define velocity ratio of a simple machine.',
            answerHint: 'Distance moved by effort / distance moved by load.',
            fullSolution: 'VR is the ratio of distance moved by effort to distance moved by load.',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'Which cell organelle is known as the powerhouse of the cell?',
            answerHint: 'Mitochondrion.',
            fullSolution: 'Mitochondrion generates ATP energy and is called the powerhouse.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 10 × 3 = 30 Marks]',
        instructions: 'Answer in brief with scientific reasons.',
        totalMarks: 30,
        questions: [
          {
            qNumber: 4,
            marks: 3,
            question: 'Differentiate between mass and weight on three major points.',
            answerHint: 'Mass is quantity of matter; weight is gravitational pull.',
            fullSolution: 'Mass is constant, measured by beam balance in kg. Weight varies (W = mg), measured by spring balance in Newtons.',
          },
          {
            qNumber: 5,
            marks: 3,
            question: 'Calculate the mechanical advantage and efficiency of a lever if effort of 50 N lifts load of 150 N with VR = 4.',
            answerHint: 'MA = 3, Efficiency = 75%.',
            fullSolution: 'MA = 150 / 50 = 3. Efficiency = (3 / 4) × 100% = 75%.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 5 × 6 = 30 Marks]',
        instructions: 'Draw neat labeled diagrams and write detailed answers.',
        totalMarks: 30,
        questions: [
          {
            qNumber: 6,
            marks: 6,
            question: 'Explain the three classes of levers with examples. Which class always has MA < 1 and why?',
            answerHint: '1st (F in middle), 2nd (L in middle), 3rd (E in middle, MA < 1).',
            fullSolution: '1st class has F in middle; 2nd class has L in middle (MA > 1); 3rd class has E in middle. 3rd class always has MA < 1 because effort arm is shorter than load arm.',
          },
        ],
      },
    ],
  },

  // ==========================================
  // GRADE 7 SCIENCE & TECHNOLOGY (CDC TEXTBOOK P. 364)
  // ==========================================
  {
    id: 'mp-g7-sci-2081',
    subjectId: 'g7-sci',
    grade: '7',
    title: 'Grade 7 Science & Technology Annual Model Examination (Official CDC p. 364)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Official Model Question from Grade 7 Science textbook (p. 364) and specification grid (p. 368).',
    officialSourceUrl: 'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer Questions — 15 × 1 = 15 Marks]',
        instructions: 'Answer in one word or sentence.',
        totalMarks: 15,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'What instrument is used to measure the volume of an irregular solid?',
            answerHint: 'Measuring cylinder / Eureka can.',
            fullSolution: 'A graduated measuring cylinder is used to measure volume by water displacement.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'Write the chemical formula of common table salt.',
            answerHint: 'NaCl.',
            fullSolution: 'Sodium chloride (NaCl).',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 10 × 3 = 30 Marks]',
        instructions: 'Answer giving scientific reasons.',
        totalMarks: 30,
        questions: [
          {
            qNumber: 3,
            marks: 3,
            question: 'Why do electric wires sag in summer and become tight in winter?',
            answerHint: 'Thermal expansion and contraction.',
            fullSolution: 'Metals expand on heating in summer causing sagging, and contract on cooling in winter.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 5 × 6 = 30 Marks]',
        instructions: 'Solve with full numerical formulas.',
        totalMarks: 30,
        questions: [
          {
            qNumber: 4,
            marks: 6,
            question: 'State Newton\'s Second Law. A force of 200 N acts on an object of mass 40 kg for 8 seconds from rest. Find acceleration, final velocity, and distance covered.',
            answerHint: 'a = 5 m/s², v = 40 m/s, s = 160 m.',
            fullSolution: 'F = ma => a = 200 / 40 = 5 m/s². v = 0 + 5(8) = 40 m/s. s = 0 + 0.5(5)(64) = 160 metres.',
          },
        ],
      },
    ],
  },
];
