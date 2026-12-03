import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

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
    title: 'Unit 5 — Control Statements: Complete Notes & Worked Examples',
    summary:
      'Comprehensive lecture notes for CSC115 Unit 5 covering sequential, selection, iteration, and jump control structures, decision-making statements, loops, switch, nested loops, exit(), visual flowcharts, and worked examples.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 5:** Control Statement (4 Lecture Hours)  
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
\`\`\`c
if (condition)
{
    /* statements executed when condition is true */
}
\`\`\`

### B. \`if-else\` Statement
![Flowchart: if-else Decision-Making Statement](/images/csit/csc115/unit5-if-else.svg)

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
    /* default block */
}
\`\`\`

> **Note on Conditional Operator (\`?:\`):** C also provides the ternary conditional operator \`condition ? expr1 : expr2\` to choose between two expressions, though it is an operator rather than a decision-making statement.

---

## 3. Looping Statements

Loops execute a block of statements repeatedly as long as a condition holds.

![Entry-Controlled (while) vs Exit-Controlled (do-while) Loop](/images/csit/csc115/unit5-while-vs-dowhile.svg)

### A. \`for\` Loop
Best suited when the number of iterations is known in advance.
\`\`\`c
for (initialization; condition; update)
{
    /* loop body */
}
\`\`\`

**Execution sequence:** (1) \`initialization\` runs once; (2) \`condition\` is checked; (3) if true, body executes; (4) \`update\` runs; (5) repeat steps 2–4 until \`condition\` is false.

### B. \`while\` Loop
An **entry-controlled** loop that checks the condition **before** each execution of the body. If initially false, the body runs zero times.
\`\`\`c
initialization;

while (condition)
{
    /* loop body */
    update;
}
\`\`\`

### C. \`do-while\` Loop
An **exit-controlled** loop that executes the body **first** and checks the condition **afterward**. It executes **at least once**.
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
| **Best suited for** | Known iterations | Condition-based repetition | Menu-driven / at-least-once tasks |

---

## 4. Jump & Termination Statements

| Statement / Function | Action | Scope |
|---|---|---|
| \`break\` | Immediately exits the nearest enclosing loop or \`switch\` | Loops and \`switch\` |
| \`continue\` | Skips the rest of the current iteration and jumps to the next iteration | Loops only |
| \`goto\` | Jumps to a labeled statement within the same function | Same function |
| \`return\` | Exits the current function and optionally returns a value | Functions |
| \`exit(status)\` | Terminates the entire program immediately (\`<stdlib.h>\`) | Entire program |

> **Important:** \`break\` leaves the loop completely, whereas \`continue\` skips only the remaining statements of the current iteration.

---

## 5. \`switch\` Statement

A \`switch\` statement selects one block of code from multiple constant alternatives based on an integral expression.

![Flowchart: switch Multi-Way Branching Statement](/images/csit/csc115/unit5-switch.svg)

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

## 6. Nested Loops and Core Programming Patterns

A loop placed inside another loop is a **nested loop**. For every iteration of the outer loop (rows), the inner loop (columns) runs completely.

### Important Programming Concepts
- **Factorial:** $n! = n \\times (n - 1) \\times \\cdots \\times 2 \\times 1$, with $0! = 1$.
- **Palindrome Number:** A number whose reverse equals the original (e.g., \`121\`, \`12321\`).
- **Reverse of a Number:** Extract last digit with \`num % 10\`, build reverse with \`reverse = reverse * 10 + digit\`, remove last digit with \`num / 10\`.
- **Sum of Squares:** $S = 1^2 + 2^2 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}$. When a problem specifies a \`while\` loop, compute it iteratively rather than using the formula.

---

## 7. Worked Examples

### Worked Example 1: Using \`exit()\` from \`<stdlib.h>\`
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

### Worked Example 2: 3×3 Star Grid Using Nested \`for\` Loops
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
\`\`\``,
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
    title: 'Unit 5 — Solved Exercises & Practice Problems',
    summary:
      'Complete theoretical, comparison, flowchart, pattern, and C programming questions with compiler-verified solutions for Unit 5.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'All Unit 5 theory, comparison, flowchart, and programming questions are solved below with complete C programs, sample outputs, and explanations.',
    questions: [
      {
        question: 'What are the different control structures used in C programming? Explain briefly.',
        answer: `A **control structure** determines the order in which statements are executed in a C program.

1. **Sequential Control Structure:** Statements execute one after another in the order written.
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
**Output:** \`Sum = 30\`

2. **Selection (Decision) Control Structure:** Selects one block of statements based on a condition (\`if\`, \`if-else\`, nested \`if\`, \`else-if\` ladder, \`switch\`).
\`\`\`c
if (age >= 18)
    printf("Eligible to vote");
else
    printf("Not eligible to vote");
\`\`\`

3. **Iteration (Looping) Control Structure:** Executes statements repeatedly until a condition becomes false (\`for\`, \`while\`, \`do-while\`).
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
\`\`\``,
      },
      {
        question: 'What is a control statement? Write a program to select and print the largest among three numbers using if-else with a flowchart.',
        answer: `A **control statement** is a statement in C that controls the flow of program execution according to a specified condition or requirement.

### Flowchart
![Flowchart: Largest Among Three Numbers](/images/csit/csc115/unit1-largest-of-three.svg)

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

**Execution Explanation:** \`a >= b && a >= c\` checks if \`a\` is at least as large as both \`b\` and \`c\`. For \`10, 25, 15\`, it is false, so control evaluates \`b >= a && b >= c\`, which is true and prints \`25\`. Using \`>=\` handles ties cleanly.`,
      },
      {
        question: 'Discuss different types of decision-making statements in C with their syntax.',
        answer: `Decision-making statements execute different blocks of code depending on whether a condition is true or false.

1. **Simple \`if\` Statement:**
\`\`\`c
if (condition)
{
    statements;
}
\`\`\`

2. **\`if-else\` Statement:**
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

3. **Nested \`if\` Statement:**
\`\`\`c
if (condition1)
{
    if (condition2)
    {
        statements;
    }
}
\`\`\`

4. **\`else-if\` Ladder:**
\`\`\`c
if (condition1)
{
    statements;
}
else if (condition2)
{
    statements;
}
else
{
    statements;
}
\`\`\`

5. **\`switch\` Statement:**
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

*(Note: The conditional operator \`?:\` selects between two expressions, but it is an operator rather than a statement.)*`,
      },
      {
        question: 'Differentiate between if-else and if statement with an example.',
        answer: `| \`if\` Statement | \`if-else\` Statement |
|---|---|
| Executes statements only when the condition is true. | Executes one block when true and another when false. |
| Has only one alternative block. | Has two alternative blocks. |
| No \`else\` block is required. | An \`else\` block is required in the \`if-else\` construct. |
| Suitable for optional execution. | Suitable for choosing between two alternatives. |

### Example of \`if\` Statement
\`\`\`c
#include <stdio.h>

int main(void)
{
    int age = 20;
    if (age >= 18)
        printf("Eligible to vote\\n");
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
        printf("Eligible to vote\\n");
    else
        printf("Not eligible to vote\\n");
    return 0;
}
\`\`\`
**Output:** \`Not eligible to vote\``,
      },
      {
        question: 'What is branching? Explain the branching (jump) statements in C.',
        answer: `**Branching** is transferring program execution from one part of the program to another instead of following normal sequential execution.

1. **\`break\`:** Terminates the nearest enclosing loop or \`switch\`.
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 5; i++)
    {
        if (i == 3) break;
        printf("%d ", i);
    }
    return 0;
}
\`\`\`
**Output:** \`1 2\`

2. **\`continue\`:** Skips the remaining statements of the current iteration and moves to the next iteration.
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 5; i++)
    {
        if (i == 3) continue;
        printf("%d ", i);
    }
    return 0;
}
\`\`\`
**Output:** \`1 2 4 5\`

3. **\`goto\`:** Transfers control to a labeled statement within the same function.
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

4. **\`return\`:** Terminates the current function and optionally returns a value to the caller.`,
      },
      {
        question: 'What is looping? Explain different loops in C with examples.',
        answer: `**Looping** is executing a group of statements repeatedly until a specified condition becomes false.

1. **\`for\` Loop:** Used when the number of iterations is known.
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 5; i++)
        printf("%d\\n", i);
    return 0;
}
\`\`\`

2. **\`while\` Loop:** Checks the condition before executing the body (runs zero or more times).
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

3. **\`do-while\` Loop:** Executes the body first and checks the condition afterward (runs at least once).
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
\`\`\``,
      },
      {
        question: 'Compare do-while and for loops with an example.',
        answer: `| \`do-while\` Loop | \`for\` Loop |
|---|---|
| Exit-controlled loop. | Entry-controlled loop. |
| Condition checked after execution. | Condition checked before execution. |
| Executes at least once. | May execute zero times. |
| Useful when statements must run at least once. | Useful when iteration count is known. |
| Ends with a semicolon after \`while (condition);\`. | No semicolon after the loop header. |

### \`do-while\` Example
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

### \`for\` Example
\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 5; i++)
        printf("%d ", i);
    return 0;
}
\`\`\`
**Output of both:** \`1 2 3 4 5\``,
      },
      {
        question: 'Differentiate between while loop and do-while loop with an example.',
        answer: `| \`while\` Loop | \`do-while\` Loop |
|---|---|
| Entry-controlled loop. | Exit-controlled loop. |
| Condition checked before execution. | Condition checked after execution. |
| May execute zero times. | Executes at least once. |
| No semicolon after \`while (condition)\`. | Semicolon required after \`while (condition);\`. |

\`\`\`c
/* When initial condition is false: */
int x = 10;
while (x < 5) { printf("while"); }          /* does not run */
do { printf("do-while"); } while (x < 5);   /* runs once */
\`\`\``,
      },
      {
        question: 'Differentiate between break, continue, and return statements.',
        answer: `| \`break\` | \`continue\` | \`return\` |
|---|---|---|
| Terminates the nearest enclosing loop or \`switch\`. | Skips remaining statements of the current loop iteration. | Terminates the current function. |
| Control moves outside the loop or \`switch\`. | Control moves to the next loop iteration. | Control returns to the calling function (or exits \`main\`). |
| Used in loops and \`switch\`. | Used in loops only. | Used in functions. |

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 5; i++)
    {
        if (i == 2) continue;
        if (i == 4) break;
        printf("%d ", i);
    }
    return 0;
}
\`\`\`
**Output:** \`1 3\``,
      },
      {
        question: 'What is a switch statement? Explain with syntax and flowchart.',
        answer: `The \`switch\` statement is a multi-way decision-making statement that selects one block of statements from several alternatives based on an integral expression.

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
    default:
        statements;
}
\`\`\`

### Flowchart
![Flowchart: switch Multi-Way Branching Statement](/images/csit/csc115/unit5-switch.svg)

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
        case 1: printf("Sunday\\n"); break;
        case 2: printf("Monday\\n"); break;
        case 3: printf("Tuesday\\n"); break;
        default: printf("Invalid day\\n");
    }
    return 0;
}
\`\`\`
**Sample Output (Input: \`2\`):** \`Monday\`

*(Note: \`switch\` expressions must be integer, character, or enumeration types; strings and floats are not allowed.)*`,
      },
      {
        question:
          'Write a menu-driven C program using switch to:\na. Find the factorial of a given integer.\nb. Print the multiplication table up to the nth multiple.\nc. Check whether a number is a palindrome.\nd. Exit.',
        answer: `### C Program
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
                        fact = fact * i;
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
                        printf("%d x %d = %lld\\n", num, i, (long long)num * i);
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
\`\`\``,
      },
      {
        question: 'What is a nested loop? Write a C program to print the $ triangle pattern (5 rows).',
        answer: `A loop inside another loop is called a **nested loop**. The inner loop executes completely for every iteration of the outer loop.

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

**Output:**
\`\`\`text
$
$ $
$ $ $
$ $ $ $
$ $ $ $ $
\`\`\``,
      },
      {
        question: 'Write a C program to print the following pattern:\n1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
            printf("%d ", j);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
\`\`\``,
      },
      {
        question: 'Write a C program to print the following pattern:\n1\n2 2\n3 3 3\n4 4 4 4\n5 5 5 5 5',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
            printf("%d ", i);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
1
2 2
3 3 3
4 4 4 4
5 5 5 5 5
\`\`\``,
      },
      {
        question: 'Write a C program to read a four-digit number and print its reverse (e.g., 1234 → 4321).',
        answer: `### Algorithm
1. Read integer \`num\` and validate \`1000 <= num <= 9999\`.
2. Initialize \`reverse = 0\` and \`temp = num\`.
3. While \`temp > 0\`: \`digit = temp % 10\`, \`reverse = reverse * 10 + digit\`, \`temp = temp / 10\`.
4. Print \`reverse\`.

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

**Sample Output:**
\`\`\`text
Enter a four-digit number: 1234
Reverse number = 4321
\`\`\``,
      },
      {
        question: 'Write a C program that uses a while loop to compute and print the sum of squares ($1^2 + 2^2 + \\cdots + n^2$).',
        answer: `\`\`\`c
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

**Sample Output (Input: \`4\`):** \`Sum of squares = 30\`

| Iteration | Calculation | \`sum\` |
|---|---|---|
| 1 | \`0 + 1 * 1\` | \`1\` |
| 2 | \`1 + 2 * 2\` | \`5\` |
| 3 | \`5 + 3 * 3\` | \`14\` |
| 4 | \`14 + 4 * 4\` | \`30\` |`,
      },
      {
        question: 'Explain the difference between entry-controlled and exit-controlled loops with an example.',
        answer: `| Feature | Entry-Controlled Loop | Exit-Controlled Loop |
|---|---|---|
| **Condition check** | Checked **before** entering the loop body | Checked **after** executing the loop body |
| **Minimum execution** | 0 times | 1 time |
| **Examples** | \`for\`, \`while\` | \`do-while\` |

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
**Output:** \`do-while loop executed once\``,
      },
      {
        question: 'What is an infinite loop? Write a C program to demonstrate it.',
        answer: `An **infinite loop** is a loop whose terminating condition never becomes false, so it repeats indefinitely unless stopped externally (\`Ctrl + C\`) or exited via \`break\`, \`return\`, or \`exit()\`.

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
\`\`\``,
      },
      {
        question: 'What is the purpose of the default statement in a switch statement?',
        answer: `The \`default\` statement in a \`switch\` block specifies the fallback code to execute when the \`switch\` expression does not match any of the \`case\` constants. It is optional, though recommended for handling invalid input.`,
      },
      {
        question: 'Explain the use of break and continue statements with a suitable example.',
        answer: `\`break\` immediately exits the nearest enclosing loop or \`switch\`, while \`continue\` skips only the rest of the current loop iteration.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 6; i++)
    {
        if (i == 2) continue;
        if (i == 5) break;
        printf("%d ", i);
    }
    return 0;
}
\`\`\`
**Output:** \`1 3 4\``,
      },
      {
        question: 'What is an else-if ladder? Write its syntax.',
        answer: `An **\`else-if\` ladder** tests multiple conditions sequentially from top to bottom. As soon as a true condition is found, its block executes and the remaining conditions are skipped.

\`\`\`c
if (condition1)
{
    /* statements */
}
else if (condition2)
{
    /* statements */
}
else
{
    /* default statements */
}
\`\`\``,
      },
      {
        question: 'Differentiate between nested if and switch statements.',
        answer: `| Basis | Nested \`if\` | \`switch\` Statement |
|---|---|---|
| **Condition type** | Relational, logical, float, or range conditions | Equality against integer, \`char\`, or \`enum\` constants only |
| **Fall-through** | No fall-through | Falls through unless \`break\` is used |
| **Default branch** | Final \`else\` | \`default:\` |`,
      },
      {
        question: 'What is the difference between a nested loop and a simple loop?',
        answer: `A **simple loop** is a single loop operating on a 1D sequence ($N$ iterations). A **nested loop** places one loop inside another, so the inner loop runs $M$ times for each of $N$ outer iterations ($N \\times M$ total), ideal for 2D patterns, tables, and matrices.`,
      },
      {
        question: 'Explain the use of the goto statement with an example.',
        answer: `\`goto\` performs an unconditional jump to a labeled statement within the same function. It is occasionally used to break out of deeply nested loops cleanly.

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
        question: 'Write a C program to check whether a number is even or odd using if-else.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`27\`):** \`27 is Odd\``,
      },
      {
        question: 'Write a C program to find the smallest among three numbers.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`14 7 22\`):** \`Smallest number = 7\``,
      },
      {
        question: 'Write a C program to check whether a given year is a leap year or not.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`2024\`):** \`2024 is a Leap Year\``,
      },
      {
        question: 'Write a C program to find the sum of the first n natural numbers using a while loop.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`10\`):** \`Sum of first 10 natural numbers = 55\``,
      },
      {
        question: 'Write a C program to print the multiplication table of a given number using a for loop.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int num, i;
    printf("Enter a number: ");
    scanf("%d", &num);

    for (i = 1; i <= 10; i++)
        printf("%d x %d = %d\\n", num, i, num * i);

    return 0;
}
\`\`\`
**Sample Output (Input: \`7\`):** Prints \`7 x 1 = 7\` through \`7 x 10 = 70\`.`,
      },
      {
        question: 'Write a C program to find the factorial of a given number using a while loop.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`6\`):** \`Factorial of 6 = 720\``,
      },
      {
        question: 'Write a C program to count the number of digits in a given integer.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`50482\`):** \`Number of digits = 5\``,
      },
      {
        question: 'Write a C program to check whether a given number is prime or not.',
        answer: `\`\`\`c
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
**Sample Output (Input: \`29\`):** \`29 is a Prime number\``,
      },
      {
        question: 'Write a C program to print the following pattern:\n*\n* *\n* * *\n* * * *\n* * * * *',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
            printf("* ");
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
*
* *
* * *
* * * *
* * * * *
\`\`\``,
      },
      {
        question: 'Write a C program to print the following pattern:\n5 4 3 2 1\n5 4 3 2\n5 4 3\n5 4\n5',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 5; j >= i; j--)
            printf("%d ", j);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
