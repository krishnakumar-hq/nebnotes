import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const CSC115_UNIT3_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u3-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u3',
    unitNumber: 3,
    resourceType: 'notes',
    title: 'Unit 3 — Input and Output: Complete Notes & Worked Examples',
    summary:
      'Complete lecture notes for CSC115 Unit 3 covering standard I/O streams, conversion specifications, formatted I/O (printf, scanf), character I/O (getchar, putchar), and portability of non-standard console functions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 3:** Input and Output (2 Lecture Hours)  
**Syllabus Topics:** Conversion specification, Reading a character, Writing a character, I/O operations, Formatted I/O.

### Learning Objectives
After studying this unit, you will be able to:
- Distinguish between formatted I/O (\`printf()\`, \`scanf()\`) and character-oriented I/O (\`getchar()\`, \`putchar()\`).
- Use accurate conversion specifiers (\`%d\`, \`%f\`, \`%lf\`, \`%ld\`, \`%Lf\`, \`%c\`, \`%s\`) with \`printf()\` and \`scanf()\`.
- Explain why \`scanf()\` requires \`&\` for scalar variables and why \`getchar()\` returns \`int\` (to represent \`EOF\`).
- Avoid common input bugs such as leftover newlines with \`%c\` and unbounded \`%s\` reads.
- Distinguish standard \`<stdio.h>\` functions from non-standard \`<conio.h>\` functions (\`getch()\`, \`getche()\`, \`putch()\`).

---

## 1. Standard I/O Streams

The standard C I/O library (\`<stdio.h>\`) provides three conventional streams:
- **\`stdin\`:** Standard input (usually the keyboard).
- **\`stdout\`:** Standard output (usually the console/screen).
- **\`stderr\`:** Standard error output (for diagnostic messages).

---

## 2. Formatted I/O: \`printf()\` and \`scanf()\`

### \`printf()\`
Sends formatted output to \`stdout\`.

\`\`\`c
printf("format string", expression1, expression2, ...);
\`\`\`

Examples:
\`\`\`c
printf("%d", count);          /* integer */
printf("%.2f", price);        /* 2 digits after decimal */
printf("%c", grade);          /* single character */
printf("%s", name);           /* null-terminated string */
printf("%ld", population);    /* long int */
printf("%Lf", measurement);   /* long double */
\`\`\`

### \`scanf()\`
Reads formatted input from \`stdin\` and stores converted values at the supplied **addresses**. It returns the number of items successfully assigned, or \`EOF\` on input failure/end-of-file before the first conversion.

\`\`\`c
scanf("format string", address1, address2, ...);
\`\`\`

> **Important:** Always use \`&\` for scalar variables (\`scanf("%d", &age);\`), but **do not** use \`&\` for a character array name (\`scanf("%19s", name);\`). Always check \`scanf()\`'s return value.

### \`printf()\` vs \`scanf()\`

| Basis | \`printf()\` | \`scanf()\` |
|---|---|---|
| **Purpose** | Displays formatted output | Reads and converts formatted input |
| **Direction** | Program → \`stdout\` | \`stdin\` → Program objects |
| **Address operator \`&\`** | Not used for values | Required for scalar destinations |
| **Return value** | Characters written (or negative on error) | Items successfully assigned (or \`EOF\`) |

---

## 3. Character-Oriented (Unformatted) I/O

Character-oriented functions read or write characters directly without a general conversion-specifier format string:
- **\`getchar()\`:** Reads one character from \`stdin\` and returns it as an \`int\` (so it can represent all \`unsigned char\` values plus \`EOF\`).
- **\`putchar(c)\`:** Writes one character to \`stdout\` and returns the written character (or \`EOF\` on error).
- **\`fgetc(stream)\` / \`fputc(c, stream)\`:** Same operations on a specific stream.

### Portability Warning: \`getch()\`, \`getche()\`, \`putch()\`
Functions such as \`getch()\`, \`getche()\`, and \`putch()\` come from legacy non-standard \`<conio.h>\` console libraries. They are **not** part of standard C and will fail to compile on many modern compilers/platforms. Use \`getchar()\` and \`putchar()\` for portable standard C programs.

---

## 4. Common Input Pitfalls

1. **Why \`%c\` sometimes reads a leftover newline:** After reading a number with \`scanf("%d", &n);\`, pressing Enter leaves \`'\\n'\` in \`stdin\`. A subsequent \`scanf("%c", &ch);\` reads that \`'\\n'\` instead of waiting for a letter. Fix: add a leading space \`scanf(" %c", &ch);\` to skip leading whitespace.
2. **Buffer overflow with \`%s\`:** Always specify a maximum field width (e.g., \`char name[20]; scanf("%19s", name);\`) or use \`fgets(line, sizeof line, stdin)\` for full-line text with spaces.

---

## 5. Worked Examples

### Worked Example 1: Reading a Character with \`getchar()\` and \`putchar()\`
\`\`\`c
#include <stdio.h>

int main(void)
{
    int ch;

    printf("Enter a character: ");
    ch = getchar();

    if (ch == EOF)
    {
        printf("No character was read.\\n");
        return 1;
    }

    printf("You entered: ");
    putchar(ch);
    putchar('\\n');
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a character: A
You entered: A
\`\`\`

### Worked Example 2: Reading Multiple Data Types
\`\`\`c
#include <stdio.h>

int main(void)
{
    char ch;
    int i;
    float f;
    double d;
    long int l;
    long double ld;

    printf("Enter a character: ");
    if (scanf(" %c", &ch) != 1) return 1;

    printf("Enter an int: ");
    if (scanf("%d", &i) != 1) return 1;

    printf("Enter a float: ");
    if (scanf("%f", &f) != 1) return 1;

    printf("Enter a double: ");
    if (scanf("%lf", &d) != 1) return 1;

    printf("Enter a long int: ");
    if (scanf("%ld", &l) != 1) return 1;

    printf("Enter a long double: ");
    if (scanf("%Lf", &ld) != 1) return 1;

    printf("\\nCharacter   = %c\\n", ch);
    printf("Integer     = %d\\n", i);
    printf("Float       = %.2f\\n", (double)f);
    printf("Double      = %.4f\\n", d);
    printf("Long int    = %ld\\n", l);
    printf("Long double = %.4Lf\\n", ld);
    return 0;
}
\`\`\``,
  },
  {
    id: 'csit-2079-csc115-u3-exercises',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u3',
    unitNumber: 3,
    resourceType: 'textbook_questions',
    title: 'Unit 3 — Solved Exercises & Practice Problems',
    summary:
      'Complete theoretical, programming, and debugging questions with compiler-verified C solutions for Unit 3.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'All Unit 3 exercises and practice questions are solved below.',
    questions: [
      {
        question: 'Differentiate between formatted and unformatted I/O functions.',
        answer: `| Basis | Formatted I/O | Unformatted / Character-Oriented I/O |
|---|---|---|
| **Meaning** | Reads/writes data using a format string and conversion specifiers | Reads/writes characters directly without a general format string |
| **Data handling** | Converts between text and types like \`int\`, \`float\`, \`double\` | Primarily handles characters or character streams |
| **Standard functions** | \`printf()\`, \`scanf()\`, \`fprintf()\`, \`fscanf()\`, \`sprintf()\`, \`sscanf()\` | \`getchar()\`, \`putchar()\`, \`fgetc()\`, \`fputc()\` |
| **Format specifiers** | Uses \`%d\`, \`%f\`, \`%c\`, \`%s\`, etc. | No conversion-specifier format string |
| **Example** | \`scanf("%d", &n);\` | \`ch = getchar();\` |

*(Note: Non-standard functions like \`getch()\` and \`getche()\` are not part of standard C.)*`,
      },
      {
        question: 'What are the commonly used formatted I/O functions (scanf and printf) in C? Write the general form of each.',
        answer: `1. **\`printf()\`:** Sends formatted output to \`stdout\`.
   - General form: \`printf("format string", expression1, expression2, ...);\`
   - Example: \`printf("Age = %d\\n", age);\`
2. **\`scanf()\`:** Reads formatted input from \`stdin\` into the supplied addresses.
   - General form: \`scanf("format string", address1, address2, ...);\`
   - Example: \`scanf("%d", &age);\`

Always pass addresses (\`&\`) for scalar variables in \`scanf()\` and check its return value to verify successful input.`,
      },
      {
        question: 'What is the difference between getch() and getche() functions? Explain with an example.',
        answer: `In compiler environments that provide them via a non-standard \`<conio.h>\` header:
- **\`getch()\`:** Reads a single keystroke without echoing (displaying) it on the console.
- **\`getche()\`:** Reads a single keystroke and echoes (displays) it on the console.

\`\`\`c
/* Non-standard example: requires compiler-specific <conio.h> */
#include <stdio.h>
#include <conio.h>

int main(void)
{
    int ch;

    printf("Press a key (not echoed): ");
    ch = getch();
    printf("\\nYou pressed: %c\\n", ch);

    printf("Press another key (echoed): ");
    ch = getche();
    printf("\\nYou pressed: %c\\n", ch);

    return 0;
}
\`\`\`

> **Portability Note:** \`<conio.h>\`, \`getch()\`, and \`getche()\` are **not** part of standard C. Use \`getchar()\` for portable standard C programs.`,
      },
      {
        question: 'Explain a C program using getchar() and putchar() functions.',
        answer: `\`getchar()\` reads one character from \`stdin\` and returns it as an \`int\` (so \`EOF\` can be represented). \`putchar()\` writes one character to \`stdout\`.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int ch;

    printf("Enter a character: ");
    ch = getchar();

    if (ch == EOF)
    {
        printf("No character was read.\\n");
        return 1;
    }

    printf("You entered: ");
    putchar(ch);
    putchar('\\n');
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a character: A
You entered: A
\`\`\``,
      },
      {
        question: 'Explain why getchar(), putchar(), getch(), getche(), putch(), etc. are called unformatted functions.',
        answer: `They are called **unformatted** (or character-oriented) I/O functions because they do not use a format string with conversion specifiers such as \`%d\`, \`%f\`, or \`%s\`. Instead, they read or write raw characters directly.
- \`getchar()\` and \`putchar()\` are **standard C** functions declared in \`<stdio.h>\`.
- \`getch()\`, \`getche()\`, and \`putch()\` are **non-standard** console functions found only in specific compilers/environments.`,
      },
      {
        question: 'Write a C program to read char, int, float, double, long int, and long double from the keyboard and display them on screen.',
        answer: `*(Note: Reading \`long int\` and \`long double\` covers both the integer and extended floating-point \`long\` variants.)*

\`\`\`c
#include <stdio.h>

int main(void)
{
    char ch;
    int i;
    float f;
    double d;
    long int l;
    long double ld;

    printf("Enter a character: ");
    if (scanf(" %c", &ch) != 1) return 1;

    printf("Enter an int: ");
    if (scanf("%d", &i) != 1) return 1;

    printf("Enter a float: ");
    if (scanf("%f", &f) != 1) return 1;

    printf("Enter a double: ");
    if (scanf("%lf", &d) != 1) return 1;

    printf("Enter a long int: ");
    if (scanf("%ld", &l) != 1) return 1;

    printf("Enter a long double: ");
    if (scanf("%Lf", &ld) != 1) return 1;

    printf("\\n--- Entered values ---\\n");
    printf("Character   = %c\\n", ch);
    printf("Integer     = %d\\n", i);
    printf("Float       = %.2f\\n", (double)f);
    printf("Double      = %.4f\\n", d);
    printf("Long int    = %ld\\n", l);
    printf("Long double = %.4Lf\\n", ld);

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a character: K
Enter an int: 25
Enter a float: 3.5
Enter a double: 12.3456
Enter a long int: 123456789
Enter a long double: 45.67891

--- Entered values ---
Character   = K
Integer     = 25
Float       = 3.50
Double      = 12.3456
Long int    = 123456789
Long double = 45.6789
\`\`\`
*(Note: \`" %c"\` skips leading whitespace, and uppercase \`L\` in \`%Lf\` is required for \`long double\`.)*`,
      },
      {
        question: 'Why does scanf() usually require the address operator &? What is the difference between %f and %lf in scanf()?',
        answer: `- **Why \`&\` is needed:** \`scanf()\` writes converted input directly into the caller's variables in memory, so it needs their memory addresses (\`&n\`). Passing \`n\` instead of \`&n\` passes its value, not a writable address. (Character array names used with \`%s\` already decay to pointers, so \`&\` is omitted for them.)
- **\`%f\` vs \`%lf\` in \`scanf()\`:** \`%f\` expects \`float *\`, whereas \`%lf\` expects \`double *\`. In \`printf()\`, \`float\` is automatically promoted to \`double\`, so \`%f\` prints both.`,
      },
      {
        question: 'Why should the return value of getchar() be stored in an int variable rather than char?',
        answer: `\`getchar()\` must be able to return every possible character value **plus** the special sentinel value \`EOF\` (usually \`-1\`). A plain \`char\` may be unsigned on some platforms or unable to distinguish \`EOF\` from a valid character byte, so \`int\` is required.`,
      },
      {
        question: 'Write a C program to read two integers and display their sum and average.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a, b;
    double average;

    printf("Enter two integers: ");
    if (scanf("%d %d", &a, &b) != 2)
    {
        printf("Invalid input.\\n");
        return 1;
    }

    average = ((double)a + b) / 2.0;
    printf("Sum = %d\\n", a + b);
    printf("Average = %.2f\\n", average);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter two integers: 4 7
Sum = 11
Average = 5.50
\`\`\``,
      },
      {
        question: 'Write a C program to read a line of text safely using fgets() and display it.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    char line[100];

    printf("Enter a line: ");
    if (fgets(line, sizeof line, stdin) == NULL)
    {
        printf("No input was read.\\n");
        return 1;
    }

    printf("You entered: %s", line);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a line: C programming is useful
You entered: C programming is useful
\`\`\``,
      },
      {
        question: 'Write a C program to count how many characters are entered before the # character or EOF.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int ch;
    unsigned long count = 0;

    printf("Enter characters; # ends input: ");
    while ((ch = getchar()) != EOF && ch != '#')
    {
        count++;
    }

    printf("Characters before # or EOF = %lu\\n", count);
    return 0;
}
\`\`\`

**Sample Output (Input: \`hello#\`):**
\`\`\`text
Enter characters; # ends input: hello#
Characters before # or EOF = 5
\`\`\``,
      },
      {
        question: 'Identify and fix the bugs in the following two snippets:\nSnippet A:\n```c\nint n;\nscanf("%d", n);\n```\nSnippet B:\n```c\nint number;\nchar ch;\nscanf("%d", &number);\nscanf("%c", &ch);\n```',
        answer: `- **Snippet A:** \`scanf("%d", n);\` passes \`n\` by value instead of its address. Fix: \`scanf("%d", &n);\`.
- **Snippet B:** After reading \`number\`, the Enter key leaves \`'\\n'\` in \`stdin\`, so \`scanf("%c", &ch);\` reads \`'\\n'\` immediately. Fix: use \`scanf(" %c", &ch);\` (with a leading space to skip whitespace).`,
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u3-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u3',
    unitNumber: 3,
    resourceType: 'mcqs',
    title: 'Unit 3 — Multiple Choice Questions (MCQs)',
    summary: 'Practice MCQs on formatted I/O, conversion specifiers, getchar/putchar, and stdin behavior.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Check your understanding of C input and output operations.',
    questions: [
      {
        question: 'Which format specifier is used in scanf() to read a double value?',
        options: ['%f', '%lf', '%d', '%Lf'],
        correctIndex: 1,
        answer: '%lf expects a pointer to double in scanf(), whereas %f expects float * and %Lf expects long double *.',
      },
      {
        question: 'What is the return type of getchar()?',
        options: ['char', 'void', 'int', 'unsigned char'],
        correctIndex: 2,
        answer: 'getchar() returns int so it can represent every character value as well as EOF.',
      },
      {
        question: 'Which of the following is NOT a standard C library function?',
        options: ['getchar()', 'putchar()', 'scanf()', 'getch()'],
        correctIndex: 3,
        answer: 'getch() is a non-standard console function from <conio.h>, not part of standard C <stdio.h>.',
      },
      {
        question: 'How do you skip leftover whitespace (such as a newline) before reading a single character with scanf()?',
        options: ['scanf("%c", &ch);', 'scanf(" %c", &ch);', 'scanf("&c", ch);', 'scanf("\\n", &ch);'],
        correctIndex: 1,
        answer: 'A space before %c in " %c" tells scanf() to skip any leading whitespace characters before reading the character.',
      },
      {
        question: 'What does scanf() return on success?',
        options: [
          'Always 1',
          'The number of characters read',
          'The number of input items successfully converted and assigned',
          'The address of the first variable',
        ],
        correctIndex: 2,
        answer: 'scanf() returns the count of input fields successfully assigned, or EOF if input ends before the first conversion.',
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u3-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u3',
    unitNumber: 3,
    resourceType: 'resources',
    title: 'Unit 3 — Quick Revision & Exam Checklist',
    summary: 'Quick revision points for Unit 3: Input and Output.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Quick Revision — Unit 3

- **Header:** \`<stdio.h>\` provides \`stdin\`, \`stdout\`, \`stderr\`, \`printf\`, \`scanf\`, \`getchar\`, \`putchar\`, \`fgets\`.
- **\`scanf()\` rules:** Use \`&\` for scalar variables; omit \`&\` for string arrays (\`%19s\`); check return count.
- **Format specifiers:** \`%d\` (\`int\`), \`%f\` (\`float\` in \`scanf\`), \`%lf\` (\`double\` in \`scanf\`), \`%ld\` (\`long int\`), \`%Lf\` (\`long double\`), \`%c\` (\`char\`), \`%s\` (string).
- **\`" %c"\`:** Always put a space before \`%c\` when reading a character after numeric input.
- **Standard vs non-standard:** \`getchar()\` / \`putchar()\` are standard C; \`getch()\` / \`getche()\` / \`putch()\` are non-standard.`,
  },
];
