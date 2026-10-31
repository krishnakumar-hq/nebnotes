import { Subject, Chapter } from '../types';

export interface Grade11ComputerUnitMeta {
  id: string;
  unitNumber: number;
  title: string;
  nepaliTitle: string;
  curriculumCode: string;
  description: string;
  workingHours: number;
  theoryMarks: number;
  mainTopics: {
    code: string;
    title: string;
    summary: string;
  }[];
  learningOutcomes: string[];
  keyFormulasAndConcepts: {
    name: string;
    description: string;
    formula?: string;
  }[];
  route: string;
  status: 'complete' | 'in_progress';
}

export const CANONICAL_GRADE11_COMPUTER_SUBJECT: Subject = {
  id: 'g11-sci-cs',
  code: 'Com.427',
  nebSubjectCode: '4271',
  cdcCurriculumCode: 'Com. 427',
  name: 'Computer Science (Grade 11)',
  nepaliName: 'कम्प्युटर विज्ञान (कक्षा ११)',
  grade: '11',
  stream: 'science',
  applicableStreams: ['science', 'management'],
  category: 'optional_2',
  description:
    'Secondary education computer science curriculum under CDC Nepal framework (NCF 2076 / Specification Grid): Computer System Architecture, Number Systems & Boolean Logic, Operating Systems, Application Packages, Programming in C, Web Technology I (HTML5 & CSS3), Multimedia, and Information Security & Cyber Law (ETA 2063 & ICT Policy 2072).',
  creditHours: 5,
  workingHours: 160,
  theoryMarks: 50,
  practicalMarks: 50,
  iconName: 'Laptop',
  colorScheme: 'teal',
  totalChapters: 8,
  availableResourcesCount: 48,
  displayOrder: 7,
};

