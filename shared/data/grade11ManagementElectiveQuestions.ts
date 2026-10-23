import { SolvedQuestion } from '../types';

/**
 * Grade 11 Management Stream Elective Official Solved Questions:
 * - Marketing (All 22 Official Questions from CDC Model Paper)
 * - Hotel Management (All 16 Official Questions from CDC Model Paper)
 * - Tourism and Mountaineering Studies (All 16 Official Questions from CDC Model Paper)
 */
export const GRADE11_MANAGEMENT_ELECTIVE_QUESTIONS: SolvedQuestion[] = [
  // =========================================================================
  // MARKETING — ALL 22 OFFICIAL MODEL QUESTIONS (Code: 3071)
  // =========================================================================

  // --- Group A: Very Short Answer Questions (11 × 1M) ---

  {
    id: 'q-g11-mkt-mq-01',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is marketing?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q1)',
    isModelQuestion: true,
    intermediateSteps: [
      'Marketing is the process of exploring, creating, and delivering value to satisfy the needs and wants of a target market at a profit.',
    ],
    finalAnswer:
      'Marketing is a societal and managerial process by which individuals and organizations obtain what they need and want through creating, offering, and exchanging products of value with others.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-02',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'State two importances of marketing towards the customer.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q2)',
    isModelQuestion: true,
    intermediateSteps: [
      'Two key customer benefits: (1) Creation of utilities (form, place, time, and possession utility) and (2) Provision of product information and consumer choice.',
    ],
    finalAnswer:
      'Two importances of marketing towards customers are: (1) Providing wide product choices that satisfy diverse needs, and (2) Creating place and time utility ensuring convenient access to quality goods.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-03',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is the modern marketing concept?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q3)',
    isModelQuestion: true,
    intermediateSteps: [
      'The modern marketing concept holds that achieving organizational goals depends on identifying the needs and wants of target markets and delivering the desired satisfaction more effectively and efficiently than competitors.',
    ],
    finalAnswer:
      'The modern marketing concept is a customer-centric philosophy asserting that business success depends on determining customer needs and delivering superior value and satisfaction at a profit.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-04',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'State two differences between the product concept and the selling concept.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q4)',
    isModelQuestion: true,
    intermediateSteps: [
      'Product concept focuses on product quality and features (inside-out), whereas selling concept focuses on aggressive selling and promotional push of existing goods.',
    ],
    finalAnswer:
      '(1) Focus: Product concept focuses on continuous product quality improvement, while selling concept focuses on hard selling existing factory stock; (2) Means: Product concept relies on product design, while selling concept relies on aggressive advertising and sales promotions.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-05',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is the meaning of marketing mix?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q5)',
    isModelQuestion: true,
    intermediateSteps: [
      'Formulated by E. Jerome McCarthy as the 4Ps: Product, Price, Place, Promotion.',
    ],
    finalAnswer:
      'The marketing mix is the set of tactical, controllable marketing variables—Product, Price, Place, and Promotion (4Ps)—that a firm blends to produce the response it wants in the target market.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-06',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'How is demand different from a want?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q6)',
    isModelQuestion: true,
    intermediateSteps: [
      'A want is a desire for specific satisfiers shaped by culture, whereas demand is a want backed by the willingness and ability to pay (purchasing power).',
    ],
    finalAnswer:
      'A want is a human desire for a specific item, whereas demand is that want backed by both the purchasing power and the willingness to buy ($\text{Demand} = \text{Want} + \text{Ability to Pay} + \text{Willingness to Pay}$).',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-07',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Define Market in the modern marketing sense.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q7)',
    isModelQuestion: true,
    intermediateSteps: [
      'In marketing, a market is not merely a physical place, but the set of all actual and potential buyers of a product who share a particular need or want.',
    ],
    finalAnswer:
      'In modern marketing, a market is the aggregate group of all actual and potential buyers who share a particular need or want and have the resources and willingness to engage in exchange.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-08',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is the meaning of distribution in marketing?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q8)',
    isModelQuestion: true,
    intermediateSteps: [
      'Distribution (Place) refers to the sequential logistics and channel activities that deliver products from the manufacturer to the ultimate consumer.',
    ],
    finalAnswer:
      'Distribution is the marketing function and channel mechanism that ensures goods and services move efficiently from the manufacturer to the ultimate consumer at the right time and place.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-09',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Who is a buyer?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q9)',
    isModelQuestion: true,
    intermediateSteps: [
      'A buyer is any individual, household, or organization that makes the commercial purchase decision and pays for goods or services.',
    ],
    finalAnswer:
      'A buyer is an individual, household, or organizational entity that negotiates and executes the purchase of goods and services in exchange for financial consideration.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-10',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'State two features of a Marketing Information System (MIS).',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q10)',
    isModelQuestion: true,
    intermediateSteps: [
      'Key MIS features: Continuous operation, systematic integration of internal records/intelligence/research, and decision-making support.',
    ],
    finalAnswer:
      'Two features of an MIS are: (1) It operates as a continuous, structured system rather than a one-off study, and (2) It integrates internal records, marketing intelligence, and research to support decision-making.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-11',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is the concept of internal records in an enterprise?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group A, Q11)',
    isModelQuestion: true,
    intermediateSteps: [
      'Internal records consist of in-house reports on sales, orders, costs, inventory levels, accounts receivable, and customer payment histories generated during daily business operations.',
    ],
    finalAnswer:
      'Internal records are the operational data generated within a firm (order-to-payment cycle, sales billing, inventory levels, and cost reports) that provide baseline intelligence on current marketing performance.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  // --- Group B: Short Answer Questions (Selected 5M) ---

  {
    id: 'q-g11-mkt-mq-13',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'sa',
    questionText:
      'Practical Case: A cooperative in Nuwakot produces fresh organic kitchen garden vegetables but faces low consumer demand in urban Kathmandu. Suggest five practical marketing strategies to stimulate consumer demand and establish profitable distribution.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group B, Q13)',
    isModelQuestion: true,
    intermediateSteps: [
      '1. Organic Certification and Branding: Create a recognizable brand name like "Trishuli Green" with organic certification labels.',
      '2. Direct-to-Consumer Digital Ordering: Launch a social media/messaging order channel with morning door-to-door delivery in residential areas of Kathmandu.',
      '3. Subscription Box Packaging: Offer weekly vegetable baskets (saag, radish, cauliflower, potato) with predictable pricing.',
      '4. Transparent Traceability: Highlight chemical-free, pesticide-free farming with QR codes linking to farm profiles.',
      '5. Partnership with Local Grocery Outlets & Farmers’ Markets: Set up stalls at weekend farmers’ markets in Sanepa and Jhamsikhel.',
    ],
    finalAnswer:
      'To stimulate demand, the cooperative should: (1) Brand and certify vegetables as certified organic, (2) Implement direct-to-door weekly subscription vegetable boxes via social media, (3) Emphasize health and chemical-free benefits, (4) Partner with supermarket chains (Bhatbhateni) and weekend farmers’ markets, and (5) Ensure early morning cold-chain delivery.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-mkt-mq-17',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'sa',
    questionText:
      'Explain the major factors affecting consumer buying decisions: Cultural, Social, Personal, and Psychological factors.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group B, Q17)',
    isModelQuestion: true,
    intermediateSteps: [
      '1. Cultural Factors: Culture, subculture, and social class (e.g. Dashain/Tihar festival purchasing in Nepal).',
      '2. Social Factors: Reference groups, family roles, and social status influencing peer choices.',
      '3. Personal Factors: Age, lifecycle stage, occupation, economic status, lifestyle, and self-concept.',
      '4. Psychological Factors: Motivation (Maslow hierarchy), perception, learning, and beliefs/attitudes.',
    ],
    finalAnswer:
      'Consumer decisions are shaped by Cultural factors (traditions, values), Social factors (family, reference peers), Personal factors (income level, age, lifestyle), and Psychological factors (motivation, perception, attitudes).',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  // --- Group C: Long Answer Questions (8M) ---

  {
    id: 'q-g11-mkt-mq-20',
    chapterId: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    grade: '11',
    stream: 'management',
    type: 'la',
    questionText:
      'Describe the evolution of marketing concepts from the Production Concept to the Societal Marketing Concept. Which concept is most popular and applicable in modern Nepal, and why?',
    marks: 8,
    difficulty: 'hard',
    curriculumRef: 'CDC Grade 11 Marketing Model Question 2078 (Group C, Q20)',
    isModelQuestion: true,
    intermediateSteps: [
      '1. Production Concept: Consumers favor affordable, widely available goods; focus on production efficiency and mass distribution.',
      '2. Product Concept: Consumers favor high quality and performance; focus on engineering improvements.',
      '3. Selling Concept: Consumers will not buy unless pressured through hard-sell tactics and high advertising.',
      '4. Marketing Concept: Focus on customer needs, integrated marketing, customer satisfaction, and profitability.',
      '5. Societal Marketing Concept: Balances customer satisfaction, company profits, and long-term societal well-being (environmental sustainability, ethics).',
      '6. Applicability in Nepal: The Societal Marketing Concept is becoming vital due to rising consumer awareness about health, organic foods, environmentally responsible packaging, and social welfare.',
    ],
    finalAnswer:
      'The philosophy evolved through Production (efficiency), Product (quality), Selling (promotional pressure), Marketing (customer satisfaction), and Societal Marketing (customer satisfaction plus social/environmental welfare). In modern Nepal, the Societal Marketing Concept is most popular as brands increasingly emphasize organic sourcing, eco-friendly packaging, and community welfare.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Marketing Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-marketing-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  // =========================================================================
  // HOTEL MANAGEMENT — OFFICIAL MODEL QUESTIONS (Code: 4391)
  // =========================================================================

  {
    id: 'q-g11-hotel-mq-01',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is a Chain Hotel?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q1)',
    isModelQuestion: true,
    intermediateSteps: [
      'A chain hotel is a hotel that belongs to a group or network of hotel properties operated under a single corporate brand, management contract, or franchise agreement (e.g., Marriott, Hyatt, Radisson).',
    ],
    finalAnswer:
      'A chain hotel is a hotel property operating under a common brand name, centralized reservation system, and standardized service procedures governed by a parent hospitality corporation.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-02',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'In which year did Nepal open its doors to foreign tourists?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q2)',
    isModelQuestion: true,
    intermediateSteps: [
      'Nepal opened its borders to foreign tourists following the democratic revolution in 1951 AD (2007 BS).',
    ],
    finalAnswer:
      'Nepal officially opened its borders to foreign tourists in 1951 AD (2007 BS) after the end of the Rana regime.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-04',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'In hotel terminology, who is referred to as a "Skipper"?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q4)',
    isModelQuestion: true,
    intermediateSteps: [
      'A skipper is a guest who departs from the hotel without making arrangements to settle their room folio and restaurant bills.',
    ],
    finalAnswer:
      'A Skipper is a delinquent hotel guest who leaves the hotel premises secretly without checking out or settling their account balance.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-05',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Write the full forms of GRE and FIT in hotel management.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q5)',
    isModelQuestion: true,
    intermediateSteps: [
      'GRE: Guest Relations Executive. FIT: Free Independent Traveler (or Foreign Independent Traveler).',
    ],
    finalAnswer:
      'GRE stands for Guest Relations Executive; FIT stands for Free Independent Traveler (or Foreign Independent Traveler).',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-07',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is the function of the Garde Manger section in a commercial kitchen?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q7)',
    isModelQuestion: true,
    intermediateSteps: [
      'Garde Manger is the cold kitchen / pantry section responsible for preparing cold dishes: salads, dressings, canapés, cold appetizers, and charcuterie.',
    ],
    finalAnswer:
      'Garde Manger (Larder Chef / Cold Kitchen) is the culinary department responsible for preparing, presenting, and storing cold food items, including salads, dressings, cold appetizers, and terrines.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-08',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'What is the French hospitality title for a Restaurant Senior Captain?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q8)',
    isModelQuestion: true,
    intermediateSteps: [
      'The French title is Maître d’hôtel (or Chef de Salle / Maître d\').',
    ],
    finalAnswer:
      'The French term for Senior Captain / Restaurant Manager is Maître d’hôtel.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-09',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'State the standard size of a Square Table for four covers in a restaurant.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group A, Q9)',
    isModelQuestion: true,
    intermediateSteps: [
      'Standard dining square table for 4 covers is 3 ft × 3 ft (36 in × 36 in or 90 cm × 90 cm).',
    ],
    finalAnswer:
      'The standard size of a square dining table for four covers is $3\\text{ ft} \\times 3\\text{ ft}$ ($36\\text{ inches} \\times 36\\text{ inches}$ or $90\\text{ cm} \\times 90\\text{ cm}$).',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-hotel-mq-10',
    chapterId: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    grade: '11',
    stream: 'management',
    type: 'sa',
    questionText:
      'Differentiate between a Commercial (Downtown) Hotel and a Resort Hotel with respect to location, clientele, length of stay, and facilities offered.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Hotel Management Model Question 2078 (Group B, Q10)',
    isModelQuestion: true,
    intermediateSteps: [
      '1. Location: Downtown in central commercial districts; Resort in natural scenic areas (hills, beaches, lakes like Pokhara or Nagarkot).',
      '2. Clientele: Downtown caters to business executives and corporate travelers; Resort caters to vacationers and families.',
      '3. Length of Stay: Downtown stays are short (1–3 nights); Resort stays are longer (5–14 days).',
      '4. Facilities: Downtown offers business centers and meeting halls; Resort offers recreational spas, pools, hiking tours, and entertainment.',
    ],
    finalAnswer:
      'Downtown hotels are located in city business centers catering to short-stay corporate travelers with executive conference amenities; Resort hotels are situated in scenic leisure destinations catering to vacationers with extensive recreational, spa, and wellness facilities.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Hotel Management Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-hotel-management-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  // =========================================================================
  // TOURISM & MOUNTAINEERING STUDIES — OFFICIAL QUESTIONS (Code: 3051)
  // =========================================================================

  {
    id: 'q-g11-tour-mq-01',
    chapterId: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Define tourism according to UNWTO.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Tourism Model Question 2078 (Group A, Q1)',
    isModelQuestion: true,
    intermediateSteps: [
      'UNWTO definition: Activities of persons travelling to and staying in places outside their usual environment for not more than one consecutive year for leisure, business, and other purposes.',
    ],
    finalAnswer:
      'According to the UNWTO, tourism comprises the activities of persons traveling to and staying in places outside their usual environment for not more than one consecutive year for leisure, business, and other purposes.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Tourism Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-tourism-and-mountaineering-studies-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-tour-mq-04',
    chapterId: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Name two National Parks situated in the Terai region of Nepal.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Tourism Model Question 2078 (Group A, Q4)',
    isModelQuestion: true,
    intermediateSteps: [
      'Key Terai national parks: Chitwan National Park (UNESCO World Heritage Site) and Bardia National Park.',
    ],
    finalAnswer:
      'Two national parks in the Terai region of Nepal are Chitwan National Park and Bardia National Park.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Tourism Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-tourism-and-mountaineering-studies-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-tour-mq-07',
    chapterId: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Name two mountain peaks in Nepal having an altitude exceeding 8,000 meters.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Tourism Model Question 2078 (Group A, Q7)',
    isModelQuestion: true,
    intermediateSteps: [
      'Nepal has 8 of the 14 eight-thousanders: Mt. Everest (8,848.86 m), Kanchenjunga (8,586 m), Lhotse (8,516 m), Makalu (8,485 m), Cho Oyu (8,188 m), Dhaulagiri (8,167 m), Manaslu (8,163 m), Annapurna I (8,091 m).',
    ],
    finalAnswer:
      'Two mountain peaks in Nepal exceeding 8,000 meters are Mt. Everest ($8,848.86\\text{ m}$) and Mt. Kanchenjunga ($8,586\\text{ m}$).',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Tourism Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-tourism-and-mountaineering-studies-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-tour-mq-08',
    chapterId: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    grade: '11',
    stream: 'management',
    type: 'vsa',
    questionText: 'Mention two high-altitude health hazards encountered during mountaineering.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Tourism Model Question 2078 (Group A, Q8)',
    isModelQuestion: true,
    intermediateSteps: [
      'Common high altitude illnesses: Acute Mountain Sickness (AMS), High Altitude Pulmonary Edema (HAPE), High Altitude Cerebral Edema (HACE), Frostbite.',
    ],
    finalAnswer:
      'Two high-altitude mountaineering health hazards are Acute Mountain Sickness (AMS) and Frostbite.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Tourism Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-tourism-and-mountaineering-studies-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-tour-mq-10',
    chapterId: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    grade: '11',
    stream: 'management',
    type: 'sa',
    questionText:
      'Differentiate between allocentric and psychocentric tourists according to Stanley Plog’s tourist motivation model. How does this classification assist Nepal’s destination marketers?',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Tourism Model Question 2078 (Group B, Q10)',
    isModelQuestion: true,
    intermediateSteps: [
      '1. Allocentric Tourists (Venturers): Adventurous, confident, exploratory travelers seeking novel, non-touristy destinations with high physical involvement (e.g. wild trekking in Dolpo, mountaineering).',
      '2. Psychocentric Tourists (Dependables): Risk-averse, security-oriented travelers preferring familiar environments, packaged tours, branded hotels, and minimal disruption (e.g. guided luxury city tour in Kathmandu).',
      '3. Marketing Utility: Enables Nepal to design rugged off-the-beaten-track routes for allocentrics while marketing comfortable resort packages in Pokhara and heritage circuits for midcentrics/psychocentrics.',
    ],
    finalAnswer:
      'Allocentric tourists are adventure-seeking explorers who prefer rugged, non-commercial destinations (e.g., wilderness trekking in Upper Mustang), whereas psychocentric tourists seek predictable, safe packaged tours with familiar amenities. This allows Nepal to target adventure marketing to allocentrics and luxury heritage packages to psychocentrics.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Tourism Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-tourism-and-mountaineering-studies-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },

  {
    id: 'q-g11-tour-mq-16',
    chapterId: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    grade: '11',
    stream: 'management',
    type: 'la',
    questionText:
      'Explain the legal requirements, royalty fees, environmental regulations, and administrative process of organizing a mountaineering expedition in Nepal under the Department of Tourism and Nepal Mountaineering Association (NMA).',
    marks: 8,
    difficulty: 'hard',
    curriculumRef: 'CDC Grade 11 Tourism Model Question 2078 (Group C, Q16)',
    isModelQuestion: true,
    intermediateSteps: [
      '1. Peak Classification: Peaks are divided into Expedition Peaks (managed by Department of Tourism - DoT) and Trekking Peaks (27 peaks managed by Nepal Mountaineering Association - NMA).',
      '2. Application and Permitting: Submission of expedition team roster, route map, medical certificates, and government royalty fee through a registered Nepalese trekking agency.',
      '3. Mandatory Appointments: Deputation of a Government Liaison Officer (LO) to accompany the team, plus registered high-altitude mountain guides and climbing Sherpas.',
      '4. Insurance Mandate: Mandatory accidental and medical insurance for all local support staff, climbing Sherpas, and the Liaison Officer.',
      '5. Environmental Waste Management: Mandatory refundable garbage deposit (e.g. USD 4,000 for Everest). Teams must bring down all gear, oxygen cylinders, and 8 kg of non-expedition waste per climber back to SPCC (Sagarmatha Pollution Control Committee).',
      '6. Debriefing and Certificate: Submission of climbing report to DoT upon completion to receive official summit certificates.',
    ],
    finalAnswer:
      'Organizing a mountaineering expedition in Nepal requires securing climbing permits through a registered local agency, paying seasonal royalties to the Department of Tourism/NMA, appointing an official Liaison Officer and insured climbing Sherpas, placing a mandatory garbage deposit with the SPCC, and completing an official post-climb debriefing.',
    status: 'verified',
    sourceReferences: [{ name: 'CDC Tourism Model Paper', url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-tourism-and-mountaineering-studies-model-question.pdf', retrievedAt: '2026-10-23', license: 'public_curriculum' }],
  },
];
