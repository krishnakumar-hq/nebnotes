// Grade 11 Computer Science Unit 4: Application Package Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

import {
  ComputerSection,
  ComputerWorkedExample,
  ComputerMcq,
  ComputerWrittenQuestion,
} from './computerUnit1Learning';

export const COMPUTER_UNIT4_METADATA = {
  unitNumber: 4,
  title: 'Application Package',
  nepaliTitle: 'एप्लिकेसन प्याकेज',
  curriculumCode: 'CDC-CS11-U04',
  description:
    'Comprehensive study of office productivity suites: Word processor (formatting, mail merge, tables, proofing), spreadsheet (worksheets, cell references, formulas, functions, charts, pivot tables), presentation software (slides, views, transitions, animations, master slides), database management fundamentals (tables, records, keys), and domain-specific tools (school, inventory, payroll, accounting, hotel, reservation, weather systems).',
  workingHours: 24,
  theoryMarks: 6,
};

export const COMPUTER_UNIT4_NOTES: ComputerSection[] = [
  {
    id: 'u04-sec-4-1',
    sectionNumber: '4.1',
    title: 'Introduction to Office Package',
    learningOutcomes: [
      'Define an office package and outline its core software applications.',
      'Master word processor operations: text/paragraph formatting, page setup, tables, and mail merge.',
      'Construct automated spreadsheets using relative, absolute, and mixed cell referencing.',
      'Apply built-in spreadsheet formulas (SUM, AVERAGE, IF, COUNTIF, MAX, MIN) and generate charts.',
      'Design professional presentations utilizing master slides, slide transitions, and animations.',
      'Explain basic relational database concepts (DBMS, tables, records, fields, primary keys).',
    ],
    visualId: 'office-package-overview',
    summary:
      'An office package integrates word processing, spreadsheet modeling, presentation graphics, and database management. This section covers Word, Excel, PowerPoint, and Access operations.',
    content: `
### 4.1.1 Word Processor (Microsoft Word)

**Word Processor:** An application software package specifically designed for the creation, editing, formatting, proofreading, illustration, and printing of electronic text documents.

#### Key Interface Elements of MS Word
* **Title Bar:** Displays the current active document name and window control buttons (Minimize, Maximize/Restore, Close).
* **Quick Access Toolbar:** Customizable shortcut icons for frequently executed commands (Save, Undo, Redo).
* **Ribbon:** The command bar organizing features into logical Tabs (Home, Insert, Page Layout, References, Mailings, Review, View) and functional Groups.
* **Status Bar:** Bottom bar showing current page number, total word count, language dictionary, view shortcuts, and zoom slider.

#### Document Formatting Features
1. **Text (Character) Formatting:**
   * *Font Attributes:* Font Family (e.g., Calibri, Times New Roman), Font Size (ranging from 1 to 1638 pt; standard dropdown 8–72 pt).
   * *Styles & Effects:* Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), Strikethrough, Subscript ($X_2$), Superscript ($X^2$).
   * *Case Conversion:* Sentence case, lowercase, UPPERCASE, Capitalize Each Word, tOGGLE cASE.
   * *Color & Highlight:* Font color palettes and background text highlighter.
2. **Paragraph Formatting:**
   * *Alignment:* Align Left (Ctrl+L), Center (Ctrl+E), Align Right (Ctrl+R), and Justified (Ctrl+J - smooth left and right margins).
   * *Line & Paragraph Spacing:* Setting inter-line spacing (1.0, 1.15, 1.5, 2.0) and spacing before/after paragraphs.
   * *Lists:* Bulleted lists, Numbered lists, and Multi-level outline numbering.
   * *Indentation:* Left indent, right indent, first-line indent, and hanging indent.
3. **Page Setup & Layout:**
   * *Margins:* Top, bottom, left, and right page borders (Normal, Narrow, Moderate, Custom).
   * *Orientation:* **Portrait** (vertical height greater than width) vs **Landscape** (horizontal width greater than height).
   * *Paper Size:* A4 ($210 \\times 297\\text{ mm}$), Letter ($8.5 \\times 11\\text{ in}$), Legal.
   * *Columns:* Splitting text into multi-column newspaper layouts.
   * *Headers, Footers & Page Numbers:* Repeating content placed in top/bottom page margins.
4. **Tables in Word:**
   * Inserting grid tables composed of rows and columns.
   * Merging cells (combining adjacent cells) and splitting cells.
   * Customizing table border styles, shading, and cell text alignment.
5. **Mail Merge:**
   * **Definition:** A powerful automation feature that merges a master template document with a structured recipient database to produce personalized letters, envelopes, or certificates in bulk.
   * **Three Core Components:**
     1. *Main Document:* The master template containing static common text and merge field placeholders (e.g., \`«First_Name»\`, \`«Address»\`).
     2. *Data Source:* The structured database, spreadsheet, or table containing recipient records.
     3. *Merged Document:* The generated output collection containing individualized letters.
6. **Proofing & Reference Tools:**
   * *Spelling and Grammar Check (F7):* Scans text against language dictionaries; marks suspected spelling errors with a **red wavy underline** and grammar errors with a **blue wavy underline**.
   * *Thesaurus (Shift+F7):* Built-in dictionary providing synonyms and antonyms.

---

### 4.1.2 Spreadsheet (Microsoft Excel)

**Spreadsheet:** An interactive computerized data grid software consisting of intersecting rows and columns used to organize, calculate, analyze, manipulate, and visually chart numeric data.

#### Workbook vs Worksheet Architecture
* **Workbook:** An Excel document file (extension \`.xlsx\`) containing one or more individual worksheets.
* **Worksheet:** A single grid page. In MS Excel 2010 onwards, each worksheet contains exactly:
  * **$1,048,576$ Rows** (numbered numerically: $1, 2, 3, \\dots, 1048576$).
  * **$16,384$ Columns** (lettered alphabetically: $\\text{A}, \\text{B}, \\dots, \\text{Z}, \\text{AA}, \\dots, \\text{XFD}$).
* **Cell:** The fundamental intersection box of a row and column. Identified by a unique **Cell Address** (e.g., \`B4\` refers to Column B, Row 4).
* **Active Cell:** The currently highlighted cell ready to accept data or formula input, marked by a heavy border.
* **Name Box:** Displays the address of the active cell or named range.
* **Formula Bar:** Displays the underlying mathematical formula or text contents of the active cell.

#### Cell Referencing Modes
1. **Relative Reference (e.g., \`A1\`):** Cell references adjust automatically relative to position when copied across rows or columns (e.g., copying \`=A1+B1\` down one row becomes \`=A2+B2\`).
2. **Absolute Reference (e.g., \`$A$1\`):** Both column and row are locked using dollar signs ($). The reference remains fixed when copied elsewhere.
3. **Mixed Reference (e.g., \`$A1\` or \`A$1\`):** Either the column is locked (\`$A1\`) or the row is locked (\`A$1\`).

#### Essential Built-in Excel Functions

| Function Category | Function Syntax | Description & Example |
|---|---|---|
| **Mathematical** | \`=SUM(A1:A10)\` | Computes arithmetic sum of all numbers in cell range \`A1:A10\` |
| | \`=PRODUCT(B1, B2)\` | Multiplies specified numbers or ranges |
| | \`=MOD(number, divisor)\`| Returns the remainder after numerical division |
| | \`=ROUND(number, digits)\`| Rounds a number to a specified number of decimal digits |
| **Statistical** | \`=AVERAGE(C1:C20)\` | Computes arithmetic mean of the specified numerical range |
| | \`=COUNT(range)\` | Counts cells containing numeric entries |
| | \`=COUNTA(range)\` | Counts non-empty cells (both text and numbers) |
| | \`=COUNTIF(range, criteria)\` | Counts cells meeting specific condition (e.g., \`=COUNTIF(D1:D50, ">=40")\`) |
| | \`=MAX(range)\` / \`=MIN(range)\` | Identifies highest and lowest numerical values |
| **Logical** | \`=IF(condition, true_val, false_val)\` | Evaluates logical test (e.g., \`=IF(E2>=40, "Pass", "Fail")\`) |
| | \`=AND(cond1, cond2)\` | Returns TRUE only if all arguments evaluate to TRUE |
| | \`=OR(cond1, cond2)\` | Returns TRUE if at least one argument evaluates to TRUE |

#### Data Analysis and Visualization
* **Sorting:** Rearranging table records in alphabetical or numerical sequence (Ascending A-Z / 0-9, or Descending Z-A / 9-0).
* **Filtering (AutoFilter):** Temporarily hiding rows that do not meet specified criteria, displaying only relevant data subsets.
* **Charts (Graphs):** Visual graphical representations of numeric series:
  * *Column / Bar Chart:* Comparing distinct discrete categories.
  * *Line Chart:* Displaying continuous trends over time.
  * *Pie Chart:* Showing proportional contributions of parts to a whole (single data series).
* **Pivot Table & Pivot Chart:** Interactive reporting tools that rapidly summarize, aggregate, cross-tabulate, and explore large multidimensional data sets.
* **Freeze Panes:** Locks top header rows or left columns on screen so they remain visible while scrolling through long worksheets.
* **AutoFill Handle:** The small green square at the bottom-right corner of an active cell used to drag and copy formulas or generate sequences (dates, numbers).

---

### 4.1.3 Presentation Software (Microsoft PowerPoint)

**Presentation Software:** An application program designed to create dynamic, visual sequences of slides combining text, graphics, charts, audio, and video for public speaking, lectures, and business pitches.

#### Core Elements
* **Slide:** A single visual page in an electronic slide deck.
* **Placeholder:** Designated dashed-border rectangular boxes on a slide layout that hold text headings, body bullet points, images, or tables.
* **Slide Views:**
  1. *Normal View:* Primary editing view displaying the active slide canvas, left thumbnail pane, and bottom speaker notes.
  2. *Slide Sorter View:* Thumbnail grid of all slides, optimized for rearranging, deleting, and timing slides.
  3. *Notes Page View:* Displays slide thumbnail alongside full speaker notes.
  4. *Slide Show View (F5):* Full-screen presentation mode delivering animations and transitions to an audience.
* **Slide Transition:** The visual effect that occurs when transitioning from one slide to the next during a slideshow (e.g., Fade, Push, Wipe).
* **Animation:** Dynamic motion effects applied to individual text elements, images, or shapes within a single slide:
  * *Entrance Effects:* How an object enters the slide (e.g., Fly In).
  * *Emphasis Effects:* Drawing attention to an object on screen (e.g., Pulse, Spin).
  * *Exit Effects:* How an object departs from the slide.
  * *Motion Paths:* Directing an object along a custom trajectory.
* **Slide Master:** The overarching template slide that defines universal font styles, background graphics, logos, header/footer text, and color palettes across every slide in the presentation.

---

### 4.1.4 Database Management System (DBMS) Concepts

**Database:** An organized collection of logically related, structured data stored electronically.
**DBMS:** Software managing the creation, storage, querying, update, and administrative security of databases (e.g., Microsoft Access, MySQL).

* **Tables:** The foundational storage object composed of horizontal **Records (Rows / Tuples)** and vertical **Fields (Columns / Attributes)**.
* **Field / Attribute:** A single characteristic of an entity (e.g., \`StudentID\`, \`FullName\`, \`DateOfBirth\`).
* **Record / Tuple:** A complete set of fields describing one single entity (e.g., all data for one student).
* **Primary Key:** A field (or combination of fields) that uniquely identifies each record in a database table without duplication (e.g., \`RollNo\` or \`CitizenshipNumber\`).
`,
  },
  {
    id: 'u04-sec-4-2',
    sectionNumber: '4.2',
    title: 'Introduction to Domain-Specific Tools',
    learningOutcomes: [
      'Define domain-specific software tools and explain their advantages over generic software.',
      'Analyze seven major industry systems: school management, inventory, payroll, accounting, hotel, reservation, and weather forecasting.',
    ],
    visualId: 'domain-specific-tools-diagram',
    summary:
      'Domain-specific software applications are customized to address the operational workflows of distinct industries. This section surveys school management, inventory, payroll, accounting, hotel, reservation, and meteorological systems.',
    content: `
### 4.2.1 Concept and Benefits of Domain-Specific Tools

**Domain-Specific Tool:** A specialized software application engineered and customized to automate the unique operational workflows, rules, data structures, and legal compliance mandates of a specific professional field or industry domain.

#### Major Advantages
* **Optimized Workflows:** Replaces generic office spreadsheets with custom interfaces tailored to industry workflows.
* **Data Integrity & Automation:** Built-in validation rules prevent erroneous entries (e.g., preventing duplicate admission IDs).
* **Comprehensive Reporting:** Automatically generates standard regulatory audits, tax reports, and operational summaries.

---

### 4.2.2 Seven Major Domain-Specific Software Systems

#### 1. School Management Information System (SMIS)
Automates academic, administrative, and financial functions within educational institutions:
* Student admission registration and biographical record archiving.
* Daily automated attendance tracking (RFID, biometrics, mobile app).
* Examination management: marks entry, grade point average (GPA) computation according to CDC grading rubrics, and automated report card publishing.
* Tuition fee billing, fine calculation, receipt generation, and parent communication SMS portals.

#### 2. Inventory Control System
Oversees the ordering, warehousing, tracking, and dispatching of commercial physical stock:
* Real-time monitoring of stock levels across multiple warehouses.
* Barcode and QR-code scanning during receiving and checkout.
* Automated **Reorder Point (ROP)** alerts when stock reaches safety minimums, generating purchase orders to prevent stock-outs.
* Valuation of inventory using FIFO (First-In, First-Out) or Weighted Average methods.

#### 3. Payroll Management System
Automates employee compensation calculations, tax withholdings, and salary disbursements:
* Time and attendance tracking integrated with biometric clock-in sensors.
* Computing gross salary, overtime wages, allowances (dearness, medical, conveyance).
* Statutory deductions: Provident Fund (PF), Citizen Investment Trust (CIT), Social Security Fund (SSF), and personal income tax brackets according to Nepal government Inland Revenue Department guidelines.
* Automated net salary direct deposit bank transfers and electronic payslip generation.

#### 4. Financial Accounting System
Maintains commercial bookkeeping and financial accounting records (e.g., Tally, QuickBooks):
* Recording double-entry transactions via Journal Vouchers.
* Automatic posting to Subsidiary Books, Cash Books, and General Ledgers.
* Generating Trial Balances, Profit & Loss Statements, Balance Sheets, and Cash Flow Statements.
* Tax compliance: Value Added Tax (VAT) ledgers, Tax Deducted at Source (TDS) schedules.

#### 5. Hotel Management System (Property Management System - PMS)
Coordinates daily hospitality workflows:
* Room inventory status: Vacant, Occupied, Reserved, Dirty/Maintenance.
* Guest reservations, check-in registration, key-card encoding, and check-out.
* Point of Sale (POS) integration: routing restaurant, laundry, and minibar charges directly to the guest's consolidated room folio.

#### 6. Weather Forecasting System
Acquires and models meteorological data:
* Ingests real-time physical variables: atmospheric pressure, humidity, wind velocity, temperature, and Doppler radar feeds.
* High-performance supercomputer modeling executing numerical weather prediction (NWP) atmospheric equations.
* Generates localized rainfall alerts, storm tracking, and aviation flight briefings.

#### 7. Automated Reservation System (Computerized Reservation System - CRS / GDS)
Centralized global booking systems utilized by airlines, railways, and bus operators:
* Real-time seat inventory management preventing double-booking across thousands of travel agencies simultaneously.
* Passenger Name Record (PNR) creation, e-ticketing, payment gateway integration, and automated cancellation/refund processing.
`,
  },
];

