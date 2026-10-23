import { Subject, Chapter, GradeId, StreamId } from '../types';
import { GRADE12_SCIENCE_SUBJECTS, GRADE12_SCIENCE_CHAPTERS } from './grade12ScienceCurriculum';
import { SEE_GRADE10_SUBJECTS, SEE_GRADE10_CHAPTERS } from './seeGrade10Curriculum';
import { GRADE11_SCIENCE_SUBJECTS, GRADE11_SCIENCE_CHAPTERS } from './grade11ScienceCurriculum';
import { GRADE11_MANAGEMENT_SUBJECTS, GRADE11_MANAGEMENT_CHAPTERS } from './grade11ManagementCurriculum';
import { SEE_RESOURCE_DOCUMENTS } from './resourceDocuments';

export const GRADES: { id: GradeId; name: string; nepaliName: string; level: string; description: string }[] = [
  { id: '12', name: 'Grade 12', nepaliName: 'कक्षा १२', level: 'NEB Higher Secondary', description: 'National Examinations Board final graduation level (Science, Management, Humanities)' },
  { id: '11', name: 'Grade 11', nepaliName: 'कक्षा ११', level: 'NEB Higher Secondary', description: 'Foundational higher secondary syllabus under CDC revised credit framework' },
  { id: '10', name: 'Grade 10 (SEE)', nepaliName: 'कक्षा १० (एसईई)', level: 'Secondary Education Exam', description: 'Comprehensive SEE preparation with model tests and specification grid solutions' },
  { id: '9', name: 'Grade 9', nepaliName: 'कक्षा ९', level: 'Secondary Level', description: 'Core secondary conceptual foundation in Science, Math, and Languages' },
  { id: '8', name: 'Grade 8 (BLE)', nepaliName: 'कक्षा ८ (बीएलई)', level: 'Basic Level Exam', description: 'Municipality-level board examination curriculum and practice materials' },
  { id: '7', name: 'Grade 7', nepaliName: 'कक्षा ७', level: 'Basic Level', description: 'Integrated basic science, math, and social studies conceptual learning' },
  { id: '6', name: 'Grade 6', nepaliName: 'कक्षा ६', level: 'Basic Level', description: 'Transition to structured secondary foundation with clear, visual guides' },
];

export { GRADE12_SCIENCE_SUBJECTS, GRADE12_SCIENCE_CHAPTERS } from './grade12ScienceCurriculum';
export { SEE_GRADE10_SUBJECTS, SEE_GRADE10_CHAPTERS } from './seeGrade10Curriculum';
export { GRADE11_SCIENCE_SUBJECTS, GRADE11_SCIENCE_CHAPTERS } from './grade11ScienceCurriculum';
export { GRADE11_MANAGEMENT_SUBJECTS, GRADE11_MANAGEMENT_CHAPTERS } from './grade11ManagementCurriculum';
export { SEE_RESOURCE_DOCUMENTS } from './resourceDocuments';

export const STREAMS: { id: StreamId; name: string; nepaliName: string; description: string; applicableGrades: GradeId[] }[] = [

  { id: 'science', name: 'Science Stream', nepaliName: 'विज्ञान संकाय', description: 'Physics, Chemistry, Biology, Mathematics & Computer Science under CDC guidelines', applicableGrades: ['11', '12'] },
  { id: 'management', name: 'Management Stream', nepaliName: 'व्यवस्थापन संकाय', description: 'Accountancy, Economics, Business Studies, and Business Mathematics', applicableGrades: ['11', '12'] },
  { id: 'general', name: 'General / Compulsory', nepaliName: 'साधारण / अनिवार्य', description: 'Compulsory national subjects for Grades 6 through 10, plus compulsory English and Nepali for 11-12', applicableGrades: ['6', '7', '8', '9', '10', '11', '12'] },
];

