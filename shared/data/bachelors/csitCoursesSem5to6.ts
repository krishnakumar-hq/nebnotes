import { BachelorCourse } from '../../types/bachelors';

export const CSIT_COURSES_SEM_5_TO_6: BachelorCourse[] = [
  {
    "id": "csit-2079-csc325",
    "slug": "csc325-design-and-analysis-of-algorithms",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC325",
    "title": "Design and Analysis of Algorithms",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "This course introduces basic elements of the design and analysis of computer algorithms. Topics include asymptotic notations and analysis, divide and conquer strategy, greedy methods, dynamic programming, basic graph algorithms, NP-completeness, and approximation algorithms. For each topic, beside in-depth coverage, one or more representative problems and their algorithms shall be discussed.",
    "objectives": [
      " Analyze the asymptotic performance of algorithms.  Demonstrate a familiarity with major algorithm design techniques  Apply important algorithmic design paradigms and methods of analysis.  Solve simple to moderately difficult algorithmic problems arising in applications.  Able to demonstrate the hardness of simple NP-complete problems"
    ],
    "units": [
      {
        "id": "csit-2079-csc325-u1",
        "courseId": "csit-2079-csc325",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Foundation of Algorithm Analysis",
        "lectureHours": 4.0,
        "topics": [
          "1.1. Algorithm and its properties, RAM model, Time and Space Complexity, detailed analysis of algorithms (Like factorial algorithm), Concept of Aggregate Analysis",
          "1.2. Asymptotic Notations: Big-O, Big-Ω and Big-Ө Notations their Geometrical Interpretation and Examples.",
          "1.3. Recurrences: Recursive Algorithms and Recurrence Relations, Solving Recurrences (Recursion Tree Method, Substitution Method, Application of Masters Theorem)"
        ],
        "topicsRaw": "1.1. Algorithm and its properties, RAM model, Time and Space Complexity, detailed analysis of algorithms (Like factorial algorithm), Concept of Aggregate Analysis 1.2. Asymptotic Notations: Big-O, Big-Ω and Big-Ө Notations their Geometrical Interpretation and Examples. 1.3. Recurrences: Recursive Algorithms and Recurrence Relations, Solving Recurrences (Recursion Tree Method, Substitution Method, Application of Masters Theorem)"
      },
      {
        "id": "csit-2079-csc325-u2",
        "courseId": "csit-2079-csc325",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Iterative Algorithms",
        "lectureHours": 4.0,
        "topics": [
          "12.1. Basic Algorithms: Algorithm for GCD, Fibonacci Number and analysis of their time and space complexity",
          "12.2. Searching Algorithms: Sequential Search and its analysis",
          "12.3. Sorting Algorithms: Bubble, Selection, and Insertion Sort and their Analysis"
        ],
        "topicsRaw": "12.1. Basic Algorithms: Algorithm for GCD, Fibonacci Number and analysis of their time and space complexity 12.2. Searching Algorithms: Sequential Search and its analysis 12.3. Sorting Algorithms: Bubble, Selection, and Insertion Sort and their Analysis"
      },
      {
        "id": "csit-2079-csc325-u3",
        "courseId": "csit-2079-csc325",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Divide and Conquer Algorithms",
        "lectureHours": 8.0,
        "topics": [
          "13.1. Searching Algorithms: Binary Search, Min-Max Finding and their Analysis",
          "13.2. Sorting Algorithms: Merge Sort and Analysis, Quick Sort and Analysis (Best Case, Worst Case and Average Case), Heap Sort (Heapify, Build Heap and Heap Sort Algorithms and their Analysis), Randomized Quick sort and its Analysis",
          "13.3. Order Statistics: Selection in Expected Linear Time, Selection in Worst Case Linear Time and their Analysis."
        ],
        "topicsRaw": "13.1. Searching Algorithms: Binary Search, Min-Max Finding and their Analysis 13.2. Sorting Algorithms: Merge Sort and Analysis, Quick Sort and Analysis (Best Case, Worst Case and Average Case), Heap Sort (Heapify, Build Heap and Heap Sort Algorithms and their Analysis), Randomized Quick sort and its Analysis 13.3. Order Statistics: Selection in Expected Linear Time, Selection in Worst Case Linear Time and their Analysis."
      },
      {
        "id": "csit-2079-csc325-u4",
        "courseId": "csit-2079-csc325",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Greedy Algorithms",
        "lectureHours": 6.0,
        "topics": [
          "14.1.Optimization Problems and Optimal Solution, Introduction of Greedy Algorithms, Elements of Greedy Strategy. 14.2.Greedy Algorithms: Fractional Knapsack, Job sequencing with Deadlines, Kruskal’s Algorithm, Prims Algorithm, Dijkstra’s Algorithm and their Analysis 14.3.Huffman Coding: Purpose of Huffman Coding, Prefix Codes, Huffman Coding Algorithm and its Analysis"
        ],
        "topicsRaw": "14.1.Optimization Problems and Optimal Solution, Introduction of Greedy Algorithms, Elements of Greedy Strategy. 14.2.Greedy Algorithms: Fractional Knapsack, Job sequencing with Deadlines, Kruskal’s Algorithm, Prims Algorithm, Dijkstra’s Algorithm and their Analysis 14.3.Huffman Coding: Purpose of Huffman Coding, Prefix Codes, Huffman Coding Algorithm and its Analysis"
      },
      {
        "id": "csit-2079-csc325-u5",
        "courseId": "csit-2079-csc325",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Dynamic Programming",
        "lectureHours": 8.0,
        "topics": [
          "15.1.Greedy Algorithms vs Dynamic Programming, Recursion vs Dynamic Programming, Elements of DP Strategy 15.2.DP Algorithms: Matrix Chain Multiplication, String Editing, Zero-One Knapsack Problem, Floyd Warshall Algorithm, Travelling Salesman Problem and their Analysis. 15.3.Memoization Strategy, Dynamic Programming vs Memoization"
        ],
        "topicsRaw": "15.1.Greedy Algorithms vs Dynamic Programming, Recursion vs Dynamic Programming, Elements of DP Strategy 15.2.DP Algorithms: Matrix Chain Multiplication, String Editing, Zero-One Knapsack Problem, Floyd Warshall Algorithm, Travelling Salesman Problem and their Analysis. 15.3.Memoization Strategy, Dynamic Programming vs Memoization"
      },
      {
        "id": "csit-2079-csc325-u6",
        "courseId": "csit-2079-csc325",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Backtracking",
        "lectureHours": 5.0,
        "topics": [
          "16.1.Concept of Backtracking, Recursion vs Backtracking 16.2.Backtracking Algorithms: Subset-sum Problem, Zero-one Knapsack Problem, N-queen Problem and their Analysis."
        ],
        "topicsRaw": "16.1.Concept of Backtracking, Recursion vs Backtracking 16.2.Backtracking Algorithms: Subset-sum Problem, Zero-one Knapsack Problem, N-queen Problem and their Analysis."
      },
      {
        "id": "csit-2079-csc325-u7",
        "courseId": "csit-2079-csc325",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Number Theoretic Algorithms",
        "lectureHours": 5.0,
        "topics": [
          "7.1. Number Theoretic Notations, Euclid’s and Extended Euclid’s Algorithms and their Analysis.",
          "7.2. Solving Modular Linear Equations, Chinese Remainder Theorem, Primality Testing: Miller- Rabin Randomized Primality Test and their Analysis"
        ],
        "topicsRaw": "7.1. Number Theoretic Notations, Euclid’s and Extended Euclid’s Algorithms and their Analysis. 7.2. Solving Modular Linear Equations, Chinese Remainder Theorem, Primality Testing: Miller- Rabin Randomized Primality Test and their Analysis"
      },
      {
        "id": "csit-2079-csc325-u8",
        "courseId": "csit-2079-csc325",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "NP Completeness",
        "lectureHours": 5.0,
        "topics": [
          "8.1. Tractable and Intractable Problems, Concept of Polynomial Time and Super Polynomial Time Complexity",
          "8.2. Complexity Classes: P, NP, NP-Hard and NP-Complete",
          "8.3. NP Complete Problems, NP Completeness and Reducibility, Cooks Theorem, Proofs of NP Completeness (CNF-SAT, Vertex Cover and Subset Sum)",
          "8.4. Approximation Algorithms: Concept, Vertex Cover Problem, Subset Sum Problem"
        ],
        "topicsRaw": "8.1. Tractable and Intractable Problems, Concept of Polynomial Time and Super Polynomial Time Complexity 8.2. Complexity Classes: P, NP, NP-Hard and NP-Complete 8.3. NP Complete Problems, NP Completeness and Reducibility, Cooks Theorem, Proofs of NP Completeness (CNF-SAT, Vertex Cover and Subset Sum) 8.4. Approximation Algorithms: Concept, Vertex Cover Problem, Subset Sum Problem"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest and Clifford Stein, “Introduction to algorithms”, Third Edition.. The MIT Press,",
      "2. Ellis Horowitz, Sartaj Sahni, Sanguthevar Rajasekaran, “Computer Algorithms”, Second Edition, Silicon Press,",
      "3. Kleinberg, Jon, and Eva Tardos, “ Algorithm Design” , Addison-Wesley, First Edition, 2005"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 58-59",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "This course can be learnt in effective way only if we give focus is given in practical aspects of algorithms and techniques discussed in class. Therefore student should be able to implement the algorithms and analyze their behavior. Students should:  Implement comparison sorting algorithms and perform their empirical analysis.  Implement divide-and-conquer sorting algorithms and perform their empirical analysis.  Implement algorithms for order statistics and perform their empirical analysis.  Implement algorithms by using Greedy, DP and backtracking paradigm  Implement NP-complete problems and realize their hardness."
  },
  {
    "id": "csit-2079-csc326",
    "slug": "csc326-system-analysis-and-design",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC326",
    "title": "System Analysis and Design",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "This course familiarizes students with the concepts of information systems development including systems development life cycle, different approaches to systems development, project management, planning, analysis, design, implementation and maintenance. This course also covers some fundamental concepts of object oriented systems analysis and design.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of system analysis and design so that students will be able to develop information systems using different methodologies, tools, techniques, and approaches."
    ],
    "units": [
      {
        "id": "csit-2079-csc326-u1",
        "courseId": "csit-2079-csc326",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Foundations for Systems Development",
        "lectureHours": 10.0,
        "topics": [
          "1.1. The Systems Development Environment: Introduction; A Modern Approach to Systems Analysis and Design; Developing Information Systems and the Systems Development Life Cycle; The Heart of the Systems Development Process and Traditional Waterfall SDLC; CASE Tools",
          "1.2. Other Approaches: Prototyping; Spiral; Rapid Application Development; Introduction to Agile Development",
          "1.3. Managing the Information Systems Project: Introduction; Managing the Information Systems Project; Representing and Scheduling Project Plans; Using Project Management Software"
        ],
        "topicsRaw": "1.1. The Systems Development Environment: Introduction; A Modern Approach to Systems Analysis and Design; Developing Information Systems and the Systems Development Life Cycle; The Heart of the Systems Development Process and Traditional Waterfall SDLC; CASE Tools 1.2. Other Approaches: Prototyping; Spiral; Rapid Application Development; Introduction to Agile Development 1.3. Managing the Information Systems Project: Introduction; Managing the Information Systems Project; Representing and Scheduling Project Plans; Using Project Management Software"
      },
      {
        "id": "csit-2079-csc326-u2",
        "courseId": "csit-2079-csc326",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Planning",
        "lectureHours": 5.0,
        "topics": [
          "2.1. Identifying and Selecting Systems Development Projects: Introduction; Identifying and Selecting Systems Development Projects; Corporate and Information Systems Planning",
          "2.2. Initiating and Planning Systems Development Projects: Introduction; Initiating and Planning Systems Development Projects; Process of Initiating and Planning IS Development Projects, Assessing Project Feasibility; Building and Reviewing the Baseline Project Plan"
        ],
        "topicsRaw": "2.1. Identifying and Selecting Systems Development Projects: Introduction; Identifying and Selecting Systems Development Projects; Corporate and Information Systems Planning 2.2. Initiating and Planning Systems Development Projects: Introduction; Initiating and Planning Systems Development Projects; Process of Initiating and Planning IS Development Projects, Assessing Project Feasibility; Building and Reviewing the Baseline Project Plan"
      },
      {
        "id": "csit-2079-csc326-u3",
        "courseId": "csit-2079-csc326",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Analysis",
        "lectureHours": 13.0,
        "topics": [
          "3.1. Determining System Requirements: Introduction; Performing Requirements Determination; Traditional Methods for Determining Requirements; Contemporary Methods for Determining System Requirements; Radical Methods for Determining System Requirements",
          "3.2. Structuring System Process Requirements: Introduction; Process Modeling; Data Flow Diagrams; Modeling Logic with Decision Tables, Decision Trees, and Pseudocodes",
          "3.3. Structuring System Data Requirements: Introduction; Conceptual Data Modeling; Gathering Information for Conceptual Data Modeling; Introduction to E-R Modeling"
        ],
        "topicsRaw": "3.1. Determining System Requirements: Introduction; Performing Requirements Determination; Traditional Methods for Determining Requirements; Contemporary Methods for Determining System Requirements; Radical Methods for Determining System Requirements 3.2. Structuring System Process Requirements: Introduction; Process Modeling; Data Flow Diagrams; Modeling Logic with Decision Tables, Decision Trees, and Pseudocodes 3.3. Structuring System Data Requirements: Introduction; Conceptual Data Modeling; Gathering Information for Conceptual Data Modeling; Introduction to E-R Modeling"
      },
      {
        "id": "csit-2079-csc326-u4",
        "courseId": "csit-2079-csc326",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Design",
        "lectureHours": 7.0,
        "topics": [
          "4.1. Designing Databases: Introduction; Database Design; Relational Database Model; Normalization; Transforming E-R Diagrams Into Relations; Merging Relations; Physical File and Database Design; Designing Fields; Designing Physical Tables",
          "4.2. Designing Forms and Reports: Introduction; Designing Forms and Reports; Formatting Forms and Reports; Assessing Usability",
          "4.3. Designing Interfaces and Dialogues: Introduction; Designing Interfaces and Dialogues; Interaction Methods and Devices; Designing Interfaces; Designing Dialogues; Designing Interfaces and Dialogues in Graphical Environments"
        ],
        "topicsRaw": "4.1. Designing Databases: Introduction; Database Design; Relational Database Model; Normalization; Transforming E-R Diagrams Into Relations; Merging Relations; Physical File and Database Design; Designing Fields; Designing Physical Tables 4.2. Designing Forms and Reports: Introduction; Designing Forms and Reports; Formatting Forms and Reports; Assessing Usability 4.3. Designing Interfaces and Dialogues: Introduction; Designing Interfaces and Dialogues; Interaction Methods and Devices; Designing Interfaces; Designing Dialogues; Designing Interfaces and Dialogues in Graphical Environments"
      },
      {
        "id": "csit-2079-csc326-u5",
        "courseId": "csit-2079-csc326",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Implementation and Maintenance",
        "lectureHours": 4.0,
        "topics": [
          "5.1. System Implementation: Introduction, System Implementation, Software Application Testing, Installation, Documenting the System, Training and Supporting Users, Organizational Issues in Systems Implementation",
          "5.2. Maintaining Information Systems: Introduction, Maintaining Information Systems, Conducting Systems Maintenance"
        ],
        "topicsRaw": "5.1. System Implementation: Introduction, System Implementation, Software Application Testing, Installation, Documenting the System, Training and Supporting Users, Organizational Issues in Systems Implementation 5.2. Maintaining Information Systems: Introduction, Maintaining Information Systems, Conducting Systems Maintenance"
      },
      {
        "id": "csit-2079-csc326-u6",
        "courseId": "csit-2079-csc326",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Introduction to Object-Oriented Development",
        "lectureHours": 6.0,
        "topics": [
          "Basic Characteristics of Object-Oriented Systems",
          "Object-Oriented System Analysis and Design (OOSAD)",
          "Introduction to Unified Modeling Language, Structural and Behavioral Diagrams Laboratory / Project Work: In the practical session, students will learn to use project management, CASE, and modeling tools. They also prepare a project report that includes at least analysis, design, and implementation phases of system analysis and design. The project can be done in groups with at most four members in each group using any suitable database, programming, and interfacing technologies."
        ],
        "topicsRaw": "Basic Characteristics of Object-Oriented Systems; Object-Oriented System Analysis and Design (OOSAD); Introduction to Unified Modeling Language, Structural and Behavioral Diagrams Laboratory / Project Work: In the practical session, students will learn to use project management, CASE, and modeling tools. They also prepare a project report that includes at least analysis, design, and implementation phases of system analysis and design. The project can be done in groups with at most four members in each group using any suitable database, programming, and interfacing technologies."
      }
    ],
    "textBooks": [
      "Joseph S. Valacich and Joey F. George, Modern Systems Analysis and Design, 8th Edition, Pearson",
      "Alan Dennis, Barbara Haley Wixom, and David Tegarden, Systems Analysis and Design – An Object-Oriented Approach with UML, 5th Edition, Wiley"
    ],
    "referenceBooks": [
      "Kenneth E. Kendall and Julie E. Kendall, System Analysis and Design, 9th Edition, Pearson",
      "Jeffrey Whitten and Lonnie Bently, System Analysis and Design Methods, 7th Edition",
      "Scott Tilley and Harry J. Rosenblatt, System Analysis and Design, 11th Edition"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 60-61",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc327",
    "slug": "csc327-cryptography",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC327",
    "title": "Cryptography",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "The course introduces the underlying the principles and design of cryptosystems. The course covers the basics concepts of cryptography including: traditional ciphers, block ciphers, stream ciphers, public and private key cryptosystems. The course also includes the theory of hash functions, authentication systems, network security protocols and malicious logic.",
    "objectives": [
      "The objectives of this course are tofamiliarize the students with cryptography and its applications. The students will be able to develop basic understanding of cryptographic mechanisms."
    ],
    "units": [
      {
        "id": "csit-2079-csc327-u1",
        "courseId": "csit-2079-csc327",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction and Classical Ciphers",
        "lectureHours": 7.0,
        "topics": [
          "1.1. Security: Computer Security, Information Security, Network Security, CIA Triad, Cryptography, Cryptosystem, Cryptanalysis, Security Threats and Attacks, Security Services, Security Mechanisms",
          "1.2. Classical Cryptosystems: Substitution Techniques: Ceasar, Monoalphabetic, Playfair, Hill, Polyalphabetic ciphers, One-time pad Transposition Techniques: Rail Fence Cipher",
          "1.3. Modern Ciphers: Block vs. Stream Ciphers, Symmetric vs. Asymmetric Ciphers"
        ],
        "topicsRaw": "1.1. Security: Computer Security, Information Security, Network Security, CIA Triad, Cryptography, Cryptosystem, Cryptanalysis, Security Threats and Attacks, Security Services, Security Mechanisms 1.2. Classical Cryptosystems: Substitution Techniques: Ceasar, Monoalphabetic, Playfair, Hill, Polyalphabetic ciphers, One-time pad Transposition Techniques: Rail Fence Cipher 1.3. Modern Ciphers: Block vs. Stream Ciphers, Symmetric vs. Asymmetric Ciphers"
      },
      {
        "id": "csit-2079-csc327-u2",
        "courseId": "csit-2079-csc327",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Symmetric Ciphers",
        "lectureHours": 10.0,
        "topics": [
          "12.2. Data Encryption Standards (DES), Double DES, Triple DES",
          "12.3. Finite Fields: Groups Rings, Fields, Modular Arithmetic, Euclidean Algorithm, Galois Fields (GF(p) & GF(2n)), Polynomial Arithmetic",
          "12.4. International Data Encryption Standard (IDEA)",
          "12.5. Advanced Encryption Standards (AES) Cipher",
          "12.6. Modes of Block Cipher Encryptions (Electronic Code Book, Cipher Block Chaining, Cipher Feedback Mode, Output Feedback Mode, Counter Mode)"
        ],
        "topicsRaw": "12.1.Fiestel Cipher Structure, Substitution Permutation Network (SPN) 12.2. Data Encryption Standards (DES), Double DES, Triple DES 12.3. Finite Fields: Groups Rings, Fields, Modular Arithmetic, Euclidean Algorithm, Galois Fields (GF(p) & GF(2n)), Polynomial Arithmetic 12.4. International Data Encryption Standard (IDEA) 12.5. Advanced Encryption Standards (AES) Cipher 12.6. Modes of Block Cipher Encryptions (Electronic Code Book, Cipher Block Chaining, Cipher Feedback Mode, Output Feedback Mode, Counter Mode)"
      },
      {
        "id": "csit-2079-csc327-u3",
        "courseId": "csit-2079-csc327",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Asymmetric Ciphers",
        "lectureHours": 8.0,
        "topics": [
          "13.2. Public Key Cryptosystems, Applications of Public Key Cryptosystems",
          "13.3. Distribution of public key, Distribution of secret key by using public key cryptography, Diffie- Helman Key Exchange, Man-in-the-Middle Attack",
          "13.4. RSA Algorithm",
          "13.5. Elgamal Cryptographic System"
        ],
        "topicsRaw": "13.1.Number Theory: Prime Numbers, Fermat’s Theorem, Euler’s Theorem, Primality Testing, Miller-Rabin Algorithm, Extended Euclidean Theorem, Discrete Logarithms 13.2. Public Key Cryptosystems, Applications of Public Key Cryptosystems 13.3. Distribution of public key, Distribution of secret key by using public key cryptography, Diffie- Helman Key Exchange, Man-in-the-Middle Attack 13.4. RSA Algorithm 13.5. Elgamal Cryptographic System"
      },
      {
        "id": "csit-2079-csc327-u4",
        "courseId": "csit-2079-csc327",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Cryptographic Hash Functions and Digital Signatures",
        "lectureHours": 8.0,
        "topics": [
          "14.2. Hash Functions, Properties of Hash functions, Applications of Hash Functions",
          "14.3. Message Digests: MD4 and MD5",
          "14.4. Secure Hash Algorithms: SHA-1 and SHA-2",
          "14.5. Digital Signatures: Direct Digital Signatures, Arbitrated Digital Signature",
          "14.6. Digital Signature Standard: The DSS Approach, Digital Signature Algorithm",
          "14.7. Digital Signature Standard: The RSA Approach"
        ],
        "topicsRaw": "14.1.Message Authentication, Message Authentication Functions, Message Authentication Codes 14.2. Hash Functions, Properties of Hash functions, Applications of Hash Functions 14.3. Message Digests: MD4 and MD5 14.4. Secure Hash Algorithms: SHA-1 and SHA-2 14.5. Digital Signatures: Direct Digital Signatures, Arbitrated Digital Signature 14.6. Digital Signature Standard: The DSS Approach, Digital Signature Algorithm 14.7. Digital Signature Standard: The RSA Approach"
      },
      {
        "id": "csit-2079-csc327-u5",
        "courseId": "csit-2079-csc327",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Authentication",
        "lectureHours": 3.0,
        "topics": [
          "15.2. Password Based Authentication, Dictionary Attacks,",
          "15.3. Challenge Response System,",
          "15.4. Biometric System",
          "15.5. Needham-Schroeder Scheme, Kerberos Protocol"
        ],
        "topicsRaw": "15.1.Authentication System, 15.2. Password Based Authentication, Dictionary Attacks, 15.3. Challenge Response System, 15.4. Biometric System 15.5. Needham-Schroeder Scheme, Kerberos Protocol"
      },
      {
        "id": "csit-2079-csc327-u6",
        "courseId": "csit-2079-csc327",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Network Security and Public Key Infrastructure",
        "lectureHours": 6.0,
        "topics": [
          "16.1. Overview of Network Security",
          "16.2. Digital Certificates and X.509 certificates, Certificate Life Cycle Management",
          "16.3. PKI trust models, PKIX",
          "16.4. Email Security: Pretty Good Privacy (PGP)",
          "16.5. Secure Socket Layer (SSL) and Transport Layer Security (TLS)",
          "16.6. IP Security (IPSec)",
          "16.7. Firewalls and their types"
        ],
        "topicsRaw": "16.1. Overview of Network Security 16.2. Digital Certificates and X.509 certificates, Certificate Life Cycle Management 16.3. PKI trust models, PKIX 16.4. Email Security: Pretty Good Privacy (PGP) 16.5. Secure Socket Layer (SSL) and Transport Layer Security (TLS) 16.6. IP Security (IPSec) 16.7. Firewalls and their types"
      },
      {
        "id": "csit-2079-csc327-u7",
        "courseId": "csit-2079-csc327",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Malicious Logic",
        "lectureHours": 3.0,
        "topics": [
          "7.1. Malicious Logic, Types of Malicious Logic: Virus, Worm, Trojan Horse, Zombies, Denial of Service Attacks,",
          "7.2. Intrusion, Intruders and their types, Intrusion Detection System"
        ],
        "topicsRaw": "7.1. Malicious Logic, Types of Malicious Logic: Virus, Worm, Trojan Horse, Zombies, Denial of Service Attacks, 7.2. Intrusion, Intruders and their types, Intrusion Detection System"
      }
    ],
    "textBooks": [
      "W. Stallings, Cryptography and Network Security , Pearson Education."
    ],
    "referenceBooks": [
      "William Stallings, Network Security, Principles and Practice.",
      "Matt Bishop, Computer Security, Art and Science .",
      "Mark Stamp, Information Security: Principles and Practices.",
      "Bruce Schneier, Applied Cryptography.",
      "Douglas. R. Stinson. Cryptography: Theory and Practice.",
      "B. A. Forouzan, Cryptography & Network Security , Tata Mc Graw Hill."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 62-63",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes implementing and simulating the concepts of cryptographic algorithms, hash functions, digital signatures, network security protocols and malicious logic. Students are free to use any of the language and platform as per the skills."
  },
  {
    "id": "csit-2079-csc328",
    "slug": "csc328-simulation-and-modeling",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC328",
    "title": "Simulation and Modeling",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "The syllabus consists of introduction to system, modeling and simulation of different types of systems. It includes the modeling of systems, its validation, verification and analysis of simulation output. It comprises the concept of queuing theory, random number generation as well as study of some simulation languages.",
    "objectives": [
      "To make students understand the concept of simulation and modeling of real time systems."
    ],
    "units": [
      {
        "id": "csit-2079-csc328-u1",
        "courseId": "csit-2079-csc328",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Simulation",
        "lectureHours": 6.0,
        "topics": [
          "System and System Environment, Components of System, Discrete and Continuous System, System Simulation, Model of a System, Types of Model, Use of Differential and Partial differential equations in Modeling, Advantages, Disadvantages and Limitations of Simulation, Application Areas, Phases in Simulation Study"
        ],
        "topicsRaw": "System and System Environment, Components of System, Discrete and Continuous System, System Simulation, Model of a System, Types of Model, Use of Differential and Partial differential equations in Modeling, Advantages, Disadvantages and Limitations of Simulation, Application Areas, Phases in Simulation Study"
      },
      {
        "id": "csit-2079-csc328-u2",
        "courseId": "csit-2079-csc328",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Simulation of Continuous and Discrete System",
        "lectureHours": 7.0,
        "topics": [
          "Continuous System Models, Analog Computer, Analog Methods, Hybrid Simulation, Digital- Analog Simulators, Feedback Systems Discrete Event Simulation, Representation of time, Simulation Clock and Time Management, Models of Arrival Processes - Poisson Processes, Non-stationary Poisson Processes, Batch Arrivals",
          "Gathering statistics, Probability and Monte Carlo Simulation"
        ],
        "topicsRaw": "Continuous System Models, Analog Computer, Analog Methods, Hybrid Simulation, Digital- Analog Simulators, Feedback Systems Discrete Event Simulation, Representation of time, Simulation Clock and Time Management, Models of Arrival Processes - Poisson Processes, Non-stationary Poisson Processes, Batch Arrivals; Gathering statistics, Probability and Monte Carlo Simulation"
      },
      {
        "id": "csit-2079-csc328-u3",
        "courseId": "csit-2079-csc328",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Queuing System",
        "lectureHours": 6.0,
        "topics": [
          "Characteristics and Structure of Basic Queuing System, Models of Queuing System, Queuing notation, Single server and Multiple server Queueing Systems, Measurement of Queueing System Performance, Elementary idea about networks of Queuing with particular emphasis to computer system, Applications of queuing system"
        ],
        "topicsRaw": "Characteristics and Structure of Basic Queuing System, Models of Queuing System, Queuing notation, Single server and Multiple server Queueing Systems, Measurement of Queueing System Performance, Elementary idea about networks of Queuing with particular emphasis to computer system, Applications of queuing system"
      },
      {
        "id": "csit-2079-csc328-u4",
        "courseId": "csit-2079-csc328",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Markov Chains",
        "lectureHours": 2.0,
        "topics": [
          "Features, Process Examples, Applications"
        ],
        "topicsRaw": "Features, Process Examples, Applications"
      },
      {
        "id": "csit-2079-csc328-u5",
        "courseId": "csit-2079-csc328",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Random Numbers",
        "lectureHours": 7.0,
        "topics": [
          "Random Numbers and its properties, Pseudo Random Numbers, Methods of generation of Random Number, Tests for Randomness - Uniformity and independence, Random Variate Generation"
        ],
        "topicsRaw": "Random Numbers and its properties, Pseudo Random Numbers, Methods of generation of Random Number, Tests for Randomness - Uniformity and independence, Random Variate Generation"
      },
      {
        "id": "csit-2079-csc328-u6",
        "courseId": "csit-2079-csc328",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Verification and Validation",
        "lectureHours": 4.0,
        "topics": [
          "Design of Simulation Models, Verification of Simulation Models, Calibration and Validation of the models, Three-Step Approach for Validation of Simulation Models, Accreditation of Models"
        ],
        "topicsRaw": "Design of Simulation Models, Verification of Simulation Models, Calibration and Validation of the models, Three-Step Approach for Validation of Simulation Models, Accreditation of Models"
      },
      {
        "id": "csit-2079-csc328-u7",
        "courseId": "csit-2079-csc328",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Analysis of Simulation Output",
        "lectureHours": 4.0,
        "topics": [
          "Conﬁdence Intervals and Hypothesis Testing, Estimation Methods, Simulation run statistics, Replication of runs, Elimination of initial bias"
        ],
        "topicsRaw": "Conﬁdence Intervals and Hypothesis Testing, Estimation Methods, Simulation run statistics, Replication of runs, Elimination of initial bias"
      },
      {
        "id": "csit-2079-csc328-u8",
        "courseId": "csit-2079-csc328",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Simulation of Computer Systems",
        "lectureHours": 9.0,
        "topics": [
          "Simulation Tools, Simulation Languages: GPSS, Case Studies of different types of Simulation Models and Construction of sample mathematical models"
        ],
        "topicsRaw": "Simulation Tools, Simulation Languages: GPSS, Case Studies of different types of Simulation Models and Construction of sample mathematical models"
      }
    ],
    "textBooks": [
      "Jerry Banks, John S. Carson, Barry L. Nelson, David M. Nicole, “Discrete Event system simulation”, 5th Edition, Pearson Education"
    ],
    "referenceBooks": [
      "Geoffrey Gordon: System Simulation",
      "Law, \"Simulation Modeling and Analysis\", 5th Edition, McGraw-Hill"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 64-65",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Practical should include the simulation of some real time systems (continuous and discrete event systems), Queuing Systems, Random Number generations as well as study of Simulation Tools and Language"
  },
  {
    "id": "csit-2079-csc329",
    "slug": "csc329-web-technology",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC329",
    "title": "Web Technology",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "This course covers the fundamental concepts of HTML, CSS, JavaScript, XML, and PHP.",
    "objectives": [
      "The main objective of this course is to provide basic knowledge of web design using HTML and CSS, client side scripting using JavaScript, handling web data using XML and server side scripting using PHP."
    ],
    "units": [
      {
        "id": "csit-2079-csc329-u1",
        "courseId": "csit-2079-csc329",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 3.0,
        "topics": [
          "Web Basics: Internet, Intranet, WWW, Static and Dynamic Web Page",
          "Web Clients",
          "Web Servers",
          "Client Server Architecture: Single Tier, Two-Tier, Multi-Tier",
          "HTTP: HTTP Request and Response",
          "URL, Client Side Scripting, Server Side Scripting, Web 1.0, Web 2.0"
        ],
        "topicsRaw": "Web Basics: Internet, Intranet, WWW, Static and Dynamic Web Page; Web Clients; Web Servers; Client Server Architecture: Single Tier, Two-Tier, Multi-Tier; HTTP: HTTP Request and Response; URL, Client Side Scripting, Server Side Scripting, Web 1.0, Web 2.0"
      },
      {
        "id": "csit-2079-csc329-u2",
        "courseId": "csit-2079-csc329",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Hyper Text Markup Language",
        "lectureHours": 10.0,
        "topics": [
          "Introduction to HTML",
          "Elements of HTML Document",
          "HTML Elements and HTML Attributes, Headings, Paragraph, Division, Formating: b, i, small, sup, sub",
          "Spacing: Pre, Br",
          "Formatting Text Phrases: span, strong, tt",
          "Image element",
          "Anchors",
          "Lists: Ordered and Unordered and Definition",
          "Tables",
          "Frames",
          "Forms: Form Elements, ID attributes, Class Attributes of HTML Elements",
          "Meta Tag, Audio, Video, Canvas, Main, Section, Article, Header, Footer, Aside, Nav, Figure Tags",
          "HTML Events: Window Events, Form Element Events, Keyboard Events, Mouse Events"
        ],
        "topicsRaw": "Introduction to HTML; Elements of HTML Document; HTML Elements and HTML Attributes, Headings, Paragraph, Division, Formating: b, i, small, sup, sub; Spacing: Pre, Br; Formatting Text Phrases: span, strong, tt; Image element; Anchors; Lists: Ordered and Unordered and Definition; Tables; Frames; Forms: Form Elements, ID attributes, Class Attributes of HTML Elements; Meta Tag, Audio, Video, Canvas, Main, Section, Article, Header, Footer, Aside, Nav, Figure Tags; HTML Events: Window Events, Form Element Events, Keyboard Events, Mouse Events"
      },
      {
        "id": "csit-2079-csc329-u3",
        "courseId": "csit-2079-csc329",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Cascading Style Sheets",
        "lectureHours": 8.0,
        "topics": [
          "Introduction",
          "Cascadding Style Sheets (CSS)",
          "CSS Syntax",
          "Inserting CSS: Inline, Internal, External, ID and Class Selectors",
          "Colors",
          "Backgrounds",
          "Borders",
          "Text",
          "Font",
          "List",
          "Table",
          "CSS Box Model",
          "Normal Flow Box Layout: Basic Box Layout, Display Property, Padding, Margin",
          "Positioning: Relative, Float, Absolute",
          "CSS3 Borders, Box Shadows, Text Effects and shadow",
          "Basics of Responsive Web Designs",
          "Media Queries, Introduction to Bootstrap"
        ],
        "topicsRaw": "Introduction; Cascadding Style Sheets (CSS); CSS Syntax; Inserting CSS: Inline, Internal, External, ID and Class Selectors; Colors; Backgrounds; Borders; Text; Font; List; Table; CSS Box Model; Normal Flow Box Layout: Basic Box Layout, Display Property, Padding, Margin; Positioning: Relative, Float, Absolute; CSS3 Borders, Box Shadows, Text Effects and shadow; Basics of Responsive Web Designs; Media Queries, Introduction to Bootstrap"
      },
      {
        "id": "csit-2079-csc329-u4",
        "courseId": "csit-2079-csc329",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Client Side Scripting with JavaScript",
        "lectureHours": 9.0,
        "topics": [
          "Structure of JavaScript Program",
          "Variables and Data Types",
          "Statements: Expression, Keyword, Block",
          "Operators",
          "Flow Controls, Looping, Functions",
          "Popup Boxes: Alert, Confirm, Prompt",
          "Objects and properties",
          "Constructors",
          "Arrays",
          "Built-in Objects: Window, String, Number, Boolean, Date, Math, RegExp, Form, DOM",
          "User Defined Objects",
          "Event Handling and Form Validation, Error Handling, Handling Cookies, jQuery Syntax",
          "jQuery Selectors, Events and Effects",
          "Introduction to JSON"
        ],
        "topicsRaw": "Structure of JavaScript Program; Variables and Data Types; Statements: Expression, Keyword, Block; Operators; Flow Controls, Looping, Functions; Popup Boxes: Alert, Confirm, Prompt; Objects and properties; Constructors; Arrays; Built-in Objects: Window, String, Number, Boolean, Date, Math, RegExp, Form, DOM; User Defined Objects; Event Handling and Form Validation, Error Handling, Handling Cookies, jQuery Syntax; jQuery Selectors, Events and Effects; Introduction to JSON"
      },
      {
        "id": "csit-2079-csc329-u5",
        "courseId": "csit-2079-csc329",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "AJAX and XML",
        "lectureHours": 7.0,
        "topics": [
          "Basics of AJAX",
          "Introduction to XML and its Application",
          "Syntax Rules for creating XML document",
          "XML Elements",
          "XML Attributes",
          "XML Tree",
          "XML Namespace",
          "XML schema languages: Document Type Definition(DTD), XML Schema Definition (XSD)",
          "XSD Simple Types, XSD Attributes",
          "XSD Complex Types",
          "XML Style Sheets (XSLT), XQuery"
        ],
        "topicsRaw": "Basics of AJAX; Introduction to XML and its Application; Syntax Rules for creating XML document; XML Elements; XML Attributes; XML Tree; XML Namespace; XML schema languages: Document Type Definition(DTD), XML Schema Definition (XSD); XSD Simple Types, XSD Attributes; XSD Complex Types; XML Style Sheets (XSLT), XQuery"
      },
      {
        "id": "csit-2079-csc329-u6",
        "courseId": "csit-2079-csc329",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Server Side Scripting using PHP",
        "lectureHours": 8.0,
        "topics": [
          "PHP Syntax, Variables, Data Types , Strings, Constants, Operators, Control structure, Functions, Array, Creating Class and Objects, PHP Forms, Accessing Form Elements, Form Validation, Events, Cookies and Sessions, Working with PHP and MySQL, Connecting to Database, Creating, Selecting, Deleting, Updating Records in a table, Inserting Multiple Data, Introduction to CodeIgniter, Laravel, Wordpress etc."
        ],
        "topicsRaw": "PHP Syntax, Variables, Data Types , Strings, Constants, Operators, Control structure, Functions, Array, Creating Class and Objects, PHP Forms, Accessing Form Elements, Form Validation, Events, Cookies and Sessions, Working with PHP and MySQL, Connecting to Database, Creating, Selecting, Deleting, Updating Records in a table, Inserting Multiple Data, Introduction to CodeIgniter, Laravel, Wordpress etc."
      }
    ],
    "textBooks": [
      "Web Design with HTML, CSS, JavaScript and jQuery Set, Jon Duckett, John Wiley & Sons",
      "Web Technologies: A Computer Science Perspective, Jeffrey C. Jackson , Pearson Prentice Hall",
      "Learning PHP, MySQL & JavaScript: with jQuery, CSS & HTML5, Robin Nixon, O’Reilly",
      "PHP & MySQL: Server-side Web Development, Jon Ducket, Wiley"
    ],
    "referenceBooks": [
      "HTML5 and CSS3 for the Real World”, Estelle Weyl, Louis Lazaris, Alexis Goldstein, Sitepoint",
      "HTML & CSS: Design and Build Websites, Jon Duckett, John Wiley & Sons",
      "Dynamic Web Programming and HTML5, Paul S. Wang, CRC Press",
      "HTML5 Programming with JavaScript for Dummies, John Paul Mueller",
      "JavaScript and JQuery: Interactive Front-end Web Development, Jon Duckett, Wiley",
      "The Complete Reference: HTML and CSS, Thomas A. Powell, Mc Graw Hill",
      "JavaScript: The Web Technologies Series, Don Gosseli, Course Technology Cengage Learning",
      "Web Technologies: HTML, JAVASCRIPT, PHP, JAVA, JSP, ASP.NET, XML and AJAX, Black Book, Dreamtech Press",
      "An Introduction to XML and Web Technologies, Anders Møller and Michael I. Schwartzbach, Addison-Wesley",
      "PHP and MySQL Web Development, Luke Welling, Addison Wesley",
      "www.w3schools.com"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 66-67",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes creating web pages and applications with using HTML, CSS, JavaScript, XML, and PHP. Students have to prepare a web based application, using above mentioned technologies, as a project work."
  },
  {
    "id": "csit-2079-csc330",
    "slug": "csc330-multimedia-computing",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC330",
    "title": "Multimedia Computing",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course familiarizes students with the concepts of multimedia computing including sound, image, video, animations, data compression, and multimedia applications.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of multimedia computing and their applications."
    ],
    "units": [
      {
        "id": "csit-2079-csc330-u1",
        "courseId": "csit-2079-csc330",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 5.0,
        "topics": [
          "Global Structure of Multimedia",
          "Multimedia Application",
          "Medium",
          "Multimedia System and Properties",
          "Characteristics of a Multimedia System",
          "Challenges for Multimedia Systems",
          "Components of a Multimedia System"
        ],
        "topicsRaw": "Global Structure of Multimedia; Multimedia Application; Medium; Multimedia System and Properties; Characteristics of a Multimedia System; Challenges for Multimedia Systems; Components of a Multimedia System"
      },
      {
        "id": "csit-2079-csc330-u2",
        "courseId": "csit-2079-csc330",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Sound /Audio System",
        "lectureHours": 6.0,
        "topics": [
          "Concepts of Sound System",
          "Music and Speech",
          "Speech Generation",
          "Speech Analysis",
          "Speech Transmission"
        ],
        "topicsRaw": "Concepts of Sound System; Music and Speech; Speech Generation; Speech Analysis; Speech Transmission"
      },
      {
        "id": "csit-2079-csc330-u3",
        "courseId": "csit-2079-csc330",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Images and Graphics",
        "lectureHours": 5.0,
        "topics": [
          "Digital Image Representation",
          "Image and graphics Format",
          "Image Synthesis, analysis and Transmission"
        ],
        "topicsRaw": "Digital Image Representation; Image and graphics Format; Image Synthesis, analysis and Transmission"
      },
      {
        "id": "csit-2079-csc330-u4",
        "courseId": "csit-2079-csc330",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Video and Animation",
        "lectureHours": 6.0,
        "topics": [
          "Video Signal Representation",
          "Computer Video Format",
          "Computer-Based animation",
          "Animation Language",
          "Methods of Controlling Animation",
          "Display of Animation",
          "Transmission of Animation"
        ],
        "topicsRaw": "Video Signal Representation; Computer Video Format; Computer-Based animation; Animation Language; Methods of Controlling Animation; Display of Animation; Transmission of Animation"
      },
      {
        "id": "csit-2079-csc330-u5",
        "courseId": "csit-2079-csc330",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Data Compression",
        "lectureHours": 8.0,
        "topics": [
          "Storage Space",
          "Coding Requirements",
          "Source, Entropy and Hybrid Coding",
          "Lossy Sequential DCT- based Mode",
          "Expanded Lossy DCT-based Mode",
          "JPEG and MPEG"
        ],
        "topicsRaw": "Storage Space; Coding Requirements; Source, Entropy and Hybrid Coding; Lossy Sequential DCT- based Mode; Expanded Lossy DCT-based Mode; JPEG and MPEG"
      },
      {
        "id": "csit-2079-csc330-u7",
        "courseId": "csit-2079-csc330",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "User Interfaces",
        "lectureHours": 5.0,
        "topics": [
          "Basic Design Issues",
          "Video and Audio at the User Interface",
          "User- friendliness as the Primary Goal"
        ],
        "topicsRaw": "Basic Design Issues; Video and Audio at the User Interface; User- friendliness as the Primary Goal"
      },
      {
        "id": "csit-2079-csc330-u8",
        "courseId": "csit-2079-csc330",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Abstractions for programming",
        "lectureHours": 5.0,
        "topics": [
          "Abstractions Levels",
          "Libraries",
          "System Software Toolkits",
          "Higher Programming Languages",
          "Object –Oriented Approaches"
        ],
        "topicsRaw": "Abstractions Levels; Libraries; System Software Toolkits; Higher Programming Languages; Object –Oriented Approaches"
      },
      {
        "id": "csit-2079-csc330-u9",
        "courseId": "csit-2079-csc330",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Multimedia Application",
        "lectureHours": 5.0,
        "topics": [
          "Media Preparation and Composition",
          "Media Integration and Communication",
          "Media Entertainment",
          "Telemedicine",
          "E-learning",
          "Digital Video Editing and Production Systems",
          "Video Conferencing",
          "Video-on-demand"
        ],
        "topicsRaw": "Media Preparation and Composition; Media Integration and Communication; Media Entertainment; Telemedicine; E-learning; Digital Video Editing and Production Systems; Video Conferencing; Video-on-demand"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Multimedia: Computing, Communications and Applications, Ralf Steinmetz and Klara Nahrstedt, Pearson Education Asia",
      "Multimedia Communications, Applications, Networks, Protocols and Standards, Fred Halsall, Pearson Education Asia",
      "Multimedia Systems, John F. Koegel Buford, Pearson Education Asia"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 68-69",
    "electiveGroup": "Elective I",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes writing programs of different concepts of multimedia computing."
  },
  {
    "id": "csit-2079-csc331",
    "slug": "csc331-wireless-networking",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC331",
    "title": "Wireless Networking",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course familiarizes students with different concepts of wireless networking including wireless channels, communication techniques, cellular communications, mobile network, and advanced features. Objective: The main objective of this course is to provide concepts and principles of wireless networking including protocol stacks and standards with the evolution of latest wireless networks.",
    "objectives": [],
    "units": [
      {
        "id": "csit-2079-csc331-u1",
        "courseId": "csit-2079-csc331",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 4.0,
        "topics": [
          "1.1 History and challenges of wireless communications",
          "1.2 WLAN technologies: Infrared, UHF narrowband, spread spectrum",
          "1.3 Wireless communications standards"
        ],
        "topicsRaw": "1.1 History and challenges of wireless communications 1.2 WLAN technologies: Infrared, UHF narrowband, spread spectrum 1.3 Wireless communications standards"
      },
      {
        "id": "csit-2079-csc331-u2",
        "courseId": "csit-2079-csc331",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Wireless Channel Characterization",
        "lectureHours": 4.0,
        "topics": [
          "2.1 Multipath propagation environment",
          "2.2 LTI channel model",
          "2.3 Channel correlation function",
          "2.4 Large scale path loss",
          "2.5 Small scale multipath fading"
        ],
        "topicsRaw": "2.1 Multipath propagation environment 2.2 LTI channel model 2.3 Channel correlation function 2.4 Large scale path loss 2.5 Small scale multipath fading"
      },
      {
        "id": "csit-2079-csc331-u3",
        "courseId": "csit-2079-csc331",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Wireless Communication Techniques",
        "lectureHours": 12.0,
        "topics": [
          "3.1 Transmission techniques 3.1.1 Introduction to bandpass transmission 3.1.2 Signal space and decision reasons 3.1.3 Digital modulation 3.1.4 Power spectral density",
          "3.2 Receiver Techniques 3.2.1 Introduction tofading dispersive channels 3.2.2 Channel impairment mitigation techniques 3.2.3 Diversity 3.2.4 Channel equalization",
          "3.3 Multiple Access Technologies 3.3.1 Conflict free multiple access technologies 3.3.2 Spectral efficiencies"
        ],
        "topicsRaw": "3.1 Transmission techniques 3.1.1 Introduction to bandpass transmission 3.1.2 Signal space and decision reasons 3.1.3 Digital modulation 3.1.4 Power spectral density 3.2 Receiver Techniques 3.2.1 Introduction tofading dispersive channels 3.2.2 Channel impairment mitigation techniques 3.2.3 Diversity 3.2.4 Channel equalization 3.3 Multiple Access Technologies 3.3.1 Conflict free multiple access technologies 3.3.2 Spectral efficiencies"
      },
      {
        "id": "csit-2079-csc331-u4",
        "courseId": "csit-2079-csc331",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Fundamental of Cellular Communications",
        "lectureHours": 5.0,
        "topics": [
          "4.1 Spectrum reuse and re-farming",
          "4.2 Cell cluster concept",
          "4.3 Co-channel and adjacent channel interference",
          "4.4 Cell site call blocking and delay",
          "4.5 Channel allocation strategies"
        ],
        "topicsRaw": "4.1 Spectrum reuse and re-farming 4.2 Cell cluster concept 4.3 Co-channel and adjacent channel interference 4.4 Cell site call blocking and delay 4.5 Channel allocation strategies"
      },
      {
        "id": "csit-2079-csc331-u5",
        "courseId": "csit-2079-csc331",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Mobility Management in Wireless Networks",
        "lectureHours": 6.0,
        "topics": [
          "5.1 Introduction",
          "5.2 Call admission control",
          "5.3 Handoff management",
          "5.4 Location management for cellular and PCS networks",
          "5.5 Traffic calculation"
        ],
        "topicsRaw": "5.1 Introduction 5.2 Call admission control 5.3 Handoff management 5.4 Location management for cellular and PCS networks 5.5 Traffic calculation"
      },
      {
        "id": "csit-2079-csc331-u6",
        "courseId": "csit-2079-csc331",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Overview of Mobile Network and Transport Layer",
        "lectureHours": 8.0,
        "topics": [
          "6.1 Mobile IP: IP packet delivery, Agent discovery, tunneling and encapsulation",
          "6.2 IPv6-Network layer in the internet",
          "6.3 Mobile IP session initiation protocol",
          "6.4 Wireless application protocol",
          "6.5 Mobile routing protocols: DSDV, AODV and DSR",
          "6.6 Classical TCP improvements: Mobile TCP, Time out freezing, Selective retransmission"
        ],
        "topicsRaw": "6.1 Mobile IP: IP packet delivery, Agent discovery, tunneling and encapsulation 6.2 IPv6-Network layer in the internet 6.3 Mobile IP session initiation protocol 6.4 Wireless application protocol 6.5 Mobile routing protocols: DSDV, AODV and DSR 6.6 Classical TCP improvements: Mobile TCP, Time out freezing, Selective retransmission"
      },
      {
        "id": "csit-2079-csc331-u7",
        "courseId": "csit-2079-csc331",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Advances in Wireless Networking",
        "lectureHours": 6.0,
        "topics": [
          "7.1 4G: Features, Challenges and Applications",
          "7.2 Overview of 4G Technologies 7.2.1 Multicarrier Modulation 7.2.2 Smart antenna techniques 7.2.3 Adaptive Modulation 7.2.4 Cognitive Radio",
          "7.3 Introduction to 5G and its vision",
          "7.4 Introduction to wireless network virtualization",
          "7.5 Concepts of Wireless Sensor Network & RFID",
          "7.6 Introduction to optical communication: Li-Fi",
          "7.7 Introduction to Software Defined Wireless Networks",
          "7.8 Concepts of Open BTS and Open Cellular Networks"
        ],
        "topicsRaw": "7.1 4G: Features, Challenges and Applications 7.2 Overview of 4G Technologies 7.2.1 Multicarrier Modulation 7.2.2 Smart antenna techniques 7.2.3 Adaptive Modulation 7.2.4 Cognitive Radio 7.3 Introduction to 5G and its vision 7.4 Introduction to wireless network virtualization 7.5 Concepts of Wireless Sensor Network & RFID 7.6 Introduction to optical communication: Li-Fi 7.7 Introduction to Software Defined Wireless Networks 7.8 Concepts of Open BTS and Open Cellular Networks"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Vijay Garg. “Wireless Communications and networking”, First Edition, Elsevier 2007",
      "John W. Mark and Weisua Zhuang. “Wireless communications and Networing”, Prentice hall of India Pvt. Ltd., 2005",
      "Jochen Schiller, ”Mobile Communications”, Second Edition, Pearson Education 2012",
      "Simon Haykin , Michael Moher, David Koilpillai, “Modern Wireless Communications”, First Edition, Pearson Education 2013"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 70-71",
    "electiveGroup": "Elective I",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "1. Implement DSSS, Channel coding, line coding in MATLAB or equiv. tool 2. Analyze performance of WiMAX/WiFi network using NetSim or equiv. tool. 3. Develop QPSK detector and understand the relation between BER and SNR. 4. Implement various pulse shaping filers implemented in wireless communication. 5. Implement wireless routing protocol: DSDV & AODV 6. Create IPv6 based (Ad-hoc & Infrastructure) wireless network environment and evaluate connectivity, delay, latency, throughput etc. 7. Understand Contiki OS and implement IoT/WSN"
  },
  {
    "id": "csit-2079-csc332",
    "slug": "csc332-image-processing",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC332",
    "title": "Image Processing",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course covers the investigation, creation and manipulation of digital images by computer. The course consists of theoretical material introducing the mathematics of images and imaging. Topics include representation of two-dimensional data, time and frequency domain representations, filtering and enhancement, the Fourier transform, convolution, interpolation. The student will become familiar with Image Enhancement, Image Restoration, Image Compression, Morphological Image Processing, Image Segmentation, Representation and Description, and Object Recognition.",
    "objectives": [
      "The objective of this course is to make students able to:  develop a theoretical foundation of Digital Image Processing concepts.  provide mathematical foundations for digital manipulation of images; image acquisition; preprocessing; segmentation; Fourier domain processing; and compression.  gain experience and practical techniques to write programs for digital manipulation of images; image acquisition; preprocessing; segmentation; Fourier domain processing; and compression."
    ],
    "units": [
      {
        "id": "csit-2079-csc332-u1",
        "courseId": "csit-2079-csc332",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 5.0,
        "topics": [
          "Digital Image, A Simple Image Model,Fundamental steps in Image Processing, Elements of Digital Image Processing systems, Element of visual perception, Sampling and Quantization, Some basic relationships like Neighbors, Connectivity, DistanceMeasures between pixels"
        ],
        "topicsRaw": "Digital Image, A Simple Image Model,Fundamental steps in Image Processing, Elements of Digital Image Processing systems, Element of visual perception, Sampling and Quantization, Some basic relationships like Neighbors, Connectivity, DistanceMeasures between pixels"
      },
      {
        "id": "csit-2079-csc332-u2",
        "courseId": "csit-2079-csc332",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Image Enhancement and Filter in Spatial Domain",
        "lectureHours": 8.0,
        "topics": [
          "Point operations, contrast stretching, clipping and thresholding, digital negative, intensity level slicing, bit plane slicing, Histogram Equalization, Spatial operations: Averaging, median, filtering spatial low pass and high pass, high boost filter, high frequency emphasis filter, Laplacian filter, magnification by replication and interpolation."
        ],
        "topicsRaw": "Point operations, contrast stretching, clipping and thresholding, digital negative, intensity level slicing, bit plane slicing, Histogram Equalization, Spatial operations: Averaging, median, filtering spatial low pass and high pass, high boost filter, high frequency emphasis filter, Laplacian filter, magnification by replication and interpolation."
      },
      {
        "id": "csit-2079-csc332-u3",
        "courseId": "csit-2079-csc332",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Image Enhancement in the Frequency Domain",
        "lectureHours": 8.0,
        "topics": [
          "Introduction to Fourier Transform and the frequency Domain, Computing and Visualizing the 2D DFT, Fast Fourier Transform, Smoothing Frequency Domain Filters, Sharpening Frequency Domain Filters, Other Image Transforms (Hadamard transform, Haartransform and Discrete Cosine transform)"
        ],
        "topicsRaw": "Introduction to Fourier Transform and the frequency Domain, Computing and Visualizing the 2D DFT, Fast Fourier Transform, Smoothing Frequency Domain Filters, Sharpening Frequency Domain Filters, Other Image Transforms (Hadamard transform, Haartransform and Discrete Cosine transform)"
      },
      {
        "id": "csit-2079-csc332-u4",
        "courseId": "csit-2079-csc332",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Image Restoration and Compression",
        "lectureHours": 8.0,
        "topics": [
          "Image Restoration: Models for Image degradation and restoration process, Noise Models, Estimation of Noise Parameters, Restoration Filters, Bandrejected Filters, Bandpass Filters. Image Compression: Image compression models, Pixel coding: run length, bit plane, Predictive and inter-frame coding"
        ],
        "topicsRaw": "Image Restoration: Models for Image degradation and restoration process, Noise Models, Estimation of Noise Parameters, Restoration Filters, Bandrejected Filters, Bandpass Filters. Image Compression: Image compression models, Pixel coding: run length, bit plane, Predictive and inter-frame coding"
      },
      {
        "id": "csit-2079-csc332-u5",
        "courseId": "csit-2079-csc332",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Introduction to Morphological Image Processing",
        "lectureHours": 2.0,
        "topics": [
          "Logic Operations involving binary images, Dilation and Erosion, Opening and Closing."
        ],
        "topicsRaw": "Logic Operations involving binary images, Dilation and Erosion, Opening and Closing."
      },
      {
        "id": "csit-2079-csc332-u6",
        "courseId": "csit-2079-csc332",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Image Segmentation",
        "lectureHours": 8.0,
        "topics": [
          "Image Segmentation: Point Detection, Line Detection, Edge Detection, Gradient Operator, Edge Linking and Boundary Detection, Hough Transform, Thresholding, Region-oriented Segmentation."
        ],
        "topicsRaw": "Image Segmentation: Point Detection, Line Detection, Edge Detection, Gradient Operator, Edge Linking and Boundary Detection, Hough Transform, Thresholding, Region-oriented Segmentation."
      },
      {
        "id": "csit-2079-csc332-u7",
        "courseId": "csit-2079-csc332",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Representations, Description and Recognition",
        "lectureHours": 6.0,
        "topics": [
          "Introduction to some descriptors (Chain codes, Signatures, Shape Numbers, Fourier Descriptors), Patterns and pattern classes, Decision-Theoretic Methods, Overview of Neural Networks in Image Processing, Overview of pattern recognition."
        ],
        "topicsRaw": "Introduction to some descriptors (Chain codes, Signatures, Shape Numbers, Fourier Descriptors), Patterns and pattern classes, Decision-Theoretic Methods, Overview of Neural Networks in Image Processing, Overview of pattern recognition."
      }
    ],
    "textBooks": [
      "Rafael C. Gonzalez and Richard E. Woods, “Digital Image Processing”, Pearson Edition, Latest Edition."
    ],
    "referenceBooks": [
      "I. Pitas, \"Digital Image Processing Algorithms\", Prentice Hall, Latest Edition.",
      "A. K. Jain, “Fundamental of Digital Image processing”, Prentice Hall of India Pvt. Ltd., Latest Edition.",
      "K. Castlemann, “Digital image processing”, Prentice Hall of India Pvt. Ltd., Latest Edition.",
      "P. Monique and M. Dekker, “Fundamentals of Pattern recognition”, Latest Edition."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 72-73",
    "electiveGroup": "Elective I",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Students are required to develop programs in related topics using MatLab or suitable programming language."
  },
  {
    "id": "csit-2079-csc333",
    "slug": "csc333-knowledge-management",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC333",
    "title": "Knowledge Management",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course introduces fundamental concept of knowledge and different l issues in managing the knowledge.",
    "objectives": [
      "This course enables to learn about the Evolution of Knowledge management, be familiar with tools, be exposed to applications, and be familiar with some case studies."
    ],
    "units": [
      {
        "id": "csit-2079-csc333-u1",
        "courseId": "csit-2079-csc333",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "",
        "lectureHours": 9.0,
        "topics": [
          "5. An Introduction to Knowledge Management, The foundations of knowledge management, Cultural issues, Technology applications organizational concepts and processes, Management aspects, decision support systems. 6. The Evolution of Knowledge management: From Information Management to Knowledge Management, Key Challenges Facing the Evolution of Knowledge Management, Ethics for Knowledge Management."
        ],
        "topicsRaw": "5. An Introduction to Knowledge Management, The foundations of knowledge management, Cultural issues, Technology applications organizational concepts and processes, Management aspects, decision support systems. 6. The Evolution of Knowledge management: From Information Management to Knowledge Management, Key Challenges Facing the Evolution of Knowledge Management, Ethics for Knowledge Management."
      },
      {
        "id": "csit-2079-csc333-u2",
        "courseId": "csit-2079-csc333",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "",
        "lectureHours": 9.0,
        "topics": [
          "2.1 Organization and Knowledge Management, Building the Learning Organization. Knowledge Markets: Cooperation among Distributed Technical Specialists, Tacit Knowledge and Quality Assurance."
        ],
        "topicsRaw": "2.1 Organization and Knowledge Management, Building the Learning Organization. Knowledge Markets: Cooperation among Distributed Technical Specialists, Tacit Knowledge and Quality Assurance."
      },
      {
        "id": "csit-2079-csc333-u3",
        "courseId": "csit-2079-csc333",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "",
        "lectureHours": 10.0,
        "topics": [
          "3.1. Telecommunications and Networks in Knowledge Management, Internet Search Engines and Knowledge Management, Information Technology in Support of Knowledge Management",
          "3.2. Knowledge Management and Vocabulary Control, Information Mapping in Information Retrieval, Information Coding in the Internet Environment, Repackaging Information."
        ],
        "topicsRaw": "3.1. Telecommunications and Networks in Knowledge Management, Internet Search Engines and Knowledge Management, Information Technology in Support of Knowledge Management 3.2. Knowledge Management and Vocabulary Control, Information Mapping in Information Retrieval, Information Coding in the Internet Environment, Repackaging Information."
      },
      {
        "id": "csit-2079-csc333-u4",
        "courseId": "csit-2079-csc333",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "",
        "lectureHours": 8.0,
        "topics": [
          "4.1. Components of a Knowledge Strategy - Case Studies (From Library to Knowledge Center, Knowledge Management in the Health Sciences, Knowledge Management in Developing Countries)."
        ],
        "topicsRaw": "4.1. Components of a Knowledge Strategy - Case Studies (From Library to Knowledge Center, Knowledge Management in the Health Sciences, Knowledge Management in Developing Countries)."
      },
      {
        "id": "csit-2079-csc333-u5",
        "courseId": "csit-2079-csc333",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "",
        "lectureHours": 9.0,
        "topics": [
          "5.1. Advanced topics and case studies in knowledge management - Development of a knowledge management map/plan that is integrated with an organization's strategic and business plan - A case study on Corporate Memories for supporting various aspects in the process life -cycles of an organization"
        ],
        "topicsRaw": "5.1. Advanced topics and case studies in knowledge management - Development of a knowledge management map/plan that is integrated with an organization's strategic and business plan - A case study on Corporate Memories for supporting various aspects in the process life -cycles of an organization"
      }
    ],
    "textBooks": [
      "Srikantaiah. T. K., Koenig, M., “Knowledge Management for the Information Professional” Information Today, Inc., 2000."
    ],
    "referenceBooks": [
      "1 Nonaka, I., Takeuchi, H., “The Knowledge-Creating Company: How Japanese Companies",
      "Create the Dynamics of Innovation”, Oxford University Press, 1995."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 74-75",
    "electiveGroup": "Elective I",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Upon completion of the course, the student should be able to:  Use the knowledge management tools.  Develop knowledge management Applications.  Design and develop enterprise applications."
  },
  {
    "id": "csit-2079-csc334",
    "slug": "csc334-society-and-ethics-in-information-technology",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC334",
    "title": "Society and Ethics in Information Technology",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course covers different concepts related with sociology, and social and ethical issues related with the use of Information Technology. This course also covers social context of computing, software issues and new frontiers of computer ethics.",
    "objectives": [
      "The basic objective of this course is to provide fundamental knowledge on the concept of sociology to understand social, cultural, economic, political and technical aspects, and knowledge of different social and ethical issues related with Information Technology."
    ],
    "units": [
      {
        "id": "csit-2079-csc334-u1",
        "courseId": "csit-2079-csc334",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 4.0,
        "topics": [
          "Concept and Evolution of Sociology",
          "Applications of Sociology",
          "Emergence of Social and Ethical Problems",
          "Computer Ethics and Computer Ethics Education",
          "Ethics and Professions"
        ],
        "topicsRaw": "Concept and Evolution of Sociology; Applications of Sociology; Emergence of Social and Ethical Problems; Computer Ethics and Computer Ethics Education; Ethics and Professions"
      },
      {
        "id": "csit-2079-csc334-u2",
        "courseId": "csit-2079-csc334",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Social and cultural change",
        "lectureHours": 6.0,
        "topics": [
          "Process",
          "Theories of Social Change (Evolution, Functional, Conflict)",
          "Factors of Social Change (Economics, Technology, Education, Demography)",
          "Role of Media and Communication in Social and Cultural Change",
          "Innovation and Diffusion",
          "Resistance of Social Change",
          "Technological Changes and its Consequences"
        ],
        "topicsRaw": "Process; Theories of Social Change (Evolution, Functional, Conflict); Factors of Social Change (Economics, Technology, Education, Demography); Role of Media and Communication in Social and Cultural Change; Innovation and Diffusion; Resistance of Social Change; Technological Changes and its Consequences"
      },
      {
        "id": "csit-2079-csc334-u3",
        "courseId": "csit-2079-csc334",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Understanding development",
        "lectureHours": 5.0,
        "topics": [
          "Definition and Approaches of Development",
          "Indicators of Development",
          "Features of Developing Countries",
          "Development Planning",
          "Role of National and International Community and State"
        ],
        "topicsRaw": "Definition and Approaches of Development; Indicators of Development; Features of Developing Countries; Development Planning; Role of National and International Community and State"
      },
      {
        "id": "csit-2079-csc334-u4",
        "courseId": "csit-2079-csc334",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Process of transformation",
        "lectureHours": 4.0,
        "topics": [
          "Modernization, Globalization and Migration, E-governance, E-commerce"
        ],
        "topicsRaw": "Modernization, Globalization and Migration, E-governance, E-commerce"
      },
      {
        "id": "csit-2079-csc334-u5",
        "courseId": "csit-2079-csc334",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Ethics and Ethical Analysis",
        "lectureHours": 4.0,
        "topics": [
          "Traditional Definition",
          "Ethical Theories",
          "Functional Definition of Ethics",
          "Ethical Reasoning and Decision Making",
          "Codes of Ethics",
          "Reflections on Computer Ethics",
          "Technology and Values"
        ],
        "topicsRaw": "Traditional Definition; Ethical Theories; Functional Definition of Ethics; Ethical Reasoning and Decision Making; Codes of Ethics; Reflections on Computer Ethics; Technology and Values"
      },
      {
        "id": "csit-2079-csc334-u6",
        "courseId": "csit-2079-csc334",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Intellectual Property Rights and Computer Technology",
        "lectureHours": 6.0,
        "topics": [
          "Definitions",
          "Computer Products and Services",
          "Foundations of Intellectual Property",
          "Ownership",
          "Intellectual Property Crimes",
          "Protection of Ownership Rights",
          "Protecting Computer Software",
          "Transnational Issues and Intellectual Property"
        ],
        "topicsRaw": "Definitions; Computer Products and Services; Foundations of Intellectual Property; Ownership; Intellectual Property Crimes; Protection of Ownership Rights; Protecting Computer Software; Transnational Issues and Intellectual Property"
      },
      {
        "id": "csit-2079-csc334-u7",
        "courseId": "csit-2079-csc334",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Social Context of Computing",
        "lectureHours": 4.0,
        "topics": [
          "Introduction",
          "Digital Divide",
          "Obstacles to Overcome the Digital Divide",
          "ICT in the Workplace",
          "Employee Monitoring",
          "Workplace, Employee, Health, and Productivity"
        ],
        "topicsRaw": "Introduction; Digital Divide; Obstacles to Overcome the Digital Divide; ICT in the Workplace; Employee Monitoring; Workplace, Employee, Health, and Productivity"
      },
      {
        "id": "csit-2079-csc334-u8",
        "courseId": "csit-2079-csc334",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Software Issues",
        "lectureHours": 5.0,
        "topics": [
          "Definitions",
          "Causes of Software Failures",
          "Risk",
          "Consumer Protection",
          "Improving Software Quality",
          "Producer Protection"
        ],
        "topicsRaw": "Definitions; Causes of Software Failures; Risk; Consumer Protection; Improving Software Quality; Producer Protection"
      },
      {
        "id": "csit-2079-csc334-u9",
        "courseId": "csit-2079-csc334",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "New Frontiers for Computer Ethics",
        "lectureHours": 7.0,
        "topics": [
          "Artificial Intelligence ad Ethics",
          "Virtualization, Virtual Reality, and Ethics",
          "Cyberspace and Ethics",
          "Cyberbullying"
        ],
        "topicsRaw": "Artificial Intelligence ad Ethics; Virtualization, Virtual Reality, and Ethics; Cyberspace and Ethics; Cyberbullying"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Alex Inkles, “What is Sociology? Introduction in the Discipline & Profession”, Prentice Hall of India",
      "Joseph Migga Kizza, Ethical and Social Issues in the Information Age, Springer International Publishing , 6th Edition, 2017",
      "Michael J. Quinn, Ethics for the Information Age, 7th Edition, Pearson Education, 2017",
      "G. M. Foster, “Traditional Culture & Impact of Technological Change”",
      "C.N.S. Rao, “Principle of Sociology with an Introduction of Social Thought”, S. Chand & Co. Ltd.",
      "Pratley Peter, “The Essence of Business Ethics”, Prentice Hall of India, New Delhi",
      "A .Giddens & D. Mitchell, “Introduction to Sociology”, 3rd Ed., London, W.W. Norton & company"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 76-77",
    "electiveGroup": "Elective I",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc335",
    "slug": "csc335-microprocessor-based-design",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 5,
    "courseCode": "CSC335",
    "title": "Microprocessor Based Design",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course covers range of issues to be considered in designing a microprocessor-based system. First, the criteria for selecting a microprocessor/microcontroller are discussed, and second, the hardware and software aspects of designing systems are focused.",
    "objectives": [
      "The course objective is to demonstrate the concept of microprocessor and to be able to design a microprocessor based system to get desired results. It also emphasizes on hardware interfacing of 8051 to develop solutions of real world problems."
    ],
    "units": [
      {
        "id": "csit-2079-csc335-u1",
        "courseId": "csit-2079-csc335",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Microcontroller",
        "lectureHours": 12.0,
        "topics": [
          "Overview of Typical Microcontroller, The Picocontroller, The Microcontroller’s Memory, The Central Processor, Timing, The I/O Interface, The Address, Data, and Control Buses, The Picocontroller Design, Software/Firmware Development Architecture, Interfacing, Interfacing Types, Interfacing Techniques, Introduction of PIC, and ARM"
        ],
        "topicsRaw": "Overview of Typical Microcontroller, The Picocontroller, The Microcontroller’s Memory, The Central Processor, Timing, The I/O Interface, The Address, Data, and Control Buses, The Picocontroller Design, Software/Firmware Development Architecture, Interfacing, Interfacing Types, Interfacing Techniques, Introduction of PIC, and ARM"
      },
      {
        "id": "csit-2079-csc335-u2",
        "courseId": "csit-2079-csc335",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Sensors and Actuators",
        "lectureHours": 7.0,
        "topics": [
          "Sensors, Analog to Digital Conversion, Control Algorithm, Digital to Analog Conversion, Actuator"
        ],
        "topicsRaw": "Sensors, Analog to Digital Conversion, Control Algorithm, Digital to Analog Conversion, Actuator"
      },
      {
        "id": "csit-2079-csc335-u3",
        "courseId": "csit-2079-csc335",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Bus and Communication Technology",
        "lectureHours": 8.0,
        "topics": [
          "Common Parallel and Serial Bus Systems, Topology, Arbitration, Synchronization, CAN-Protocol, Bluetooth, PCI, ISA, WIFI"
        ],
        "topicsRaw": "Common Parallel and Serial Bus Systems, Topology, Arbitration, Synchronization, CAN-Protocol, Bluetooth, PCI, ISA, WIFI"
      },
      {
        "id": "csit-2079-csc335-u4",
        "courseId": "csit-2079-csc335",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Introduction to 8051 Microcontroller and Programming",
        "lectureHours": 12.0,
        "topics": [
          "8051 architecture and pin diagram, Registers, Timers, Counters, Flags, Special Function Registers, Addressing Modes, Data types, Instructions and Programming, Single–bit Operations, Timer and Counter Programming, Interrupts Programming, Serial Communication, Memory Accessing and their Simple Programming Applications"
        ],
        "topicsRaw": "8051 architecture and pin diagram, Registers, Timers, Counters, Flags, Special Function Registers, Addressing Modes, Data types, Instructions and Programming, Single–bit Operations, Timer and Counter Programming, Interrupts Programming, Serial Communication, Memory Accessing and their Simple Programming Applications"
      },
      {
        "id": "csit-2079-csc335-u5",
        "courseId": "csit-2079-csc335",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Electromagnetic Interference and Compatibility",
        "lectureHours": 6.0,
        "topics": [
          "Basics of PCB Design, Design Consideration, Impact of EMI, Sources of EMI, Types of Noise, Grounding, Shielding, EMI, and EMC Standard"
        ],
        "topicsRaw": "Basics of PCB Design, Design Consideration, Impact of EMI, Sources of EMI, Types of Noise, Grounding, Shielding, EMI, and EMC Standard"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "D. V. Hall, Microprocessors and Int erfacing - Programming and Hardware, McGraw Hill",
      "K. J. Ayala, The 8051 Microcontroller: Architecture, Programming and Applications , West",
      "Mazidi, M.A., The 8051 Microcontroller and Embedded System, Pearson Education (2008)",
      "T. Bansod, Pratik Tawde, Microcontroller Programming (8051, PIC, ARM7 ARM Cortex), Shroff Publishers & Distributors Pvt. Ltd"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 78-78",
    "electiveGroup": "Elective I",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Programming and Application development around 8051, Interfacing to ADC, DAC, and Sensors"
  },
  {
    "id": "csit-2079-csc375",
    "slug": "csc375-software-engineering",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC375",
    "title": "Software Engineering",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "This course familiarizes students with different concepts of software engineering mainly focusing on software process models, agile development, requirements engineering, models, design, implementation, testing, evolution, and software project management.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of software engineering so that students will be able to develop high quality software using different software management skills."
    ],
    "units": [
      {
        "id": "csit-2079-csc375-u1",
        "courseId": "csit-2079-csc375",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 2.0,
        "topics": [
          "Software and its Types",
          "Attributes of Good Software",
          "Software Engineering and its Importance",
          "Fundamental Software Engineering Activities",
          "Difference between Software Engineering and Computer Science",
          "Difference between Software Engineering and System Engineering",
          "Challenges and Cost of Software Engineering",
          "Professional Software Development",
          "Software Engineering Diversity",
          "Internet Software Engineering",
          "Software Engineering Ethics"
        ],
        "topicsRaw": "Software and its Types; Attributes of Good Software; Software Engineering and its Importance; Fundamental Software Engineering Activities; Difference between Software Engineering and Computer Science; Difference between Software Engineering and System Engineering; Challenges and Cost of Software Engineering; Professional Software Development; Software Engineering Diversity; Internet Software Engineering; Software Engineering Ethics"
      },
      {
        "id": "csit-2079-csc375-u2",
        "courseId": "csit-2079-csc375",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Software Processes",
        "lectureHours": 5.0,
        "topics": [
          "Software Process",
          "Software Process Models (Waterfall Model",
          "Incremental Development",
          "Integration and Configuration)",
          "Software Process Activities (Software Specification, Software Design and Implementation",
          "Software Validation",
          "Software Evolution)",
          "Coping with Change (Prototyping, Incremental Delivery)",
          "Process Improvement"
        ],
        "topicsRaw": "Software Process; Software Process Models (Waterfall Model; Incremental Development; Integration and Configuration); Software Process Activities (Software Specification, Software Design and Implementation; Software Validation; Software Evolution); Coping with Change (Prototyping, Incremental Delivery); Process Improvement"
      },
      {
        "id": "csit-2079-csc375-u3",
        "courseId": "csit-2079-csc375",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Agile Software Development",
        "lectureHours": 3.0,
        "topics": [
          "Agile Development",
          "Plan-Driven vs. Agile Development",
          "Agile Methods",
          "Agile Development Techniques",
          "Introduction to Agile Project Management"
        ],
        "topicsRaw": "Agile Development; Plan-Driven vs. Agile Development; Agile Methods; Agile Development Techniques; Introduction to Agile Project Management"
      },
      {
        "id": "csit-2079-csc375-u4",
        "courseId": "csit-2079-csc375",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Requirements Engineering",
        "lectureHours": 3.0,
        "topics": [
          "Concept of User and System Requirements",
          "Functional and Non-Functional Requirements",
          "Requirements Engineering Process",
          "Requirements Elicitation",
          "Requirements Specification",
          "Requirements Validation",
          "Requirements Change"
        ],
        "topicsRaw": "Concept of User and System Requirements; Functional and Non-Functional Requirements; Requirements Engineering Process; Requirements Elicitation; Requirements Specification; Requirements Validation; Requirements Change"
      },
      {
        "id": "csit-2079-csc375-u5",
        "courseId": "csit-2079-csc375",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "System Modeling",
        "lectureHours": 6.0,
        "topics": [
          "Introduction to System Modeling",
          "Context Models",
          "Interaction Models",
          "Structural Models",
          "Behavioral Models",
          "Model-Driven Architecture"
        ],
        "topicsRaw": "Introduction to System Modeling; Context Models; Interaction Models; Structural Models; Behavioral Models; Model-Driven Architecture"
      },
      {
        "id": "csit-2079-csc375-u6",
        "courseId": "csit-2079-csc375",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Architectural Design",
        "lectureHours": 6.0,
        "topics": [
          "Introduction",
          "Architectural Design Decisions",
          "Architectural Views",
          "Architectural Patterns",
          "Application Architectures"
        ],
        "topicsRaw": "Introduction; Architectural Design Decisions; Architectural Views; Architectural Patterns; Application Architectures"
      },
      {
        "id": "csit-2079-csc375-u7",
        "courseId": "csit-2079-csc375",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Design and Implementation",
        "lectureHours": 5.0,
        "topics": [
          "Introduction",
          "Object-Oriented Design using UML",
          "Design Patterns",
          "Implementation Issues",
          "Open-Source Development"
        ],
        "topicsRaw": "Introduction; Object-Oriented Design using UML; Design Patterns; Implementation Issues; Open-Source Development"
      },
      {
        "id": "csit-2079-csc375-u8",
        "courseId": "csit-2079-csc375",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Software Testing",
        "lectureHours": 5.0,
        "topics": [
          "Introduction",
          "Validation and Verification Testing",
          "Software Inspection",
          "Software Testing Process",
          "Development Testing",
          "Test-Driven Development",
          "Release Testing",
          "User Testing"
        ],
        "topicsRaw": "Introduction; Validation and Verification Testing; Software Inspection; Software Testing Process; Development Testing; Test-Driven Development; Release Testing; User Testing"
      },
      {
        "id": "csit-2079-csc375-u9",
        "courseId": "csit-2079-csc375",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Software Evolution",
        "lectureHours": 3.0,
        "topics": [
          "Evolution Process",
          "Legacy Systems",
          "Software Maintenance"
        ],
        "topicsRaw": "Evolution Process; Legacy Systems; Software Maintenance"
      },
      {
        "id": "csit-2079-csc375-u10",
        "courseId": "csit-2079-csc375",
        "unitNumber": 10,
        "slug": "unit-10",
        "title": "Software Management",
        "lectureHours": 7.0,
        "topics": [
          "Software Project Management",
          "Project Management Activities (Project Planning, Risk Management, People Management, Reporting and Proposal Writing)",
          "Project Planning (Software Pricing, Plan-Driven Development, Project Scheduling, Estimation Techniques, COCOMO Cost Modeling)",
          "Introduction to Quality Management and Configuration Management Laboratory / Project Work: Students should prepare a project report along with software product using different concepts of software engineering. The project can be done in groups with at most four members in each group using any suitable database, programming, interfacing technologies, and project management concepts."
        ],
        "topicsRaw": "Software Project Management; Project Management Activities (Project Planning, Risk Management, People Management, Reporting and Proposal Writing); Project Planning (Software Pricing, Plan-Driven Development, Project Scheduling, Estimation Techniques, COCOMO Cost Modeling); Introduction to Quality Management and Configuration Management Laboratory / Project Work: Students should prepare a project report along with software product using different concepts of software engineering. The project can be done in groups with at most four members in each group using any suitable database, programming, interfacing technologies, and project management concepts."
      }
    ],
    "textBooks": [
      "Software Engineering, 10th Edition, Ian Sommerville, Pearson Education 2016"
    ],
    "referenceBooks": [
      "Software Engineering: A Practitioner’s Approach, 8th Edition, Roger S. Pressman and Bruce R. Maxim, McGraw-Hill Education 2015",
      "Beginning Software Engineering, Rod Stephens, John Wiley & Sons Inc 2015"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 79-80",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc376",
    "slug": "csc376-compiler-design-and-construction",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC376",
    "title": "Compiler Design and Construction",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "This course is designed to develop acquaintance with fundamental concepts of compiler design. The coursestarts with the basic concepts and also includes different phases of compilers like lexical analysis, syntax analysis, syntax-directed translation, type checking etc. in detail.",
    "objectives": [
      " To develop knowledge in compiler design  To develop lexical analyzers, parsers, and small compilers using different tools  To develop lexical analyzers, parsers, and small compilers by using general purpose programming languages."
    ],
    "units": [
      {
        "id": "csit-2079-csc376-u1",
        "courseId": "csit-2079-csc376",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "",
        "lectureHours": 3.0,
        "topics": [
          "1.1 Compiler Structure: Analysis and Synthesis Model of Compilation, different sub-phases within analysis and synthesis phases",
          "1.2 Basic concepts related to Compiler such as interpreter, simple One-Pass Compiler, preprocessor, macros, symbol table and error handler."
        ],
        "topicsRaw": "1.1 Compiler Structure: Analysis and Synthesis Model of Compilation, different sub-phases within analysis and synthesis phases 1.2 Basic concepts related to Compiler such as interpreter, simple One-Pass Compiler, preprocessor, macros, symbol table and error handler."
      },
      {
        "id": "csit-2079-csc376-u2",
        "courseId": "csit-2079-csc376",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "",
        "lectureHours": 22.0,
        "topics": [
          "2.1 Lexical Analysis: Its role, Specification and Recognition of tokens, Input Buffer, Finite Automata relevant to compiler construction syntactic specification of languages, Optimization of DFA based pattern matchers",
          "2.2 Syntax Analysis: Its role, Basic parsing techniques: Problem of Left Recursion, Left Factoring, Ambiguous Grammar, Top-down parsing, Bottom-up parsing, LR parsing",
          "2.3 Semantic Analysis: Static & Dynamic Checks, Typical Semantic errors, Scoping, Type Checking; Syntax directed definitions (SDD) & Translation (SDT), Attribute Types: Synthesized & Inherited, Annotated Parse Tree, S-attributed and L-attributed grammar, Applications of syntax directed translation, Type Systems, Type Checking and Conversion"
        ],
        "topicsRaw": "2.1 Lexical Analysis: Its role, Specification and Recognition of tokens, Input Buffer, Finite Automata relevant to compiler construction syntactic specification of languages, Optimization of DFA based pattern matchers 2.2 Syntax Analysis: Its role, Basic parsing techniques: Problem of Left Recursion, Left Factoring, Ambiguous Grammar, Top-down parsing, Bottom-up parsing, LR parsing 2.3 Semantic Analysis: Static & Dynamic Checks, Typical Semantic errors, Scoping, Type Checking; Syntax directed definitions (SDD) & Translation (SDT), Attribute Types: Synthesized & Inherited, Annotated Parse Tree, S-attributed and L-attributed grammar, Applications of syntax directed translation, Type Systems, Type Checking and Conversion"
      },
      {
        "id": "csit-2079-csc376-u3",
        "courseId": "csit-2079-csc376",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "",
        "lectureHours": 4.0,
        "topics": [
          "3.1 Symbol Table Design: Function of Symbol Table, Information provided by Symbol Table, Attributes and Data Structures for symbol table",
          "3.2 Run–time storage management"
        ],
        "topicsRaw": "3.1 Symbol Table Design: Function of Symbol Table, Information provided by Symbol Table, Attributes and Data Structures for symbol table 3.2 Run–time storage management"
      },
      {
        "id": "csit-2079-csc376-u4",
        "courseId": "csit-2079-csc376",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "",
        "lectureHours": 16.0,
        "topics": [
          "4.1 Intermediate Code Generator: High-level and Low-level Intermediate representation, Syntax tree & DAG representations, Three-address code, Quadruples, Triples, SDT for intermediate code, Intermediate code generation for Declarations, Assignments, Control Flow, Boolean Expressions and Procedure Calls; Back patching",
          "4.2 Code Generator: Factors affecting a code generator, Target Language, Basic blocks and flow graphs, Dynamic programming code-generation algorithm",
          "4.3 Code Optimization: Need and criteria of Code Optimization, Basic optimization techniques",
          "4.4 Case Studies of some compilers like C compiler, C++ complier"
        ],
        "topicsRaw": "4.1 Intermediate Code Generator: High-level and Low-level Intermediate representation, Syntax tree & DAG representations, Three-address code, Quadruples, Triples, SDT for intermediate code, Intermediate code generation for Declarations, Assignments, Control Flow, Boolean Expressions and Procedure Calls; Back patching 4.2 Code Generator: Factors affecting a code generator, Target Language, Basic blocks and flow graphs, Dynamic programming code-generation algorithm 4.3 Code Optimization: Need and criteria of Code Optimization, Basic optimization techniques 4.4 Case Studies of some compilers like C compiler, C++ complier"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Compilers Principles, Techniques, and Tools, Alfred V. Aho, Ravi Sethi, Jeffrey D. Ullman; Pearson Education",
      "Introduction to Automata Theory, Languages, and Computation, Johne E. Hopcroft, Rajeev Motwani, Jeffrey D. Ulman, Pearson Education",
      "Advanced Compiler Design and Implementation, Steven Muchnick, Morgan Kaufman Publication"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 81-82",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work develops practical knowledge on different concepts of compiler design. Students should  Create a project by using lexical analyzer generator or any high level language  Create a parser by using parser generator or any high level language  Write programs for intermediate code generation and machine code generation  Create front end of a compiler and using general purpose programming languages"
  },
  {
    "id": "csit-2079-csc377",
    "slug": "csc377-e-governance",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC377",
    "title": "E-Governance",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "This course familiarizes students with different concepts of E-Government and E-Governance, different E-Governance models and infrastructure development, E-government security, and data warehousing and data mining for e-governance.",
    "objectives": [
      " To develop knowledge of e-governance and e-government  To know different e-governance models and infrastructure development  To implement security and use data warehousing and mining in e-governance"
    ],
    "units": [
      {
        "id": "csit-2079-csc377-u1",
        "courseId": "csit-2079-csc377",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to E-Government and E-Governance",
        "lectureHours": 5.0,
        "topics": [
          "Difference between E-Government and E-Governance",
          "E-Government as Information System",
          "Benefits of E-Government",
          "E-Government Life Cycle",
          "Online Service Delivery and Electronic Service Delivery",
          "Evolution, Scope and Content of E-Governance",
          "Present Global Trends of Growth in E-Governance"
        ],
        "topicsRaw": "Difference between E-Government and E-Governance; E-Government as Information System; Benefits of E-Government; E-Government Life Cycle; Online Service Delivery and Electronic Service Delivery; Evolution, Scope and Content of E-Governance; Present Global Trends of Growth in E-Governance"
      },
      {
        "id": "csit-2079-csc377-u2",
        "courseId": "csit-2079-csc377",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Models of E-Governance",
        "lectureHours": 10.0,
        "topics": [
          "Introduction",
          "Model of Digital Governance: Broadcasting / Wider Dissemination Model, Critical Flow Model, Comparative Analysis Model, Mobilization and Lobbying Model, Interactive – Service Model / Government-to-Citizen-to-Government Model (G2C2G)",
          "Evolution in E-Governance and Maturity Models: Five Maturity Levels",
          "Characteristics of Maturity Levels",
          "Towards Good Governance through E-Governance Models"
        ],
        "topicsRaw": "Introduction; Model of Digital Governance: Broadcasting / Wider Dissemination Model, Critical Flow Model, Comparative Analysis Model, Mobilization and Lobbying Model, Interactive – Service Model / Government-to-Citizen-to-Government Model (G2C2G); Evolution in E-Governance and Maturity Models: Five Maturity Levels; Characteristics of Maturity Levels; Towards Good Governance through E-Governance Models"
      },
      {
        "id": "csit-2079-csc377-u3",
        "courseId": "csit-2079-csc377",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "E-Government Infrastructure Development",
        "lectureHours": 10.0,
        "topics": [
          "Network Infrastructure",
          "Computing Infrastructure",
          "Data centers",
          "E-Government Architecture",
          "Interoperability Framework",
          "Cloud Governance",
          "E-readiness",
          "Data System Infrastructure",
          "Legal Infrastructural Preparedness",
          "Institutional Infrastructural Preparedness",
          "Human Infrastructural Preparedness",
          "Technological Infrastructural Preparedness"
        ],
        "topicsRaw": "Network Infrastructure; Computing Infrastructure; Data centers; E-Government Architecture; Interoperability Framework; Cloud Governance; E-readiness; Data System Infrastructure; Legal Infrastructural Preparedness; Institutional Infrastructural Preparedness; Human Infrastructural Preparedness; Technological Infrastructural Preparedness"
      },
      {
        "id": "csit-2079-csc377-u4",
        "courseId": "csit-2079-csc377",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Security for e-Government",
        "lectureHours": 5.0,
        "topics": [
          "Challenges and Approach of E-government Security",
          "Security Management Model",
          "E- Government Security Architecture",
          "Security Standards"
        ],
        "topicsRaw": "Challenges and Approach of E-government Security; Security Management Model; E- Government Security Architecture; Security Standards"
      },
      {
        "id": "csit-2079-csc377-u5",
        "courseId": "csit-2079-csc377",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Applications of Data Warehousing and Data Mining in Government",
        "lectureHours": 5.0,
        "topics": [
          "Introduction",
          "National Data Warehouses: Census Data, Prices of Essential Commodities",
          "Other Areas for Data Warehousing and Data Mining: Agriculture, Rural Development, Health, Planning, Education, Commerce and Trade, Other Sectors"
        ],
        "topicsRaw": "Introduction; National Data Warehouses: Census Data, Prices of Essential Commodities; Other Areas for Data Warehousing and Data Mining: Agriculture, Rural Development, Health, Planning, Education, Commerce and Trade, Other Sectors"
      },
      {
        "id": "csit-2079-csc377-u6",
        "courseId": "csit-2079-csc377",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Case Studies",
        "lectureHours": 10.0,
        "topics": [
          "E-Government Initiatives in Nepal, Cyber Laws, Implementation in the Land Reform, Human Resource Management Software, NICNET, Collectorate , Computer-aided Administration of Registration Department (CARD), Smart Nagarpalika, National Reservoir Level and Capacity Monitoring System, Computerization in Andra Pradesh, Ekal Seva Kendra, Sachivalaya Vahini, Bhoomi, IT in Judiciary, E-Khazana , DGFT, PRAJA, E-Seva, E- Panchyat, General Information Services of National Informatics, Centre E-Governance initiative in USA, E-Governance in China, E-Governance in Brazil and Sri Lanka"
        ],
        "topicsRaw": "E-Government Initiatives in Nepal, Cyber Laws, Implementation in the Land Reform, Human Resource Management Software, NICNET, Collectorate , Computer-aided Administration of Registration Department (CARD), Smart Nagarpalika, National Reservoir Level and Capacity Monitoring System, Computerization in Andra Pradesh, Ekal Seva Kendra, Sachivalaya Vahini, Bhoomi, IT in Judiciary, E-Khazana , DGFT, PRAJA, E-Seva, E- Panchyat, General Information Services of National Informatics, Centre E-Governance initiative in USA, E-Governance in China, E-Governance in Brazil and Sri Lanka"
      }
    ],
    "textBooks": [
      "Richard Heeks, Implementing and managing e-Government",
      "C.S. R Prabhu, e-Governance: Concepts and Case studies, prentice hall of India Pvt. Ltd.",
      "J. Satyanarayana, e-Government, , prentice hall of India Pvt. Ltd",
      "Backus, Michiel, e-Governance in Developing Countries, IICD Research Brief, No. 1, March 2001"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 83-84",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes implementing e-governance models and systems using suitable platform."
  },
  {
    "id": "csit-2079-csc378",
    "slug": "csc378-net-centric-computing",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC378",
    "title": ".NET Centric Computing",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "compulsory",
    "description": "The course covers the concepts of cross-platform web application development using the ASP.NET Core MVC framework using C# programming Language.",
    "objectives": [
      "The objective of this course is to understand the theoretical foundation as well as its practical aspects of ASP.NET Core web application framework and C# language features."
    ],
    "units": [
      {
        "id": "csit-2079-csc378-u1",
        "courseId": "csit-2079-csc378",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Language Preliminaries",
        "lectureHours": 8.0,
        "topics": [
          "Introduction to .Net framework, Compilation and execution of .Net applications, Basic Languages constructs, Constructor, Properties, Arrays and String, Indexers, Inheritance, use of “base” keyword, Method hiding and overriding, applying polymorphism in code extensibility, structs and enums, abstract class sealed class, interface, Delegate and Events, Partial class, Collections, Generics, File IO, LINQ (Language Integrated Query) Fundamentals: Lambda Expressions, Try statements and Exceptions, Attributes: Attribute Classes, Named and Positional Attribute Parameters, Attribute Targets, Specifying Multiple Attributes, Asynchronous Programming: Principle of Asynchrony, Async/Await patterns in C#"
        ],
        "topicsRaw": "Introduction to .Net framework, Compilation and execution of .Net applications, Basic Languages constructs, Constructor, Properties, Arrays and String, Indexers, Inheritance, use of “base” keyword, Method hiding and overriding, applying polymorphism in code extensibility, structs and enums, abstract class sealed class, interface, Delegate and Events, Partial class, Collections, Generics, File IO, LINQ (Language Integrated Query) Fundamentals: Lambda Expressions, Try statements and Exceptions, Attributes: Attribute Classes, Named and Positional Attribute Parameters, Attribute Targets, Specifying Multiple Attributes, Asynchronous Programming: Principle of Asynchrony, Async/Await patterns in C#"
      },
      {
        "id": "csit-2079-csc378-u2",
        "courseId": "csit-2079-csc378",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Introduction to ASP.NET",
        "lectureHours": 3.0,
        "topics": [
          ".NET and ASP.NET frameworks: .NET, .NET Core, Mono, ASP.NET Web Forms, ASP.NET MVC, ASP.NET Web API, ASP.NET Core, .NET Architecture and Design Principles, Compilation and Execution of .NET applications: CLI, MSIL and CLR, .NET Core in detail, .NET CLI: build, run, test and deploy .NET Core Applications"
        ],
        "topicsRaw": ".NET and ASP.NET frameworks: .NET, .NET Core, Mono, ASP.NET Web Forms, ASP.NET MVC, ASP.NET Web API, ASP.NET Core, .NET Architecture and Design Principles, Compilation and Execution of .NET applications: CLI, MSIL and CLR, .NET Core in detail, .NET CLI: build, run, test and deploy .NET Core Applications"
      },
      {
        "id": "csit-2079-csc378-u3",
        "courseId": "csit-2079-csc378",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "HTTP and ASP.NET Core",
        "lectureHours": 3.0,
        "topics": [
          "HTTP, Request and Response Message Format, Common web application architectures, MVC Pattern, ASP.NET Core Architecture Overview, Projects, and Conventions, ASP.NET and ASP.NET MVC"
        ],
        "topicsRaw": "HTTP, Request and Response Message Format, Common web application architectures, MVC Pattern, ASP.NET Core Architecture Overview, Projects, and Conventions, ASP.NET and ASP.NET MVC"
      },
      {
        "id": "csit-2079-csc378-u4",
        "courseId": "csit-2079-csc378",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Creating ASP.NET core MVC applications",
        "lectureHours": 10.0,
        "topics": [
          "Setting up the Environment, Controllers and Actions: Create Controllers, Create Actions and Action Results Types, Rendering HTML with Views: Razor Syntax, Understanding Tag Helpers, Models: Binding and Validations, URL Routing and features, Web API Applications: API Controllers, JSON, Dependency Injection and IOC containers"
        ],
        "topicsRaw": "Setting up the Environment, Controllers and Actions: Create Controllers, Create Actions and Action Results Types, Rendering HTML with Views: Razor Syntax, Understanding Tag Helpers, Models: Binding and Validations, URL Routing and features, Web API Applications: API Controllers, JSON, Dependency Injection and IOC containers"
      },
      {
        "id": "csit-2079-csc378-u5",
        "courseId": "csit-2079-csc378",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Working with Database",
        "lectureHours": 6.0,
        "topics": [
          "ADO.NET basics: Connection, Command, Reader and Adapter classes, Entity Framework (EF) Core, Object-Relational Mapper (ORM), Adding EF Core to an application: Choosing database provider, data models and data context, Querying and Saving data to database: Create, read, update and delete records"
        ],
        "topicsRaw": "ADO.NET basics: Connection, Command, Reader and Adapter classes, Entity Framework (EF) Core, Object-Relational Mapper (ORM), Adding EF Core to an application: Choosing database provider, data models and data context, Querying and Saving data to database: Create, read, update and delete records"
      },
      {
        "id": "csit-2079-csc378-u6",
        "courseId": "csit-2079-csc378",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "State Management on ASP.NET Core Application",
        "lectureHours": 4.0,
        "topics": [
          "State Management on stateless HTTP, Server-side strategies: Session State, TempData, Using HttpContext, Cache Client-side strategies: Cookies, Query Strings, Hidden Fields"
        ],
        "topicsRaw": "State Management on stateless HTTP, Server-side strategies: Session State, TempData, Using HttpContext, Cache Client-side strategies: Cookies, Query Strings, Hidden Fields"
      },
      {
        "id": "csit-2079-csc378-u7",
        "courseId": "csit-2079-csc378",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Client-side Development in ASP.NET Core",
        "lectureHours": 4.0,
        "topics": [
          "Common client-side web technologies, JQuery, Forms and Validation, Single Page Application (SPA) Frameworks: Angular, React"
        ],
        "topicsRaw": "Common client-side web technologies, JQuery, Forms and Validation, Single Page Application (SPA) Frameworks: Angular, React"
      },
      {
        "id": "csit-2079-csc378-u8",
        "courseId": "csit-2079-csc378",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Securing in ASP.NET Core Application",
        "lectureHours": 5.0,
        "topics": [
          "Authentication: ASP.NET Core Identity, Adding authentication to apps and identity service configurations, Authorization: Roles, Claims and Policies, Securing Controllers and Action Methods, Common Vulnerabilities: Cross-site Scripting attacks, SQL Injection attacks, Cross -site Request Forgery (CSRF), Open Redirect Attacks"
        ],
        "topicsRaw": "Authentication: ASP.NET Core Identity, Adding authentication to apps and identity service configurations, Authorization: Roles, Claims and Policies, Securing Controllers and Action Methods, Common Vulnerabilities: Cross-site Scripting attacks, SQL Injection attacks, Cross -site Request Forgery (CSRF), Open Redirect Attacks"
      },
      {
        "id": "csit-2079-csc378-u9",
        "courseId": "csit-2079-csc378",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Hosting and Deploying ASP.NET Core Application",
        "lectureHours": 2.0,
        "topics": [
          "App Servers and Hosting models: IIS, Nginx, Apache, ASP.NET Core Module, Kestrel, Docker and Containerization, Publish to Azure cloud"
        ],
        "topicsRaw": "App Servers and Hosting models: IIS, Nginx, Apache, ASP.NET Core Module, Kestrel, Docker and Containerization, Publish to Azure cloud"
      }
    ],
    "textBooks": [
      "C# 8.0 and .NET Core 3.0 – Modern Cross-Platform Development, Fourth Edition, by Mark J. Price, 2019",
      "ASP.NET Core in Action, by Andrew Lock, 2018",
      "Learning ASP.NET Core 2.0, Michel Bruchet, Jason De Oliveira, 2017",
      "Learn ASP.NET Core 3 - Second Edition, Kenneth Yamikani Fukizi, Jason De Oliveira, Michel Bruchet, 2019"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 85-86",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes writing programs covering most of the concepts of above units using C# and .NET core SDK (3.0 or above)"
  },
  {
    "id": "csit-2079-csc379",
    "slug": "csc379-technical-writing",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC379",
    "title": "Technical Writing",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 40",
      "external": 60,
      "internal": 40
    },
    "passMarksRaw": "24 + 16",
    "nature": "Theory",
    "category": "compulsory",
    "description": "This course is designed for students to enhance their skills for workplace writing. It helps them in the process of ‘listening, researching, planning, composing, revising, and editing’ documents for use in business, science, hi-tech, and other practical fields. Technical Writing for Success provides students with practical approach to producing their own proposal content, manual instructions, informative briefs, news releases, and other pragmatic documents. Abundant in sample documents, critical thinking questions, and insightful writing advice on style and voice, this textbook prepares students for successful technical writing.",
    "objectives": [
      "Enable students to identify the importance and characteristics of technical writing and produce some quality technical pieces of workplace writing."
    ],
    "units": [
      {
        "id": "csit-2079-csc379-u1",
        "courseId": "csit-2079-csc379",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "What Is Technical Writing",
        "lectureHours": 3.0,
        "topics": [
          "Introduction",
          "You Are a Technical Writer!",
          "Characteristics of a Technical Writing",
          "How Technical Writing Compares to Other Writing"
        ],
        "topicsRaw": "Introduction; You Are a Technical Writer!; Characteristics of a Technical Writing; How Technical Writing Compares to Other Writing"
      },
      {
        "id": "csit-2079-csc379-u2",
        "courseId": "csit-2079-csc379",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Audience and Purpose",
        "lectureHours": 3.0,
        "topics": [
          "Introduction",
          "Meeting the Audience’s Needs",
          "Planning Your Document’s Purpose, Scope, and Medium"
        ],
        "topicsRaw": "Introduction; Meeting the Audience’s Needs; Planning Your Document’s Purpose, Scope, and Medium"
      },
      {
        "id": "csit-2079-csc379-u3",
        "courseId": "csit-2079-csc379",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Writing Process",
        "lectureHours": 4.0,
        "topics": [
          "Introduction",
          "A Process for Technical Writing",
          "Planning",
          "Drafting and Revising",
          "Copyediting and Publishing",
          "Writing Collaboratively"
        ],
        "topicsRaw": "Introduction; A Process for Technical Writing; Planning; Drafting and Revising; Copyediting and Publishing; Writing Collaboratively"
      },
      {
        "id": "csit-2079-csc379-u4",
        "courseId": "csit-2079-csc379",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Brief Correspondence",
        "lectureHours": 4.0,
        "topics": [
          "Introduction",
          "Introduction to Text Messages",
          "E-mails",
          "Memos, and Letters",
          "Audience",
          "Prewriting",
          "Formatting",
          "Composing the Message"
        ],
        "topicsRaw": "Introduction; Introduction to Text Messages; E-mails; Memos, and Letters; Audience; Prewriting; Formatting; Composing the Message"
      },
      {
        "id": "csit-2079-csc379-u5",
        "courseId": "csit-2079-csc379",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Document Design and Graphics",
        "lectureHours": 4.0,
        "topics": [
          "Introduction",
          "Designing the Document",
          "Who Reads Graphics?",
          "Designing Graphics",
          "Constructing Graphics"
        ],
        "topicsRaw": "Introduction; Designing the Document; Who Reads Graphics?; Designing Graphics; Constructing Graphics"
      },
      {
        "id": "csit-2079-csc379-u6",
        "courseId": "csit-2079-csc379",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Writing for the Web",
        "lectureHours": 4.0,
        "topics": [
          "Introduction",
          "Getting Started on Web Pages",
          "Organizing and Designing Web Pages",
          "Writing Text for the Web",
          "Special Web Pages"
        ],
        "topicsRaw": "Introduction; Getting Started on Web Pages; Organizing and Designing Web Pages; Writing Text for the Web; Special Web Pages"
      },
      {
        "id": "csit-2079-csc379-u7",
        "courseId": "csit-2079-csc379",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Information Reports",
        "lectureHours": 5.0,
        "topics": [
          "Introduction",
          "Getting Started on Informative Reports",
          "Summary and Abstract",
          "Mechanism and Description",
          "Periodic Reports",
          "Progress Reports",
          "News Releases"
        ],
        "topicsRaw": "Introduction; Getting Started on Informative Reports; Summary and Abstract; Mechanism and Description; Periodic Reports; Progress Reports; News Releases"
      },
      {
        "id": "csit-2079-csc379-u8",
        "courseId": "csit-2079-csc379",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Employment Communication",
        "lectureHours": 5.0,
        "topics": [
          "Introduction",
          "Getting Started on Employment Communication",
          "Formatting and Organizing Resumes",
          "Types of Resumes",
          "Composing Resumes",
          "Composing Employment Letters"
        ],
        "topicsRaw": "Introduction; Getting Started on Employment Communication; Formatting and Organizing Resumes; Types of Resumes; Composing Resumes; Composing Employment Letters"
      },
      {
        "id": "csit-2079-csc379-u9",
        "courseId": "csit-2079-csc379",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Presentations",
        "lectureHours": 5.0,
        "topics": [
          "Introduction",
          "Getting Started on Presentations",
          "Planning",
          "Organizing and Composing",
          "Preparing",
          "Rehearsing",
          "Presenting",
          "Organizing a Group Presentation"
        ],
        "topicsRaw": "Introduction; Getting Started on Presentations; Planning; Organizing and Composing; Preparing; Rehearsing; Presenting; Organizing a Group Presentation"
      },
      {
        "id": "csit-2079-csc379-u10",
        "courseId": "csit-2079-csc379",
        "unitNumber": 10,
        "slug": "unit-10",
        "title": "Recommendation Reports",
        "lectureHours": 3.0,
        "topics": [
          "Introduction",
          "What Is a Recommendation Report?",
          "Starting a Recommendation Report",
          "Formatting and Organizing Recommendation Reports",
          "Composing Recommendation Reports"
        ],
        "topicsRaw": "Introduction; What Is a Recommendation Report?; Starting a Recommendation Report; Formatting and Organizing Recommendation Reports; Composing Recommendation Reports"
      },
      {
        "id": "csit-2079-csc379-u11",
        "courseId": "csit-2079-csc379",
        "unitNumber": 11,
        "slug": "unit-11",
        "title": "Proposals",
        "lectureHours": 3.0,
        "topics": [
          "Introduction",
          "What Is a Proposal?",
          "Getting Started on Proposal",
          "Composing Informal Proposals",
          "Composing Formal Proposals"
        ],
        "topicsRaw": "Introduction; What Is a Proposal?; Getting Started on Proposal; Composing Informal Proposals; Composing Formal Proposals"
      },
      {
        "id": "csit-2079-csc379-u12",
        "courseId": "csit-2079-csc379",
        "unitNumber": 12,
        "slug": "unit-12",
        "title": "Ethics in the Workplace",
        "lectureHours": 2.0,
        "topics": [
          "Introduction",
          "What Is Ethics?",
          "Creating a Culture of Ethics",
          "What Do you When Faces with an Ethical Dilemma?",
          "Why Is It So Difficult to Behave Ethically? Inside Track (Ask students to go through the ideas discussed in this section as they make much sense to writing. Explain if necessary.)"
        ],
        "topicsRaw": "Introduction; What Is Ethics?; Creating a Culture of Ethics; What Do you When Faces with an Ethical Dilemma?; Why Is It So Difficult to Behave Ethically? Inside Track (Ask students to go through the ideas discussed in this section as they make much sense to writing. Explain if necessary.)"
      }
    ],
    "textBooks": [
      "Smith-Worthington, Daelene and Sue Jefferson. Technical Writing for Success. 3rd ed. USA: Cengage Writing, 2011."
    ],
    "referenceBooks": [
      "Anderson, Paul V. Technical Communication: A Reader-Centered Approach. 7thed. USA: Wadsworth Publishing,",
      "2. Markel, Mike and Stuart A. Selber. Technical Communication. 12thedition. USA: Bedford Books,",
      "3. Tebeaux, Elizabeth and Sam Dragga. The Essentials of Technical Communication. 4thed. London: Oxford University Press, 2010."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 87-88",
    "theoryHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc380",
    "slug": "csc380-applied-logic",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC380",
    "title": "Applied Logic",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course covers different concepts of logic including arguments, proposition and syllogism, symbolic logic, quantification, fallacies, and reasoning.",
    "objectives": [
      "The objectives of this course are to  Understand Concept of Validity and Invalidity  Discuss argument and fallacy analysis techniques  Demonstrate proof of validity and invalidity  Understand Syllogistic rules and immediate inferences  Discuss inductive and casual reasoning"
    ],
    "units": [
      {
        "id": "csit-2079-csc380-u1",
        "courseId": "csit-2079-csc380",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Argument Analysis",
        "lectureHours": 6.0,
        "topics": [
          "1.1. Concept of Logic, Proposition and Arguments, Recognizing Arguments, Arguments vs Explanations, Validity and Truth, Deductive and Inductive Arguments",
          "1.2. Paraphrasing Arguments, Diagramming Arguments, Complex Argumentative Passages, Problems in Reasoning"
        ],
        "topicsRaw": "1.1. Concept of Logic, Proposition and Arguments, Recognizing Arguments, Arguments vs Explanations, Validity and Truth, Deductive and Inductive Arguments 1.2. Paraphrasing Arguments, Diagramming Arguments, Complex Argumentative Passages, Problems in Reasoning"
      },
      {
        "id": "csit-2079-csc380-u2",
        "courseId": "csit-2079-csc380",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Categorical Propositions and Syllogisms",
        "lectureHours": 10.0,
        "topics": [
          "12.1. Theory of Deduction, Classes of Categorical Propositions, Types Categorical Propositions, Quality, Quantity and Distribution, Square of Oppositions, Immediate Inferences, Venn Diagrams of Categorical Propositions.",
          "12.2. Standard form of Categorical Syllogism, Mood and Figure, Testing Validity by Using Venn Diagrams, Syllogistic Rules and Fallacies",
          "12.3. Syllogistic Arguments, Reducing Number of Terms, Translating Categorical Propositions into Standard Form, Enthymemes and Sorites"
        ],
        "topicsRaw": "12.1. Theory of Deduction, Classes of Categorical Propositions, Types Categorical Propositions, Quality, Quantity and Distribution, Square of Oppositions, Immediate Inferences, Venn Diagrams of Categorical Propositions. 12.2. Standard form of Categorical Syllogism, Mood and Figure, Testing Validity by Using Venn Diagrams, Syllogistic Rules and Fallacies 12.3. Syllogistic Arguments, Reducing Number of Terms, Translating Categorical Propositions into Standard Form, Enthymemes and Sorites"
      },
      {
        "id": "csit-2079-csc380-u3",
        "courseId": "csit-2079-csc380",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Symbolic Logic",
        "lectureHours": 12.0,
        "topics": [
          "13.1. Modern Logic and Symbolic Language, Conjunction, Disjunction, negation, Material Implication, Material Equivalence",
          "13.2. Argument Forms and Refutation by Analogy, Testing Validity of Arguments by using Truth Tables, Statement Forms, Logical Equivalences",
          "13.3. Valid Argument Forms, Formal Proof of Validity, Replacement Rules, Proof of Invalidity, Inconsistency"
        ],
        "topicsRaw": "13.1. Modern Logic and Symbolic Language, Conjunction, Disjunction, negation, Material Implication, Material Equivalence 13.2. Argument Forms and Refutation by Analogy, Testing Validity of Arguments by using Truth Tables, Statement Forms, Logical Equivalences 13.3. Valid Argument Forms, Formal Proof of Validity, Replacement Rules, Proof of Invalidity, Inconsistency"
      },
      {
        "id": "csit-2079-csc380-u4",
        "courseId": "csit-2079-csc380",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Quantification Theory",
        "lectureHours": 6.0,
        "topics": [
          "14.1. Need of Quantification, Singular Propositions, Types of Quantifiers, Representing Categorical Propositions in Quantification Theory",
          "14.2. Generalization and Instantiation, Proving Validity, Proving Invalidity"
        ],
        "topicsRaw": "14.1. Need of Quantification, Singular Propositions, Types of Quantifiers, Representing Categorical Propositions in Quantification Theory 14.2. Generalization and Instantiation, Proving Validity, Proving Invalidity"
      },
      {
        "id": "csit-2079-csc380-u5",
        "courseId": "csit-2079-csc380",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Fallacies",
        "lectureHours": 6.0,
        "topics": [
          "15.1. Concept and Classification of Fallacies, Fallacies of Relevance, Fallacies of Deductive Induction, Fallacies of Presumption, Fallacies of Ambiguity"
        ],
        "topicsRaw": "15.1. Concept and Classification of Fallacies, Fallacies of Relevance, Fallacies of Deductive Induction, Fallacies of Presumption, Fallacies of Ambiguity"
      },
      {
        "id": "csit-2079-csc380-u6",
        "courseId": "csit-2079-csc380",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Analogical and Casual Reasoning",
        "lectureHours": 5.0,
        "topics": [
          "16.1. Review of Induction and Deduction, Arguments by Analogy, Analogical Arguments, Refutation by Logical Analogy",
          "16.2. Cause and Effect, Casual Laws, Induction by Enumeration, Casual Analysis Methods, Limitations of Inductive Arguments"
        ],
        "topicsRaw": "16.1. Review of Induction and Deduction, Arguments by Analogy, Analogical Arguments, Refutation by Logical Analogy 16.2. Cause and Effect, Casual Laws, Induction by Enumeration, Casual Analysis Methods, Limitations of Inductive Arguments"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Irving M. Copy, Carl Cohen, Priyadarshi Jetli, Monica Prabhakar, Introduction to Logic, Pearson Publication, 14 th Edition, 2013",
      "Patrick J. Hurley, A Concise introduction to Logic, Wadsworth Publication, 12th Edition, 2014",
      "Peter Kreeft, Trent Doughherty, Socratic Logic: A Logic Text Using Socratic Method, Platonic Question, and Aristotelian Principles, St. Augustines Press, 3rd Edition 2010."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 89-90",
    "electiveGroup": "Elective II",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes realizing representation techniques and makes proper inferences. Student should be able to • Represent complex argumentative Passages by using Symbolic Logic • Generate proper reasoning and inferences to reach to the conclusion"
  },
  {
    "id": "csit-2079-csc381",
    "slug": "csc381-e-commerce",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC381",
    "title": "E-Commerce",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course covers the fundamental concepts of E-commerce and E-business models, and components of E-commerce system.",
    "objectives": [
      "The main objective of this course is to provide basic concepts of E-commerce, E-commerce Business Models, E-Payments, E-commerce Security, Digital Marketing, Search Engine Optimization, and Basics of Recommendation System."
    ],
    "units": [
      {
        "id": "csit-2079-csc381-u1",
        "courseId": "csit-2079-csc381",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 4.0,
        "topics": [
          "E-commerce, E-business, Features of E-commerce, Pure vs. Partial E-commerce, History of E-commerce, E-commerce Framework (People, Public Policy, Marketing and Advertisement, Support Services, Business Partnerships), Types of E-commerce: B2C, B2B, C2B, C2C, M- Commerce, U-commerce, Social-Ecommerce, Local E-commerce, Challenges in E- commerce, Status of E-commerce in Nepal, Overview of Electronic Transaction Act of Nepal"
        ],
        "topicsRaw": "E-commerce, E-business, Features of E-commerce, Pure vs. Partial E-commerce, History of E-commerce, E-commerce Framework (People, Public Policy, Marketing and Advertisement, Support Services, Business Partnerships), Types of E-commerce: B2C, B2B, C2B, C2C, M- Commerce, U-commerce, Social-Ecommerce, Local E-commerce, Challenges in E- commerce, Status of E-commerce in Nepal, Overview of Electronic Transaction Act of Nepal"
      },
      {
        "id": "csit-2079-csc381-u2",
        "courseId": "csit-2079-csc381",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "E-commerce Business Model",
        "lectureHours": 8.0,
        "topics": [
          "E-commerce Business Model, Elements of Business Model, Types of Revenue Models, B2C Business Models: E-tailer, Community Provider, Content Provider, Portal, Transaction Broker, Market Creator, Service Provider, B2B Business Models: Net Market Places (E- distributer, E-procurement, Exchanges, Industry Consortia), Private Industrial Networks (Single Firm, Industry Wide), Electronic Data Interchange (EDI), EDI Layered Architecture, EDI in E-commerce, E-commerce and Industry Value Chain, Firm Value Chain, Firm Value Web, Case Studies of Global and Local E-commerce Systems"
        ],
        "topicsRaw": "E-commerce Business Model, Elements of Business Model, Types of Revenue Models, B2C Business Models: E-tailer, Community Provider, Content Provider, Portal, Transaction Broker, Market Creator, Service Provider, B2B Business Models: Net Market Places (E- distributer, E-procurement, Exchanges, Industry Consortia), Private Industrial Networks (Single Firm, Industry Wide), Electronic Data Interchange (EDI), EDI Layered Architecture, EDI in E-commerce, E-commerce and Industry Value Chain, Firm Value Chain, Firm Value Web, Case Studies of Global and Local E-commerce Systems"
      },
      {
        "id": "csit-2079-csc381-u3",
        "courseId": "csit-2079-csc381",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Electronic Payment System",
        "lectureHours": 9.0,
        "topics": [
          "E-payment System, Online Credit Card Transaction, Online Stored Value Payment System, Digital and Mobile Wallet, Smart Cards, Social/Mobile Peer-to-Peer Payment Systems, Digital Cash/e-cash, E-Checks, Virtual Currency, Electronic Billing Presentment and Payment (EBPP) System, Auctioning in E-commerce (English, Dutch, Vickery, Double), SET Protocol, Features of SET, Participants in SET, Card Holder Registration, Merchant Registration, Purchase Request, Dual Signature, Payment Authorization, Payment Capture, Status of E-Payment Systems in Nepal, Case Studies of Global and Local Payment Systems"
        ],
        "topicsRaw": "E-payment System, Online Credit Card Transaction, Online Stored Value Payment System, Digital and Mobile Wallet, Smart Cards, Social/Mobile Peer-to-Peer Payment Systems, Digital Cash/e-cash, E-Checks, Virtual Currency, Electronic Billing Presentment and Payment (EBPP) System, Auctioning in E-commerce (English, Dutch, Vickery, Double), SET Protocol, Features of SET, Participants in SET, Card Holder Registration, Merchant Registration, Purchase Request, Dual Signature, Payment Authorization, Payment Capture, Status of E-Payment Systems in Nepal, Case Studies of Global and Local Payment Systems"
      },
      {
        "id": "csit-2079-csc381-u4",
        "courseId": "csit-2079-csc381",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Building E-commerce System",
        "lectureHours": 5.0,
        "topics": [
          "E-commerce Website/Software, Building Catalogs: Static, Dynamic, Building Shopping Cart, Transaction Processing, Development of E-commerce Website/Software: Databases, Application Programs, Integration with ERP Systems, Integration with Payment Gateways, Using Open Source CMS for Development of E-commerce Applications"
        ],
        "topicsRaw": "E-commerce Website/Software, Building Catalogs: Static, Dynamic, Building Shopping Cart, Transaction Processing, Development of E-commerce Website/Software: Databases, Application Programs, Integration with ERP Systems, Integration with Payment Gateways, Using Open Source CMS for Development of E-commerce Applications"
      },
      {
        "id": "csit-2079-csc381-u5",
        "courseId": "csit-2079-csc381",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Security in E-Commerce",
        "lectureHours": 7.0,
        "topics": [
          "E-commerce Security, Dimensions of E-commerce Security: Confidentiality, Integrity, Availability, Authenticity, Nonrepudiation, Privacy, Security Threats in E-commerce: Vulnerabilities in E-commerce, Malicious Code, Adware, Spyware, Social Engineering, Phishing, Hacking, Credit card fraud and Identity theft, Spoofing and Pharming, Client and Server Security, Data Transaction Security, Security Mechanisms: Cryptography, Hash Functions, Digital Signatures, Authentication, Access Controls, Intrusion Detection System, Secured Socket Layer(SSL)"
        ],
        "topicsRaw": "E-commerce Security, Dimensions of E-commerce Security: Confidentiality, Integrity, Availability, Authenticity, Nonrepudiation, Privacy, Security Threats in E-commerce: Vulnerabilities in E-commerce, Malicious Code, Adware, Spyware, Social Engineering, Phishing, Hacking, Credit card fraud and Identity theft, Spoofing and Pharming, Client and Server Security, Data Transaction Security, Security Mechanisms: Cryptography, Hash Functions, Digital Signatures, Authentication, Access Controls, Intrusion Detection System, Secured Socket Layer(SSL)"
      },
      {
        "id": "csit-2079-csc381-u6",
        "courseId": "csit-2079-csc381",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Digital Marketing",
        "lectureHours": 7.0,
        "topics": [
          "Digital Marketing, Online Advertisement, Ad Targeting, Search Engine Marketing, Keyword Advertising, Search Engine Optimization, Display Ad Marketing, Interstitial Ad, Video Ad, Advertising Exchanges, Programmatic Advertising, Real-Time Bidding, E-mail Marketing, Affiliate Marketing, Social Marketing, Mobile Marketing, Local Marketing, Online Marketing Metrics, Pricing Models for Online Advertisements, Case Studies: Facebook Marketing Tools, Twitter Marketing Tools, Pinterest Marketing Tools, Location Based Marketing Tools: Google AdSense"
        ],
        "topicsRaw": "Digital Marketing, Online Advertisement, Ad Targeting, Search Engine Marketing, Keyword Advertising, Search Engine Optimization, Display Ad Marketing, Interstitial Ad, Video Ad, Advertising Exchanges, Programmatic Advertising, Real-Time Bidding, E-mail Marketing, Affiliate Marketing, Social Marketing, Mobile Marketing, Local Marketing, Online Marketing Metrics, Pricing Models for Online Advertisements, Case Studies: Facebook Marketing Tools, Twitter Marketing Tools, Pinterest Marketing Tools, Location Based Marketing Tools: Google AdSense"
      },
      {
        "id": "csit-2079-csc381-u7",
        "courseId": "csit-2079-csc381",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Optimizing E-commerce Systems",
        "lectureHours": 5.0,
        "topics": [
          "Search Engine Optimization, Working mechinaism of Search Engines, On Page SEO, Off Page SEO, Page Ranks, Using Google Aanalytics, Social Media Analytics, Recommendation Systems: Collaborative, Content Based, Use of Recommendation Systems in E-commerce"
        ],
        "topicsRaw": "Search Engine Optimization, Working mechinaism of Search Engines, On Page SEO, Off Page SEO, Page Ranks, Using Google Aanalytics, Social Media Analytics, Recommendation Systems: Collaborative, Content Based, Use of Recommendation Systems in E-commerce"
      }
    ],
    "textBooks": [
      "Kenneth C. Laudon and Carol Guercio Traver, E-commerce Business Technology Society, Pearson",
      "Electronic Transaction ACT of Nepal",
      "SET Secure Electronic Transaction Specification Book 1: Business Description",
      "Efraim Turban, Jon Outland, David King, Jae Kyu Lee, Ting-Peng Liang, Deborrah C. Turban, Electronic Commerce A Managerial and Social Networks Perspective, Springer",
      "Gary P. Schneider, Electronic Commerce, Course Technology, Cengage Learning",
      "Colin Combe, Introduction to E-business Management and strategy, Elsevier",
      "Dave Chaffey, E-Business & E-Commerce Management Strategy, Implementation And Practice, Pearson",
      "Cristian Darie and Emilian Balanescu, Beginning PHP and MySQL E-Commerce From Novice to Professional, Apress",
      "Cristian Darie and Karli Watson, Beginning ASP.NET E-Commerce in C# From Novice to Professional, Apress",
      "Larry Ullaman, Effortless E-commerce with PHP and MySQL, New Riders",
      "Eric Enge, Stephan Spencer, Rand Fishkin, and Jessie C. Stricchiola foreword by John Battelle, The Art of SEO: Mastering Search Engine Optimization, O’Reilly",
      "Adam Clarke, SEO Learn Search Engine Optimization With Smart Internet Marketing Strategies: Learn SEO with smart internet marketing strategies",
      "Charu C. Aggrawal, Recommender Systems, Springer"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 91-93",
    "electiveGroup": "Elective II",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes developing E-commerce applications. The students are highly encouraged to use server side and client side scripting for developing the applications with categories, shopping carts, payment gateways. Students can also use open source ecommerce CMS frameworks and configure them to simulate e-commerce systems. The laboratory work for e-comerce optimization includes SEO tools like Google Analytics, Facebook Analytics, Twitter Analytics etc. Students can also implement basic recommendation system in the e- commerce systems."
  },
  {
    "id": "csit-2079-csc382",
    "slug": "csc382-automation-and-robotics",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC382",
    "title": "Automation and Robotics",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course provides the detailed idea about fields of robotics and its control mechanisms.",
    "objectives": [
      "The main objective is to provide information on various parts of robots and idea on fields of robotics. It alsofocuses on various kinematics and inverse kinematics of robots, trajectory planning of robots and to study the control of robots for some specific applications."
    ],
    "units": [
      {
        "id": "csit-2079-csc382-u1",
        "courseId": "csit-2079-csc382",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 8.0,
        "topics": [
          "Definition and Origin of Robotics, Types of Robotics, Major Components, Historical development of Robot, Robotic System and Robot anatomy, Degrees of freedom, Coordinate System and its type Asimov's laws of robotics, Dynamic stabilization of robots"
        ],
        "topicsRaw": "Definition and Origin of Robotics, Types of Robotics, Major Components, Historical development of Robot, Robotic System and Robot anatomy, Degrees of freedom, Coordinate System and its type Asimov's laws of robotics, Dynamic stabilization of robots"
      },
      {
        "id": "csit-2079-csc382-u2",
        "courseId": "csit-2079-csc382",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Power Sources and Sensors",
        "lectureHours": 8.0,
        "topics": [
          "Hydraulic, pneumatic and electric drives, determination of HP of motor and gearing ratio, variable speed arrangements, path determination, micro machines in robotics, machine vision, ranging, laser, acoustic, magnetic, fiber optic and tactile sensors."
        ],
        "topicsRaw": "Hydraulic, pneumatic and electric drives, determination of HP of motor and gearing ratio, variable speed arrangements, path determination, micro machines in robotics, machine vision, ranging, laser, acoustic, magnetic, fiber optic and tactile sensors."
      },
      {
        "id": "csit-2079-csc382-u3",
        "courseId": "csit-2079-csc382",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Manipulators, Actuators, and Grippers",
        "lectureHours": 8.0,
        "topics": [
          "Manipulators, Classification, Construction of manipulators, manipulator dynamics and force control, electronic and pneumatic manipulator control, End effectors, Loads and Forces, Grippers, design considerations, Robot motion Control, Position Sensing"
        ],
        "topicsRaw": "Manipulators, Classification, Construction of manipulators, manipulator dynamics and force control, electronic and pneumatic manipulator control, End effectors, Loads and Forces, Grippers, design considerations, Robot motion Control, Position Sensing"
      },
      {
        "id": "csit-2079-csc382-u4",
        "courseId": "csit-2079-csc382",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Kinematics and Path Planning",
        "lectureHours": 8.0,
        "topics": [
          "Solution of Inverse Kinematics Problem, Multiple Solution Jacobian Work Envelop, Hill Climbing Techniques, Robot Programming Languages"
        ],
        "topicsRaw": "Solution of Inverse Kinematics Problem, Multiple Solution Jacobian Work Envelop, Hill Climbing Techniques, Robot Programming Languages"
      },
      {
        "id": "csit-2079-csc382-u5",
        "courseId": "csit-2079-csc382",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Process Control",
        "lectureHours": 8.0,
        "topics": [
          "Process Control and Types, On-Off Control Systems, Proportional Control Systems, Proportional Plus Integral (PI) Control Systems, Three Mode Control (PID) Control Systems, Process Control Tuning."
        ],
        "topicsRaw": "Process Control and Types, On-Off Control Systems, Proportional Control Systems, Proportional Plus Integral (PI) Control Systems, Three Mode Control (PID) Control Systems, Process Control Tuning."
      },
      {
        "id": "csit-2079-csc382-u6",
        "courseId": "csit-2079-csc382",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Case Studies",
        "lectureHours": 5.0,
        "topics": [
          "Multiple robots, Machine Interface, Robots in Manufacturing and not-Manufacturing Application, Robot Cell Design, Selection of a Robot"
        ],
        "topicsRaw": "Multiple robots, Machine Interface, Robots in Manufacturing and not-Manufacturing Application, Robot Cell Design, Selection of a Robot"
      }
    ],
    "textBooks": [
      "Mikell P. Weiss G.M., Nagel R.N., Odraj N.G., Industrial Robotics, McGraw Hill.",
      "Ghosh, Control in Robotics and Automation: Sensor Based Integration, Allied Publishers."
    ],
    "referenceBooks": [
      "Jain K.C. and Aggarwal B.E., Robotics – Principles and Practice , Khanna Publishers",
      "Schuler, C.A. and McNamee, W.L. Modern Industrial Electronics , Macmillan/McGraw-Hill",
      "Klafter R.D., Chimielewski T.A., Negin M., Robotic Engineering – An Integrated Approach, Prentice Hall of India.",
      "Deb.S.R., Robotics Technology and Flexible Automation , John Wiley, USA",
      "5. Asfahl C.R., Robots and Manufacturing Automation , John Wiley, USA 1992",
      "Mc Kerrow P.J. Introduction to Robotics, Addison Wesley, USA,",
      "7. Issac Asimov I. Robot, Ballantine Books, New York, 1986."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 94-95",
    "electiveGroup": "Elective II",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work should be focused on implementation of sensors, design of control systems. It should also deal with developing programs related Robot design and control using python."
  },
  {
    "id": "csit-2079-csc383",
    "slug": "csc383-neural-networks",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC383",
    "title": "Neural Networks",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "The course introduces the underlying principles and design of Neural Network. The course covers the basics concepts of Neural Network including: its architecture, learning processes, single layer and multilayer perceptron followed by Recurrent Neural Network",
    "objectives": [
      "The course objective is to demonstrate the concept of supervised learning, unsupervised learning in conjunction with different architectures of Neural Network"
    ],
    "units": [
      {
        "id": "csit-2079-csc383-u1",
        "courseId": "csit-2079-csc383",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Neural Network",
        "lectureHours": 4.0,
        "topics": [
          "Basics of neural networks and human brain, Models of a neuron, Neural Network viewed as Directed Graphs, Feedback, Network Architectures, Knowledge Representation, Learning Processes, Learning Tasks"
        ],
        "topicsRaw": "Basics of neural networks and human brain, Models of a neuron, Neural Network viewed as Directed Graphs, Feedback, Network Architectures, Knowledge Representation, Learning Processes, Learning Tasks"
      },
      {
        "id": "csit-2079-csc383-u2",
        "courseId": "csit-2079-csc383",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Rosenblatt’s Perceptron",
        "lectureHours": 3.0,
        "topics": [
          "Introduction, Perceptron, The Perceptron Convergence Theorem, Relation between the Perceptron and Bayes Classifier for a Gaussian Environment, The Batch Perceptron Algorithm"
        ],
        "topicsRaw": "Introduction, Perceptron, The Perceptron Convergence Theorem, Relation between the Perceptron and Bayes Classifier for a Gaussian Environment, The Batch Perceptron Algorithm"
      },
      {
        "id": "csit-2079-csc383-u3",
        "courseId": "csit-2079-csc383",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Model Building through Regression",
        "lectureHours": 5.0,
        "topics": [
          "Introduction, Linear Regression Model: Preliminary Considerations, Maximum a Posteriori Estimation of the Parameter Vector, Relationship Between Regularized Least-Squares Estimation and Map Estimation, Computer Experiment: Pattern Classification, The Minimum -Description-Length Principle, Finite Sample-Size Considerations, The instrumental- Variables Method"
        ],
        "topicsRaw": "Introduction, Linear Regression Model: Preliminary Considerations, Maximum a Posteriori Estimation of the Parameter Vector, Relationship Between Regularized Least-Squares Estimation and Map Estimation, Computer Experiment: Pattern Classification, The Minimum -Description-Length Principle, Finite Sample-Size Considerations, The instrumental- Variables Method"
      },
      {
        "id": "csit-2079-csc383-u4",
        "courseId": "csit-2079-csc383",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "The Least-Mean-Square Algorithm",
        "lectureHours": 5.0,
        "topics": [
          "Introduction, Filtering Structure of the LMS Algorithm, Unconstrained Optimization: A Review, The Wiener Filter, The Least-Mean-Square Algorithm, Markov Model Portraying the Deviation of the LMS Algorithm from the Wiener Filter, The Langevin Equation: Characterization of Brownian Motion, Kushner’s Direct-Averaging Method, Statistical LMS Learning Theory for Small Learning-Rate Parameter, Virtues and Limitations of the LMS Algorithm, Learning-Rate Annealing Schedules"
        ],
        "topicsRaw": "Introduction, Filtering Structure of the LMS Algorithm, Unconstrained Optimization: A Review, The Wiener Filter, The Least-Mean-Square Algorithm, Markov Model Portraying the Deviation of the LMS Algorithm from the Wiener Filter, The Langevin Equation: Characterization of Brownian Motion, Kushner’s Direct-Averaging Method, Statistical LMS Learning Theory for Small Learning-Rate Parameter, Virtues and Limitations of the LMS Algorithm, Learning-Rate Annealing Schedules"
      },
      {
        "id": "csit-2079-csc383-u5",
        "courseId": "csit-2079-csc383",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Multilayer Perceptron",
        "lectureHours": 8.0,
        "topics": [
          "Introduction, Batch Learning and On-Line Learning, The Back-Propagation Algorithm, XOR problem, Heuristics for Making the back-propagation Algorithm Perform Better, Back Propagation and Differentiation, The Hessian and Its Role in On-Line Learning, Optimal Annealing and Adaptive Control of the Learning Rate, Generalization, Approximations of Functions, Cross Validation, Complexity Regularization and Network Pruning, Virtues and Limitations of Back-Propagation Learning, Supervised Learning Viewed as Optimization Problem, Convolutional Networks, Nonlinear Filtering, Small-Scale Versus Large-Scale Learning Problems"
        ],
        "topicsRaw": "Introduction, Batch Learning and On-Line Learning, The Back-Propagation Algorithm, XOR problem, Heuristics for Making the back-propagation Algorithm Perform Better, Back Propagation and Differentiation, The Hessian and Its Role in On-Line Learning, Optimal Annealing and Adaptive Control of the Learning Rate, Generalization, Approximations of Functions, Cross Validation, Complexity Regularization and Network Pruning, Virtues and Limitations of Back-Propagation Learning, Supervised Learning Viewed as Optimization Problem, Convolutional Networks, Nonlinear Filtering, Small-Scale Versus Large-Scale Learning Problems"
      },
      {
        "id": "csit-2079-csc383-u6",
        "courseId": "csit-2079-csc383",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Kernel Methods and Radial-Basis Function Networks",
        "lectureHours": 7.0,
        "topics": [
          "Introduction, Cover’s Theorem on the separability of Patterns, The Interpolation problem, Radial-Basis-Function Networks, K-Means Clustering, Recursive Least-Squares Estimation of the Weight Vector, Hybrid Learning Procedure for RBF Networks, Kernel Regression and Its Relation to RBF Networks"
        ],
        "topicsRaw": "Introduction, Cover’s Theorem on the separability of Patterns, The Interpolation problem, Radial-Basis-Function Networks, K-Means Clustering, Recursive Least-Squares Estimation of the Weight Vector, Hybrid Learning Procedure for RBF Networks, Kernel Regression and Its Relation to RBF Networks"
      },
      {
        "id": "csit-2079-csc383-u7",
        "courseId": "csit-2079-csc383",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Self-Organizing Maps",
        "lectureHours": 6.0,
        "topics": [
          "Introduction, Two Basic Feature-Mapping Models, Self-Organizing Map, Properties of the Feature Map, Contextual Maps, Hierarchical Vector Quantization, Kernel Self-Organizing Map, Relationship between Kernel SOM and Kullback-Leibler Divergence"
        ],
        "topicsRaw": "Introduction, Two Basic Feature-Mapping Models, Self-Organizing Map, Properties of the Feature Map, Contextual Maps, Hierarchical Vector Quantization, Kernel Self-Organizing Map, Relationship between Kernel SOM and Kullback-Leibler Divergence"
      },
      {
        "id": "csit-2079-csc383-u8",
        "courseId": "csit-2079-csc383",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Dynamic Driven Recurrent Networks",
        "lectureHours": 7.0,
        "topics": [
          "Introduction, Recurrent Network Architectures, Universal Approximation Theorem, Controllability and Observability, Computational Power of Recurrent Networks, Learning Algorithms, Back Propagation through Time, Real-Time Recurrent Learning, Vanishing Gradients in Recurrent Networks, Supervised Training Framework for Recurrent Networks Using Non Sate Estimators, Adaptivity Considerations, Case Study: Model Reference Applied to Neurocontrol"
        ],
        "topicsRaw": "Introduction, Recurrent Network Architectures, Universal Approximation Theorem, Controllability and Observability, Computational Power of Recurrent Networks, Learning Algorithms, Back Propagation through Time, Real-Time Recurrent Learning, Vanishing Gradients in Recurrent Networks, Supervised Training Framework for Recurrent Networks Using Non Sate Estimators, Adaptivity Considerations, Case Study: Model Reference Applied to Neurocontrol"
      }
    ],
    "textBooks": [
      "Simon Haykin, Neural Networks and Learning Machines, 3 rd Edition, Pearson"
    ],
    "referenceBooks": [
      "Christopher M. Bishop, Neural Networks for Pattern Recognition, Oxford University Press, 2003",
      "Martin T. Hagan, Neural Network Design, 2 nd Edition PWS pub co."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 96-97",
    "electiveGroup": "Elective II",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Practical should be focused on Single Layer Perceptron, Multilayer Perceptron, Supervised Learning, Unsupervised Learning, Recurrent Neural Network, Linear Prediction and Pattern Classification"
  },
  {
    "id": "csit-2079-csc384",
    "slug": "csc384-computer-hardware-design",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC384",
    "title": "Computer Hardware Design",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course provides the detailed idea about the design of computer hardware.",
    "objectives": [
      "The main objective is to provide information on various computer hardware and their design. It focuses on various concepts regarding processor, memory and arithmetic operations. It also emphasizes on multicores, multiprocessors and clusters. It also deals with non-functional requirements that play vital role in the design."
    ],
    "units": [
      {
        "id": "csit-2079-csc384-u1",
        "courseId": "csit-2079-csc384",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Computer Abstractions and Technology",
        "lectureHours": 3.0,
        "topics": [
          "Introduction, Performance, The Power Wall, The Sea Change: The Switch from Uniprocessors to Multiprocessors, Manufacturing and Benchmarking the AMD Opteron X4"
        ],
        "topicsRaw": "Introduction, Performance, The Power Wall, The Sea Change: The Switch from Uniprocessors to Multiprocessors, Manufacturing and Benchmarking the AMD Opteron X4"
      },
      {
        "id": "csit-2079-csc384-u2",
        "courseId": "csit-2079-csc384",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Instructions: Language of the Computer",
        "lectureHours": 8.0,
        "topics": [
          "Introduction, Operations of the Computer Hardware, Operands of the Computer Hardware, Signed and Unsigned Numbers, Representing Instructions in the Computer, Logical Operations,Instructions for Making Decisions, Supporting Procedures in Computer Hardware, MIPS Addressing for 32-Bit Immediates and Addresses, Parallelism and Instructions, Translating and Starting a Program, Arrays versus Pointers, Advanced Material: Compiling C and Interpreting Java, ARM Instructions, x86 Instructions."
        ],
        "topicsRaw": "Introduction, Operations of the Computer Hardware, Operands of the Computer Hardware, Signed and Unsigned Numbers, Representing Instructions in the Computer, Logical Operations,Instructions for Making Decisions, Supporting Procedures in Computer Hardware, MIPS Addressing for 32-Bit Immediates and Addresses, Parallelism and Instructions, Translating and Starting a Program, Arrays versus Pointers, Advanced Material: Compiling C and Interpreting Java, ARM Instructions, x86 Instructions."
      },
      {
        "id": "csit-2079-csc384-u3",
        "courseId": "csit-2079-csc384",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Arithmetic for Computers",
        "lectureHours": 5.0,
        "topics": [
          "Introduction, Addition and Subtraction, Multiplication, Division, Floating Point, Parallelism and Computer Arithmetic: Associativity, Real Stuff: Floating Point in the x86."
        ],
        "topicsRaw": "Introduction, Addition and Subtraction, Multiplication, Division, Floating Point, Parallelism and Computer Arithmetic: Associativity, Real Stuff: Floating Point in the x86."
      },
      {
        "id": "csit-2079-csc384-u4",
        "courseId": "csit-2079-csc384",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "The Processor",
        "lectureHours": 8.0,
        "topics": [
          "Introduction, Logic Design Conventions, Building a Data path, A Simple Implementation Scheme, An Overview of Pipelining, Pipelined Data path and Control, Data Hazards: Forwarding versus Stalling, Control Hazards, Exceptions, Parallelism and Advanced Instruction-Level Parallelism, Real Stuff: the AMD Opteron X4 Pipeline, Advanced Topic: an Introduction to Digital DesignUsing a Hardware Design Language to Describe andModel a Pipeline and More Pipelining Illustrations."
        ],
        "topicsRaw": "Introduction, Logic Design Conventions, Building a Data path, A Simple Implementation Scheme, An Overview of Pipelining, Pipelined Data path and Control, Data Hazards: Forwarding versus Stalling, Control Hazards, Exceptions, Parallelism and Advanced Instruction-Level Parallelism, Real Stuff: the AMD Opteron X4 Pipeline, Advanced Topic: an Introduction to Digital DesignUsing a Hardware Design Language to Describe andModel a Pipeline and More Pipelining Illustrations."
      },
      {
        "id": "csit-2079-csc384-u5",
        "courseId": "csit-2079-csc384",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Large and Fast: Exploiting Memory Hierarchy",
        "lectureHours": 8.0,
        "topics": [
          "Introduction, The Basics of Caches, Measuring and Improving Cache Performance, Virtual Memory, A Common Framework for Memory Hierarchies, Virtual Machines, Using a Finite- State Machine to Control a Simple Cache, Parallelism and Memory Hierarchies: Cache Coherence, Advanced Material: Implementing Cache Controllers, Real Stuff: the AMD Opteron X4 and Intel Nehalem Memory Hierarchies."
        ],
        "topicsRaw": "Introduction, The Basics of Caches, Measuring and Improving Cache Performance, Virtual Memory, A Common Framework for Memory Hierarchies, Virtual Machines, Using a Finite- State Machine to Control a Simple Cache, Parallelism and Memory Hierarchies: Cache Coherence, Advanced Material: Implementing Cache Controllers, Real Stuff: the AMD Opteron X4 and Intel Nehalem Memory Hierarchies."
      },
      {
        "id": "csit-2079-csc384-u6",
        "courseId": "csit-2079-csc384",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Storage and Other I/O Topics",
        "lectureHours": 5.0,
        "topics": [
          "Introduction, Dependability, Reliability, and Availability, Disk Storage, Flash Storage, Connecting Processors, Memory, and I/O Devices, Interfacing I/O Devices to the Processor, Memory, and Operating System, I/O Performance Measures: Examples from Disk and File Systems, Designing an I/O System, Parallelism and I/O: Redundant Arrays of Inexpensive Disks, Real Stuff: Sun Fire x4 Server, Advanced Topics: Networks."
        ],
        "topicsRaw": "Introduction, Dependability, Reliability, and Availability, Disk Storage, Flash Storage, Connecting Processors, Memory, and I/O Devices, Interfacing I/O Devices to the Processor, Memory, and Operating System, I/O Performance Measures: Examples from Disk and File Systems, Designing an I/O System, Parallelism and I/O: Redundant Arrays of Inexpensive Disks, Real Stuff: Sun Fire x4 Server, Advanced Topics: Networks."
      },
      {
        "id": "csit-2079-csc384-u7",
        "courseId": "csit-2079-csc384",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Multicores, Multiprocessors, and Clusters",
        "lectureHours": 8.0,
        "topics": [
          "Introduction, The Difficulty of Creating Parallel Processing Programs, Shared Memory Multiprocessors, Clusters and Other Message-Passing Multiprocessors, Hardware Multithreading, SISD, MIMD, SIMD, SPMD, and Vector, Introduction to Graphics Processing Units, Introduction to Multiprocessor Network Topologies, Multiprocessor Benchmarks, Roofline: A Simple Performance Model, Real Stuff: Benchmarking Four Multicores Using theRoofline Model."
        ],
        "topicsRaw": "Introduction, The Difficulty of Creating Parallel Processing Programs, Shared Memory Multiprocessors, Clusters and Other Message-Passing Multiprocessors, Hardware Multithreading, SISD, MIMD, SIMD, SPMD, and Vector, Introduction to Graphics Processing Units, Introduction to Multiprocessor Network Topologies, Multiprocessor Benchmarks, Roofline: A Simple Performance Model, Real Stuff: Benchmarking Four Multicores Using theRoofline Model."
      }
    ],
    "textBooks": [
      "David A. Patterson and John L. Hennessy., Computer Organization and Design: The Hardware/Software Interface, 4th Edition."
    ],
    "referenceBooks": [
      "M. M. Mano., Computer Organization, 3 rd Edition",
      "M. M. Mano., Computer System Architecture, 3 rd Edition"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 98-99",
    "electiveGroup": "Elective II",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The practical work should focus on use of hardware design language and programming. It should alsofocus on x86 instructions. There should also be practical related to processor, memory, clusters, multithreading, Interfaces, pipelining."
  },
  {
    "id": "csit-2079-csc385",
    "slug": "csc385-cognitive-science",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 6,
    "courseCode": "CSC385",
    "title": "Cognitive Science",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60 + 20 + 20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course covers the fundamental concepts of cognitive science and brain computation.",
    "objectives": [
      "The main objective of this course is to provide basic knowledge of web cognition process, mind theory, physical symbol systems, cognitive systems, concepts of brain mappings and neural network structures."
    ],
    "units": [
      {
        "id": "csit-2079-csc385-u1",
        "courseId": "csit-2079-csc385",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 7.0,
        "topics": [
          "Cognition Process, Cognitive Psychology, Cognitive Science",
          "Foundations of Cognitive Science, Cognitive Science and Multi-disciplinary",
          "Machines and Minds",
          "Laws thoughts to binary logic",
          "Classical Cognitive Science",
          "Connectionist Cognitive Science",
          "Mind body Problem",
          "Turing Response to Mind Body Problem",
          "Pinker, Penerose and Searle’s Responses to Mind Body Problem",
          "Representational Theory of Mind",
          "Theories of Mental Representation: Minimal Analysis of mental representation, Resemblance theories of mental representation, Casual covariation theories of mental representation, internal roles theories of mental representation"
        ],
        "topicsRaw": "Cognition Process, Cognitive Psychology, Cognitive Science; Foundations of Cognitive Science, Cognitive Science and Multi-disciplinary; Machines and Minds; Laws thoughts to binary logic; Classical Cognitive Science; Connectionist Cognitive Science; Mind body Problem; Turing Response to Mind Body Problem; Pinker, Penerose and Searle’s Responses to Mind Body Problem; Representational Theory of Mind; Theories of Mental Representation: Minimal Analysis of mental representation, Resemblance theories of mental representation, Casual covariation theories of mental representation, internal roles theories of mental representation"
      },
      {
        "id": "csit-2079-csc385-u2",
        "courseId": "csit-2079-csc385",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Precursors of Cognitive Science",
        "lectureHours": 5.0,
        "topics": [
          "Behaviorism",
          "Theory of Computation and Algorithms",
          "Algorithms and Turing Machines",
          "Marr’s Three Level of Computation",
          "Linguistics and Formal Language",
          "Information Processing Models in Psychology"
        ],
        "topicsRaw": "Behaviorism; Theory of Computation and Algorithms; Algorithms and Turing Machines; Marr’s Three Level of Computation; Linguistics and Formal Language; Information Processing Models in Psychology"
      },
      {
        "id": "csit-2079-csc385-u3",
        "courseId": "csit-2079-csc385",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Psycological Perspective of Cognition",
        "lectureHours": 5.0,
        "topics": [
          "Cognitive Models of Memory, Atkinson-Shiffrin’s Model, Tulving’s Model, Mental Imagery, Kosslyn’s View, Moyer’s View, Peterson’s View, Cognitive Maps, Problem Understanding, States of Cognition, Cognition in AI"
        ],
        "topicsRaw": "Cognitive Models of Memory, Atkinson-Shiffrin’s Model, Tulving’s Model, Mental Imagery, Kosslyn’s View, Moyer’s View, Peterson’s View, Cognitive Maps, Problem Understanding, States of Cognition, Cognition in AI"
      },
      {
        "id": "csit-2079-csc385-u4",
        "courseId": "csit-2079-csc385",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Physical Symbol System and Language of Thought",
        "lectureHours": 7.0,
        "topics": [
          "Physical Symbol System Hypothesis",
          "Symbol and Symbol Systems",
          "Problem Solving by Symbol Structure",
          "Physical Symbol System to Language of Thoughts",
          "The Computer Model of the Mind",
          "Syntax and the Language of Thought: Fodor’s Argument for the Language of Thought Hypothesis",
          "The Chinese Room Argument",
          "Chinese Room and Turing Test",
          "The Symbol Ground Problem"
        ],
        "topicsRaw": "Physical Symbol System Hypothesis; Symbol and Symbol Systems; Problem Solving by Symbol Structure; Physical Symbol System to Language of Thoughts; The Computer Model of the Mind; Syntax and the Language of Thought: Fodor’s Argument for the Language of Thought Hypothesis; The Chinese Room Argument; Chinese Room and Turing Test; The Symbol Ground Problem"
      },
      {
        "id": "csit-2079-csc385-u5",
        "courseId": "csit-2079-csc385",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Cognitive System",
        "lectureHours": 4.0,
        "topics": [
          "Cognitive System",
          "Architecture for intelligent agents",
          "Modularity of Mind",
          "Modularity Hypothesis",
          "The ACT-R/PM architecture"
        ],
        "topicsRaw": "Cognitive System; Architecture for intelligent agents; Modularity of Mind; Modularity Hypothesis; The ACT-R/PM architecture"
      },
      {
        "id": "csit-2079-csc385-u6",
        "courseId": "csit-2079-csc385",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Brain Mapping",
        "lectureHours": 6.0,
        "topics": [
          "Structure and Function in Brain",
          "Anatomical Connectivity",
          "Cognitive Functioning Techniques from Neuroscience",
          "Mapping the brain’s electrical activity: EEG and MEG",
          "Mapping the brain’s blood flow and blood oxygen levels: PET and fMRI",
          "Attention",
          "Visuospatial attention"
        ],
        "topicsRaw": "Structure and Function in Brain; Anatomical Connectivity; Cognitive Functioning Techniques from Neuroscience; Mapping the brain’s electrical activity: EEG and MEG; Mapping the brain’s blood flow and blood oxygen levels: PET and fMRI; Attention; Visuospatial attention"
      },
      {
        "id": "csit-2079-csc385-u7",
        "courseId": "csit-2079-csc385",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Mind Reading",
        "lectureHours": 5.0,
        "topics": [
          "Metarepresentation",
          "Metarepresentation, autism, and theory of mind",
          "Mind Reading System",
          "Understanding False Belief",
          "Mind Reading as Simulation"
        ],
        "topicsRaw": "Metarepresentation; Metarepresentation, autism, and theory of mind; Mind Reading System; Understanding False Belief; Mind Reading as Simulation"
      },
      {
        "id": "csit-2079-csc385-u8",
        "courseId": "csit-2079-csc385",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Neural Networks and Distributed Information Processing",
        "lectureHours": 6.0,
        "topics": [
          "Neurally Inspired Models of Information Processing",
          "Single-Layer Networks and Boolean Functions",
          "Multilayer Networks",
          "Information Processing in Neural Networks",
          "Language Learning in Neural Networks",
          "Neural Network Models of Children’s Physical Reasoning"
        ],
        "topicsRaw": "Neurally Inspired Models of Information Processing; Single-Layer Networks and Boolean Functions; Multilayer Networks; Information Processing in Neural Networks; Language Learning in Neural Networks; Neural Network Models of Children’s Physical Reasoning"
      }
    ],
    "textBooks": [
      "José Luis Bermúdez, Cognitive Science: An Introduction to the Science of the Mind, Cambridge University Press",
      "Michael R. W. Dawson , Mind, Body, World: Foundations of Cognitive Science, UBC Press",
      "Daniel Kolak, William Hirstein, Peter Mandik, Jonathan Waskan, Cognitive Science, An Introduction to Mind and Brain, Routledge Taylor and Francis Group",
      "Amit Konar – Artificial Intelligence and Soft computing: Behavioral and Cognitive Modeling of the Human Brain, CRC Press"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 100-101",
    "electiveGroup": "Elective II",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes implementing and simulating the concepts of cognition process, intelligent agents, neural networks. In addition, laboratory work can be extended to use the tools like PSY Toolkit, PsyNeuLink etc."
  }
];
