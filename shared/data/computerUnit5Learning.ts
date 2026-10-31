// Grade 11 Computer Science Unit 5: Programming Concepts and Logics Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

import {
  ComputerSection,
  ComputerWorkedExample,
  ComputerMcq,
  ComputerWrittenQuestion,
} from './computerUnit1Learning';

export const COMPUTER_UNIT5_METADATA = {
  unitNumber: 5,
  title: 'Programming Concepts and Logics',
  nepaliTitle: 'प्रोग्रामिङ अवधारणाहरू र तर्क',
  curriculumCode: 'CDC-CS11-U05',
  description:
    'Comprehensive study of programming language paradigms, translators (compiler, interpreter, assembler), error types, program design tools (algorithms, flowcharts, pseudocode), character codes (BCD, ASCII, EBCDIC, Unicode), and extensive C programming (tokens, data types, operators, I/O, control statements, loops, 1D/2D arrays, matrix algebra, strings, and standard C library functions).',
  workingHours: 40,
  theoryMarks: 12,
};

export const COMPUTER_UNIT5_NOTES: ComputerSection[] = [
  {
    id: 'u05-sec-5-1',
    sectionNumber: '5.1',
    title: 'Programming Concepts & Logics',
    learningOutcomes: [
      'Trace the evolution of programming languages across all five generations.',
      'Compare low-level (machine, assembly) and high-level programming languages with their merits and demerits.',
      'Differentiate between language processors: assembler, compiler, and interpreter.',
      'Identify and troubleshoot programming errors: syntax, runtime, and logical errors.',
      'Apply structured programming principles: sequence, selection, and iteration control structures.',
      'Develop precise algorithms and construct ANSI standard flowcharts and pseudocode.',
      'Explain binary character encodings: BCD, ASCII-7/8, EBCDIC, and Unicode (UTF-8/UTF-16).',
    ],
    visualId: 'programming-flowchart-symbols',
    summary:
      'Computer programming requires systematic computational logic before writing code. This section explores language generations, translation mechanics, debugging, algorithm design, standard flowcharts, and binary character encodings.',
    content: `
### 5.1.1 Evolution of Programming Languages

A **Programming Language** is a formal constructed language comprising a set of syntax rules and vocabulary designed to communicate instructions to a computer system.

\`\`\`
                         PROGRAMMING LANGUAGE GENERATIONS
         ________________________________|________________________________
        |                                                                 |
   Low-Level Languages                                           High-Level Languages
   - 1GL: Machine Language (Binary 0/1)                          - 3GL: Procedural Languages (C, Pascal)
   - 2GL: Assembly Language (Mnemonics)                          - 4GL: Declarative Languages (SQL)
                                                                 - 5GL: AI & Logic Languages (Prolog)
\`\`\`

#### The Five Generations of Programming Languages
1. **First Generation (1GL - Machine Language):**
   * Written exclusively in raw binary code ($0$ and $1$).
   * Directly executed by the CPU hardware without requiring any translation.
   * *Merits:* Maximum execution speed; direct hardware and memory control.
   * *Demerits:* Extremely tedious and error-prone to write, near-impossible to debug, completely hardware-dependent (non-portable).
2. **Second Generation (2GL - Assembly Language):**
   * Replaces binary codes with symbolic **mnemonics** (e.g., \`MOV\`, \`ADD\`, \`SUB\`, \`JMP\`) and memory register labels.
   * Requires an **Assembler** to translate assembly code into machine binary.
   * *Merits:* Substantially more readable and maintainable than machine language; high execution efficiency.
   * *Demerits:* Machine-dependent (written for specific processor architectures like x86 or ARM); requires deep hardware knowledge.
3. **Third Generation (3GL - High-Level Procedural Languages):**
   * Uses English-like vocabulary, mathematical notation, and procedural abstraction (e.g., C, FORTRAN, COBOL, Pascal, BASIC).
   * Machine-independent (portable); code can be compiled and executed across differing CPU architectures.
   * Focuses on *how* to solve a problem step-by-step using structured procedures and functions.
4. **Fourth Generation (4GL - Non-Procedural / Declarative Languages):**
   * Emphasizes *what* result is required rather than the precise algorithmic steps of *how* to calculate it.
   * Characterized by high abstraction, rapid application development, and human-readable queries. *Example:* Structured Query Language (**SQL**) used for database management.
5. **Fifth Generation (5GL - Natural Language & AI Languages):**
   * Designed around constraint-based declarative logic and artificial intelligence programming.
   * Solves problems using neural networks, expert rule bases, and natural language statements rather than human algorithms. *Examples:* Prolog, LISP, Mercury.

---

### 5.1.2 Language Processors (Translators)

Computers can execute only native binary machine code ($0$ and $1$). A **Language Processor** is a specialized system software that converts source code into machine-executable binary.

\`\`\`
  Source Code (High-Level) ----> [ COMPILER ] ----> Object Code (.obj) ----> [ LINKER ] ----> Executable (.exe)
\`\`\`

#### Comparison of Language Processors

| Parameter | Assembler | Compiler | Interpreter |
|---|---|---|---|
| **Input Source** | Assembly language mnemonics | Entire high-level language program | High-level language program |
| **Translation Mode** | Line-by-line translation into binary | Scans and translates entire source file in one complete pass before execution | Translates and executes source code statement-by-statement sequentially |
| **Output Generated** | Object code | Generates a permanent standalone binary object file (\`.obj\` / \`.exe\`) | No separate object code file generated; executes code on the fly |
| **Execution Speed** | Very fast | Extremely fast execution after compilation | Slower execution because translation occurs continuously at runtime |
| **Debugging** | Displays syntax errors | Reports all errors together with line numbers after scanning whole file | Halts execution immediately upon encountering the first error |
| **Examples** | NASM, MASM, GAS | GCC (for C), Clang, G++ | Python interpreter, Ruby, PHP |

---

### 5.1.3 Errors in Programming (Bugs and Debugging)

**Bug:** An error, flaw, or fault in a computer program that prevents it from compiling, executing, or producing the correct expected output. **Debugging** is the systematic process of locating and correcting bugs.

#### The Three Fundamental Categories of Programming Errors
1. **Syntax Errors:**
   * Violations of the grammatical and structural rules of the programming language.
   * Detected and flagged by the compiler or interpreter during the translation phase before execution.
   * *Examples:* Missing semicolons (\`;\`), misspelled keywords (\`prntf\` instead of \`printf\`), unmatched parentheses or curly braces (\`{\`), unclosed string quotes.
2. **Runtime Errors (Execution Errors):**
   * Errors that occur while the program is actively executing, causing it to crash or terminate abnormally.
   * The program is syntactically valid and compiles successfully, but attempts an illegal operation that the OS or hardware cannot fulfill.
   * *Examples:* Division by zero (\`x / 0\`), accessing an array element out of bounds (\`a[100]\` when size is 10), out of memory exceptions, opening a non-existent file for reading.
3. **Logical Errors (Semantic Errors):**
   * The program compiles cleanly and runs to completion without crashing, but produces **incorrect, flawed mathematical or factual results**.
   * Caused by flawed human logic, incorrect formula implementation, or inverted condition tests.
   * *Examples:* Using \`Area = Length + Breadth\` instead of \`Area = Length * Breadth\`; writing \`if (a < b)\` when the problem specifies finding the largest value. Logical errors are the most difficult to detect because compilers emit no warnings.

---

### 5.1.4 Structured Programming and Control Structures

**Structured Programming:** A programming paradigm aimed at improving code clarity, quality, and development time by making extensive use of structured control flow constructs rather than haphazard jumps (\`goto\`).

#### The Three Canonical Control Structures
1. **Sequence Structure:** Statements execute sequentially in the exact linear order in which they appear, from top to bottom.
2. **Selection (Conditional / Branching) Structure:** Selects between alternative execution paths based on the boolean evaluation of a condition (e.g., \`if\`, \`if-else\`, \`switch-case\`).
3. **Iteration (Looping / Repetitive) Structure:** Repeatedly executes a block of statements while a specified condition remains true (e.g., \`for\`, \`while\`, \`do-while\`).

---

### 5.1.5 Program Design Tools (Algorithms, Flowcharts, Pseudocode)

#### 1. Algorithm
**Algorithm:** A finite, ordered step-by-step sequence of unambiguous instructions designed to solve a specific computational problem.

##### Essential Characteristics of an Algorithm:
* **Finiteness:** Must terminate after a finite number of executed steps.
* **Definiteness:** Every step must be precisely and unambiguously defined.
* **Input:** Accepts zero or more clearly specified inputs.
* **Output:** Produces at least one well-defined result.
* **Effectiveness:** Every operation must be sufficiently basic that it can be carried out exactly in finite time.

#### 2. Flowchart
**Flowchart:** A visual, graphical diagrammatic representation of an algorithm using standardized geometric symbols connected by directional flow lines.

##### Standard ANSI Flowchart Symbols:
* **Terminal Symbol (Oval / Rounded Rectangle):** Marks the start (\`START\`) or termination (\`STOP\` / \`END\`) of the program logic.
* **Input / Output Symbol (Parallelogram):** Represents data input operations (e.g., \`READ A, B\`) or output display (e.g., \`PRINT Sum\`).
* **Process Symbol (Rectangle):** Represents arithmetic calculations, variable assignments, and internal data manipulations (e.g., \`Sum = A + B\`).
* **Decision Symbol (Diamond):** Represents a logical condition check with two or more exiting paths labeled \`YES\` / \`TRUE\` and \`NO\` / \`FALSE\`.
* **Connector (Small Circle):** Connects separated flowchart segments on the same page, preventing intersecting lines.
* **Flow Lines (Arrows):** Directional arrows showing the sequential path of execution.

#### 3. Pseudocode
**Pseudocode:** An informal, high-level English-like description of an algorithm that mimics programming language structures without requiring rigid syntactic rules.

---

### 5.1.6 Data Representation Codes

Computers store textual characters, numerals, and punctuation marks by assigning each character a unique binary integer code:

* **BCD (Binary Coded Decimal):** Represents each decimal digit ($0$ through $9$) using its 4-bit binary equivalent ($8421$ code).
  * *Example:* Decimal $49$ in BCD is $0100\\;1001_{\\text{BCD}}$ ($4 = 0100_2$ and $9 = 1001_2$).
* **ASCII (American Standard Code for Information Interchange):**
  * **Standard ASCII (7-bit):** Uses 7 bits to encode $2^7 = 128$ characters (values $0$ to $127$). Includes uppercase \`'A'\` ($65$), lowercase \`'a'\` ($97$), digits \`'0'\` ($48$), and non-printable control characters ($0-31$).
  * **Extended ASCII (8-bit):** Uses 8 bits ($1\\text{ Byte}$) to encode $2^8 = 256$ characters, adding accented letters, box-drawing characters, and mathematical symbols.
* **EBCDIC (Extended Binary Coded Decimal Interchange Code):** An 8-bit alphanumeric character encoding standard developed by IBM in 1963 for IBM mainframe computers.
* **Unicode:** A universal character encoding standard that assigns a unique numerical code point to every character in every human written language (including Devanagari for Nepali, Chinese Hanzi, Arabic, emojis, and scientific symbols).
  * **UTF-8:** Variable-width encoding using 1 to 4 bytes per character. Backward-compatible with 7-bit ASCII; the universal standard of the modern Web.
  * **UTF-16:** Variable-width encoding using one or two 16-bit code units (2 or 4 bytes).
`,
  },
  {
    id: 'u05-sec-5-2',
    sectionNumber: '5.2',
    title: 'C Programming Language',
    learningOutcomes: [
      'Understand the history, characteristics, and compilation model of the C programming language.',
      'Construct syntactically correct, portable C programs adhering to standard C11/C17 conventions.',
      'Utilize C tokens: character set, identifiers, 32 keywords, constants, and basic data types.',
      'Apply arithmetic, relational, logical, bitwise, assignment, and ternary operators.',
      'Implement formatted (printf, scanf) and unformatted character I/O functions.',
      'Control program execution using branching (if-else, switch) and looping (for, while, do-while).',
      'Manipulate one-dimensional and two-dimensional arrays, including matrix operations.',
      'Process character strings using standard C string library functions.',
    ],
    visualId: 'c-program-structure',
    summary:
      'C is a robust, structured general-purpose programming language. This section details C tokens, operators, conditional branching, iteration loops, multi-dimensional arrays, matrix arithmetic, and string handling.',
    content: `
### 5.2.1 Introduction and Structure of a C Program

**C Programming Language:** Developed in **1972** by **Dennis Ritchie** at AT&T Bell Laboratories to re-implement the UNIX operating system. Known as a "middle-level language" because it combines the readability and structured abstraction of high-level languages with the raw bit-manipulation, pointer address arithmetic, and speed of low-level assembly language.

#### Standard Structure of a Portable C Program
\`\`\`c
// Preprocessor Directives (Header Files)
#include <stdio.h>

// Global Declarations / Constants (Optional)
#define PI 3.14159

// Main Execution Function Entry Point
int main(void) {
    // Variable Declarations
    int radius = 7;
    float area;

    // Computational Statements
    area = PI * radius * radius;

    // Formatted Output
    printf("Area of circle = %.2f sq. units\\n", area);

    // Return status to Operating System (0 = success)
    return 0;
}
\`\`\`

> [!NOTE] Modern Standard C vs Legacy Turbo C
> * Standard C dictates \`int main(void)\` returning \`0\` upon successful completion. Obsolete constructs like \`void main()\` are non-standard.
> * Legacy MS-DOS headers like \`<conio.h>\` and non-standard functions like \`clrscr()\` and \`getch()\` are non-portable. In modern GCC, Clang, and VS Code environments, use standard \`<stdio.h>\` with \`getchar()\` or standard terminal sequences.

---

### 5.2.2 C Tokens

The smallest individual units of a C program that the compiler recognizes are called **Tokens**:

\`\`\`
                                      C TOKENS
     ____________________________________|____________________________________
    |            |               |               |              |             |
1. Keywords   2. Identifiers  3. Constants   4. Strings    5. Operators   6. Special Symbols
\`\`\`

#### 1. Keywords (Reserved Words)
Predefined words with fixed meanings in C that cannot be used as user variable names. C89 specifies **32 standard keywords**:
\`auto\`, \`break\`, \`case\`, \`char\`, \`const\`, \`continue\`, \`default\`, \`do\`, \`double\`, \`else\`, \`enum\`, \`extern\`, \`float\`, \`for\`, \`goto\`, \`if\`, \`int\`, \`long\`, \`register\`, \`return\`, \`short\`, \`signed\`, \`sizeof\`, \`static\`, \`struct\`, \`switch\`, \`typedef\`, \`union\`, \`unsigned\`, \`void\`, \`volatile\`, \`while\`.

#### 2. Identifiers
User-defined names assigned to variables, functions, arrays, and labels.
* **Rules for Valid Identifiers:**
  1. Must begin with a letter ($a-z, A-Z$) or an underscore (\`_\`).
  2. Subsequent characters may be letters, digits ($0-9$), or underscores.
  3. Cannot contain spaces or special punctuation characters (\`@\`, \`$\`, \`#\`, \`-\`).
  4. Cannot be a reserved C keyword.
  5. C is **case-sensitive** (\`Total\`, \`total\`, and \`TOTAL\` are three distinct identifiers).

#### 3. Constants
Fixed values that do not change during program execution:
* *Integer Constants:* \`42\`, \`-15\`, \`0\`.
* *Floating-Point Constants:* \`3.1415\`, \`-0.005\`, \`1.5e3\`.
* *Character Constants:* Single characters enclosed in single quotes (e.g., \`'A'\`, \`'9'\`, \`'\\n'\`).
* *String Constants:* Sequence of characters enclosed in double quotes (e.g., \`"NEB Notes Nepal"\`).

#### 4. Basic Data Types in C

| Data Type | Keyword | Typical Size (bytes) | Format Specifier | Typical Range (32/64-bit systems) |
|---|:---:|:---:|:---:|---|
| **Character** | \`char\` | 1 byte (8 bits) | \`%c\` | $-128$ to $+127$ (signed) or $0$ to $255$ |
| **Integer** | \`int\` | 4 bytes (32 bits) | \`%d\` or \`%i\` | $-2,147,483,648$ to $+2,147,483,647$ |
| **Short Integer** | \`short int\` | 2 bytes (16 bits) | \`%hd\` | $-32,768$ to $+32,767$ |
| **Long Integer** | \`long int\` | 4 or 8 bytes | \`%ld\` | $-2^{31}$ to $2^{31}-1$ (or $-2^{63}$ to $2^{63}-1$) |
| **Single Precision Float** | \`float\` | 4 bytes (32 bits) | \`%f\` | $\\pm 3.4 \\times 10^{-38}$ to $\\pm 3.4 \\times 10^{+38}$ (6 decimals) |
| **Double Precision Float** | \`double\` | 8 bytes (64 bits) | \`%lf\` | $\\pm 1.7 \\times 10^{-308}$ to $\\pm 1.7 \\times 10^{+308}$ (15 decimals) |
| **Void** | \`void\` | 0 bytes | - | Represents absence of value or untyped memory |

---

### 5.2.3 Operators and Expressions in C

1. **Arithmetic Operators:** \`+\` (addition), \`-\` (subtraction), \`*\` (multiplication), \`/\` (division), \`%\` (modulus remainder, integer operands only).
2. **Relational Operators:** \`==\` (equal), \`!=\` (not equal), \`<\` (less than), \`>\` (greater than), \`<=\` (less than equal), \`>=\` (greater than equal).
3. **Logical Operators:** \`&&\` (Logical AND), \`||\` (Logical OR), \`!\` (Logical NOT).
4. **Assignment Operators:** \`=\` (simple assignment), plus compound assignments: \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`.
5. **Increment and Decrement:**
   * *Prefix (\`++x\`, \`--x\`):* Value is incremented/decremented **first**, then used in the expression.
   * *Postfix (\`x++\`, \`x--\`):* Current value is used in the expression **first**, then incremented/decremented afterwards.
6. **Conditional (Ternary) Operator:** \`condition ? expr1 : expr2\` (short-hand for an \`if-else\` statement).
7. **Special Operators:** \`sizeof\` (returns byte size of data type or variable), \`,\` (comma operator).

---

### 5.2.4 Input/Output Functions in C

#### Formatted I/O
* **\`printf("format string", arg1, arg2, ...);\`**: Writes formatted data to the standard output console.
* **\`scanf("format string", &var1, &var2, ...);\`**: Reads formatted inputs from the keyboard and stores them in memory addresses specified by the address-of operator (\`&\`).

#### Unformatted Character and String I/O
* **\`getchar()\`**: Reads a single character from the standard input buffer.
* **\`putchar(ch)\`**: Writes a single character to the screen console.
* **\`fgets(str, size, stdin)\`**: Safely reads an entire line of text including spaces into string buffer \`str\` up to \`size\` bytes (replaces insecure, deprecated \`gets()\`).
* **\`puts(str)\`**: Outputs a string to the console followed automatically by a newline character (\`\\n\`).

---

### 5.2.5 Control Statements (Branching and Decision Making)

#### 1. The \`if\` and \`if-else\` Statements
\`\`\`c
if (score >= 40) {
    printf("Result: Passed\\n");
} else {
    printf("Result: Failed\\n");
}
\`\`\`

#### 2. The \`else-if\` Ladder
Used when evaluating multiple mutually exclusive conditions sequentially:
\`\`\`c
if (marks >= 80) {
    printf("Grade: Distinction\\n");
} else if (marks >= 60) {
    printf("Grade: First Division\\n");
} else if (marks >= 40) {
    printf("Grade: Pass\\n");
} else {
    printf("Grade: Fail\\n");
}
\`\`\`

#### 3. The \`switch-case\` Statement
Multi-way selection based on an integral or character expression:
\`\`\`c
switch (day) {
    case 1: printf("Sunday\\n"); break;
    case 2: printf("Monday\\n"); break;
    case 3: printf("Tuesday\\n"); break;
    case 4: printf("Wednesday\\n"); break;
    case 5: printf("Thursday\\n"); break;
    case 6: printf("Friday\\n"); break;
    case 7: printf("Saturday\\n"); break;
    default: printf("Invalid Day (1-7)\\n");
}
\`\`\`

---

### 5.2.6 Looping Statements (Iteration)

Loops repeat a sequence of statements until a termination condition evaluates to false.

#### 1. The \`for\` Loop (Deterministic Entry-Controlled)
\`\`\`c
// Syntax: for (initialization; condition; increment/decrement)
for (int i = 1; i <= 10; i++) {
    printf("%d ", i);
}
\`\`\`

#### 2. The \`while\` Loop (Indeterminate Entry-Controlled)
The condition is evaluated **before** executing the loop body:
\`\`\`c
int i = 1;
while (i <= 10) {
    printf("%d ", i);
    i++;
}
\`\`\`

#### 3. The \`do-while\` Loop (Exit-Controlled)
The loop body executes **at least once** because the condition check occurs at the end:
\`\`\`c
int choice;
do {
    printf("1. Play  2. Settings  3. Exit\\nEnter choice: ");
    scanf("%d", &choice);
} while (choice != 3);
\`\`\`

#### Jump Statements in Loops
* **\`break\`:** Terminates the innermost active loop or switch-case statement immediately, jumping control to the line following the loop.
* **\`continue\`:** Skips the remaining statements in the current loop iteration, jumping immediately to the loop condition/increment step.

---

### 5.2.7 Arrays in C

**Array:** A contiguous, ordered collection of data elements of the **same data type** stored under a single identifier name. Elements are accessed using zero-based integer indices ($0$ to $n-1$).

#### 1. One-Dimensional (1D) Arrays
\`\`\`c
// Declaration and Initialization
int numbers[5] = {10, 20, 30, 40, 50};

// Finding the sum of elements
int sum = 0;
for (int i = 0; i < 5; i++) {
    sum += numbers[i];
}
\`\`\`

#### 2. Two-Dimensional (2D) Arrays (Matrices)
Stored logically as a grid of rows and columns:
\`\`\`c
// 2x3 Matrix Declaration
int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};

// Traversal using nested loops
for (int r = 0; r < 2; r++) {
    for (int c = 0; c < 3; c++) {
        printf("%d ", matrix[r][c]);
    }
    printf("\\n");
}
\`\`\`

---

### 5.2.8 Strings (Character Arrays) in C

In C, a **string** is represented as a one-dimensional array of characters terminated by a special null character (\`'\\0'\`, ASCII value 0).

\`\`\`c
char name[20] = "Kathmandu"; // Automatically appends '\\0' at index 9
\`\`\`

#### Standard String Library Functions (\`<string.h>\`)
* **\`strlen(str)\`**: Returns the character count of the string, excluding the null terminator.
* **\`strcpy(dest, src)\`**: Copies the source string \`src\` into the destination buffer \`dest\`.
* **\`strcat(dest, src)\`**: Appends (concatenates) \`src\` onto the end of \`dest\`.
* **\`strcmp(str1, str2)\`**: Compares two strings lexicographically; returns $0$ if identical, $<0$ if \`str1 < str2\`, and $>0$ if \`str1 > str2\`.

> [!NOTE] Portable String Reversal and Case Conversion
> Non-standard functions found in legacy Turbo C (such as \`strrev()\`, \`strlwr()\`, and \`strupr()\`) are not part of standard ANSI/ISO C. Modern portable C code implements them cleanly with simple loops:
> \`\`\`c
> // Portable string reversal implementation
> void reverseString(char *s) {
>     int i = 0, j = strlen(s) - 1;
>     while (i < j) {
>         char temp = s[i];
>         s[i] = s[j];
>         s[j] = temp;
>         i++; j--;
>     }
> }
> \`\`\`
`,
  },
];

export const COMPUTER_UNIT5_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u05-ex-01',
    title: 'Basic I/O & Simple Interest Calculation',
    problem: 'Write an algorithm, draw a flowchart, and create a standard C program to calculate Simple Interest (SI) given Principal (P), Time (T in years), and Rate (R percent per year).',
    given: {
      'Formula': 'SI = (P * T * R) / 100',
      'Inputs': 'Principal P (float), Time T (float), Rate R (float)',
      'Outputs': 'Simple Interest SI and Total Amount (A = P + SI)',
    },
    required: 'Portable ANSI C source code with user input and formatted float output.',
    formula: '\\text{SI} = \\frac{P \\times T \\times R}{100}',
    steps: [
      'Step 1: Declare float variables `principal`, `time`, `rate`, `simple_interest`, `total_amount`.',
      'Step 2: Read P, T, R from user using `scanf("%f %f %f", &principal, &time, &rate)`.',
      'Step 3: Compute Simple Interest using formula `(principal * time * rate) / 100.0`.',
      'Step 4: Compute Total Amount = `principal + simple_interest`.',
      'Step 5: Display results formatted to 2 decimal places using `printf("%.2f")`.',
    ],
    result: `\`\`\`c
#include <stdio.h>

int main(void) {
    float principal, time, rate, simple_interest, total_amount;

    printf("Enter Principal amount (NPR): ");
    scanf("%f", &principal);

    printf("Enter Time duration in years: ");
    scanf("%f", &time);

    printf("Enter Annual Interest Rate (%%): ");
    scanf("%f", &rate);

    // Calculate Simple Interest & Total Payable Amount
    simple_interest = (principal * time * rate) / 100.0f;
    total_amount = principal + simple_interest;

    printf("\n--- Simple Interest Calculation Summary ---\n");
    printf("Principal:        NPR %.2f\n", principal);
    printf("Time:             %.1f years\n", time);
    printf("Rate of Interest: %.2f%% per annum\n", rate);
    printf("Simple Interest:  NPR %.2f\n", simple_interest);
    printf("Total Amount:     NPR %.2f\n", total_amount);

    return 0;
}
\`\`\``,
    explanation: 'Uses standard floating point arithmetic. Division by `100.0f` ensures float division rather than integer truncation.',
  },
  {
    id: 'u05-ex-02',
    title: 'Selection: Finding the Largest of Three Numbers',
    problem: 'Write a C program using nested `if-else` or logical operators to find the largest of three distinct integers entered by the user.',
    given: {
      'Inputs': 'Three integer values a, b, and c',
      'Logic': 'If a >= b and a >= c, max is a; else if b >= c, max is b; else max is c',
    },
    required: 'Standard C decision-making implementation.',
    formula: '\\text{Max}(a, b, c) = \\max(a, \\max(b, c))',
    steps: [
      'Step 1: Declare three integer variables `a`, `b`, `c`.',
      'Step 2: Read values from console using `scanf("%d %d %d", &a, &b, &c)`.',
      'Step 3: Test condition `(a >= b && a >= c)` using logical AND operator.',
      'Step 4: If true, `a` is greatest; else check `(b >= c)`; if true `b` is greatest; otherwise `c` is greatest.',
      'Step 5: Output the largest integer.',
    ],
    result: `\`\`\`c
#include <stdio.h>

int main(void) {
    int a, b, c, largest;

    printf("Enter three integers separated by space: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b && a >= c) {
        largest = a;
    } else if (b >= c) {
        largest = b;
    } else {
        largest = c;
    }

    printf("Among %d, %d, and %d, the largest number is %d.\n", a, b, c, largest);
    return 0;
}
\`\`\``,
    explanation: 'Demonstrates multi-way selection using `if-else if-else` chain and short-circuit logical `&&` evaluation.',
  },
  {
    id: 'u05-ex-03',
    title: 'Loops: Prime Number Check using while / for Loop',
    problem: 'Write a C program to check whether a given positive integer N (N > 1) is a Prime number or Composite number.',
    given: {
      'Prime Definition': 'A number greater than 1 with exactly two distinct divisors: 1 and itself.',
      'Optimization': 'Check divisors up to sqrt(N) or N/2.',
    },
    required: 'Efficient looping and boolean flag check.',
    formula: 'N \\text{ is prime } \\iff \\forall d \\in [2, \\lfloor\\sqrt{N}\\rfloor], N \\pmod d \\neq 0',
    steps: [
      'Step 1: Read integer `n`. If `n <= 1`, it is neither prime nor composite.',
      'Step 2: Initialize `isPrime = 1`.',
      'Step 3: Run loop from `i = 2` to `i <= n / 2`.',
      'Step 4: If `n % i == 0`, set `isPrime = 0` and break immediately.',
      'Step 5: Check `isPrime` flag and print verdict.',
    ],
    result: `\`\`\`c
#include <stdio.h>

int main(void) {
    int n, isPrime = 1;

    printf("Enter a positive integer: ");
    scanf("%d", &n);

    if (n <= 1) {
        printf("%d is neither prime nor composite.\n", n);
        return 0;
    }

    for (int i = 2; i <= n / 2; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break; // Divisor found; terminate loop early
        }
    }

    if (isPrime) {
        printf("%d is a PRIME number.\n", n);
    } else {
        printf("%d is a COMPOSITE number.\n", n);
    }

    return 0;
}
\`\`\``,
    explanation: 'Early exit using `break` prevents unnecessary iterations once a single non-trivial factor is identified.',
  },
  {
    id: 'u05-ex-04',
    title: 'Loops: Fibonacci Series Generation',
    problem: 'Write an algorithm and C program to generate the first N terms of the Fibonacci sequence (0, 1, 1, 2, 3, 5, 8, ...).',
    given: {
      'First two terms': 't1 = 0, t2 = 1',
      'Recurrence Relation': 'nextTerm = t1 + t2',
    },
    required: 'Step-by-step algorithm and C program',
    formula: 'F_n = F_{n-1} + F_{n-2}, \\quad F_0 = 0, F_1 = 1',
    steps: [
      'Step 1: Read the desired number of terms `n` from the user.',
      'Step 2: Initialize `t1 = 0`, `t2 = 1`.',
      'Step 3: In a for loop running from `1` to `n`:',
      '  - Print `t1`.',
      '  - Compute `nextTerm = t1 + t2`.',
      '  - Update `t1 = t2` and `t2 = nextTerm`.',
    ],
    result: `\`\`\`c
#include <stdio.h>

int main(void) {
    int n, t1 = 0, t2 = 1, nextTerm;

    printf("Enter the number of Fibonacci terms: ");
    scanf("%d", &n);

    printf("Fibonacci Series (%d terms): ", n);
    for (int i = 1; i <= n; i++) {
        printf("%d ", t1);
        nextTerm = t1 + t2;
        t1 = t2;
        t2 = nextTerm;
    }
    printf("\n");

    return 0;
}
\`\`\``,
    explanation: 'Each new Fibonacci number is generated by adding the preceding two terms. Updating `t1` and `t2` at each step advances the generation window through the sequence.',
  },
  {
    id: 'u05-ex-05',
    title: '1D Arrays: Linear Search & Maximum Element',
    problem: 'Write a C program to store N numbers in a one-dimensional array, find the maximum element, and perform a Linear Search for a key entered by the user.',
    given: {
      'Array Bounds': 'Maximum 50 elements',
      'Linear Search': 'Compare target with array[i] sequentially',
    },
    required: 'Single-dimensional array traversal with comparison logic.',
    formula: '\\text{Search}(A, k) = \\min \\{ i \\mid A[i] = k \\}',
    steps: [
      'Step 1: Read array size `n` and `n` integer elements.',
      'Step 2: Initialize `max = arr[0]`. Loop through array updating `max` if `arr[i] > max`.',
      'Step 3: Read search key `target` from user.',
      'Step 4: Traverse array to locate `arr[i] == target`; record position.',
      'Step 5: Output maximum value and search result index.',
    ],
    result: `\`\`\`c
#include <stdio.h>

int main(void) {
    int arr[50], n, max, target, foundIndex = -1;

    printf("Enter number of elements (up to 50): ");
    scanf("%d", &n);

    printf("Enter %d integers:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }

    // Find maximum element
    max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    printf("Maximum element in array = %d\n", max);

    // Linear Search
    printf("Enter value to search: ");
    scanf("%d", &target);

    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex != -1) {
        printf("Value %d found at index %d (position %d).\n", target, foundIndex, foundIndex + 1);
    } else {
        printf("Value %d not found in the array.\n", target);
    }

    return 0;
}
\`\`\``,
    explanation: 'Linear search scans each index sequentially in O(N) time complexity, suitable for unsorted 1D lists.',
  },
  {
    id: 'u05-ex-06',
    title: '2D Arrays: Matrix Addition and Tabular Display',
    problem: 'Write a complete, portable C program to read two 3x3 matrices from the user, compute their matrix sum, and display the resultant matrix in a clean tabular grid.',
    given: {
      'Matrix Dimensions': '3 rows x 3 columns',
      'Operation': 'C[i][j] = A[i][j] + B[i][j]',
    },
    required: 'Full standard C source code with nested loops',
    formula: 'C_{ij} = A_{ij} + B_{ij}',
    steps: [
      'Step 1: Declare three integer matrices of dimensions [3][3]: `A[3][3]`, `B[3][3]`, `Sum[3][3]`.',
      'Step 2: Read elements of Matrix A using nested for-loops (`i` for rows, `j` for columns).',
      'Step 3: Read elements of Matrix B using nested for-loops.',
      'Step 4: Compute `Sum[i][j] = A[i][j] + B[i][j]`.',
      'Step 5: Output the resultant matrix with formatted row linebreaks (`\n`).',
    ],
    result: `\`\`\`c
#include <stdio.h>

int main(void) {
    int A[3][3], B[3][3], Sum[3][3];

    printf("Enter elements of Matrix A (3x3):\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &A[i][j]);
        }
    }

    printf("Enter elements of Matrix B (3x3):\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &B[i][j]);
        }
    }

    // Matrix Addition
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            Sum[i][j] = A[i][j] + B[i][j];
        }
    }

    printf("\nResultant Sum Matrix (3x3):\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%4d", Sum[i][j]);
        }
        printf("\n");
    }

    return 0;
}
\`\`\``,
    explanation: 'Matrix addition evaluates corresponding elements at each coordinate `(i, j)`. Two levels of nested `for` loops traverse the 3 rows and 3 columns, computing the component sum.',
  },
  {
    id: 'u05-ex-07',
    title: 'Strings: Comprehensive String Library Operations',
    problem: 'Write a C program demonstrating the core standard string handling library functions: `strlen()`, `strcpy()`, `strcat()`, `strcmp()`, and manual string reversal/case conversion.',
    given: {
      'Header': '<string.h>',
      'Target Functions': 'strlen, strcpy, strcat, strcmp, case conversion',
    },
    required: 'Portable standard C implementation with detailed terminal output.',
    formula: '\\text{Length} = \\text{strlen}(s), \\quad \\text{Compare} = \\text{strcmp}(s_1, s_2)',
    steps: [
      'Step 1: Include `<stdio.h>`, `<string.h>`, and `<ctype.h>`.',
      'Step 2: Read two strings `s1` and `s2`.',
      'Step 3: Measure lengths using `strlen()`.',
      'Step 4: Copy `s1` into `copy` using `strcpy()`.',
      'Step 5: Concatenate `s2` onto `s1` using `strcat()`.',
      'Step 6: Compare strings using `strcmp()`.',
      'Step 7: Convert string characters to uppercase using `toupper()` loop.',
    ],
    result: `\`\`\`c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char s1[100] = "Hello ";
    char s2[50] = "Nepal";
    char copy[100];

    // 1. String Length (strlen)
    printf("Length of s1: %zu characters\n", strlen(s1));
    printf("Length of s2: %zu characters\n", strlen(s2));

    // 2. String Copy (strcpy)
    strcpy(copy, s1);
    printf("Copied string: \"%s\"\n", copy);

    // 3. String Concatenation (strcat)
    strcat(s1, s2);
    printf("Concatenated s1 + s2: \"%s\"\n", s1);

    // 4. String Comparison (strcmp)
    int cmp = strcmp(s2, "Nepal");
    if (cmp == 0) {
        printf("s2 matches \"Nepal\" exactly.\n");
    } else {
        printf("s2 does not match \"Nepal\".\n");
    }

    // 5. Uppercase Conversion (strupr alternative using toupper)
    printf("Uppercase version: ");
    for (int i = 0; s1[i] != '\0'; i++) {
        putchar(toupper((unsigned char)s1[i]));
    }
    printf("\n");

    return 0;
}
\`\`\``,
    explanation: 'Uses standard ANSI C functions from `<string.h>` and `<ctype.h>` to manipulate null-terminated character sequences.',
  },
  {
    id: 'u05-ex-08',
    title: 'Strings: Palindrome String Verification',
    problem: 'Write a standard C program to read a word from the user and determine whether it is a Palindrome (reads identical forwards and backwards, e.g., "madam") without using non-standard library functions.',
    given: {
      'Input': 'A single word string',
      'Definition': 'Palindrome if str[i] == str[len - 1 - i] for all i',
    },
    required: 'Portable C program using standard string length calculation',
    formula: '\\text{str}[i] == \\text{str}[\\text{length} - 1 - i]',
    steps: [
      'Step 1: Read input string into a character array.',
      'Step 2: Determine length using `strlen(str)`.',
      'Step 3: Compare characters using two indices: `left = 0` and `right = length - 1`.',
      'Step 4: If any mismatch occurs, set `isPalindrome = 0` and break.',
      'Step 5: Output the result.',
    ],
    result: `\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char str[100];
    int isPalindrome = 1;

    printf("Enter a word: ");
    scanf("%99s", str);

    int len = (int)strlen(str);
    for (int i = 0; i < len / 2; i++) {
        if (str[i] != str[len - 1 - i]) {
            isPalindrome = 0;
            break;
        }
    }

    if (isPalindrome) {
        printf("'%s' is a PALINDROME.\n", str);
    } else {
        printf("'%s' is NOT a palindrome.\n", str);
    }

    return 0;
}
\`\`\``,
    explanation: 'The loop compares symmetrically opposite characters from the ends toward the middle (`len/2`). If every pair matches, the string is confirmed as a palindrome.',
  },
];

