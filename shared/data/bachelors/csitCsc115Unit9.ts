import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-10T00:00:00.000Z';

export const CSC115_UNIT9_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u9-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u9',
    unitNumber: 9,
    resourceType: 'notes',
    title: 'Unit 9 — Pointers: Complete Notes',
    summary: 'Comprehensive syllabus-aligned CSC115 Unit 9 notes and examples.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: "## Unit 9: Pointers\n\n**Official syllabus (6 hours):** Introduction; the `&` and `*` operators; pointer declaration; chain of pointers; pointer arithmetic; pointers and arrays; pointers and character strings; array of pointers; pointers as function arguments; function returning pointers; pointers and structures; dynamic memory allocation.\n\n### 1. Pointer concept and memory\n\nA pointer is an object whose value is an address. An ordinary integer object stores an integer; an `int *` object stores the address of an integer object. The pointed-to object's lifetime and pointer validity determine whether access is permitted. Addresses printed at runtime vary; diagrams below are illustrative only.\n\n```text\nint value = 42;     /* object value contains 42 */\nint *p = &value;    /* p contains the address of value */\n*p = 50;            /* store 50 in the object reached through p */\n```\n\n![Illustrative variable, pointer and indirection relationship](/images/csit/csc115/unit9-pointer-memory.svg)\n\nPointers are needed to share access to objects with functions, traverse arrays, represent strings and structures, allocate storage at runtime, and build dynamic data structures. They are powerful but require valid lifetime, type, bounds and ownership.\n\n### 2. Address and indirection operators\n\n`&object` obtains an address when the operand is an addressable object. `*p` is an indirection expression: if `p` points to a live, correctly aligned object of compatible type, `*p` designates that object. The declaration `int *p;` says that p is a pointer to int; the expression `*p` dereferences it.\n\n| Expression | Meaning |\n|---|---|\n| `x` | Value of object x |\n| `&x` | Address of x |\n| `p` | Pointer value stored in p |\n| `*p` | Object reached through p |\n| `&p` | Address of the pointer object p |\n\nNever dereference an uninitialized pointer, a null pointer, a dangling pointer, a one-past pointer, or an arbitrary address. `NULL` is a valid null pointer constant, not an address that can be dereferenced.\n\n### 3. Declaration, initialization and const\n\n`int *p`, `char *s`, `float *f` and `double *d` have distinct pointed-to types. The type controls indirection, pointer arithmetic stride and type checking. In `int *p, q;` only p is a pointer; q is an int. Initialize pointers before use:\n\n```c\nint number = 7;\nint *p = &number;\nint *missing = NULL;\n```\n\n`const int *p` prevents modifying the int through p; p may point elsewhere. `int *const p` makes p itself non-reassignable after initialization; the int may still be modified through p. `const int *const p` restricts both.\n\n### 4. Chain of pointers\n\nA pointer-to-pointer stores the address of a pointer object. With `int x = 10; int *p = &x; int **pp = &p;`, `*p` and `**pp` designate x, while `*pp` designates p. Each indirection requires a valid pointer at that level. More levels are possible, but should be used only when an interface needs them.\n\n### 5. Pointer arithmetic and bounds\n\nFor a pointer to an element of an array, adding/subtracting an integer advances by that many elements, not bytes. Subtracting two pointers into the same array (or one past it) yields an element distance of type `ptrdiff_t`; include `<stddef.h>`. Equality comparisons are broadly useful for compatible pointers; relational comparison and subtraction are only defined within the same array object (or one-past relationships).\n\n```c\nint a[3] = {10, 20, 30};\nint *p = a;\nprintf(\"%d\\n\", *p);       /* 10 */\nprintf(\"%d\\n\", *(p + 2)); /* 30 */\nint *end = a + 3;         /* legal one-past pointer; do not dereference */\n```\n\nDo not form or use a pointer outside the array and its one-past position. Pointer arithmetic is not byte arithmetic; for byte inspection use an unsigned-character pointer within the object's representation where permitted.\n\n### 6. Pointers and arrays\n\nAn array is not a pointer. In most expressions an array expression converts to a pointer to its first element; exceptions include operands of `sizeof` and unary `&`. The conversion does not happen for an actual array object in those contexts. Array parameters are adjusted to pointer parameters, so a function does not receive the original array length.\n\nFor valid index i, `a[i]` is equivalent to `*(a + i)` and `&a[i]` is equivalent to `a + i`. Pass the count separately and use `const` for read-only access:\n\n```c\nint sum(const int a[], size_t n)\n{\n    int total = 0;\n    for (size_t i = 0; i < n; ++i) total += *(a + i);\n    return total;\n}\n```\n\nFor a 2D array, its row stride matters. A parameter such as `int m[][4]` retains the known column count; `int **` is not interchangeable with a 2D array.\n\n### 7. Pointers and character strings\n\nA C string is a sequence of char values ending in the first `'\\0'`. A character array owns writable storage; a pointer to a string literal must not be used to modify that literal. Prefer `const char *` for read-only string data.\n\n```c\nchar text[] = \"C language\";   /* modifiable array, includes terminating null */\nconst char *label = \"read only\";\nsize_t length = 0;\nfor (const char *p = text; *p != '\\0'; ++p) ++length;\n```\n\nUse bounded input such as `fgets(buffer, sizeof buffer, stdin)` and account for a retained newline. Never use `gets()`. Copy only when the destination has capacity for every character plus the null terminator.\n\n### 8. Array of pointers\n\n`int *items[5]` is an array of five pointers to int. `int (*row)[5]` is a pointer to an array of five ints. Parentheses change the declarator meaning. A character-pointer table can refer to string literals:\n\n```c\nconst char *names[] = {\"Ada\", \"Grace\", \"Edsger\"};\nfor (size_t i = 0; i < sizeof names / sizeof names[0]; ++i)\n    puts(names[i]);\n```\n\nThe strings are read-only; the array entries may be reassigned if the array itself is not const-qualified. Ensure each pointer is initialized before dereferencing.\n\n### 9. Pointers as function arguments\n\nC passes every argument by value. For a pointer argument, the function receives a copy of the address; it can access the pointed-to object through that copy. This is not a separate native call-by-reference mechanism. Pass a pointer to let a function update an object or an output parameter, and pass a length with arrays.\n\n```c\nvoid swap(int *a, int *b)\n{\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n```\n\nCheck pointer arguments against null when null is permitted by the function contract. A pointer-to-const parameter communicates read-only intent.\n\n### 10. Functions returning pointers\n\nA pointer-returning function may return a pointer to an object whose lifetime continues after return: caller-owned storage, static storage, or allocated storage. Never return the address of an automatic local object; that object's lifetime ends when the function returns, leaving a dangling pointer.\n\n```c\nint *make_value(void)\n{\n    int *p = malloc(sizeof *p);\n    if (p != NULL) *p = 42;\n    return p;  /* caller owns the allocation and must call free */\n}\n```\n\nInclude `<stdlib.h>` for allocation. If returning allocated storage, document ownership, check for `NULL`, and free it exactly once. Static storage avoids expiration but is shared and may be overwritten by later calls. Caller-provided output buffers are often easier to manage.\n\n### 11. Pointers and structures\n\nGiven `struct Point { int x, y; };`, `struct Point *p` points to a structure. `p->x` is exactly equivalent to `(*p).x`. The parentheses are required because member selection binds more tightly than unary indirection. A pointer parameter avoids copying a large structure and allows member modification; use `const struct Point *` when read-only.\n\n### 12. Dynamic memory allocation\n\nDynamic allocation requests storage during execution. Include `<stdlib.h>`; use `sizeof *ptr` so the allocation remains consistent with the pointed-to type. C does not require casting `malloc`'s `void *` result.\n\n| Function | Effect | Initialization |\n|---|---|---|\n| `malloc(bytes)` | Requests bytes | Contents indeterminate |\n| `calloc(count, size)` | Requests count elements | All bits zero; do not assume all-bits-zero is every type's semantic zero |\n| `realloc(ptr, bytes)` | Resizes an allocated block | Preserves prefix up to min(old,new); new tail indeterminate |\n| `free(ptr)` | Releases allocation | Pointer aliases become invalid |\n\nAlways check allocation failure. Before multiplying count by element size, guard against `count > SIZE_MAX / sizeof *ptr`. For `realloc`, retain the original pointer until success:\n\n```c\nint *p = malloc(n * sizeof *p);\nif (p == NULL) return 1;\nint *tmp = realloc(p, larger_n * sizeof *p);\nif (tmp != NULL) p = tmp;       /* on failure p still owns the old block */\nfree(p);\np = NULL;\n```\n\nFor a zero-size request, avoid relying on uniform `realloc` behavior; explicitly release the old allocation and set the pointer to NULL when that is the intended operation. After `free`, do not read/write through the pointer or free it again. Setting one pointer to NULL does not invalidate or repair other aliases.\n\n### 13. Pointer errors and exam review\n\n| Error | Meaning / prevention |\n|---|---|\n| Wild/uninitialized pointer | Indeterminate pointer value; initialize before use |\n| Null pointer dereference | No object is designated; test against NULL |\n| Dangling pointer | Object lifetime ended or storage freed; do not use |\n| Memory leak | Allocation no longer reachable for release; define ownership and free |\n| Double free | Same allocation released more than once; release once |\n| Use after free | Access after release; invalidate and avoid aliases |\n| Out-of-bounds arithmetic | Pointer leaves array and one-past region; keep bounds |\n\nA `void *` can hold an object pointer and must be converted to an appropriate object pointer type before dereferencing. A function pointer is a distinct pointer category; it is not an object pointer and is supplementary to this unit. Pointer declarations, array-to-pointer conversion, object lifetime, bounds and ownership are the key examination distinctions.",
  },
  {
    id: 'csit-2079-csc115-u9-supplied',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u9',
    unitNumber: 9,
    resourceType: 'solved_questions',
    title: 'Unit 9 — Solved Questions',
    summary: 'Relevant readable questions with complete solutions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Questions and full worked solutions, presented in the same order as the notes.',
    questions: [
      {
        question: "What is a pointer? Explain the applications of pointers.",
        answer: "A pointer is a variable that stores the memory address of another variable.\n\nA pointer is declared using the asterisk (`*`) symbol.\n\n**General syntax:**\n\n```\ndata_type *pointer_name;\n```\n\nExamples:\n\n```\nint *p;\nfloat *q;\nchar *r;\n```\n\nHere:\n\n- `p` is a pointer to an integer.\n- `q` is a pointer to a float.\n- `r` is a pointer to a character.\n\n### **Applications of pointers**\n\n**1. Dynamic memory allocation**\n\nPointers are used to allocate memory during program execution using functions such as `malloc()`, `calloc()` and `realloc()`.\n\n**2. Passing arguments to functions**\n\nPointers allow functions to modify the original variables of the calling function.\n\n**3. Array manipulation**\n\nPointers can be used to access and process array elements efficiently.\n\n**4. String manipulation**\n\nPointers are widely used to access and manipulate strings.\n\n**5. Structure manipulation**\n\nPointers can store the addresses of structure variables and access their members.\n\n**6. Implementing dynamic data structures**\n\nPointers are essential for implementing linked lists, trees, graphs and other dynamic data structures.\n\n**7. Efficient memory access**\n\nPointers provide direct access to objects stored in memory.\n\n**8. Function pointers**\n\nPointers can store the addresses of functions and allow functions to be called indirectly.\n\n**9. Returning multiple results through functions**\n\nPointers can be used to modify multiple variables through function parameters.",
      },
      {
        question: "Explain reference (address) operator and dereference operator with example.",
        answer: "In C, the address operator and dereference operator are important operators used with pointers.\n\n### **A. Address operator (**`&`**)**\n\nThe address operator is used to obtain the memory address of a variable.\n\n**Syntax:**\n\n```\n&variable_name\n```\n\nExample:\n\n```\nint a = 10;\n\nprintf(\"%p\", (void *)&a);\n```\n\nHere, `&a` gives the memory address of variable `a`.\n\n### **B. Dereference operator (**`*`**)**\n\nThe dereference operator is also called the indirection operator.\n\nIt is used to access or modify the value stored at the memory location pointed to by a pointer.\n\n**Syntax:**\n\n```\n*pointer_name\n```\n\nExample:\n\n```\nint a = 10;\nint *ptr;\n\nptr = &a;\n\nprintf(\"%d\", *ptr);\n```\n\nOutput:\n\n```\n10\n```\n\n### **Program demonstrating both operators**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a = 50;\n    int *ptr;\n\n    ptr = &a;\n\n    printf(\"Value of a = %d\\n\", a);\n\n    printf(\"Address of a = %p\\n\", (void *)&a);\n\n    printf(\"Address stored in pointer = %p\\n\", (void *)ptr);\n\n    printf(\"Value using dereference operator = %d\\n\", *ptr);\n\n    *ptr = 100;\n\n    printf(\"Modified value of a = %d\", a);\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nValue of a = 50\nAddress of a = 0x...\nAddress stored in pointer = 0x...\nValue using dereference operator = 50\nModified value of a = 100\n```\n\n**Explanation:**\n\nThe address operator `&` obtains the address of variable `a`.\n\nThe pointer `ptr` stores that address.\n\nThe dereference operator `*` accesses the value stored at that memory location.\n\nWhen we write:\n\n```\n*ptr = 100;\n```\n\nThe original variable `a` becomes 100.\n\n### **Difference between address and dereference operators**\n\n| Address operator (`&`)             | Dereference operator (`*`)                                   |\n| ---------------------------------- | ------------------------------------------------------------ |\n| Obtains the address of a variable. | Accesses the object pointed to by a pointer.                 |\n| Produces a pointer value.          | Produces the pointed-to object when used on a valid pointer. |\n| Example: `&a`                      | Example: `*ptr`                                              |\n| Used when passing an address.      | Used when reading or modifying a pointed-to value.           |",
      },
      {
        question: "What is a void pointer? Explain its use.",
        answer: "A void pointer is a generic pointer that can store the address of an object of any data type.\n\nIt is declared using the `void` keyword followed by the pointer symbol `*`.\n\n**Syntax:**\n\n```\nvoid *pointer_name;\n```\n\nA void pointer is also called a generic pointer because it is not associated with a particular object type.\n\n**Example:**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a = 10;\n    float b = 20.5f;\n    void *ptr;\n\n    ptr = &a;\n\n    printf(\"Integer value = %d\\n\", *(int *)ptr);\n\n    ptr = &b;\n\n    printf(\"Float value = %.2f\\n\", *(float *)ptr);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nInteger value = 10\nFloat value = 20.50\n```\n\n**Explanation:**\n\nInitially, the void pointer stores the address of integer variable `a`.\n\n```\nptr = &a;\n```\n\nIt is converted to an integer pointer before dereferencing:\n\n```\n*(int *)ptr\n```\n\nLater, the same pointer stores the address of floating-point variable `b`.\n\n```\nptr = &b;\n```\n\nIt is converted into a float pointer:\n\n```\n*(float *)ptr\n```\n\n### **Uses of void pointers**\n\n1. Used in general-purpose memory allocation.\n2. Used in functions that work with different data types.\n3. Used by standard library functions such as `malloc()`.\n4. Used to create generic data-processing functions.\n\n**Important points:**\n\n- A `void *` can hold an object pointer of different types.\n- A void pointer cannot be directly dereferenced in standard C because its pointed-to object type is incomplete.\n- It must first be converted to an appropriate object pointer type.\n- Pointer arithmetic on a void pointer is not defined by standard C.",
      },
      {
        question: "What do you mean by null pointer? Explain.",
        answer: "A null pointer is a pointer value that is guaranteed not to point to an object or function.\n\nIt represents the condition that a pointer is not currently pointing to a valid object or function.\n\nIn C, the `NULL` macro is commonly used to represent a null pointer.\n\n**Syntax:**\n\n```\nint *ptr = NULL;\n```\n\n**Example:**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int *ptr = NULL;\n\n    if (ptr == NULL)\n    {\n        printf(\"Pointer is NULL.\");\n    }\n    else\n    {\n        printf(\"Pointer is not NULL.\");\n    }\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nPointer is NULL.\n```\n\n**Characteristics of a null pointer:**\n\n1. It does not point to a valid object or function.\n2. It can be compared with `NULL`.\n3. It is useful for initializing pointer variables.\n4. It can indicate that memory allocation has failed.\n5. It should not be dereferenced.\n6. It is commonly used as a termination marker in linked data structures.\n\n**Example of checking dynamic memory allocation:**\n\n```\nint *ptr;\n\nptr = malloc(5 * sizeof(int));\n\nif (ptr == NULL)\n{\n    printf(\"Memory allocation failed.\");\n}\n```\n\n**Difference between null and uninitialized pointers:**\n\n| Null pointer                         | Uninitialized pointer                                                        |\n| ------------------------------------ | ---------------------------------------------------------------------------- |\n| Initialized to a null pointer value. | Not initialized.                                                             |\n| Can be checked against `NULL`.       | Contains an indeterminate value for an ordinary uninitialized local pointer. |\n| Does not point to an object.         | May contain an invalid or indeterminate address.                             |\n| Safe to compare with `NULL`.         | Must not be read or dereferenced before initialization.                      |",
      },
      {
        question: "What are the pointer operations? Explain.",
        answer: "Pointer operations are the operations that can be performed on pointer variables.\n\nThe important pointer operations are:\n\n### **1. Pointer declaration**\n\nIt creates a pointer variable.\n\n```\nint *ptr;\n```\n\n### **2. Pointer initialization**\n\nIt assigns the address of a variable to a pointer.\n\n```\nint a = 10;\n\nint *ptr = &a;\n```\n\n### **3. Dereferencing**\n\nIt accesses the value stored at the address pointed to by a pointer.\n\n```\nprintf(\"%d\", *ptr);\n```\n\n### **4. Pointer assignment**\n\nOne compatible pointer can be assigned to another pointer.\n\n```\nint a = 10;\n\nint *p = &a;\nint *q;\n\nq = p;\n```\n\nNow both pointers point to the same integer object.\n\n### **5. Pointer increment**\n\nThe increment operator moves the pointer to the next element of its pointed-to type.\n\n```\np++;\n```\n\nIf `p` points to an integer array element, it moves to the next integer element, not necessarily the next byte.\n\n### **6. Pointer decrement**\n\nThe decrement operator moves the pointer to the previous element.\n\n```\np--;\n```\n\n### **7. Adding an integer to a pointer**\n\nAn integer can be added to a pointer to move it forward through an array.\n\n```\np = p + 2;\n```\n\n### **8. Subtracting an integer from a pointer**\n\nAn integer can be subtracted to move a pointer backward through an array.\n\n```\np = p - 2;\n```\n\n### **9. Subtracting two pointers**\n\nTwo pointers pointing into the same array, or one position past it, can be subtracted to determine the number of elements between their positions.\n\n```\ndifference = p2 - p1;\n```\n\n### **10. Comparing pointers**\n\nPointers can be compared using relational and equality operators where the comparison is defined.\n\n```\nif (p1 == p2)\n{\n    printf(\"Both pointers are equal.\");\n}\n```\n\n**Important restriction:**\n\nPointer arithmetic is only valid under specific conditions. Adding two pointers, multiplying pointers or dividing pointers is not allowed.\n\n### **Example program demonstrating pointer operations**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a[5] = {10, 20, 30, 40, 50};\n    int *ptr;\n\n    ptr = &a[0];\n\n    printf(\"First element = %d\\n\", *ptr);\n\n    ptr++;\n\n    printf(\"After increment = %d\\n\", *ptr);\n\n    ptr = ptr + 2;\n\n    printf(\"After adding 2 = %d\\n\", *ptr);\n\n    ptr--;\n\n    printf(\"After decrement = %d\\n\", *ptr);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nFirst element = 10\nAfter increment = 20\nAfter adding 2 = 40\nAfter decrement = 30\n```",
      },
      {
        question: "What do you mean by dynamic memory allocation?",
        answer: "Dynamic memory allocation is the process of allocating and releasing memory during program execution according to the requirements of the program.\n\nIn C, dynamic memory allocation functions are provided by the `stdlib.h` header file.\n\n**Header file:**\n\n```\n#include <stdlib.h>\n```\n\nThere are four major dynamic memory allocation functions.\n\n### **1. malloc()**\n\nThe `malloc()` function allocates a specified number of bytes of memory.\n\n**Syntax:**\n\n```\npointer = malloc(number_of_bytes);\n```\n\nExample:\n\n```\nint *ptr;\n\nptr = malloc(5 * sizeof(int));\n```\n\nIt allocates memory sufficient for five integers.\n\nThe allocated memory is uninitialized.\n\n### **2. calloc()**\n\nThe `calloc()` function allocates memory for a specified number of elements.\n\n**Syntax:**\n\n```\npointer = calloc(number_of_elements, size_of_each_element);\n```\n\nExample:\n\n```\nint *ptr;\n\nptr = calloc(5, sizeof(int));\n```\n\nIt allocates memory for five integers and initializes the allocated bytes to zero.\n\n### **3. realloc()**\n\nThe `realloc()` function changes the size of a previously allocated memory block.\n\n**Syntax:**\n\n```\nnew_pointer = realloc(old_pointer, new_size);\n```\n\nExample:\n\n```\nint *temp;\n\ntemp = realloc(ptr, 10 * sizeof(int));\n```\n\nWhen using `realloc()` with an existing allocation, it is safer to store the returned pointer in a temporary pointer before updating the original pointer.\n\n### **4. free()**\n\nThe `free()` function releases previously dynamically allocated memory.\n\n**Syntax:**\n\n```\nfree(pointer);\n```\n\nExample:\n\n```\nfree(ptr);\nptr = NULL;\n```\n\n### **Complete example of dynamic memory allocation**\n\n```\n#include <stdio.h>\n#include <stdlib.h>\n\nint main()\n{\n    int *ptr;\n    int n, i, sum = 0;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    if (n <= 0)\n    {\n        printf(\"Invalid size.\");\n        return 1;\n    }\n\n    ptr = malloc((size_t)n * sizeof(*ptr));\n\n    if (ptr == NULL)\n    {\n        printf(\"Memory allocation failed.\");\n        return 1;\n    }\n\n    printf(\"Enter elements:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", &ptr[i]);\n        sum += ptr[i];\n    }\n\n    printf(\"Sum = %d\", sum);\n\n    free(ptr);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter number of elements: 5\n\nEnter elements:\n10 20 30 40 50\n\nSum = 150\n```\n\n**Explanation:**\n\nThe program reads the number of elements from the user and allocates memory dynamically.\n\nIt then reads the elements and calculates their sum.\n\nFinally, it releases the allocated memory using `free()`.\n\n### **Advantages of dynamic memory allocation**\n\n1. Memory can be allocated according to runtime requirements.\n2. It reduces the need to allocate a fixed maximum-sized array.\n3. It supports dynamic data structures.\n4. It allows memory to be released when no longer required.\n5. It is useful for handling large and variable-sized data.",
      },
      {
        question: "What is the relationship between one-dimensional array and pointers? Explain with example.",
        answer: "Arrays and pointers are closely related in C.\n\nIn most expressions, the name of a one-dimensional array is automatically converted into a pointer to its first element.\n\nFor example:\n\n```\nint a[5] = {10, 20, 30, 40, 50};\n\nint *ptr;\n\nptr = a;\n```\n\nHere, `a` is converted into a pointer to `a[0]`.\n\nTherefore:\n\n```\nptr = &a[0];\n```\n\nis equivalent to:\n\n```\nptr = a;\n```\n\n### **Relationship between array indexing and pointers**\n\nThe following expressions are equivalent:\n\n```\na[i]\n```\n\nand:\n\n```\n*(a + i)\n```\n\nSimilarly:\n\n```\n&a[i]\n```\n\nis equivalent to:\n\n```\na + i\n```\n\n### **Example program**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a[5] = {10, 20, 30, 40, 50};\n\n    int *ptr = a;\n\n    int i;\n\n    printf(\"Array elements using pointers:\\n\");\n\n    for (i = 0; i < 5; i++)\n    {\n        printf(\"%d \", *(ptr + i));\n    }\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nArray elements using pointers:\n\n10 20 30 40 50\n```\n\n**Explanation:**\n\nThe pointer `ptr` stores the address of the first array element.\n\nThe expression:\n\n```\n*(ptr + i)\n```\n\naccesses the element at index `i`.\n\n### **Important differences between arrays and pointers**\n\n| Array                                                                  | Pointer                                                            |\n| ---------------------------------------------------------------------- | ------------------------------------------------------------------ |\n| An array is a collection of elements.                                  | A pointer stores an address.                                       |\n| Its storage is allocated for all its elements.                         | The pointer itself stores an address value.                        |\n| An array name is not a modifiable variable.                            | A pointer variable can be reassigned.                              |\n| `a++` is invalid.                                                      | `ptr++` is valid when it remains within the permitted array range. |\n| Array size can be determined using `sizeof` in its actual array scope. | `sizeof(ptr)` gives the size of the pointer itself.                |\n\n**Important:** An array and a pointer are related, but they are not the same thing.",
      },
      {
        question: "Differentiate between malloc() and calloc().",
        answer: "Both `malloc()` and `calloc()` are dynamic memory allocation functions provided by the `stdlib.h` header file.\n\nThey allocate memory during program execution.\n\n### **Differences**\n\n| malloc()                                            | calloc()                                                  |\n| --------------------------------------------------- | --------------------------------------------------------- |\n| Stands for memory allocation.                       | Stands for contiguous allocation.                         |\n| Allocates one block of the specified size.          | Allocates space for a specified number of elements.       |\n| Accepts one argument.                               | Accepts two arguments.                                    |\n| Syntax: `malloc(size)`                              | Syntax: `calloc(n, size)`                                 |\n| Memory contents are uninitialized.                  | Allocated bytes are initialized to zero.                  |\n| Generally used when initialization is not required. | Useful when zero-initialized allocated memory is desired. |\n\n**Example using malloc():**\n\n```\nint *ptr;\n\nptr = malloc(5 * sizeof(int));\n```\n\n**Example using calloc():**\n\n```\nint *ptr;\n\nptr = calloc(5, sizeof(int));\n```\n\nBoth allocate enough space for five integers.\n\n**Important:** `calloc()` guarantees that the allocated bytes are zero. Strictly speaking, this is not a guarantee that every possible C data type will have its semantic zero value represented by all zero bits. For ordinary integer arrays, zero-initialized values are zero.",
      },
      {
        question: "Write a program that takes three variables (a, b and c) and rotates the stored values using pointers.",
        answer: "Rotation of three variables means shifting their stored values circularly.\n\nHere, we perform a left circular rotation:\n\n- The original value of `a` is moved to `c`.\n- The original value of `b` is moved to `a`.\n- The original value of `c` is moved to `b`.\n\nFor example:\n\nBefore rotation:\n\n```\na = 10\nb = 20\nc = 30\n```\n\nAfter rotation:\n\n```\na = 20\nb = 30\nc = 10\n```\n\n**Program:**\n\n```\n#include <stdio.h>\n\nvoid rotate(int *a, int *b, int *c)\n{\n    int temp;\n\n    temp = *a;\n\n    *a = *b;\n\n    *b = *c;\n\n    *c = temp;\n}\n\nint main()\n{\n    int a, b, c;\n\n    printf(\"Enter three numbers: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n\n    rotate(&a, &b, &c);\n\n    printf(\"\\nAfter rotation:\\n\");\n\n    printf(\"a = %d\\n\", a);\n    printf(\"b = %d\\n\", b);\n    printf(\"c = %d\\n\", c);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter three numbers: 10 20 30\n\nAfter rotation:\na = 20\nb = 30\nc = 10\n```\n\n**Explanation:**\n\nThe function receives the addresses of the three variables.\n\nThe temporary variable stores the original value of `a`.\n\nThe other values are shifted one position to the left, and the saved value is placed in `c`.",
      },
      {
        question: "Write a program to access the elements of an array using pointer.",
        answer: "**Program:**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a[100];\n    int *ptr;\n    int n, i;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    if (n < 1 || n > 100)\n    {\n        printf(\"Invalid array size.\");\n        return 1;\n    }\n\n    ptr = a;\n\n    printf(\"Enter array elements:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", ptr + i);\n    }\n\n    printf(\"Array elements using pointer:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        printf(\"%d \", *(ptr + i));\n    }\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter number of elements: 5\n\nEnter array elements:\n10 20 30 40 50\n\nArray elements using pointer:\n10 20 30 40 50\n```\n\n**Explanation:**\n\nThe pointer `ptr` stores the address of the first element of the array.\n\nThe expression:\n\n```\nptr + i\n```\n\nprovides the address of the element at index `i`.\n\nThe expression:\n\n```\n*(ptr + i)\n```\n\naccesses its value.",
      },
      {
        question: "Write a program to find the smallest and largest element in a list of n elements of the array using pointer. Load n elements of array using dynamic memory allocation.",
        answer: "This program uses dynamic memory allocation to create an array according to the number of elements entered by the user.\n\nIt then uses a pointer to identify the smallest and largest values.\n\n**Program:**\n\n```\n#include <stdio.h>\n#include <stdlib.h>\n\nint main()\n{\n    int *ptr;\n    int n, i;\n    int smallest, largest;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    if (n <= 0 || n > 100000)\n    {\n        printf(\"Invalid number of elements.\");\n        return 1;\n    }\n\n    /* Dynamic memory allocation */\n\n    ptr = malloc((size_t)n * sizeof(*ptr));\n\n    if (ptr == NULL)\n    {\n        printf(\"Memory allocation failed.\");\n        return 1;\n    }\n\n    printf(\"Enter array elements:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", ptr + i);\n    }\n\n    smallest = largest = *ptr;\n\n    for (i = 1; i < n; i++)\n    {\n        if (*(ptr + i) < smallest)\n        {\n            smallest = *(ptr + i);\n        }\n\n        if (*(ptr + i) > largest)\n        {\n            largest = *(ptr + i);\n        }\n    }\n\n    printf(\"Smallest element = %d\\n\", smallest);\n    printf(\"Largest element = %d\\n\", largest);\n\n    free(ptr);\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter number of elements: 5\n\nEnter array elements:\n40 10 70 20 90\n\nSmallest element = 10\nLargest element = 90\n```\n\n**Explanation:**\n\n1. The program reads the number of elements.\n2. `malloc()` dynamically allocates memory.\n3. The array elements are read using pointer arithmetic.\n4. The first element is initially considered both the smallest and largest.\n5. The remaining elements are compared to update these values.\n6. The allocated memory is released using `free()`.",
      },
      {
        question: "What is function pointer? Write a program to add two numbers using function pointer.",
        answer: "A function pointer is a pointer variable that stores the address of a function.\n\nIt allows a function to be called indirectly through the pointer.\n\n**Syntax:**\n\n```\nreturn_type (*pointer_name)(parameter_types);\n```\n\nFor example:\n\n```\nint (*ptr)(int, int);\n```\n\nHere, `ptr` is a pointer to a function that accepts two integer arguments and returns an integer.\n\n**Program to add two numbers using a function pointer:**\n\n```\n#include <stdio.h>\n\nint add(int a, int b)\n{\n    return a + b;\n}\n\nint main()\n{\n    int x, y, result;\n\n    /* Function pointer declaration */\n\n    int (*ptr)(int, int);\n\n    /* Assign address of function */\n\n    ptr = add;\n\n    printf(\"Enter two numbers: \");\n    scanf(\"%d %d\", &x, &y);\n\n    /* Calling function through pointer */\n\n    result = ptr(x, y);\n\n    printf(\"Sum = %d\", result);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter two numbers: 10 20\n\nSum = 30\n```\n\n**Explanation:**\n\nThe function `add()` is defined to calculate the sum of two integers.\n\nThe function pointer is declared using:\n\n```\nint (*ptr)(int, int);\n```\n\nThe function address is assigned using:\n\n```\nptr = add;\n```\n\nThe function is called indirectly using:\n\n```\nptr(x, y);\n```\n\nThis returns the sum of the two numbers.",
      },
      {
        question: "Write a program to find the sum of all elements of an array using pointers.",
        answer: "**Program:**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a[100];\n    int *ptr;\n    int n, i, sum = 0;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    if (n < 1 || n > 100)\n    {\n        printf(\"Invalid array size.\");\n        return 1;\n    }\n\n    ptr = a;\n\n    printf(\"Enter array elements:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", ptr + i);\n    }\n\n    for (i = 0; i < n; i++)\n    {\n        sum += *(ptr + i);\n    }\n\n    printf(\"Sum of array elements = %d\", sum);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter number of elements: 5\n\nEnter array elements:\n10 20 30 40 50\n\nSum of array elements = 150\n```\n\n**Explanation:**\n\nThe program uses a pointer to access array elements.\n\nThe expression:\n\n```\n*(ptr + i)\n```\n\nretrieves the value of each array element.\n\nAll the values are added to the variable `sum`.",
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u9-additional',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u9',
    unitNumber: 9,
    resourceType: 'important_questions',
    title: 'Unit 9 — Additional Important Questions',
    summary: 'Additional solved theory, programming, tracing and debugging practice.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Additional syllabus-oriented questions are followed by MCQs as the final learning section.',
    questions: [
      {
        question: "What is a dangling pointer?",
        answer: "A dangling pointer is a pointer that refers to an object whose lifetime has ended or whose allocated memory has been released.\n\nExample:\n\n```\nint *p = malloc(sizeof(int));\n\nif (p != NULL)\n{\n    *p = 10;\n\n    free(p);\n\n    p = NULL;\n}\n```\n\nAfter `free(p)`, the pointer must not be used to access the released memory. Assigning `NULL` prevents accidental dereferencing through that pointer.",
      },
      {
        question: "What is a wild pointer?",
        answer: "A wild pointer is an informal term for an uninitialized pointer that contains an indeterminate value.\n\nExample:\n\n```\nint *p;\n```\n\nThe pointer `p` has not been initialized. Using it to access memory is unsafe.\n\nCorrect initialization:\n\n```\nint *p = NULL;\n```",
      },
      {
        question: "What is a memory leak?",
        answer: "A memory leak occurs when dynamically allocated memory is no longer accessible for release but remains allocated.\n\nExample:\n\n```\nint *p = malloc(sizeof(int));\n```\n\nIf the address is lost without releasing the allocated block, memory is leaked.\n\nTo prevent memory leaks, use `free()` when allocated memory is no longer needed.",
      },
      {
        question: "What is a function pointer?",
        answer: "A function pointer is a pointer variable that stores the address of a function.\n\nExample:\n\n```\nint (*p)(int, int);\n```\n\nIt can be used to call the function indirectly.",
      },
      {
        question: "What is an array of pointers?",
        answer: "An array of pointers is an array whose elements are pointer variables.\n\nExample:\n\n```\nint a = 10, b = 20;\n\nint *p[2] = {&a, &b};\n```",
      },
      {
        question: "Can pointers be compared?",
        answer: "Yes. Compatible pointers can be compared using equality operators. Relational comparisons are defined when the pointers refer to elements of the same array object or one position past it.\n\nExample:\n\n```\nif (p == NULL)\n{\n    printf(\"Null pointer\");\n}\n```",
      },
      {
        question: "Can a function return a pointer?",
        answer: "Yes. A function can return a pointer, provided the returned pointer refers to an object that remains valid after the function returns.\n\nIt must not point to a local automatic variable whose lifetime has ended.\n\n# **Part 6. Extra Programming Questions – Unit 9**",
      },
      {
        question: "Write a program to swap two numbers using pointers.",
        answer: "**Program:**\n\n```\n#include <stdio.h>\n\nvoid swap(int *a, int *b)\n{\n    int temp;\n\n    temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main()\n{\n    int x, y;\n\n    printf(\"Enter two numbers: \");\n    scanf(\"%d %d\", &x, &y);\n\n    swap(&x, &y);\n\n    printf(\"After swapping:\\n\");\n    printf(\"x = %d\\n\", x);\n    printf(\"y = %d\", y);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter two numbers: 10 20\n\nAfter swapping:\nx = 20\ny = 10\n```",
      },
      {
        question: "Write a program to reverse an array using pointers.",
        answer: "**Program:**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    int a[100], n, i, temp;\n    int *start, *end;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    if (n < 1 || n > 100)\n    {\n        printf(\"Invalid size.\");\n        return 1;\n    }\n\n    printf(\"Enter array elements:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", &a[i]);\n    }\n\n    start = a;\n    end = a + n - 1;\n\n    while (start < end)\n    {\n        temp = *start;\n        *start = *end;\n        *end = temp;\n\n        start++;\n        end--;\n    }\n\n    printf(\"Reversed array:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        printf(\"%d \", *(a + i));\n    }\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter number of elements: 5\nEnter array elements:\n10 20 30 40 50\n\nReversed array:\n50 40 30 20 10\n```\n\n**Explanation:**\n\nThe program uses two pointers:\n\n- `start` points to the first element.\n- `end` points to the last element.\n\nThe pointed-to values are exchanged until both pointers meet or cross.",
      },
      {
        question: "Write a program to find the length of a string using a pointer.",
        answer: "**Program:**\n\n```\n#include <stdio.h>\n\nint main()\n{\n    char str[100];\n    char *p;\n    int count = 0;\n\n    printf(\"Enter a string: \");\n    fgets(str, sizeof(str), stdin);\n\n    p = str;\n\n    while (*p != '\\0' && *p != '\\n')\n    {\n        count++;\n        p++;\n    }\n\n    printf(\"Length of string = %d\", count);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter a string: Computer\n\nLength of string = 8\n```\n\n**Explanation:**\n\nThe pointer moves through each character until it reaches the null character or newline.\n\nThe counter is incremented for each character.",
      },
      {
        question: "Write a program to find the sum and average of dynamically allocated array elements using pointers.",
        answer: "**Program:**\n\n```\n#include <stdio.h>\n#include <stdlib.h>\n\nint main()\n{\n    int *p;\n    int n, i;\n    long long sum = 0;\n    double average;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    if (n <= 0 || n > 100000)\n    {\n        printf(\"Invalid size.\");\n        return 1;\n    }\n\n    p = malloc((size_t)n * sizeof(*p));\n\n    if (p == NULL)\n    {\n        printf(\"Memory allocation failed.\");\n        return 1;\n    }\n\n    printf(\"Enter elements:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", p + i);\n        sum += *(p + i);\n    }\n\n    average = (double)sum / n;\n\n    printf(\"Sum = %lld\\n\", sum);\n    printf(\"Average = %.2f\", average);\n\n    free(p);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter number of elements: 4\n\nEnter elements:\n10 20 30 40\n\nSum = 100\nAverage = 25.00\n```",
      },
      {
        question: "Explain the difference between int *p, int *p[5], and int (*p)[5].",
        answer: "`int *p` is one pointer to int; `int *p[5]` is an array of five pointers to int; `int (*p)[5]` is one pointer to an array of five ints. Parentheses control binding in a declarator.",
      },
      {
        question: "Why is a C array not interchangeable with a pointer?",
        answer: "An array object reserves storage for its elements and is not assignable. In most expressions its name converts to a pointer to the first element, but `sizeof array` and `&array` preserve array type. A pointer is a separate object that stores an address and can be reassigned.",
      },
      {
        question: "Explain pointer arithmetic and the one-past rule using an array of four elements.",
        answer: "If `int a[4]` and `int *p = a`, then `p` through `p + 3` point at elements 0 through 3. `a + 4` may be formed as one-past and compared, but not dereferenced. `a + 5` is outside the permitted range. Adding one advances by one int element, not one byte.",
      },
      {
        question: "Write a complete program that uses calloc, safely resizes with realloc, sums values and frees memory.",
        answer: "```c\n#include <stdio.h>\n#include <stdlib.h>\nint main(void)\n{\n    size_t n = 3;\n    int *a = calloc(n, sizeof *a);\n    if (a == NULL) return 1;\n    a[0] = 4; a[1] = 5; a[2] = 6;\n    int *tmp = realloc(a, 5 * sizeof *a);\n    if (tmp == NULL) { free(a); return 1; }\n    a = tmp;\n    a[3] = 7; a[4] = 8;\n    int sum = 0;\n    for (size_t i = 0; i < 5; ++i) sum += a[i];\n    printf(\"sum=%d\\n\", sum);\n    free(a);\n    return 0;\n}\n```\nOutput: `sum=30`. The temporary preserves the original pointer if realloc fails; only the final owner frees the allocation.",
      },
      {
        question: "Write a safe function that returns a pointer to a selected element of an array.",
        answer: "```c\n#include <stddef.h>\nint *element_at(int a[], size_t n, size_t index)\n{\n    if (a == NULL || index >= n) return NULL;\n    return &a[index];\n}\n```\nThe returned address remains valid only as long as the caller-owned array remains alive. The function returns NULL for invalid input and never returns a local object address.",
      },
      {
        question: "Explain a dangling pointer, a wild pointer and a memory leak.",
        answer: "A wild pointer is an informal name for an uninitialized pointer with an indeterminate value. A dangling pointer refers to an object whose lifetime ended or storage was freed. A memory leak is allocated storage no longer reachable for release. Initialize pointers, respect lifetime and bounds, define ownership, and release each allocation once.",
      },
      {
        question: "What is a function pointer? Give a valid declaration and call.",
        answer: "A function pointer stores a function designator and has a function type, distinct from an object pointer. `int (*operation)(int, int);` can point to `int add(int, int)`. After `operation = add;`, `operation(2, 3)` calls it and produces 5. It is supplementary material, not one of the listed Unit 9 topics.",
      },
      {
        question: "Write a program that finds the length of a string using a const character pointer.",
        answer: "```c\n#include <stdio.h>\n#include <stddef.h>\nsize_t length(const char *s)\n{\n    const char *start = s;\n    while (*s != 0) ++s;\n    return (size_t)(s - start);\n}\nint main(void)\n{\n    const char text[] = \"pointer\";\n    printf(\"%zu\\n\", length(text));\n    return 0;\n}\n```\nOutput: `7`. The pointer advances within the string array through its null terminator.",
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u9-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u9',
    unitNumber: 9,
    resourceType: 'mcqs',
    title: 'Unit 9 — Multiple Choice Questions (MCQs)',
    summary: 'Interactive MCQs with verified answers and explanations.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Attempt each question before checking its answer.',
    questions: [
      {
        question: "What does an int *p object store?",
        options: ["An int value","An address of an int object or NULL","Always an array length","A function result"],
        correctIndex: 1,
        answer: "A pointer value designates an object of its referenced type or is null; it does not store the object’s int value directly.",
      },
      {
        question: "What does &x produce for an int object x?",
        options: ["The value of x","A pointer to x","The address of the pointer variable p","An int pointer dereference"],
        correctIndex: 1,
        answer: "The unary address operator obtains the address of the object x.",
      },
      {
        question: "When is *p valid?",
        options: ["Whenever p is declared","When p designates a live, suitably aligned object of compatible type","When p is not equal to one","After p has been freed"],
        correctIndex: 1,
        answer: "Dereference requires a valid pointer to a live object; declaration alone does not initialize it.",
      },
      {
        question: "For a valid array pointer p, what does p + 1 designate?",
        options: ["The next byte","The next element","The previous element","Always one-past the array"],
        correctIndex: 1,
        answer: "Pointer arithmetic advances by the size of the pointed-to element.",
      },
      {
        question: "Which expression is equivalent to a[i] for a valid array index?",
        options: ["*(a + i)","&a + i","*a + i","a + *i"],
        correctIndex: 0,
        answer: "Subscript is defined in terms of pointer addition and indirection.",
      },
      {
        question: "Can the one-past pointer a + n for int a[n] be dereferenced?",
        options: ["Yes","No","Only after free","Only for n=1"],
        correctIndex: 1,
        answer: "It may be formed for range checks but does not designate an array element.",
      },
      {
        question: "What does int *p[5] declare?",
        options: ["Pointer to array of five ints","Array of five pointers to int","Five ints and one pointer","Pointer to pointer"],
        correctIndex: 1,
        answer: "Array suffix binds more tightly than pointer declarator; p is an array of five int pointers.",
      },
      {
        question: "What does int (*p)[5] declare?",
        options: ["Array of five pointers","Pointer to an array of five ints","Pointer to five arrays","Function pointer"],
        correctIndex: 1,
        answer: "Parentheses make p a pointer before the array-of-five suffix applies.",
      },
      {
        question: "How are C function arguments passed?",
        options: ["Always by reference","By value, including pointer values","Arrays are copied in all calls","Only pointers are passed by value"],
        correctIndex: 1,
        answer: "C passes arguments by value; a copied pointer can still access its pointed-to object.",
      },
      {
        question: "Which function must not return the address of an automatic local variable?",
        options: ["Any function","A pointer-returning function","A void function only","A recursive function only"],
        correctIndex: 1,
        answer: "The local object lifetime ends at return, so its address would dangle.",
      },
      {
        question: "Which allocation function initializes all allocated bytes to zero?",
        options: ["malloc","calloc","realloc","free"],
        correctIndex: 1,
        answer: "calloc initializes allocated storage to all-bits-zero; that is not a universal semantic zero for every type.",
      },
      {
        question: "If realloc returns NULL for a nonzero request, what happens to the original allocation?",
        options: ["It is freed automatically","It remains allocated and valid","It is resized to zero","It becomes a static object"],
        correctIndex: 1,
        answer: "On failure the original block remains allocated, so keep its pointer until the temporary result is checked.",
      },
    ],
  },
];
