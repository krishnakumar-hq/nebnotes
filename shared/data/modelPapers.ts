import { ModelPaper } from '../types';
import { GRADE12_SCIENCE_MODEL_PAPERS } from './grade12ScienceModelPapers';
import { GRADE12_MANAGEMENT_MODEL_PAPERS } from './grade12ManagementModelPapers';
import { SEE_GRADE10_MODEL_PAPERS } from './seeGrade10ModelPapers';
import { GRADE11_SCIENCE_MODEL_PAPERS } from './grade11ScienceModelPapers';
import { GRADE11_MANAGEMENT_MODEL_PAPERS } from './grade11ManagementModelPapers';
import { BASIC_SECONDARY_MODEL_PAPERS } from './basicSecondaryModelPapers';
import { EDITOR_STUDIO_SCHOOL_MODEL_PAPERS } from './editorGeneratedStudioSchoolModelPapers';
import { CURRENT_MODEL_PAPER_LINKS } from './currentModelPaperLinks';

export { GRADE12_SCIENCE_MODEL_PAPERS } from './grade12ScienceModelPapers';
export { GRADE12_MANAGEMENT_MODEL_PAPERS } from './grade12ManagementModelPapers';
export { SEE_GRADE10_MODEL_PAPERS } from './seeGrade10ModelPapers';
export { GRADE11_SCIENCE_MODEL_PAPERS } from './grade11ScienceModelPapers';
export { GRADE11_MANAGEMENT_MODEL_PAPERS } from './grade11ManagementModelPapers';
export { BASIC_SECONDARY_MODEL_PAPERS } from './basicSecondaryModelPapers';