export const COMPUTER_UNIT5_MCQS: ComputerMcq[] = [
  {
    id: 'u05-mcq-01',
    questionNumber: 1,
    question: 'How many standard reserved keywords are defined in the ANSI C (C89) specification?',
    choices: ['24', '32', '48', '64'],
    correctIndex: 1,
    explanation:
      'Standard ANSI C89 specifies exactly 32 reserved keywords that cannot be used as user identifiers.',
  },
  {
    id: 'u05-mcq-02',
    questionNumber: 2,
    question: 'Which language translator scans and translates an entire high-level program into binary object code in one complete pass before execution?',
    choices: ['Interpreter', 'Compiler', 'Assembler', 'Linker'],
    correctIndex: 1,
    explanation:
      'A Compiler translates the entire source code file into a standalone binary object file before runtime.',
  },
  {
    id: 'u05-mcq-03',
    questionNumber: 3,
    question: 'Which geometric shape is the standard ANSI flowchart symbol for decision-making and conditional branching?',
    choices: ['Rectangle', 'Parallelogram', 'Diamond', 'Oval'],
    correctIndex: 2,
    explanation:
      'A Diamond symbol represents a logical decision test in flowcharts, with outgoing branches labeled True/Yes and False/No.',
  },
  {
    id: 'u05-mcq-04',
    questionNumber: 4,
    question: 'What is the format specifier used in scanf() to read a double precision floating-point number?',
    choices: ['%f', '%lf', '%d', '%c'],
    correctIndex: 1,
    explanation:
      'In C standard I/O, `%lf` (long float) is required to read a double-precision floating-point number into a double variable.',
  },
  {
    id: 'u05-mcq-05',
    questionNumber: 5,
    question: 'Which of the following is an exit-controlled loop in C where the body is guaranteed to execute at least once?',
    choices: ['for loop', 'while loop', 'do-while loop', 'if-else ladder'],
    correctIndex: 2,
    explanation:
      'The `do-while` loop evaluates its condition at the bottom after executing the loop body, guaranteeing at least one execution.',
  },
  {
    id: 'u05-mcq-06',
    questionNumber: 6,
    question: 'What character automatically terminates every valid character string in C?',
    choices: ['Newline (\\n)', 'Space ( )', 'Null character (\\0)', 'Semicolon (;)'],
    correctIndex: 2,
    explanation:
      'Strings in C are character arrays terminated by the null character `\\0` (ASCII value 0) to mark the end of the string.',
  },
  {
    id: 'u05-mcq-07',
    questionNumber: 7,
    question: 'What type of programming error occurs when a mathematically valid program produces incorrect output due to flawed developer reasoning?',
    choices: ['Syntax Error', 'Runtime Error', 'Logical Error', 'Compilation Error'],
    correctIndex: 2,
    explanation:
      'A logical error occurs when code compiles and runs cleanly but produces incorrect results due to flawed logic or incorrect formulas.',
  },
  {
    id: 'u05-mcq-08',
    questionNumber: 8,
    question: 'Which operator returns the remainder after integer division in C?',
    choices: ['/', '% (Modulus)', '^', '&'],
    correctIndex: 1,
    explanation:
      'The modulus operator `%` returns the remainder after integer division (e.g., `7 % 3 = 1`).',
  },
  {
    id: 'u05-mcq-09',
    questionNumber: 9,
    question: 'How many bits are used by standard ASCII to represent each character code?',
    choices: ['4 bits', '7 bits', '8 bits', '16 bits'],
    correctIndex: 1,
    explanation:
      'Standard ASCII uses 7 bits to encode 128 unique character symbols (values 0 to 127).',
  },
  {
    id: 'u05-mcq-10',
    questionNumber: 10,
    question: 'What is the index of the first element in any C array of size N?',
    choices: ['-1', '0', '1', 'N'],
    correctIndex: 1,
    explanation:
      'C arrays use zero-based indexing; the first element is at index `0` and the last element is at index `N - 1`.',
  },
];