5 4 3 2 1
5 4 3 2
5 4 3
5 4
5
\`\`\``,
      },
      {
        question: 'Write a C program to find the sum of all even numbers between 1 and 100.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int i, sum = 0;

    for (i = 2; i <= 100; i += 2)
        sum = sum + i;

    printf("Sum of even numbers from 1 to 100 = %d\\n", sum);
    return 0;
}
\`\`\`
**Output:** \`Sum of even numbers from 1 to 100 = 2550\``,
      },
      {
        question: 'Write a menu-driven C program using switch to perform addition, subtraction, multiplication, and division.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int choice;
    double a, b;

    do
    {
        printf("\\n----- CALCULATOR MENU -----\\n");
        printf("1. Addition\\n2. Subtraction\\n3. Multiplication\\n4. Division\\n5. Exit\\n");
        printf("Enter your choice (1-5): ");
        scanf("%d", &choice);

        if (choice >= 1 && choice <= 4)
        {
            printf("Enter two numbers: ");
            scanf("%lf %lf", &a, &b);
        }

        switch (choice)
        {
            case 1: printf("Result = %.2lf\\n", a + b); break;
            case 2: printf("Result = %.2lf\\n", a - b); break;
            case 3: printf("Result = %.2lf\\n", a * b); break;
            case 4:
                if (b == 0)
                    printf("Error: Division by zero is not allowed.\\n");
                else
                    printf("Result = %.2lf\\n", a / b);
                break;
            case 5: printf("Exiting calculator...\\n"); break;
            default: printf("Invalid choice! Please select 1-5.\\n");
        }
    }
    while (choice != 5);

    return 0;
}
\`\`\`

**Sample Output:**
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
\`\`\``,
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u5-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u5',
    unitNumber: 5,
    resourceType: 'mcqs',
    title: 'Unit 5 — Multiple Choice Questions (MCQs)',
    summary: 'Practice MCQs covering decision-making, switch, loops, break, continue, and exit().',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Test your understanding of C control statements, loops, and jump statements.',
    questions: [
      {
        question: 'Which loop is guaranteed to execute its body at least once even if the condition is initially false?',
        options: ['for loop', 'while loop', 'do-while loop', 'nested for loop'],
        correctIndex: 2,
        answer: 'do-while is an exit-controlled loop: its body executes first and the condition is tested afterward.',
      },
      {
        question: 'Which statement immediately skips the remaining code in the current loop iteration and proceeds to the next iteration?',
        options: ['break', 'continue', 'return', 'exit(0)'],
        correctIndex: 1,
        answer: 'continue skips the rest of the current iteration and jumps to the next iteration check/update.',
      },
      {
        question: 'Which data types are NOT permitted as the controlling expression of a switch statement in C?',
        options: ['int and char', 'enum', 'float and double', 'short and long'],
        correctIndex: 2,
        answer: 'A switch expression must have an integral or enumeration type; floating-point types and strings are not allowed.',
      },
      {
        question: 'What happens if break is omitted at the end of a matching case in a switch statement?',
        options: [
          'Compilation fails with a syntax error',
          'Execution falls through into the subsequent case statements',
          'The program terminates immediately',
          'The default case is skipped automatically',
        ],
        correctIndex: 1,
        answer: 'Without break, control falls through into the next case statements until a break or the end of the switch block is reached.',
      },
      {
        question: 'Which header file declares the exit() function in standard C?',
        options: ['<stdio.h>', '<math.h>', '<stdlib.h>', '<string.h>'],
        correctIndex: 2,
        answer: 'exit() is declared in <stdlib.h> and terminates the program immediately, returning a status code to the host environment.',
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
    title: 'Unit 5 — Quick Revision & Exam Checklist',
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
| **Jump statements** | 4 types | \`break\`, \`continue\`, \`goto\`, and \`return\` (plus \`exit()\`) |

### Important Differences
- \`if\` vs \`if-else\`
- \`while\` vs \`do-while\`
- \`for\` vs \`do-while\`
- \`break\` vs \`continue\` vs \`return\`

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
