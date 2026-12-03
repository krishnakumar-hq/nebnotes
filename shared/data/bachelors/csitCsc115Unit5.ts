import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-02T00:00:00.000Z';

export const CSC115_UNIT5_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u5-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u5',
    unitNumber: 5,
    resourceType: 'notes',
    title: 'Unit 5 — Control Statements: Complete Notes & Concepts',
    summary:
      'Comprehensive lecture notes for CSC115 Unit 5 covering sequential, selection, iteration, and jump control structures, decision-making statements, loops, switch, nested loops, exit(), and core programming patterns.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 5:** Control Statements (4 Lecture Hours)  
**Syllabus Topics:** Conditional Statements, Decision Making and Branching, Decision Making and Looping, \`exit()\` function, \`break\` and \`continue\`.

### Learning Objectives
After studying this unit, you will be able to:
- Explain how control structures alter the sequential flow of a C program.
- Write decision-making logic using \`if\`, \`if-else\`, nested \`if\`, \`else-if\` ladder, and \`switch\`.
- Repeat tasks accurately using \`for\`, \`while\`, and \`do-while\` loops, including nested loops for pattern and grid problems.
- Control loop and program termination using \`break\`, \`continue\`, \`goto\`, \`return\`, and \`exit()\`.
- Avoid common beginner errors such as using \`=\` instead of \`==\`, missing \`break\` in \`switch\`, or forgetting the semicolon after \`do-while\`.

---

## 1. Introduction to Control Statements

By default, a C program executes statements one after another from top to bottom. **Control statements** determine the order in which statements are executed based on conditions or repetition rules.

They are mainly classified into three categories:

| Category | Purpose | Statements in C |
|---|---|---|
| **Decision (Selection)** | Chooses which block of code to execute based on a condition | \`if\`, \`if-else\`, nested \`if\`, \`else-if\` ladder, \`switch\` |
| **Looping (Iteration)** | Repeats a block of code while a condition remains true | \`for\`, \`while\`, \`do-while\` |
| **Jumping (Branching)** | Transfers program control immediately to another location | \`break\`, \`continue\`, \`goto\`, \`return\` (plus \`exit()\` for program termination) |

### Three Basic Control Structures

1. **Sequential Control Structure:** Statements execute one after another in the exact order they are written.
2. **Selection (Decision) Control Structure:** Evaluates a condition and selects one path from two or more alternatives.
3. **Iteration (Looping) Control Structure:** Executes a group of statements repeatedly until a specified condition becomes false or a jump statement terminates the loop.

---

## 2. Decision-Making Statements

Decision-making statements evaluate a condition (which is **true** if non-zero and **false** if \`0\`) and execute code accordingly.

### Types of Decision-Making Statements

| Statement | Purpose |
|---|---|
| \`if\` | Executes a block only if the condition is true |
| \`if-else\` | Selects between two mutually exclusive blocks |
| Nested \`if\` | Checks a secondary condition inside another \`if\` or \`else\` block |
| \`else-if\` ladder | Tests multiple conditions sequentially from top to bottom |
| \`switch\` | Selects one branch from multiple constant integer/character cases |

### Important Operators Used in Conditions

| Operator | Meaning | Example |
|---|---|---|
| \`==\` | Equal to | \`a == b\` |
| \`!=\` | Not equal to | \`a != b\` |
| \`>\` | Greater than | \`a > b\` |
| \`<\` | Less than | \`a < b\` |
| \`>=\` | Greater than or equal to | \`a >= b\` |
| \`<=\` | Less than or equal to | \`a <= b\` |
| \`&&\` | Logical AND (both true) | \`a > 0 && b > 0\` |
| \`||\` | Logical OR (at least one true) | \`a > 0 || b > 0\` |
| \`!\` | Logical NOT (reverses truth) | \`!(a > 0)\` |

> **Important Reminder:** \`=\` is the **assignment** operator (stores a value), whereas \`==\` is the **comparison** operator (checks equality). Writing \`if (x = 5)\` assigns \`5\` to \`x\` and always evaluates as true!

### A. Simple \`if\` Statement
Executes a block of statements only when the condition is true; otherwise, skips it.

\`\`\`c
if (condition)
{
    /* statements executed when condition is true */
}
\`\`\`

### B. \`if-else\` Statement
Executes the \`if\` block when the condition is true, and the \`else\` block when the condition is false.

\`\`\`c
if (condition)
{
    /* true block */
}
else
{
    /* false block */
}
\`\`\`

### C. Nested \`if\` Statement
An \`if\` statement placed inside another \`if\` or \`else\` block. Useful when a second check depends on the first condition already being true.

\`\`\`c
if (condition1)
{
    if (condition2)
    {
        /* executed only if both condition1 and condition2 are true */
    }
}
\`\`\`

### D. \`else-if\` Ladder
Evaluates multiple conditions from top to bottom. As soon as one condition is true, its block runs and the rest of the ladder is skipped.

\`\`\`c
if (condition1)
{
    /* block 1 */
}
else if (condition2)
{
    /* block 2 */
}
else if (condition3)
{
    /* block 3 */
}
else
{
    /* default block if none of the above are true */
}
\`\`\`

> **Note on Conditional Operator (\`?:\`):** C also provides the ternary conditional operator \`condition ? expr1 : expr2\` to choose between two expressions, though it is an operator rather than a decision-making statement.

---

## 3. Looping Statements

Loops execute a block of statements repeatedly as long as a condition holds.

### A. \`for\` Loop
Best suited when the number of iterations is known in advance, because initialization, condition, and update appear together in the header.

\`\`\`c
for (initialization; condition; update)
{
    /* loop body */
}
\`\`\`

**Execution sequence:**
1. \`initialization\` runs **once** at the beginning.
2. \`condition\` is checked.
3. If true, the loop body executes.
4. \`update\` runs (e.g., \`i++\`).
5. Steps 2–4 repeat until \`condition\` becomes false.

### B. \`while\` Loop
An **entry-controlled** loop that checks the condition **before** each execution of the body. If the condition is initially false, the body runs zero times.

\`\`\`c
initialization;

while (condition)
{
    /* loop body */
    update;
}
\`\`\`

### C. \`do-while\` Loop
An **exit-controlled** loop that executes the body **first** and checks the condition **afterward**. Therefore, the loop body executes **at least once**, even if the condition is initially false.

\`\`\`c
initialization;

do
{
    /* loop body */
    update;
}
while (condition);
\`\`\`

### Comparison of All Three Loops

| Basis | \`for\` | \`while\` | \`do-while\` |
|---|---|---|---|
| **Control type** | Entry-controlled | Entry-controlled | Exit-controlled |
| **Condition checked** | Before loop body | Before loop body | After loop body |
| **Minimum executions** | Zero | Zero | One |
| **Initialization** | Usually in loop header | Usually before loop | Usually before loop |
| **Update** | Usually in loop header | Usually inside body | Usually inside body |
| **Semicolon after header** | No | No | Yes, required after \`while (condition);\` |
| **Best suited for** | Known number of iterations | Condition-based repetition | Menu-driven or at-least-once tasks |

---

## 4. Jump & Termination Statements

Jump statements transfer program control away from the normal sequence.

| Statement / Function | Action | Scope |
|---|---|---|
| \`break\` | Immediately exits the nearest enclosing loop or \`switch\` | Loops and \`switch\` |
| \`continue\` | Skips the rest of the current iteration and jumps to the next iteration | Loops only |
| \`goto\` | Jumps to a labeled statement within the same function | Same function |
| \`return\` | Exits the current function and optionally returns a value to the caller | Functions |
| \`exit(status)\` | Terminates the entire program immediately (defined in \`<stdlib.h>\`) | Entire program |

> **Important:** \`break\` and \`continue\` are not interchangeable. \`break\` leaves the loop completely, whereas \`continue\` skips only the remaining statements of the current iteration.

### Using \`exit()\` in C
The \`exit()\` library function (declared in \`<stdlib.h>\`) terminates the entire program immediately, returning a status code to the operating system (\`0\` for normal termination, non-zero such as \`1\` for an error).

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int num;

    printf("Enter a positive number: ");
    scanf("%d", &num);

    if (num <= 0)
    {
        printf("Invalid input! Terminating program.\\n");
        exit(1);
    }

    printf("You entered: %d\\n", num);
    return 0;
}
\`\`\`

**Sample Output (Input: \`-5\`):**
\`\`\`text
Enter a positive number: -5
Invalid input! Terminating program.
\`\`\`

---

## 5. \`switch\` Statement

A \`switch\` statement selects one block of code from multiple constant alternatives based on the value of an integral expression.

\`\`\`c
switch (choice)
{
    case 1:
        printf("One");
        break;

    case 2:
        printf("Two");
        break;

    default:
        printf("Invalid choice");
}
\`\`\`

**Important rules:**
- The \`switch\` expression must evaluate to an **integer, character, or enumeration** type (not \`float\`, \`double\`, or strings).
- Each \`case\` label must be a unique constant expression.
- \`break\` prevents execution from falling through into the next \`case\`.
- \`default\` is optional and executes when no \`case\` matches.

---

## 6. Nested Loop

A loop placed inside another loop is called a **nested loop**. For every single iteration of the outer loop, the inner loop runs completely from start to finish.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 3; i++)
    {
        for (j = 1; j <= 3; j++)
        {
            printf("* ");
        }

        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
* * *
* * *
* * *
\`\`\`

**Pattern rule of thumb:**
- The **outer loop** controls the number of **rows**.
- The **inner loop** controls the **columns** (or items printed in each row).

---

## 7. Important Programming Concepts

### A. Factorial
The factorial of a non-negative integer $n$ is the product of all positive integers from $1$ to $n$:
$$n! = n \\times (n - 1) \\times \\cdots \\times 2 \\times 1$$
For example, $5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$, and by definition $0! = 1$.

### B. Palindrome Number
A number is a **palindrome** if reversing its digits produces the same original number.
- \`121\` → Palindrome
- \`12321\` → Palindrome
- \`1234\` → Not a palindrome

### C. Reverse of a Number
To reverse a positive integer digit by digit:
\`\`\`c
digit = num % 10;
reverse = reverse * 10 + digit;
num = num / 10;
\`\`\`
- \`% 10\` extracts the last digit.
- \`/ 10\` removes the last digit (integer division).
- \`reverse * 10 + digit\` appends the extracted digit to the reversed number.

### D. Sum of Squares
The sum of squares of the first $n$ natural numbers is:
$$S = 1^2 + 2^2 + 3^2 + \\cdots + n^2$$
Its closed-form formula is:
$$S = \\frac{n(n + 1)(2n + 1)}{6}$$
However, when an examination question specifically instructs you to use a \`while\` loop, you must compute the sum iteratively using a \`while\` loop rather than the formula.`,
  },

  {
    id: 'csit-2079-csc115-u5-exercises',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u5',
    unitNumber: 5,
    resourceType: 'textbook_questions',
    title: 'Unit 5 Exercises & Complete Solutions (Q1–Q16)',
    summary:
      'All 16 supplied Unit 5 theory, comparison, flowchart, pattern, and programming questions with compiler-verified C programs and complete step-by-step solutions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'Every supplied exercise from Q1 to Q16 is solved below in full, with complete compilable C programs, sample inputs/outputs, comparison tables, and execution explanations.',
    questions: [
      {
        question: 'What are the different control structures used in C programming? Explain briefly.',
        answer: `A **control structure** determines the order in which statements are executed in a C program.

There are three basic types of control structures:

### 1. Sequential Control Structure
Statements are executed one after another in the order in which they are written.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int a = 10, b = 20, sum;

    sum = a + b;
    printf("Sum = %d\\n", sum);

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Sum = 30
\`\`\`

### 2. Selection (Decision) Control Structure
It allows a program to select one statement or a group of statements based on a condition.
- Examples: \`if\`, \`if-else\`, nested \`if\`, \`else-if\` ladder, \`switch\`.

\`\`\`c
if (age >= 18)
{
    printf("Eligible to vote");
}
else
{
    printf("Not eligible to vote");
}
\`\`\`

### 3. Iteration (Looping) Control Structure
It allows a group of statements to execute repeatedly until a specified condition becomes false or the loop terminates.
- Types: \`for\` loop, \`while\` loop, \`do-while\` loop.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 5; i++)
    {
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
1
2
3
4
5
\`\`\``,
      },
      {
        question:
          'What is a control statement? Write a program to select and print the largest among three numbers using if-else statement with a flowchart.',
        answer: `### Control Statement
A **control statement** is a statement in C that controls the flow of program execution according to a specified condition or requirement.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int a, b, c;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b && a >= c)
    {
        printf("Largest number = %d\\n", a);
    }
    else if (b >= a && b >= c)
    {
        printf("Largest number = %d\\n", b);
    }
    else
    {
        printf("Largest number = %d\\n", c);
    }

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter three numbers: 10 25 15
Largest number = 25
\`\`\`

### Execution Explanation
- First, \`a >= b && a >= c\` checks whether \`a\` is at least as large as both \`b\` and \`c\`.
- For \`10, 25, 15\`, the first condition is false, so control moves to \`else if (b >= a && b >= c)\`, which is true (\`25 >= 10 && 25 >= 15\`), printing \`25\`.
- Using \`>=\` ensures ties (such as \`25, 25, 10\`) are handled properly without falling into the wrong branch.

### Flowchart
\`\`\`text
          START
            |
     Input a, b, c
            |
       Is a >= b
        AND a >= c?
         /      \\
       Yes       No
        |         |
   Print a    Is b >= a
   largest    AND b >= c?
               /      \\
             Yes       No
              |         |
          Print b    Print c
          largest    largest
              \\        /
                 END
\`\`\``,
      },
      {
        question: 'Discuss different types of decision-making statements in C with their syntax.',
        answer: `Decision-making statements are used to execute different blocks of code depending on whether a condition is true or false.

### 1. Simple \`if\` Statement
Executes a block of statements only when the given condition is true.
\`\`\`c
if (condition)
{
    statements;
}
\`\`\`

### 2. \`if-else\` Statement
Executes one block when the condition is true and another block when it is false.
\`\`\`c
if (condition)
{
    statements;
}
else
{
    statements;
}
\`\`\`

### 3. Nested \`if\` Statement
An \`if\` statement placed inside another \`if\` statement is called a nested \`if\` statement.
\`\`\`c
if (condition1)
{
    if (condition2)
    {
        statements;
    }
}
\`\`\`

### 4. \`else-if\` Ladder
Used to check multiple conditions. The first true condition's block is executed.
\`\`\`c
if (condition1)
{
    statements;
}
else if (condition2)
{
    statements;
}
else if (condition3)
{
    statements;
}
else
{
    statements;
}
\`\`\`

### 5. \`switch\` Statement
Used to select one block of code from multiple alternatives based on the value of an integral expression.
\`\`\`c
switch (expression)
{
    case constant1:
        statements;
        break;

    case constant2:
        statements;
        break;

    default:
        statements;
}
\`\`\`

> **Note:** The conditional operator \`?:\` also provides a way to select between two expressions, but it is an operator, not a decision-making statement.`,
      },
      {
        question: 'Differentiate between if-else and if statement with example.',
        answer: `| \`if\` Statement | \`if-else\` Statement |
|---|---|
| Executes statements only when the condition is true. | Executes one block when true and another when false. |
| It has only one alternative block. | It has two alternative blocks. |
| No \`else\` block is required. | An \`else\` block is required in the \`if-else\` construct. |
| Suitable for optional execution. | Suitable for choosing between two alternatives. |

### Example of \`if\` Statement
\`\`\`c
#include <stdio.h>

int main(void)
{
    int age = 20;

    if (age >= 18)
    {
        printf("Eligible to vote\\n");
    }

    return 0;
}
\`\`\`
**Output:** \`Eligible to vote\`

### Example of \`if-else\` Statement
\`\`\`c
#include <stdio.h>

int main(void)
{
    int age = 16;

    if (age >= 18)
    {
        printf("Eligible to vote\\n");
    }
    else
    {
        printf("Not eligible to vote\\n");
    }

    return 0;
}
\`\`\`
**Output:** \`Not eligible to vote\``,
      },
      {
        question: 'What is branching? Explain about the branching statements.',
        answer: `### Branching
**Branching** is the process of transferring program execution from one part of the program to another instead of following the normal sequential execution.

C provides the following jump or branching statements:

### 1. \`break\` Statement
Terminates the nearest enclosing loop or \`switch\` statement.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 5; i++)
    {
        if (i == 3)
            break;

        printf("%d ", i);
    }

    return 0;
}
\`\`\`
**Output:** \`1 2\`

### 2. \`continue\` Statement
Skips the remaining statements in the current loop iteration and moves to the next iteration.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 5; i++)
    {
        if (i == 3)
            continue;

        printf("%d ", i);
    }

    return 0;
}
\`\`\`
**Output:** \`1 2 4 5\`

### 3. \`goto\` Statement
Transfers program control to a labeled statement within the same function.

\`\`\`c
#include <stdio.h>

int main(void)
{
    printf("Hello ");

    goto end;

    printf("World");

    end:
    printf("C Programming\\n");

    return 0;
}
\`\`\`
**Output:** \`Hello C Programming\`

### 4. \`return\` Statement
Terminates the execution of a function and optionally returns a value to the calling function.

\`\`\`c
int add(int a, int b)
{
    return a + b;
}
\`\`\``,
      },
      {
        question: 'What is looping? Explain different loops with examples.',
        answer: `### Looping
**Looping** is the process of executing a group of statements repeatedly until a specified condition becomes false.

There are three types of loops in C:

### 1. \`for\` Loop
Used when the number of iterations is known or when initialization, condition, and update can conveniently be written together.

\`\`\`c
for (initialization; condition; update)
{
    statements;
}
\`\`\`

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 5; i++)
    {
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

### 2. \`while\` Loop
Checks the condition **before** executing the loop body. It may execute zero or more times.

\`\`\`c
while (condition)
{
    statements;
}
\`\`\`

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i = 1;

    while (i <= 5)
    {
        printf("%d\\n", i);
        i++;
    }

    return 0;
}
\`\`\`

### 3. \`do-while\` Loop
Executes the loop body **first** and checks the condition **afterward**. Therefore, it executes at least once.

\`\`\`c
do
{
    statements;
}
while (condition);
\`\`\`

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i = 1;

    do
    {
        printf("%d\\n", i);
        i++;
    }
    while (i <= 5);

    return 0;
}
\`\`\`

**Output of all three examples:**
\`\`\`text
1
2
3
4
5
\`\`\``,
      },
      {
        question: 'Compare between do-while and for loops with an example.',
        answer: `| \`do-while\` Loop | \`for\` Loop |
|---|---|
| It is an exit-controlled loop. | It is an entry-controlled loop. |
| The condition is checked after execution. | The condition is checked before execution. |
| It executes at least once. | It may execute zero times. |
| Useful when statements must execute at least once. | Useful when the number of iterations is known. |
| Ends with a semicolon after the \`while\` condition. | No semicolon is required after the loop header. |

### Example of \`do-while\` Loop
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i = 1;

    do
    {
        printf("%d ", i);
        i++;
    }
    while (i <= 5);

    return 0;
}
\`\`\`

### Example of \`for\` Loop
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 5; i++)
    {
        printf("%d ", i);
    }

    return 0;
}
\`\`\`

**Output of Both Programs:**
\`\`\`text
1 2 3 4 5
\`\`\``,
      },
      {
        question: 'Differentiate between while loop and do-while loop with an example.',
        answer: `| \`while\` Loop | \`do-while\` Loop |
|---|---|
| It is an entry-controlled loop. | It is an exit-controlled loop. |
| The condition is checked before execution. | The condition is checked after execution. |
| It may execute zero times. | It executes at least once. |
| Does not have a semicolon after the condition. | Requires a semicolon after \`while (condition);\`. |
| Suitable when execution depends on a condition being true initially. | Suitable when at least one execution is required. |

### Example of \`while\` Loop
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i = 1;

    while (i <= 5)
    {
        printf("%d ", i);
        i++;
    }

    return 0;
}
\`\`\`

### Example of \`do-while\` Loop
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i = 1;

    do
    {
        printf("%d ", i);
        i++;
    }
    while (i <= 5);

    return 0;
}
\`\`\`

**Important Difference:** When the initial condition is false, the \`while\` loop does not execute at all, whereas the \`do-while\` loop executes once before stopping.`,
      },
      {
        question: 'Differentiate between break, continue and return statements.',
        answer: `| \`break\` | \`continue\` | \`return\` |
|---|---|---|
| Terminates the nearest enclosing loop or \`switch\`. | Skips the remaining statements of the current loop iteration. | Terminates the current function. |
| Control moves outside the loop or \`switch\`. | Control moves to the next loop iteration. | Control returns to the calling function, or ends the program if called from \`main\`. |
| Used in loops and \`switch\` statements. | Used in loops only. | Used in functions. |

### Example
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 5; i++)
    {
        if (i == 2)
            continue;

        if (i == 4)
            break;

        printf("%d ", i);
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
1 3
\`\`\`
**Trace:** \`i=1\` prints \`1\`; \`i=2\` hits \`continue\` and skips \`printf\`; \`i=3\` prints \`3\`; \`i=4\` hits \`break\` and exits the loop.`,
      },
      {
        question: 'What is a switch statement? Explain with syntax and flowchart.',
        answer: `### Switch Statement
The \`switch\` statement is a multi-way decision-making statement that allows a program to execute one block of statements from several alternatives based on the value of an expression.

### Syntax
\`\`\`c
switch (expression)
{
    case constant1:
        statements;
        break;

    case constant2:
        statements;
        break;

    case constant3:
        statements;
        break;

    default:
        statements;
}
\`\`\`

**Explanation:**
- \`switch\`: Evaluates the given expression.
- \`case\`: Represents a possible constant value.
- \`break\`: Terminates the \`switch\` statement so execution does not fall through.
- \`default\`: Executes when no \`case\` matches.

### Flowchart
\`\`\`text
             START
               |
        Read expression
               |
        Evaluate expression
               |
       +-------+-------+
       |       |       |
     Case 1  Case 2  Other
       |       |       |
   Statements Statements Default
       |       |    Statements
       |       |       |
       +-------+-------+
               |
              END
\`\`\`

### Example
\`\`\`c
#include <stdio.h>

int main(void)
{
    int day;

    printf("Enter day number (1-3): ");
    scanf("%d", &day);

    switch (day)
    {
        case 1:
            printf("Sunday\\n");
            break;

        case 2:
            printf("Monday\\n");
            break;

        case 3:
            printf("Tuesday\\n");
            break;

        default:
            printf("Invalid day\\n");
    }

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter day number (1-3): 2
Monday
\`\`\`

> **Note:** A \`switch\` expression must have an integer, character, or enumeration type. Case labels must be unique constant expressions of an appropriate integral type. C does not allow strings or floating-point values as \`switch\` expressions.`,
      },
      {
        question:
          'Write a menu-driven program using switch to perform the following tasks:\na. Find the factorial of a given integer.\nb. Find the multiplication table up to the nth multiple.\nc. Check whether the given number is a palindrome or not.\nd. Exit.',
        answer: `### Explanation
A \`do-while\` loop displays the menu repeatedly until the user chooses \`d\`. Inside the loop, a \`switch\` statement on \`char choice\` dispatches each task cleanly. Note that \`choice\` must be declared as \`char\` (and read with \`scanf(" %c", &choice)\`, where the leading space skips any leftover newline).

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int n, i, num, limit;
    char choice;
    long long fact, original, temp, reverse;

    do
    {
        printf("\\n\\n----- MENU -----\\n");
        printf("a. Find Factorial\\n");
        printf("b. Multiplication Table\\n");
        printf("c. Check Palindrome\\n");
        printf("d. Exit\\n");

        printf("Enter your choice: ");
        scanf(" %c", &choice);

        switch (choice)
        {
            case 'a':
                printf("Enter an integer (0-20): ");
                scanf("%d", &n);

                if (n < 0 || n > 20)
                {
                    printf("Enter a number between 0 and 20.\\n");
                }
                else
                {
                    fact = 1;

                    for (i = 1; i <= n; i++)
                    {
                        fact = fact * i;
                    }

                    printf("Factorial = %lld\\n", fact);
                }
                break;

            case 'b':
                printf("Enter the number: ");
                scanf("%d", &num);

                printf("Enter the limit: ");
                scanf("%d", &limit);

                if (limit < 1)
                {
                    printf("Limit must be positive.\\n");
                }
                else
                {
                    for (i = 1; i <= limit; i++)
                    {
                        printf("%d x %d = %lld\\n",
                               num, i, (long long)num * i);
                    }
                }
                break;

            case 'c':
                printf("Enter a number: ");
                scanf("%lld", &original);

                if (original < 0)
                {
                    printf("Negative numbers are not palindrome.\\n");
                }
                else
                {
                    temp = original;
                    reverse = 0;

                    while (temp > 0)
                    {
                        reverse = reverse * 10 + temp % 10;
                        temp = temp / 10;
                    }

                    if (original == reverse)
                        printf("Palindrome number\\n");
                    else
                        printf("Not a palindrome number\\n");
                }
                break;

            case 'd':
                printf("Exiting program...\\n");
                break;

            default:
                printf("Invalid choice!\\n");
        }
    }
    while (choice != 'd');

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
----- MENU -----
a. Find Factorial
b. Multiplication Table
c. Check Palindrome
d. Exit
Enter your choice: a
Enter an integer (0-20): 5
Factorial = 120

----- MENU -----
a. Find Factorial
b. Multiplication Table
c. Check Palindrome
d. Exit
Enter your choice: b
Enter the number: 5
Enter the limit: 4
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
\`\`\`

### Important Observations
- Declaring \`char choice;\` avoids undefined type-punning with \`scanf(" %c", &choice)\`.
- \`long long\` prevents integer overflow for factorials up to \`20!\` and large palindromes.`,
      },
      {
        question: 'What is a nested loop? Write a program to print the $ triangle pattern (5 rows).',
        answer: `### Nested Loop
A loop inside another loop is called a **nested loop**. The inner loop executes completely for every iteration of the outer loop.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("$ ");
        }

        printf("\\n");
    }

    return 0;
}
\`\`\`

### Output
\`\`\`text
$
$ $
$ $ $
$ $ $ $
$ $ $ $ $
\`\`\`

**Execution Explanation:** The outer loop variable \`i\` runs from \`1\` to \`5\` (rows). For row \`i\`, the inner loop \`j\` prints \`$ \` exactly \`i\` times, then \`printf("\\n");\` moves to the next line.`,
      },
      {
        question: 'Write a program to print the following number pattern:\n1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5',
        answer: `### Explanation
In each row \`i\` (from \`1\` to \`5\`), we print the column counter \`j\` starting from \`1\` up to \`i\`.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("%d ", j);
        }

        printf("\\n");
    }

    return 0;
}
\`\`\`

### Output
\`\`\`text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
\`\`\``,
      },
      {
        question: 'Write a program to print the following number pattern:\n1\n2 2\n3 3 3\n4 4 4 4\n5 5 5 5 5',
        answer: `### Explanation
In each row \`i\` (from \`1\` to \`5\`), we print the row number \`i\` itself \`i\` times.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("%d ", i);
        }

        printf("\\n");
    }

    return 0;
}
\`\`\`

### Output
\`\`\`text
1
2 2
3 3 3
4 4 4 4
5 5 5 5 5
\`\`\``,
      },
      {
        question: 'Write a program to read a four-digit number and print its reverse number (e.g. Input = 1234, Output = 4321).',
        answer: `### Algorithm
1. Read an integer \`num\`.
2. Validate that \`num\` is between \`1000\` and \`9999\`.
3. Initialize \`reverse = 0\` and \`temp = num\`.
4. While \`temp > 0\`: extract \`digit = temp % 10\`, update \`reverse = reverse * 10 + digit\`, and set \`temp = temp / 10\`.
5. Print \`reverse\`.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int num, temp, digit, reverse = 0;

    printf("Enter a four-digit number: ");
    scanf("%d", &num);

    if (num < 1000 || num > 9999)
    {
        printf("Please enter a valid four-digit number.\\n");
    }
    else
    {
        temp = num;

        while (temp > 0)
        {
            digit = temp % 10;
            reverse = reverse * 10 + digit;
            temp = temp / 10;
        }

        printf("Reverse number = %d\\n", reverse);
    }

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter a four-digit number: 1234
Reverse number = 4321
\`\`\`

### Logic Trace (for \`1234\`)
- \`1234 % 10 = 4\` extracts the last digit → \`reverse = 0 * 10 + 4 = 4\`, \`temp = 123\`.
- \`123 % 10 = 3\` → \`reverse = 4 * 10 + 3 = 43\`, \`temp = 12\`.
- \`12 % 10 = 2\` → \`reverse = 43 * 10 + 2 = 432\`, \`temp = 1\`.
- \`1 % 10 = 1\` → \`reverse = 432 * 10 + 1 = 4321\`, \`temp = 0\` (loop terminates).`,
      },
      {
        question:
          'Write a program that uses a while loop to compute and print the sum of a given number of squares. (Example: if input is 4, output is 30 because $1^2 + 2^2 + 3^2 + 4^2 = 30$.)',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int n;
    long long i = 1, sum = 0;

    printf("Enter the number of terms: ");
    scanf("%d", &n);

    if (n < 0)
    {
        printf("Enter a non-negative number.\\n");
    }
    else
    {
        while (i <= n)
        {
            sum = sum + i * i;
            i++;
        }

        printf("Sum of squares = %lld\\n", sum);
    }

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter the number of terms: 4
Sum of squares = 30
\`\`\`

### Step-by-Step Trace (for \`n = 4\`)
Initially, \`sum = 0\` and \`i = 1\`.

| Iteration | Calculation | \`sum\` |
|---|---|---|
| 1 | \`0 + 1 * 1\` | \`1\` |
| 2 | \`1 + 2 * 2\` | \`5\` |
| 3 | \`5 + 3 * 3\` | \`14\` |
| 4 | \`14 + 4 * 4\` | \`30\` |

When \`i\` becomes \`5\`, the condition \`i <= 4\` is false and the loop terminates, printing \`30\`.`,
      },
    ],
  },

  {
    id: 'csit-2079-csc115-u5-important-practice',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u5',
    unitNumber: 5,
    resourceType: 'important_questions',
    title: 'Extra Important Practice Questions (Theory 1–8 & Programming 9–20)',
    summary:
      'Additional exam-oriented theory and C programming questions for Unit 5 with complete, compiler-verified solutions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'These 20 additional practice questions (8 theory questions and 12 programming questions) cover key Unit 5 examination patterns.',
    questions: [
      {
        question: '[Theory 1] Explain the difference between entry-controlled and exit-controlled loops with examples.',
        answer: `| Feature | Entry-Controlled Loop | Exit-Controlled Loop |
|---|---|---|
| **Condition check** | Checked **before** entering the loop body. | Checked **after** executing the loop body. |
| **Minimum execution** | 0 times (if initial condition is false). | 1 time (always runs at least once). |
| **Examples in C** | \`for\`, \`while\` | \`do-while\` |

### Example
\`\`\`c
#include <stdio.h>

int main(void)
{
    int x = 10;

    while (x < 5)
    {
        printf("while loop executed\\n");
        x++;
    }

    do
    {
        printf("do-while loop executed once\\n");
        x++;
    }
    while (x < 5);

    return 0;
}
\`\`\`
**Output:**
\`\`\`text
do-while loop executed once
\`\`\`
Because \`x\` is \`10\`, \`x < 5\` is false initially: \`while\` skips the body completely, while \`do-while\` executes once before checking \`x < 5\`.`,
      },
      {
        question: '[Theory 2] What is an infinite loop? Write a program to demonstrate it.',
        answer: `An **infinite loop** is a loop whose terminating condition never becomes false, so the loop body repeats indefinitely unless stopped externally (e.g., \`Ctrl + C\`) or exited via \`break\` / \`return\` / \`exit()\`.

### Example
\`\`\`c
#include <stdio.h>

int main(void)
{
    while (1)
    {
        printf("Infinite loop\\n");
    }

    return 0;
}
\`\`\`
**Note:** In C, any non-zero value such as \`1\` is always true, so \`while (1)\` (or \`for (;;)\`) runs forever unless a \`break\` statement is executed inside it.`,
      },
      {
        question: '[Theory 3] What is the purpose of the default statement in a switch statement?',
        answer: `The \`default\` statement in a \`switch\` block specifies the fallback code to execute when the \`switch\` expression does not match **any** of the \`case\` constants.
- It is **optional**, though recommended for handling invalid user choices.
- Usually placed at the end of the \`switch\` block (if placed earlier, a \`break\` is needed to prevent fall-through).`,
      },
      {
        question: '[Theory 4] Explain the use of break and continue statements with suitable examples.',
        answer: `- **\`break\`:** Immediately terminates the nearest enclosing loop (or \`switch\`) and transfers control to the statement after it.
- **\`continue\`:** Skips the remaining statements in the current iteration of the loop and jumps directly to the next iteration.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;

    for (i = 1; i <= 6; i++)
    {
        if (i == 2)
            continue;  /* skips printing 2 */
        if (i == 5)
            break;     /* stops loop at 5 */
        printf("%d ", i);
    }

    return 0;
}
\`\`\`
**Output:** \`1 3 4\``,
      },
      {
        question: '[Theory 5] What is an else-if ladder? Write its syntax.',
        answer: `An **\`else-if\` ladder** is a chain of \`if\` and \`else if\` statements used to test multiple conditions sequentially from top to bottom. As soon as a true condition is found, its block executes and the remaining conditions are skipped.

### Syntax
\`\`\`c
if (condition1)
{
    /* statements for condition1 */
}
else if (condition2)
{
    /* statements for condition2 */
}
else if (condition3)
{
    /* statements for condition3 */
}
else
{
    /* default statements */
}
\`\`\``,
      },
      {
        question: '[Theory 6] Differentiate between nested if and switch statements.',
        answer: `| Basis | Nested \`if\` | \`switch\` Statement |
|---|---|---|
| **Condition type** | Can test relational, logical, float, or range conditions. | Tests equality against integer, \`char\`, or \`enum\` constants only. |
| **Readability** | Can become deeply indented with many cases. | Clean and structured for multi-way constant branching. |
| **Fall-through** | No fall-through between branches. | Falls through to the next \`case\` unless \`break\` is used. |
| **Default branch** | Handled by the final \`else\`. | Handled by \`default:\`. |`,
      },
      {
        question: '[Theory 7] What is the difference between a nested loop and a simple loop?',
        answer: `| Simple Loop | Nested Loop |
|---|---|
| A single loop statement (\`for\`, \`while\`, or \`do-while\`). | A loop placed inside the body of another loop. |
| Usually operates on 1D sequences (e.g., 1 to \`n\`). | Operates on 2D structures such as patterns, tables, and matrices. |
| Runs $N$ iterations for a limit of $N$. | Inner loop runs $M$ times for each of $N$ outer iterations ($N \\times M$ total). |`,
      },
      {
        question: '[Theory 8] Explain the use of the goto statement with an example.',
        answer: `The \`goto\` statement performs an unconditional jump to a labeled statement within the **same function**. Although structured loops and \`break\` are generally preferred, \`goto\` is sometimes used to exit deeply nested loops cleanly.

\`\`\`c
#include <stdio.h>

int main(void)
{
    printf("Hello ");
    goto end;
    printf("World");

end:
    printf("C Programming\\n");
    return 0;
}
\`\`\`
**Output:** \`Hello C Programming\``,
      },
      {
        question: '[Program 9] Write a program to check whether a number is even or odd using if-else.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int num;

    printf("Enter an integer: ");
    scanf("%d", &num);

    if (num % 2 == 0)
        printf("%d is Even\\n", num);
    else
        printf("%d is Odd\\n", num);

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter an integer: 27
27 is Odd
\`\`\`

**Explanation:** \`num % 2\` gives the remainder after dividing by \`2\`. If the remainder is \`0\`, the number is even; otherwise, it is odd.`,
      },
      {
        question: '[Program 10] Write a program to find the smallest among three numbers.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int a, b, c;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a <= b && a <= c)
        printf("Smallest number = %d\\n", a);
    else if (b <= a && b <= c)
        printf("Smallest number = %d\\n", b);
    else
        printf("Smallest number = %d\\n", c);

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter three numbers: 14 7 22
Smallest number = 7
\`\`\``,
      },
      {
        question: '[Program 11] Write a program to check whether a given year is a leap year or not.',
        answer: `### Rule
A year is a leap year if it is divisible by \`400\`, **or** it is divisible by \`4\` and **not** divisible by \`100\`.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int year;

    printf("Enter a year: ");
    scanf("%d", &year);

    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
        printf("%d is a Leap Year\\n", year);
    else
        printf("%d is Not a Leap Year\\n", year);

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter a year: 2024
2024 is a Leap Year
\`\`\``,
      },
      {
        question: '[Program 12] Write a program to find the sum of the first n natural numbers using a while loop.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int n, i = 1;
    long long sum = 0;

    printf("Enter a positive integer: ");
    scanf("%d", &n);

    if (n < 1)
    {
        printf("Please enter a positive integer.\\n");
    }
    else
    {
        while (i <= n)
        {
            sum = sum + i;
            i++;
        }

        printf("Sum of first %d natural numbers = %lld\\n", n, sum);
    }

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter a positive integer: 10
Sum of first 10 natural numbers = 55
\`\`\``,
      },
      {
        question: '[Program 13] Write a program to print the multiplication table of a given number using a for loop.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int num, i;

    printf("Enter a number: ");
    scanf("%d", &num);

    for (i = 1; i <= 10; i++)
    {
        printf("%d x %d = %d\\n", num, i, num * i);
    }

    return 0;
}
\`\`\`

### Sample Output (Input: \`7\`)
\`\`\`text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
\`\`\``,
      },
      {
        question: '[Program 14] Write a program to find the factorial of a given number using a while loop.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int n, i = 1;
    long long fact = 1;

    printf("Enter a non-negative integer (0-20): ");
    scanf("%d", &n);

    if (n < 0 || n > 20)
    {
        printf("Enter a number between 0 and 20.\\n");
    }
    else
    {
        while (i <= n)
        {
            fact = fact * i;
            i++;
        }

        printf("Factorial of %d = %lld\\n", n, fact);
    }

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter a non-negative integer (0-20): 6
Factorial of 6 = 720
\`\`\``,
      },
      {
        question: '[Program 15] Write a program to count the number of digits in a given integer.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    long long num, temp;
    int count = 0;

    printf("Enter an integer: ");
    scanf("%lld", &num);

    temp = (num < 0) ? -num : num;

    if (temp == 0)
    {
        count = 1;
    }
    else
    {
        while (temp > 0)
        {
            count++;
            temp = temp / 10;
        }
    }

    printf("Number of digits = %d\\n", count);

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter an integer: 50482
Number of digits = 5
\`\`\`

**Observation:** Handling \`temp == 0\` explicitly ensures \`0\` is counted as having \`1\` digit, and converting negative numbers with \`-num\` works for negative integers too.`,
      },
      {
        question: '[Program 16] Write a program to check whether a given number is prime or not.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int n, i, isPrime = 1;

    printf("Enter an integer: ");
    scanf("%d", &n);

    if (n <= 1)
    {
        isPrime = 0;
    }
    else
    {
        for (i = 2; i * i <= n; i++)
        {
            if (n % i == 0)
            {
                isPrime = 0;
                break;
            }
        }
    }

    if (isPrime)
        printf("%d is a Prime number\\n", n);
    else
        printf("%d is Not a Prime number\\n", n);

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter an integer: 29
29 is a Prime number
\`\`\`

**Explanation:** Numbers \`<= 1\` are not prime. For \`n > 1\`, we only need to test divisors \`i\` up to $\\sqrt{n}$ (\`i * i <= n\`). As soon as a divisor is found, \`isPrime\` is set to \`0\` and \`break\` exits the loop.`,
      },
      {
        question: '[Program 17] Write a program to print the following pattern:\n*\n* *\n* * *\n* * * *\n* * * * *',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("* ");
        }

        printf("\\n");
    }

    return 0;
}
\`\`\`

### Output
\`\`\`text
*
* *
* * *
* * * *
* * * * *
\`\`\``,
      },
      {
        question: '[Program 18] Write a program to print the following pattern:\n5 4 3 2 1\n5 4 3 2\n5 4 3\n5 4\n5',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 5; j >= i; j--)
        {
            printf("%d ", j);
        }

        printf("\\n");
    }

    return 0;
}
\`\`\`

### Output
\`\`\`text
5 4 3 2 1
5 4 3 2
5 4 3
5 4
5
\`\`\`

**Explanation:** In row \`i\`, the inner loop starts \`j\` at \`5\` and counts down to \`i\`.`,
      },
      {
        question: '[Program 19] Write a program to find the sum of all even numbers between 1 and 100.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, sum = 0;

    for (i = 2; i <= 100; i += 2)
    {
        sum = sum + i;
    }

    printf("Sum of even numbers from 1 to 100 = %d\\n", sum);

    return 0;
}
\`\`\`

### Output
\`\`\`text
Sum of even numbers from 1 to 100 = 2550
\`\`\``,
      },
      {
        question:
          '[Program 20] Write a menu-driven program using switch to perform addition, subtraction, multiplication and division.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int choice;
    double a, b;

    do
    {
        printf("\\n----- CALCULATOR MENU -----\\n");
        printf("1. Addition\\n");
        printf("2. Subtraction\\n");
        printf("3. Multiplication\\n");
        printf("4. Division\\n");
        printf("5. Exit\\n");
        printf("Enter your choice (1-5): ");
        scanf("%d", &choice);

        if (choice >= 1 && choice <= 4)
        {
            printf("Enter two numbers: ");
            scanf("%lf %lf", &a, &b);
        }

        switch (choice)
        {
            case 1:
                printf("Result = %.2lf\\n", a + b);
                break;

            case 2:
                printf("Result = %.2lf\\n", a - b);
                break;

            case 3:
                printf("Result = %.2lf\\n", a * b);
                break;

            case 4:
                if (b == 0)
                    printf("Error: Division by zero is not allowed.\\n");
                else
                    printf("Result = %.2lf\\n", a / b);
                break;

            case 5:
                printf("Exiting calculator...\\n");
                break;

            default:
                printf("Invalid choice! Please select 1-5.\\n");
        }
    }
    while (choice != 5);

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
----- CALCULATOR MENU -----
1. Addition
2. Subtraction
3. Multiplication
4. Division
5. Exit
Enter your choice (1-5): 1
Enter two numbers: 12 8
Result = 20.00

----- CALCULATOR MENU -----
1. Addition
2. Subtraction
3. Multiplication
4. Division
5. Exit
Enter your choice (1-5): 4
Enter two numbers: 15 4
Result = 3.75
\`\`\``,
      },
    ],
  },

  {
    id: 'csit-2079-csc115-u5-quick-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u5',
    unitNumber: 5,
    resourceType: 'resources',
    title: 'Quick Revision Before Examination',
    summary:
      'High-yield exam checklist: control structure counts, key comparisons, essential programs, and common mistakes to avoid.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Most Important Concepts to Remember

| Concept | Count | Items |
|---|---|---|
| **Control structures** | 3 types | Sequence, Selection, and Iteration |
| **Loops** | 3 types | \`for\`, \`while\`, and \`do-while\` |
| **Decision statements** | 5 major types | \`if\`, \`if-else\`, nested \`if\`, \`else-if\` ladder, and \`switch\` |
| **Jump statements** | 4 types | \`break\`, \`continue\`, \`goto\`, and \`return\` |

### Important Differences
- \`if\` vs \`if-else\`
- \`while\` vs \`do-while\`
- \`for\` vs \`do-while\`
- \`break\` vs \`continue\` vs \`return\`

### Important Programs
- Largest among three numbers
- Menu-driven calculator / multi-task \`switch\` program
- Factorial
- Palindrome number
- Reverse of a number
- Nested-loop patterns
- Sum of squares

---

## Common Mistakes to Avoid in Practical and Written Examinations

1. **Forgetting the semicolon** after \`while (condition);\` in a \`do-while\` loop.
2. **Using \`=\` instead of \`==\`** in a comparison condition.
3. **Forgetting to update the loop variable**, which causes an infinite loop.
4. **Forgetting \`break\`** in \`switch\` cases when fall-through is not intended.
5. **Using an incorrect format specifier** in \`scanf()\` or \`printf()\` (e.g., \`%d\` for \`long long\` or \`double\`).
6. **Forgetting to initialize accumulator variables** such as \`sum = 0\`, \`fact = 1\`, and \`reverse = 0\`.
7. **Forgetting \`printf("\\n");\`** at the end of each row when printing patterns.`,
  },
];