export const COMPUTER_UNIT5_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // Section 5.1 Review Questions (p. 260)
  {
    id: 'u05-sec51-vsq',
    questionNumber: 1,
    category: 'very-short',
    title: 'Very Short Answer Questions — Programming Concepts',
    prompt: 'Provide concise, technically precise answers to the textbook questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'Which codes are used in assembly language?',
        answer:
          '**Assembly Language Codes:** Assembly language uses symbolic **mnemonics** (such as `MOV`, `ADD`, `SUB`, `JMP`) and register abbreviations rather than binary zeros and ones.',
      },
      {
        label: 'b',
        prompt: 'Define source code and object code.',
        answer:
          '**Source Code vs Object Code:**\n' +
          '* **Source Code:** Human-readable program instructions written by a developer in a high-level programming language (e.g., `main.c`).\n' +
          '* **Object Code:** Machine-readable binary code (`.obj` or `.o`) generated by a compiler or assembler from the source code.',
      },
      {
        label: 'c',
        prompt: 'Give any two examples of 4GL and 3GL programming languages.',
        answer:
          '**Examples:** 3GL: **C** and **Pascal**. 4GL: **SQL** (Structured Query Language) and **MATLAB**.',
      },
      {
        label: 'd',
        prompt: 'Give examples of a compiler and an interpreter.',
        answer:
          '**Examples:** Compiler: **GCC** (GNU Compiler Collection for C). Interpreter: **CPython** (Python language interpreter).',
      },
      {
        label: 'e',
        prompt: 'What kinds of errors can be found in programming?',
        answer:
          '**Types of Errors:** (1) **Syntax Errors** (rule violations), (2) **Runtime Errors** (crashes during execution), and (3) **Logical Errors** (semantic mistakes causing incorrect results).',
      },
      {
        label: 'f',
        prompt: 'What is Pseudocode?',
        answer:
          '**Pseudocode:** An informal, high-level English-like description of an algorithm that outlines program logic using structured constructs without strict syntax rules.',
      },
    ],
  },
  {
    id: 'u05-sec51-sq',
    questionNumber: 2,
    category: 'short',
    title: 'Short Answer Questions — Programming Concepts',
    prompt: 'Provide complete, structured answers with explanations:',
    subparts: [
      {
        label: 'a',
        prompt: 'Define programming language. List its types.',
        answer:
          '**Programming Language:** A formalized vocabulary and grammatical syntax used to construct computer programs that execute on hardware.\n\n' +
          '**Types:** Low-Level Languages (Machine Language, Assembly Language) and High-Level Languages (Procedural 3GL, Declarative 4GL, Logic/AI 5GL).',
      },
      {
        label: 'b',
        prompt: 'What is a low level programming language? Write its types.',
        answer:
          '**Low-Level Language:** A programming language that corresponds closely to the hardware architecture of a computer.\n\n' +
          '**Types:** (1) **Machine Language (1GL):** Binary code ($0$ and $1$) directly executed by the CPU, and (2) **Assembly Language (2GL):** Symbolic mnemonics translated via an assembler.',
      },
      {
        label: 'c',
        prompt: 'What do you mean by machine level language? List its merits and demerits.',
        answer:
          '**Machine Level Language:** The native binary language ($0$ and $1$) understood directly by computer hardware.\n\n' +
          '**Merits:** Fastest possible execution speed; direct hardware access with no translation needed.\n\n' +
          '**Demerits:** Extremely difficult to write and debug; completely machine-dependent (non-portable); highly error-prone.',
      },
      {
        label: 'd',
        prompt: 'What is high level language? Write its merits and demerits.',
        answer:
          '**High-Level Language:** A language utilizing English-like words and mathematical syntax that abstracts away underlying hardware details (e.g., C, Python, Java).\n\n' +
          '**Merits:** Easy to learn, write, and debug; machine-independent (portable across different CPUs).\n\n' +
          '**Demerits:** Requires compilation or interpretation before execution; slower runtime execution compared to hand-tuned machine code.',
      },
      {
        label: 'e',
        prompt: 'Differentiate between a compiler and an interpreter.',
        answer:
          '**Compiler vs Interpreter:**\n\n' +
          '| Feature | Compiler | Interpreter |\n' +
          '|---|---|---|\n' +
          '| **Translation Mode** | Scans and translates entire program in one complete pass | Translates and executes code line-by-line sequentially |\n' +
          '| **Output** | Generates standalone binary object file (\`.obj\` / \`.exe\`) | No object file generated; executes code directly |\n' +
          '| **Speed** | Very fast execution after compilation | Slower execution due to continuous interpretation |\n' +
          '| **Error Reporting** | Reports all syntax errors together after scanning file | Halts execution immediately upon encountering first error |\n' +
          '| **Examples** | GCC (C), Clang, G++ | Python, Ruby, PHP |',
      },
      {
        label: 'f',
        prompt: 'What is a flowchart? Describe its standard symbols with their significance.',
        answer:
          '**Flowchart:** A visual, diagrammatic representation of the sequential steps in an algorithm.\n\n' +
          '**Standard ANSI Symbols:**\n' +
          '* **Oval (Terminal):** Indicates `START` and `STOP`.\n' +
          '* **Parallelogram (I/O):** Represents input reading (`READ`) and output display (`PRINT`).\n' +
          '* **Rectangle (Process):** Represents calculations and assignments (`Sum = A + B`).\n' +
          '* **Diamond (Decision):** Represents conditional branches (`Is A > B?`).\n' +
          '* **Small Circle (Connector):** Links disconnected paths on the same page.\n' +
          '* **Arrows (Flowlines):** Indicate the direction of logical flow.',
      },
    ],
  },

  // Section 5.2 Review Questions (p. 348-350 complete set)
  {
    id: 'u05-sec52-vsq',
    questionNumber: 3,
    category: 'very-short',
    title: 'Very Short Answer Questions — C Programming',
    prompt: 'Provide concise technical answers to the textbook questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'Who invented C and when?',
        answer:
          '**Inventor & Date:** The C programming language was invented by **Dennis Ritchie** in **1972 AD** at AT&T Bell Laboratories.',
      },
      {
        label: 'b',
        prompt: 'What is a header file?',
        answer:
          '**Header File:** A file containing declarations of standard library functions, macro definitions, and data types (e.g., `<stdio.h>`), included using `#include`.',
      },
      {
        label: 'c',
        prompt: 'What do you mean by an identifier?',
        answer:
          '**Identifier:** A user-defined name given to a variable, function, array, or structure in C, composed of letters, digits, and underscores.',
      },
      {
        label: 'd',
        prompt: 'Define data type in C.',
        answer:
          '**Data Type:** A classification that specifies the type and range of values a variable can hold and the set of operations that can be performed on it.',
      },
      {
        label: 'e',
        prompt: 'Define local and global variables.',
        answer:
          '**Local vs Global Variables:**\n' +
          '* **Local Variable:** Declared inside a function or block; accessible only within that block.\n' +
          '* **Global Variable:** Declared outside all functions; accessible throughout the entire program.',
      },
      {
        label: 'f',
        prompt: 'What do you mean by a compound statement?',
        answer:
          '**Compound Statement (Block):** A group of two or more statements enclosed within curly braces `{ }`, treated syntactically as a single statement.',
      },
      {
        label: 'g',
        prompt: 'What is the Ternary operator?',
        answer:
          '**Ternary Operator (`?:`):** A conditional operator taking three operands: `condition ? expr1 : expr2`. It evaluates `expr1` if true, and `expr2` if false.',
      },
      {
        label: 'h',
        prompt: 'Give any two examples of formatted and unformatted input/output functions.',
        answer:
          '**Examples:** Formatted I/O: `printf()` and `scanf()`. Unformatted I/O: `getchar()` and `putchar()`.',
      },
      {
        label: 'i',
        prompt: 'Write the difference between getch() and getche().',
        answer:
          '**getch() vs getche():** Both read a single character from the console without waiting for Enter; `getche()` echoes the typed character onto the screen, while `getch()` does not.',
      },
      {
        label: 'j',
        prompt: 'Which command is used to read multiple data values of different data types in C?',
        answer:
          '**scanf() Function:** The formatted input function `scanf()` reads multiple values using format specifiers (e.g., `scanf("%d %f %s", &a, &b, str)`).',
      },
      {
        label: 'k',
        prompt: 'Which header file supports the legacy getch() command?',
        answer:
          '**Header File:** The legacy non-standard header `<conio.h>` supports `getch()`. In standard C, `<stdio.h>` with `getchar()` is used.',
      },
      {
        label: 'l',
        prompt: 'List the built-in functions to perform input operations in C.',
        answer:
          '**Input Functions:** `scanf()`, `getchar()`, `fgets()`, `getc()`, and `fgetc()`.',
      },
      {
        label: 'm',
        prompt: 'What is iteration?',
        answer:
          '**Iteration:** The process of repeatedly executing a block of statements within a loop until a specified condition is satisfied.',
      },
      {
        label: 'n',
        prompt: 'List any three unconditional jump statements in C.',
        answer:
          '**Unconditional Statements:** `break`, `continue`, and `goto` (as well as `return`).',
      },
      {
        label: 'o',
        prompt: 'Write the difference between break and continue.',
        answer:
          '**break vs continue:** `break` terminates the loop completely, transferring control outside; `continue` skips the remaining statements in the current iteration and jumps to the next cycle.',
      },
      {
        label: 'p',
        prompt: 'What do you mean by a nested loop?',
        answer:
          '**Nested Loop:** A loop placed entirely inside the body of another outer loop (e.g., an inner `for` loop inside an outer `for` loop, used for matrix processing).',
      },
      {
        label: 'q',
        prompt: 'List the types of loops with examples in C.',
        answer:
          '**Loop Types:** (1) `for` loop (entry-controlled), (2) `while` loop (entry-controlled), and (3) `do-while` loop (exit-controlled).',
      },
      {
        label: 'r',
        prompt: 'Write any four string handling functions in C.',
        answer:
          '**String Functions (`<string.h>`):** `strlen()` (length), `strcpy()` (copy), `strcat()` (concatenate), and `strcmp()` (compare).',
      },
      {
        label: 's',
        prompt: 'List the different types of arrays in C.',
        answer:
          '**Array Types:** (1) **One-Dimensional (1D) Array** (linear list), and (2) **Multi-Dimensional Array** (such as 2D matrices or 3D grids).',
      },
    ],
  },
  {
    id: 'u05-sec52-sq',
    questionNumber: 4,
    category: 'short',
    title: 'Short Answer Questions — C Programming Concepts',
    prompt: 'Provide complete, structured answers with explanations:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is C programming? List its features.',
        answer:
          '**C Programming:** A procedural, general-purpose programming language developed by Dennis Ritchie at Bell Labs in 1972.\n\n' +
          '**Features:** Middle-level language, structured modularity (functions), direct pointer memory access, rich built-in operators, and high portability.',
      },
      {
        label: 'b',
        prompt: 'Write the advantages and disadvantages of C programming.',
        answer:
          '**Advantages:** Highly efficient and fast execution, close hardware control via pointers, extensive library functions, and portable across platforms.\n\n' +
          '**Disadvantages:** No automatic garbage collection, strict manual memory management (risk of memory leaks), and lacks built-in object-oriented features like classes and inheritance.',
      },
      {
        label: 'c',
        prompt: 'What is the C preprocessor? Write its features.',
        answer:
          '**C Preprocessor:** A micro-compiler that processes the source program before actual compilation takes place.\n\n' +
          '**Features:** File inclusion (`#include`), macro substitution (`#define`), and conditional compilation (`#ifdef`, `#ifndef`).',
      },
      {
        label: 'd',
        prompt: 'What are header files? List different header files with their uses.',
        answer:
          '**Header Files:** Files with `.h` extension containing function declarations and macro definitions.\n\n' +
          '**Examples:** `<stdio.h>` (input/output), `<math.h>` (mathematical functions like `sqrt`, `pow`), `<string.h>` (string handling), `<stdlib.h>` (dynamic memory allocation).',
      },
      {
        label: 'e',
        prompt: 'Define the terms keywords, identifiers, and tokens.',
        answer:
          '**Definitions:**\n' +
          '* **Token:** The smallest individual building block of a C program recognized by the compiler.\n' +
          '* **Keywords:** Reserved words with predefined meanings (32 standard words in C).\n' +
          '* **Identifiers:** Names created by programmers for variables, functions, and arrays.',
      },
      {
        label: 'f',
        prompt: 'Write the difference between while and do-while loop.',
        answer:
          '**while vs do-while Loop:**\n\n' +
          '| Feature | while Loop | do-while Loop |\n' +
          '|---|---|---|\n' +
          '| **Type** | Entry-controlled loop | Exit-controlled loop |\n' +
          '| **Condition Check** | Evaluated before the loop body executes | Evaluated after the loop body executes |\n' +
          '| **Minimum Executions** | 0 times (if initial condition is false) | At least 1 time guaranteed |\n' +
          '| **Syntax** | `while (cond) { ... }` | `do { ... } while (cond);` |',
      },
      {
        label: 'g',
        prompt: 'Write the difference between for and while loop.',
        answer:
          '**for vs while Loop:**\n' +
          '* **for Loop:** Best suited for deterministic iterations where the number of cycles is known in advance. Bundles initialization, condition, and increment in a single line header.\n' +
          '* **while Loop:** Best suited for indeterminate iterations where the loop terminates based on an external event or dynamic condition.',
      },
      {
        label: 'h',
        prompt: 'What is an Array? Write its advantages and disadvantages.',
        answer:
          '**Array:** A collection of data elements of the same data type stored in contiguous memory locations under a single name.\n\n' +
          '**Advantages:** Clean organization, easy random access using indices ($0$ to $n-1$), simplifies sorting and matrix algebra.\n\n' +
          '**Disadvantages:** Fixed size allocated at compile time (cannot dynamically grow/shrink in standard C), elements must share identical data type.',
      },
      {
        label: 'i',
        prompt: 'Write the difference between strcpy and strcat.',
        answer:
          '**strcpy vs strcat:**\n' +
          '* **strcpy(dest, src):** Overwrites the destination string `dest` with the contents of the source string `src`.\n' +
          '* **strcat(dest, src):** Appends (concatenates) the source string `src` onto the end of the destination string `dest`.',
      },
    ],
  },
  {
    id: 'u05-sec52-lq',
    questionNumber: 5,
    category: 'long',
    title: 'Long Answer Questions — C Programming Language',
    prompt: 'Provide comprehensive, illustrated, and academically thorough responses:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is data type in C? Describe the data types used in C in detail.',
        answer:
          '**Data Types in C:** A data type defines the domain of values a variable can hold and the amount of storage memory allocated by the compiler.\n\n' +
          '**Major Categories:**\n' +
          '1. **Basic / Primitive Data Types:**\n' +
          '   * `char` (1 byte, `%c`): Stores single character codes ($-128$ to $+127$).\n' +
          '   * `int` (4 bytes on 32/64-bit systems, `%d`): Stores whole numbers ($-2^{31}$ to $2^{31}-1$).\n' +
          '   * `float` (4 bytes, `%f`): Single-precision floating point (6 decimal digits of precision).\n' +
          '   * `double` (8 bytes, `%lf`): Double-precision floating point (15 decimal digits).\n' +
          '2. **Derived Data Types:** Arrays, Pointers, Functions, Structures (`struct`), Unions (`union`).\n' +
          '3. **Enumeration:** `enum` (user-defined named integer constants).\n' +
          '4. **Void:** `void` (represents an empty type with no values, used in function returns).',
      },
      {
        label: 'b',
        prompt: 'What do you mean by operators? Explain different types of operators in C.',
        answer:
          '**Operators in C:** Symbols that instruct the compiler to perform specific mathematical, logical, or relational operations on operands.\n\n' +
          '**Operator Types:**\n' +
          '1. **Arithmetic:** `+`, `-`, `*`, `/`, `%` (addition, subtraction, multiplication, division, modulus).\n' +
          '2. **Relational:** `==`, `!=`, `<`, `>`, `<=`, `>=` (comparisons yielding 1 for true and 0 for false).\n' +
          '3. **Logical:** `&&` (AND), `||` (OR), `!` (NOT).\n' +
          '4. **Assignment:** `=` and compound assignments (`+=`, `-=`, `*=`, `/=`).\n' +
          '5. **Increment/Decrement:** `++`, `--` (prefix and postfix).\n' +
          '6. **Conditional (Ternary):** `condition ? expr1 : expr2`.\n' +
          '7. **Bitwise:** `&`, `|`, `^`, `~`, `<<`, `>>` (bit-level operations).\n' +
          '8. **Special:** `sizeof` (evaluates byte size), `,` (comma operator).',
      },
      {
        label: 'c',
        prompt: 'Explain different types of selection/conditional statements with their syntax, flowchart, and examples.',
        answer:
          '**Selection Statements in C:**\n' +
          '1. **Simple `if` Statement:** Executes a code block only if the test condition evaluates to true.\n' +
          '2. **`if-else` Statement:** Provides two alternative execution paths (one for true, one for false).\n' +
          '3. **`else-if` Ladder:** Evaluates a series of conditions sequentially until one evaluates to true.\n' +
          '4. **Nested `if`:** An `if` statement placed inside another `if` block for multi-level testing.\n' +
          '5. **`switch-case` Statement:** Selects among multiple execution cases based on an integer or character value, using `break` statements to prevent fall-through.',
      },
      {
        label: 'd',
        prompt: 'Describe different types of loops in C with flowchart and examples.',
        answer:
          '**Loops in C:**\n' +
          '1. **`for` Loop:** Ideal for counting loops where iteration count is known in advance. Format: `for(initialization; condition; increment)`.\n' +
          '2. **`while` Loop:** Entry-controlled loop that tests condition before execution. Ideal when loop count depends on input data.\n' +
          '3. **`do-while` Loop:** Exit-controlled loop testing condition at the bottom. Guarantees the body executes at least once.',
      },
    ],
  },
];