export const COMPUTER_UNIT4_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u04-ex-01',
    title: 'Spreadsheet Calculation: Student Examination Grading and Conditional IF',
    problem:
      'A teacher enters marks for five subjects (English, Nepali, Physics, Chemistry, Computer) in columns B through F for row 2. Construct the exact Excel formulas to calculate: (1) Total Marks, (2) Percentage (out of 500), (3) Result ("Pass" if all subjects are >= 40, else "Fail"), and (4) Grade ("Distinction" if Percentage >= 75, "First Division" if >= 60, "Second Division" if >= 45, else "Third Division").',
    given: {
      'Subject Marks Range': 'B2:F2',
      'Maximum Marks': '500',
      'Pass Mark per Subject': '40',
    },
    required: 'Excel formula strings for Total, Percentage, Result, and Grade',
    steps: [
      'Step 1: Total Marks Formula in Cell G2: `=SUM(B2:F2)`',
      'Step 2: Percentage Formula in Cell H2: `=(G2/500)*100` or `=G2/5`',
      'Step 3: Pass/Fail Result Formula in Cell I2 using logical AND: `=IF(AND(B2>=40, C2>=40, D2>=40, E2>=40, F2>=40), "Pass", "Fail")`',
      'Step 4: Nested IF Division Grade in Cell J2: `=IF(I2="Fail", "Fail", IF(H2>=75, "Distinction", IF(H2>=60, "First Division", IF(H2>=45, "Second Division", "Third Division"))))`',
    ],
    result: 'Formulas: =SUM(B2:F2), =G2/5, =IF(AND(...), "Pass", "Fail"), =IF(...)',
    explanation:
      'Combining mathematical functions (`SUM`) with logical conditionals (`AND`, `IF`) allows spreadsheets to automate complex academic reporting workflows.',
  },
  {
    id: 'u04-ex-02',
    title: 'Payroll Calculation: Gross Salary, Tax Withholding, and Net Pay',
    problem:
      'An employee has a Basic Salary of NPR 50,000 in cell C4. Dearness Allowance is 15% of basic salary, Provident Fund (PF) deduction is 10% of basic salary, and Income Tax is 1% of basic salary. Formulate the Excel formulas to determine: (1) Dearness Allowance in D4, (2) Gross Salary in E4, (3) Total Deductions in F4, and (4) Net Salary in G4.',
    given: {
      'Basic Salary (Cell C4)': 'NPR 50,000',
      'Dearness Allowance Rate': '15%',
      'Provident Fund Rate': '10%',
      'Tax Withholding Rate': '1%',
    },
    required: 'Excel cell formulas for D4, E4, F4, G4',
    steps: [
      'Step 1: Dearness Allowance in D4: `=C4 * 0.15` (evaluates to NPR 7,500)',
      'Step 2: Gross Salary in E4: `=C4 + D4` (evaluates to NPR 57,500)',
      'Step 3: Total Deductions in F4: `=(C4 * 0.10) + (C4 * 0.01)` or `=C4 * 0.11` (evaluates to NPR 5,500)',
      'Step 4: Net Salary in G4: `=E4 - F4` (evaluates to NPR 52,000)',
    ],
    result: 'D4: =C4*0.15; E4: =C4+D4; F4: =C4*0.11; G4: =E4-F4 (Net: NPR 52,000)',
    explanation:
      'Using cell references ensures that modifying the basic salary in cell C4 dynamically recalculates all allowances, gross amounts, deductions, and take-home pay.',
  },
];

