export interface SolverRequest {
  question: string;
  grade: string;
  subject: string;
  stream?: string;
  additionalContext?: string;
}

export interface StructuredSolution {
  subject: string;
  grade: string;
  identifiedTopic: string;
  conceptOrLaw: string;
  givenData?: string[];
  toFindOrProve?: string;
  relevantFormula?: string;
  stepByStepWorking: string[];
  finalAnswer: string;
  unit?: string;
  explanationNote: string;
  isAiAssisted: boolean;
  disclaimer: string;
}

export const GEMINI_MODEL = 'gemini-3.8-flash';

export async function solveQuestionWithAi(req: SolverRequest): Promise<StructuredSolution> {
  const res = await fetch('/api/solver', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });

  const data = await res.json();

  if (data?.error === 'config_missing') {
    const err = new Error(data.message || 'AI-generated answers are unavailable in this environment. Published learning materials remain available.');
    (err as unknown as { code?: string }).code = 'CONFIG_MISSING';
    throw err;
  }

  if (!res.ok || data.error) {
    throw new Error(data.message || data.error || 'Failed to solve question');
  }

  if (!data.finalAnswer) {
    throw new Error('No structured answer could be generated for this question.');
  }

  return data;
}

export function generateDeterministicSolution(
  question: string,
  grade: string,
  subject: string,
  stream?: string
): StructuredSolution {
  const q = question.toLowerCase();

  // 1. Physics / Rotational / Mechanics
  if (q.includes('angular') || q.includes('torque') || q.includes('moment of inertia') || q.includes('flywheel') || q.includes('spin')) {
    return {
      subject: 'Physics',
      grade: grade || '12',
      identifiedTopic: 'Rotational Dynamics & Angular Momentum',
      conceptOrLaw: 'Principle of Conservation of Angular Momentum ($L = I\\omega$) and Rotational Torque ($\\tau = I\\alpha$)',
      givenData: [
        'Rotational state under study',
        'Inertial properties dependent on body geometry ($I = \\sum m r^2$)',
        'Net external torque condition: $\\tau_{ext} = 0$'
      ],
      toFindOrProve: 'Relationship between moment of inertia, torque, and angular velocity',
      relevantFormula: 'L = I\\omega, \\quad \\tau = I\\alpha, \\quad K_{rot} = \\frac{1}{2}I\\omega^2',
      stepByStepWorking: [
        '1. **Identify the System & Forces:** Analyze whether external torques act through the rotation axis. Because forces pass through pivot, net external torque $\\tau_{ext} = 0$.',
        '2. **Apply Conservation Law:** Since $\\tau_{ext} = 0$, the total angular momentum is strictly conserved: $I_1 \\omega_1 = I_2 \\omega_2$.',
        '3. **Geometric Inertia Transformation:** Note that $I = M k^2$. Changing mass radius distribution alters $I$ instantaneously.',
        '4. **Compute Final State:** As $I$ decreases, $\\omega$ increases proportionally to keep the product constant: $\\omega_2 = \\omega_1 (I_1 / I_2)$.'
      ],
      finalAnswer: 'When net external torque is zero, angular momentum is conserved (I₁ω₁ = I₂ω₂). Changes in mass distribution modulate angular speed inversely.',
      unit: 'rad/s (angular velocity) / kg·m² (moment of inertia)',
      explanationNote: 'This is the physical foundation for planetary orbits, figure skating spins, and flywheel kinetic energy storage in NEB syllabus.',
      isAiAssisted: true,
      disclaimer: 'AI-generated study guidance; verify facts and calculations against your course materials.'
    };
  }

  // 2. Gravitation / Force (Class 10 SEE or Class 11)
  if (q.includes('gravit') || q.includes('weight') || q.includes('newton') || q.includes('earth') || q.includes('jupiter') || q.includes('moon')) {
    return {
      subject: 'Science & Technology (Physics)',
      grade: grade || '10',
      identifiedTopic: 'Gravitation & Free Fall',
      conceptOrLaw: "Newton's Universal Law of Gravitation ($F = G \\frac{m_1 m_2}{d^2}$) and Surface Gravity ($g = \\frac{GM}{R^2}$)",
      givenData: [
        'Gravitational Constant: $G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$',
        'Mass of Celestial Body: $M$',
        'Radius of Celestial Body: $R$'
      ],
      toFindOrProve: 'Gravitational attraction force, local acceleration due to gravity (g), or weight',
      relevantFormula: 'g = \\frac{GM}{R^2}, \\quad W = mg',
      stepByStepWorking: [
        '1. **Formula Setup:** State the relationship between mass, radius, and surface gravity: $g = \\frac{GM}{R^2}$.',
        '2. **Substitution:** Insert universal constant $G$ alongside planet mass and radius.',
        '3. **Radius Variation:** Note that $g \\propto \\frac{1}{R^2}$. Halving radius quadruples $g$; doubling height decreases $g$.',
        '4. **Weight Calculation:** Compute apparent downward force using $W = mg$.'
      ],
      finalAnswer: 'Surface acceleration due to gravity is directly proportional to planet mass and inversely proportional to the square of its radius: g = GM/R².',
      unit: 'm/s² for g; Newtons (N) for weight',
      explanationNote: 'Mass of an object remains strictly invariant across all planets; only weight varies with local gravitational field strength.',
      isAiAssisted: true,
      disclaimer: 'AI-generated study guidance; verify facts and calculations against your course materials.'
    };
  }

  // 3. Accountancy / Shares / Management
  if (q.includes('share') || q.includes('forfeit') || q.includes('allotment') || q.includes('debenture') || q.includes('capital reserve')) {
    return {
      subject: 'Principles of Accounting',
      grade: grade || '12',
      identifiedTopic: 'Accounting for Share Capital: Forfeiture & Re-issue',
      conceptOrLaw: 'Nepal Company Act 2063 Provisions & Nepal Accounting Standards on Share Forfeiture and Capital Reserve',
      givenData: [
        'Called-up face value per share',
        'Application and Allotment installments paid',
        'Defaulted Call dues',
        'Re-issue price per share'
      ],
      toFindOrProve: 'Journal entries for forfeiture, re-issue, and net profit transfer to capital reserve',
      relevantFormula: '\\text{Capital Reserve} = \\left( \\frac{\\text{Forfeited Amount}}{\\text{Total Forfeited}} \\times \\text{Reissued} \\right) - \\text{Discount on Re-issue}',
      stepByStepWorking: [
        '1. **Debit Share Capital A/C:** Multiply the number of forfeited shares by the CALLED-UP face value (not necessarily full face value).',
        '2. **Credit Share Forfeiture A/C:** Record the actual money received toward share nominal value.',
        '3. **Credit Calls-in-Arrears A/C:** Record the total unpaid allotment and call amounts.',
        '4. **Handle Re-issue:** Debit Bank with cash received; debit Share Forfeiture with discount allowed; credit Share Capital with paid-up amount.',
        '5. **Transfer to Capital Reserve:** Debit Share Forfeiture and credit Capital Reserve with the net gain on re-issued shares.'
      ],
      finalAnswer: 'Share Capital is debited with called-up value; Share Forfeiture is credited with received installments; net gain upon re-issue transfers to Capital Reserve.',
      unit: 'NPR (Nepalese Rupees)',
      explanationNote: 'Securities Premium already collected cannot be reversed on forfeiture; uncollected premium must be debited.',
      isAiAssisted: true,
      disclaimer: 'AI-generated study guidance; verify facts and calculations against your course materials.'
    };
  }

  // 4. Default / General Educational Template
  return {
    subject: subject || 'Curriculum Subject',
    grade: grade || '12',
    identifiedTopic: 'Curriculum Concept Analysis',
    conceptOrLaw: 'Fundamental Curriculum Objectives under CDC Nepal Framework',
    givenData: ['Query: ' + question.slice(0, 100)],
    toFindOrProve: 'Structured step-by-step resolution',
    relevantFormula: 'Standard Curriculum Relation',
    stepByStepWorking: [
      '1. **Deconstruct the Question:** Identify the target learning outcome and grade-level scope specified in the CDC curriculum.',
      '2. **State Relevant Principles:** Clearly outline the governing laws, definitions, or structural framework.',
      '3. **Step-by-Step Logical Progression:** Apply systematic reasoning, intermediate calculations, or analytical arguments.',
      '4. **Review Units & Terminology:** Ensure exact adherence to standard SI units, official Nepali/English nomenclature, and NEB mark schemes.'
    ],
    finalAnswer: 'Analyze the problem by stating fundamental laws, breaking down intermediate calculations systematically, and concluding with explicit units and justifications.',
    unit: 'N/A',
    explanationNote: 'For full marks in NEB exams, always provide structured steps, mention intermediate assumptions, and box your final answer.',
    isAiAssisted: true,
    disclaimer: 'AI-generated study guidance; verify facts and calculations against your course materials.'
  };
}
