import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const CSC115_UNIT4_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u4-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u4',
    unitNumber: 4,
    resourceType: 'notes',
    title: 'Unit 4 — Operators and Expression: Complete Notes & Worked Examples',
    summary:
      'Complete lecture notes for CSC115 Unit 4 covering arithmetic, relational, logical, assignment, ternary, bitwise, increment/decrement, sizeof and comma operators, type conversion, precedence, and associativity.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 4:** Operators and Expression (4 Lecture Hours)  
**Syllabus Topics:** Arithmetic operator, Relational operator, Logical or Boolean operator, Assignment Operator, Ternary operator, Bitwise operator, Increment or Decrement operator, Conditional operator, Special Operators (\`sizeof\` and comma), Evaluation of Expression, Operator Precedence and Associativity.

### Learning Objectives
After studying this unit, you will be able to:
- Classify C operators by function and arity (unary, binary, ternary).
- Trace integer division (\`/\`), remainder (\`%\`), pre/post increment (\`++i\` vs \`i++\`), and short-circuit logical evaluation (\`&&\`, \`||\`).
- Distinguish logical operators (\`&&\`, \`||\`, \`!\`) from bitwise operators (\`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\`).
- Apply implicit type conversion rules and explicit type casting \`(type)\` accurately.
- Evaluate multi-operator expressions using C precedence and associativity rules.

---

## 1. Operators and Operands

An **operator** is a symbol that instructs the compiler to perform a specific operation on one or more **operands**. An **expression** combines operands and operators to produce a value.

### Classification by Number of Operands
- **Unary (1 operand):** \`-a\`, \`++a\`, \`--a\`, \`!a\`, \`~a\`, \`sizeof a\`
- **Binary (2 operands):** \`a + b\`, \`a > b\`, \`a && b\`, \`a = b\`
- **Ternary (3 operands):** \`condition ? expr_if_true : expr_if_false\`

---

## 2. Arithmetic, Relational, Logical & Assignment Operators

### A. Arithmetic Operators
| Operator | Operation | Example (\`a=8, b=5\`) | Result |
|---|---|---|---|
| \`+\` | Addition | \`a + b\` | \`13\` |
| \`-\` | Subtraction | \`a - b\` | \`3\` |
| \`*\` | Multiplication | \`a * b\` | \`40\` |
| \`/\` | Division | \`a / b\` | \`1\` (integer truncation toward zero) |
| \`%\` | Remainder | \`a % b\` | \`3\` (integers only) |

### B. Relational & Equality Operators
\`<\`, \`<=\`, \`>\`, \`>=\`, \`==\`, \`!=\` compare two values and return \`int\` \`1\` (true) or \`0\` (false). Never confuse \`=\` (assignment) with \`==\` (equality).

### C. Logical Operators & Short-Circuit Evaluation
- \`&&\` (Logical AND), \`||\` (Logical OR), \`!\` (Logical NOT).
- Zero is **false**; any non-zero scalar is **true**. Logical operators return \`0\` or \`1\`.
- **Short-circuiting:** In \`A && B\`, if \`A\` is false, \`B\` is not evaluated. In \`A || B\`, if \`A\` is true, \`B\` is not evaluated.

### D. Assignment & Compound Assignment
\`=\` stores the right-hand value into a modifiable lvalue. Compound assignments (\`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`) combine an operation with assignment and evaluate the left operand only once.

---

## 3. Increment/Decrement, Conditional, Bitwise & Special Operators