export const COMPUTER_UNIT4_MCQS: ComputerMcq[] = [
  {
    id: 'u04-mcq-01',
    questionNumber: 1,
    question: 'What is the default file extension for documents saved in Microsoft Word 2010 and newer?',
    choices: ['.doc', '.docx', '.txt', '.rtf'],
    correctIndex: 1,
    explanation:
      'Microsoft Word 2007 onwards uses the OpenXML compressed archive format with the default file extension .docx.',
  },
  {
    id: 'u04-mcq-02',
    questionNumber: 2,
    question: 'How many total rows are available in an Excel 2010 worksheet?',
    choices: ['65,536', '256', '1,048,576', '16,384'],
    correctIndex: 2,
    explanation:
      'Modern Excel worksheets contain exactly 1,048,576 rows (numbered 1 to 1048576) and 16,384 columns (A to XFD).',
  },
  {
    id: 'u04-mcq-03',
    questionNumber: 3,
    question: 'What does a red wavy underline beneath a word indicate in MS Word?',
    choices: ['Grammar error', 'Potential spelling error', 'Hyperlink', 'Tracked revision'],
    correctIndex: 1,
    explanation:
      'In Word proofing, a red wavy underline indicates a potential spelling error, whereas a blue wavy underline indicates a grammatical inconsistency.',
  },
  {
    id: 'u04-mcq-04',
    questionNumber: 4,
    question: 'Which Excel cell reference format represents an absolute reference where both row and column are locked?',
    choices: ['A1', '$A1', 'A$1', '$A$1'],
    correctIndex: 3,
    explanation:
      'Preceding both the column letter and row number with a dollar sign ($A$1) creates an absolute reference that does not change when copied.',
  },
  {
    id: 'u04-mcq-05',
    questionNumber: 5,
    question: 'Which presentation view displays all slides as a grid of thumbnails, optimized for reordering and timing slides?',
    choices: ['Normal View', 'Slide Sorter View', 'Notes Page View', 'Reading View'],
    correctIndex: 1,
    explanation:
      'Slide Sorter View presents a thumbnail grid of all slides, allowing easy drag-and-drop reorganization and transition management.',
  },
  {
    id: 'u04-mcq-06',
    questionNumber: 6,
    question: 'In Microsoft PowerPoint, what is the master template slide that controls styles, fonts, and background layouts across all slides called?',
    choices: ['First Slide', 'Slide Master', 'Title Slide', 'Design Slide'],
    correctIndex: 1,
    explanation:
      'The Slide Master acts as the universal hierarchy template governing formatting, color palettes, and logos across every slide.',
  },
  {
    id: 'u04-mcq-07',
    questionNumber: 7,
    question: 'Which feature in Microsoft Word merges a master letter template with a database to produce customized letters in bulk?',
    choices: ['Macro', 'Mail Merge', 'AutoCorrect', 'Thesaurus'],
    correctIndex: 1,
    explanation:
      'Mail Merge combines a main document with a structured recipient data source to generate personalized letters, envelopes, and certificates.',
  },
  {
    id: 'u04-mcq-08',
    questionNumber: 8,
    question: 'Which keyboard shortcut starts a full-screen slideshow presentation from the first slide in PowerPoint?',
    choices: ['F1', 'F5', 'Shift + F5', 'Ctrl + S'],
    correctIndex: 1,
    explanation:
      'Pressing F5 launches the slide show from the very first slide; Shift + F5 starts the show from the currently active slide.',
  },
  {
    id: 'u04-mcq-09',
    questionNumber: 9,
    question: 'In a relational database table, what is a horizontal row containing all data for a single entity termed?',
    choices: ['Field', 'Attribute', 'Record (Tuple)', 'Key'],
    correctIndex: 2,
    explanation:
      'A row in a relational database represents a Record (or Tuple), containing all attribute data describing a single entity.',
  },
  {
    id: 'u04-mcq-10',
    questionNumber: 10,
    question: 'Which domain-specific tool tracks inventory levels, automatically generating purchase orders when stock hits safety thresholds?',
    choices: [
      'School Management System',
      'Inventory Control System',
      'Weather Forecasting System',
      'Payroll System',
    ],
    correctIndex: 1,
    explanation:
      'An Inventory Control System tracks product stocks, monitoring Reorder Points (ROP) to automate replenishments.',
  },
];