export const SUBJECTS: Subject[] = [
  // Grade 12 Science Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE12_SCIENCE_SUBJECTS,

  // Grade 12 Management
  {
    id: 'g12-mgmt-acc',
    code: 'Acc.104',
    name: 'Principles of Accounting II',
    nepaliName: 'लेखाविधि सिद्धान्त २',
    grade: '12',
    stream: 'management',
    category: 'stream_core',
    description: 'Accounting for Share Capital, Debentures, Final Accounts of Companies, Cash Flow Statement, and Cost Accounting.',
    creditHours: 5,
    iconName: 'Coins',
    colorScheme: 'teal',
    totalChapters: 14,
    availableResourcesCount: 32,
  },
  {
    id: 'g12-mgmt-eco',
    code: 'Eco.304',
    name: 'Economics II',
    nepaliName: 'अर्थशास्त्र २',
    grade: '12',
    stream: 'management',
    category: 'stream_core',
    description: 'Macroeconomics, National Income Accounting, Classical & Keynesian Theories, Public Finance, and International Trade of Nepal.',
    creditHours: 5,
    iconName: 'TrendingUp',
    colorScheme: 'emerald',
    totalChapters: 12,
    availableResourcesCount: 26,
  },
  {
    id: 'g12-mgmt-bus',
    code: 'Bus.216',
    name: 'Business Studies II',
    nepaliName: 'व्यावसायिक अध्ययन २',
    grade: '12',
    stream: 'management',
    category: 'stream_core',
    description: 'Principles of Management, Planning, Organizing, Staffing, Directing, Controlling, and Entrepreneurship in Nepal.',
    creditHours: 5,
    iconName: 'Briefcase',
    colorScheme: 'slate',
    totalChapters: 10,
    availableResourcesCount: 20,
  },
  {
    id: 'g12-mgmt-bmath',
    code: 'B.Mat.406',
    name: 'Business Mathematics II',
    nepaliName: 'व्यावसायिक गणित २',
    grade: '12',
    stream: 'management',
    category: 'optional_2',
    description: 'Mathematics of Finance (Annuity, Amortization), Differential & Integral Calculus in Economics, Linear Programming, and Probability.',
    creditHours: 5,
    iconName: 'Percent',
    colorScheme: 'coral',
    totalChapters: 11,
    availableResourcesCount: 18,
  },

  // Grade 11 Science Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE11_SCIENCE_SUBJECTS,

  // Grade 11 Management Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE11_MANAGEMENT_SUBJECTS,

  // Grade 10 (SEE - Comprehensive Compulsory, Optional, and Technical Tracks)
  ...SEE_GRADE10_SUBJECTS,

  // Grade 9
  {
    id: 'g9-sci',
    code: 'Sci.091',
    name: 'Science & Technology',
    nepaliName: 'विज्ञान तथा प्रविधि',
    grade: '9',
    category: 'compulsory',
    description: 'Scientific Learning, Motion & Force, Work & Energy, Waves, Matter, Chemical Reaction, Cell Biology, Living Organisms.',
    creditHours: 5,
    iconName: 'Sparkles',
    colorScheme: 'teal',
    totalChapters: 16,
    availableResourcesCount: 25,
  },
  {
    id: 'g9-cmath',
    code: 'Mat.091',
    name: 'Compulsory Mathematics',
    nepaliName: 'अनिवार्य गणित',
    grade: '9',
    category: 'compulsory',
    description: 'Sets, Profit and Loss, Taxation, Indices, Ratio & Proportion, Geometry, Area and Volume, Trigonometry.',
    creditHours: 5,
    iconName: 'Calculator',
    colorScheme: 'coral',
    totalChapters: 15,
    availableResourcesCount: 26,
  },
  {
    id: 'g9-eng',
    code: 'Eng.091',
    name: 'Compulsory English',
    nepaliName: 'अनिवार्य अंग्रेजी',
    grade: '9',
    category: 'compulsory',
    description: 'Reading comprehension, communicative functions, grammar, summary writing, and literary reading.',
    creditHours: 4,
    iconName: 'BookOpen',
    colorScheme: 'amber',
    totalChapters: 16,
    availableResourcesCount: 20,
  },
  {
    id: 'g9-nep',
    code: 'Nep.091',
    name: 'Compulsory Nepali',
    nepaliName: 'अनिवार्य नेपाली',
    grade: '9',
    category: 'compulsory',
    description: 'साहित्यिक पाठहरू (कविता, कथा, निबन्ध), व्याकरण, रचनात्मक तथा व्यावहारिक लेखन सीप ।',
    creditHours: 4,
    iconName: 'Feather',
    colorScheme: 'coral',
    totalChapters: 16,
    availableResourcesCount: 20,
  },
  {
    id: 'g9-soc',
    code: 'Soc.091',
    name: 'Social Studies',
    nepaliName: 'सामाजिक अध्ययन',
    grade: '9',
    category: 'compulsory',
    description: 'We and Our Society, Civic Consciousness, Our Past, Economic Activities, Our Earth, and Peace & Cooperation.',
    creditHours: 4,
    iconName: 'Globe',
    colorScheme: 'emerald',
    totalChapters: 10,
    availableResourcesCount: 18,
  },

  // Grade 8 (BLE)
  {
    id: 'g8-sci',
    code: 'Sci.081',
    name: 'Science & Technology',
    nepaliName: 'विज्ञान तथा प्रविधि',
    grade: '8',
    category: 'compulsory',
    description: 'Measurement, Force & Motion, Simple Machines, Pressure, Heat, Light, Elements & Compounds, Living World.',
    creditHours: 5,
    iconName: 'Sparkles',
    colorScheme: 'teal',
    totalChapters: 14,
    availableResourcesCount: 20,
  },
  {
    id: 'g8-cmath',
    code: 'Mat.081',
    name: 'Mathematics',
    nepaliName: 'गणित',
    grade: '8',
    category: 'compulsory',
    description: 'Sets, Whole Numbers, Fractions, Decimals, Percentage, Simple Interest, Algebra, Geometry, Statistics.',
    creditHours: 5,
    iconName: 'Calculator',
    colorScheme: 'coral',
    totalChapters: 14,
    availableResourcesCount: 20,
  },
  {
    id: 'g8-eng',
    code: 'Eng.081',
    name: 'Compulsory English',
    nepaliName: 'अनिवार्य अंग्रेजी',
    grade: '8',
    category: 'compulsory',
    description: 'BLE level reading texts, vocabulary building, guided writing, dialogue writing, contextual grammar.',
    creditHours: 4,
    iconName: 'BookOpen',
    colorScheme: 'amber',
    totalChapters: 16,
    availableResourcesCount: 18,
  },
  {
    id: 'g8-nep',
    code: 'Nep.081',
    name: 'Compulsory Nepali',
    nepaliName: 'अनिवार्य नेपाली',
    grade: '8',
    category: 'compulsory',
    description: 'नेपाली पाठ्यपुस्तक, पदवर्ग, काल र भाव, वाक्य विश्लेषण र बोध तथा अभिव्यक्ति अभ्यास ।',
    creditHours: 4,
    iconName: 'Feather',
    colorScheme: 'coral',
    totalChapters: 16,
    availableResourcesCount: 18,
  },
  {
    id: 'g8-soc',
    code: 'Soc.081',
    name: 'Social Studies & Human Values',
    nepaliName: 'सामाजिक अध्ययन तथा मानव मूल्य शिक्षा',
    grade: '8',
    category: 'compulsory',
    description: 'Our Tradition & Culture, Civic Duties, Geography of Nepal, Historical Heritage, and Civic Living.',
    creditHours: 4,
    iconName: 'Globe',
    colorScheme: 'emerald',
    totalChapters: 9,
    availableResourcesCount: 16,
  },

  // Grade 7
  {
    id: 'g7-sci',
    code: 'Sci.071',
    name: 'Science & Technology',
    nepaliName: 'विज्ञान तथा प्रविधि',
    grade: '7',
    category: 'compulsory',
    description: 'Observation & Measurement, Structure of Matter, Plant and Animal Kingdom, Energy & Simple Machines.',
    creditHours: 5,
    iconName: 'Sparkles',
    colorScheme: 'emerald',
    totalChapters: 12,
    availableResourcesCount: 15,
  },
  {
    id: 'g7-cmath',
    code: 'Mat.071',
    name: 'Mathematics',
    nepaliName: 'गणित',
    grade: '7',
    category: 'compulsory',
    description: 'Sets, Number Operations, Fractions, Decimals, Ratio and Proportion, Unitary Method, Simple Geometry.',
    creditHours: 5,
    iconName: 'Calculator',
    colorScheme: 'coral',
    totalChapters: 14,
    availableResourcesCount: 15,
  },
  {
    id: 'g7-eng',
    code: 'Eng.071',
    name: 'English',
    nepaliName: 'अंग्रेजी',
    grade: '7',
    category: 'compulsory',
    description: 'Short stories, poems, reading comprehension, descriptive paragraphs, functional grammar.',
    creditHours: 4,
    iconName: 'BookOpen',
    colorScheme: 'amber',
    totalChapters: 14,
    availableResourcesCount: 14,
  },
  {
    id: 'g7-nep',
    code: 'Nep.071',
    name: 'Nepali',
    nepaliName: 'नेपाली',
    grade: '7',
    category: 'compulsory',
    description: 'सरल साहित्यिक पाठ, शब्दभण्डार, वर्णविन्यास, मौलिक वाक्य रचना र अभिव्यक्ति ।',
    creditHours: 4,
    iconName: 'Feather',
    colorScheme: 'coral',
    totalChapters: 14,
    availableResourcesCount: 14,
  },
  {
    id: 'g7-soc',
    code: 'Soc.071',
    name: 'Social Studies & Human Values',
    nepaliName: 'सामाजिक अध्ययन तथा मानव मूल्य शिक्षा',
    grade: '7',
    category: 'compulsory',
    description: 'Our Community, Local Governance, Natural Heritage of Nepal, and Neighboring Countries.',
    creditHours: 4,
    iconName: 'Globe',
    colorScheme: 'slate',
    totalChapters: 8,
    availableResourcesCount: 12,
  },

  // Grade 6
  {
    id: 'g6-sci',
    code: 'Sci.061',
    name: 'Science & Technology',
    nepaliName: 'विज्ञान तथा प्रविधि',
    grade: '6',
    category: 'compulsory',
    description: 'Introduction to Science, Measurements, Characteristics of Living Organisms, Materials in Daily Life, Weather & Earth.',
    creditHours: 5,
    iconName: 'Sparkles',
    colorScheme: 'emerald',
    totalChapters: 12,
    availableResourcesCount: 15,
  },
  {
    id: 'g6-cmath',
    code: 'Mat.061',
    name: 'Mathematics',
    nepaliName: 'गणित',
    grade: '6',
    category: 'compulsory',
    description: 'Basic Sets, Number Sense, BODMAS, Prime Factorization, Fractions & Decimals, Basic Geometry & Perimeter.',
    creditHours: 5,
    iconName: 'Calculator',
    colorScheme: 'coral',
    totalChapters: 14,
    availableResourcesCount: 14,
  },
  {
    id: 'g6-eng',
    code: 'Eng.061',
    name: 'English',
    nepaliName: 'अंग्रेजी',
    grade: '6',
    category: 'compulsory',
    description: 'Foundation stories, basic conversations, guided writing, letter writing, parts of speech.',
    creditHours: 4,
    iconName: 'BookOpen',
    colorScheme: 'amber',
    totalChapters: 14,
    availableResourcesCount: 12,
  },
  {
    id: 'g6-nep',
    code: 'Nep.061',
    name: 'Nepali',
    nepaliName: 'नेपाली',
    grade: '6',
    category: 'compulsory',
    description: 'सचित्र बालसाहित्य, पदवर्ग परिचय, वाक्य गठन, शुद्ध लेखन र सिर्जनात्मक अभिव्यक्ति ।',
    creditHours: 4,
    iconName: 'Feather',
    colorScheme: 'coral',
    totalChapters: 14,
    availableResourcesCount: 12,
  },
  {
    id: 'g6-soc',
    code: 'Soc.061',
    name: 'Social Studies & Human Values',
    nepaliName: 'सामाजिक अध्ययन तथा मानव मूल्य शिक्षा',
    grade: '6',
    category: 'compulsory',
    description: 'Family and Society, Good Habits, Local Environment, Our Nation Nepal, and Historical Figures.',
    creditHours: 4,
    iconName: 'Globe',
    colorScheme: 'slate',
    totalChapters: 8,
    availableResourcesCount: 10,
  },
];