export const COMPUTER_UNIT5_REVISION_CONCEPTS = [
  {
    title: 'Language Translators Triad',
    summary:
      'Assemblers convert assembly mnemonics to machine code; Compilers convert entire high-level programs to binary object files before runtime; Interpreters translate and execute high-level source code line-by-line sequentially.',
    keyTakeaway: 'Compiled code runs faster; interpreted code translates on the fly.',
  },
  {
    title: 'Standard Flowchart Geometry',
    summary:
      'Oval = Terminal (Start/Stop); Parallelogram = I/O; Rectangle = Process/Calculation; Diamond = Decision; Circle = Connector.',
    keyTakeaway: 'Every decision diamond has at least two exit paths (True/False).',
  },
  {
    title: 'Standard C11/C17 Architecture',
    summary:
      'Always write `int main(void)` with `return 0;`. Avoid non-standard headers (`conio.h`) and non-standard functions (`clrscr`, `getch`, `strrev`); use standard `<stdio.h>` and standard loops.',
    keyTakeaway: 'Portable C code compiles cleanly across GCC, Clang, and MSVC without legacy dependencies.',
  },
  {
    title: 'Array Indexing and Strings',
    summary:
      'Arrays in C are zero-indexed ($0$ to $n-1$). Strings are character arrays terminated by the null character `\\0`. Matrix operations require nested loops matching row and column indices.',
    keyTakeaway: 'A string of length $N$ requires an array buffer of at least $N + 1$ bytes for the null terminator `\\0`.',
  },
];