export const COMPUTER_UNIT4_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // 1. Very short questions answer (p. 241 complete set a-ac)
  {
    id: 'u04-vsq-01',
    questionNumber: 1,
    category: 'very-short',
    title: 'Very Short Answer Questions — Part 1 (Questions a to o)',
    prompt: 'Provide concise, technically precise answers to the textbook questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is the default extension of MS-Word 2010?',
        answer:
          '**Default Extension:** The default file extension for Microsoft Word 2010 is **.docx**.',
      },
      {
        label: 'b',
        prompt: 'List the packages available in Microsoft Office.',
        answer:
          '**MS Office Applications:** MS Word (word processor), MS Excel (spreadsheet), MS PowerPoint (presentation), MS Access (relational database), MS Outlook (email client), and MS OneNote (digital notes).',
      },
      {
        label: 'c',
        prompt: 'Give some examples of Word Processing packages.',
        answer:
          '**Word Processing Packages:** Microsoft Word, LibreOffice Writer, Google Docs, Apple Pages, and Corel WordPerfect.',
      },
      {
        label: 'd',
        prompt: 'What does a blue "wavy" underline appearing under a word mean?',
        answer:
          '**Blue Wavy Underline:** Indicates a grammatical error, formatting inconsistency, or context-specific spelling discrepancy in MS Word.',
      },
      {
        label: 'e',
        prompt: 'What is the smallest and largest available font size on the formatting toolbar dropdown?',
        answer:
          '**Font Size Range:** The standard formatting dropdown ranges from **8 pt** (smallest) to **72 pt** (largest), though users can type sizes manually from 1 pt to 1638 pt.',
      },
      {
        label: 'f',
        prompt: 'What shortcut key is used to align text to the center?',
        answer:
          '**Center Alignment Shortcut:** **Ctrl + E**.',
      },
      {
        label: 'g',
        prompt: 'What is the main feature of the Thesaurus in MS Word?',
        answer:
          '**Thesaurus:** Provides a built-in lexical dictionary that suggests synonyms (words with similar meanings) and antonyms to enrich document vocabulary.',
      },
      {
        label: 'h',
        prompt: 'In which view are headers and footers visible in MS Word?',
        answer:
          '**Visibility:** In **Print Layout View** and **Print Preview**.',
      },
      {
        label: 'i',
        prompt: 'What do we call the process of removing unwanted outer parts of an image?',
        answer:
          '**Cropping:** The process of cutting away unwanted outer perimeter portions of an image.',
      },
      {
        label: 'j',
        prompt: 'Where can you find the Draw Table tool button?',
        answer:
          '**Location:** Under the **Insert** tab on the Ribbon, within the **Table** dropdown menu.',
      },
      {
        label: 'k',
        prompt: 'List some data formats available in MS-Excel.',
        answer:
          '**Excel Data Formats:** General, Number, Currency, Accounting, Short Date, Long Date, Time, Percentage, Fraction, Scientific, and Text.',
      },
      {
        label: 'l',
        prompt: 'How can you sum up rows and columns quickly in an Excel sheet?',
        answer:
          '**Quick Sum:** Using the **AutoSum** button on the Ribbon (Home or Formulas tab) or the keyboard shortcut **Alt + =**.',
      },
      {
        label: 'm',
        prompt: 'How can you wrap text within an Excel cell?',
        answer:
          '**Wrap Text:** Select the target cell, navigate to the **Home** tab, and click the **Wrap Text** button in the Alignment group.',
      },
      {
        label: 'n',
        prompt: 'What is the use of the NameBox in MS-Excel?',
        answer:
          '**Name Box:** Displays the address of the currently selected active cell or named range and allows rapid navigation by typing a target cell coordinate.',
      },
      {
        label: 'o',
        prompt: 'What is Freeze Panes in MS-Excel?',
        answer:
          '**Freeze Panes:** A display feature that locks specific rows (such as header rows) or columns on screen so they remain visible while scrolling through long worksheets.',
      },
    ],
  },
  {
    id: 'u04-vsq-02',
    questionNumber: 2,
    category: 'very-short',
    title: 'Very Short Answer Questions — Part 2 (Questions p to ac)',
    prompt: 'Provide concise, technically precise answers to the textbook questions:',
    subparts: [
      {
        label: 'p',
        prompt: 'Which function in Excel tells how many numeric entries are there?',
        answer:
          '**COUNT Function:** The `=COUNT(range)` function counts the total number of cells within a specified range that contain numeric values.',
      },
      {
        label: 'q',
        prompt: 'How many rows and columns are there in MS-Excel 2010?',
        answer:
          '**Worksheet Dimensions:** Exactly **1,048,576 rows** and **16,384 columns** (from column A to XFD).',
      },
      {
        label: 'r',
        prompt: 'What type of chart is good for a single series of data?',
        answer:
          '**Pie Chart:** A Pie Chart is ideal for visualizing a single data series, displaying the proportional contribution of each component to a 100% whole.',
      },
      {
        label: 's',
        prompt: 'What is "Format Painter" used for?',
        answer:
          '**Format Painter:** Copies formatting attributes (font, size, color, borders) from one selected text block or cell and applies them to another.',
      },
      {
        label: 't',
        prompt: 'What is the order of operations used when evaluating formulas in Excel?',
        answer:
          '**Order of Operations (BODMAS / PEMDAS):** Parentheses `()`, Exponents `^`, Multiplication `*` and Division `/` (left to right), followed by Addition `+` and Subtraction `-` (left to right).',
      },
      {
        label: 'u',
        prompt: 'What are wildcard characters in Excel?',
        answer:
          '**Wildcard Characters:** Special symbols used in search criteria: the question mark `?` (represents any single character) and the asterisk `*` (represents any sequence of characters).',
      },
      {
        label: 'v',
        prompt: 'What is a Fill Handle?',
        answer:
          '**Fill Handle:** The small solid green square at the bottom-right corner of an active Excel cell used to drag and auto-fill sequential numbers, dates, or formulas.',
      },
      {
        label: 'w',
        prompt: 'What is the purpose of the Quick Access Toolbar?',
        answer:
          '**Quick Access Toolbar:** Provides one-click access to essential commands (Save, Undo, Redo, Print Preview) regardless of which Ribbon tab is currently active.',
      },
      {
        label: 'x',
        prompt: 'What is the purpose of the Slides Tab?',
        answer:
          '**Slides Tab:** Displays thumbnail previews of all slides in the presentation along the left pane, allowing quick navigation and reordering.',
      },
      {
        label: 'y',
        prompt: 'What are Placeholders in PowerPoint?',
        answer:
          '**Placeholders:** Designated dashed-border boxes on slide layouts that hold content elements like titles, body text, tables, charts, SmartArt, and pictures.',
      },
      {
        label: 'z',
        prompt: 'What is the shortcut key for the last action performed and to move the mouse insertion point to the next panel in PowerPoint 2010?',
        answer:
          '**Shortcut Keys:** **F4** repeats the last formatting action; **F6** cycles clockwise between screen panes.',
      },
      {
        label: 'aa',
        prompt: 'Which view helps to rearrange slides easily and quickly?',
        answer:
          '**Slide Sorter View:** Displays all slides as a grid of thumbnails, allowing easy drag-and-drop reorganization.',
      },
      {
        label: 'ab',
        prompt: 'What is a slide transition?',
        answer:
          '**Slide Transition:** The dynamic visual animation effect that occurs when transitioning from one slide to the next during a slideshow.',
      },
      {
        label: 'ac',
        prompt: 'What does "apply design template" do?',
        answer:
          '**Apply Design Template:** Applies a unified theme comprising coordinated background graphics, typography, color palettes, and bullet formatting across all slides.',
      },
    ],
  },

  // 2. Short questions answer (p. 242 complete set a-ag)
  {
    id: 'u04-sq-01',
    questionNumber: 3,
    category: 'short',
    title: 'Short Answer Questions on Word Processing (Questions a to m)',
    prompt: 'Provide complete, structured answers with explanations:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is a word processor? Write its features.',
        answer:
          '**Word Processor:** Software designed for typing, editing, formatting, and printing text documents.\n\n' +
          '**Features:** WYSIWYG display, spell-checking, rich typography, mail merge, table formatting, and export to PDF.',
      },
      {
        label: 'b',
        prompt: 'What is Microsoft Word? Write its features.',
        answer:
          '**Microsoft Word:** A full-featured commercial word processing program developed by Microsoft Corporation.\n\n' +
          '**Features:** Ribbon interface, smart styles, mail merge, collaborative review tracking, and cloud auto-saving.',
      },
      {
        label: 'c',
        prompt: 'Write the different parts of the MS-Word 2010 screen.',
        answer:
          '**Interface Elements:** Title Bar, Quick Access Toolbar, Ribbon, Ruler, Document Editing Canvas, Scroll Bars, and Status Bar.',
      },
      {
        label: 'd',
        prompt: 'What do you mean by formatting in MS-Word? List the different types of formatting available.',
        answer:
          '**Formatting:** The process of styling text and page elements to enhance visual readability.\n\n' +
          '**Types:** Character Formatting (fonts, bold, color), Paragraph Formatting (alignment, spacing, indents), and Page Formatting (margins, orientation, headers/footers).',
      },
      {
        label: 'e',
        prompt: 'What is text formatting? Give some examples.',
        answer:
          '**Text Formatting:** Applying visual styles to individual characters.\n\n' +
          '**Examples:** Setting font family (Arial), changing font size (12pt), bolding keywords, italicizing citations, and applying subscript/superscript.',
      },
      {
        label: 'f',
        prompt: 'What is paragraph formatting? What options are there in paragraph formatting?',
        answer:
          '**Paragraph Formatting:** Modifying layout options for entire paragraphs.\n\n' +
          '**Options:** Horizontal alignment (left, center, right, justified), line spacing (1.15, 1.5, 2.0), paragraph spacing before/after, and indentation.',
      },
      {
        label: 'g',
        prompt: 'What is text alignment? Write the different types of text alignment in MS-Word.',
        answer:
          '**Text Alignment:** The positioning of text relative to page margins.\n\n' +
          '**Types:** (1) Align Left (Ctrl+L), (2) Center (Ctrl+E), (3) Align Right (Ctrl+R), and (4) Justify (Ctrl+J).',
      },
      {
        label: 'h',
        prompt: 'Write the importance of spelling and grammar check in MS-Word.',
        answer:
          '**Importance:** Identifies typographical mistakes and grammatical inconsistencies in real time, ensuring published documents remain professional and error-free.',
      },
      {
        label: 'i',
        prompt: 'What is WordArt? Write the use of WordArt in MS-Word.',
        answer:
          '**WordArt:** Decorative text styling feature that transforms plain headings into artistic graphic designs with 3D bevels, shadows, and gradients.',
      },
      {
        label: 'j',
        prompt: 'What do you mean by page formatting? Write the types of page orientation in MS-Word.',
        answer:
          '**Page Formatting:** Setting overall layout parameters including margins, paper size, and orientation.\n\n' +
          '**Orientations:** **Portrait** (tall, height > width) and **Landscape** (wide, width > height).',
      },
      {
        label: 'k',
        prompt: 'Define header and footer.',
        answer:
          '**Header & Footer:** Reserved margin areas at the top (header) and bottom (footer) of each page that repeat common information like page numbers, document title, and author name.',
      },
      {
        label: 'l',
        prompt: 'What is mail merge? Write its importance.',
        answer:
          '**Mail Merge:** Automatically merges a master template document with a structured recipient database to produce personalized letters or certificates in bulk, eliminating repetitive manual copying.',
      },
      {
        label: 'm',
        prompt: 'Write the difference between copy-paste and cut-paste.',
        answer:
          '**Copy vs Cut:**\n' +
          '* **Copy-Paste (Ctrl+C, Ctrl+V):** Duplicates the selected content at a new location while leaving the original intact.\n' +
          '* **Cut-Paste (Ctrl+X, Ctrl+V):** Moves the selected content to a new location, deleting it from the original position.',
      },
    ],
  },
  {
    id: 'u04-sq-02',
    questionNumber: 4,
    category: 'short',
    title: 'Short Answer Questions on Spreadsheets, PowerPoint, and Domain Tools (Questions n to ag)',
    prompt: 'Provide complete, structured answers with explanations:',
    subparts: [
      {
        label: 'n',
        prompt: 'What is a spreadsheet? Write its features.',
        answer:
          '**Spreadsheet:** An interactive electronic grid software composed of rows and columns used for organizing and calculating numeric data.\n\n' +
          '**Features:** Automated formulas, built-in statistical functions, chart generation, sorting, filtering, and pivot tables.',
      },
      {
        label: 'o',
        prompt: 'What is MS-Excel? List its features.',
        answer:
          '**MS-Excel:** Commercial spreadsheet package developed by Microsoft.\n\n' +
          '**Features:** Large grids (1,048,576 rows x 16,384 columns), formula auto-completion, conditional formatting, and What-If analysis.',
      },
      {
        label: 'p',
        prompt: 'Define workbook and worksheet.',
        answer:
          '**Workbook vs Worksheet:** A **Workbook** is the overall Excel file (extension \`.xlsx\`); a **Worksheet** is an individual grid sheet within the workbook.',
      },
      {
        label: 'q',
        prompt: 'What is a cell? Write the different types of cell reference in MS-Excel.',
        answer:
          '**Cell:** The intersection box of a column and row.\n\n' +
          '**Reference Types:** (1) **Relative** (\`A1\`), (2) **Absolute** (\`$A$1\`), and (3) **Mixed** (\`$A1\` or \`A$1\`).',
      },
      {
        label: 'r',
        prompt: 'What do you mean by cell formatting? Give some examples of cell formatting.',
        answer:
          '**Cell Formatting:** Modifying the appearance of data without altering its underlying numerical value (e.g., Currency formatting \`$50.00\`, Percentage \`85%\`, Date \`2024-05-15\`).',
      },
      {
        label: 's',
        prompt: 'What is a chart in MS-Excel? Explain the different types of charts.',
        answer:
          '**Chart:** A visual representation of numeric data series.\n\n' +
          '**Types:** Column/Bar chart (comparing discrete groups), Line chart (continuous trends over time), and Pie chart (parts of a whole).',
      },
      {
        label: 't',
        prompt: 'Define formula and function in MS-Excel.',
        answer:
          '**Formula vs Function:** A **Formula** is an arbitrary user-written mathematical expression (e.g., \`=A1+B1\`); a **Function** is a pre-programmed built-in calculation routine (e.g., \`=SUM(A1:A10)\`).',
      },
      {
        label: 'u',
        prompt: 'Explain any five functions of MS-Excel.',
        answer:
          '**Five Built-in Functions:**\n' +
          '1. `=SUM(range)`: Adds all numbers in range.\n' +
          '2. `=AVERAGE(range)`: Calculates arithmetic mean.\n' +
          '3. `=COUNT(range)`: Counts numeric cells.\n' +
          '4. `=MAX(range)`: Returns largest value.\n' +
          '5. `=IF(condition, true_val, false_val)`: Performs logical test.',
      },
      {
        label: 'v',
        prompt: 'What do you mean by data sorting and data filtering?',
        answer:
          '**Sorting vs Filtering:** **Sorting** rearranges rows in alphabetical or numerical sequence (A-Z, 0-9). **Filtering** temporarily hides rows that do not match specified criteria.',
      },
      {
        label: 'w',
        prompt: 'What is a Pivot Table and Pivot Chart? Write their use.',
        answer:
          '**Pivot Table & Pivot Chart:** Interactive analytical tools that rapidly summarize, group, cross-tabulate, and visualize large multidimensional data sets without writing formulas.',
      },
      {
        label: 'x',
        prompt: 'What is presentation software? List its features.',
        answer:
          '**Presentation Software:** Software used to create sequential slide decks combining text, graphics, and video for public presentations (e.g., PowerPoint).',
      },
      {
        label: 'y',
        prompt: 'What is MS-PowerPoint? Write its advantages.',
        answer:
          '**MS-PowerPoint:** Commercial presentation software offering slide templates, multimedia embedding, transition animations, and presenter speaker tools.',
      },
      {
        label: 'z',
        prompt: 'Define Animation and Slide Transition.',
        answer:
          '**Animation vs Transition:** **Slide Transition** is the visual motion effect when moving from one slide to another. **Animation** is the motion effect applied to individual elements within a slide.',
      },
      {
        label: 'aa',
        prompt: 'What is a master slide? Write its use in presentation.',
        answer:
          '**Master Slide:** The overarching template slide that controls universal fonts, backgrounds, logos, and layouts across all slides in the deck.',
      },
      {
        label: 'ab',
        prompt: 'What are domain-specific tools? Give some examples.',
        answer:
          '**Domain-Specific Tools:** Software tailored to automate the workflows of a specific industry.\n\n' +
          '**Examples:** School Management Systems, Inventory Control Systems, Payroll Systems, and Hotel Management Systems.',
      },
      {
        label: 'ac',
        prompt: 'Explain different types of domain-specific tools.',
        answer:
          '**Domain-Specific Systems:**\n' +
          '1. **School Management:** Automates student admissions, attendance, and grading.\n' +
          '2. **Inventory Control:** Tracks stock levels, barcoding, and reorder alerts.\n' +
          '3. **Payroll:** Computes wages, overtime, tax withholdings, and pay slips.\n' +
          '4. **Hotel Management:** Manages room reservations, check-ins, and restaurant POS folios.\n' +
          '5. **Weather Forecasting:** Models atmospheric radar and satellite telemetry data.',
      },
    ],
  },
];