export const CHAPTERS: Chapter[] = [
  // Grade 12 Science Stream Chapters (Physics, Chemistry, Math, Biology, Computer Science, English, Nepali)
  ...GRADE12_SCIENCE_CHAPTERS,

  // Grade 12 Accountancy (Management)
  {
    id: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    number: 1,
    title: 'Accounting for Share Capital',
    nepaliTitle: 'शेयर पूँजीको लेखाविधि',
    description: 'Issue of shares at par, premium, discount; calls in arrears and advance; forfeiture of shares and re-issue of forfeited shares.',
    topics: ['Meaning and Types of Share Capital', 'Accounting Treatment for Issue of Shares at Par and Premium', 'Calls-in-Arrears and Calls-in-Advance', 'Over-subscription and Pro-rata Allotment', 'Forfeiture of Shares Issued at Par & Premium', 'Re-issue of Forfeited Shares and Transfer to Capital Reserve'],
    keyFormulas: [
      { name: 'Capital Reserve Transfer', latex: '\\text{Capital Reserve} = \\text{Forfeited Share Credit} - \\text{Discount on Re-issue}', note: 'Capital gain transferred upon re-issue' }
    ],
    verifiedNoteId: 'note-g12-acc-c01',
    estimatedStudyTimeMinutes: 75,
    examWeightageMarks: 10,
  },
  {
    id: 'g12-acc-c02',
    subjectId: 'g12-mgmt-acc',
    number: 2,
    title: 'Cash Flow Statement (NAS 07 / IAS 7)',
    nepaliTitle: 'नगद प्रवाह विवरण',
    description: 'Operating activities, investing activities, and financing activities under direct and indirect methods compliant with Nepal Accounting Standards.',
    topics: ['Meaning, Objectives and Significance of Cash Flow Statement', 'Cash and Cash Equivalents', 'Operating Activities: Direct and Indirect Approach', 'Investing Activities: Purchase and Sale of Fixed Assets', 'Financing Activities: Shares, Debentures, Dividends Paid', 'Complete Preparation of Cash Flow Statement'],
    keyFormulas: [
      { name: 'Cash Flow Identity', latex: '\\Delta \\text{Cash} = \\text{CF}_{Operating} + \\text{CF}_{Investing} + \\text{CF}_{Financing}', note: 'Matches ending cash balance on balance sheet' }
    ],
    verifiedNoteId: 'note-g12-acc-c02',
    estimatedStudyTimeMinutes: 70,
    examWeightageMarks: 8,
  },

  // Grade 12 Economics (Management)
  {
    id: 'g12-eco-c01',
    subjectId: 'g12-mgmt-eco',
    number: 1,
    title: 'National Income Accounting',
    nepaliTitle: 'राष्ट्रिय आय गणना',
    description: 'Concepts of GDP, GNP, NNP, National Income at Factor Cost, Personal Income, Disposable Income, Product, Income and Expenditure methods, and difficulties in Nepal.',
    topics: ['Circular Flow of Income in Two, Three and Four Sector Economies', 'Gross Domestic Product (GDP) at Market Price & Factor Cost', 'Gross National Product (GNP) and Net National Product (NNP)', 'Measurement Methods: Product, Income, and Expenditure Method', 'Nominal vs Real GDP and GDP Deflator', 'Difficulties in Measuring National Income in Developing Countries like Nepal'],
    keyFormulas: [
      { name: 'Expenditure Method of GDP', latex: 'Y = C + I + G + (X - M)', note: 'C=Consumption, I=Investment, G=Govt Spending, X-M=Net Exports' },
      { name: 'GNP Relationship', latex: '\\text{GNP} = \\text{GDP} + \\text{NFIA}', note: 'NFIA = Net Factor Income from Abroad (Remittance key in Nepal)' },
      { name: 'Real GDP Formula', latex: '\\text{Real GDP} = \\frac{\\text{Nominal GDP}}{\\text{GDP Deflator}} \\times 100', note: 'Adjusts output for inflation' }
    ],
    verifiedNoteId: 'note-g12-eco-c01',
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 8,
  },

  // Grade 10 (SEE - Comprehensive 125 Units & Chapters)
  ...SEE_GRADE10_CHAPTERS,

  // Grade 11 Science Stream Chapters (Physics 20 ch, Math 16 ch, Chem, Bio, CS, Env)
  ...GRADE11_SCIENCE_CHAPTERS,

  // Grade 11 Management Stream Chapters (Accounting, Economics, Business Studies, Business Math, Finance, Marketing, Hotel Management, Tourism, Social Studies)
  ...GRADE11_MANAGEMENT_CHAPTERS,

  // Grade 9 Chapters
  {
    id: 'g9-sci-c01',
    subjectId: 'g9-sci',
    number: 1,
    title: 'Scientific Learning and Measurement',
    nepaliTitle: 'वैज्ञानिक सिकाइ तथा नाप',
    description: 'Fundamental and derived physical quantities, SI base units, dimension analysis basics, scientific notation, and measurement instruments.',
    topics: ['Physical Quantities: Fundamental and Derived', 'SI Units and Base Standards', 'Derived Units and Conversion of Units', 'Scientific Method and Laboratory Safety', 'Measurement of Length, Mass, and Time with Precision Instruments'],
    keyFormulas: [
      { name: 'Derived Unit of Force', latex: '1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2', note: 'Based on Newton second law F = ma' },
      { name: 'Derived Unit of Pressure', latex: '1\\text{ Pa} = 1\\text{ N/m}^2 = 1\\text{ kg}/(\\text{m}\\cdot\\text{s}^2)', note: 'Force per unit surface area' }
    ],
    verifiedNoteId: 'note-g9-sci-c01',
    estimatedStudyTimeMinutes: 50,
    examWeightageMarks: 4,
  },
  {
    id: 'g9-sci-c02',
    subjectId: 'g9-sci',
    number: 2,
    title: 'Force and Motion',
    nepaliTitle: 'बल तथा गति',
    description: "Newton's laws of motion, inertia, momentum, impulse, balanced and unbalanced forces, and friction in daily life.",
    topics: ['Rest and Motion, Distance and Displacement', 'Speed, Velocity, and Uniform Acceleration', "Newton's First Law and Inertia", "Newton's Second Law: F = ma", "Newton's Third Law: Action and Reaction", 'Friction: Causes, Advantages, Disadvantages, and Methods to Reduce Friction'],
    keyFormulas: [
      { name: 'Equations of Motion', latex: 'v = u + at, \\quad s = ut + \\frac{1}{2}at^2, \\quad v^2 = u^2 + 2as', note: 'For uniform linear acceleration' },
      { name: "Newton's Second Law", latex: 'F = ma = \\frac{m(v - u)}{t}', note: 'Force equals rate of change of momentum' }
    ],
    verifiedNoteId: 'note-g9-sci-c02',
    estimatedStudyTimeMinutes: 55,
    examWeightageMarks: 5,
  },
  {
    id: 'g9-cmath-c01',
    subjectId: 'g9-cmath',
    number: 1,
    title: 'Sets',
    nepaliTitle: 'समूह',
    description: 'Representation of sets, types of sets, subset relations, Venn diagrams, union, intersection, difference, and complement of two sets.',
    topics: ['Review of Set Notation and Descriptions', 'Empty, Finite, Infinite and Universal Sets', 'Subsets and Proper Subsets', 'Set Operations: Union, Intersection, Difference, Complement', 'Cardinality Formulas for Two Overlapping Sets', 'Word Problems Using Venn Diagrams'],
    keyFormulas: [
      { name: 'Cardinality of Union (Two Sets)', latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', note: 'Standard formula for overlapping sets' },
      { name: 'Only A', latex: 'n_o(A) = n(A) - n(A \\cap B)', note: 'Elements belonging strictly to set A' }
    ],
    verifiedNoteId: 'note-g9-cmath-c01',
    estimatedStudyTimeMinutes: 55,
    examWeightageMarks: 4,
  },

  // Grade 8 (BLE) Chapters
  {
    id: 'g8-sci-c01',
    subjectId: 'g8-sci',
    number: 1,
    title: 'Measurement',
    nepaliTitle: 'नाप',
    description: 'Fundamental units (meter, kilogram, second), derived units (Newton, Pascal, Joule), scientific notation, prefixes, and measurement of irregular solids.',
    topics: ['Need for Measurement in Science', 'Fundamental vs Derived Units', 'SI Unit System and Standard Definitions', 'Multiples and Submultiples (kilo, mega, milli, micro)', 'Measurement of Volume of Liquids and Irregular Solids using Measuring Cylinder'],
    keyFormulas: [
      { name: 'Density Formula', latex: 'D = \\frac{M}{V}', note: 'Mass per unit volume (kg/m³ in SI)' }
    ],
    verifiedNoteId: 'note-g8-sci-c01',
    estimatedStudyTimeMinutes: 50,
    examWeightageMarks: 4,
  },
  {
    id: 'g8-sci-c02',
    subjectId: 'g8-sci',
    number: 2,
    title: 'Force and Simple Machines',
    nepaliTitle: 'बल तथा सरल यन्त्र',
    description: 'Types of forces, simple machines (lever, pulley, inclined plane, wheel and axle), mechanical advantage (MA), velocity ratio (VR), and efficiency (η).',
    topics: ['Concept of Force and Units', 'Simple Machines and their Principle', 'Levers of First, Second, and Third Class', 'Pulleys: Single Fixed and Single Movable Pulley', 'Mechanical Advantage, Velocity Ratio, and Efficiency', 'Why Efficiency is Always Less Than 100% in Practical Machines'],
    keyFormulas: [
      { name: 'Mechanical Advantage', latex: '\\text{MA} = \\frac{\\text{Load (L)}}{\\text{Effort (E)}}', note: 'Force multiplication factor' },
      { name: 'Velocity Ratio', latex: '\\text{VR} = \\frac{\\text{Distance moved by Effort (d}_E)}{\\text{Distance moved by Load (d}_L)}', note: 'Distance ratio determined by geometry' },
      { name: 'Efficiency', latex: '\\eta = \\frac{\\text{Output Work}}{\\text{Input Work}} \\times 100\\% = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%', note: 'Percentage performance' }
    ],
    verifiedNoteId: 'note-g8-sci-c02',
    estimatedStudyTimeMinutes: 55,
    examWeightageMarks: 5,
  },
  {
    id: 'g8-cmath-c01',
    subjectId: 'g8-cmath',
    number: 1,
    title: 'Sets',
    nepaliTitle: 'समूह',
    description: 'Concept of sets, finite and infinite sets, subset relations, Venn diagrams, and fundamental union and intersection operations.',
    topics: ['Definition and Notation of Sets', 'Types of Sets: Empty, Singleton, Finite, Infinite', 'Universal Set and Subsets', 'Union and Intersection of Sets', 'Venn Diagram Representation'],
    keyFormulas: [
      { name: 'Union of Disjoint Sets', latex: 'n(A \\cup B) = n(A) + n(B)', note: 'When A and B have no common elements' }
    ],
    verifiedNoteId: 'note-g8-cmath-c01',
    estimatedStudyTimeMinutes: 45,
    examWeightageMarks: 4,
  },

  // Grade 7 Chapters
  {
    id: 'g7-sci-c01',
    subjectId: 'g7-sci',
    number: 1,
    title: 'Scientific Learning and Measurement',
    nepaliTitle: 'वैज्ञानिक सिकाइ तथा नाप',
    description: 'Importance of measurement, basic units of length, mass, and time, area of regular and irregular surfaces, and volume of solids.',
    topics: ['Importance of Accurate Measurement', 'Units of Length: Metre and its Submultiples', 'Units of Mass: Kilogram and Balance Types', 'Units of Time: Second and Clocks', 'Area Calculation of Rectangles, Triangles, and Circles'],
    keyFormulas: [
      { name: 'Area of Rectangle', latex: 'A = l \\times b', note: 'Length times breadth' },
      { name: 'Area of Circle', latex: 'A = \\pi r^2', note: 'Radius squared times pi' }
    ],
    verifiedNoteId: 'note-g7-sci-c01',
    estimatedStudyTimeMinutes: 45,
    examWeightageMarks: 4,
  },
  {
    id: 'g7-cmath-c01',
    subjectId: 'g7-cmath',
    number: 1,
    title: 'Sets and Number Operations',
    nepaliTitle: 'समूह तथा संख्या क्रियाहरू',
    description: 'Introduction to sets, listing and set-builder notation, Venn diagram basics, integers, fractions, and order of operations (BODMAS).',
    topics: ['Concept of Sets in Daily Life', 'Methods of Describing Sets', 'Equal and Equivalent Sets', 'Integers on Number Line', 'BODMAS Rule for Order of Operations'],
    keyFormulas: [
      { name: 'BODMAS Hierarchy', latex: '\\text{Brackets} \\to \\text{Of} \\to \\text{Division} \\to \\text{Multiplication} \\to \\text{Addition} \\to \\text{Subtraction}', note: 'Fundamental rule for arithmetic evaluation' }
    ],
    verifiedNoteId: 'note-g7-cmath-c01',
    estimatedStudyTimeMinutes: 45,
    examWeightageMarks: 4,
  },

  // Grade 6 Chapters
  {
    id: 'g6-sci-c01',
    subjectId: 'g6-sci',
    number: 1,
    title: 'Introduction to Science and Scientific Skills',
    nepaliTitle: 'विज्ञानको परिचय र वैज्ञानिक सीपहरू',
    description: 'What is science, observation and inquiry skills, scientific instruments, measurement of length and mass, and safety rules in science class.',
    topics: ['Concept of Science and Everyday Observations', 'Scientific Skills: Observing, Comparing, Classifying, Measuring', 'Standard Units of Length (m) and Mass (kg)', 'Simple Laboratory Tools (Ruler, Beam Balance, Thermometer)', 'Safety Rules in Science Exploration'],
    keyFormulas: [
      { name: 'Unit Conversion of Length', latex: '1\\text{ m} = 100\\text{ cm} = 1000\\text{ mm}, \\quad 1\\text{ km} = 1000\\text{ m}', note: 'Metric length scale' },
      { name: 'Unit Conversion of Mass', latex: '1\\text{ kg} = 1000\\text{ g}, \\quad 1\\text{ quintal} = 100\\text{ kg}', note: 'Standard mass conversions' }
    ],
    verifiedNoteId: 'note-g6-sci-c01',
    estimatedStudyTimeMinutes: 40,
    examWeightageMarks: 4,
  },
  {
    id: 'g6-cmath-c01',
    subjectId: 'g6-cmath',
    number: 1,
    title: 'Sets and Fundamental Operations',
    nepaliTitle: 'समूह र आधारभूत गणितीय क्रियाहरू',
    description: 'Introduction to collections and sets, well-defined members, listing method, place value system, factors, multiples, prime numbers, and composite numbers.',
    topics: ['What is a Set? Well-defined Collections', 'Listing Method of Set Members', 'Belongs to (∈) and Does Not Belong to (∉)', 'Factors and Multiples', 'Prime and Composite Numbers, Sieve of Eratosthenes', 'LCM and HCF by Prime Factorization'],
    keyFormulas: [
      { name: 'Product of Two Numbers', latex: 'a \\times b = \\text{HCF}(a, b) \\times \\text{LCM}(a, b)', note: 'Fundamental relation between two numbers and their HCF/LCM' }
    ],
    verifiedNoteId: 'note-g6-cmath-c01',
    estimatedStudyTimeMinutes: 40,
    examWeightageMarks: 4,
  },
];
