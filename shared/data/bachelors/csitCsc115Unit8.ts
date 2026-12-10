import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-10T00:00:00.000Z';

export const CSC115_UNIT8_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u8-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u8',
    unitNumber: 8,
    resourceType: 'notes',
    title: 'Unit 8 — Structure and Union: Complete Notes',
    summary: 'Complete beginner-friendly, syllabus-aligned notes for CSC115 Unit 8.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: "## Lesson Overview\n\n**Course:** CSC115 — C Programming (Semester 1)\n**Unit 8:** Structure and Union\n**Lecture time:** 5 hours\n\n### Learning outcomes\nAfter completing this unit, you can declare and initialize structures, process arrays of structures, pass structures to functions, use nested structures and pointers to structures, explain union storage, and distinguish structures from unions.\n\n## 1. Introduction to Structures\n\nA **structure** is a user-defined type that combines different member types under one name. A structure is useful for a student record, an employee record, a point, or a date.\n\n| Basis | Array | Structure |\n|---|---|---|\n| Member types | Normally one element type | May contain different types |\n| Access | Index, such as `a[i]` | Member name, such as `student.roll` |\n| Purpose | Collection of similar values | Group of related fields |\n\n## 2. Declaration and Initialization\n\n```c\nstruct Student\n{\n    int roll;\n    char name[30];\n    float marks;\n};\n```\n\nVariables and initialization:\n\n```c\nstruct Student s1;\nstruct Student s2 = {101, \"Aarav\", 82.5f};\nstruct Student s3 = {.roll = 103, .marks = 91.0f};\n```\n\nDesignated initializers are supported by C99 and later. The dot operator accesses a member of a structure variable: `s2.marks`.\n\n## 3. Array of Structures\n\n```c\nstruct Student students[3];\n```\n\nEach element is a complete structure. Use a loop for input, display, search or aggregate calculations.\n\n```c\nfor (int i = 0; i < n; i++)\n    printf(\"%d %s %.1f\\n\",\n           students[i].roll,\n           students[i].name,\n           students[i].marks);\n```\n\n## 4. Passing Structures to Functions\n\nPassing a structure by value creates a copy:\n\n```c\nvoid display(struct Student s)\n{\n    printf(\"%d %s %.1f\\n\", s.roll, s.name, s.marks);\n}\n```\n\nPassing a pointer permits modification:\n\n```c\nvoid addBonus(struct Student *s)\n{\n    s->marks += 5.0f;\n}\n```\n\nA structure can also be returned:\n```c\nstruct Student readStudent(void);\n```\n\n## 5. Passing an Array of Structures\n\nAn array parameter names a block of structure elements. Pass the size separately.\n\n```c\nvoid displayAll(const struct Student a[], int n)\n{\n    for (int i = 0; i < n; i++)\n        printf(\"%d %s %.1f\\n\", a[i].roll, a[i].name, a[i].marks);\n}\n```\n\nThe function can read `a[i].member` and modify `a[i]` if the parameter is not const.\n\n## 6. Nested Structures\n\nA structure member can itself be a structure:\n\n```c\nstruct Date\n{\n    int day, month, year;\n};\n\nstruct Employee\n{\n    int id;\n    struct Date joiningDate;\n};\n```\n\nFor `e.joiningDate.year`, first access the nested structure member and then the nested member.\n\n## 7. Union\n\nA union is a user-defined type whose members share the same storage area. `sizeof(union)` is at least enough for the largest member, plus implementation alignment requirements.\n\n```c\nunion Number\n{\n    int i;\n    float f;\n};\n```\n\nWriting one member replaces or overwrites the shared representation. Reading a member other than the last stored one may produce implementation-defined or unspecified behavior, especially for incompatible types. A tagged union should track which member contains a valid value.\n\n## 8. Pointer to Structure\n\n```c\nstruct Student s = {101, \"Aarav\", 82.5f};\nstruct Student *p = &s;\n```\n\nThe equivalent accesses are:\n\n- `p->roll`\n- `(*p).roll`\n\nUse the dot operator for a structure variable and the arrow operator for a structure pointer.\n\n## 9. Structure Versus Union\n\n| Basis | Structure | Union |\n|---|---|---|\n| Storage | Separate member storage (with possible padding) | Shared storage |\n| Size | Depends on members, padding and alignment | Depends mainly on largest member and alignment |\n| Member values | Members can hold values together | Only the last written interpretation is generally meaningful |\n| Initialization | Members can be initialized at declaration | Use a compatible initializer or set members one at a time |\n| Typical use | Records containing several fields | Alternating representations or a tagged value |\n\n`sizeof` is implementation-dependent. Do not assume universal byte sizes or that a union is smaller than every structure.\n\n## 10. typedef and Common Errors\n\n```c\ntypedef struct\n{\n    int roll;\n    char name[30];\n} Student;\n```\n\nNow `Student s1;` is valid.\n\nStructure sizes may include padding. Structure assignment is valid only when the operands have compatible structure types: `b = a;` copies every member where assignment is defined. Common errors include missing semicolons, using dot with pointers, using arrow with variables, reading out-of-bounds array elements and unsafe string copies.\n\n![Structure and union memory layout](/images/csit/csc115/unit8-structure-union.svg)\n",
  },
  {
    id: 'csit-2079-csc115-u8-supplied',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u8',
    unitNumber: 8,
    resourceType: 'solved_questions',
    title: 'Unit 8 — Supplied Questions: Fully Solved',
    summary: 'Complete solutions to the readable supplied questions for CSC115 Unit 8.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'The following supplied questions are presented in their original academic meaning and solved completely.',
    questions: [
      {
        question: "Question 1. What is a structure? Differentiate between structure and array.",
        answer: "**Answer:**\n\nA structure is a user-defined data type in C that groups variables of different data types under a single name.\n\nEach variable declared inside a structure is called a member or field.\n\n**General syntax:**\n\n```\nstruct structure_name\n{\n    data_type member1;\n    data_type member2;\n    data_type member3;\n};\n```\n\n**Example:**\n\n```\nstruct Student\n{\n    int rollno;\n    char name[50];\n    float marks;\n};\n```\n\nHere, `Student` is a structure containing three members:\n\n- `rollno` – Integer.\n- `name` – Character array.\n- `marks` – Float.\n\n**Example program:**\n\n```\n#include <stdio.h>\n\nstruct Student\n{\n    int rollno;\n    char name[50];\n    float marks;\n};\n\nint main()\n{\n    struct Student s1 = {1, \"Krishna\", 85.5f};\n\n    printf(\"Roll Number = %d\\n\", s1.rollno);\n    printf(\"Name = %s\\n\", s1.name);\n    printf(\"Marks = %.2f\", s1.marks);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nRoll Number = 1\nName = Krishna\nMarks = 85.50\n```\n\n### **Difference between structure and array**\n\n| Structure                                                                                     | Array                                                        |\n| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |\n| A structure is a user-defined data type.                                                      | An array is a derived data type.                             |\n| Can contain members of different data types.                                                  | Contains elements of the same data type.                     |\n| Each member has its own name.                                                                 | Elements are accessed using indices.                         |\n| Members are accessed using the dot operator.                                                  | Elements are accessed using array subscripts.                |\n| Structure members may have different sizes.                                                   | All array elements have the same element type and size.      |\n| Structure variables can be assigned and copied as whole objects of compatible structure type. | Arrays cannot be assigned to one another directly using `=`. |\n| Example: `struct Student s1;`                                                                 | Example: `int marks[5];`                                     |",
      },
      {
        question: "Question 2. What is a structure member? Explain the method of accessing members with an example.",
        answer: "**Answer:**\n\nStructure members are the variables declared inside a structure. They represent the individual attributes or properties of that structure.\n\nFor example:\n\n```\nstruct Employee\n{\n    int id;\n    char name[50];\n    float salary;\n};\n```\n\nHere:\n\n- `id` is a structure member.\n- `name` is a structure member.\n- `salary` is a structure member.\n\n### **Methods of accessing structure members**\n\nThere are two commonly used methods.\n\n**1. Using the dot (.) operator**\n\nThe dot operator is used to access structure members through a structure variable.\n\n**Syntax:**\n\n```\nstructure_variable.member_name;\n```\n\nExample:\n\n```\ns1.id = 101;\ns1.salary = 25000;\n```\n\n**2. Using the arrow (->) operator**\n\nThe arrow operator is used to access structure members through a pointer to a structure.\n\n**Syntax:**\n\n```\npointer_name->member_name;\n```\n\nExample:\n\n```\nptr->id = 101;\nptr->salary = 25000;\n```\n\nThe arrow expression:\n\n```\nptr->id\n```\n\nis equivalent to:\n\n```\n(*ptr).id\n```\n\n**Program:**\n\n```\n#include <stdio.h>\n\nstruct Student\n{\n    int rollno;\n    char name[50];\n    float marks;\n};\n\nint main()\n{\n    struct Student s1;\n    struct Student *ptr;\n\n    ptr = &s1;\n\n    printf(\"Enter roll number: \");\n    scanf(\"%d\", &s1.rollno);\n\n    printf(\"Enter name: \");\n    scanf(\"%49s\", s1.name);\n\n    printf(\"Enter marks: \");\n    scanf(\"%f\", &s1.marks);\n\n    printf(\"\\nUsing dot operator:\\n\");\n\n    printf(\"Roll Number = %d\\n\", s1.rollno);\n    printf(\"Name = %s\\n\", s1.name);\n    printf(\"Marks = %.2f\\n\", s1.marks);\n\n    printf(\"\\nUsing arrow operator:\\n\");\n\n    printf(\"Roll Number = %d\\n\", ptr->rollno);\n    printf(\"Name = %s\\n\", ptr->name);\n    printf(\"Marks = %.2f\\n\", ptr->marks);\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter roll number: 101\nEnter name: Krishna\nEnter marks: 85.5\n\nUsing dot operator:\nRoll Number = 101\nName = Krishna\nMarks = 85.50\n\nUsing arrow operator:\nRoll Number = 101\nName = Krishna\nMarks = 85.50\n```\n\n**Explanation:**\n\nThe program declares a structure variable `s1` and a structure pointer `ptr`.\n\nThe address of `s1` is assigned to `ptr`.\n\nThe dot operator accesses members through `s1`, while the arrow operator accesses the same members through `ptr`.",
      },
      {
        question: "Question 3. Explain nested structure with an example.",
        answer: "**Answer:**\n\nA nested structure is a structure declared as a member of another structure.\n\nIt allows us to organize related information into smaller groups within a larger structure.\n\nFor example, a student record may contain personal details and date of birth. The date of birth can be represented using another structure.\n\n**General syntax:**\n\n```\nstruct Structure1\n{\n    data_type member1;\n\n    struct Structure2\n    {\n        data_type member2;\n    } variable;\n};\n```\n\n**Example program:**\n\n```\n#include <stdio.h>\n\nstruct Date\n{\n    int day;\n    int month;\n    int year;\n};\n\nstruct Student\n{\n    int rollno;\n    char name[50];\n\n    struct Date dob;\n};\n\nint main()\n{\n    struct Student s1;\n\n    printf(\"Enter roll number: \");\n    scanf(\"%d\", &s1.rollno);\n\n    printf(\"Enter name: \");\n    scanf(\"%49s\", s1.name);\n\n    printf(\"Enter date of birth (day month year): \");\n    scanf(\"%d %d %d\",\n          &s1.dob.day,\n          &s1.dob.month,\n          &s1.dob.year);\n\n    printf(\"\\nStudent Information:\\n\");\n\n    printf(\"Roll Number = %d\\n\", s1.rollno);\n    printf(\"Name = %s\\n\", s1.name);\n\n    printf(\"Date of Birth = %02d-%02d-%d\",\n           s1.dob.day,\n           s1.dob.month,\n           s1.dob.year);\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter roll number: 101\nEnter name: Krishna\nEnter date of birth (day month year): 15 5 2006\n\nStudent Information:\nRoll Number = 101\nName = Krishna\nDate of Birth = 15-05-2006\n```\n\n**Explanation:**\n\nThe program defines two structures:\n\n- `Date` stores day, month and year.\n- `Student` stores roll number, name and a nested structure variable called `dob`.\n\nThe nested structure members are accessed using the dot operator twice.\n\nFor example:\n\n```\ns1.dob.day\n```\n\nHere:\n\n- `s1` is the structure variable.\n- `dob` is the nested structure member.\n- `day` is a member of the nested structure.",
      },
      {
        question: "Question 4. What do you mean by array of structure? Write a program that reads and displays rollno, name, sex and totalmarks of 10 students using array of structure.",
        answer: "**Answer:**\n\nAn array of structures is a collection of structure variables of the same structure type stored using a single array name.\n\nIt is useful when we need to store records of multiple individuals or objects.\n\nFor example, to store the information of 10 students, we can declare:\n\n```\nstruct Student students[10];\n```\n\nEach array element represents one student's complete record.\n\n**Program:**\n\n```\n#include <stdio.h>\n\nstruct Student\n{\n    int rollno;\n    char name[50];\n    char sex;\n    float totalmarks;\n};\n\nint main()\n{\n    struct Student s[10];\n    int i;\n\n    printf(\"Enter information of 10 students:\\n\");\n\n    for (i = 0; i < 10; i++)\n    {\n        printf(\"\\nStudent %d:\\n\", i + 1);\n\n        printf(\"Enter roll number: \");\n        scanf(\"%d\", &s[i].rollno);\n\n        printf(\"Enter name: \");\n        scanf(\"%49s\", s[i].name);\n\n        printf(\"Enter sex (M/F): \");\n        scanf(\" %c\", &s[i].sex);\n\n        printf(\"Enter total marks: \");\n        scanf(\"%f\", &s[i].totalmarks);\n    }\n\n    printf(\"\\n----- STUDENT RECORDS -----\\n\");\n\n    for (i = 0; i < 10; i++)\n    {\n        printf(\"\\nStudent %d\\n\", i + 1);\n\n        printf(\"Roll Number = %d\\n\", s[i].rollno);\n        printf(\"Name = %s\\n\", s[i].name);\n        printf(\"Sex = %c\\n\", s[i].sex);\n\n        printf(\"Total Marks = %.2f\\n\",\n               s[i].totalmarks);\n    }\n\n    return 0;\n}\n```\n\n**Sample Output (illustrative first and last records):**\n\n```\nEnter information of 10 students:\n\nStudent 1:\nEnter roll number: 101\nEnter name: Krishna\nEnter sex (M/F): M\nEnter total marks: 450\n\nStudent 2:\n...\n\nStudent 10:\nEnter roll number: 110\nEnter name: Ram\nEnter sex (M/F): M\nEnter total marks: 425\n\n----- STUDENT RECORDS -----\n\nStudent 1\nRoll Number = 101\nName = Krishna\nSex = M\nTotal Marks = 450.00\n\n...\n\nStudent 10\nRoll Number = 110\nName = Ram\nSex = M\nTotal Marks = 425.00\n```\n\n**Explanation:**\n\nThe structure `Student` contains four members:\n\n1. `rollno`\n2. `name`\n3. `sex`\n4. `totalmarks`\n\nThe array `s[10]` stores ten student records.\n\nThe first `for` loop reads the details of all ten students. The second loop displays their information.",
      },
      {
        question: "Question 5. How do you pass the structure variable to a function? Define a structure time bearing sec, min, hrs fields. Define a function to add two time t1, t2 and returns the time structure variable.",
        answer: "**Answer:**\n\nA structure variable can be passed to a function in two common ways:\n\n1. By passing the structure variable directly.\n2. By passing the address of the structure variable using a pointer.\n\nA function can also return a structure variable to the calling function.\n\nFor this question, we pass two structure variables to a function and return the resulting structure.\n\n### **Program to add two time values using a function**\n\n**Program:**\n\n```\n#include <stdio.h>\n\nstruct Time\n{\n    int hrs;\n    int min;\n    int sec;\n};\n\nstruct Time addTime(struct Time t1, struct Time t2)\n{\n    struct Time result;\n\n    result.sec = t1.sec + t2.sec;\n    result.min = t1.min + t2.min;\n    result.hrs = t1.hrs + t2.hrs;\n\n    /* Convert seconds into minutes */\n\n    result.min += result.sec / 60;\n    result.sec = result.sec % 60;\n\n    /* Convert minutes into hours */\n\n    result.hrs += result.min / 60;\n    result.min = result.min % 60;\n\n    return result;\n}\n\nint main()\n{\n    struct Time t1, t2, sum;\n\n    printf(\"Enter first time (hours minutes seconds): \");\n    scanf(\"%d %d %d\",\n          &t1.hrs, &t1.min, &t1.sec);\n\n    printf(\"Enter second time (hours minutes seconds): \");\n    scanf(\"%d %d %d\",\n          &t2.hrs, &t2.min, &t2.sec);\n\n    sum = addTime(t1, t2);\n\n    printf(\"\\nTotal Time:\\n\");\n\n    printf(\"%02d:%02d:%02d\",\n           sum.hrs, sum.min, sum.sec);\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter first time (hours minutes seconds): 2 45 50\nEnter second time (hours minutes seconds): 1 30 25\n\nTotal Time:\n04:16:15\n```\n\n**Explanation:**\n\nThe program defines a structure named `Time` containing hours, minutes and seconds.\n\nThe function:\n\n```\nstruct Time addTime(struct Time t1, struct Time t2)\n```\n\nreceives two structure variables and returns another structure variable.\n\nFirst, the seconds are added. Every 60 seconds is converted into one minute.\n\nSimilarly, every 60 minutes is converted into one hour.\n\nCalculation:\n\n\\\\[ 50+25=75\\text{ seconds} \\\\]\n\n\\\\[ 75=1\\text{ minute }15\\text{ seconds} \\\\]\n\nMinutes:\n\n\\\\[ 45+30+1=76 \\\\]\n\n\\\\[ 76=1\\text{ hour }16\\text{ minutes} \\\\]\n\nHours:\n\n\\\\[ 2+1+1=4 \\\\]\n\nTherefore:\n\n\\\\[ \\boxed{04:16:15} \\\\]\n\nThis program demonstrates passing structures as function arguments and returning a structure from a function.",
      },
      {
        question: "Question 6. Define pointer to structure. Write a program to explain the concept of pointer to structure.",
        answer: "**Answer:**\n\nA pointer to structure is a pointer variable that stores the memory address of a structure variable.\n\nIt allows us to access and modify structure members indirectly through their addresses.\n\n**Declaration syntax:**\n\n```\nstruct Student *ptr;\n```\n\n**Assigning the address:**\n\n```\nptr = &s1;\n```\n\n**Accessing members:**\n\n```\nptr->rollno;\n```\n\nThe arrow operator `->` is used to access structure members through a pointer.\n\nIt is equivalent to:\n\n```\n(*ptr).rollno;\n```\n\n**Program:**\n\n```\n#include <stdio.h>\n\nstruct Student\n{\n    int rollno;\n    char name[50];\n    float marks;\n};\n\nint main()\n{\n    struct Student s1;\n    struct Student *ptr;\n\n    ptr = &s1;\n\n    printf(\"Enter roll number: \");\n    scanf(\"%d\", &ptr->rollno);\n\n    printf(\"Enter name: \");\n    scanf(\"%49s\", ptr->name);\n\n    printf(\"Enter marks: \");\n    scanf(\"%f\", &ptr->marks);\n\n    printf(\"\\nStudent Details:\\n\");\n\n    printf(\"Roll Number = %d\\n\", ptr->rollno);\n    printf(\"Name = %s\\n\", ptr->name);\n    printf(\"Marks = %.2f\\n\", ptr->marks);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nEnter roll number: 101\nEnter name: Krishna\nEnter marks: 85.5\n\nStudent Details:\n\nRoll Number = 101\nName = Krishna\nMarks = 85.50\n```\n\n**Explanation:**\n\nThe structure variable `s1` is created first.\n\nThe structure pointer `ptr` stores the address of `s1`.\n\n```\nptr = &s1;\n```\n\nThe program accesses its members through the arrow operator.\n\n```\nptr->rollno\nptr->name\nptr->marks\n```\n\nThus, the structure pointer provides indirect access to the structure members.",
      },
      {
        question: "Question 7. Define a structure Employee with id, name, address, salary, post. Read the record of 20 employees using read(struct Employee) function. Display the records of all employees whose salary is greater than 20000.",
        answer: "**Answer:**\n\nA structure is used to store related information of an employee under a single structure variable.\n\nHere, the employee structure contains:\n\n- `id` – Employee identification number.\n- `name` – Employee name.\n- `address` – Employee address.\n- `salary` – Employee salary.\n- `post` – Employee designation.\n\nWe use a function named `read()` to read each employee's information.\n\n**Important implementation detail:** To modify the original employee record directly, the function receives a pointer to the structure: `struct Employee *e`. A function receiving only a structure copy cannot modify the original record unless it returns the modified structure.\n\n**Program:**\n\n```\n#include <stdio.h>\n#include <string.h>\n\nstruct Employee\n{\n    int id;\n    char name[50];\n    char address[100];\n    double salary;\n    char post[50];\n};\n\n/* Function to read employee information */\n\nvoid read(struct Employee *e)\n{\n    printf(\"Enter employee ID: \");\n    scanf(\"%d\", &e->id);\n    getchar();\n\n    printf(\"Enter employee name: \");\n    fgets(e->name, sizeof(e->name), stdin);\n    e->name[strcspn(e->name, \"\\n\")] = '\\0';\n\n    printf(\"Enter address: \");\n    fgets(e->address, sizeof(e->address), stdin);\n    e->address[strcspn(e->address, \"\\n\")] = '\\0';\n\n    printf(\"Enter salary: \");\n    scanf(\"%lf\", &e->salary);\n    getchar();\n\n    printf(\"Enter post: \");\n    fgets(e->post, sizeof(e->post), stdin);\n    e->post[strcspn(e->post, \"\\n\")] = '\\0';\n}\n\nint main()\n{\n    struct Employee e[20];\n    int i;\n\n    printf(\"Enter information of 20 employees:\\n\");\n\n    for (i = 0; i < 20; i++)\n    {\n        printf(\"\\nEmployee %d:\\n\", i + 1);\n\n        read(&e[i]);\n    }\n\n    printf(\"\\nEmployees having salary greater than 20000:\\n\");\n\n    for (i = 0; i < 20; i++)\n    {\n        if (e[i].salary > 20000)\n        {\n            printf(\"\\nID = %d\\n\", e[i].id);\n            printf(\"Name = %s\\n\", e[i].name);\n            printf(\"Address = %s\\n\", e[i].address);\n            printf(\"Salary = %.2lf\\n\", e[i].salary);\n            printf(\"Post = %s\\n\", e[i].post);\n        }\n    }\n\n    return 0;\n}\n```\n\n**Illustrative Output (selected records):**\n\n```\nEnter information of 20 employees:\n\nEmployee 1:\nEnter employee ID: 101\nEnter employee name: Ram Sharma\nEnter address: Kathmandu\nEnter salary: 25000\nEnter post: Manager\n\nEmployee 2:\nEnter employee ID: 102\nEnter employee name: Hari Shah\nEnter address: Lalitpur\nEnter salary: 18000\nEnter post: Assistant\n\n...\n\nEmployees having salary greater than 20000:\n\nID = 101\nName = Ram Sharma\nAddress = Kathmandu\nSalary = 25000.00\nPost = Manager\n\n...\n```\n\n**Explanation:**\n\nThe program declares an array of 20 employee structure variables.\n\nThe `read()` function receives the address of each employee record and reads its information.\n\nAfter all records have been entered, the program checks the salary of every employee using:\n\n```\nif (e[i].salary > 20000)\n```\n\nOnly employees whose salary is strictly greater than 20000 are displayed.",
      },
      {
        question: "Question 8. Write a program that reads the information of a person with pid, name, age and salary of N employees. Sort name alphabetically.",
        answer: "**Answer:**\n\nIn this program, a structure is used to store the identification number, name, age and salary of each employee.\n\nThe records are sorted alphabetically according to employee names using the `strcmp()` function.\n\nThe `strcpy()` function is used to exchange the names and other employee details during sorting.\n\n**Program:**\n\n```\n#include <stdio.h>\n#include <string.h>\n\nstruct Employee\n{\n    int pid;\n    char name[50];\n    int age;\n    double salary;\n};\n\nint main()\n{\n    struct Employee e[100], temp;\n    int n, i, j;\n\n    printf(\"Enter number of employees: \");\n    scanf(\"%d\", &n);\n\n    if (n < 1 || n > 100)\n    {\n        printf(\"Invalid number of employees.\");\n        return 1;\n    }\n\n    for (i = 0; i < n; i++)\n    {\n        printf(\"\\nEnter details of employee %d:\\n\", i + 1);\n\n        printf(\"Enter PID: \");\n        scanf(\"%d\", &e[i].pid);\n\n        printf(\"Enter name: \");\n        scanf(\"%49s\", e[i].name);\n\n        printf(\"Enter age: \");\n        scanf(\"%d\", &e[i].age);\n\n        printf(\"Enter salary: \");\n        scanf(\"%lf\", &e[i].salary);\n    }\n\n    /* Sorting employees by name */\n\n    for (i = 0; i < n - 1; i++)\n    {\n        for (j = 0; j < n - 1 - i; j++)\n        {\n            if (strcmp(e[j].name, e[j + 1].name) > 0)\n            {\n                temp = e[j];\n                e[j] = e[j + 1];\n                e[j + 1] = temp;\n            }\n        }\n    }\n\n    printf(\"\\nEmployees in alphabetical order:\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        printf(\"\\nPID = %d\\n\", e[i].pid);\n        printf(\"Name = %s\\n\", e[i].name);\n        printf(\"Age = %d\\n\", e[i].age);\n        printf(\"Salary = %.2lf\\n\", e[i].salary);\n    }\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter number of employees: 3\n\nEnter details of employee 1:\nEnter PID: 101\nEnter name: Krishna\nEnter age: 20\nEnter salary: 30000\n\nEnter details of employee 2:\nEnter PID: 102\nEnter name: Aman\nEnter age: 22\nEnter salary: 25000\n\nEnter details of employee 3:\nEnter PID: 103\nEnter name: Ram\nEnter age: 25\nEnter salary: 35000\n\nEmployees in alphabetical order:\n\nPID = 102\nName = Aman\nAge = 22\nSalary = 25000.00\n\nPID = 101\nName = Krishna\nAge = 20\nSalary = 30000.00\n\nPID = 103\nName = Ram\nAge = 25\nSalary = 35000.00\n```\n\n**Explanation:**\n\n1. The program defines an `Employee` structure.\n2. It reads the number of employees.\n3. It stores the employee records in an array of structures.\n4. Bubble Sort is used to arrange the records alphabetically.\n5. `strcmp()` compares adjacent employee names.\n6. If the first name is alphabetically greater, the complete structure records are exchanged.\n7. All records are displayed in alphabetical order.\n\n**Important:** The example reads single-word names. The sorting is case-sensitive because standard `strcmp()` compares character codes.",
      },
      {
        question: "Question 9. Define structure of students having data members name, address, marks in C-language and marks in IIT. Take data for n students in an array dynamically (using pointer) and find the total marks obtained.",
        answer: "**Answer:**\n\nDynamic memory allocation is the process of allocating memory during program execution according to the requirements of the program.\n\nIn C, dynamic memory allocation functions are provided by:\n\n```\n#include <stdlib.h>\n```\n\nThe `malloc()` function allocates a block of memory of the required size.\n\nIn this question, we use a pointer to dynamically allocate memory for `n` student structure records.\n\nEach student has:\n\n- Name.\n- Address.\n- Marks in C language.\n- Marks in IIT.\n- Total marks.\n\n**Program:**\n\n```\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nstruct Student\n{\n    char name[50];\n    char address[100];\n    float c_marks;\n    float iit_marks;\n    float total;\n};\n\nvoid readLine(char str[], int size)\n{\n    if (fgets(str, size, stdin) != NULL)\n    {\n        str[strcspn(str, \"\\n\")] = '\\0';\n    }\n}\n\nint main()\n{\n    struct Student *s;\n    int n, i;\n\n    printf(\"Enter number of students: \");\n    scanf(\"%d\", &n);\n\n    if (n < 1 || n > 1000)\n    {\n        printf(\"Invalid number of students.\");\n        return 1;\n    }\n\n    /* Dynamic memory allocation */\n\n    s = malloc(n * sizeof(struct Student));\n\n    if (s == NULL)\n    {\n        printf(\"Memory allocation failed.\");\n        return 1;\n    }\n\n    getchar();\n\n    for (i = 0; i < n; i++)\n    {\n        printf(\"\\nEnter details of student %d:\\n\", i + 1);\n\n        printf(\"Enter name: \");\n        readLine(s[i].name, sizeof(s[i].name));\n\n        printf(\"Enter address: \");\n        readLine(s[i].address, sizeof(s[i].address));\n\n        printf(\"Enter marks in C language: \");\n        scanf(\"%f\", &s[i].c_marks);\n\n        printf(\"Enter marks in IIT: \");\n        scanf(\"%f\", &s[i].iit_marks);\n\n        getchar();\n\n        s[i].total = s[i].c_marks + s[i].iit_marks;\n    }\n\n    printf(\"\\n----- STUDENT RESULT -----\\n\");\n\n    for (i = 0; i < n; i++)\n    {\n        printf(\"\\nName = %s\\n\", s[i].name);\n        printf(\"Address = %s\\n\", s[i].address);\n\n        printf(\"C Language Marks = %.2f\\n\",\n               s[i].c_marks);\n\n        printf(\"IIT Marks = %.2f\\n\",\n               s[i].iit_marks);\n\n        printf(\"Total Marks = %.2f\\n\",\n               s[i].total);\n    }\n\n    /* Release dynamically allocated memory */\n\n    free(s);\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```\nEnter number of students: 2\n\nEnter details of student 1:\nEnter name: Krishna Kumar\nEnter address: Lalitpur, Nepal\nEnter marks in C language: 85\nEnter marks in IIT: 90\n\nEnter details of student 2:\nEnter name: Ram Sharma\nEnter address: Kathmandu\nEnter marks in C language: 75\nEnter marks in IIT: 80\n\n----- STUDENT RESULT -----\n\nName = Krishna Kumar\nAddress = Lalitpur, Nepal\nC Language Marks = 85.00\nIIT Marks = 90.00\nTotal Marks = 175.00\n\nName = Ram Sharma\nAddress = Kathmandu\nC Language Marks = 75.00\nIIT Marks = 80.00\nTotal Marks = 155.00\n```\n\n**Explanation:**\n\nThe program declares a structure named `Student`.\n\nA pointer is declared:\n\n```\nstruct Student *s;\n```\n\nMemory is allocated dynamically using:\n\n```\ns = malloc(n * sizeof(struct Student));\n```\n\nThe pointer `s` provides access to the dynamically allocated array of student records.\n\nEach record is accessed using:\n\n```\ns[i].name\ns[i].address\ns[i].c_marks\ns[i].iit_marks\n```\n\nThe total is calculated using:\n\n\\\\[ Total=C\\text{ Language Marks}+IIT\\text{ Marks} \\\\]\n\nAfter processing all students, dynamically allocated memory is released using:\n\n```\nfree(s);\n```\n\n**Important:** `malloc()` does not automatically initialize the allocated memory. The program assigns values to the members before using them.",
      },
      {
        question: "Question 10. Differentiate between structure and union with suitable examples.",
        answer: "**Answer:**\n\nA structure and a union are both user-defined data types in C that allow different data types to be grouped under a single name.\n\nHowever, their memory allocation and data storage behaviour are different.\n\n### **A. Structure**\n\nA structure allocates storage for all its members as part of the same structure object.\n\nEach member has its own storage.\n\n**Example:**\n\n```\nstruct Data\n{\n    int a;\n    float b;\n    char c;\n};\n```\n\nThe structure can store values in all three members at the same time.\n\n### **B. Union**\n\nA union allows its different members to share the same memory area.\n\nIts members overlap in storage. Therefore, assigning a value to one member can overwrite the stored representation of another member.\n\n**Example:**\n\n```\nunion Data\n{\n    int a;\n    float b;\n    char c;\n};\n```\n\nThe size of a union is sufficient to store its largest member, with any alignment requirements.\n\n### **Program demonstrating structure and union**\n\n```\n#include <stdio.h>\n\nstruct StudentData\n{\n    int rollno;\n    float marks;\n    char grade;\n};\n\nunion StudentDataUnion\n{\n    int rollno;\n    float marks;\n    char grade;\n};\n\nint main()\n{\n    struct StudentData s;\n    union StudentDataUnion u;\n\n    /* Structure */\n\n    s.rollno = 101;\n    s.marks = 85.5f;\n    s.grade = 'A';\n\n    printf(\"STRUCTURE:\\n\");\n\n    printf(\"Roll Number = %d\\n\", s.rollno);\n    printf(\"Marks = %.2f\\n\", s.marks);\n    printf(\"Grade = %c\\n\", s.grade);\n\n    /* Union */\n\n    printf(\"\\nUNION:\\n\");\n\n    u.rollno = 101;\n    printf(\"Roll Number = %d\\n\", u.rollno);\n\n    u.marks = 85.5f;\n    printf(\"Marks = %.2f\\n\", u.marks);\n\n    u.grade = 'A';\n    printf(\"Grade = %c\\n\", u.grade);\n\n    return 0;\n}\n```\n\n**Output:**\n\n```\nSTRUCTURE:\nRoll Number = 101\nMarks = 85.50\nGrade = A\n\nUNION:\nRoll Number = 101\nMarks = 85.50\nGrade = A\n```\n\n**Explanation:**\n\nIn the structure, all three members have separate storage locations, so all their values remain available.\n\nIn the union, all three members share the same memory area. Each assignment changes the value represented by the shared storage.\n\nThe example prints each union member immediately after assigning it. It does not attempt to use previous member values after they have been overwritten.\n\n### **Differences between structure and union**\n\n| Structure                                                  | Union                                                                            |\n| ---------------------------------------------------------- | -------------------------------------------------------------------------------- |\n| Declared using the `struct` keyword.                       | Declared using the `union` keyword.                                              |\n| Members have separate storage within the object.           | Members share the same storage area.                                             |\n| Can hold valid values in all members simultaneously.       | Normally used to hold one member's value at a time.                              |\n| Its size is sufficient for all members, including padding. | Its size is sufficient for its largest member, including alignment requirements. |\n| Changing one member does not overwrite another member.     | Changing one member affects the shared representation.                           |\n| Useful for storing complete records.                       | Useful when alternative data representations share storage.                      |\n| Example: Student record.                                   | Example: A variable that may represent an integer or floating-point value.       |",
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u8-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u8',
    unitNumber: 8,
    resourceType: 'important_questions',
    title: 'Unit 8 — Additional Important Questions: Fully Solved',
    summary: 'Additional syllabus-oriented theory, programming, tracing, and application questions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'These supplementary questions follow the supplied question bank and cover the official syllabus topics.',
    questions: [
      {
        question: "1. Define a structure and explain its advantages.",
        answer: "A structure is a user-defined data type that groups related members, possibly of different types, under one name. It represents records naturally, keeps related fields together, supports functions and arrays, and improves program organization. Example: `struct Student { int roll; char name[30]; float marks; };`.",
      },
      {
        question: "2. Explain structure declaration and structure variable declaration with an example.",
        answer: "`struct Student { int roll; char name[30]; };` declares the structure tag and member types. `struct Student s1, s2;` declares variables of that type. The first declaration does not itself reserve storage for s1 or s2.",
      },
      {
        question: "3. Explain structure assignment.",
        answer: "For two structure objects of compatible type, assignment copies all applicable member values: `s2 = s1;`. Arrays inside a structure are copied member-by-member as part of the structure assignment, unlike assigning arrays directly.",
      },
      {
        question: "4. Write a program to pass a structure to a function and display it.",
        answer: "```c\n#include <stdio.h>\nstruct Student { int roll; float marks; };\nvoid display(struct Student s)\n{\n    printf(\"Roll = %d, Marks = %.1f\\n\", s.roll, s.marks);\n}\nint main(void)\n{\n    struct Student s = {101, 88.5f};\n    display(s);\n    return 0;\n}\n```\n**Output:** `Roll = 101, Marks = 88.5`\nThe parameter receives a copy.",
      },
      {
        question: "5. Demonstrate a pointer to a structure.",
        answer: "```c\n#include <stdio.h>\nstruct Point { int x; int y; };\nint main(void)\n{\n    struct Point p = {4, 7};\n    struct Point *ptr = &p;\n    ptr->x += 2;\n    printf(\"%d %d\\n\", (*ptr).x, ptr->y);\n    return 0;\n}\n```\n**Output:** `6 7`\n`ptr->x` is equivalent to `(*ptr).x`.",
      },
      {
        question: "6. Explain an array of structures and process it with a function.",
        answer: "An array of structures stores several records of the same structure type: `struct Student s[50];`. Each element is accessed as `s[i]`, and a member as `s[i].marks`. A function can receive `const struct Student s[], int n` and loop from 0 to n-1. The size must be passed separately.",
      },
      {
        question: "7. Write a program to find the average marks of an array of structures.",
        answer: "```c\n#include <stdio.h>\nstruct Student { char name[30]; float marks; };\nint main(void)\n{\n    struct Student s[] = {{\"Aarav\", 80.0f}, {\"Bina\", 90.0f}, {\"Chirag\", 70.0f}};\n    int n = sizeof(s) / sizeof(s[0]);\n    float sum = 0.0f;\n    for (int i = 0; i < n; i++) sum += s[i].marks;\n    printf(\"Average = %.2f\\n\", sum / n);\n    return 0;\n}\n```\n**Output:** `Average = 80.00`",
      },
      {
        question: "8. Compare structure and union memory behavior.",
        answer: "| Structure | Union |\n|---|---|\n| Every member has separate usable storage, subject to padding | Members share the same starting storage |\n| Size represents all members plus padding/alignment | Size is implementation-dependent and based on member requirements |\n| Members can hold values simultaneously | A written member overwrites the shared representation |\n| Suitable for complete records | Suitable for one representation selected from alternatives |\n\nReading through a union member other than the last stored member is not generally portable across all member combinations.",
      },
      {
        question: "9. Explain padding with an example limitation.",
        answer: "Padding is unused bytes inserted by a C implementation to align members on suitable addresses. A structure containing `char` and `int` can therefore have `sizeof` greater than the sum of `sizeof(char)` and `sizeof(int)`. Programs should use `sizeof(struct Type)`, not assume or manually hard-code an ABI-specific structure size.",
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u8-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u8',
    unitNumber: 8,
    resourceType: 'mcqs',
    title: 'Unit 8 — Multiple Choice Questions (MCQs)',
    summary: 'Final-unit practice MCQs with answers and explanations.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Select an option and check the answer after attempting each MCQ.',
    questions: [
      {
        question: "Which operator is used to access a member of a structure variable?",
        options: ["->",".","*","&"],
        correctIndex: 1,
        answer: "The dot operator accesses a member of a structure variable.",
      },
      {
        question: "Which operator is used with a pointer to a structure?",
        options: [".","->","::","#"],
        correctIndex: 1,
        answer: "The arrow operator combines pointer dereference and member access.",
      },
      {
        question: "What is the storage relationship of union members?",
        options: ["Separate storage","Shared storage","Stack only","Heap only"],
        correctIndex: 1,
        answer: "Union members share the same storage area.",
      },
      {
        question: "How is `(*ptr).marks` related to `ptr->marks`?",
        options: ["They are unrelated","They are equivalent for a valid structure pointer","One is invalid C","The arrow creates a copy"],
        correctIndex: 1,
        answer: "Both access the marks member of the structure pointed to by ptr.",
      },
      {
        question: "How are array elements of structures accessed?",
        options: ["a.members[i]","a[i].member","a->i.member","member(a[i])"],
        correctIndex: 1,
        answer: "a[i] selects an element and dot selects a member.",
      },
      {
        question: "What happens when a structure is passed by value?",
        options: ["It is passed by reference","A copy is passed","Its address is always passed","Only the first member is passed"],
        correctIndex: 1,
        answer: "A structure argument is evaluated and a copy is supplied to the parameter.",
      },
      {
        question: "Which declaration is valid for a structure pointer parameter?",
        options: ["void f(struct Student s)","void f(struct Student *s)","void f(struct Student &s)","void f(*struct Student s)"],
        correctIndex: 1,
        answer: "Pointer parameters use `struct Student *s` in standard C.",
      },
      {
        question: "What is a nested structure?",
        options: ["A structure inside another structure","A pointer loop","A union inside an array","A function inside a structure"],
        correctIndex: 0,
        answer: "A nested structure has a structure type as a member of another structure.",
      },
      {
        question: "Which statement about sizeof(union) is most accurate?",
        options: ["It is always exactly 1 byte","It is implementation-dependent and must accommodate the members","It is always equal to the structure sum","It is always 4 bytes"],
        correctIndex: 1,
        answer: "Union size depends on member sizes and implementation alignment/padding rules.",
      },
      {
        question: "Can one structure variable be assigned to another structure variable of the same type?",
        options: ["Yes, assignment copies member values","No, never","Only if no array members exist","Only for pointers"],
        correctIndex: 0,
        answer: "Compatible structure objects can be assigned using `=`.",
      },
      {
        question: "Which declaration creates a typedef name for a structure?",
        options: ["typedef struct { int id; } Student;","Student struct { int id; };","struct typedef Student { int id; };","typedef Student { int id; };"],
        correctIndex: 0,
        answer: "This typedef declares Student as the name of the anonymous structure type.",
      },
      {
        question: "Which access expression is valid for `struct Employee e[10];` element 3 and member id?",
        options: ["e.3.id","e[3].id","e[3]->id","*(e.id)[3]"],
        correctIndex: 1,
        answer: "Select element 3 with [3], then use dot for its member.",
      },
    ],
  },
];