export const COMPUTER_UNIT4_REVISION_CONCEPTS = [
  {
    title: 'Word Processor Workflow Foundations',
    summary:
      'Word processing combines character formatting (fonts, styles), paragraph formatting (alignment, spacing, indents), page setup (margins, orientation), and automation tools (mail merge, tables, styles).',
    keyTakeaway: 'Mail merge combines a main document with a recipient data source to output individualized letters.',
  },
  {
    title: 'Spreadsheet Calculation Logic',
    summary:
      'Excel operates on a grid of 1,048,576 rows by 16,384 columns. Formulas begin with `=`. Cell referencing includes relative (`A1`), absolute (`$A$1`), and mixed (`$A1` or `A$1`).',
    keyTakeaway: 'Use `$A$1` to lock cell coordinates during auto-fill copying; use functions (`SUM`, `IF`) for scalable calculations.',
  },
  {
    title: 'Presentation Structure and Dynamics',
    summary:
      'PowerPoint slide shows utilize Normal View for editing and Slide Sorter View for reordering. Slide Transitions occur between slides; Animations occur on individual slide elements; the Slide Master controls global themes.',
    keyTakeaway: 'Transitions = slide-to-slide; Animations = object-level motion; Master = universal template.',
  },
  {
    title: 'Domain-Specific Architecture',
    summary:
      'Domain tools (School MIS, Inventory, Payroll, Hotel PMS, Weather, Reservation CRS) replace generic office templates with optimized, compliant industry workflows.',
    keyTakeaway: 'Tailored systems enforce operational rules and automate domain-specific compliance reporting.',
  },
];
