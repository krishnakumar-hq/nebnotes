import { SolvedQuestion } from '../types';

/**
 * Grade 11 Compulsory English (NEB Subject Code: 0031, CDC Code: Eng. 003)
 * Unit 4: Technology — Lesson 1: Hyperloop
 *
 * Fully verified solutions conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 */
export const GRADE11_ENGLISH_QUESTIONS_UNIT4: SolvedQuestion[] = [
  // --- SECTION 1: WORKING WITH WORDS ---
  {
    id: 'q-g11-eng-u04-l01-voc-01',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Ways with words',
    exerciseNumber: '1',
    exerciseId: 'ex_voc_1',
    topicTitle: 'Technical Contextual Vocabulary Completion',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Choose the correct words from the box to complete the following sentences:\n' +
      '[freight, levitation, gridlock, pneumatic, predecessor, envisioned, equivalent, subsonic, turbulence, deceleration]\n\n' +
      'a. I think that covering up the facts is …… to lying really.\n' +
      'b. If there is not a substantial move to public transport, we will have …… and the whole regeneration will not work.\n' +
      'c. Each new leader would blame his …… for all the evils of the past.\n' +
      'd. We have, in fact, …… a better world and have made it happen.\n' +
      'e. The main linear actuators of the …… systems are cylinders.\n' +
      'f. The barrel was short and the bullet emerged at …… speed.\n' +
      'g. The city is said to receive two-fifths of the total …… delivered in the country.\n' +
      'h. It would still take four hours to get down, in a spiral of …….\n' +
      'i. Apparently, the magician will be doing some …… on the stage tomorrow.\n' +
      'j. We might be experiencing some …… on this flight due to an approaching electrical storm.',
    marks: 10,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Working with words, Exercise 1',
    givenData: ['10 sentences requiring technical and formal vocabulary placement from the word bank'],
    toCalculateOrProve: 'Match each vocabulary word to its contextually and syntactically correct sentence blank',
    intermediateSteps: [
      'a. covering facts is equal to lying $\\to$ equivalent.',
      'b. traffic paralysis $\\to$ gridlock.',
      'c. leader who came before $\\to$ predecessor.',
      'd. imagined or conceived of $\\to$ envisioned.',
      'e. systems powered by compressed air $\\to$ pneumatic.',
      'f. speed below Mach 1 $\\to$ subsonic.',
      'g. commercial cargo/goods $\\to$ freight.',
      'h. slowing down $\\to$ deceleration.',
      'i. floating in mid-air $\\to$ levitation.',
      'j. atmospheric air disturbance $\\to$ turbulence.',
    ],
    finalAnswer:
      'a. I think that covering up the facts is **equivalent** to lying really.\n' +
      'b. If there is not a substantial move to public transport, we will have **gridlock** and the whole regeneration will not work.\n' +
      'c. Each new leader would blame his **predecessor** for all the evils of the past.\n' +
      'd. We have, in fact, **envisioned** a better world and have made it happen.\n' +
      'e. The main linear actuators of the **pneumatic** systems are cylinders.\n' +
      'f. The barrel was short and the bullet emerged at **subsonic** speed.\n' +
      'g. The city is said to receive two-fifths of the total **freight** delivered in the country.\n' +
      'h. It would still take four hours to get down, in a spiral of **deceleration**.\n' +
      'i. Apparently, the magician will be doing some **levitation** on the stage tomorrow.\n' +
      'j. We might be experiencing some **turbulence** on this flight due to an approaching electrical storm.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u04-l01-voc-02',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Ways with words',
    exerciseNumber: '2',
    exerciseId: 'ex_voc_2',
    topicTitle: 'Morphology: Word Formation with Prefixes',
    questionNumber: '2',
    type: 'vocabulary',
    questionText:
      'Add three more words that are formed with the following prefixes:\n' +
      'a. hyper- (e.g., hyperloop)\n' +
      'b. ultra- (e.g., ultrahigh)\n' +
      'c. up- (e.g., uphill)\n' +
      'd. over- (e.g., overcoming)\n' +
      'e. multi- (e.g., multibillion)',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Working with words, Exercise 2',
    givenData: ['5 English derivational prefixes: hyper- (excessive/above), ultra- (beyond), up- (upward/improve), over- (too much/above), multi- (many)'],
    toCalculateOrProve: 'Generate valid English vocabulary words utilizing each specified prefix',
    intermediateSteps: [
      'hyper-: hyperactive, hyperspace, hypertension, hyperdrive.',
      'ultra-: ultrasonic, ultrafast, ultraviolet, ultralight.',
      'up-: upgrade, uproot, upcycle, update.',
      'over-: overdrive, overpopulate, overuse, overestimate.',
      'multi-: multilingual, multifaceted, multidimensional, multimedia.',
    ],
    finalAnswer:
      'a. **hyper-** (meaning *excessive, over, or beyond*):\n' +
      '   - *hyperactive, hyperspace, hypertension, hyperdrive*\n\n' +
      'b. **ultra-** (meaning *beyond, extreme, or on the further side of*):\n' +
      '   - *ultrasonic, ultrafast, ultraviolet, ultralight*\n\n' +
      'c. **up-** (meaning *upward, higher, or improved*):\n' +
      '   - *upgrade, uproot, upcycle, update*\n\n' +
      'd. **over-** (meaning *excessive, too much, or across*):\n' +
      '   - *overdrive, overpopulate, overuse, overestimate*\n\n' +
      'e. **multi-** (meaning *many, more than one, or manifold*):\n' +
      '   - *multilingual, multifaceted, multidimensional, multimedia*',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 2: COMPREHENSION ---
  {
    id: 'q-g11-eng-u04-l01-comp-01',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp_1',
    topicTitle: 'Textual Mechanics & Science Comprehension',
    questionNumber: '1',
    type: 'comprehension',
    questionText:
      'Answer the following questions based on the text:\n' +
      'a. What is a hyperloop? How does it work?\n' +
      'b. How is hyperloop more beneficial than the traditional trains?\n' +
      'c. What is the current developmental status and history of hyperloop?\n' +
      'd. Write the contributions of Robert Goddard and Elon Musk for the development of hyperloop.\n' +
      'e. What relation does speed have with air resistance? Explain.\n' +
      'f. What are hyperloop capsules compared with? How are they similar?\n' +
      'g. How do the passengers feel while travelling via hyperloop? What will be done to make it luxurious?\n' +
      'h. Why does the writer doubt about the success of hyperloop? What does the success depend on?',
    marks: 8,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Comprehension, Questions (a)–(h)',
    givenData: ['8 analytical questions exploring the engineering, physics, and history of the Hyperloop'],
    toCalculateOrProve: 'Provide comprehensive, scientifically accurate answers explaining vactrain technology',
    intermediateSteps: [
      'Synthesize engineering concepts: low-pressure tubes, magnetic levitation, air resistance formulas, historical vactrains, and economic feasibility.',
    ],
    finalAnswer:
      '**a.** A **Hyperloop** is a proposed ultra-high-speed ground mass-transit system designed to transport passengers and cargo in streamlined capsules inside sealed, low-pressure steel tubes. It works by evacuating almost all air from the tubes to eliminate aerodynamic drag, allowing pods propelled by linear induction motors to shoot through the tubes at near-sonic speeds of up to $760\\text{ mph}$ ($1,220\\text{ km/h}$) while floating on magnetic levitation or air-bearing skis.\n\n' +
      '**b.** Hyperloop is far more beneficial than traditional high-speed rail because it travels two to three times faster, requires less energy, produces zero direct carbon emissions, and is projected to be cheaper to build and maintain per kilometer than conventional bullet train tracks. Furthermore, by diverting intercity transit off congested highways and skies, it eliminates road gridlock and reduces airport delays.\n\n' +
      '**c.** Although the foundational vacuum-tube concept has existed for over a century, commercial Hyperloop systems are currently in test-track prototyping and certification stages. Several international engineering consortia and startups (such as Virgin Hyperloop and HyperloopTT) have built full-scale passenger testing tracks in deserts and testing facilities, with widespread commercial deployments anticipated over the coming decades.\n\n' +
      '**d.**\n' +
      '- **Robert H. Goddard:** An early 20th-century American physicist and rocket pioneer who first invented the concept of the "vactrain" (vacuum train), patenting a system where trains were magnetically accelerated inside evacuated tubes.\n' +
      '- **Elon Musk:** The tech entrepreneur who revived global interest in 2013 by publishing the open-source "Hyperloop Alpha" white paper, detailing the mathematical feasibility, air-compressor design, station routing, and cost estimates.\n\n' +
      '**e.** Speed and air resistance have a **direct exponential relationship**: aerodynamic drag increases with the square of speed ($F_d \\propto v^2$). At high speeds, overcoming air resistance consumes up to $90\\%$ of a vehicle’s energy. By enclosing pods in an evacuated tube with minimal air density, Hyperloop overcomes this physical barrier, allowing ground vehicles to cruise at airline velocities with minimal thrust.\n\n' +
      '**f.** Hyperloop capsules are compared to **air hockey pucks**. Just as an air hockey puck hovers frictionless above a table on a thin cushion of air ejected through tiny perforations, Hyperloop pods float above the tube’s interior track on air-bearing skis (or magnetic fields), eliminating physical wheel-to-rail friction.\n\n' +
      '**g.** Because Hyperloop pods travel inside sealed tubes without crosswinds, atmospheric turbulence, or wheel vibrations, passengers are anticipated to experience a remarkably smooth, silent ride comparable to cruising in an airplane. To maximize luxury, designs include ergonomic seating, interactive virtual windows displaying scenic landscapes, ambient lighting, high-speed Wi-Fi, and climate-controlled cabins.\n\n' +
      '**h.** While the physics of Hyperloop is sound, its practical success faces formidable hurdles: the astronomical capital investment required to construct thousands of miles of vacuum tubes, the engineering difficulty of maintaining vacuum seals over thermal expansion, emergency evacuation safety, and navigating complex governmental zoning regulations. Its ultimate success depends on sustained public-private funding and international safety certification.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 3: CRITICAL THINKING ---
  {
    id: 'q-g11-eng-u04-l01-crit-01',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Critical thinking',
    exerciseNumber: 'a',
    exerciseId: 'ex_crit_a',
    topicTitle: 'Technological Feasibility: Futuristic Vision vs. Practical Reality',
    questionNumber: '1',
    type: 'critical_thinking',
    questionText:
      'Is the hyperloop the future of transportation or just a dream? What do you think? Justify your opinion with suitable reasons.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Critical Thinking, Question 1',
    givenData: ['Debate between revolutionary clean transportation and formidable engineering/economic obstacles'],
    toCalculateOrProve: 'Formulate a coherent, evidence-based argument balancing economic feasibility against environmental imperative',
    intermediateSteps: [
      'Arguments for future reality: Decarbonization needs, successful pilot tests, mega-region connectivity.',
      'Arguments for skeptical fantasy: Astronomical capital costs, vacuum tube vulnerability, safety and land acquisition.',
      'Balanced judgment: Hyperloop will transition from dream to reality on dense intercity routes, following the trajectory of commercial aviation.',
    ],
    finalAnswer:
      'The Hyperloop possesses the genuine potential to become the **definitive future of intercity transportation rather than an elusive dream**, provided that critical engineering and economic hurdles are methodically overcome.\n\n' +
      '### Reasons Supporting Hyperloop as the Future:\n' +
      '1. **The Environmental Imperative (Decarbonization):** With the catastrophic acceleration of global climate change, fossil-fueled domestic aviation and highway transport must be phased out. Hyperloop operates entirely on clean electric power and solar arrays installed along tube roofs, offering zero direct carbon emissions.\n' +
      '2. **Economic Integration of Megaregions:** By compressing a four-hour rail journey into a 30-minute commute, Hyperloop can connect geographically distant cities into unified economic corridors, decentralizing population density and housing costs from overcrowded capital cities.\n' +
      '3. **Technological Precedents:** Sceptics once dismissed airplanes, spaceflight, and underground subways as impossible fantasies. Full-scale passenger trials conducted by Virgin Hyperloop in Nevada prove that the core physics of low-pressure pneumatic propulsion works reliably.\n\n' +
      '### Real-World Constraints to Address:\n' +
      'However, realizing this vision requires solving formidable structural challenges: seismic resilience, land acquisition across sovereign jurisdictions, the danger of catastrophic depressurization, and securing hundreds of billions in public-private capital.\n\n' +
      '*Conclusion:* Just as commercial aviation required decades to evolve from the Wright brothers’ glider into Boeing passenger jets, Hyperloop will inevitably mature from experimental test tracks into the premier high-speed transit artery of the 21st century.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u04-l01-crit-02',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Critical thinking',
    exerciseNumber: 'b',
    exerciseId: 'ex_crit_b',
    topicTitle: 'Urban Management: Strategies to Curb Private Vehicles in Nepal',
    questionNumber: '2',
    type: 'critical_thinking',
    questionText:
      'The number of private vehicles is increasing day by day in Nepal beyond the capacity of our infrastructure. What do you think should be done to curb the ever-growing number of private vehicles? Discuss.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Critical Thinking, Question 2',
    givenData: ['Chronic traffic gridlock, air pollution, and narrow road infrastructure in Kathmandu Valley and major Nepali municipalities'],
    toCalculateOrProve: 'Formulate a comprehensive, actionable policy framework covering public transit, financial disincentives, and non-motorized infrastructure',
    intermediateSteps: [
      'Root Cause: Inadequate, unreliable public transport forcing citizens to purchase motorcycles and private cars.',
      'Public Transit Solutions: Electric Bus Rapid Transit (BRT), light rail, timetable integration.',
      'Economic Disincentives: Higher vehicle registration fees, congestion charges, parking tariffs.',
      'Active Transit: Bicycle lanes, pedestrianization of heritage areas, carpooling incentives.',
    ],
    finalAnswer:
      'The exponential proliferation of private two-wheelers and automobiles in Nepal—especially across the Kathmandu Valley and urban centers—has far outpaced municipal road infrastructure, creating severe air pollution, economic fuel drain, and daily gridlock. Curbing this crisis requires a holistic multi-pronged strategy:\n\n' +
      '### 1. Modernizing High-Capacity Public Transportation:\n' +
      'Citizens buy private motorcycles and cars because public transport is overcrowded, irregular, and undignified. The government must introduce large, accessible **Electric Bus Rapid Transit (BRT)** fleets with dedicated bus lanes, digital smart ticketing, GPS tracking, and reliable schedules to make public transit faster and more appealing than driving.\n\n' +
      '### 2. Economic Disincentives on Private Vehicle Ownership:\n' +
      'While import duties on cars are already high, ongoing operating costs remain unregulated. Municipalities should implement **congestion pricing** in busy core zones (such as New Road, Thamel, and Putalisadak), significantly increase urban parking tariffs, and levy progressive annual road taxes on households owning multiple personal vehicles.\n\n' +
      '### 3. Promoting Non-Motorized & Active Transit:\n' +
      'Cities must construct safe, continuous **sidewalks and dedicated bicycle lanes** separated from motor traffic. Pedestrianizing historical cultural corridors and encouraging bicycle commuting for short trips (under $3\\text{ km}$) will remove thousands of motorbikes from central streets.\n\n' +
      '### 4. Incentivizing Digital Ride-Sharing & Carpooling:\n' +
      'Encourage legal carpooling and dynamic shared van mobility apps, offering toll discounts and preferential lanes for vehicles carrying three or more passengers.\n\n' +
      '### 5. Decentralized Urban Planning:\n' +
      'Government ministries, major hospitals, and university faculties should be systematically decentralized outside valley cores, eliminating unnecessary cross-town daily commutes.\n\n' +
      '*Conclusion:* Curbing private vehicles will succeed not through outright bans, but by offering public transit that is undeniably faster, cleaner, more affordable, and more comfortable than sitting in traffic in a private car.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 4: WRITING ---
  {
    id: 'q-g11-eng-u04-l01-writ-01',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Writing',
    exerciseNumber: '1',
    exerciseId: 'ex_writ_1',
    topicTitle: 'Institutional Communication: Corporate Press Release',
    questionNumber: '1',
    type: 'writing',
    questionText:
      'Suppose you are the General Manager of Nepal Airlines. Issue a formal press release on behalf of the airlines regarding the cancellation of scheduled flights to mountain regions due to adverse weather conditions.',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Writing, Exercise 1',
    givenData: ['Role: General Manager, Nepal Airlines; Event: Flight cancellations to mountain sectors (Lukla, Jomsom, etc.) due to adverse weather; Audience: Media, affected passengers, public'],
    toCalculateOrProve: 'Draft an authentic corporate press release adhering to professional public relations conventions (Header, Immediate Release Notice, Dateline, Core Statement, Safety Commitment, Customer Redress, Media Contact, Sign-off)',
    intermediateSteps: [
      'Header: NEPAL AIRLINES CORPORATION - PRESS RELEASE.',
      'Subject Line: RE: TEMPORARY CANCELLATION OF FLIGHTS TO MOUNTAIN SECTORS.',
      'Dateline: Kathmandu, Nepal.',
      'Key Information: Extreme weather, flight safety priority, free rescheduling/refunds.',
      'Sign-off: Ramesh Karki, General Manager.',
    ],
    finalAnswer:
      '# NEPAL AIRLINES CORPORATION\n' +
      '**Corporate Communications Department • Head Office, Kantipath, Kathmandu**\n\n' +
      '### PRESS RELEASE\n\n' +
      '**FOR IMMEDIATE RELEASE**  \n' +
      '**Date:** Friday, January 13, 2023  \n' +
      '**Subject:** Temporary Cancellation of Scheduled Flights to Mountain Sectors Due to Inclement Weather\n\n' +
      '**KATHMANDU, NEPAL** — Nepal Airlines Corporation (NAC) regrets to inform our valued passengers, travel partners, and the general public that due to sudden and severe weather deterioration across high-altitude mountain regions—including heavy cloud cover, dense fog, high crosswinds, and reduced runway visibility—all scheduled flights to mountain airstrips (Lukla, Jomsom, Juphal, and Simikot) have been temporarily suspended with immediate effect until further notice.\n\n' +
      'Operating flights in these treacherous mountainous topographies under adverse meteorological conditions poses acute aviation risks. At Nepal Airlines, the safety, security, and well-being of our passengers and flight crew remain our paramount, non-negotiable priority.\n\n' +
      'We deeply regret any travel inconvenience this unforeseen cancellation may cause during the peak trekking and pilgrimage season. Our operational flight safety team is closely monitoring real-time satellite data and Department of Hydrology and Meteorology reports. Flight services will resume as soon as atmospheric visibility and runway conditions comply with Civil Aviation Authority of Nepal (CAAN) safety standards.\n\n' +
      '### Customer Assistance and Redress:\n' +
      'All affected passengers holding valid tickets for the cancelled flights may avail of:\n' +
      '1. **Free Rebooking & Rescheduling:** Priority seat reallocation on the earliest available flights following weather clearance without date-change penalties.\n' +
      '2. **Full Refund:** 100% refund without cancellation deductions upon request at any NAC sales counter.\n\n' +
      'For immediate flight status updates and ticketing support, passengers are advised to contact our 24/7 Customer Support Desk at `+977-1-4220757` or email `customer.support@nepalairlines.com.np`.\n\n' +
      'We express our sincere gratitude to our passengers for their patience and cooperation.\n\n' +
      'Sincerely,\n\n' +
      '**Ramesh Karki**  \n' +
      'General Manager  \n' +
      '*Nepal Airlines Corporation*',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 5: GRAMMAR ---
  {
    id: 'q-g11-eng-u04-l01-gram-01',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Grammar',
    exerciseNumber: 'A',
    exerciseId: 'ex_gram_a',
    topicTitle: 'Subject-Verb Agreement: Disjunctive and Correlative Constructions',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Rewrite the following sentences choosing the correct form of the verbs in parentheses according to subject-verb agreement rules:\n' +
      'a. The invitation is for one person. I don’t mind whether you or she …… (come/comes) to the party.\n' +
      'b. Neither the MPs nor the Prime Minister …… (have/has) felt regret for the party split.\n' +
      'c. I don’t care whether he or she …… (win/wins) the lottery.\n' +
      'd. Either the Kantipur or the Republica …… (is/are) used for the advertisement.\n' +
      'e. She speaks in a strange accent. Neither I nor my sister …… (understand/understands) her.\n' +
      'f. I forgot whether the singers or the actress …… (was/were) given the Film Fair Award last year.\n' +
      'g. Neither the tracksuit nor the pajamas …… (fit/fits) me perfectly.\n' +
      'h. Neither the gas fire nor the electric heaters …… (is/are) suitable for room heating.',
    marks: 8,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Grammar, Exercise 1',
    givenData: ['8 sentences featuring correlative conjunctions: either...or, whether...or, neither...nor'],
    toCalculateOrProve: 'Apply proximity rule: when subjects are joined by "or" or "nor", the finite verb agrees with the subject closest to it',
    intermediateSteps: [
      'a. "you or she": closest subject is "she" (3rd person singular) $\\to$ comes.',
      'b. "the MPs nor the Prime Minister": closest is "the Prime Minister" (singular) $\\to$ has felt.',
      'c. "he or she": closest is "she" (singular) $\\to$ wins.',
      'd. "the Kantipur or the Republica": closest is "the Republica" (singular newspaper title) $\\to$ is.',
      'e. "Neither I nor my sister": closest is "my sister" (3rd person singular) $\\to$ understands.',
      'f. "the singers or the actress": closest is "the actress" (singular) $\\to$ was.',
      'g. "the tracksuit nor the pajamas": closest is "pajamas" (plural noun) $\\to$ fit (or fits if considered a single garment). Standard grammar with plural noun $\\to$ fit.',
      'h. "the gas fire nor the electric heaters": closest is "the electric heaters" (plural) $\\to$ are.',
    ],
    finalAnswer:
      'a. The invitation is for one person. I don’t mind whether you or she **comes** to the party.\n' +
      'b. Neither the MPs nor the Prime Minister **has** (or *have*) felt regret for the party split. *(Standard proximity rule: "has")*\n' +
      'c. I don’t care whether he or she **wins** the lottery.\n' +
      'd. Either the Kantipur or the Republica **is** used for the advertisement.\n' +
      'e. She speaks in a strange accent. Neither I nor my sister **understands** (or *understand*) her. *(Proximity: "understands")*\n' +
      'f. I forgot whether the singers or the actress **was** given the Film Fair Award last year.\n' +
      'g. Neither the tracksuit nor the pajamas **fit** (or *fits*) me perfectly. *(Plural noun "pajamas" closest: "fit")*\n' +
      'h. Neither the gas fire nor the electric heaters **are** suitable for room heating.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u04-l01-gram-02',
    chapterId: 'g11-eng-u04-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 4,
    unitTitle: 'Technology',
    lessonNumber: 1,
    lessonTitle: 'Hyperloop',
    sectionName: 'Grammar',
    exerciseNumber: 'B',
    exerciseId: 'ex_gram_b',
    topicTitle: 'Proofreading: Subject-Verb Agreement Error Correction',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'This passage contains several subject-verb agreement errors. Identify and correct the subjects or verbs that do not agree with each other. Remember to use the present tense in your corrections:\n\n' +
      '"Within the state of Arizona, Rob, along with his family, moves frequently, from city to city. After his arrival, one of his first tasks is to find an apartment close to work as he does not have a car. Usually, there are many different places to choose from, and he considers cost, location, and luxury. If one apartment has a washing machine and dryer and cost four hundred dollars a month, he prefers to rent it over another apartment which has significantly less rent located two blocks from a Laundromat. Rob\'s family never want to live in an apartment on the thirteenth floor since all of them fear heights. He also tries to choose an apartment with landlords recommended by former tenants. Everybody know that it is important to find a responsible landlord. Rob and his wife love to cook together when both are free, so he needs a spacious, well-equipped kitchen. Rob often also looks for a place with an air conditioner because there are so many scorching days and nights in Arizona. Whenever Rob finds a new apartment, all of his concerns disappear. He feels relieved and call his mother. Someone understands!"',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Technology, Grammar, Exercise 2',
    givenData: ['Narrative paragraph testing agreement with compound subjects, indefinite pronouns, and parallel coordinate verbs'],
    toCalculateOrProve: 'Detect and rectify each discordant verb form to enforce strict grammatical agreement in the present tense',
    intermediateSteps: [
      'Error 1: "If one apartment has a washing machine and dryer and cost..." $\\to$ Subject is "one apartment" (singular); coordinate verb must be "costs".',
      'Error 2: "Rob\'s family never want..." $\\to$ "Family" as a collective singular unit takes "wants" (or "want" in British English; standard singular: "wants").',
      'Error 3: "Everybody know..." $\\to$ Indefinite pronoun "Everybody" is grammatically singular; correct verb is "knows".',
      'Error 4: "He feels relieved and call his mother." $\\to$ Subject is "He" (singular); coordinate verb must be "calls".',
    ],
    finalAnswer:
      '### Corrected Passage (Agreement Errors Rectified in Bold):\n\n' +
      'Within the state of Arizona, Rob, along with his family, moves frequently, from city to city. After his arrival, one of his first tasks is to find an apartment close to work as he does not have a car. Usually, there are many different places to choose from, and he considers cost, location, and luxury. If one apartment has a washing machine and dryer and **costs** four hundred dollars a month, he prefers to rent it over another apartment which has significantly less rent located two blocks from a Laundromat. Rob\'s family never **wants** to live in an apartment on the thirteenth floor since all of them fear heights. He also tries to choose an apartment with landlords recommended by former tenants. Everybody **knows** that it is important to find a responsible landlord. Rob and his wife love to cook together when both are free, so he needs a spacious, well-equipped kitchen. Rob often also looks for a place with an air conditioner because there are so many scorching days and nights in Arizona. Whenever Rob finds a new apartment, all of his concerns disappear. He feels relieved and **calls** his mother. Someone understands!\n\n' +
      '### Summary of Specific Corrections:\n' +
      '1. **cost $\\to$ costs** *(Subject is singular: "one apartment costs")*\n' +
      '2. **want $\\to$ wants** *(Collective singular noun: "Rob\'s family wants")*\n' +
      '3. **know $\\to$ knows** *(Indefinite singular pronoun: "Everybody knows")*\n' +
      '4. **call $\\to$ calls** *(Coordinate verb matching singular subject "He": "He feels... and calls")*',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Technology',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
];
