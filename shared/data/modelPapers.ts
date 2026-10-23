import { ModelPaper } from '../types';

export const MODEL_PAPERS: ModelPaper[] = [
  {
    id: 'mp-g12-phy-2080',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    title: 'NEB Official Sample Question Paper 2080 (Class 12 Physics)',
    examinationType: 'neb_official_sample',
    academicYear: '2080',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes: 'Group A: 11 MCQs x 1 mark = 11 marks. Group B: 8 Short Questions x 5 marks = 40 marks. Group C: 3 Long Questions x 8 marks = 24 marks.',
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
        instructions: 'Answer any eight questions showing complete working and reasoning.',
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
  }
];