### Pre-increment (\`++i\`) vs Post-increment (\`i++\`)
| Basis | Pre-increment (\`++i\`) | Post-increment (\`i++\`) |
|---|---|---|
| **Side effect** | Increments \`i\` by 1 | Increments \`i\` by 1 |
| **Value yielded** | **New** value | **Old** value |
| **Example (\`i = 5\`)** | \`a = ++i;\` → \`a = 6, i = 6\` | \`b = i++;\` → \`b = 5, i = 6\` |

> **Caution:** Avoid modifying the same variable multiple times in one expression (e.g., \`i++ + ++i\`), which causes undefined behavior.

### Logical vs Bitwise Operators
| Basis | Logical (\`&&\`, \`||\`, \`!\`) | Bitwise (\`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\`) |
|---|---|---|
| **Operates on** | Truth conditions (0 / non-zero) | Individual bits of integers |
| **Short-circuit** | Yes (\`&&\`, \`||\`) | No |
| **Result** | \`0\` or \`1\` | Integer bit pattern |

- **Shift operators (\`<<\`, \`>>\`):** Use \`unsigned\` integers and valid non-negative shift counts less than the bit width of the promoted operand.
- **Special operators:** \`sizeof\` (returns size in bytes), comma \`,\` (evaluates left-to-right and yields the rightmost value), \`?:\` (ternary conditional).

---

## 4. Type Conversion & Precedence Table

### Implicit vs Explicit Type Conversion
- **Implicit (Automatic):** Integer promotions (\`char\`, \`short\`, \`_Bool\` → \`int\`/\`unsigned int\`), usual arithmetic conversions (e.g., \`int + double\` → \`double\`), assignment conversion, argument/return conversions.
- **Explicit (Type Casting):** \`(double)total / count\` forces floating-point division instead of integer division.

### Compact Operator Precedence (High to Low)
| Level | Operators | Associativity |
|---|---|---|
| 1 | Postfix \`() [] -> . x++ x--\` | Left to right |
| 2 | Unary \`++ -- + - ! ~ (type) * & sizeof\` | Right to left |
| 3 | \`* / %\` | Left to right |
| 4 | \`+ -\` | Left to right |
| 5 | \`<< >>\` | Left to right |
| 6 | \`< <= > >=\` | Left to right |
| 7 | \`== !=\` | Left to right |
| 8–10 | Bitwise \`&\`, then \`^\`, then \`|\` | Left to right |
| 11–12 | Logical \`&&\`, then \`||\` | Left to right |
| 13 | Conditional \`?:\` | Right to left |
| 14 | Assignment \`= += -= *= /= %=\` ... | Right to left |
| 15 | Comma \`,\` | Left to right |

---

## 5. Worked Examples

### Worked Example 1: Logical vs Bitwise Operators
\`\`\`c
#include <stdio.h>

int main(void)
{
    int a = 6;  /* binary 0110 */
    int b = 3;  /* binary 0011 */

    printf("Logical AND = %d\\n", (a > 0) && (b > 0));
    printf("Bitwise AND = %d\\n", a & b);
    printf("Bitwise OR  = %d\\n", a | b);
    printf("Bitwise XOR = %d\\n", a ^ b);
    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Logical AND = 1
Bitwise AND = 2
Bitwise OR  = 7
Bitwise XOR = 5
\`\`\``,
  },
  {
    id: 'csit-2079-csc115-u4-exercises',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u4',
    unitNumber: 4,
    resourceType: 'textbook_questions',
    title: 'Unit 4 — Solved Exercises & Practice Problems',
    summary:
      'Complete theoretical, expression-evaluation, programming, and debugging questions with verified solutions for Unit 4.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'All Unit 4 theory, expression evaluation, and programming problems are solved below.',
    questions: [
      {
        question: 'What do you mean by operators? Explain arithmetic operators in C.',
        answer: `An **operator** is a symbol that tells the compiler to perform a specific operation on one or more operands.

| Operator | Operation | Example (\`a=8, b=5\`) | Result |
|---|---|---|---|
| \`+\` | Addition | \`a + b\` | \`13\` |
| \`-\` | Subtraction | \`a - b\` | \`3\` |
| \`*\` | Multiplication | \`a * b\` | \`40\` |
| \`/\` | Division | \`a / b\` | \`1\` (integer division) |
| \`%\` | Remainder | \`a % b\` | \`3\` (integer operands only) |

**Key rules:** Integer \`/\` truncates toward zero; \`%\` cannot be used on \`float\` or \`double\`; division or remainder by \`0\` is undefined behavior.`,
      },
      {
        question: 'Explain unary operator, binary operator, and ternary operator with examples.',
        answer: `- **Unary operator (1 operand):** \`-a\`, \`++a\`, \`--a\`, \`!a\`, \`~a\`, \`sizeof a\`.
- **Binary operator (2 operands):** \`a + b\`, \`a > b\`, \`a && b\`, \`a = b\`.
- **Ternary operator (3 operands):** \`condition ? expr1 : expr2\`.

\`\`\`c
int a = 5, b = 8;
int negative = -a;               /* unary */
int sum = a + b;                 /* binary */
int largest = (a > b) ? a : b;   /* ternary */
\`\`\``,
      },
      {
        question: 'What are the types of C operators? Compare unary and binary operators.',
        answer: `**Categories of C operators:** Arithmetic (\`+ - * / %\`), Relational (\`< <= > >= == !=\`), Logical (\`&& || !\`), Assignment (\`= += -= *= /= %=\`...), Increment/Decrement (\`++ --\`), Conditional (\`?:\`), Bitwise (\`& | ^ ~ << >>\`), and Special (\`sizeof\`, comma \`,\`, \`&\`, \`*\`, \`.\`, \`->\`, \`[]\`, \`()\`).

| Basis | Unary Operator | Binary Operator |
|---|---|---|
| **Operands** | One | Two |
| **Examples** | \`-a\`, \`++a\`, \`!a\` | \`a + b\`, \`a > b\`, \`a && b\` |
| **Typical purpose** | Negation, increment, complement, address/dereference | Arithmetic, comparison, logical combination, assignment |`,
      },
      {
        question: 'What is pre-increment and post-increment? Explain with an example.',
        answer: `Both \`++i\` and \`i++\` increase \`i\` by \`1\`, but they yield different expression values:
- **Pre-increment (\`++i\`):** Increments first, then yields the **updated** value.
- **Post-increment (\`i++\`):** Yields the **old** value, then increments \`i\`.

\`\`\`c
int i = 5, a = ++i;  /* i becomes 6; a gets 6 */
int j = 5, b = j++;  /* b gets 5; j becomes 6 */
\`\`\``,
      },
      {
        question: 'What do you mean by logical operators? Explain.',
        answer: `Logical operators combine or negate boolean conditions:
- \`&&\` (Logical AND): True (\`1\`) only if both operands are non-zero.
- \`||\` (Logical OR): True (\`1\`) if at least one operand is non-zero.
- \`!\` (Logical NOT): Reverses truth value (\`0\` → \`1\`, non-zero → \`0\`).

\`&&\` and \`||\` use **short-circuit evaluation**: if the left operand determines the result, the right operand is not evaluated.`,
      },
      {
        question: 'How do relational operators differ from logical operators?',
        answer: `| Basis | Relational Operators | Logical Operators |
|---|---|---|
| **Purpose** | Compare two values | Combine or reverse conditions |
| **Operators** | \`<\`, \`<=\`, \`>\`, \`>=\`, \`==\`, \`!=\` | \`&&\`, \`||\`, \`!\` |
| **Result** | \`int\` \`0\` or \`1\` | \`int\` \`0\` or \`1\` |
| **Example** | \`a > b\` | \`(a > 0) && (b > 0)\` |`,
      },
      {
        question: 'Explain logical and bitwise operators with an example.',
        answer: `Logical operators (\`&&\`, \`||\`, \`!\`) evaluate truth values (\`0\` vs non-zero) and return \`0\` or \`1\`. Bitwise operators (\`&\`, \`|\`, \`^\`, \`~\`) operate on individual bits of integer operands.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int a = 6;  /* 0110 */
    int b = 3;  /* 0011 */

    printf("Logical AND = %d\\n", (a > 0) && (b > 0));
    printf("Bitwise AND = %d\\n", a & b);
    printf("Bitwise OR  = %d\\n", a | b);
    printf("Bitwise XOR = %d\\n", a ^ b);
    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Logical AND = 1
Bitwise AND = 2
Bitwise OR  = 7
Bitwise XOR = 5
\`\`\``,
      },
      {
        question: 'What do you mean by the ternary operator? Explain with an example.',
        answer: `The conditional (ternary) operator \`?:\` evaluates a condition and selects one of two expressions:
\`condition ? expression_if_true : expression_if_false\`

\`\`\`c
int a = 10, b = 20;
int maximum = (a > b) ? a : b;
printf("Maximum = %d\\n", maximum);  /* prints 20 */
\`\`\``,
      },
      {
        question: 'What is type conversion? Explain implicit and explicit type conversion.',
        answer: `**Type conversion** converts a value from one data type to another:
- **Implicit conversion:** Performed automatically by the compiler (e.g., \`int a = 5; double b = a;\`).
- **Explicit conversion (type casting):** Requested by the programmer with \`(type)\` (e.g., \`double x = 7.8; int y = (int)x;\` gives \`y = 7\`).`,
      },
      {
        question: 'Define operator precedence and associativity with an example.',
        answer: `- **Operator precedence** determines which operator binds first when operators of different levels appear together. Example: \`2 + 3 * 4\` evaluates as \`2 + (3 * 4) = 14\` because \`*\` has higher precedence than \`+\`.
- **Associativity** determines grouping when operators of the same precedence appear next to each other. Example: \`20 / 5 * 2\` evaluates left-to-right as \`(20 / 5) * 2 = 8\`.`,
      },
      {
        question: 'What do you mean by bitwise shift operators? Explain left shift and right shift operators with an example.',
        answer: `Shift operators move the bits of an integer left (\`<<\`) or right (\`>>\`) by a specified count:
- \`x << n\`: Shifts bits left by \`n\` positions (for unsigned values, \`0\` bits enter on the right).
- \`x >> n\`: Shifts bits right by \`n\` positions (for unsigned values, \`0\` bits enter on the left).

\`\`\`c
unsigned int x = 5U;     /* 00000101 */
printf("%u\\n", x << 1);  /* 10 (00001010) */
printf("%u\\n", x >> 1);  /* 2  (00000010) */
\`\`\`
Use \`unsigned\` operands and non-negative shift counts smaller than the operand bit width.`,
      },
      {
        question: 'What is automatic type conversion? List the automatic type conversion rules in C.',
        answer: `**Automatic (implicit) type conversion** is performed by the compiler without an explicit cast:
1. **Integer promotions:** Types smaller than \`int\` (\`char\`, \`short\`, \`_Bool\`) are promoted to \`int\` (or \`unsigned int\`).
2. **Usual arithmetic conversions:** Operands of different arithmetic types are converted to a common type (e.g., \`int + double\` converts \`int\` to \`double\`).
3. **Assignment conversion:** The right-hand value is converted to the left-hand object's type.
4. **Function argument & return conversions:** Arguments convert to parameter types (default promotions for \`...\`), and \`return\` values convert to the declared return type.`,
      },
      {
        question:
          'Given int a = 8, b = 5; float x = 0.005f, y = 0.01f;, find the value of:\n(i) 2*((a/5)+(4*(b-3))%(a+b-2))\n(ii) (x<y)&&(a>0)||(b<4)\n(iii) (a>b)?a:b',
        answer: `**(i) \`2 * ((a / 5) + (4 * (b - 3)) % (a + b - 2))\`**
- \`a / 5 = 8 / 5 = 1\` (integer division)
- \`b - 3 = 5 - 3 = 2\` → \`4 * 2 = 8\`
- \`a + b - 2 = 8 + 5 - 2 = 11\`
- \`8 % 11 = 8\`
- \`1 + 8 = 9\` → \`2 * 9 = 18\`
**Result:** \`18\`

**(ii) \`(x < y) && (a > 0) || (b < 4)\`**
- \`x < y\` → \`0.005 < 0.01\` → \`1\` (true)
- \`a > 0\` → \`8 > 0\` → \`1\` (true)
- \`b < 4\` → \`5 < 4\` → \`0\` (false)
- \`&&\` has higher precedence than \`||\`: \`(1 && 1) || 0 = 1 || 0 = 1\`
**Result:** \`1\` (true)

**(iii) \`(a > b) ? a : b\`**
- \`8 > 5\` is true, so it selects \`a\`.
**Result:** \`8\``,
      },
      {
        question: 'Write a C program to check whether an integer is even or odd using the remainder (%) operator.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int number;

    printf("Enter an integer: ");
    if (scanf("%d", &number) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    if (number % 2 == 0)
        printf("Even\\n");
    else
        printf("Odd\\n");

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter an integer: 13
Odd
\`\`\``,
      },
      {
        question: 'Write a C program to convert a given number of seconds into hours, minutes, and seconds.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int totalSeconds, hours, minutes, seconds;

    printf("Enter total seconds: ");
    if (scanf("%d", &totalSeconds) != 1 || totalSeconds < 0)
    {
        printf("Enter a non-negative integer.\\n");
        return 1;
    }

    hours = totalSeconds / 3600;
    minutes = (totalSeconds % 3600) / 60;
    seconds = totalSeconds % 60;
    printf("%d seconds = %d hour(s), %d minute(s), %d second(s)\\n",
           totalSeconds, hours, minutes, seconds);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter total seconds: 3671
3671 seconds = 1 hour(s), 1 minute(s), 11 second(s)
\`\`\``,
      },
      {
        question: 'Write a C program using bitwise operators to test whether an unsigned integer is odd or even and print its lowest bit.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    unsigned int number;

    printf("Enter a non-negative integer: ");
    if (scanf("%u", &number) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    printf("Lowest bit = %u\\n", number & 1U);
    if ((number & 1U) == 0U)
        printf("Even\\n");
    else
        printf("Odd\\n");

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a non-negative integer: 14
Lowest bit = 0
Even
\`\`\``,
      },
      {
        question: 'Predict the output of:\n```c\nint a = 5;\nint b = a++;\nprintf("%d %d\\n", a, b);\n```',
        answer: `**Output:**
\`\`\`text
6 5
\`\`\`
**Explanation:** Post-increment \`a++\` returns the old value \`5\` to \`b\`, then increments \`a\` to \`6\`.`,
      },
      {
        question: 'Identify and correct the bug in:\n```c\nif (a = 10) {\n    printf("Ten\\n");\n}\n```',
        answer: `\`=\` assigns \`10\` to \`a\` and evaluates to \`10\` (always true). To compare \`a\` with \`10\`, use \`==\`:
\`\`\`c
if (a == 10) {
    printf("Ten\\n");
}
\`\`\``,
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u4-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u4',
    unitNumber: 4,
    resourceType: 'mcqs',
    title: 'Unit 4 — Multiple Choice Questions (MCQs)',
    summary: 'Practice MCQs on C operators, precedence, associativity, bitwise operations, and type casting.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Test your knowledge of C operators and expression evaluation.',
    questions: [
      {
        question: 'Which operator cannot be used with floating-point (float or double) operands in C?',
        options: ['/', '*', '%', '+'],
        correctIndex: 2,
        answer: 'The remainder operator % is defined only for integer operands.',
      },
      {
        question: 'What is the output of printf("%d", 2 + 3 * 4);?',
        options: ['20', '14', '24', '9'],
        correctIndex: 1,
        answer: 'Multiplication (*) has higher precedence than addition (+), so 2 + (3 * 4) = 14.',
      },
      {
        question: 'Which operator is the only ternary operator in C?',
        options: ['sizeof', '?:', '&&', '<<'],
        correctIndex: 1,
        answer: 'The conditional operator ?: takes three operands: condition ? true_expr : false_expr.',
      },
      {
        question: 'If int i = 5; int x = ++i;, what are the values of x and i?',
        options: ['x = 5, i = 6', 'x = 6, i = 6', 'x = 5, i = 5', 'x = 6, i = 5'],
        correctIndex: 1,
        answer: 'Pre-increment (++i) increments i first and then yields the updated value 6.',
      },
      {
        question: 'What is the result of 6 & 3 in C (using bitwise AND)?',
        options: ['1', '2', '7', '5'],
        correctIndex: 1,
        answer: '6 in binary is 0110 and 3 is 0011; 0110 & 0011 = 0010, which is 2.',
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u4-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u4',
    unitNumber: 4,
    resourceType: 'resources',
    title: 'Unit 4 — Quick Revision & Exam Checklist',
    summary: 'Quick revision summary for Unit 4: Operators and Expression.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Quick Revision — Unit 4

- **Arithmetic:** \`+ - * / %\` (integer \`/\` truncates toward zero; \`%\` is for integers only).
- **Relational vs Logical:** \`< <= > >= == !=\` compare values; \`&& || !\` combine conditions with short-circuiting.
- **Bitwise:** \`& | ^ ~ << >>\` operate on integer bits (prefer \`unsigned\` for shifts).
- **Pre vs Post:** \`++i\` yields new value; \`i++\` yields old value.
- **Casting:** \`(double)a / b\` prevents integer division truncation.
- **Precedence:** Unary → \`* / %\` → \`+ -\` → \`<< >>\` → relational → equality → bitwise → \`&&\` → \`||\` → \`?:\` → assignment.`,
  },
];
