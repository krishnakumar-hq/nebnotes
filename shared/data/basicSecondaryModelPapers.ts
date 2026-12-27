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
    coverageStatus: 'partial',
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
    coverageStatus: 'partial',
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

  // ==========================================
  // GRADE 9 COMPULSORY MATHEMATICS (CDC SPECIFICATION GRID 2081)
  // ==========================================
  {
    id: 'mp-g9-cmath-2081',
    coverageStatus: 'partial',
    subjectId: 'g9-cmath',
    grade: '9',
    title: 'Grade 9 Compulsory Mathematics Annual Model Examination Paper 2081',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'CDC Class 9 Mathematics Specification Table: Group A (10 VSAQs × 1 = 10 Marks), Group B (10 SAQs × 3 = 30 Marks), Group C (7 LAQs × 5 = 35 Marks).',
    officialSourceUrl: 'https://www.hupen.com.np/files/Class-9-Book-Compulsory-Math_1754408454.pdf',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer Questions — 10 × 1 = 10 Marks]',
        instructions: 'Answer all questions concisely.',
        totalMarks: 10,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'If n(A) = 18, n(B) = 14, and n(A ∩ B) = 6, find n(A ∪ B).',
            answerHint: 'n(A ∪ B) = 18 + 14 - 6 = 26.',
            fullSolution: 'n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 18 + 14 - 6 = 26.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'Write the formula for calculating statutory 13% Value Added Tax (VAT) on selling price.',
            answerHint: 'VAT = 0.13 × SP.',
            fullSolution: 'VAT Amount = (13 / 100) × Selling Price = 0.13 × SP.',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'What is Heron\'s formula for finding the area of a triangle with sides a, b, and c?',
            answerHint: 'A = √[s(s-a)(s-b)(s-c)], where s = (a+b+c)/2.',
            fullSolution: 'Area = \\sqrt{s(s-a)(s-b)(s-c)}, where semi-perimeter s = (a + b + c) / 2.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 10 × 3 = 30 Marks]',
        instructions: 'Show full intermediate mathematical steps.',
        totalMarks: 30,
        questions: [
          {
            qNumber: 4,
            marks: 3,
            question:
              'In a survey of 100 tourists visiting Pokhara, 65 visited Sarangkot, 55 visited Peace Pagoda, and 10 visited neither. Find the number of tourists who visited both destinations using a Venn diagram.',
            answerHint: 'n(S ∩ P) = 30.',
            fullSolution:
              'n(U) = 100, n(S ∪ P)\' = 10 => n(S ∪ P) = 90. n(S ∩ P) = n(S) + n(P) - n(S ∪ P) = 65 + 55 - 90 = 30 tourists.',
          },
          {
            qNumber: 5,
            marks: 3,
            question:
              'A shopkeeper sells a jacket for Rs. 4,520 after allowing a 20% discount and charging 13% VAT. Find the marked price of the jacket.',
            answerHint: 'MP = Rs. 5,000.',
            fullSolution:
              'Let Marked Price be x. SP after 20% discount = 0.80x. Price with 13% VAT = 1.13 × 0.80x = 0.904x. Given 0.904x = 4,520 => x = 4,520 / 0.904 = Rs. 5,000.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 7 × 5 = 35 Marks]',
        instructions: 'Solve with comprehensive geometric proofs or multi-stage arithmetic.',
        totalMarks: 35,
        questions: [
          {
            qNumber: 6,
            marks: 5,
            question:
              'A motorcycle was purchased for Rs. 350,000. Its value depreciates at 10% per annum for the first two years and 12% in the third year. Calculate the depreciated value at the end of three years and the total depreciation amount.',
            answerHint: 'Value after 3 years = Rs. 249,480; Total Depreciation = Rs. 100,520.',
            fullSolution:
              'Value after 2 years: V2 = 350,000 × (1 - 0.10)² = 350,000 × 0.81 = Rs. 283,500.\nValue after 3rd year: V3 = 283,500 × (1 - 0.12) = 283,500 × 0.88 = Rs. 249,480.\nTotal depreciation = 350,000 - 249,480 = Rs. 100,520.',
          },
        ],
      },
    ],
  },

  // ==========================================
  // GRADE 9 COMPUTER SCIENCE (2081 REVISED SPECIFICATION)
  // ==========================================
  {
    id: 'mp-g9-cs-2081',
    coverageStatus: 'partial',
    subjectId: 'g9-cs',
    grade: '9',
    title: 'Grade 9 Computer Science Annual Theory Model Paper 2081',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 50,
    passMarks: 18,
    timeAllowedHours: 2,
    specificationGridNotes:
      'CDC Class 9 Computer Science Grid: Group A (10 Objective/VSAQ × 1 = 10 Marks), Group B (5 SAQ × 4 = 20 Marks), Group C (4 LAQ/Coding × 5 = 20 Marks).',
    officialSourceUrl: 'https://hupen.com.np/files/Class-9-Book-Computer-Science-2081_1758105741.pdf',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer Questions — 10 × 1 = 10 Marks]',
        instructions: 'State direct answers.',
        totalMarks: 10,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'What is the base of the hexadecimal number system?',
            answerHint: '16.',
            fullSolution: 'The base (radix) of hexadecimal is 16.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'Which QBASIC function is used to extract a substring from the left side of a string?',
            answerHint: 'LEFT$().',
            fullSolution: 'The LEFT$(string$, n) function returns the first n characters from the left.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 5 × 4 = 20 Marks]',
        instructions: 'Answer with technical explanations.',
        totalMarks: 20,
        questions: [
          {
            qNumber: 3,
            marks: 4,
            question:
              'Perform the following number conversions:\n(a) (110111)₂ into Decimal\n(b) (89)₁₀ into Binary.',
            answerHint: '(a) 55; (b) (1011001)₂.',
            fullSolution:
              '(a) 1×32 + 1×16 + 0×8 + 1×4 + 1×2 + 1×1 = 32 + 16 + 4 + 2 + 1 = 55.\n(b) 89/2=44(r1), 44/2=22(r0), 22/2=11(r0), 11/2=5(r1), 5/2=2(r1), 2/2=1(r0), 1/2=0(r1) => (1011001)₂.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer & Programming Questions — 4 × 5 = 20 Marks]',
        instructions: 'Write full QBASIC and HTML codes.',
        totalMarks: 20,
        questions: [
          {
            qNumber: 4,
            marks: 5,
            question:
              'Write a modular QBASIC program using a SUB procedure to input a number and check whether it is prime or composite.',
            answerHint: 'Count divisors from 1 to N; if count = 2, prime.',
            fullSolution:
              'DECLARE SUB CheckPrime (n)\nCLS\nINPUT "Enter a positive integer: ", num\nCALL CheckPrime(num)\nEND\n\nSUB CheckPrime (n)\n  c = 0\n  FOR i = 1 TO n\n    IF n MOD i = 0 THEN c = c + 1\n  NEXT i\n  IF c = 2 THEN\n    PRINT n; "is a Prime Number."\n  ELSE\n    PRINT n; "is a Composite Number."\n  END IF\nEND SUB',
          },
        ],
      },
    ],
  },
];