export const MODEL_PAPERS: ModelPaper[] = [
  ...GRADE12_SCIENCE_MODEL_PAPERS,
  ...GRADE12_MANAGEMENT_MODEL_PAPERS,
  ...SEE_GRADE10_MODEL_PAPERS,
  ...GRADE11_SCIENCE_MODEL_PAPERS,
  ...GRADE11_MANAGEMENT_MODEL_PAPERS,
  ...BASIC_SECONDARY_MODEL_PAPERS,
  ...EDITOR_STUDIO_SCHOOL_MODEL_PAPERS,
  ...CURRENT_MODEL_PAPER_LINKS,
  {
    id: 'mp-g12-phy-2080',
    coverageStatus: 'partial',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    title: 'NEB Official Sample Question Paper 2080 (Class 12 Physics)',
    examinationType: 'neb_official_sample',
    academicYear: '2080',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes: 'PARTIAL TRANSCRIPTION — this legacy record contains only a subset of the original questions. It is not a complete 75-mark paper and should not be attempted as a full timed examination. Existing transcribed question and answer content is retained.',
    officialSourceUrl: 'https://neb.gov.np/',
    sections: [
      {
        sectionName: 'Group A — Multiple Choice Questions (11 x 1 = 11 Marks)',
        instructions: 'Choose and copy the correct answer from the given options.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'When a body rolls down an inclined plane without slipping, which factor determines its linear acceleration?',
            answerHint: 'Compare formula a = g sin θ / (1 + k²/R²)',
            fullSolution: 'Option: (k²/R²) ratio determines acceleration; bodies with lower k²/R² accelerate fastest.'
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'The unit of coefficient of viscosity in SI system is:',
            answerHint: 'Force per unit area per unit velocity gradient',
            fullSolution: 'Pa·s (Pascal-second) or N·s/m² or kg/(m·s).'
          }
        ]
      },
      {
        sectionName: 'Group B — Short Answer Questions (8 x 5 = 40 Marks)',
        instructions: 'Partial transcription: only the question shown here is available in this record; the full eight-question Group B is not transcribed.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 3,
            marks: 5,
            question: 'State the principle of conservation of angular momentum. A horizontal disc of mass 10 kg and radius 0.5 m is rotating at 120 rpm. A block of mass 2 kg is gently placed on the disc at a distance of 0.3 m from the axis. Calculate the new angular velocity of the disc in rpm.',
            fullSolution: `**Conservation of Angular Momentum:**
Total initial angular momentum = Total final angular momentum ($I_1 \\omega_1 = I_2 \\omega_2$).
- Initial moment of inertia: $I_1 = \\frac{1}{2} M R^2 = 0.5 \\times 10 \\times (0.5)^2 = 1.25\\text{ kg}\\cdot\\text{m}^2$.
- Extra moment of inertia of block: $I_{block} = m r^2 = 2 \\times (0.3)^2 = 0.18\\text{ kg}\\cdot\\text{m}^2$.
- Total final moment of inertia: $I_2 = 1.25 + 0.18 = 1.43\\text{ kg}\\cdot\\text{m}^2$.
- Since $I_1 \\omega_1 = I_2 \\omega_2$:
  $$N_2 = N_1 \\times \\frac{I_1}{I_2} = 120 \\times \\frac{1.25}{1.43} \\approx 104.9\\text{ rpm}$$
**Final Answer:** New angular velocity is approximately 105 rpm.`
          }
        ]
      },
      {
        sectionName: 'Group C — Long Answer Questions (3 x 8 = 24 Marks)',
        instructions: 'Answer any three questions in detail with structured headings and diagrams.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 4,
            marks: 8,
            question: 'Derive Bernoulli’s theorem for streamline flow of an ideal fluid. Mention any two practical applications of Bernoulli’s equation.',
            fullSolution: `**1. Statement:** For an incompressible, non-viscous fluid flowing in a streamline motion, the total energy (pressure energy + kinetic energy + potential energy) per unit volume remains constant along a streamline:
$$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$$

**2. Derivation:**
- Consider a non-viscous fluid passing through a pipe of varying cross section from section 1 (area $A_1$, height $h_1$, velocity $v_1$) to section 2 ($A_2, h_2, v_2$).
- By continuity equation: $A_1 v_1 = A_2 v_2 = \\Delta V / \\Delta t$.
- Net work done by pressure forces: $W = P_1 \\Delta V - P_2 \\Delta V = (P_1 - P_2) \\Delta V$.
- Change in kinetic energy: $\\Delta K = \\frac{1}{2} m v_2^2 - \\frac{1}{2} m v_1^2 = \\frac{1}{2} \\rho \\Delta V (v_2^2 - v_1^2)$.
- Change in gravitational potential energy: $\\Delta U = m g h_2 - m g h_1 = \\rho \\Delta V g (h_2 - h_1)$.
- By Work-Energy Theorem ($W = \\Delta K + \\Delta U$):
  $$(P_1 - P_2) \\Delta V = \\frac{1}{2} \\rho \\Delta V (v_2^2 - v_1^2) + \\rho \\Delta V g (h_2 - h_1)$$
- Cancelling $\\Delta V$ and rearranging terms:
  $$P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g h_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g h_2$$

**3. Applications:**
1. **Venturi meter:** Instrument used to measure the rate of flow of liquid through a pipe based on the pressure drop at the constricted throat.
2. **Aerodynamic Lift on Airplane Wings (Aerofoil):** The curved upper surface forces air to travel faster ($v_{top} > v_{bottom}$), reducing upper pressure ($P_{top} < P_{bottom}$), producing an upward net lift force.`
          }
        ]
      }
    ]
  },
  {
    id: 'mp-g12-acc-2080',
    coverageStatus: 'partial',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    title: 'NEB Model Set 2080: Principles of Accounting II',
    examinationType: 'neb_official_sample',
    academicYear: '2080',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes: 'Structured into Financial Accounting (Company Accounts, Cash Flow, Ratios) and Cost Accounting units.',
    officialSourceUrl: 'https://neb.gov.np/',
    sections: [
      {
        sectionName: 'Group A: Objective Questions (11 x 1 = 11)',
        instructions: 'Choose the most appropriate option.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'The balance of Share Forfeiture Account for forfeited shares not yet re-issued is shown in the Balance Sheet under:',
            fullSolution: 'Shown under Share Capital, added to Paid-up Capital.'
          }
        ]
      }
    ]
  },
  {
    id: 'mp-g10-sci-2080',
    coverageStatus: 'partial',
    subjectId: 'g10-sci',
    grade: '10',
    stream: 'general',
    title: 'SEE Official Sample Model Question Set 2080 (Science & Technology)',
    examinationType: 'neb_official_sample',
    academicYear: '2080',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes: 'According to latest CDC revised specification grid: Group A (10 VSA x 1m = 10), Group B (9 SA x 2m = 18), Group C (9 LA x 3m = 27), Group D (5 Higher Ability x 4m = 20).',
    officialSourceUrl: 'https://moecdc.gov.np/',
    sections: [
      {
        sectionName: 'Group A: Very Short Answer Questions (10 x 1 = 10)',
        instructions: 'Answer all questions in one or two clear sentences.',
        totalMarks: 10,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'What is the value of acceleration due to gravity (g) at the center of the Earth?',
            answerHint: 'At Earth center, mass distribution in all spherical shells cancels out.',
            fullSolution: 'The value of acceleration due to gravity at the center of the Earth is zero (g = 0 m/s²).'
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'State Pascal’s Law of liquid pressure.',
            answerHint: 'Pressure exerted on an enclosed liquid is transmitted equally.',
            fullSolution: 'Pascal\'s Law states that when pressure is applied to a liquid enclosed in a container, it is transmitted equally and undiminished in all directions throughout the liquid.'
          }
        ]
      },
      {
        sectionName: 'Group B: Short Answer Questions (9 x 2 = 18)',
        instructions: 'Give brief scientific reasons and conceptual answers.',
        totalMarks: 18,
        questions: [
          {
            qNumber: 3,
            marks: 2,
            question: 'Why does an egg float in concentrated salt solution but sink in pure fresh water?',
            fullSolution: 'The density of concentrated salt solution is higher than the average density of the egg, so the buoyant upthrust equals the egg’s weight and it floats. In pure fresh water, the egg’s density is greater than water density (1.0 g/cm³), causing it to sink.'
          }
        ]
      },
      {
        sectionName: 'Group C & D: Numerical & Higher Ability Questions',
        instructions: 'Show complete calculations with given, formula, steps, and units.',
        totalMarks: 47,
        questions: [
          {
            qNumber: 4,
            marks: 4,
            question: 'If the mass of the Earth is 6 x 10²⁴ kg and its radius is 6,400 km, calculate the acceleration due to gravity at an altitude of 3,600 km above the Earth’s surface. (G = 6.67 x 10⁻¹¹ N·m²/kg²)',
            fullSolution: `**Given:**
- Mass of Earth $M = 6 \\times 10^{24}\\text{ kg}$
- Radius of Earth $R = 6,400\\text{ km} = 6.4 \\times 10^6\\text{ m}$
- Height above surface $h = 3,600\\text{ km} = 3.6 \\times 10^6\\text{ m}$
- Total distance from Earth center $r = R + h = (6.4 + 3.6) \\times 10^6\\text{ m} = 10 \\times 10^6\\text{ m} = 10^7\\text{ m}$

**Formula:**
$$g' = \\frac{GM}{(R + h)^2} = \\frac{6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{(10^7)^2}$$
$$g' = \\frac{40.02 \\times 10^{13}}{10^{14}} = 4.002 \\text{ m/s}^2 \\approx 4.0 \\text{ m/s}^2$$
**Final Answer:** Acceleration due to gravity at 3,600 km altitude is 4.0 m/s².`
          }
        ]
      }
    ]
  },
  {
    id: 'mp-g8-sci-2080',
    coverageStatus: 'partial',
    subjectId: 'g8-sci',
    grade: '8',
    stream: 'general',
    title: 'BLE Class 8 Model Examination Paper 2080 (Science & Technology)',
    examinationType: 'practice_model_set',
    academicYear: '2080',
    fullMarks: 50,
    passMarks: 20,
    timeAllowedHours: 2,
    specificationGridNotes: 'Standard basic education examination grid: Physics, Chemistry, Biology, Astronomy, and Environment units.',
    officialSourceUrl: 'https://moecdc.gov.np/',
    sections: [
      {
        sectionName: 'Group A: Objective Questions (10 x 1 = 10)',
        instructions: 'Choose the correct answer from the choices.',
        totalMarks: 10,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'Which of the following is a fundamental physical unit?',
            answerHint: 'Units of the 7 base SI quantities',
            fullSolution: 'Kilogram (kg). Newton, Pascal, and Joule are derived units.'
          }
        ]
      },
      {
        sectionName: 'Group B: Short Answer & Numericals (8 x 5 = 40)',
        instructions: 'Answer showing definitions, formulas, and calculations.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 2,
            marks: 5,
            question: 'Define mechanical advantage and efficiency. A crowbar of length 150 cm is used to lift a rock of 1000 N with its fulcrum placed 30 cm from the rock. Calculate the effort required if efficiency is 80%.',
            fullSolution: `**1. Definitions:**
- Mechanical Advantage (MA) = Load / Effort
- Efficiency (η) = (MA / VR) x 100%

**2. Given Data:**
- Total length of crowbar = 150 cm
- Load arm = 30 cm
- Effort arm = 150 - 30 = 120 cm
- Load L = 1000 N
- Efficiency η = 80% = 0.80

**3. Calculation:**
- Velocity Ratio:
  $$\\text{VR} = \\frac{\\text{Effort Arm}}{\\text{Load Arm}} = \\frac{120\\text{ cm}}{30\\text{ cm}} = 4.0$$
- Mechanical Advantage:
  $$\\text{MA} = \\eta \\times \\text{VR} = 0.80 \\times 4.0 = 3.2$$
- Effort required:
  $$\\text{Effort} = \\frac{\\text{Load}}{\\text{MA}} = \\frac{1000\\text{ N}}{3.2} = 312.5\\text{ N}$$
**Final Answer:** An effort of 312.5 N is required.`
          }
        ]
      }
    ]
  }
];