export const GRADE11_COMPUTER_UNITS_META: Grade11ComputerUnitMeta[] = [
  {
    id: 'g11-cs-c01',
    unitNumber: 1,
    title: 'Computer System',
    nepaliTitle: 'कम्प्युटर प्रणाली',
    curriculumCode: 'CDC-CS11-U01',
    description:
      'Introduction, evolution from abacus to 5th generation, speed & storage units, classification, mobile computing, von Neumann architecture, microprocessor, system bus, memory hierarchy, motherboard, interfaces, and peripherals.',
    workingHours: 20,
    theoryMarks: 6,
    mainTopics: [
      {
        code: '1.1',
        title: 'Introduction of Computer',
        summary:
          'Definition, characteristics, application fields, history & five generations, measurement units of clock speed and storage, classification by work/size/brand, and mobile computing fundamentals.',
      },
      {
        code: '1.2',
        title: 'Computer System and I/O Devices',
        summary:
          'Architecture vs organization, block diagram of computer, CPU components (ALU, CU, Registers), microprocessor specs, system bus (data, address, control), memory hierarchy (cache, RAM, ROM, secondary, flash), motherboard, ports, and expansion slots.',
      },
    ],
    learningOutcomes: [
      'Explain the fundamental characteristics and multidisciplinary applications of modern computer systems.',
      'Trace computer evolution across the five generations, highlighting dominant hardware logic and features.',
      'Differentiate computer types based on working principle, size/capacity, and architecture.',
      'Construct and explain the von Neumann block diagram with ALU, CU, registers, and bus architecture.',
      'Analyze the computer memory hierarchy and evaluate access speeds, volatility, and storage capacities.',
      'Differentiate input, output, interface ports (serial, parallel, USB, HDMI), and expansion buses.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'Memory Storage Hierarchy Conversion',
        description: 'Standard binary prefixes for computer memory units',
        formula: '1 \\text{ Byte} = 8 \\text{ bits}, \\quad 1 \\text{ KB} = 1024 \\text{ B}, \\quad 1 \\text{ MB} = 1024 \\text{ KB}, \\quad 1 \\text{ GB} = 1024 \\text{ MB}',
      },
      {
        name: 'CPU Clock Frequency',
        description: 'Relationship between clock cycle time and processor frequency',
        formula: 'f = \\frac{1}{T} \\quad (\\text{Hz}, \\text{ MHz}, \\text{ GHz})',
      },
      {
        name: 'System Bus Bandwidth',
        description: 'Maximum theoretical data transfer rate of a computer bus',
        formula: '\\text{Bandwidth} = \\text{Bus Width (bits)} \\times \\text{Bus Frequency (Hz)}',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c01',
    status: 'complete',
  },
  {
    id: 'g11-cs-c02',
    unitNumber: 2,
    title: 'Number System and Conversion, Boolean Logic',
    nepaliTitle: 'सङ्ख्या प्रणाली र रूपान्तरण, बुलियन तर्क',
    curriculumCode: 'CDC-CS11-U02',
    description:
      'Positional and non-positional systems, decimal, binary, octal, hexadecimal conversions, fractional numbers, binary arithmetic, 1s & 2s complement subtraction, Boolean algebra theorems, 7 logic gates, and De Morgan proofs.',
    workingHours: 18,
    theoryMarks: 8,
    mainTopics: [
      {
        code: '2.1',
        title: 'Number System and Conversion',
        summary:
          'Radix definition, types of positional number systems (bases 2, 8, 10, 16), mutual conversions (integral and fractional), binary addition, subtraction, multiplication, and subtraction using 1s and 2s complements.',
      },
      {
        code: '2.2',
        title: 'Logic Function and Boolean Algebra',
        summary:
          'Boolean algebra origin, truth tables, operators (AND, OR, NOT), basic & universal logic gates (AND, OR, NOT, NAND, NOR, XOR, XNOR), duality principle, Boolean theorems, and De Morgan first and second laws with algebraic and truth-table proofs.',
      },
    ],
    learningOutcomes: [
      'Master conversions among decimal, binary, octal, and hexadecimal bases including fractional parts.',
      'Perform binary addition, subtraction, multiplication, and verify calculations.',
      'Execute binary subtraction using 1s complement and 2s complement methods with overflow handling.',
      'Draw standard logic circuit symbols and construct complete truth tables for all 7 logic gates.',
      'Prove Boolean algebraic laws and apply De Morgan theorems to simplify logic expressions.',
      'Demonstrate why NAND and NOR gates are universal logic gates.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'De Morgan First Theorem',
        description: 'Complement of a sum of variables equals the product of their individual complements',
        formula: '\\overline{A + B} = \\bar{A} \\cdot \\bar{B}',
      },
      {
        name: 'De Morgan Second Theorem',
        description: 'Complement of a product of variables equals the sum of their individual complements',
        formula: '\\overline{A \\cdot B} = \\bar{A} + \\bar{B}',
      },
      {
        name: '2s Complement Representation',
        description: 'Two\'s complement equals one\'s complement plus one',
        formula: '\\text{2\'s Comp}(N) = \\text{1\'s Comp}(N) + 1',
      },
      {
        name: 'Radix Polynomial Expansion',
        description: 'Value of an n-digit number in base r',
        formula: 'N_r = \\sum_{i=-m}^{n-1} d_i \\cdot r^i',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c02',
    status: 'complete',
  },
  {
    id: 'g11-cs-c03',
    unitNumber: 3,
    title: 'Computer Software and Operating System',
    nepaliTitle: 'कम्प्युटर सफ्टवेयर र अपरेटिङ सिस्टम',
    curriculumCode: 'CDC-CS11-U03',
    description:
      'Software classification (system, utility, application, packaged, tailored, open-source), OS roles, functions, processing modes, Windows 10 environment & administrative tools, Linux distributions, UNIX architecture, and mobile OS.',
    workingHours: 20,
    theoryMarks: 6,
    mainTopics: [
      {
        code: '3.1',
        title: 'Concept of Software',
        summary:
          'Definition of software, system software (OS, device drivers, translators), utility software, application software (packaged, customized, web, mobile), freeware, shareware, open-source software licenses.',
      },
      {
        code: '3.2',
        title: 'Concept of Operating System',
        summary:
          'Definition, primary roles, functions (process, memory, file, device, security management), classification by user mode (single-user, multi-user) and processing method (batch, multi-programming, time-sharing, real-time, distributed, multiprocessing).',
      },
      {
        code: '3.3',
        title: 'Windows Operating System',
        summary:
          'GUI operating system features, Windows 10 desktop, taskbar, start menu, File Explorer, shortcuts, Control Panel, administrative tools (Disk Management, Task Manager, Event Viewer, Services), security & privacy settings.',
      },
      {
        code: '3.4',
        title: 'Open Source and Mobile Operating System',
        summary:
          'Open-source philosophy, Linux & UNIX introduction, kernel & shell architecture, major Linux distributions (Ubuntu, Fedora, Debian, CentOS, Mint), and mobile operating systems (Android, iOS, KaiOS, HarmonyOS).',
      },
    ],
    learningOutcomes: [
      'Classify software into system, application, and utility tiers with clear operational distinctions.',
      'Explain the fundamental functions of an operating system across hardware resource management.',
      'Differentiate single-user vs multi-user and batch vs multitasking vs real-time operating systems.',
      'Navigate and manage system resources using Windows 10 administrative tools and File Explorer.',
      'Understand the open-source software movement, the GNU GPL license, and UNIX/Linux architecture.',
      'Evaluate mobile operating systems in terms of design, architecture, and application ecosystem.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'UNIX/Linux Architectural Model',
        description: 'Layered hierarchy: Hardware <-> Kernel <-> Shell <-> Utilities/Applications <-> User',
      },
      {
        name: 'OS Memory Management Schemes',
        description: 'Paging, segmentation, and virtual memory paging algorithms (FIFO, LRU)',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c03',
    status: 'complete',
  },
  {
    id: 'g11-cs-c04',
    unitNumber: 4,
    title: 'Application Package',
    nepaliTitle: 'एप्लिकेसन प्याकेज',
    curriculumCode: 'CDC-CS11-U04',
    description:
      'Office productivity suites: Word processor (formatting, mail merge, tables), spreadsheet (cells, formulas, functions, charts, pivot tables), presentation (slide masters, animations, transitions), DBMS fundamentals, and domain-specific tools.',
    workingHours: 24,
    theoryMarks: 6,
    mainTopics: [
      {
        code: '4.1',
        title: 'Introduction to Office Package',
        summary:
          'Overview of office suites; Word Processor (text formatting, paragraph formatting, page setup, header/footer, mail merge); Spreadsheet (worksheets, cell references, math/statistical/logical functions, data sorting & filtering, charts); Presentation (slides, transitions, animations, master slides); DBMS introduction (tables, fields, records, queries).',
      },
      {
        code: '4.2',
        title: 'Introduction to Domain-Specific Tools',
        summary:
          'Specialized software solutions: School management information systems, inventory control systems, payroll management systems, financial accounting software, hotel management systems, weather forecasting systems, and automated reservation systems.',
      },
    ],
    learningOutcomes: [
      'Create and format professional documents in a modern word processor utilizing tables, styles, and mail merge.',
      'Construct automated spreadsheets using relative, absolute, and mixed cell referencing with built-in functions.',
      'Analyze data using Excel formulas (SUM, AVERAGE, IF, COUNTIF, VLOOKUP) and generate appropriate visual charts.',
      'Design engaging slide presentations adhering to visual hierarchy, master slide layouts, and transitions.',
      'Understand relational database concepts (entities, primary keys, relationships, queries).',
      'Identify the operational architecture and benefits of industry-standard domain-specific application packages.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'Spreadsheet Cell Reference Syntax',
        description: 'Relative (A1), Absolute ($A$1), and Mixed ($A1 or A$1) addressing',
        formula: '\\text{Absolute: } \\$A\\$1, \\quad \\text{Mixed: } \\$A1 \\text{ or } A\\$1',
      },
      {
        name: 'Key Excel Functions',
        description: 'Common mathematical, statistical, and logical formulas',
        formula: '\\text{SUM}(R), \\; \\text{AVERAGE}(R), \\; \\text{IF}(cond, true, false), \\; \\text{COUNTIF}(R, crit)',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c04',
    status: 'complete',
  },
  {
    id: 'g11-cs-c05',
    unitNumber: 5,
    title: 'Programming Concepts and Logics',
    nepaliTitle: 'प्रोग्रामिङ अवधारणाहरू र तर्क',
    curriculumCode: 'CDC-CS11-U05',
    description:
      'Programming paradigms, translators (assembler, compiler, interpreter), error types, program design tools (algorithms, flowcharts, pseudocode), character codes (BCD, ASCII, EBCDIC, Unicode), and comprehensive C programming (tokens, data types, I/O, control flow, loops, 1D/2D arrays, strings).',
    workingHours: 40,
    theoryMarks: 12,
    mainTopics: [
      {
        code: '5.1',
        title: 'Programming Concepts & Logics',
        summary:
          'Evolution of programming languages (machine, assembly, high-level, 4GL), language translators, types of programming errors (syntax, runtime, logical), program design tools (algorithms, flowcharts, pseudocode), structured programming control structures, and character representation codes (BCD, ASCII-7/8, EBCDIC, Unicode UTF-8/16).',
      },
      {
        code: '5.2',
        title: 'C Programming Language',
        summary:
          'History & features of C, program structure, preprocessor directives & headers, character set, tokens, identifiers, keywords, data types, variables & constants, format specifiers, operators & expressions, standard I/O (printf, scanf, getchar, putchar, gets, puts), conditional control (if, if-else, nested if, else-if ladder, switch-case), looping (for, while, do-while), jump statements (break, continue, goto), 1D arrays, 2D arrays & matrix arithmetic, string character arrays and string library functions with portable alternatives.',
      },
    ],
    learningOutcomes: [
      'Compare programming language generations and explain compilation, interpretation, and assembly processes.',
      'Develop correct algorithms, pseudocode, and standard ANSI flowcharts for computational problems.',
      'Explain binary character encodings: BCD, ASCII, EBCDIC, and Unicode standards.',
      'Write, compile, debug, and execute standard C programs using modern GCC and VS Code environments.',
      'Utilize fundamental data types, format specifiers, and arithmetic/relational/logical/bitwise operators in C.',
      'Implement branching structures (if-else, switch) and iteration loops (for, while, do-while).',
      'Process one-dimensional and two-dimensional arrays, including matrix addition and transposition.',
      'Manipulate character strings safely using standard C library functions (`strlen`, `strcpy`, `strcat`, `strcmp`).',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'ANSI Flowchart Symbols',
        description: 'Terminal (Oval), Input/Output (Parallelogram), Process (Rectangle), Decision (Diamond), Connector (Circle)',
      },
      {
        name: 'C Data Types & Storage (32/64-bit Systems)',
        description: 'char (1 byte, %c), int (4 bytes, %d), float (4 bytes, %f), double (8 bytes, %lf)',
        formula: '\\text{char: } 8\\text{ bits } [-128, 127], \\quad \\text{int: } 32\\text{ bits } [-2^{31}, 2^{31}-1]',
      },
      {
        name: 'Loop Equivalence in C',
        description: 'Conversion between for-loop and while-loop structures',
        formula: '\\text{for}(init; cond; upd)\\{ body \\} \\iff init; \\text{while}(cond)\\{ body; upd; \\}',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c05',
    status: 'complete',
  },
  {
    id: 'g11-cs-c06',
    unitNumber: 6,
    title: 'Web Technology I',
    nepaliTitle: 'वेब प्रविधि १',
    curriculumCode: 'CDC-CS11-U06',
    description:
      'Web development fundamentals, browsers, search engines, web protocols (HTTP, HTTPS, FTP, DNS), URLs, CMS, HTML structure & tags (headings, formatting, lists, tables, forms, HTML5 audio/video/canvas/svg), and CSS (inline, internal, external).',
    workingHours: 20,
    theoryMarks: 6,
    mainTopics: [
      {
        code: '6.1',
        title: 'Introduction to Web Development',
        summary:
          'History of WWW, Tim Berners-Lee, client-server web architecture, static vs dynamic websites, web development life cycle, web hosting, and domain name concepts.',
      },
      {
        code: '6.2',
        title: 'Web Browsers and Search Engines',
        summary:
          'Browser definition, rendering engines, popular browsers, search engine architecture, crawling, indexing, ranking algorithms, and search optimization.',
      },
      {
        code: '6.3',
        title: 'Internet & Web Technologies',
        summary:
          'Client-side vs server-side technologies, DNS resolution workflow, URL structure (protocol, domain, port, path, query), HTTP vs secure HTTPS (SSL/TLS), and FTP protocol.',
      },
      {
        code: '6.4',
        title: 'Content Management System (CMS)',
        summary:
          'Definition, benefits, core architecture of CMS, comparison with static coding, and popular platforms (WordPress, Joomla, Drupal).',
      },
      {
        code: '6.5',
        title: 'HTML: The Language of the Web',
        summary:
          'HTML document structure (DOCTYPE, html, head, title, body), tag vs element vs attribute, text formatting tags, headings (h1-h6), paragraphs & line breaks, comments, ordered & unordered lists, nested lists, images & attributes, hyperlinks & anchor tags, tables (table, tr, th, td, rowspan, colspan), interactive forms (input, textarea, select, button, GET vs POST), HTML5 semantic layout, media (<audio>, <video>), and graphics (<canvas>, <svg>).',
      },
      {
        code: '6.6',
        title: 'Cascading Style Sheets (CSS)',
        summary:
          'Introduction to CSS, advantages over inline HTML presentation, syntax (selector, property, value), three implementation methods: Inline CSS, Internal/Embedded CSS, and External CSS via <link rel="stylesheet">, CSS color and font styling.',
      },
    ],
    learningOutcomes: [
      'Explain the fundamental client-server architecture of the World Wide Web and DNS lookup workflow.',
      'Differentiate between web browsers, search engines, web servers, and content management systems.',
      'Construct well-formed HTML5 documents complying with W3C standards and semantic structure.',
      'Create multi-column data tables using `rowspan`, `colspan`, headers, and cell formatting.',
      'Build functional web forms with text inputs, radio buttons, checkboxes, dropdowns, and submission methods.',
      'Embed and control multimedia assets including images, audio, video, SVG graphics, and canvas elements.',
      'Apply CSS through inline, internal, and external stylesheets to format typography, colors, and layout.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'Uniform Resource Locator (URL) Syntax',
        description: 'Standard format of a web resource locator',
        formula: '\\text{protocol}://\\text{subdomain}.\\text{domain}.\\text{tld}:\\text{port}/\\text{path}?\\text{query}\\#\\text{fragment}',
      },
      {
        name: 'CSS Rule Structure',
        description: 'Selector, property, and value declaration block',
        formula: '\\text{selector} \\{ \\text{property}: \\text{value}; \\}',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c06',
    status: 'complete',
  },
  {
    id: 'g11-cs-c07',
    unitNumber: 7,
    title: 'Multimedia',
    nepaliTitle: 'मल्टिमिडिया',
    curriculumCode: 'CDC-CS11-U07',
    description:
      'Definition, five core components (text, graphics, audio, video, animation), raster vs vector images, multimedia computer system hardware & software requirements, virtual reality, and applications in education, entertainment, and industry.',
    workingHours: 8,
    theoryMarks: 4,
    mainTopics: [
      {
        code: '7.1',
        title: 'Introduction to Multimedia',
        summary:
          'Origin and definition of multimedia (multi + medium), interactive vs non-interactive multimedia, hypermedia, benefits, and hardware/software requirements of a multimedia computer system.',
      },
      {
        code: '7.2',
        title: 'Components of Multimedia',
        summary:
          'Five fundamental building blocks: Text (fonts, typography), Graphics (bitmaps/raster vs vector, pixel resolution, color depth), Audio (digital audio, sampling rate, audio file formats), Video (frame rate, compression), and Animation (2D, 3D, persistence of vision, frame-by-frame vs morphing).',
      },
      {
        code: '7.3',
        title: 'Applications of Multimedia',
        summary:
          'Practical application fields: Education & e-learning (simulations, CBT), business presentations & marketing, entertainment & gaming, virtual reality (VR) simulations for medicine and aviation, digital publishing, and telecommunication.',
      },
    ],
    learningOutcomes: [
      'Define multimedia and identify essential hardware and software components of a multimedia PC.',
      'Analyze the five media elements: text, graphics, audio, video, and animation.',
      'Compare raster (bitmap) and vector graphics in terms of scalability, file size, and file formats (JPEG, PNG, SVG).',
      'Explain digital audio sampling, frequency response, and common audio codecs.',
      'Describe 2D and 3D computer animation techniques and the principle of persistence of vision.',
      'Identify modern applications of multimedia technology in education, healthcare, and virtual reality simulations.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'Digital Image File Size Calculation',
        description: 'Uncompressed raster image file size based on resolution and color depth',
        formula: '\\text{Size (bytes)} = \\frac{\\text{Width (px)} \\times \\text{Height (px)} \\times \\text{Bit Depth}}{8}',
      },
      {
        name: 'Audio Bitrate Calculation',
        description: 'Data rate of uncompressed PCM digital audio',
        formula: '\\text{Bitrate} = \\text{Sampling Rate (Hz)} \\times \\text{Bit Depth} \\times \\text{Channels}',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c07',
    status: 'complete',
  },
  {
    id: 'g11-cs-c08',
    unitNumber: 8,
    title: 'Information Security and Cyber Law',
    nepaliTitle: 'सूचना सुरक्षा र साइबर कानुन',
    curriculumCode: 'CDC-CS11-U08',
    description:
      'Digital society, computer ethics, CIA triad, cybercrimes, malware classifications, spam, cyber hygiene, intellectual property rights (copyright, patents, trademarks), digital signatures, Nepal Electronic Transaction Act 2063, and National ICT Policy 2072.',
    workingHours: 10,
    theoryMarks: 4,
    mainTopics: [
      {
        code: '8.1',
        title: 'Digital Society and Computer Ethics',
        summary:
          'Concept of digital society, digital citizenship, digital footprint, netiquette, definition of computer ethics, Ten Commandments of Computer Ethics by the Computer Ethics Institute.',
      },
      {
        code: '8.2',
        title: 'Concept of Information Security',
        summary:
          'Meaning of information security, CIA triad (Confidentiality, Integrity, Availability), security threats, authentication, authorization, and accounting (AAA).',
      },
      {
        code: '8.3',
        title: 'Concept of Cybercrime',
        summary:
          'Definition of cybercrime / computer crime, hacking vs cracking, unauthorized access, identity theft, cyberstalking, phishing, cyber bullying, ATM/banking fraud, and cyber terrorism.',
      },
      {
        code: '8.4',
        title: 'Malicious Software and Spam',
        summary:
          'Malware types: Computer viruses, worms, Trojan horses, ransomware, spyware, adware, keyloggers; symptoms of malware infection; Spam e-mail, phishing tactics, and preventive measures.',
      },
      {
        code: '8.5',
        title: 'Protection from Cybercrime',
        summary:
          'Cyber security safeguards: Strong password guidelines, multi-factor authentication (MFA), antivirus software, firewall operation, data backup strategies (3-2-1 rule), software updating, and social engineering awareness.',
      },
      {
        code: '8.6',
        title: 'Intellectual Property Right (IPR)',
        summary:
          'Concept of intellectual property, copyright (literary/artistic/software works), patents (inventions), trademarks (brand logos/names), trade secrets, software piracy, and digital licensing.',
      },
      {
        code: '8.7',
        title: 'Concept of Digital Signature',
        summary:
          'Definition of digital signature, public key infrastructure (PKI), asymmetric cryptography (public key and private key), hash functions (SHA-256), non-repudiation, and verification process.',
      },
      {
        code: '8.8',
        title: 'Concept of Cyber Law in Nepal',
        summary:
          'Background and necessity of cyber law in Nepal; Electronic Transaction Act (ETA) 2063 (2006 AD); key provisions, legal recognition of electronic records and digital signatures, offenses and prescribed punishments (Section 44–59), and Cyber Tribunal.',
      },
      {
        code: '8.9',
        title: 'ICT Policy in Nepal',
        summary:
          'National Information and Communication Technology (ICT) Policy 2072 (2015 AD); vision, mission, strategic goals, institutional arrangements (Steering Committee chaired by the Minister of ICT), and role in digital transformation.',
      },
    ],
    learningOutcomes: [
      'Explain the ethical principles of digital citizenship and the Ten Commandments of Computer Ethics.',
      'Analyze the CIA triad (Confidentiality, Integrity, Availability) in information security design.',
      'Differentiate between hacking and cracking and categorize common cyber threats.',
      'Distinguish among malware types: viruses, worms, Trojan horses, ransomware, spyware, and keyloggers.',
      'Implement robust personal cybersecurity defenses: strong passwords, 2FA, firewalls, and regular backups.',
      'Explain Intellectual Property Rights (Copyright, Patents, Trademarks) and legal remedies against software piracy.',
      'Demonstrate how asymmetric public-key cryptography and hashing secure digital signatures.',
      'Analyze the Electronic Transaction Act (ETA) 2063 of Nepal, its penal provisions, and the National ICT Policy 2072.',
    ],
    keyFormulasAndConcepts: [
      {
        name: 'The CIA Security Triad',
        description: 'Confidentiality (privacy), Integrity (accuracy/trust), Availability (accessibility)',
      },
      {
        name: 'Asymmetric Cryptography Workflow',
        description: 'Encryption with recipient\'s public key, decryption with recipient\'s private key; Digital signature signed with sender\'s private key, verified with sender\'s public key',
      },
      {
        name: 'ETA 2063 Penal Code Examples',
        description: 'Hacking/data tampering: Up to 3 years imprisonment or fine up to NPR 200,000 or both (Section 44-46)',
      },
    ],
    route: '/subjects/g11-sci-cs/chapters/g11-cs-c08',
    status: 'complete',
  },
];

export const GRADE11_COMPUTER_CHAPTERS: Chapter[] = GRADE11_COMPUTER_UNITS_META.map((meta) => ({
  id: meta.id,
  subjectId: 'g11-sci-cs',
  number: meta.unitNumber,
  title: meta.title,
  nepaliTitle: meta.nepaliTitle,
  description: meta.description,
  topics: meta.mainTopics.map((t) => `${t.code} ${t.title}`),
  keyFormulas: meta.keyFormulasAndConcepts.map((k) => ({
    name: k.name,
    latex: k.formula || '',
    note: k.description,
  })),
  estimatedStudyTimeMinutes: meta.workingHours * 45,
  examWeightageMarks: meta.theoryMarks,
}));

export function getGrade11ComputerUnitMeta(unitNumber: number): Grade11ComputerUnitMeta | undefined {
  return GRADE11_COMPUTER_UNITS_META.find((u) => u.unitNumber === unitNumber);
}

export function getGrade11ComputerChapterId(unitNumber: number): string {
  return `g11-cs-c0${unitNumber}`;
}
