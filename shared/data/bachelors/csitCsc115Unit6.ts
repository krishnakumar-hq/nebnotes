import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const CSC115_UNIT6_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u6-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u6',
    unitNumber: 6,
    resourceType: 'notes',
    title: 'Unit 6 — Arrays: Complete Notes & Worked Examples',
    summary:
      'Complete lecture notes for CSC115 Unit 6 covering 1D and multidimensional arrays, contiguous and row-major memory representation, initialization, character arrays and strings, <string.h> functions, supplementary searching/sorting/matrix algorithms, and worked examples.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Lesson Overview

**Course:** CSC115 — C Programming (Semester 1)  
**Unit 6:** Arrays (6 Lecture Hours)  
**Prescribed Syllabus Topics:** Introduction to Array, Types of Array (Single Dimensional and Multidimensional), Declaration and Memory Representation of Array, Initialization of array, Character Array and Strings, Reading and Writing Strings, Null Character, String Library Functions (\`strlen\`, \`strcpy\`, \`strcat\`, \`strcmp\`).

### Learning Objectives
After studying this unit, you will be able to:
- Explain why arrays are needed and how zero-based indexing maps to contiguous memory.
- Declare, initialize, traverse, and update single-dimensional and two-dimensional arrays.
- Calculate memory addresses for 1D arrays and 2D arrays in row-major order.
- Represent and process C strings using null-terminated character arrays, \`fgets()\`, and \`printf()\`.
- Use \`strlen()\`, \`strcpy()\`, \`strcat()\`, and \`strcmp()\` safely while avoiding buffer overflows.
- *(Supplementary Practical Skills)* Implement linear search, binary search, bubble sort, and matrix operations using loops.

### Importance of Arrays
Without arrays, storing marks of 50 students would require 50 separate variables (\`m1\`, \`m2\`, ..., \`m50\`), making loops, searching, sorting, and matrix math impractical. An array groups related values of the same type under one name and lets loops process them cleanly.

---

## 1. Introduction to Arrays

An **array** is a derived data type in C that stores a fixed-size collection of elements of the **same data type** in **contiguous memory locations**, accessed using a common name and an integer **index** (or **subscript**).

### Characteristics of Arrays
1. All elements share the **same data type**.
2. Elements are stored in **contiguous** (adjacent) memory locations.
3. Indexing in C is **zero-based**: valid indices for size $N$ are \`0\` through \`N - 1\`.
4. Any element can be accessed directly in $O(1)$ time using \`array_name[index]\`.
5. Array size is fixed once declared (for standard fixed-size arrays).
6. C does **not** perform automatic bounds checking — accessing \`a[N]\` or \`a[-1]\` causes undefined behavior.

### Arrays vs Ordinary Variables
| Basis | Ordinary Variable | Array |
|---|---|---|
| **Values stored** | Stores a single value at a time | Stores multiple values of the same type |
| **Memory** | Single object allocation | Contiguous block for all elements |
| **Access** | Accessed by variable name | Accessed by name + index (\`a[i]\`) |
| **Loop processing** | Not directly indexable in a loop | Easily traversed with \`for\` / \`while\` loops |

---

## 2. Types of Arrays & Memory Representation

Arrays are classified into **single-dimensional (1D)** and **multidimensional (2D, 3D, ...)** arrays.

### A. One-Dimensional (1D) Array
A 1D array stores elements in a linear sequence and uses **one** index.

**Syntax:** \`data_type array_name[size];\`  
**Example:** \`int a[5] = {10, 20, 30, 40, 50};\`

- Creates **5** \`int\` elements: \`a[0]\`, \`a[1]\`, \`a[2]\`, \`a[3]\`, \`a[4]\`.
- Valid indices are \`0\` to \`4\`. \`a[5]\` is out of bounds!
- Why zero-based indexing? In C expressions, \`a[i]\` is equivalent to \`*(a + i)\`; the first element is at offset \`0\` from the base address.

![1D Array: Zero-Based Indexing and Contiguous Memory](/images/csit/csc115/unit6-1d-array-memory.svg)

**1D Address Formula:**
$$\\text{LOC}(A[i]) = \\text{Base}(A) + i \\times w$$
where $\\text{Base}(A)$ is the starting address and $w$ is the size of one element in bytes (obtained via \`sizeof(type)\`; never assume \`int\` is always 4 bytes on every machine).

### B. Two-Dimensional (2D) Array & Row-Major Order
A 2D array represents tabular or matrix data using **rows** and **columns** (\`data_type name[rows][columns];\`).

**Example:**
\`\`\`c
int m[2][3] = {
    {10, 20, 30},
    {40, 50, 60}
};
\`\`\`

C stores multidimensional arrays in **row-major order**: all elements of Row 0 are stored contiguously first, followed by Row 1, and so on.

![2D Array and Row-Major Memory Representation in C](/images/csit/csc115/unit6-2d-row-major.svg)

**2D Row-Major Address Formula (0-based indices):**
$$\\text{LOC}(A[i][j]) = \\text{Base}(A) + ((i \\times C) + j) \\times w$$
where $C$ is the number of columns.

### 1D vs Multidimensional Arrays
| 1D Array | Multidimensional Array |
|---|---|
| Uses **one** index (\`a[i]\`) | Uses **two or more** indices (\`a[i][j]\`) |
| Represents a linear list | Represents matrices, tables, grids, or 3D volumes |
| Traversed with a single loop | Traversed with nested loops |
| Example: \`int a[5];\` | Example: \`int m[3][4];\` |

---

## 3. Array Initialization & Traversal

1. **Full initialization:** \`int a[5] = {10, 20, 30, 40, 50};\`
2. **Partial initialization:** Remaining elements are automatically set to \`0\`:
   \`int a[5] = {10, 20};\` → \`{10, 20, 0, 0, 0}\`
3. **Omitting size:** \`int a[] = {10, 20, 30};\` → compiler sets size to \`3\`.
4. **Uninitialized local array:** Contains indeterminate (garbage) values — never read before assigning.
5. **2D initialization:** \`int a[2][2] = {{1, 2}, {3, 4}};\` or \`int a[2][2] = {1, 2, 3, 4};\`.

**Common Initialization Mistakes:**
- Supplying more initializers than the declared size: \`int a[2] = {1, 2, 3};\` (compile error/warning).
- Trying to assign one whole array to another with \`b = a;\` (invalid in C; copy element-by-element in a loop).

---

## 4. Character Arrays and Strings

In C, there is no separate built-in \`string\` data type. A **C string** is a one-dimensional \`char\` array terminated by the **null character \`'\\0'\`** (ASCII value \`0\`).

![Character Array vs C String (Null Terminator)](/images/csit/csc115/unit6-string-memory.svg)

### Character vs String
- \`'A'\` is a single character constant (type \`int\` in C).
- \`"A"\` is a string literal containing \`{'A', '\\0'}\` (size \`2\` bytes).

### Declaration & Initialization
\`\`\`c
char name[10] = "Krishna";          /* 'K','r','i','s','h','n','a','\\0',0,0 */
char word[] = {'C', 'S', 'I', 'T', '\\0'};
\`\`\`

### Reading and Writing Strings Safely
| Method | Behavior & Safety |
|---|---|
| \`scanf("%49s", str);\` | Reads one word (stops at whitespace); width limit \`49\` prevents overflow in \`char str[50]\` |
| \`fgets(str, sizeof str, stdin);\` | **Recommended** for full lines with spaces; bounded by buffer size; may keep trailing \`'\\n'\` (strip with \`str[strcspn(str, "\\n")] = '\\0';\`) |
| \`gets(str);\` | **Unsafe and removed from C11** — performs no bounds checking; never use it |
| \`printf("%s", str);\` / \`puts(str);\` | Prints string up to \`'\\0'\` (\`puts\` automatically appends a newline) |

---

## 5. String Library Functions (\`<string.h>\`)

All standard string functions require \`#include <string.h>\`.

![String Copying (strcpy) and String Concatenation (strcat)](/images/csit/csc115/unit6-strcpy-strcat.svg)

| Function | Syntax | Purpose | Key Precaution |
|---|---|---|---|
| \`strlen()\` | \`strlen(s)\` | Returns number of characters **before** \`'\\0'\` (\`size_t\`) | Excludes \`'\\0'\`; do not confuse with \`sizeof(s)\` |
| \`strcpy()\` | \`strcpy(dest, src)\` | Copies \`src\` (including \`'\\0'\`) into \`dest\` | \`dest\` must have space for \`strlen(src) + 1\` bytes |
| \`strcat()\` | \`strcat(dest, src)\` | Appends \`src\` to the end of \`dest\` | \`dest\` must hold \`strlen(dest) + strlen(src) + 1\` bytes |
| \`strcmp()\` | \`strcmp(s1, s2)\` | Lexicographically compares \`s1\` and \`s2\` | Returns \`< 0\`, \`0\`, or \`> 0\` (not necessarily \`-1\` or \`1\`) |

> **Portability Note:** \`strrev()\` is a non-standard compiler extension, not part of ISO C. Write a two-index \`while (i < j)\` swap loop for portable string reversal.

---

## 6. Supplementary Practical Topics: Searching, Sorting & Matrix Operations

*(Note: The topics below are supplementary practical applications built on 1D and 2D arrays rather than separate syllabus headings.)*

### A. Linear Search vs Binary Search
![Flowchart: Linear Search in an Array](/images/csit/csc115/unit6-linear-search-flowchart.svg)

| Linear Search | Binary Search |
|---|---|
| Checks elements sequentially from index \`0\` | Repeatedly halves a **sorted** search interval |
| Works on sorted and unsorted arrays | Requires the array to be **sorted** first |
| Worst-case time: $O(n)$ | Worst-case time: $O(\\log n)$ |

### B. Bubble Sort
![Flowchart: Bubble Sort (Ascending Order)](/images/csit/csc115/unit6-bubble-sort-flowchart.svg)

Bubble sort repeatedly compares adjacent elements \`a[j]\` and \`a[j + 1]\` and swaps them if \`a[j] > a[j + 1]\` (ascending) or \`a[j] < a[j + 1]\` (descending). Average/worst-case complexity is $O(n^2)$.

### C. Matrix Operations
- **Addition / Subtraction:** Requires same order $r \\times c$; $C[i][j] = A[i][j] \\pm B[i][j]$.
- **Multiplication:** Requires $\\text{cols}(A) = \\text{rows}(B)$; $C[i][j] = \\sum_k A[i][k] B[k][j]$.
- **Transpose:** $A^T[j][i] = A[i][j]$ (interchanges rows and columns).
- **Principal Diagonal Sum:** $\\sum_{i=0}^{\\min(r,c)-1} A[i][i]$.

---

## 7. Worked Examples

### Worked Example 1: Reading and Displaying 5 Marks
\`\`\`c
#include <stdio.h>

int main(void)
{
    int marks[5];
    int i;

    printf("Enter marks of five students:\\n");
    for (i = 0; i < 5; i++)
    {
        scanf("%d", &marks[i]);
    }

    printf("The marks are:\\n");
    for (i = 0; i < 5; i++)
    {
        printf("%d ", marks[i]);
    }
    printf("\\n");

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter marks of five students:
75
80
65
90
85
The marks are:
75 80 65 90 85
\`\`\`

### Worked Example 2: Comparing \`sizeof()\` and \`strlen()\`
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char str[20] = "Hello";
    printf("Size = %zu\\n", sizeof(str));
    printf("Length = %zu\\n", strlen(str));
    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Size = 20
Length = 5
\`\`\`
**Explanation:** \`sizeof(str)\` returns total allocated bytes (\`20\`), while \`strlen(str)\` counts characters before \`'\\0'\` (\`5\`).`,
  },
  {
    id: 'csit-2079-csc115-u6-exercises',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u6',
    unitNumber: 6,
    resourceType: 'textbook_questions',
    title: 'Unit 6 — Solved Exercises & Practice Problems',
    summary:
      'Complete theoretical, memory-representation, 1D/2D array, matrix, string-handling, output-tracing, and debugging questions with compiler-verified C programs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'All Unit 6 theory, programming, output-tracing, and debugging questions are solved below with complete explanations and verified C programs.',
    questions: [
      {
        question: 'What is an array? Explain declaration of an array with an example.',
        answer: `An **array** is a collection of elements of the same data type stored in contiguous memory locations and accessed using a common variable name and an index (starting from \`0\` in C).

### Syntax
\`\`\`c
data_type array_name[size];
\`\`\`
- \`data_type\`: type of each element (e.g., \`int\`, \`float\`, \`char\`).
- \`array_name\`: valid C identifier.
- \`size\`: positive integer constant specifying capacity.

### Example
\`\`\`c
#include <stdio.h>

int main(void)
{
    int marks[5];
    int i;

    printf("Enter marks of five students:\\n");
    for (i = 0; i < 5; i++)
    {
        scanf("%d", &marks[i]);
    }

    printf("The marks are:\\n");
    for (i = 0; i < 5; i++)
    {
        printf("%d ", marks[i]);
    }
    printf("\\n");

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter marks of five students:
75 80 65 90 85
The marks are:
75 80 65 90 85
\`\`\`

**Key characteristics:** Same data type, contiguous memory, zero-based indexing (\`0\` to \`size - 1\`), fixed size, and no automatic bounds checking.`,
      },
      {
        question: 'Compare one-dimensional and multidimensional arrays with examples.',
        answer: `| One-Dimensional Array | Multidimensional Array |
|---|---|
| Contains only one dimension. | Contains two or more dimensions. |
| Uses one index (\`a[i]\`). | Uses two or more indices (\`m[i][j]\`). |
| Stores elements in a linear sequence. | Stores elements in rows, columns, or higher-dimensional grids. |
| Declaration requires one size. | Declaration requires multiple dimensions. |
| Used for lists and sequences. | Used for matrices and tables. |
| Example: \`int a[5];\` | Example: \`int a[3][4];\` |

### Examples
\`\`\`c
int numbers[5] = {10, 20, 30, 40, 50};
printf("%d", numbers[2]);  /* Output: 30 */

int matrix[2][3] = {
    {10, 20, 30},
    {40, 50, 60}
};
printf("%d", matrix[1][2]); /* Output: 60 */
\`\`\``,
      },
      {
        question: 'What is initialization of an array? Explain the initialization of one- and two-dimensional arrays with examples.',
        answer: `**Array initialization** assigns initial values to array elements at the time of declaration.

### 1. One-Dimensional Initialization
- **Full:** \`int numbers[5] = {10, 20, 30, 40, 50};\`
- **Partial:** \`int a[5] = {10, 20};\` → remaining elements become \`0\` (\`{10, 20, 0, 0, 0}\`).
- **Size omitted:** \`int a[] = {10, 20, 30, 40};\` → compiler sets size to \`4\`.

### 2. Two-Dimensional Initialization
\`\`\`c
int a[2][3] = {
    {10, 20, 30},
    {40, 50, 60}
};
\`\`\`
Or flat row-major list: \`int a[2][3] = {10, 20, 30, 40, 50, 60};\`

**Important:** An ordinary uninitialized local array holds indeterminate values, whereas a partially initialized array sets all unspecified elements to \`0\`.`,
      },
      {
        question: 'Write a C program that reads the elements of an array and displays them in reverse order.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, i;

    printf("Enter the number of elements: ");
    scanf("%d", &n);

    if (n < 1 || n > 100)
    {
        printf("Invalid array size.\\n");
        return 1;
    }

    printf("Enter %d elements:\\n", n);
    for (i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
    }

    printf("Array elements in reverse order:\\n");
    for (i = n - 1; i >= 0; i--)
    {
        printf("%d ", a[i]);
    }
    printf("\\n");

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter the number of elements: 5
Enter 5 elements:
10 20 30 40 50
Array elements in reverse order:
50 40 30 20 10
\`\`\`

**Explanation:** The second loop starts at the last valid index \`n - 1\` and decrements \`i\` down to \`0\`.`,
      },
      {
        question: 'What is searching? Write a C program to search an item in an array using Linear Search.',
        answer: `**Searching** is the process of finding a target element (search key) in a collection of data.
- **Linear Search:** Checks each element sequentially from index \`0\`; works on sorted or unsorted arrays ($O(n)$ worst case).
- **Binary Search:** Repeatedly halves a **sorted** array ($O(\\log n)$ worst case).

### Flowchart
![Flowchart: Linear Search in an Array](/images/csit/csc115/unit6-linear-search-flowchart.svg)

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, key, i;
    int found = 0;

    printf("Enter the number of elements: ");
    scanf("%d", &n);

    if (n < 1 || n > 100)
    {
        printf("Invalid array size.\\n");
        return 1;
    }

    printf("Enter array elements:\\n");
    for (i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
    }

    printf("Enter the element to search: ");
    scanf("%d", &key);

    for (i = 0; i < n; i++)
    {
        if (a[i] == key)
        {
            found = 1;
            break;
        }
    }

    if (found == 1)
        printf("Element found at position %d.\\n", i + 1);
    else
        printf("Element not found.\\n");

    return 0;
}
\`\`\`

### Sample Output
\`\`\`text
Enter the number of elements: 5
Enter array elements:
10 20 30 40 50
Enter the element to search: 30
Element found at position 3.
\`\`\``,
      },
      {
        question:
          'Write a menu-driven C program to:\na. Read two arrays a[M] and b[N] of size M and N.\nb. Sort both arrays in ascending order.\nc. Find the minimum element of a.\nd. Find the maximum element of b.\ne. Exit.',
        answer: `### C Program
\`\`\`c
#include <stdio.h>

#define MAX 100

int main(void)
{
    int a[MAX], b[MAX];
    int m = 0, n = 0;
    int i, j, temp, choice;
    int loaded = 0;

    while (1)
    {
        printf("\\n----- ARRAY MENU -----\\n");
        printf("1. Read two arrays\\n");
        printf("2. Sort both arrays\\n");
        printf("3. Find minimum element of A\\n");
        printf("4. Find maximum element of B\\n");
        printf("5. Exit\\n");

        printf("Enter your choice: ");
        if (scanf("%d", &choice) != 1)
        {
            printf("Invalid input.\\n");
            return 1;
        }

        switch (choice)
        {
            case 1:
                printf("Enter size of array A: ");
                scanf("%d", &m);
                printf("Enter size of array B: ");
                scanf("%d", &n);

                if (m < 1 || m > MAX || n < 1 || n > MAX)
                {
                    printf("Invalid array size.\\n");
                    loaded = 0;
                    break;
                }

                printf("Enter elements of array A:\\n");
                for (i = 0; i < m; i++)
                    scanf("%d", &a[i]);

                printf("Enter elements of array B:\\n");
                for (i = 0; i < n; i++)
                    scanf("%d", &b[i]);

                loaded = 1;
                printf("Arrays successfully read.\\n");
                break;

            case 2:
                if (!loaded)
                {
                    printf("Read the arrays first.\\n");
                    break;
                }

                for (i = 0; i < m - 1; i++)
                    for (j = 0; j < m - 1 - i; j++)
                        if (a[j] > a[j + 1])
                        {
                            temp = a[j];
                            a[j] = a[j + 1];
                            a[j + 1] = temp;
                        }

                for (i = 0; i < n - 1; i++)
                    for (j = 0; j < n - 1 - i; j++)
                        if (b[j] > b[j + 1])
                        {
                            temp = b[j];
                            b[j] = b[j + 1];
                            b[j + 1] = temp;
                        }

                printf("Array A in ascending order:\\n");
                for (i = 0; i < m; i++)
                    printf("%d ", a[i]);

                printf("\\nArray B in ascending order:\\n");
                for (i = 0; i < n; i++)
                    printf("%d ", b[i]);
                printf("\\n");
                break;

            case 3:
                if (!loaded)
                {
                    printf("Read the arrays first.\\n");
                    break;
                }
                temp = a[0];
                for (i = 1; i < m; i++)
                    if (a[i] < temp)
                        temp = a[i];
                printf("Minimum element of A = %d\\n", temp);
                break;

            case 4:
                if (!loaded)
                {
                    printf("Read the arrays first.\\n");
                    break;
                }
                temp = b[0];
                for (i = 1; i < n; i++)
                    if (b[i] > temp)
                        temp = b[i];
                printf("Maximum element of B = %d\\n", temp);
                break;

            case 5:
                printf("Program terminated.\\n");
                return 0;

            default:
                printf("Invalid choice.\\n");
        }
    }
}
\`\`\`

### Sample Output
\`\`\`text
Enter your choice: 1
Enter size of array A: 5
Enter size of array B: 4
Enter elements of array A: 50 20 40 10 30
Enter elements of array B: 15 60 25 45
Arrays successfully read.
Enter your choice: 2
Array A in ascending order: 10 20 30 40 50
Array B in ascending order: 15 25 45 60
Enter your choice: 3
Minimum element of A = 10
Enter your choice: 4
Maximum element of B = 60
\`\`\``,
      },
      {
        question:
          'What are the applications of two-dimensional arrays? Write a C program to read two matrices A and B, and print:\na. $5A$\nb. $A - 2B$\nc. $5A + 2B$',
        answer: `**Applications of 2D arrays:** Representing mathematical matrices, matrix addition/subtraction/multiplication, storing student marks across subjects, tables/spreadsheets, pixel images, and game grids.

### C Program
\`\`\`c
#include <stdio.h>

int main(void)
{
    int A[10][10], B[10][10];
    int r, c, i, j;

    printf("Enter number of rows: ");
    scanf("%d", &r);
    printf("Enter number of columns: ");
    scanf("%d", &c);

    if (r < 1 || r > 10 || c < 1 || c > 10)
    {
        printf("Invalid matrix size.\\n");
        return 1;
    }

    printf("Enter elements of matrix A:\\n");
    for (i = 0; i < r; i++)
        for (j = 0; j < c; j++)
            scanf("%d", &A[i][j]);

    printf("Enter elements of matrix B:\\n");
    for (i = 0; i < r; i++)
        for (j = 0; j < c; j++)
            scanf("%d", &B[i][j]);

    printf("\\n5 * A:\\n");
    for (i = 0; i < r; i++)
    {
        for (j = 0; j < c; j++)
            printf("%d ", 5 * A[i][j]);
        printf("\\n");
    }

    printf("\\nA - 2 * B:\\n");
    for (i = 0; i < r; i++)
    {
        for (j = 0; j < c; j++)
            printf("%d ", A[i][j] - 2 * B[i][j]);
        printf("\\n");
    }

    printf("\\n5 * A + 2 * B:\\n");
    for (i = 0; i < r; i++)
    {
        for (j = 0; j < c; j++)
            printf("%d ", 5 * A[i][j] + 2 * B[i][j]);
        printf("\\n");
    }

    return 0;
}
\`\`\`

### Sample Output (2×2)
\`\`\`text
5 * A:
5 10
15 20

A - 2 * B:
-9 -10
-11 -12

5 * A + 2 * B:
15 22
29 36
\`\`\``,
      },
      {
        question: 'Write a C program that reads the elements of a 3 × 4 matrix and prints its transpose.',
        answer: `The **transpose** $A^T$ of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix obtained by interchanging rows and columns ($A^T[j][i] = A[i][j]$).

\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[3][4], i, j;

    printf("Enter elements of 3 x 4 matrix:\\n");
    for (i = 0; i < 3; i++)
        for (j = 0; j < 4; j++)
            scanf("%d", &a[i][j]);

    printf("Original matrix:\\n");
    for (i = 0; i < 3; i++)
    {
        for (j = 0; j < 4; j++)
            printf("%d ", a[i][j]);
        printf("\\n");
    }

    printf("Transpose matrix:\\n");
    for (j = 0; j < 4; j++)
    {
        for (i = 0; i < 3; i++)
            printf("%d ", a[i][j]);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Transpose matrix:
1 5 9
2 6 10
3 7 11
4 8 12
\`\`\``,
      },
      {
        question: 'Write a C program to find the second smallest and second largest elements of an array of 10 integers.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[10], i, j, temp;
    int secondSmall = 0, secondLarge = 0;
    int smallFound = 0, largeFound = 0;

    printf("Enter 10 integers:\\n");
    for (i = 0; i < 10; i++)
        scanf("%d", &a[i]);

    for (i = 0; i < 9; i++)
        for (j = 0; j < 9 - i; j++)
            if (a[j] > a[j + 1])
            {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }

    for (i = 1; i < 10; i++)
        if (a[i] != a[0])
        {
            secondSmall = a[i];
            smallFound = 1;
            break;
        }

    for (i = 8; i >= 0; i--)
        if (a[i] != a[9])
        {
            secondLarge = a[i];
            largeFound = 1;
            break;
        }

    if (smallFound && largeFound)
    {
        printf("Second smallest element = %d\\n", secondSmall);
        printf("Second largest element = %d\\n", secondLarge);
    }
    else
    {
        printf("At least two distinct values are required.\\n");
    }

    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter 10 integers:
45 10 20 80 30 60 90 5 70 50
Second smallest element = 10
Second largest element = 80
\`\`\`
**Observation:** Scanning past duplicates of \`a[0]\` and \`a[9]\` ensures distinct second-smallest and second-largest values.`,
      },
      {
        question: 'Write a C program to find the sum of each row of a 3 × 3 matrix.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[3][3], i, j, sum;

    printf("Enter elements of 3 x 3 matrix:\\n");
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            scanf("%d", &a[i][j]);

    for (i = 0; i < 3; i++)
    {
        sum = 0;
        for (j = 0; j < 3; j++)
            sum = sum + a[i][j];
        printf("Sum of row %d = %d\\n", i + 1, sum);
    }

    return 0;
}
\`\`\`

**Sample Output (1..9):**
\`\`\`text
Sum of row 1 = 6
Sum of row 2 = 15
Sum of row 3 = 24
\`\`\``,
      },
      {
        question: 'Write a C program to find the sum of each column of a 3 × 3 matrix.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[3][3], i, j, sum;

    printf("Enter elements of 3 x 3 matrix:\\n");
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            scanf("%d", &a[i][j]);

    for (j = 0; j < 3; j++)
    {
        sum = 0;
        for (i = 0; i < 3; i++)
            sum = sum + a[i][j];
        printf("Sum of column %d = %d\\n", j + 1, sum);
    }

    return 0;
}
\`\`\`

**Sample Output (1..9):**
\`\`\`text
Sum of column 1 = 12
Sum of column 2 = 15
Sum of column 3 = 18
\`\`\``,
      },
      {
        question: 'Write a C program that reads a 3 × 4 matrix and finds the sum of all elements greater than 10.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[3][4], i, j;
    int sum = 0;

    printf("Enter elements of 3 x 4 matrix:\\n");
    for (i = 0; i < 3; i++)
        for (j = 0; j < 4; j++)
            scanf("%d", &a[i][j]);

    for (i = 0; i < 3; i++)
        for (j = 0; j < 4; j++)
            if (a[i][j] > 10)
                sum = sum + a[i][j];

    printf("Sum of elements greater than 10 = %d\\n", sum);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter elements of 3 x 4 matrix:
5 12 8 15
20 6 11 4
7 18 9 25
Sum of elements greater than 10 = 101
\`\`\``,
      },
      {
        question: 'Write a C program to find the addition and subtraction of two matrices by asking dimensions from the user.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int A[10][10], B[10][10];
    int r, c, i, j;

    printf("Enter number of rows: ");
    scanf("%d", &r);
    printf("Enter number of columns: ");
    scanf("%d", &c);

    if (r < 1 || r > 10 || c < 1 || c > 10)
    {
        printf("Invalid matrix size.\\n");
        return 1;
    }

    printf("Enter elements of matrix A:\\n");
    for (i = 0; i < r; i++)
        for (j = 0; j < c; j++)
            scanf("%d", &A[i][j]);

    printf("Enter elements of matrix B:\\n");
    for (i = 0; i < r; i++)
        for (j = 0; j < c; j++)
            scanf("%d", &B[i][j]);

    printf("\\nAddition of matrices:\\n");
    for (i = 0; i < r; i++)
    {
        for (j = 0; j < c; j++)
            printf("%d ", A[i][j] + B[i][j]);
        printf("\\n");
    }

    printf("\\nSubtraction of matrices:\\n");
    for (i = 0; i < r; i++)
    {
        for (j = 0; j < c; j++)
            printf("%d ", A[i][j] - B[i][j]);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Sample Output (2×2):**
\`\`\`text
Addition of matrices:
7 11
13 5

Subtraction of matrices:
3 5
5 3
\`\`\``,
      },
      {
        question: 'Write a C program to find the sum of principal diagonal elements of a rectangular matrix.',
        answer: `For a rectangular $r \\times c$ matrix, principal diagonal elements satisfy $i = j$ for $0 \\le i < \\min(r, c)$.

\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[10][10];
    int r, c, i, j;
    int sum = 0;

    printf("Enter number of rows: ");
    scanf("%d", &r);
    printf("Enter number of columns: ");
    scanf("%d", &c);

    if (r < 1 || r > 10 || c < 1 || c > 10)
    {
        printf("Invalid matrix size.\\n");
        return 1;
    }

    printf("Enter matrix elements:\\n");
    for (i = 0; i < r; i++)
        for (j = 0; j < c; j++)
            scanf("%d", &a[i][j]);

    for (i = 0; i < r && i < c; i++)
        sum = sum + a[i][i];

    printf("Sum of principal diagonal elements = %d\\n", sum);
    return 0;
}
\`\`\`

**Sample Output (3×4):**
\`\`\`text
Enter matrix elements:
1 2 3 4
5 6 7 8
9 10 11 12
Sum of principal diagonal elements = 18
\`\`\``,
      },
      {
        question:
          'Write a C program to find the product of the following matrices and explain it:\n$A[3][3] = \\begin{bmatrix} 3 & 5 & 7 \\\\ 2 & -3 & 4 \\\\ 4 & 5 & 2 \\end{bmatrix}$, $B[3][2] = \\begin{bmatrix} 7 & 6 \\\\ 6 & -5 \\\\ 4 & 3 \\end{bmatrix}$',
        answer: `Matrix $A$ is $3 \\times 3$ and $B$ is $3 \\times 2$. Since $\\text{cols}(A) = \\text{rows}(B) = 3$, the product $C = AB$ has order $3 \\times 2$:
- $C_{11} = 3(7) + 5(6) + 7(4) = 21 + 30 + 28 = 79$
- $C_{12} = 3(6) + 5(-5) + 7(3) = 18 - 25 + 21 = 14$
- $C_{21} = 2(7) + (-3)(6) + 4(4) = 14 - 18 + 16 = 12$
- $C_{22} = 2(6) + (-3)(-5) + 4(3) = 12 + 15 + 12 = 39$
- $C_{31} = 4(7) + 5(6) + 2(4) = 28 + 30 + 8 = 66$
- $C_{32} = 4(6) + 5(-5) + 2(3) = 24 - 25 + 6 = 5$

\`\`\`c
#include <stdio.h>

int main(void)
{
    int A[3][3] = {
        {3, 5, 7},
        {2, -3, 4},
        {4, 5, 2}
    };
    int B[3][2] = {
        {7, 6},
        {6, -5},
        {4, 3}
    };
    int C[3][2] = {0};
    int i, j, k;

    for (i = 0; i < 3; i++)
        for (j = 0; j < 2; j++)
            for (k = 0; k < 3; k++)
                C[i][j] += A[i][k] * B[k][j];

    printf("Product of matrices A and B:\\n");
    for (i = 0; i < 3; i++)
    {
        for (j = 0; j < 2; j++)
            printf("%d ", C[i][j]);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Product of matrices A and B:
79 14
12 39
66 5
\`\`\``,
      },
      {
        question:
          'Write a C program to find the transpose of the 3 × 5 matrix:\n$A = \\begin{bmatrix} -3 & 7 & 5 & -2 & 8 \\\\ 2 & 5 & 8 & 3 & -4 \\\\ -6 & 9 & 3 & 6 & 5 \\end{bmatrix}$',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int A[3][5] = {
        {-3, 7, 5, -2, 8},
        {2, 5, 8, 3, -4},
        {-6, 9, 3, 6, 5}
    };
    int i, j;

    printf("Original matrix:\\n");
    for (i = 0; i < 3; i++)
    {
        for (j = 0; j < 5; j++)
            printf("%d ", A[i][j]);
        printf("\\n");
    }

    printf("\\nTranspose matrix:\\n");
    for (j = 0; j < 5; j++)
    {
        for (i = 0; i < 3; i++)
            printf("%d ", A[i][j]);
        printf("\\n");
    }

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
Transpose matrix:
-3 2 -6
7 5 9
5 8 3
-2 3 6
8 -4 5
\`\`\``,
      },
      {
        question:
          'Write C programs to demonstrate string manipulation using strlen(), string reversal (strrev concept), strcmp(), strcat(), and strcpy() from <string.h>.',
        answer: `*(Note: \`strlen()\`, \`strcmp()\`, \`strcat()\`, and \`strcpy()\` are standard ISO C functions in \`<string.h>\`. \`strrev()\` is a non-standard extension, so a portable two-pointer swap loop is shown for reversal.)*

### A. \`strlen()\`
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char str[100];
    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);
    str[strcspn(str, "\\n")] = '\\0';
    printf("Length of string = %zu\\n", strlen(str));
    return 0;
}
\`\`\`
**Output (Input: \`Computer Science\`):** \`Length of string = 16\`

### B. Portable String Reversal
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char str[100];
    int i, j;
    char temp;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);
    str[strcspn(str, "\\n")] = '\\0';

    i = 0;
    j = (int)strlen(str) - 1;
    while (i < j)
    {
        temp = str[i];
        str[i] = str[j];
        str[j] = temp;
        i++;
        j--;
    }

    printf("Reversed string = %s\\n", str);
    return 0;
}
\`\`\`
**Output (Input: \`Computer\`):** \`Reversed string = retupmoC\`

### C. \`strcmp()\`
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char str1[100], str2[100];
    int result;

    printf("Enter first string: ");
    fgets(str1, sizeof(str1), stdin);
    printf("Enter second string: ");
    fgets(str2, sizeof(str2), stdin);

    str1[strcspn(str1, "\\n")] = '\\0';
    str2[strcspn(str2, "\\n")] = '\\0';

    result = strcmp(str1, str2);
    if (result == 0)
        printf("Both strings are equal.\\n");
    else if (result < 0)
        printf("First string is smaller.\\n");
    else
        printf("First string is greater.\\n");

    return 0;
}
\`\`\`
**Output (Inputs: \`Apple\`, \`Banana\`):** \`First string is smaller.\`

### D. \`strcat()\`
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char str1[100], str2[100];

    printf("Enter first string: ");
    fgets(str1, sizeof(str1), stdin);
    printf("Enter second string: ");
    fgets(str2, sizeof(str2), stdin);

    str1[strcspn(str1, "\\n")] = '\\0';
    str2[strcspn(str2, "\\n")] = '\\0';

    if (strlen(str1) + strlen(str2) >= sizeof(str1))
    {
        printf("Combined string is too long.\\n");
        return 1;
    }

    strcat(str1, str2);
    printf("Concatenated string = %s\\n", str1);
    return 0;
}
\`\`\`
**Output (Inputs: \`Hello\`, \`World\`):** \`Concatenated string = HelloWorld\`

### E. \`strcpy()\`
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char source[100], destination[100];

    printf("Enter a string: ");
    fgets(source, sizeof(source), stdin);
    source[strcspn(source, "\\n")] = '\\0';

    strcpy(destination, source);
    printf("Original string = %s\\n", source);
    printf("Copied string = %s\\n", destination);
    return 0;
}
\`\`\`
**Output (Input: \`Computer Science\`):**
\`\`\`text
Original string = Computer Science
Copied string = Computer Science
\`\`\``,
      },
      {
        question: 'Write a C program to detect and count all vowels from a sentence (maximum 80 characters).',
        answer: `\`\`\`c
#include <stdio.h>
#include <ctype.h>
#include <string.h>

int main(void)
{
    char sentence[81];
    int i, count = 0;

    printf("Enter a sentence: ");
    fgets(sentence, sizeof(sentence), stdin);
    sentence[strcspn(sentence, "\\n")] = '\\0';

    printf("Vowels in the sentence: ");
    for (i = 0; sentence[i] != '\\0'; i++)
    {
        char ch = (char)tolower((unsigned char)sentence[i]);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')
        {
            printf("%c ", sentence[i]);
            count++;
        }
    }
    printf("\\nTotal number of vowels = %d\\n", count);
    return 0;
}
\`\`\`

**Sample Output:**
\`\`\`text
Enter a sentence: Computer Science is interesting.
Vowels in the sentence: o u e i e e i i e e i
Total number of vowels = 11
\`\`\``,
      },
      {
        question:
          'Write a C program that reads a character and performs:\na. Displays "It is vowel." or "It is consonant." (or non-alphabet notice).\nb. Displays "It is digit." if it is a digit; otherwise displays its ASCII value.',
        answer: `\`\`\`c
#include <stdio.h>
#include <ctype.h>

int main(void)
{
    char ch;
    int choice;

    printf("Enter a character: ");
    scanf(" %c", &ch);

    printf("\\n----- MENU -----\\n");
    printf("1. Check vowel or consonant\\n");
    printf("2. Check digit or display ASCII value\\n");
    printf("Enter your choice: ");
    scanf("%d", &choice);

    switch (choice)
    {
        case 1:
            if (isalpha((unsigned char)ch))
            {
                char lower = (char)tolower((unsigned char)ch);
                if (lower == 'a' || lower == 'e' || lower == 'i' ||
                    lower == 'o' || lower == 'u')
                    printf("It is vowel.\\n");
                else
                    printf("It is consonant.\\n");
            }
            else
            {
                printf("It is not an alphabet.\\n");
            }
            break;

        case 2:
            if (isdigit((unsigned char)ch))
                printf("It is digit.\\n");
            else
                printf("ASCII value = %d\\n", (unsigned char)ch);
            break;

        default:
            printf("Invalid choice.\\n");
    }

    return 0;
}
\`\`\`

**Sample Output (Input: \`A\`, choice \`1\`):** \`It is vowel.\``,
      },
      {
        question: 'Write a C program to sort the list of strings: ["jump", "walk", "red", "green", "talk", "move", "look", "feel"].',
        answer: `\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char words[8][20] = {
        "jump", "walk", "red", "green",
        "talk", "move", "look", "feel"
    };
    char temp[20];
    int i, j;

    for (i = 0; i < 7; i++)
        for (j = 0; j < 7 - i; j++)
            if (strcmp(words[j], words[j + 1]) > 0)
            {
                strcpy(temp, words[j]);
                strcpy(words[j], words[j + 1]);
                strcpy(words[j + 1], temp);
            }

    printf("Strings in ascending order:\\n");
    for (i = 0; i < 8; i++)
        printf("%s\\n", words[i]);

    return 0;
}
\`\`\`

**Output:**
\`\`\`text
feel
green
jump
look
move
red
talk
walk
\`\`\``,
      },
      {
        question: 'What are the advantages and disadvantages of arrays in C?',
        answer: `**Advantages:**
1. Store multiple values of the same type under one name.
2. Direct $O(1)$ random access via index.
3. Easy traversal, sorting, searching, and matrix processing using loops.

**Disadvantages:**
1. Fixed size after declaration.
2. Homogeneous elements only (same type).
3. No automatic bounds checking in C.
4. Insertion/deletion in the middle requires shifting elements.`,
      },
      {
        question: 'Why does array indexing start from zero in C? What is row-major order?',
        answer: `- **Zero-based indexing:** In C expressions, an array name decays to the address of its first element, and \`a[i]\` is defined as \`*(a + i)\`. The first element is at offset \`0\` from the base address.
- **Row-major order:** C stores 2D arrays row by row — all elements of Row 0 are stored first, followed by Row 1, and so on.`,
      },
      {
        question: 'Differentiate between a character array and a C string, and between sizeof() and strlen().',
        answer: `- **Character array vs C string:** A character array simply stores \`char\` elements (\`char a[3] = {'C','A','T'};\`). A valid C string is a character array terminated by \`'\\0'\` (\`char b[4] = {'C','A','T','\\0'};\`).
- **\`sizeof()\` vs \`strlen()\`:** \`sizeof(str)\` returns the total allocated size in bytes, whereas \`strlen(str)\` returns the number of characters before \`'\\0'\`.`,
      },
      {
        question: 'Write a C program to find the sum and average of all elements of an array.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, i, sum = 0;
    float average;

    printf("Enter number of elements: ");
    scanf("%d", &n);
    if (n < 1 || n > 100) return 1;

    printf("Enter array elements:\\n");
    for (i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
        sum += a[i];
    }

    average = (float)sum / n;
    printf("Sum = %d\\nAverage = %.2f\\n", sum, average);
    return 0;
}
\`\`\`
**Sample Output (10 20 30 40 50):** \`Sum = 150\`, \`Average = 30.00\``,
      },
      {
        question: 'Write a C program to find the largest and smallest elements of an array.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, i, largest, smallest;

    printf("Enter number of elements: ");
    scanf("%d", &n);
    if (n < 1 || n > 100) return 1;

    printf("Enter elements:\\n");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);

    largest = smallest = a[0];
    for (i = 1; i < n; i++)
    {
        if (a[i] > largest) largest = a[i];
        if (a[i] < smallest) smallest = a[i];
    }

    printf("Largest = %d\\nSmallest = %d\\n", largest, smallest);
    return 0;
}
\`\`\`
**Sample Output (45 12 89 23 6):** \`Largest = 89\`, \`Smallest = 6\``,
      },
      {
        question: 'Write a C program to sort an array in descending order using Bubble Sort.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, i, j, temp;

    printf("Enter number of elements: ");
    scanf("%d", &n);
    if (n < 1 || n > 100) return 1;

    printf("Enter array elements:\\n");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (a[j] < a[j + 1])
            {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }

    printf("Array in descending order:\\n");
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\\n");
    return 0;
}
\`\`\`
**Sample Output (20 50 10 40 30):** \`50 40 30 20 10\``,
      },
      {
        question: 'Write a C program to count the number of even and odd elements in an array.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, i, even = 0, odd = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);
    if (n < 1 || n > 100) return 1;

    printf("Enter elements:\\n");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for (i = 0; i < n; i++)
    {
        if (a[i] % 2 == 0) even++;
        else odd++;
    }

    printf("Even elements = %d\\nOdd elements = %d\\n", even, odd);
    return 0;
}
\`\`\`
**Sample Output (10 15 20 25 30 35):** \`Even elements = 3\`, \`Odd elements = 3\``,
      },
      {
        question: 'Write a C program to find the sum of primary and secondary diagonals of a 3 × 3 matrix.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[3][3], i, j, primary = 0, secondary = 0;

    printf("Enter elements of 3 x 3 matrix:\\n");
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            scanf("%d", &a[i][j]);

    for (i = 0; i < 3; i++)
    {
        primary += a[i][i];
        secondary += a[i][2 - i];
    }

    printf("Primary diagonal sum = %d\\nSecondary diagonal sum = %d\\n", primary, secondary);
    return 0;
}
\`\`\`
**Sample Output (1..9):** \`Primary diagonal sum = 15\`, \`Secondary diagonal sum = 15\``,
      },
      {
        question: 'Write a C program to merge two arrays into a third array.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[50], b[50], c[100], n, m, i;

    printf("Enter size of first and second arrays: ");
    scanf("%d %d", &n, &m);
    if (n < 1 || n > 50 || m < 1 || m > 50) return 1;

    printf("Enter first array elements:\\n");
    for (i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
        c[i] = a[i];
    }

    printf("Enter second array elements:\\n");
    for (i = 0; i < m; i++)
    {
        scanf("%d", &b[i]);
        c[n + i] = b[i];
    }

    printf("Merged array:\\n");
    for (i = 0; i < n + m; i++)
        printf("%d ", c[i]);
    printf("\\n");
    return 0;
}
\`\`\`
**Sample Output:** \`10 20 30 40 50 60\``,
      },
      {
        question: 'Write a C program to remove duplicate elements from an array.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], n, i, j, k;

    printf("Enter number of elements: ");
    scanf("%d", &n);
    if (n < 1 || n > 100) return 1;

    printf("Enter elements:\\n");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for (i = 0; i < n; i++)
        for (j = i + 1; j < n;)
        {
            if (a[i] == a[j])
            {
                for (k = j; k < n - 1; k++)
                    a[k] = a[k + 1];
                n--;
            }
            else
            {
                j++;
            }
        }

    printf("Array after removing duplicates:\\n");
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\\n");
    return 0;
}
\`\`\`
**Sample Output (10 20 10 30 20 40 30):** \`10 20 30 40\``,
      },
      {
        question: 'Write a C program to check whether a square matrix is an identity matrix.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[10][10], n, i, j, identity = 1;

    printf("Enter order of square matrix: ");
    scanf("%d", &n);
    if (n < 1 || n > 10) return 1;

    printf("Enter matrix elements:\\n");
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            if ((i == j && a[i][j] != 1) || (i != j && a[i][j] != 0))
                identity = 0;

    if (identity)
        printf("It is an identity matrix.\\n");
    else
        printf("It is not an identity matrix.\\n");
    return 0;
}
\`\`\``,
      },
      {
        question: 'Write a C program to find the frequency of each element in an array.',
        answer: `\`\`\`c
#include <stdio.h>

int main(void)
{
    int a[100], visited[100] = {0}, n, i, j, count;

    printf("Enter number of elements: ");
    scanf("%d", &n);
    if (n < 1 || n > 100) return 1;

    printf("Enter elements:\\n");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Element frequencies:\\n");
    for (i = 0; i < n; i++)
    {
        if (visited[i]) continue;
        count = 1;
        for (j = i + 1; j < n; j++)
            if (a[i] == a[j])
            {
                count++;
                visited[j] = 1;
            }
        printf("%d occurs %d times\\n", a[i], count);
    }

    return 0;
}
\`\`\`
**Sample Output (10 20 10 30 20 10 40):** \`10 occurs 3 times\`, \`20 occurs 2 times\`, \`30 occurs 1 times\`, \`40 occurs 1 times\`.`,
      },
      {
        question: 'Write a C program to check whether a given string is a palindrome.',
        answer: `\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char str[100];
    int i, j, isPal = 1;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);
    str[strcspn(str, "\\n")] = '\\0';

    i = 0;
    j = (int)strlen(str) - 1;
    while (i < j)
    {
        if (str[i] != str[j])
        {
            isPal = 0;
            break;
        }
        i++;
        j--;
    }

    if (isPal)
        printf("Palindrome string.\\n");
    else
        printf("Not a palindrome string.\\n");
    return 0;
}
\`\`\`
**Sample Output (Input: \`level\`):** \`Palindrome string.\``,
      },
      {
        question: 'Predict the output:\n```c\nint a[5] = {10, 20, 30, 40, 50};\nprintf("%d", a[2] + a[4]);\n```',
        answer: `**Output:** \`80\` (\`a[2] + a[4] = 30 + 50 = 80\`).`,
      },
      {
        question: 'Predict the output:\n```c\nint a[2][2] = {{1, 2}, {3, 4}};\nprintf("%d", a[0][1] + a[1][0]);\n```',
        answer: `**Output:** \`5\` (\`a[0][1] + a[1][0] = 2 + 3 = 5\`).`,
      },
      {
        question: 'Predict the output:\n```c\nchar str[] = "COMPUTER";\nprintf("%zu", strlen(str));\n```',
        answer: `**Output:** \`8\` (\`strlen()\` counts characters before \`'\\0'\`).`,
      },
      {
        question: 'Find and correct the error:\n```c\nint a[5];\na[5] = 100;\n```',
        answer: `Valid indices for \`int a[5]\` are \`0\` through \`4\`. \`a[5]\` is out of bounds. Fix: \`a[4] = 100;\`.`,
      },
      {
        question: 'Find and correct the error:\n```c\nchar a[20], b[20];\nif (a == b) {\n    printf("Equal");\n}\n```',
        answer: `\`a == b\` compares array addresses, not string contents. Fix: \`if (strcmp(a, b) == 0)\` (with \`#include <string.h>\`).`,
      },
      {
        question: 'Find and correct the error:\n```c\nchar str[5] = "Hello";\n```',
        answer: `"Hello" requires 5 bytes for characters plus 1 byte for \`'\\0'\` (6 bytes total). Fix: \`char str[6] = "Hello";\` or \`char str[] = "Hello";\`.`,
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u6-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u6',
    unitNumber: 6,
    resourceType: 'mcqs',
    title: 'Unit 6 — Multiple Choice Questions (MCQs)',
    summary: 'Practice MCQs covering array indexing, initialization, row-major storage, strings, and <string.h> functions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Select an option and click Check Answer to verify your understanding of Unit 6.',
    questions: [
      {
        question: 'What are the valid index positions for the array int arr[10]; in C?',
        options: ['1 to 10', '0 to 10', '0 to 9', '1 to 9'],
        correctIndex: 2,
        answer: 'C uses zero-based indexing, so an array of size 10 has valid indices from 0 to 9.',
      },
      {
        question: 'In int a[5] = {10, 20};, what are the values of a[2], a[3], and a[4]?',
        options: ['Indeterminate (garbage)', '0, 0, 0', '20, 20, 20', 'Compile-time error'],
        correctIndex: 1,
        answer: 'In a partially initialized array, all remaining unspecified elements are automatically initialized to 0.',
      },
      {
        question: 'In what order does C store elements of a two-dimensional array in memory?',
        options: ['Column-major order', 'Row-major order', 'Diagonal order', 'Random order'],
        correctIndex: 1,
        answer: 'C stores multidimensional arrays in row-major order: Row 0 completely, then Row 1, etc.',
      },
      {
        question: 'What does strlen("CSIT") return?',
        options: ['5', '4', '3', 'Depends on array size'],
        correctIndex: 1,
        answer: 'strlen() counts the characters before the terminating null character \'\\0\', so it returns 4.',
      },
      {
        question: 'Which statement about strcmp(s1, s2) is accurate?',
        options: [
          'It always returns only -1, 0, or 1',
          'It returns 0 when s1 and s2 have identical contents, and a negative or positive value otherwise',
          'It copies s2 into s1',
          'It compares only the lengths of s1 and s2',
        ],
        correctIndex: 1,
        answer: 'strcmp() returns 0 for equal strings, a negative value if s1 < s2, and a positive value if s1 > s2 (exact non-zero magnitudes are implementation-defined).',
      },
      {
        question: 'Which function is the safer standard alternative to the obsolete gets() function for reading a full line?',
        options: ['scanf("%s", str)', 'fgets(str, sizeof(str), stdin)', 'strcpy(str, stdin)', 'puts(str)'],
        correctIndex: 1,
        answer: 'fgets() bounds the number of characters read by the buffer size, preventing buffer overflow.',
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u6-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u6',
    unitNumber: 6,
    resourceType: 'resources',
    title: 'Unit 6 — Quick Revision & Exam Checklist',
    summary: 'High-yield formulas, priority programs, and common mistakes to avoid in Unit 6: Arrays.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Quick Revision — Unit 6

- **Indexing:** Valid indices for \`a[N]\` are \`0\` to \`N - 1\`.
- **1D Address:** $\\text{LOC}(A[i]) = \\text{Base}(A) + i \\times w$
- **2D Row-Major Address:** $\\text{LOC}(A[i][j]) = \\text{Base}(A) + ((i \\times C) + j) \\times w$
- **String Header:** \`#include <string.h>\` (\`strlen\`, \`strcpy\`, \`strcat\`, \`strcmp\`; \`strrev\` is non-standard).
- **Safe String Input:** Use \`fgets(str, sizeof str, stdin)\` instead of \`gets()\`.

### Common Mistakes to Avoid
1. Accessing \`a[N]\` (off-by-one out-of-bounds error).
2. Forgetting to initialize \`sum = 0\` before summing elements (or resetting \`sum = 0\` per row/column).
3. Multiplying matrices element-by-element instead of row × column dot product.
4. Forgetting space for \`'\\0'\` when sizing string buffers.
5. Comparing strings with \`s1 == s2\` instead of \`strcmp(s1, s2) == 0\`.
6. Using \`strcat()\` or \`strcpy()\` without ensuring sufficient destination capacity.`,
  },
];
