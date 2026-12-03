import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const CSC115_UNIT1_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u1-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u1',
    unitNumber: 1,
    resourceType: 'notes',
    title: 'Unit 1 — Problem Solving with Computer: Complete Notes & Worked Examples',
    summary:
      'Complete lecture notes for CSC115 Unit 1 covering problem analysis, algorithms, pseudocode, visual flowcharts, history of C, structure of a C program, compilation, debugging, testing, and documentation.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 1:** Problem Solving with Computer (2 Lecture Hours)  
**Syllabus Topics:** Problem analysis, Algorithms and Flowchart, Coding, Compilation and Execution, History of C, Structure of C program, Debugging, Testing and Documentation.

### Learning Objectives
After studying this unit, you will be able to:
- Analyze a computational problem by identifying inputs, outputs, constraints, and processing rules before writing code.
- Design clear, finite algorithms and represent them in pseudocode or standard visual flowcharts.
- Summarize the historical development and standardization of the C programming language.
- Write a properly structured C program with comments, preprocessor directives, and \`main()\`.
- Distinguish syntax, linker, runtime, and logical errors, and explain the roles of testing, debugging, and documentation.

### Why This Unit Matters
Good programming begins with clear problem analysis. Jumping straight to C code before understanding inputs, edge cases, and logic leads to avoidable bugs.

---

## 1. Problem Analysis

Problem solving with computers means analyzing a problem, designing a logical method to solve it, representing that method as an algorithm or flowchart, writing a program, translating and executing it, testing the result, and correcting errors.

Before coding, answer these questions:
1. What is the exact problem to solve?
2. What data must be supplied as **input**?
3. What result is required as **output**?
4. What mathematical or logical rules apply?
5. What are the valid and invalid input ranges (**constraints**)?
6. Are there special cases, such as zero, negative values, or equal values?

| Item | Meaning | Example: Rectangle Area |
|---|---|---|
| **Input** | Data supplied | Length and breadth |
| **Process** | Operations performed | \`area = length * breadth\` |
| **Output** | Required result | Area |
| **Constraint** | Validity condition | Length and breadth are non-negative |

---

## 2. Algorithms and Pseudocode

An **algorithm** is a finite, ordered, and unambiguous sequence of steps used to solve a problem or perform a task.

### Characteristics of a Good Algorithm
- **Input:** Accepts zero or more clearly specified inputs.
- **Output:** Produces at least one result.
- **Definiteness:** Every step has a clear, unambiguous meaning.
- **Finiteness:** Terminates after a finite number of steps.
- **Effectiveness:** Each step is basic enough to be carried out.
- **Generality:** Solves every valid instance of the stated problem, not merely one example.

### Pseudocode
**Pseudocode** is an informal, programming-language-independent way to write an algorithm using structured English.

\`\`\`text
START
READ A, B
IF A > B THEN
    DISPLAY A
ELSE
    DISPLAY B
END IF
STOP
\`\`\`

---

## 3. Flowcharts

A **flowchart** is a graphical representation of program logic using standard symbols and directional arrows.

| Symbol | Standard Shape | Purpose |
|---|---|---|
| **Terminal** | Oval | Marks Start or End |
| **Input / Output** | Parallelogram | Reads input or displays output |
| **Process** | Rectangle | Calculation, assignment, or processing step |
| **Decision** | Diamond | Tests a condition and branches (Yes/No) |
| **Flow Line** | Arrow | Shows the direction of control |
| **Connector** | Small circle | Joins separated parts of a flowchart |

### Algorithm vs Flowchart

| Basis | Algorithm | Flowchart |
|---|---|---|
| **Representation** | Written steps or pseudocode | Diagram with standard symbols and arrows |
| **Preparation** | Usually quicker to write | Takes more time to draw cleanly |
| **Best for** | Describing detailed step-by-step logic | Visualizing branches, loops, and control flow |
| **Modification** | Easy to edit text | May require redrawing layout |
| **Language dependence** | Independent of C syntax | Independent of C syntax |

---

## 4. History of C Language

C was developed by **Dennis M. Ritchie** at **Bell Laboratories** in the early 1970s, influenced by earlier languages **BCPL** (Martin Richards, 1967) and **B** (Ken Thompson, ~1970). C was used to develop and rewrite the **UNIX** operating system.

| Year | Milestone |
|---|---|
| **1967** | BCPL developed by Martin Richards |
| **~1970** | B developed by Ken Thompson |
| **Early 1970s** | C developed by Dennis Ritchie at Bell Laboratories |
| **1978** | Kernighan & Ritchie published *The C Programming Language* (K&R C) |
| **1989 / 1990** | ANSI C (C89) and ISO C (C90) standardized |
| **1999** | C99 introduced \`long long\`, \`//\` comments, \`<stdbool.h>\`, etc. |
| **2011 / 2018 / 2024** | C11, C17/C18, and C23 standards |

---

## 5. Structure of a C Program

A typical C program is organized into the following sections:

1. **Documentation / Comment section:** \`/* ... */\` or \`// ...\` describing the program.
2. **Preprocessor / Link section:** \`#include <stdio.h>\` to include standard library declarations.
3. **Definition section:** \`#define\` symbolic macros.
4. **Global declaration section:** Global variables and function prototypes (when needed).
5. **\`main()\` function:** The entry point where execution begins.
6. **User-defined functions:** Helper functions defined by the programmer (when needed).

> **Important:** A preprocessor directive begins with \`#\` and is handled before compilation. It is not a C statement and does **not** end with a semicolon.

---

## 6. Coding, Compilation, Execution, Debugging, Testing & Documentation

A C program normally passes through:
1. **Preprocessing:** Expands \`#include\` and \`#define\`.
2. **Compilation:** Checks syntax/types and translates C code into object code.
3. **Linking:** Combines object code with library code to produce an executable.
4. **Loading and Execution:** Loads the executable into memory and runs it.

### Program Errors

| Error Type | Meaning | Example |
|---|---|---|
| **Syntax error** | Violates C grammar rules | Missing \`;\` |
| **Compile-time type/constraint error** | Invalid type or argument usage | Incompatible argument type |
| **Linker error** | Missing function definition or library | Misspelled \`printf\` or unlinked \`-lm\` |
| **Runtime error** | Fails during execution | Division by zero or invalid memory access |
| **Logical error** | Runs without crashing but gives wrong output | Using \`+\` instead of \`*\` for area |

- **Testing** runs the program with selected inputs (including boundary cases) to verify expected outputs.
- **Debugging** locates, analyzes, and fixes defects.
- **Documentation** records purpose, inputs, outputs, assumptions, and usage.

---

## 7. Worked Examples

### Worked Example 1: Area of a Rectangle
\`\`\`c
#include <stdio.h>

int main(void)
{
    double length, breadth, area;

    printf("Enter length and breadth: ");
    scanf("%lf %lf", &length, &breadth);

    area = length * breadth;
    printf("Area = %.2f\\n", area);

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter length and breadth: 12 5
Area = 60.00
\`\`\`

### Worked Example 2: Structured C Program to Add Two Integers
\`\`\`c
/* Program to add two integers */
#include <stdio.h>          /* Header file */
#define MESSAGE "Sum"       /* Symbolic macro */

int main(void)              /* Main function */
{
    int first, second, sum;

    printf("Enter two integers: ");
    scanf("%d %d", &first, &second);

    sum = first + second;
    printf("%s = %d\\n", MESSAGE, sum);

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter two integers: 14 26
Sum = 40
\`\`\``,
  },
  {
    id: 'csit-2079-csc115-u1-exercises',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u1',
    unitNumber: 1,
    resourceType: 'textbook_questions',
    title: 'Unit 1 — Solved Exercises & Practice Problems',
    summary:
      'Complete theoretical, algorithmic, flowchart, C programming, and debugging questions with step-by-step solutions for Unit 1.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'All exercises below include complete answers, visual flowcharts where relevant, and compiler-verified C programs.',
    questions: [
      {
        question: 'What do you mean by Problem Solving? Explain how C language is used to solve problems.',
        answer: `**Problem solving** is a systematic process of understanding a problem and developing a sequence of logical steps that produces the required result.

A computer-based problem-solving process normally includes:
1. **Problem definition:** State exactly what must be solved.
2. **Problem analysis:** Identify inputs, outputs, constraints, and required calculations.
3. **Solution design:** Prepare an algorithm, pseudocode, or flowchart.
4. **Coding:** Translate the designed solution into C statements.
5. **Compilation and linking:** Translate source code and combine required library code into an executable.
6. **Execution:** Run the program with input data.
7. **Testing and debugging:** Compare actual results with expected results and fix errors.
8. **Documentation and maintenance:** Record how the program works and update it when requirements change.

**How C is used:** C provides data types to represent information, operators for calculations, I/O functions to communicate with users, and control statements to direct execution. The programmer writes source code in a \`.c\` file, compiles it, and runs the resulting executable.

\`\`\`c
#include <stdio.h>

int main(void)
{
    double length, breadth, area;

    printf("Enter length and breadth: ");
    scanf("%lf %lf", &length, &breadth);

    area = length * breadth;
    printf("Area = %.2f\\n", area);

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter length and breadth: 12 5
Area = 60.00
\`\`\``,
      },
      {
        question: 'What is an algorithm? What are the similarities between an algorithm and a flowchart?',
        answer: `An **algorithm** is a finite, ordered, and unambiguous sequence of steps used to solve a problem or perform a task.

### Characteristics of a Good Algorithm
- **Input:** Accepts zero or more clearly specified inputs.
- **Output:** Produces at least one result.
- **Definiteness:** Every step has a clear meaning.
- **Finiteness:** Terminates after a finite number of steps.
- **Effectiveness:** Each step is basic enough to be carried out.
- **Generality:** Solves every valid instance of the stated problem.

### Similarities Between an Algorithm and a Flowchart
- Both represent the logic of a solution before coding.
- Both show the sequence of operations and decisions.
- Both help detect missing or incorrect steps early.
- Both are independent of any specific programming language.
- Both guide writing, testing, and explaining a program.

**Key difference:** An algorithm expresses steps in words or pseudocode, whereas a flowchart represents the logic graphically using standard symbols and arrows.`,
      },
      {
        question: 'Explain the history of the C language briefly.',
        answer: `C was developed by **Dennis M. Ritchie** at **Bell Laboratories** in the early 1970s. Its design was influenced by **BCPL** (Martin Richards, 1967) and **B** (Ken Thompson, around 1970). C was used to develop and rewrite the **UNIX** operating system, which led to its widespread adoption.

### Key Milestones
- **1967:** BCPL developed by Martin Richards.
- **~1970:** Ken Thompson developed B.
- **Early 1970s:** Dennis Ritchie developed C at Bell Laboratories.
- **1978:** Brian Kernighan and Dennis Ritchie published *The C Programming Language* (K&R C).
- **1989 / 1990:** ANSI approved C89 and ISO published C90.
- **1999:** C99 introduced improvements such as \`long long\`, \`//\` comments, and \`<stdbool.h>\`.
- **2011 / 2018 / 2024:** C11, C17/C18, and C23 standards were published.

C remains foundational for operating systems, compilers, embedded systems, and performance-critical software.`,
      },
      {
        question: 'Explain the structure of a C program with an example.',
        answer: `A C program is commonly organized into six sections:
1. **Documentation / Comment section:** Describes the program (\`/* ... */\` or \`// ...\`).
2. **Preprocessor / Link section:** Includes header files using \`#include\`.
3. **Definition section:** Defines symbolic macros using \`#define\`.
4. **Global declaration section:** Declares global variables and function prototypes (when needed).
5. **\`main()\` function:** The entry point where execution begins.
6. **User-defined functions:** Additional functions called by \`main()\` or other functions.

### Example
\`\`\`c
/* Program to add two integers */
#include <stdio.h>
#define MESSAGE "Sum"

int main(void)
{
    int first, second, sum;

    printf("Enter two integers: ");
    scanf("%d %d", &first, &second);

    sum = first + second;
    printf("%s = %d\\n", MESSAGE, sum);

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter two integers: 14 26
Sum = 40
\`\`\`

**Explanation:** \`#include <stdio.h>\` provides declarations for \`printf\` and \`scanf\`. \`#define MESSAGE "Sum"\` defines a macro. \`main()\` executes the program logic and \`return 0;\` signals successful termination.`,
      },
      {
        question:
          'Write an algorithm and draw a flowchart to determine whether an integer is positive, negative, zero, odd, even, or prime.',
        answer: `The input is treated as an integer because odd/even and prime are integer properties. Sign, parity, and primality are evaluated separately. Zero is even and not prime; negative numbers are not prime under the standard definition.

### Algorithm
1. Start.
2. Read integer \`n\`.
3. If \`n > 0\`, display \`Positive\`; else if \`n < 0\`, display \`Negative\`; else display \`Zero\`.
4. If \`n % 2 == 0\`, display \`Even\`; else display \`Odd\`.
5. If \`n < 2\`, display \`Not Prime\` and go to Step 9.
6. Set \`i = 2\` and \`isPrime = 1\`.
7. While \`i <= n / i\`, if \`n % i == 0\`, set \`isPrime = 0\` and stop the loop; otherwise increment \`i\` by \`1\`.
8. If \`isPrime == 1\`, display \`Prime\`; else display \`Not Prime\`.
9. Stop.

### Flowchart
![Flowchart: Sign, Parity (Odd/Even), and Primality of an Integer n](/images/csit/csc115/unit1-sign-parity-prime.svg)

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int n, i, isPrime = 1;

    printf("Enter an integer: ");
    if (scanf("%d", &n) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    if (n > 0)
        printf("Positive\\n");
    else if (n < 0)
        printf("Negative\\n");
    else
        printf("Zero\\n");

    if (n % 2 == 0)
        printf("Even\\n");
    else
        printf("Odd\\n");

    if (n < 2)
    {
        isPrime = 0;
    }
    else
    {
        for (i = 2; i <= n / i; i++)
        {
            if (n % i == 0)
            {
                isPrime = 0;
                break;
            }
        }
    }

    if (isPrime == 1)
        printf("Prime\\n");
    else
        printf("Not Prime\\n");

    return 0;
}
\`\`\`

**Sample Output (Input: \`17\`):**
\`\`\`text
Enter an integer: 17
Positive
Odd
Prime
\`\`\`

**Why \`i <= n / i\`?** It checks divisors up to $\\sqrt{n}$ without multiplying \`i * i\`, avoiding integer overflow for large \`n\`.`,
      },
      {
        question: 'Write an algorithm and draw a flowchart to find the real roots of the quadratic equation $ax^2 + bx + c = 0$.',
        answer: `For a quadratic equation ($a \\neq 0$), the discriminant is:
$$D = b^2 - 4ac$$
- If $D > 0$: two distinct real roots.
- If $D = 0$: one repeated real root.
- If $D < 0$: no real roots.
If $a = 0$, the equation is linear ($bx + c = 0$) or degenerate, so checking $a = 0$ first prevents division by zero.

### Algorithm
1. Start.
2. Read \`a\`, \`b\`, and \`c\`.
3. If \`a == 0\`:
   - If \`b != 0\`, compute \`x = -c / b\` and display the linear root.
   - Else if \`c == 0\`, display \`Infinitely many solutions\`.
   - Else display \`No solution\`.
   - Stop.
4. Compute \`D = b * b - 4 * a * c\`.
5. If \`D > 0\`, compute \`r1 = (-b + sqrt(D)) / (2 * a)\` and \`r2 = (-b - sqrt(D)) / (2 * a)\`, and display both roots.
6. Else if \`D == 0\`, compute \`r = -b / (2 * a)\` and display the repeated root.
7. Else display \`No real roots\`.
8. Stop.

### Flowchart
![Flowchart: Real Roots of Quadratic Equation ax^2 + bx + c = 0](/images/csit/csc115/unit1-quadratic-roots.svg)`,
      },
      {
        question: 'Differentiate between an algorithm and pseudocode.',
        answer: `An **algorithm** is the logical, finite method for solving a problem. **Pseudocode** is a specific written format used to express that method.
- An algorithm can be written as numbered English steps, a flowchart, or pseudocode.
- Pseudocode uses structured, code-like statements (\`IF\`, \`ELSE\`, \`WHILE\`) without requiring exact C syntax.`,
      },
      {
        question: 'Why are testing and debugging both necessary in program development?',
        answer: `**Testing** executes a program with selected inputs (including normal and boundary cases) to check whether actual results match expected results. **Debugging** locates, analyzes, and fixes the root cause of any defect found during testing. A program can compile cleanly with zero syntax errors and still contain logical or runtime bugs, so both steps are essential.`,
      },
      {
        question: 'Write an algorithm, draw a flowchart, and write a C program to find the largest among three numbers.',
        answer: `### Algorithm
1. Start.
2. Read \`a\`, \`b\`, and \`c\`.
3. Set \`largest = a\`.
4. If \`b > largest\`, set \`largest = b\`.
5. If \`c > largest\`, set \`largest = c\`.
6. Display \`largest\`.
7. Stop.

### Flowchart
![Flowchart: Largest Among Three Numbers](/images/csit/csc115/unit1-largest-of-three.svg)

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    double a, b, c, largest;

    printf("Enter three numbers: ");
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    largest = a;
    if (b > largest)
        largest = b;
    if (c > largest)
        largest = c;

    printf("Largest = %.2f\\n", largest);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter three numbers: 12 8 19
Largest = 19.00
\`\`\``,
      },
      {
        question: 'Write an algorithm and C program to calculate the factorial of a non-negative integer.',
        answer: `### Algorithm
1. Start and read non-negative integer \`n\`.
2. Set \`factorial = 1\` and \`i = 1\`.
3. While \`i <= n\`, multiply \`factorial = factorial * i\` and increment \`i\` by \`1\`.
4. Display \`factorial\` and stop.

### C Program
\`\`\`c
#include <stdio.h>
#include <limits.h>

int main(void)
{
    unsigned int n, i;
    unsigned long long factorial = 1;

    printf("Enter a non-negative integer: ");
    if (scanf("%u", &n) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    for (i = 1; i <= n; i++)
    {
        if (factorial > ULLONG_MAX / i)
        {
            printf("Factorial is too large for unsigned long long.\\n");
            return 1;
        }
        factorial *= i;
    }

    printf("%u! = %llu\\n", n, factorial);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a non-negative integer: 5
5! = 120
\`\`\`
**Note:** Initializing \`factorial = 1\` ensures \`0! = 1\` is handled automatically.`,
      },
      {
        question: 'Write a C program to determine whether a given year is a leap year.',
        answer: `A year is a leap year if it is divisible by \`400\`, or if it is divisible by \`4\` and not by \`100\`.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int year;

    printf("Enter year: ");
    if (scanf("%d", &year) != 1 || year <= 0)
    {
        printf("Enter a positive year.\\n");
        return 1;
    }

    if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0))
        printf("%d is a leap year.\\n", year);
    else
        printf("%d is not a leap year.\\n", year);

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter year: 2000
2000 is a leap year.
\`\`\``,
      },
      {
        question: 'Predict the output of the following code:\n```c\nint x = 5;\nint y = 2;\nprintf("%d %d\\n", x / y, x % y);\n```',
        answer: `**Output:**
\`\`\`text
2 1
\`\`\`
**Explanation:** Both \`x\` and \`y\` are \`int\`, so \`/\` performs integer division (\`5 / 2 = 2\`) and \`%\` gives the remainder (\`5 % 2 = 1\`).`,
      },
      {
        question: 'Find and correct the logical error in the following code:\n```c\nint length = 5, breadth = 3;\nint area = 2 * (length + breadth);\n```',
        answer: `The formula \`2 * (length + breadth)\` computes the **perimeter** of a rectangle, not its area.
- Correct area: \`int area = length * breadth;\`
- Perimeter: \`int perimeter = 2 * (length + breadth);\``,
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u1-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u1',
    unitNumber: 1,
    resourceType: 'mcqs',
    title: 'Unit 1 — Multiple Choice Questions (MCQs)',
    summary: 'Practice MCQs covering algorithms, flowcharts, C history, program structure, and errors.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Select an option and click Check Answer to verify your understanding of Unit 1.',
    questions: [
      {
        question: 'Which flowchart symbol is used to represent a decision or condition?',
        options: ['Oval', 'Rectangle', 'Parallelogram', 'Diamond'],
        correctIndex: 3,
        answer: 'A diamond represents a decision/condition with branching paths such as Yes and No.',
      },
      {
        question: 'Who developed the C programming language at Bell Laboratories?',
        options: ['Ken Thompson', 'Dennis M. Ritchie', 'Martin Richards', 'Bjarne Stroustrup'],
        correctIndex: 1,
        answer: 'Dennis M. Ritchie developed C in the early 1970s at Bell Laboratories.',
      },
      {
        question: 'Which stage combines object code with library code to produce an executable?',
        options: ['Preprocessing', 'Linking', 'Tokenization', 'Documentation'],
        correctIndex: 1,
        answer: 'Linking resolves external references and combines object files with required libraries.',
      },
      {
        question: 'A program compiles and runs without crashing, but prints the perimeter instead of the area. What kind of error is this?',
        options: ['Syntax error', 'Linker error', 'Logical error', 'Preprocessor error'],
        correctIndex: 2,
        answer: 'A logical error occurs when the program is syntactically valid and runs, but produces an incorrect result due to flawed logic.',
      },
      {
        question: 'Which statement about preprocessor directives such as #include <stdio.h> is correct?',
        options: [
          'They must always end with a semicolon',
          'They are executed at runtime after main()',
          'They begin with # and are processed before normal compilation',
          'They are only allowed inside main()',
        ],
        correctIndex: 2,
        answer: 'Preprocessor directives start with # and are handled before the main compilation stage; they do not end with semicolons.',
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u1-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u1',
    unitNumber: 1,
    resourceType: 'resources',
    title: 'Unit 1 — Quick Revision & Exam Checklist',
    summary: 'High-yield revision summary for Unit 1: Problem Solving with Computer.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Quick Revision — Unit 1

- **Problem-solving sequence:** Define → Analyze → Design (Algorithm/Flowchart) → Code → Compile/Link → Execute → Test/Debug → Document.
- **Algorithm:** Finite, unambiguous sequence of effective steps.
- **Flowchart symbols:** Oval (Start/End), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision), Arrow (Flow).
- **Quadratic discriminant:** $D = b^2 - 4ac$ ($D > 0$: 2 real roots; $D = 0$: 1 repeated real root; $D < 0$: no real roots; check $a = 0$ first).
- **Prime numbers:** Integers greater than \`1\` with exactly two positive divisors (\`1\` and itself). \`0\` is even and not prime.
- **Compilation success does not guarantee logical correctness:** Always test normal and boundary cases.`,
  },
];
