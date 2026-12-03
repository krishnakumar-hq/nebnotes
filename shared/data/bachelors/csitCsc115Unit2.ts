import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const CSC115_UNIT2_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u2-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u2',
    unitNumber: 2,
    resourceType: 'notes',
    title: 'Unit 2 — Elements of C: Complete Notes & Worked Examples',
    summary:
      'Complete lecture notes for CSC115 Unit 2 covering C standards, character set, tokens, keywords, identifiers, escape sequences, delimiters, variables, data types, constants, expressions, statements, comments, and preprocessor directives.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 2:** Elements of C (4 Lecture Hours)  
**Syllabus Topics:** C Standards (ANSI C and C99), C Character Set, C Tokens, Escape sequence, Delimiters, Variables, Data types (Basic, Derived, and User Defined), Structure of a C program, Executing a C program, Constants/Literals, Expressions, Statements and Comments.

### Learning Objectives
After studying this unit, you will be able to:
- Identify C tokens including keywords, identifiers, constants, string literals, operators, and punctuators.
- Apply identifier naming rules and distinguish valid from invalid identifiers.
- Choose appropriate basic, derived, and user-defined data types without assuming machine-specific sizes.
- Use escape sequences, \`#define\` macros, \`const\` objects, and comments accurately.
- Write and execute formula-based C programs using \`<math.h>\` and standard format specifiers.

---

## 1. C Character Set and Tokens

The **C source character set** includes uppercase/lowercase letters (\`A–Z\`, \`a–z\`), digits (\`0–9\`), whitespace characters, and special symbols (\`+ - * / = ; , { } ( ) [ ] #\`).

A **token** is the smallest meaningful lexical unit recognized by the compiler:
1. **Keywords:** Reserved words such as \`int\`, \`char\`, \`float\`, \`double\`, \`if\`, \`else\`, \`for\`, \`while\`, \`return\`, \`break\`.
2. **Identifiers:** Programmer-defined names for variables, functions, arrays, or structures.
3. **Constants / Literals:** Fixed values such as \`25\`, \`3.14\`, \`'A'\`.
4. **String literals:** Double-quoted text such as \`"Hello"\` (automatically null-terminated).
5. **Operators:** Symbols such as \`+\`, \`*\`, \`==\`, \`&&\`.
6. **Punctuators / Delimiters:** Symbols such as \`;\`, \`,\`, \`()\`, \`{}\`, \`[]\`.

### Rules for Valid Identifiers
- May contain letters (\`A–Z\`, \`a–z\`), digits (\`0–9\`), and underscore (\`_\`).
- Must begin with a letter or underscore (never a digit).
- Spaces and punctuation such as \`-\`, \`@\`, or \`.\` are not allowed.
- Cannot be a C keyword.
- Identifiers are **case-sensitive** (\`total\`, \`Total\`, \`TOTAL\` are distinct).
- Avoid leading underscores in application code, as some are reserved by the implementation.

---

## 2. Escape Sequences and Delimiters

An **escape sequence** starts with \`\\\` inside a character or string literal to represent a special character:

| Escape Sequence | Meaning |
|---|---|
| \`\\n\` | New line |
| \`\\t\` | Horizontal tab |
| \`\\\\\` | Backslash |
| \`\\'\` | Single quotation mark |
| \`\\"\` | Double quotation mark |
| \`\\r\` | Carriage return |
| \`\\b\` | Backspace |
| \`\\a\` | Alert / beep (where supported) |
| \`\\0\` | Null character (zero value) |

**Delimiters / Punctuators** separate or group program elements: \`;\` ends statements/declarations, \`,\` separates items, \`()\` groups expressions/parameters, \`{}\` marks compound blocks, and \`[]\` denotes array subscripts.

---

## 3. Data Types in C

A **data type** defines the kind of values an object can store and the operations permitted on it.

### A. Basic / Fundamental Types
| Type | General Purpose | Characteristics |
|---|---|---|
| \`char\` | Character or small integer | Size is \`1\` byte by definition; plain \`char\` signedness is implementation-defined |
| \`int\` | Whole-number integers | Size depends on implementation |
| \`float\` | Single-precision floating point | Decimal numbers |
| \`double\` | Double-precision floating point | At least as much precision as \`float\` |
| \`void\` | No value / generic pointer target | Used for functions returning nothing and \`void *\` |
| \`_Bool\` | Boolean (\`0\` or \`1\`) | \`bool\` available via \`<stdbool.h>\` in C99+ |

**Type modifiers:** \`signed\`, \`unsigned\`, \`short\`, \`long\`, \`long long\` for integers; \`long double\` for extended floating point. Use \`sizeof(type)\` to inspect sizes on your platform rather than memorizing machine-specific byte counts.

### B. Derived and User-Defined Types
- **Derived:** Arrays (\`int marks[5];\`), Pointers (\`int *ptr;\`), Functions (\`int add(int, int);\`).
- **User-defined:** \`struct\` (groups fields of different types), \`union\` (shares storage among members), \`enum\` (named integer constants), and \`typedef\` (type alias).

---

## 4. Variables, Constants, and Preprocessor Directives

| Term | Meaning | Example |
|---|---|---|
| **Declaration** | Introduces identifier and type | \`int age;\` |
| **Initialization** | Gives initial value at definition | \`int age = 18;\` |
| **Assignment** | Stores a new value later | \`age = 19;\` |

> **Warning:** An uninitialized local automatic variable holds an indeterminate value. Always initialize or assign before reading.

### \`#define\` vs \`const\`
| Basis | \`#define\` Macro | \`const\` Object |
|---|---|---|
| **Processing** | Preprocessor text replacement | C language declaration |
| **Type** | No C object type | Has an explicit C type |
| **Scope** | Until \`#undef\` or end of translation unit | Follows C block/file scope |
| **Example** | \`#define LIMIT 100\` | \`const int limit = 100;\` |

---

## 5. Expressions, Statements, Comments, and Format Specifiers

- **Expression:** Combines operands and operators to produce a value (e.g., \`a + b * 2\`).
- **Statement:** Performs an action and ends with \`;\` (or \`{ ... }\` for a compound statement).
- **Comments:** \`/* block comment */\` or \`// line comment\` (C99+).

| Type | \`printf\` Specifier | \`scanf\` Specifier |
|---|---|---|
| \`int\` | \`%d\` | \`%d\` |
| \`unsigned int\` | \`%u\` | \`%u\` |
| \`long int\` | \`%ld\` | \`%ld\` |
| \`long long int\` | \`%lld\` | \`%lld\` |
| \`char\` | \`%c\` | \`%c\` |
| \`float\` | \`%f\` | \`%f\` |
| \`double\` | \`%f\` | \`%lf\` |
| \`long double\` | \`%Lf\` | \`%Lf\` |

---

## 6. Worked Examples

### Worked Example 1: Escape Sequences
\`\`\`c
#include <stdio.h>

int main(void)
{
    printf("Name:\\tRam\\nCity:\\tKathmandu\\n");
    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Name:	Ram
City:	Kathmandu
\`\`\`

### Worked Example 2: Symbolic Constant Using \`#define\`
\`\`\`c
#include <stdio.h>
#define PI 3.14159265358979323846

int main(void)
{
    double radius = 3.0;
    double area = PI * radius * radius;
    printf("Area = %.2f\\n", area);
    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Area = 28.27
\`\`\``,
  },
  {
    id: 'csit-2079-csc115-u2-exercises',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u2',
    unitNumber: 2,
    resourceType: 'textbook_questions',
    title: 'Unit 2 — Solved Exercises & Practice Problems',
    summary:
      'Complete theoretical, programming, and debugging questions with compiler-verified C programs for Unit 2.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'All Unit 2 theory and programming exercises are solved below with complete explanations and verified outputs.',
    questions: [
      {
        question: 'What are keywords? Give any 10 examples of keywords.',
        answer: `**Keywords** are reserved words in C that have predefined meanings and form part of the language syntax. They cannot be used as ordinary identifiers such as variable or function names.

**10 Examples:** \`int\`, \`char\`, \`float\`, \`double\`, \`if\`, \`else\`, \`for\`, \`while\`, \`return\`, \`break\`.

Other examples include \`void\`, \`switch\`, \`case\`, \`continue\`, \`do\`, \`struct\`, \`union\`, \`enum\`, \`typedef\`, \`static\`, \`const\`, \`sizeof\`, and \`extern\`.`,
      },
      {
        question: 'Define identifier. Explain the rules for defining valid identifiers.',
        answer: `An **identifier** is a programmer-defined name used to identify a variable, function, array, structure, or label.

### Rules for Valid Identifiers
1. May contain letters (\`A–Z\`, \`a–z\`), digits (\`0–9\`), and underscore (\`_\`).
2. First character must be a letter or underscore (cannot start with a digit).
3. Spaces and punctuation such as \`-\`, \`@\`, or \`.\` are not permitted.
4. Keywords cannot be used as identifiers.
5. C identifiers are case-sensitive (\`total\`, \`Total\`, and \`TOTAL\` are different).
6. Avoid names starting with \`_\` in application code because some are reserved by the implementation.

| Valid | Invalid | Reason |
|---|---|---|
| \`total\` | \`2total\` | Begins with a digit |
| \`student_age\` | \`student-age\` | Hyphen not allowed |
| \`marks2\` | \`student name\` | Contains a space |
| \`average_value\` | \`float\` | \`float\` is a keyword |
| \`Count\` | \`total@\` | \`@\` not allowed |`,
      },
      {
        question: 'What do you mean by escape sequence? Give an example.',
        answer: `An **escape sequence** is a backslash followed by a character (or numeric escape) used inside a character or string literal to represent a special character.

Common escape sequences: \`\\n\` (newline), \`\\t\` (tab), \`\\\\\` (backslash), \`\\'\` (single quote), \`\\"\` (double quote), \`\\0\` (null character).

\`\`\`c
#include <stdio.h>

int main(void)
{
    printf("Name:\\tRam\\nCity:\\tKathmandu\\n");
    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Name:	Ram
City:	Kathmandu
\`\`\``,
      },
      {
        question: 'Explain delimiters with examples.',
        answer: `**Delimiters** (or punctuators) are symbols used to separate or group parts of a C program:
- \`;\` terminates statements and declarations.
- \`,\` separates items in declarations or argument lists.
- \`()\` groups expressions and encloses function parameters.
- \`{}\` marks a compound statement or block.
- \`[]\` encloses array sizes and subscripts.

\`\`\`c
int a, b;                    /* comma separates declarators; ; ends declaration */
if (a > b) {                 /* () groups condition; { starts block */
    printf("A is larger\\n");
}                            /* } ends block */
\`\`\``,
      },
      {
        question: 'What are data types? Explain different data types with their characteristics.',
        answer: `A **data type** specifies the kind of value an object can store, its range, and the operations allowed on it.

1. **Basic / Fundamental Types:**
   - \`char\`: 1 byte by definition; stores a character or small integer.
   - \`int\`: whole numbers; size is implementation-defined.
   - \`float\`: single-precision floating-point numbers.
   - \`double\`: double-precision floating-point numbers.
   - \`void\`: represents no value or generic \`void *\` pointer.
   - \`_Bool\`: stores \`0\` or \`1\` (\`bool\` via \`<stdbool.h>\`).
   - Modifiers: \`signed\`, \`unsigned\`, \`short\`, \`long\`, \`long long\`, and \`long double\`.
2. **Derived Types:** Arrays (\`int a[10];\`), pointers (\`int *p;\`), and function types.
3. **User-Defined Types:** \`struct\`, \`union\`, \`enum\`, and \`typedef\` aliases.`,
      },
      {
        question: 'Explain preprocessor directives and symbolic constants with an example.',
        answer: `**Preprocessor directives** are instructions processed before normal compilation. They start with \`#\` and do not end with a semicolon (e.g., \`#include\`, \`#define\`, \`#undef\`, \`#ifdef\`).

A **symbolic constant** gives a fixed value a readable name, commonly via \`#define\`:

\`\`\`c
#include <stdio.h>
#define PI 3.14159265358979323846

int main(void)
{
    double radius = 3.0;
    double area = PI * radius * radius;
    printf("Area = %.2f\\n", area);
    return 0;
}
\`\`\`
**Output:** \`Area = 28.27\``,
      },
      {
        question: 'What do you mean by variable? Explain variable declaration with proper syntax.',
        answer: `A **variable** is a named object whose stored value can change during program execution.

**Syntax:** \`data_type variable_name;\`

\`\`\`c
int age;
double salary;
int x = 10;          /* declaration with initialization */
int a, b, total;     /* multiple variables */
\`\`\`
Local automatic variables without an initializer hold an indeterminate value; always initialize or assign a value before reading.`,
      },
      {
        question: 'What is a constant? Explain different constants used in the C language.',
        answer: `A **constant** is a value that does not change during the relevant expression or execution:
1. **Integer constants:** \`10\`, \`-25\`, \`077\` (octal), \`0x2A\` (hex), \`100U\`, \`25L\`.
2. **Floating constants:** \`3.14\`, \`2.5e3\`, \`1.0f\`, \`4.0L\`.
3. **Character constants:** \`'A'\`, \`'7'\`, \`'\\n'\` (type \`int\` in C).
4. **String literals:** \`"Hello"\` (null-terminated character array).
5. **Enumeration constants:** Named integer constants in \`enum\`.
6. **Symbolic macros:** \`#define MAX 100\`.
7. **Read-only objects:** \`const double rate = 0.05;\`.`,
      },
      {
        question: 'Write a C program to find the area of a triangle when base and height are given.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    double base, height, area;

    printf("Enter base and height: ");
    if (scanf("%lf %lf", &base, &height) != 2)
    {
        printf("Invalid input.\\n");
        return 1;
    }
    if (base < 0.0 || height < 0.0)
    {
        printf("Base and height cannot be negative.\\n");
        return 1;
    }

    area = 0.5 * base * height;
    printf("Area of triangle = %.2f\\n", area);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter base and height: 10 6
Area of triangle = 30.00
\`\`\``,
      },
      {
        question: 'Write a C program to find the area of a circle using #define macros.',
        answer: `\`\`\`c
#include <stdio.h>
#define PI 3.14159265358979323846

int main(void)
{
    double radius, area;

    printf("Enter radius: ");
    if (scanf("%lf", &radius) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }
    if (radius < 0.0)
    {
        printf("Radius cannot be negative.\\n");
        return 1;
    }

    area = PI * radius * radius;
    printf("Area of circle = %.2f\\n", area);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter radius: 7
Area of circle = 153.94
\`\`\``,
      },
      {
        question: 'Write a C program to find the real roots of a quadratic equation $ax^2 + bx + c = 0$.',
        answer: `\`\`\`c
#include <stdio.h>
#include <math.h>

int main(void)
{
    double a, b, c, discriminant;
    double root1, root2;

    printf("Enter a, b and c: ");
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    if (a == 0.0)
    {
        if (b != 0.0)
            printf("This is linear. Real root = %.4f\\n", -c / b);
        else if (c == 0.0)
            printf("Infinitely many solutions.\\n");
        else
            printf("No solution.\\n");
        return 0;
    }

    discriminant = b * b - 4.0 * a * c;
    if (discriminant > 0.0)
    {
        root1 = (-b + sqrt(discriminant)) / (2.0 * a);
        root2 = (-b - sqrt(discriminant)) / (2.0 * a);
        printf("Two distinct real roots: %.4f and %.4f\\n", root1, root2);
    }
    else if (discriminant == 0.0)
    {
        root1 = -b / (2.0 * a);
        printf("One repeated real root: %.4f\\n", root1);
    }
    else
    {
        printf("No real roots.\\n");
    }

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a, b and c: 1 -5 6
Two distinct real roots: 3.0000 and 2.0000
\`\`\`
*(Compile with \`-lm\` on systems that require linking the math library separately.)*`,
      },
      {
        question: 'Write a C program to find the semi-perimeter and area of a triangle when three sides are given.',
        answer: `Uses Heron's formula: $s = \\frac{a+b+c}{2}$ and $\\text{Area} = \\sqrt{s(s-a)(s-b)(s-c)}$, after checking the triangle inequality.

\`\`\`c
#include <stdio.h>
#include <math.h>

int main(void)
{
    double a, b, c, s, area;

    printf("Enter three sides: ");
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3)
    {
        printf("Invalid input.\\n");
        return 1;
    }
    if (a <= 0.0 || b <= 0.0 || c <= 0.0 ||
        a + b <= c || a + c <= b || b + c <= a)
    {
        printf("The given sides do not form a valid triangle.\\n");
        return 1;
    }

    s = (a + b + c) / 2.0;
    area = sqrt(s * (s - a) * (s - b) * (s - c));
    printf("Semi-perimeter = %.2f\\n", s);
    printf("Area = %.2f\\n", area);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter three sides: 3 4 5
Semi-perimeter = 6.00
Area = 6.00
\`\`\``,
      },
      {
        question: 'Write a C program to find the area between two concentric circles.',
        answer: `\`\`\`c
#include <stdio.h>
#define PI 3.14159265358979323846

int main(void)
{
    double outerRadius, innerRadius, area;

    printf("Enter outer radius and inner radius: ");
    if (scanf("%lf %lf", &outerRadius, &innerRadius) != 2)
    {
        printf("Invalid input.\\n");
        return 1;
    }
    if (innerRadius < 0.0 || outerRadius < 0.0 || outerRadius < innerRadius)
    {
        printf("Require outer radius >= inner radius >= 0.\\n");
        return 1;
    }

    area = PI * (outerRadius * outerRadius - innerRadius * innerRadius);
    printf("Area between circles = %.2f\\n", area);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter outer radius and inner radius: 7 3
Area between circles = 125.66
\`\`\``,
      },
      {
        question: 'Write a C program to find the surface area and volume of a sphere.',
        answer: `\`\`\`c
#include <stdio.h>
#define PI 3.14159265358979323846

int main(void)
{
    double radius, surfaceArea, volume;

    printf("Enter radius: ");
    if (scanf("%lf", &radius) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }
    if (radius < 0.0)
    {
        printf("Radius cannot be negative.\\n");
        return 1;
    }

    surfaceArea = 4.0 * PI * radius * radius;
    volume = (4.0 / 3.0) * PI * radius * radius * radius;
    printf("Surface area = %.2f\\n", surfaceArea);
    printf("Volume = %.2f\\n", volume);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter radius: 2
Surface area = 50.27
Volume = 33.51
\`\`\``,
      },
      {
        question: 'Write a C program to find the square root and square of any integer using <math.h>.',
        answer: `\`\`\`c
#include <stdio.h>
#include <math.h>

int main(void)
{
    int number;
    long long square;

    printf("Enter an integer: ");
    if (scanf("%d", &number) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    square = (long long)number * number;
    printf("Square = %lld\\n", square);

    if (number >= 0)
        printf("Square root = %.4f\\n", sqrt((double)number));
    else
        printf("Square root is not a real number for a negative integer.\\n");

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter an integer: 25
Square = 625
Square root = 5.0000
\`\`\``,
      },
      {
        question: 'Differentiate between a character constant and a string literal.',
        answer: `A **character constant** is enclosed in single quotes (e.g., \`'A'\`) and has type \`int\` in C. A **string literal** is enclosed in double quotes (e.g., \`"A"\`) and represents an array of characters terminated by \`'\\0'\`.`,
      },
      {
        question: 'Write a C program to calculate simple interest and total amount.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    double principal, rate, time, interest;

    printf("Enter principal, annual rate (%%), and time in years: ");
    if (scanf("%lf %lf %lf", &principal, &rate, &time) != 3)
    {
        printf("Invalid input.\\n");
        return 1;
    }
    if (principal < 0.0 || rate < 0.0 || time < 0.0)
    {
        printf("Values cannot be negative.\\n");
        return 1;
    }

    interest = principal * rate * time / 100.0;
    printf("Simple interest = %.2f\\n", interest);
    printf("Total amount = %.2f\\n", principal + interest);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter principal, annual rate (%), and time in years: 10000 5 2
Simple interest = 1000.00
Total amount = 11000.00
\`\`\``,
      },
      {
        question: 'Write a C program to convert temperature from Celsius to Fahrenheit.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    double celsius, fahrenheit;

    printf("Enter temperature in Celsius: ");
    if (scanf("%lf", &celsius) != 1)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    fahrenheit = (9.0 / 5.0) * celsius + 32.0;
    printf("Temperature in Fahrenheit = %.2f\\n", fahrenheit);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter temperature in Celsius: 25
Temperature in Fahrenheit = 77.00
\`\`\``,
      },
      {
        question: 'Write a C program to find the Euclidean distance between two points $(x_1, y_1)$ and $(x_2, y_2)$.',
        answer: `\`\`\`c
#include <stdio.h>
#include <math.h>

int main(void)
{
    double x1, y1, x2, y2, dx, dy, distance;

    printf("Enter x1 y1 x2 y2: ");
    if (scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2) != 4)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    dx = x2 - x1;
    dy = y2 - y1;
    distance = sqrt(dx * dx + dy * dy);
    printf("Distance = %.4f\\n", distance);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter x1 y1 x2 y2: 1 2 4 6
Distance = 5.0000
\`\`\``,
      },
      {
        question: 'Find and correct the error in the following macro:\n```c\n#define PI = 3.14159\narea = PI * r * r;\n```',
        answer: `The \`=\` inside \`#define PI = 3.14159\` becomes part of the macro replacement text, expanding to \`area = = 3.14159 * r * r;\` (syntax error).

**Corrected:**
\`\`\`c
#define PI 3.14159
area = PI * r * r;
\`\`\``,
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u2-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u2',
    unitNumber: 2,
    resourceType: 'mcqs',
    title: 'Unit 2 — Multiple Choice Questions (MCQs)',
    summary: 'Practice MCQs on C tokens, identifiers, escape sequences, data types, and constants.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Test your understanding of C tokens, identifiers, data types, and constants.',
    questions: [
      {
        question: 'Which of the following is a valid C identifier?',
        options: ['2value', 'student-name', '_total_marks', 'double'],
        correctIndex: 2,
        answer: 'Identifiers may start with a letter or underscore and contain letters, digits, and underscores (though leading underscores are best avoided in application code).',
      },
      {
        question: 'What is the size of char in C by definition?',
        options: ['1 byte', '2 bytes', '4 bytes', 'Depends on OS'],
        correctIndex: 0,
        answer: 'In C, sizeof(char) is 1 byte by definition of the language standard.',
      },
      {
        question: 'Which escape sequence represents a horizontal tab?',
        options: ['\\n', '\\t', '\\r', '\\0'],
        correctIndex: 1,
        answer: '\\t inserts a horizontal tab, whereas \\n is newline, \\r is carriage return, and \\0 is the null character.',
      },
      {
        question: 'Which of the following is a derived data type in C?',
        options: ['int', 'double', 'Array', 'enum'],
        correctIndex: 2,
        answer: 'Arrays, pointers, and functions are derived types; enum, struct, and union are user-defined types.',
      },
      {
        question: 'How does #define differ from const in C?',
        options: [
          '#define creates a typed variable in memory',
          'const is handled by the preprocessor before compilation',
          '#define performs preprocessor text substitution, whereas const declares a typed read-only object',
          'Both require semicolons at the end',
        ],
        correctIndex: 2,
        answer: '#define is a preprocessor macro substitution without a C object type; const is a C declaration with a type and scope.',
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u2-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u2',
    unitNumber: 2,
    resourceType: 'resources',
    title: 'Unit 2 — Quick Revision & Exam Checklist',
    summary: 'Key definitions, formulas, and common pitfalls for Unit 2: Elements of C.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Quick Revision — Unit 2

- **Tokens:** Keywords, identifiers, constants/literals, string literals, operators, punctuators.
- **Identifiers:** Case-sensitive; letters, digits, \`_\`; cannot start with a digit or be a keyword.
- **Data types:** Basic (\`char\`, \`int\`, \`float\`, \`double\`, \`void\`, \`_Bool\`), Derived (arrays, pointers, functions), User-defined (\`struct\`, \`union\`, \`enum\`, \`typedef\`).
- **\`#define\` vs \`const\`:** Macro replacement (no \`;\`, no \`=\`) vs typed read-only C object.
- **Key formulas:** Triangle $\\frac{1}{2}bh$, Circle $\\pi r^2$, Heron's $\\sqrt{s(s-a)(s-b)(s-c)}$, Sphere $4\\pi r^2$ and $\\frac{4}{3}\\pi r^3$ (use \`4.0 / 3.0\`, never \`4 / 3\`).`,
  },
];
