import { BachelorCourse } from '../../types/bachelors';

export const CSIT_COURSES_SEM_7_TO_8: BachelorCourse[] = [
  {
    "id": "csit-2079-csc419",
    "slug": "csc419-advanced-java-programming",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC419",
    "title": "Advanced Java Programming",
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
    "description": "This course familiarizes students with basic as well as advanced features of Java Programming Emphasis will be given to GUI and event -driven programming, Database Connectivity, Socket Programming, Servlets and JSP Technology, and Distributed Programming.",
    "objectives": [
      "The main objective of this course is to",
      "Introduce basic concepts of Java Programming.",
      "Exemplify the concept of GUI programming and JDBC",
      "Demonstrate socket programming. remote objects, and servlet and JSP Technology"
    ],
    "units": [
      {
        "id": "csit-2079-csc419-u1",
        "courseId": "csit-2079-csc419",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Programming in Java",
        "lectureHours": 8.0,
        "topics": [
          "1.1. Java Architecture, Java Buzzwords, Path and ClassPath variables, Sample Java Program, Compiling and Running Java Programs.",
          "1.2. Arrays, for each loop, Class and Object, Overloading, Access Privileges, Interface, Inner Class, Final and Static Modifiers, Packages, Inheritance, Overriding.",
          "1.3. Handling Exceptions: Try, Catch, Finally, Throws , and Throw keywords, Creating Exception Class",
          "1.4. Concurrency: Introduction, Thread States , Writing Multithreaded Programs, Thread Properties, Thread Synchronization, Thread Priorities",
          "1.5. Working with Files: Byte Stream Classes, Character Stream Classes, Random Access File, Reading and Writing Objects."
        ],
        "topicsRaw": "1.1. Java Architecture, Java Buzzwords, Path and ClassPath variables, Sample Java Program, Compiling and Running Java Programs. 1.2. Arrays, for each loop, Class and Object, Overloading, Access Privileges, Interface, Inner Class, Final and Static Modifiers, Packages, Inheritance, Overriding. 1.3. Handling Exceptions: Try, Catch, Finally, Throws , and Throw keywords, Creating Exception Class 1.4. Concurrency: Introduction, Thread States , Writing Multithreaded Programs, Thread Properties, Thread Synchronization, Thread Priorities 1.5. Working with Files: Byte Stream Classes, Character Stream Classes, Random Access File, Reading and Writing Objects."
      },
      {
        "id": "csit-2079-csc419-u2",
        "courseId": "csit-2079-csc419",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "User Interface Components with Swing",
        "lectureHours": 10.0,
        "topics": [
          "2.1. Introduction: Concept of AWT, AWT vs Swing, Java Applets, Applet Life Cycle, Swing Class Hierarchy, Component and Containers",
          "2.2. Layout Management: No Layout, Flow layout, Border Layout, Grid Layout, Gridbag Layout, Group Layout.",
          "2.3. GUI Controls: Text Fields, Password Fields, Text Areas, Scroll Pane, Label s, Check Boxes, Radio Buttons, Borders, Combo Boxes, Sliders",
          "2.4. Menu, Menu Item, Icons in Menu Items, Check B ox and Radio Buttons in Menu Items, Pop-up Menus, Keyboard Mnemonics and Ac celerators, Enabling and Disabling Menu Items, Toolbars, Tooltips",
          "2.5. Option Dialogs, Creati ng Dialogs, File Choosers, Color Choosers , Internal Frames, Frames, Tables, Trees, and Tables."
        ],
        "topicsRaw": "2.1. Introduction: Concept of AWT, AWT vs Swing, Java Applets, Applet Life Cycle, Swing Class Hierarchy, Component and Containers 2.2. Layout Management: No Layout, Flow layout, Border Layout, Grid Layout, Gridbag Layout, Group Layout. 2.3. GUI Controls: Text Fields, Password Fields, Text Areas, Scroll Pane, Label s, Check Boxes, Radio Buttons, Borders, Combo Boxes, Sliders 2.4. Menu, Menu Item, Icons in Menu Items, Check B ox and Radio Buttons in Menu Items, Pop-up Menus, Keyboard Mnemonics and Ac celerators, Enabling and Disabling Menu Items, Toolbars, Tooltips 2.5. Option Dialogs, Creati ng Dialogs, File Choosers, Color Choosers , Internal Frames, Frames, Tables, Trees, and Tables."
      },
      {
        "id": "csit-2079-csc419-u3",
        "courseId": "csit-2079-csc419",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Event Handling",
        "lectureHours": 4.0,
        "topics": [
          "3.1. Event Handling Concept, Listener Interfaces, Using Action Commands, Adapter Classes",
          "3.2. Handling Action Events, Key Events, Foc us Events, Mouse Event, Window Event, Item Events"
        ],
        "topicsRaw": "3.1. Event Handling Concept, Listener Interfaces, Using Action Commands, Adapter Classes 3.2. Handling Action Events, Key Events, Foc us Events, Mouse Event, Window Event, Item Events"
      },
      {
        "id": "csit-2079-csc419-u4",
        "courseId": "csit-2079-csc419",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Database Connectivity",
        "lectureHours": 4.0,
        "topics": [
          "4.1. JDBC Architecture, JDBC Driver Types, JDBC Configuration , Managing Connections, Statements, Result Set, SQL Exceptions",
          "4.2. DDL and DML Operations using Java, Prepared Statements, Multiple Results, Scrollable Result Sets, Updateable Result Sets, Row Sets and Cached Row Sets, Transactions, SQL Escapes."
        ],
        "topicsRaw": "4.1. JDBC Architecture, JDBC Driver Types, JDBC Configuration , Managing Connections, Statements, Result Set, SQL Exceptions 4.2. DDL and DML Operations using Java, Prepared Statements, Multiple Results, Scrollable Result Sets, Updateable Result Sets, Row Sets and Cached Row Sets, Transactions, SQL Escapes."
      },
      {
        "id": "csit-2079-csc419-u5",
        "courseId": "csit-2079-csc419",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Network Programming",
        "lectureHours": 5.0,
        "topics": [
          "5.1. Transmission control Protocol (TCP), User Datagram Protocol (UDP), Ports, IP Address Network Classes in JDK",
          "5.2. Socket programming using TCP, Socket programming using UDP, Working with URL’s, Working with URL Connection Class.",
          "5.3. Java Mail API, Sending and Receiving Email"
        ],
        "topicsRaw": "5.1. Transmission control Protocol (TCP), User Datagram Protocol (UDP), Ports, IP Address Network Classes in JDK 5.2. Socket programming using TCP, Socket programming using UDP, Working with URL’s, Working with URL Connection Class. 5.3. Java Mail API, Sending and Receiving Email"
      },
      {
        "id": "csit-2079-csc419-u6",
        "courseId": "csit-2079-csc419",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "GUI with JavaFX",
        "lectureHours": 3.0,
        "topics": [
          "6.1. Introduction, JavaFX vs Swing, JavaFX La youts: FlowPane, BorderPane, Hbox, VBox, GridPane",
          "6.2. JavaFX UI Controls: Label, TextField, Button, RadioButton, CheckBox, Hyperlink, Menu, Tooltip, FileChooser."
        ],
        "topicsRaw": "6.1. Introduction, JavaFX vs Swing, JavaFX La youts: FlowPane, BorderPane, Hbox, VBox, GridPane 6.2. JavaFX UI Controls: Label, TextField, Button, RadioButton, CheckBox, Hyperlink, Menu, Tooltip, FileChooser."
      },
      {
        "id": "csit-2079-csc419-u7",
        "courseId": "csit-2079-csc419",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Servlets and Java Server pages",
        "lectureHours": 8.0,
        "topics": [
          "7.1. Web Container, Introduction to Servlets, Life cyc le of servlets, The servlet API s, Writing Servlet Programs, Reading Form Parameters, Processing Forms, Handling HTTP Request and Response (GET / POST Request), Database Access with Servlets, Handling Cookies and Session.",
          "7.2. Servlet vs JSP , JSP Access Model , JSP Syntax (Directions, Declarations, Expression, Scriplets, Comments), JSP Implicit Object s, Object Scope, Processing Forms, Database Access with JSP.",
          "7.3. Introduction to Java Web Frameworks"
        ],
        "topicsRaw": "7.1. Web Container, Introduction to Servlets, Life cyc le of servlets, The servlet API s, Writing Servlet Programs, Reading Form Parameters, Processing Forms, Handling HTTP Request and Response (GET / POST Request), Database Access with Servlets, Handling Cookies and Session. 7.2. Servlet vs JSP , JSP Access Model , JSP Syntax (Directions, Declarations, Expression, Scriplets, Comments), JSP Implicit Object s, Object Scope, Processing Forms, Database Access with JSP. 7.3. Introduction to Java Web Frameworks"
      },
      {
        "id": "csit-2079-csc419-u8",
        "courseId": "csit-2079-csc419",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "RMI and CORBA",
        "lectureHours": 3.0,
        "topics": [
          "8.1 Introduction of RMI, Architecture of RMI, Creating and Executing RMI Applications",
          "8.2 Introduction to CORBA, RMI vs CORBA, Architecture of CORBA, IDL, S imple CORBA Program."
        ],
        "topicsRaw": "8.1 Introduction of RMI, Architecture of RMI, Creating and Executing RMI Applications 8.2 Introduction to CORBA, RMI vs CORBA, Architecture of CORBA, IDL, S imple CORBA Program."
      }
    ],
    "textBooks": [
      "Cay S. Horstmann, Core Java Volume I--Fundamentals, Pearson, Eleventh Edition, 2018",
      "Cay S. Horstmann, Core Java Volume II -Advance Features, Pearson, Eleventh Edition, 2019",
      "Herbert Schildt , Java: The Complete Reference, McGraw -Hill Education , Eleventh Edition, 2018"
    ],
    "referenceBooks": [
      "D.T. Editorial Services, Java 8 Programming Black Book, Dreamtech Press, 2015"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 102-104",
    "alternateCourseCodes": [
      "CSC409"
    ],
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes writing programs related to basic java programming concepts, Designing GUI, Event Handling, JDBC, Network Programming, Web Programming, and Distributed Programming. They also learn to develop web applications using Java Web Frameworks."
  },
  {
    "id": "csit-2079-csc420",
    "slug": "csc420-data-warehousing-and-data-mining",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC420",
    "title": "Data Warehousing and Data Mining",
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
    "description": "This course introduces advanced aspects of data warehousing and data mining, encompassing the principles, research results and commercial application of the current technologies.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different data mining techniques and data warehousing."
    ],
    "units": [
      {
        "id": "csit-2079-csc420-u1",
        "courseId": "csit-2079-csc420",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Data Warehousing",
        "lectureHours": 5.0,
        "topics": [
          "Lifecycle of d ata, Types of d ata, Data warehouse and d ata warehousing , Differences between operational database and data warehouse, A multidimensional data model, OLAP operation in multidimensional data model, Conceptual modeling of data warehouse, Architecture of data warehouse, Data warehouse implementation, Data marts, Components of data warehouse , Need for data warehousing ,Trends in data warehousing"
        ],
        "topicsRaw": "Lifecycle of d ata, Types of d ata, Data warehouse and d ata warehousing , Differences between operational database and data warehouse, A multidimensional data model, OLAP operation in multidimensional data model, Conceptual modeling of data warehouse, Architecture of data warehouse, Data warehouse implementation, Data marts, Components of data warehouse , Need for data warehousing ,Trends in data warehousing"
      },
      {
        "id": "csit-2079-csc420-u2",
        "courseId": "csit-2079-csc420",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Introduction to Data Mining",
        "lectureHours": 2.0,
        "topics": [
          "Motivation for data m ining, Introduction to data mining system, Data mining functionalities, KDD, Data object and attribute types, Statistical description of data, Issues and Applications"
        ],
        "topicsRaw": "Motivation for data m ining, Introduction to data mining system, Data mining functionalities, KDD, Data object and attribute types, Statistical description of data, Issues and Applications"
      },
      {
        "id": "csit-2079-csc420-u3",
        "courseId": "csit-2079-csc420",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Data Preprocessing",
        "lectureHours": 3.0,
        "topics": [
          "Data c leaning, Data integration and transformation, Data r eduction, Data discretization and Concept Hierarchy Generation, Data mining primitives"
        ],
        "topicsRaw": "Data c leaning, Data integration and transformation, Data r eduction, Data discretization and Concept Hierarchy Generation, Data mining primitives"
      },
      {
        "id": "csit-2079-csc420-u4",
        "courseId": "csit-2079-csc420",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Data Cube Technology",
        "lectureHours": 4.0,
        "topics": [
          "Efficient method for data cube computation, Cube materialization ( Introduction to Full cube, Iceberg cube, Closed cube, S hell cube) , General strategies for cube computation, Attribute oriented induction for data characterization, Mining class comparison, D iscriminating between different classes"
        ],
        "topicsRaw": "Efficient method for data cube computation, Cube materialization ( Introduction to Full cube, Iceberg cube, Closed cube, S hell cube) , General strategies for cube computation, Attribute oriented induction for data characterization, Mining class comparison, D iscriminating between different classes"
      },
      {
        "id": "csit-2079-csc420-u5",
        "courseId": "csit-2079-csc420",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Mining Frequent Patterns",
        "lectureHours": 6.0,
        "topics": [
          "Frequent patterns, Market basket analysis, Frequent itemsets, closed itemsets, association rules, Types of association rule (Single dimensional, multidimensional, multilevel, qu antitative), Finding frequent itemset (Apriori algorithm, FP growth), Generating association rules from frequent itemset, Limitation and improving Apriori, From Associa tion Mining to Correlation Analysis, Lift"
        ],
        "topicsRaw": "Frequent patterns, Market basket analysis, Frequent itemsets, closed itemsets, association rules, Types of association rule (Single dimensional, multidimensional, multilevel, qu antitative), Finding frequent itemset (Apriori algorithm, FP growth), Generating association rules from frequent itemset, Limitation and improving Apriori, From Associa tion Mining to Correlation Analysis, Lift"
      },
      {
        "id": "csit-2079-csc420-u6",
        "courseId": "csit-2079-csc420",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Classification and Prediction",
        "lectureHours": 10.0,
        "topics": [
          "Definition (Classification, Prediction), Learning and testing of classification, Classification by decision tree induction, ID3 as attribute selection algorithm, Bayesian classification , Laplace smoothing, Classification by backpropagation, Rule based classifier (Decision tree to rules, rule coverage and accuracy, efficient of rule simplification), Support vector machine, Evaluating accuracy (precision, recall, f -measure), Issues in classification, Overfitting and underfitting, K - fold cross validation, Comparing two classifier (McNemar’s test)"
        ],
        "topicsRaw": "Definition (Classification, Prediction), Learning and testing of classification, Classification by decision tree induction, ID3 as attribute selection algorithm, Bayesian classification , Laplace smoothing, Classification by backpropagation, Rule based classifier (Decision tree to rules, rule coverage and accuracy, efficient of rule simplification), Support vector machine, Evaluating accuracy (precision, recall, f -measure), Issues in classification, Overfitting and underfitting, K - fold cross validation, Comparing two classifier (McNemar’s test)"
      },
      {
        "id": "csit-2079-csc420-u7",
        "courseId": "csit-2079-csc420",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Cluster Analysis",
        "lectureHours": 8.0,
        "topics": [
          "Types of data in cluster analysis, Similarity and dissimilarity between objects, Clustering techniques: - Partitioning (k-means, k-means++, Mini-Batch k-means, k-medoids), Hierarchical (Agglomerative and Divisive), Density based (DBSCAN), Outlier analysis"
        ],
        "topicsRaw": "Types of data in cluster analysis, Similarity and dissimilarity between objects, Clustering techniques: - Partitioning (k-means, k-means++, Mini-Batch k-means, k-medoids), Hierarchical (Agglomerative and Divisive), Density based (DBSCAN), Outlier analysis"
      },
      {
        "id": "csit-2079-csc420-u8",
        "courseId": "csit-2079-csc420",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Graph Mining and Social Network Analysis",
        "lectureHours": 5.0,
        "topics": [
          "Graph mining, Why graph mining, Graph mining algorithm (Beam search, Inductive logic programming), Social network analysis, Link mining, Friends of friends, Degree assortativity, Signed network (Theory of structured balance, Theory of status, Conflict between the theory of balance and status), Trust in a network (Atomic propagation, Propagation of distrust, Iterative propagation), Predicting positive and negative links"
        ],
        "topicsRaw": "Graph mining, Why graph mining, Graph mining algorithm (Beam search, Inductive logic programming), Social network analysis, Link mining, Friends of friends, Degree assortativity, Signed network (Theory of structured balance, Theory of status, Conflict between the theory of balance and status), Trust in a network (Atomic propagation, Propagation of distrust, Iterative propagation), Predicting positive and negative links"
      },
      {
        "id": "csit-2079-csc420-u9",
        "courseId": "csit-2079-csc420",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Mining Spatial, Multimedia, Text and Web Data",
        "lectureHours": 2.0,
        "topics": [
          "Spatial data mining, Spatial data cube, Mining spatial association, Multimedia data mining, Similarity search in multimedia data, Mining association in multimedia data, An introduction to text mining, natural language processing and information extraction, Web mining (Web cont ent mining, Web structure mining, Web usage mining)"
        ],
        "topicsRaw": "Spatial data mining, Spatial data cube, Mining spatial association, Multimedia data mining, Similarity search in multimedia data, Mining association in multimedia data, An introduction to text mining, natural language processing and information extraction, Web mining (Web cont ent mining, Web structure mining, Web usage mining)"
      }
    ],
    "textBooks": [
      "Data Mining: Concepts and Techniques, 3rd ed. Jiawei Han, Micheline Kamber, and Jian Pei. Morgan Kaufmann Series in Data Management Systems Morgan Kaufmann Publishers, July 2011."
    ],
    "referenceBooks": [
      "Introduction to Data Mining, 2nd ed. Pang -Ning Tan, Michael Steinbach, Anuj Karpatne, Vipin Kumar. Pearson Publisher,",
      "2. Mining of Massive Datasets by Jure Leskovec, Anand Rajaraman, Je ﬀ rey D. Ullman, 2014."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 105-106",
    "alternateCourseCodes": [
      "CSC410"
    ],
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory should contain all the features mentioned in a course, which should include data preprocessing and cleaning, implementing classification, clustering, association algorithms in any programming language, and data visualization through data mining tools."
  },
  {
    "id": "csit-2079-mgt421",
    "slug": "mgt421-principles-of-management",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "MGT421",
    "title": "Principles of Management",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "80 + 20",
      "external": 80,
      "internal": 20
    },
    "passMarksRaw": "32 + 8",
    "nature": "Theory",
    "category": "compulsory",
    "description": "This course contains The Nature of Organizations, Introduction to Management, Evolution of Management Thought, Environmental Context of Management, Planning and Decision Making, Organizing Function, Leadership, Motivation, Communication, Control and Qualit y Management, Global Context of Management, Management Trends and Scenario in Nepal.",
    "objectives": [
      "The basic objective of this course is to give a comprehensive knowledge to students about organization and help them understand the major functions, principles, and techniques of management. The course deals with basic functions like planning, organizing, leading, and controlling with special orientation to modern management practices which are essential to manage business successfully and other organizations."
    ],
    "units": [
      {
        "id": "csit-2079-mgt421-u1",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "The Nature of Organizations",
        "lectureHours": 3.0,
        "topics": [
          "Concept of organization. Organizational goals – concept, purposes, and types. Features of effective organizational goals. Goal formulation – processes and approaches. Goal succession and displacement. Problems of goal formulation. Changing perspectives of organization."
        ],
        "topicsRaw": "Concept of organization. Organizational goals – concept, purposes, and types. Features of effective organizational goals. Goal formulation – processes and approaches. Goal succession and displacement. Problems of goal formulation. Changing perspectives of organization."
      },
      {
        "id": "csit-2079-mgt421-u2",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Introduction to Management",
        "lectureHours": 3.0,
        "topics": [
          "Definition, characteristics, and principles of management. Process and functions of management. Managerial hierarchy. Type s of managers. Managerial skills and roles. Emerging challenges for management."
        ],
        "topicsRaw": "Definition, characteristics, and principles of management. Process and functions of management. Managerial hierarchy. Type s of managers. Managerial skills and roles. Emerging challenges for management."
      },
      {
        "id": "csit-2079-mgt421-u3",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Evolution of Management Thought",
        "lectureHours": 5.0,
        "topics": [
          "Introduction, contribution and limitation of Classical theory, Human relations and Behavioural science theories, System theory, Decision theory, Management science theory, and Contingency theory. Emerging management concepts : workforce diversity, outsourcing, knowledge management, learning organization."
        ],
        "topicsRaw": "Introduction, contribution and limitation of Classical theory, Human relations and Behavioural science theories, System theory, Decision theory, Management science theory, and Contingency theory. Emerging management concepts : workforce diversity, outsourcing, knowledge management, learning organization."
      },
      {
        "id": "csit-2079-mgt421-u4",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Environmental Context of Management",
        "lectureHours": 5.0,
        "topics": [
          "Concept of business environment. Types of business environment – internal and external. Basic components of economic, socio – cultural, political, and technological environments. Social responsibility of business – concept and approaches. Areas of social responsibility. Business ethics – meaning and significance. Emerging business environment in Nepal."
        ],
        "topicsRaw": "Concept of business environment. Types of business environment – internal and external. Basic components of economic, socio – cultural, political, and technological environments. Social responsibility of business – concept and approaches. Areas of social responsibility. Business ethics – meaning and significance. Emerging business environment in Nepal."
      },
      {
        "id": "csit-2079-mgt421-u5",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Planning and Decision Making",
        "lectureHours": 5.0,
        "topics": [
          "Concept, types, hierarchy of planning. Process and importance of planning. Strategic planning. Environmental scanning – concept and methods. SWOT analysis. Formulation and implementation of strategic plans. Quantitative tools for planning. Decision making – definition and approaches. Types of decisions. Decision making under conditions of certainty and uncertainty. Problem solving – concepts, types of problem. Problem solving strategies."
        ],
        "topicsRaw": "Concept, types, hierarchy of planning. Process and importance of planning. Strategic planning. Environmental scanning – concept and methods. SWOT analysis. Formulation and implementation of strategic plans. Quantitative tools for planning. Decision making – definition and approaches. Types of decisions. Decision making under conditions of certainty and uncertainty. Problem solving – concepts, types of problem. Problem solving strategies."
      },
      {
        "id": "csit-2079-mgt421-u6",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Organizing Function",
        "lectureHours": 6.0,
        "topics": [
          "Concept and principles of organizing. Approaches to organizing – classical, behavioural, and contingency. Process of structuring an organization. Departmentalization – meaning and types. Delegation of authority – meaning, features, advantages, and barriers. Centralization and decentralization – meaning, advantages and disadvantages. Concept of o rganic and mechanistic views of organization. Types of modern organizational structures – matrix, team, and network."
        ],
        "topicsRaw": "Concept and principles of organizing. Approaches to organizing – classical, behavioural, and contingency. Process of structuring an organization. Departmentalization – meaning and types. Delegation of authority – meaning, features, advantages, and barriers. Centralization and decentralization – meaning, advantages and disadvantages. Concept of o rganic and mechanistic views of organization. Types of modern organizational structures – matrix, team, and network."
      },
      {
        "id": "csit-2079-mgt421-u7",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Leadership & Conflict",
        "lectureHours": 3.0,
        "topics": [
          "Concept and functions of leadership. Leadership styles. Approaches to leadership – trait, behavioral, and situational. Group formation. Types and characteristics of groups. Conflict – meaning and types. Managing conflicts in organization."
        ],
        "topicsRaw": "Concept and functions of leadership. Leadership styles. Approaches to leadership – trait, behavioral, and situational. Group formation. Types and characteristics of groups. Conflict – meaning and types. Managing conflicts in organization."
      },
      {
        "id": "csit-2079-mgt421-u8",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Motivation",
        "lectureHours": 3.0,
        "topics": [
          "Concept. Theories of motivation – Need Hierarchy, and Motivation-Hygiene. Reward system to motivate performance. Motivation through employee participation – quality of work life, and self- managed teams."
        ],
        "topicsRaw": "Concept. Theories of motivation – Need Hierarchy, and Motivation-Hygiene. Reward system to motivate performance. Motivation through employee participation – quality of work life, and self- managed teams."
      },
      {
        "id": "csit-2079-mgt421-u9",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Communication",
        "lectureHours": 3.0,
        "topics": [
          "Concept, structure, and process. Types of communication – formal and informal. Interpersonal and nonverbal communication. Barriers to effective communication. Enhancing effective communication."
        ],
        "topicsRaw": "Concept, structure, and process. Types of communication – formal and informal. Interpersonal and nonverbal communication. Barriers to effective communication. Enhancing effective communication."
      },
      {
        "id": "csit-2079-mgt421-u10",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 10,
        "slug": "unit-10",
        "title": "Control and Quality Management",
        "lectureHours": 3.0,
        "topics": [
          "Concept, process, and types of control systems. Characteristics of effective control system. Quality control systems – concept of quality. Total Quality Management (TQM) – concept and tools. Deming management – principles and techniques."
        ],
        "topicsRaw": "Concept, process, and types of control systems. Characteristics of effective control system. Quality control systems – concept of quality. Total Quality Management (TQM) – concept and tools. Deming management – principles and techniques."
      },
      {
        "id": "csit-2079-mgt421-u11",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 11,
        "slug": "unit-11",
        "title": "Global Context of Management",
        "lectureHours": 3.0,
        "topics": [
          "Concept of globalization. Methods of globalization. Effects of globalizat ion. Multinational companies – meaning, types, advantages, and disadvantages."
        ],
        "topicsRaw": "Concept of globalization. Methods of globalization. Effects of globalizat ion. Multinational companies – meaning, types, advantages, and disadvantages."
      },
      {
        "id": "csit-2079-mgt421-u12",
        "courseId": "csit-2079-mgt421",
        "unitNumber": 12,
        "slug": "unit-12",
        "title": "Management Trends and Scenario in Nepal",
        "lectureHours": 3.0,
        "topics": [
          "Growth of business sector in Nepal. Major industries in Nepal – manufacturing, export – oriented, import-substitution, and service sector. Existing management practices and business culture. Major problems of businesses in Nepal."
        ],
        "topicsRaw": "Growth of business sector in Nepal. Major industries in Nepal – manufacturing, export – oriented, import-substitution, and service sector. Existing management practices and business culture. Major problems of businesses in Nepal."
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Griffin, Ricky W., Management, AITBS Publishers and Distributors, Delhi.",
      "Hitt, Michael A., J. Black, Stweart, and Porter, Lyman W., Management, Pearson, India.",
      "Robbins, Stephen P., and Coulter, Mary, Management, Prentice-Hall of India, New Delhi."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 107-108",
    "alternateCourseCodes": [
      "MGT411"
    ],
    "theoryHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc422",
    "slug": "csc422-project-work",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC422",
    "title": "Project Work",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "80 + 20",
      "external": 80,
      "internal": 20
    },
    "passMarksRaw": "32+ 8",
    "nature": "Project",
    "category": "compulsory",
    "description": "This course covers theoretical and practical concepts needed to develop a real world software system. The course focuses on enabling students with the skills related to software development . The course includes practicing the abilities pertaining to the planning, analysis, design, implementation and testing of software applications.",
    "objectives": [
      "The objective of this course is to develop theoretical and practical skills needed to develop real world software applications using different software development tools and techniques."
    ],
    "units": [],
    "textBooks": [],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 109-115",
    "alternateCourseCodes": [
      "CSC412"
    ],
    "structuredGuidelines": [
      {
        "title": "Nature of Project",
        "items": [
          "The project work should include development of an application/system software. Students are highly recommended to implement relevant algorithms, theories and concepts that they have learned. The project should be practiced by following analysis, design , implementation and testing phases. The project can be done in group with at most three members in each group. For the implementation of the project, students can choose appropriate language technologies as per comfort and skills. While implementing the project, students should be able to write their own program modules rather than relying on predefined APIs or Plugins except in some unavoidable circumstances."
        ]
      },
      {
        "title": "Phases of Project",
        "items": [
          "The following are the phases of project work: 1. Proposal Submission and Presentation : Students must submit and present project proposal on 3rd to 4th week of start of the seventh semester. 2. Mid-Term: Students must submit progress report and defend midterm progress of their project work on the 10th to 11th week of the seventh semester. 3. Final Submission: Students must submit and defend the project work during last week of the seventh semester but before final board examination. The final defense will include a viva voice followed by a demonstration of the project. The final defense will be conducted by an evaluation committee with an external appointed by the academic authority . Students must have to submit the project final report to their respective department of college/campus before at least 10 days of final defense date. The report should be submitted in standard format as prescribed. The hard/soft copy of report should be made available to the external before a week of presentation date."
        ]
      },
      {
        "title": "Provision of Supervision",
        "items": [
          "The supervisor should be a regular faculty of the campus/college. The role of supervisor is to provide appropriate guidance to the students through out the project. A supervisor can supervise at most three groups of the project in a section. The supervisor should rigorously supervise, monitor, feedback and evaluate the project groups under his/her supervision."
        ]
      },
      {
        "title": "Evaluation Scheme",
        "items": [
          "1. Proposal Defense - 10% Marks of 100 (2 Marks Head/Program Coordinator + 6 Marks Supervisor + 2 Marks Internal Examiner) 2. Midterm - 20% Marks of 100 (3 Marks Head/Program Coordinator + 14 Marks Supervisor + 3 Marks Internal Examiner ) 3. Final Defense - 70% Marks of 1 00 (5 Marks Head/Program Coordinator + 40 Marks Supervisor + 5 Marks Internal Examiner + 20 Marks External Examiner) The evaluation committee and evaluation criteria should be as follow; a. Evaluation committee - HOD/Coordinator of the campus/college - Project Supervisor (Regular faculty of the campus/college) - Internal Examiner (Regular faculty of the campus/college) - External Examiner (Allocated from university at the final defense) b. Marks Allocation: - Head / Program Coordinator – 10 - Project Supervisor – 60 - Internal Examiner – 10 - External Examiner – 20 Total – 100 c. Focus of the evaluation: - Presentation Skills - Level of Work and Understanding(Level of Analysis, Design, Implementation, Testing, Result Analysis done for the project) - Project Report - Viva/Question Answer - Demonstration of the project - Teamwork and Contribution"
        ]
      },
      {
        "title": "Roles and Responsibilities",
        "items": [
          "- HOD/Coordinator: The role of HOD/Coordinator is to coordinate with supervisor, internal examiner, external examiner and students. The HOD/Coordinator should monitor the students’ project progress in coordination with the respective supervisors. The HOD/Coordinator is responsible for arranging the proposal defense, midterm and final defense. The HOD/Coordinator should participate and evaluate proposal defense, midterm, and final defense. - Project Supervisor: The role of project supervisor is to supervise s tudents’ project throughout the semester. The supervisor should rigorously feedback and guide the students. Supervisor is to participate and evaluate proposal defense, midterm, and final defense. The supervisor should monitor the progress of projects under supervision. - Internal Examiner: The role of internal examiner is to evaluate the students’ project during different evaluation phases of the project. The internal examiner should participate and evaluate proposal defense, midterm, and final defense. - External Examiner: The role of external examiner is to evaluate the students’ project during final defense evaluation. The examiner should participate and evaluate viva voce and demonstration session during the final defense. - Student: The role and responsibilitie s of student include development of the project, project report preparation, and defending the project work through out each evaluation phases. Despite of project work being group wo rk, each student should have equal role and responsibilities in the project. Each student will be evaluated individually so student should be able to demonstrate his/her contribution in the project work individually. Students should maintain a log visits with their supervisors at different dates during their work. The log should include technical feedbacks from their supervisors."
        ]
      },
      {
        "title": "Report Contents",
        "items": [
          "1. Prescribed content flow for the project proposal 1. Introduction 2. Problem Statement 3. Objectives 4. Methodology a. Requirement Identification i. Study of Existing System / Literature Review ii. Requirement Analysis b. Feasibility Study i. Technical ii. Operational iii. Economic iv. Schedule (Gantt chart showing the project timeline) c. High Level Design of System (Methodology of the proposed system/ Flow Charts/ Working Mechanism of Proposed System / Description of Algorithms) 5. Expected Outcome 6. References 2. Prescribed content flow for the project report 1. Cover & Title Page 2. Certificate Page i. Supervisor Recommendation ii. Head / Program Coordinator, Supervisor , Internal and External Examiners’ Approval Letter 3. Acknowledgement 4. Abstract Page 5. Table of Contents 6. List of Abbreviations, List of Figures, List of Tables 7. Main Report 8. References 9. Bibliography (if any) 10. Appendices (Screenshots + Snippets of major source code components + Log of visits to supervisor) 3. Prescribed chapters in the main report 1. Chapter 1: Introduction 1.1. Introduction 1.2. Problem Statement 1.3. Objectives 1.4. Scope and Limitation 1.5. Development Methodology 1.6. Report Organization 2. Chapter 2: Background Study and Literature Review 2.1. Background Study (Description of fundamental theories, general concepts and terminologies related to the project) 2.2. Literature Review (Review of the similar/relevant projects, theories and results by other researchers) 3. Chapter 3: System Analysis 3.1. System Analysis 3.1.1. Requirement Analysis i. Functional Requirements (Illustrated using use case diagram/use case descriptions) ii. Non Functional Requirements 3.1.2. Feasibility Analysis i. Technical ii. Operational iii. Economic iv. Schedule 3.1.3. Analysis (May be Structured or Object Oriented)"
        ]
      },
      {
        "title": "If structured approach",
        "items": [
          "• Data modelling using ER Diagrams",
          "• Process modelling using DFD"
        ]
      },
      {
        "title": "If object oriented approach",
        "items": [
          "• Object modelling using Class and Object Diagrams,",
          "• Dynamic modelling using State and Sequence Diagrams",
          "• Process modelling using Activity Diagrams 4. Chapter 4: System Design 4.1. Design (May be Structured or Object Oriented as per the approach followed in analysis chapter)"
        ]
      },
      {
        "title": "If structured approach",
        "items": [
          "• Database Design: Transformation of ER to relations and normalizations",
          "• Forms and Report Design",
          "• Interface and Dialogue Design"
        ]
      },
      {
        "title": "If object oriented approach",
        "items": [
          "• Refinement of Class, Object, State, Sequence and Activity diagrams",
          "• Component Diagrams",
          "• Deployment Diagrams 4.2. Algorithm Details 5. Chapter 5: Implementation and Testing 5.1. Implementation 5.1.1. Tools Used (CASE tools, Programming languages, Database platforms) 5.1.2. Implementation Details of Modules (Description of classes/procedures/functions/methods/algorithms) 5.2. Testing 5.2.1. Test Cases for Unit Testing 5.2.2. Test Cases for System Testing 5.3. Result Analysis 6. Chapter 6: Conclusion and Future Recommendations 6.1. Conclusion 6.2. Future Recommendations While writing above chapters students should avoid basic definitions. They should relate and contextualize the above mentioned concepts with their project work."
        ]
      },
      {
        "title": "Citation and Referencing",
        "items": [
          "The listing of references should be listed in the references section. The references contain the list of articles, books, urls, etc. that are cited in the document. The books, articles, and others that are studied during the study but are no t cited in the document can be listed in the bibliography section. The citation and referencing standard should be IEEE referencing standard. The text inside the document should be cited in IEEE style. The IEEE referencing standard can be found in the web."
        ]
      },
      {
        "title": "Report Format Standards",
        "items": [
          "A. Page Number The pages from certificate page to the list of tables/figures/abbreviations/approvals should be numbered in roman starting from i. The pages from chapter 1 onwards should be numbered in numeric starting from 1. The page number should be inserted at bottom, aligned center. B. Page Size and Margin The paper size must be a page size corresponding to A4. The margins must be set as",
          "• Top = 1 in (2.54 cm)",
          "• Bottom = 1 in (2.54 cm)",
          "• Left = 1.25 in (3.17 cm)",
          "• Right = 1 in (2.54 cm) C. Paragraph Style",
          "• All paragraphs must be justified and have spacing of 1.5. D. Text Font of Document",
          "• The contents in the document should be in Times New Roman font",
          "• The font size in the paragraphs of document should be 12 E. Section Headings",
          "• Font size for the headings should be 16 for chapter headings, 14 for section headings, 12 for sub-section headings. All the headings should be bold faced. F. Figures and Tables",
          "• Position of figures and tables should be aligned center. The figure caption should be centred below the figure and table captions should be centred above the table. All the captions should be of bold face with 12 font size."
        ]
      },
      {
        "title": "Final Report Binding and Submission",
        "items": [
          "No of Copies: 3 (College Library + Self + Dean Office) Look and Feel: Golden Embracing with Black Binding A final approved signed copy of the report should be submitted to the Dean Office, E xam Section, the Academic Examination Authority"
        ]
      }
    ]
  },
  {
    "id": "csit-2079-csc423",
    "slug": "csc423-information-retrieval",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC423",
    "title": "Information Retrieval",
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
    "description": "This course familiarizes students with different concepts of informat ion retrieval techniques mainly focused on clustering, classification, search engine, ranking and query operations techniques.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different information retrieval techniques so that the students will be able to develop information retrieval engine."
    ],
    "units": [
      {
        "id": "csit-2079-csc423-u1",
        "courseId": "csit-2079-csc423",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to IR and Web Search",
        "lectureHours": 2.0,
        "topics": [
          "Introduction, Data vs Information Retrieval, Logical view of the documents, Architecture of IR System, Web search system, History of IR, Related areas"
        ],
        "topicsRaw": "Introduction, Data vs Information Retrieval, Logical view of the documents, Architecture of IR System, Web search system, History of IR, Related areas"
      },
      {
        "id": "csit-2079-csc423-u2",
        "courseId": "csit-2079-csc423",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Text properties, operations and preprocessing",
        "lectureHours": 5.0,
        "topics": [
          "Tokenization, Text Normalization , Stop-word removal, Morphological Analysis , Word Stemming (Porter Algorithm), Case folding, Lemmatization, Word statistics (Zipf's law , Heaps’ Law), Index term selection, Inverted indices, Positional Inverted index, Natural Language Processing in Information Retrieval, Basic NLP tasks – POS tagging",
          "shallow parsing"
        ],
        "topicsRaw": "Tokenization, Text Normalization , Stop-word removal, Morphological Analysis , Word Stemming (Porter Algorithm), Case folding, Lemmatization, Word statistics (Zipf's law , Heaps’ Law), Index term selection, Inverted indices, Positional Inverted index, Natural Language Processing in Information Retrieval, Basic NLP tasks – POS tagging; shallow parsing"
      },
      {
        "id": "csit-2079-csc423-u3",
        "courseId": "csit-2079-csc423",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Basic IR Models",
        "lectureHours": 5.0,
        "topics": [
          "Classes of Retrieval Model , Boolean model, Term weighting mechanism – TF, IDF, TF -IDF weighting, Cosine Similarity , Vector space model , Probabilistic models (the binary independence model ,Language models",
          "· KL-divergence",
          "· Smoothing), Non-Overlapping Lists, Proximal Nodes Mode"
        ],
        "topicsRaw": "Classes of Retrieval Model , Boolean model, Term weighting mechanism – TF, IDF, TF -IDF weighting, Cosine Similarity , Vector space model , Probabilistic models (the binary independence model ,Language models; · KL-divergence; · Smoothing), Non-Overlapping Lists, Proximal Nodes Mode"
      },
      {
        "id": "csit-2079-csc423-u4",
        "courseId": "csit-2079-csc423",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Evaluation of IR",
        "lectureHours": 2.0,
        "topics": [
          "Precision, Recall, F -Measure, MAP (Mean Average Precision), (DCG) Discounted Cumulative Gain, Known-item Search Evaluation"
        ],
        "topicsRaw": "Precision, Recall, F -Measure, MAP (Mean Average Precision), (DCG) Discounted Cumulative Gain, Known-item Search Evaluation"
      },
      {
        "id": "csit-2079-csc423-u5",
        "courseId": "csit-2079-csc423",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Query Operations and Languages",
        "lectureHours": 4.0,
        "topics": [
          "Relevance feedback and pseudo relevance feedback, Query expansion (with a thesaurus or WordNet and correlation matrix), Spelling correction (Edit distance, K – Gram indexes, Context sensitive spelling correction), Query languages (Single-Word Queries, Context Queries, Boolean Queries, Structural Query, Natural Language)"
        ],
        "topicsRaw": "Relevance feedback and pseudo relevance feedback, Query expansion (with a thesaurus or WordNet and correlation matrix), Spelling correction (Edit distance, K – Gram indexes, Context sensitive spelling correction), Query languages (Single-Word Queries, Context Queries, Boolean Queries, Structural Query, Natural Language)"
      },
      {
        "id": "csit-2079-csc423-u6",
        "courseId": "csit-2079-csc423",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Web Search",
        "lectureHours": 6.0,
        "topics": [
          "Search engines (working principle), Spidering (Structure of a spider, Simple spidering algorithm, multithreaded spidering, Bot), Directed spidering (Topic directed, Link directed) , Crawlers (Basic crawler architecture), Link analysis ( HITS, Page ranking ), Query log analysis , Handling “invisible” Web – Snippet generation, CLIR (Cross Language Information Retrieval)"
        ],
        "topicsRaw": "Search engines (working principle), Spidering (Structure of a spider, Simple spidering algorithm, multithreaded spidering, Bot), Directed spidering (Topic directed, Link directed) , Crawlers (Basic crawler architecture), Link analysis ( HITS, Page ranking ), Query log analysis , Handling “invisible” Web – Snippet generation, CLIR (Cross Language Information Retrieval)"
      },
      {
        "id": "csit-2079-csc423-u7",
        "courseId": "csit-2079-csc423",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Text Categorization",
        "lectureHours": 4.0,
        "topics": [
          "Categorization, Learning for Categorization, General learning issues, Learning algorithms: Bayesian (naïve), Decision tree, KNN, Rocchio)"
        ],
        "topicsRaw": "Categorization, Learning for Categorization, General learning issues, Learning algorithms: Bayesian (naïve), Decision tree, KNN, Rocchio)"
      },
      {
        "id": "csit-2079-csc423-u8",
        "courseId": "csit-2079-csc423",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Text Clustering",
        "lectureHours": 4.0,
        "topics": [
          "Clustering, Clustering algorithms (Hierarchical clustering, k -means, k -medoid, Expectation maximization (EM), Text shingling)"
        ],
        "topicsRaw": "Clustering, Clustering algorithms (Hierarchical clustering, k -means, k -medoid, Expectation maximization (EM), Text shingling)"
      },
      {
        "id": "csit-2079-csc423-u9",
        "courseId": "csit-2079-csc423",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Recommender System",
        "lectureHours": 3.0,
        "topics": [
          "Personalization, Collaborative filtering recommendation, Content-based recommendation"
        ],
        "topicsRaw": "Personalization, Collaborative filtering recommendation, Content-based recommendation"
      },
      {
        "id": "csit-2079-csc423-u10",
        "courseId": "csit-2079-csc423",
        "unitNumber": 10,
        "slug": "unit-10",
        "title": "Question Answering",
        "lectureHours": 5.0,
        "topics": [
          "Information bottleneck, Information Extraction, Ambiguities in IE, Architecture of QA system, Question processing, Paragraph retrieval, Answer processing"
        ],
        "topicsRaw": "Information bottleneck, Information Extraction, Ambiguities in IE, Architecture of QA system, Question processing, Paragraph retrieval, Answer processing"
      },
      {
        "id": "csit-2079-csc423-u11",
        "courseId": "csit-2079-csc423",
        "unitNumber": 11,
        "slug": "unit-11",
        "title": "Advanced IR Models",
        "lectureHours": 5.0,
        "topics": [
          "Latent Semantic Indexing (LSI), Singular value decomposition, Latent Dirichlet Allocation, Efficient string searching, Knuth – Morris – Pratt, Boyer – Moore Family, Pattern matching"
        ],
        "topicsRaw": "Latent Semantic Indexing (LSI), Singular value decomposition, Latent Dirichlet Allocation, Efficient string searching, Knuth – Morris – Pratt, Boyer – Moore Family, Pattern matching"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Modern Information Retrieval, Ricardo Baeza-Yates, Berthier Ribeiro-Neto.",
      "Information Retrieval; Data Structures & Algorithms: Bill Frakes"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 116-117",
    "alternateCourseCodes": [
      "CSC413"
    ],
    "electiveGroup": "Elective III",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory should contain all the features mentioned in a course . The Laboratory work should contain at least following tasks 1. Program to demonstrate the Boolean Retrieval Model and Vector Space Model 2. Tokenize the words of large documents according to type and token 3. Program tofind the similarity between documents 4. Implement Porter stemmer 5. Build a spider that tracks only the link of nepali documents 6. Group the online news onto different categorize like sports, entertainment, politics 7. Build a recommender system for online music store"
  },
  {
    "id": "csit-2079-csc424",
    "slug": "csc424-database-administration",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC424",
    "title": "Database Administration",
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
    "description": "This course familiarizes students with different concepts of database administration including DBA Roles and responsibilities, tablespace and storage management, DB backup, restoration and recovery, security, multitenant, and performance tuning.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of database administration so that the students will be able handle",
      "Install DBMS Software",
      "Create and manage databases",
      "Manage backup and recovery",
      "Control user security",
      "Managing database performance and multitenant architecture"
    ],
    "units": [
      {
        "id": "csit-2079-csc424-u1",
        "courseId": "csit-2079-csc424",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 5.0,
        "topics": [
          "DBA Roles and Responsibilities",
          "Database Architecture",
          "ORACLE logical and physical database structure",
          "Memory and Process Structure, SQLPLUS Overview, creating a database"
        ],
        "topicsRaw": "DBA Roles and Responsibilities; Database Architecture; ORACLE logical and physical database structure; Memory and Process Structure, SQLPLUS Overview, creating a database;"
      },
      {
        "id": "csit-2079-csc424-u2",
        "courseId": "csit-2079-csc424",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Tablespace and Storage management",
        "lectureHours": 5.0,
        "topics": [
          "Working with Tablespaces and Data Files, Creating and adding tablespace and datafiles, Managing Control Files, Online Redo Logs and Archive logs",
          "Multiplexing"
        ],
        "topicsRaw": "Working with Tablespaces and Data Files, Creating and adding tablespace and datafiles, Managing Control Files, Online Redo Logs and Archive logs; Multiplexing;"
      },
      {
        "id": "csit-2079-csc424-u3",
        "courseId": "csit-2079-csc424",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Managing Database Objects",
        "lectureHours": 8.0,
        "topics": [
          "Working with Tables and Constraints",
          "Working with Indexes, Views, Synonyms, and Sequences",
          "Partitioning and Materialized Views , Introduction of PLSQL, Stored Procedure, Functions, Trigger, package."
        ],
        "topicsRaw": "Working with Tables and Constraints; Working with Indexes, Views, Synonyms, and Sequences; Partitioning and Materialized Views , Introduction of PLSQL, Stored Procedure, Functions, Trigger, package."
      },
      {
        "id": "csit-2079-csc424-u4",
        "courseId": "csit-2079-csc424",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Database Backup, Restore, and Recovery",
        "lectureHours": 10.0,
        "topics": [
          "Backup and Recovery Overview, Database backup, restoration and recovery, defining a backup and recovery strategy, Backup and Recovery options",
          "Data Dump",
          "User -Managed Backup and Recovery",
          "Configuring RMAN",
          "RMAN Backups , Restore and Recovery",
          "High Availability Features",
          "Oracle Data Guard",
          "Flashback operations."
        ],
        "topicsRaw": "Backup and Recovery Overview, Database backup, restoration and recovery, defining a backup and recovery strategy, Backup and Recovery options; Data Dump; User -Managed Backup and Recovery; Configuring RMAN; RMAN Backups , Restore and Recovery; High Availability Features; Oracle Data Guard; Flashback operations."
      },
      {
        "id": "csit-2079-csc424-u5",
        "courseId": "csit-2079-csc424",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Database Security and Auditing",
        "lectureHours": 7.0,
        "topics": [
          "Database Security and Auditing",
          "Database Authentication Methods",
          "Database Authorization Methods",
          "Data Encryption Techniques, Virtual Private Database",
          "Managing Users and Security: Profiles, managing users, managing privileges, managing roles,"
        ],
        "topicsRaw": "Database Security and Auditing; Database Authentication Methods; Database Authorization Methods; Data Encryption Techniques, Virtual Private Database; Managing Users and Security: Profiles, managing users, managing privileges, managing roles,"
      },
      {
        "id": "csit-2079-csc424-u6",
        "courseId": "csit-2079-csc424",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Multitenant Database Architecture",
        "lectureHours": 5.0,
        "topics": [
          "Understanding the Multitenant Architecture , Pluggable Architecture",
          "Creating CDB",
          "Administrating Root Container",
          "Creating Pluggable Databases (PDBs) within a CDB",
          "Administrating Pluggable Databases",
          "Backup and Recovery in multitenant Environment",
          "Databases in the Cloud"
        ],
        "topicsRaw": "Understanding the Multitenant Architecture , Pluggable Architecture; Creating CDB; Administrating Root Container; Creating Pluggable Databases (PDBs) within a CDB; Administrating Pluggable Databases; Backup and Recovery in multitenant Environment; Databases in the Cloud"
      },
      {
        "id": "csit-2079-csc424-u7",
        "courseId": "csit-2079-csc424",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Database Tuning",
        "lectureHours": 5.0,
        "topics": [
          "Tuning Application Design",
          "Tuning Memory Usage",
          "Tuning Data Access",
          "Tuning Data Manipulation",
          "Reducing Network Traffic",
          "Using Automatic Workload Repository (AWR)",
          "Automatic Database Diagnostic Monitor (ADDM), Tuning SQL",
          "SQL Tuning Advisor , Performance Tuning in a Multitenant Environment",
          "Distributed Databases and Networking Tool"
        ],
        "topicsRaw": "Tuning Application Design; Tuning Memory Usage; Tuning Data Access; Tuning Data Manipulation; Reducing Network Traffic; Using Automatic Workload Repository (AWR); Automatic Database Diagnostic Monitor (ADDM), Tuning SQL; SQL Tuning Advisor , Performance Tuning in a Multitenant Environment; Distributed Databases and Networking Tool"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Pro Oracle Database 18c Administration: Manage and Safeguard Your Organization’s Data, Michelle Malcher and Darl Kuhn, Third Edition.",
      "Oracle Database 12c DBA Handbook, Manage a Scalable, Secure Oracle Enterprise Database Environment, Bob Bryla.",
      "Oracle DBA Mentor: Succeding as an Oracle Database Administrator, Brian Peasland."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 118-119",
    "alternateCourseCodes": [
      "CSC414"
    ],
    "electiveGroup": "Elective III",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work should include all the concepts mentioned in the course using any appropriate DBMS system."
  },
  {
    "id": "csit-2079-csc425",
    "slug": "csc425-software-project-management",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC425",
    "title": "Software Project Management",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60+20+20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24+8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course familiarizes students with different concepts of software project management mainly focusing on project analysis, scheduling, resource allocation, risk analysis, monitoring, control and software configuration management.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of software project management so that students will be able to understand and handle various projects including very high risky and innovative projects using different project management skills."
    ],
    "units": [
      {
        "id": "csit-2079-csc425-u1",
        "courseId": "csit-2079-csc425",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Software Project Management",
        "lectureHours": 5.0,
        "topics": [
          "Software engineering problem and software product, software product attributes, Definition of a Software Project (SP), SP Vs. other types of projects activities covered by SPM, categorizing SPs, Project management cycle, SPM framework, types of project plan."
        ],
        "topicsRaw": "Software engineering problem and software product, software product attributes, Definition of a Software Project (SP), SP Vs. other types of projects activities covered by SPM, categorizing SPs, Project management cycle, SPM framework, types of project plan."
      },
      {
        "id": "csit-2079-csc425-u2",
        "courseId": "csit-2079-csc425",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Project Analysis",
        "lectureHours": 8.0,
        "topics": [
          "Introduction, strategic assessment, technical assessment, economic analysis: Present worth, future worth, annual worth, internal rate of return (IRR) method, benefit -cost ratio analysis, including uniform gradient cash flow and comparison of mutually exclusive alternatives."
        ],
        "topicsRaw": "Introduction, strategic assessment, technical assessment, economic analysis: Present worth, future worth, annual worth, internal rate of return (IRR) method, benefit -cost ratio analysis, including uniform gradient cash flow and comparison of mutually exclusive alternatives."
      },
      {
        "id": "csit-2079-csc425-u3",
        "courseId": "csit-2079-csc425",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Activity Planning and Scheduling",
        "lectureHours": 7.0,
        "topics": [
          "Objectives of activity planning, Work breakdown structure, Bar chart, Network planning model: Critical path method (CPM), Program evaluation and review technique (PERT), Precedence diagramming method (PDM), Shortening project duration, Identifying critical activities."
        ],
        "topicsRaw": "Objectives of activity planning, Work breakdown structure, Bar chart, Network planning model: Critical path method (CPM), Program evaluation and review technique (PERT), Precedence diagramming method (PDM), Shortening project duration, Identifying critical activities."
      },
      {
        "id": "csit-2079-csc425-u4",
        "courseId": "csit-2079-csc425",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Risk Management",
        "lectureHours": 4.0,
        "topics": [
          "Introduction, nature and identification of risk, risk analysis, evaluation of risk to the schedule using Z-values."
        ],
        "topicsRaw": "Introduction, nature and identification of risk, risk analysis, evaluation of risk to the schedule using Z-values."
      },
      {
        "id": "csit-2079-csc425-u5",
        "courseId": "csit-2079-csc425",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Resource Allocation",
        "lectureHours": 4.0,
        "topics": [
          "Identifying resource requirements, resource allo cation, resource smoothening and resource balancing."
        ],
        "topicsRaw": "Identifying resource requirements, resource allo cation, resource smoothening and resource balancing."
      },
      {
        "id": "csit-2079-csc425-u6",
        "courseId": "csit-2079-csc425",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Monitoring and Control",
        "lectureHours": 4.0,
        "topics": [
          "Introduction, collecting data, visualizing progress, cost monitoring, earned value analysis, project control."
        ],
        "topicsRaw": "Introduction, collecting data, visualizing progress, cost monitoring, earned value analysis, project control."
      },
      {
        "id": "csit-2079-csc425-u7",
        "courseId": "csit-2079-csc425",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Managing Contracts and people",
        "lectureHours": 5.0,
        "topics": [
          "Introduction, types of contract, stages in contract, placement, typical terms of a contract, contract management, acceptance, Managing people and organizing terms: Introduction, understanding behavior, organizational behavior: a background, selecting the rig ht person for the job, instruction in the best methods, motivation, working in groups, becoming a team, decision making, leadership, organizational structures, conclusion, further exercises."
        ],
        "topicsRaw": "Introduction, types of contract, stages in contract, placement, typical terms of a contract, contract management, acceptance, Managing people and organizing terms: Introduction, understanding behavior, organizational behavior: a background, selecting the rig ht person for the job, instruction in the best methods, motivation, working in groups, becoming a team, decision making, leadership, organizational structures, conclusion, further exercises."
      },
      {
        "id": "csit-2079-csc425-u8",
        "courseId": "csit-2079-csc425",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Software quality assurance and testing",
        "lectureHours": 5.0,
        "topics": [
          "Testing principles and objectives, test plan, types and levels of testing, test strategies, program verification and validation, software quality, SEI -CMM,SQA activities, QA organization structure, SQA plan."
        ],
        "topicsRaw": "Testing principles and objectives, test plan, types and levels of testing, test strategies, program verification and validation, software quality, SEI -CMM,SQA activities, QA organization structure, SQA plan."
      },
      {
        "id": "csit-2079-csc425-u9",
        "courseId": "csit-2079-csc425",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Software Configuration Management",
        "lectureHours": 3.0,
        "topics": [
          "Introduction, need, basic configuration, management function, baseline, configuration management responsibilities. Laboratory / Project Work: Students should prepare a project report using different concepts of software project management. The project can be done in groups with at most four members in each group. Each group can select a case study and apply the concepts of software project manag ement focusing on project analysis, scheduling, risk analysis, resource allocation, testing."
        ],
        "topicsRaw": "Introduction, need, basic configuration, management function, baseline, configuration management responsibilities. Laboratory / Project Work: Students should prepare a project report using different concepts of software project management. The project can be done in groups with at most four members in each group. Each group can select a case study and apply the concepts of software project manag ement focusing on project analysis, scheduling, risk analysis, resource allocation, testing."
      }
    ],
    "textBooks": [
      "Software Project Management by Bob Hughes and Mike Cotterell, Latest Publication"
    ],
    "referenceBooks": [
      "\"Introduction to Software Project Management & Quality Assurance\", Darrel Ince, I. Sharp, M. Woodman, Tata McGraw Hill",
      "\"Software Project Management: A Unified Framework\", Walker Royce, Addison - Wesley, An Imprint of Pearson Education",
      "\"Managing the Software Process\", Watts S. Humphrey, Addison -Wesley, An Imprint of Pearson Education"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 120-121",
    "alternateCourseCodes": [
      "CSC415"
    ],
    "electiveGroup": "Elective III",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc426",
    "slug": "csc426-network-security",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC426",
    "title": "Network Security",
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
    "description": "This course covers the fundamental concepts of network security protocols, wireless security concepts, basics of security in cloud and IoT.",
    "objectives": [
      "The main objective of this course is to provide knowledge of network security so that students will be able to implement a secure network architecture using different security protocols and technologies."
    ],
    "units": [
      {
        "id": "csit-2079-csc426-u1",
        "courseId": "csit-2079-csc426",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Computer Network Security Fundamentals",
        "lectureHours": 3.0,
        "topics": [
          "1.1. Introduction",
          "1.2. Securing the Computer Network",
          "1.3. Forms of Protection",
          "1.4. Security Standards"
        ],
        "topicsRaw": "1.1. Introduction 1.2. Securing the Computer Network 1.3. Forms of Protection 1.4. Security Standards"
      },
      {
        "id": "csit-2079-csc426-u2",
        "courseId": "csit-2079-csc426",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "User Authentication",
        "lectureHours": 4.0,
        "topics": [
          "2.1. Remote User-Authentication Principles",
          "2.2. Remote User-Authentication Using Symmetric Encryption",
          "2.3. Remote User-Authentication Using Asymmetric Encryption",
          "2.4. Federated Identity Management"
        ],
        "topicsRaw": "2.1. Remote User-Authentication Principles 2.2. Remote User-Authentication Using Symmetric Encryption 2.3. Remote User-Authentication Using Asymmetric Encryption 2.4. Federated Identity Management"
      },
      {
        "id": "csit-2079-csc426-u3",
        "courseId": "csit-2079-csc426",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Transport Level Security",
        "lectureHours": 6.0,
        "topics": [
          "3.1. Web Security",
          "3.2. Transport Layer Security (TLS)",
          "3.3. HTTPS",
          "3.4. Secure Shell (SSH)"
        ],
        "topicsRaw": "3.1. Web Security 3.2. Transport Layer Security (TLS) 3.3. HTTPS 3.4. Secure Shell (SSH)"
      },
      {
        "id": "csit-2079-csc426-u4",
        "courseId": "csit-2079-csc426",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Wireless Network Security",
        "lectureHours": 6.0,
        "topics": [
          "4.1. Wireless Security",
          "4.2. Mobile Device Security",
          "4.3. IEEE",
          "802.11 Wireless LAN Overview",
          "4.4. IEEE 802.11i Wireless LAN Security"
        ],
        "topicsRaw": "4.1. Wireless Security 4.2. Mobile Device Security 4.3. IEEE 802.11 Wireless LAN Overview 4.4. IEEE 802.11i Wireless LAN Security"
      },
      {
        "id": "csit-2079-csc426-u5",
        "courseId": "csit-2079-csc426",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Electronic Mail Security",
        "lectureHours": 8.0,
        "topics": [
          "5.1. Internet Mail Architecture",
          "5.2. E-mail Formats",
          "5.3. Email Threats and Comprehensive Email Security",
          "5.4. S/MIME",
          "5.5. Pretty Good Privacy (PGP)",
          "5.6. DNSSEC",
          "5.7. DNS-Based Authentication of Named Entities",
          "5.8. Sender Policy Framework",
          "5.9. Domain Keys Identified Mail",
          "5.10. Domain-Based Message Authentication, Reporting, and Conformance"
        ],
        "topicsRaw": "5.1. Internet Mail Architecture 5.2. E-mail Formats 5.3. Email Threats and Comprehensive Email Security 5.4. S/MIME 5.5. Pretty Good Privacy (PGP) 5.6. DNSSEC 5.7. DNS-Based Authentication of Named Entities 5.8. Sender Policy Framework 5.9. Domain Keys Identified Mail 5.10. Domain-Based Message Authentication, Reporting, and Conformance"
      },
      {
        "id": "csit-2079-csc426-u6",
        "courseId": "csit-2079-csc426",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "IP Security",
        "lectureHours": 6.0,
        "topics": [
          "6.1. IP Security Overview",
          "6.2. IP Security Policy",
          "6.3. Authentication Header",
          "6.4. Encapsulating Security Payload",
          "6.5. Security Associations",
          "6.6. Internet Key Exchange"
        ],
        "topicsRaw": "6.1. IP Security Overview 6.2. IP Security Policy 6.3. Authentication Header 6.4. Encapsulating Security Payload 6.5. Security Associations 6.6. Internet Key Exchange"
      },
      {
        "id": "csit-2079-csc426-u7",
        "courseId": "csit-2079-csc426",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Network Endpoint Security",
        "lectureHours": 5.0,
        "topics": [
          "7.1. Firewalls",
          "7.2. Intrusion Detection System",
          "7.3. Malicious Software",
          "7.4. Distributed Denial of Service Attacks"
        ],
        "topicsRaw": "7.1. Firewalls 7.2. Intrusion Detection System 7.3. Malicious Software 7.4. Distributed Denial of Service Attacks"
      },
      {
        "id": "csit-2079-csc426-u8",
        "courseId": "csit-2079-csc426",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Cloud and Internet of Things (IOT) Security",
        "lectureHours": 7.0,
        "topics": [
          "8.1. Cloud Computing",
          "8.2. Cloud Security Concepts",
          "8.3. Cloud Security Risks and Countermeasures",
          "8.4. Cloud Security as a Service",
          "8.5. Open-source Cloud Security Module",
          "8.6. Internet of Things (IoT)",
          "8.7. IoT Security Concepts and Objectives",
          "8.8. Open-source IoT Security Module"
        ],
        "topicsRaw": "8.1. Cloud Computing 8.2. Cloud Security Concepts 8.3. Cloud Security Risks and Countermeasures 8.4. Cloud Security as a Service 8.5. Open-source Cloud Security Module 8.6. Internet of Things (IoT) 8.7. IoT Security Concepts and Objectives 8.8. Open-source IoT Security Module"
      }
    ],
    "textBooks": [
      "William Stallings, Cryptography and Network Security : Principles and Practice , 8 th Edition, Pearson, 2020",
      "Joseph Migga Kizza, Computer Network Security Fu ndamentals, 5th Edition, Springer, 2020"
    ],
    "referenceBooks": [
      "William Stallings, Network Security Essentials: Applications and Standards, 6 th Edition, Pearson, 2017",
      "Sarhan M. Musa, Network Security and Cryptography: A Self -Teaching Introduction, Mercury Learning and Information LLC, 2018"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 122-123",
    "alternateCourseCodes": [
      "CSC416"
    ],
    "electiveGroup": "Elective III",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory work includes implementation and simulation of Network Security P rotocols, Intrusion Detection Systems, DDoS Attacks, Cloud Security and IoT Security Systems."
  },
  {
    "id": "csit-2079-csc427",
    "slug": "csc427-digital-system-design",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "CSC427",
    "title": "Digital System Design",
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
    "description": "This course contains the introductory part of combinational Logic along with the clear concepts of K -Maps and Quine - Mc Cluskey Method. It also introduces sequential networks with flip flops and FSM. Another concept includes FPGA and VHDL and also testing and verification.",
    "objectives": [
      "The course objective is to provide ample knowledge on digital design process and to enhance the knowledge of hardware design in real scenarios."
    ],
    "units": [
      {
        "id": "csit-2079-csc427-u1",
        "courseId": "csit-2079-csc427",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction of logic design, Digital System and Integration, Electronic Design Automation, IC Manufacturing, Logic Families, IC Design Techniques, IC characteristics",
        "lectureHours": 5.0,
        "topics": [
          "fan -out, power dissipation, propagation delay, and noise margin of TTL and CMOS integrated circuit logic devices"
        ],
        "topicsRaw": "fan -out, power dissipation, propagation delay, and noise margin of TTL and CMOS integrated circuit logic devices"
      },
      {
        "id": "csit-2079-csc427-u2",
        "courseId": "csit-2079-csc427",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Review of Boolean Algebra and Combinational Logic",
        "lectureHours": 4.0,
        "topics": [
          "Review of Boolean Algebra and Combinational Logic, Canonical Form, Shannon's Expansion, Minterms, Maxterms, Prime Implication"
        ],
        "topicsRaw": "Review of Boolean Algebra and Combinational Logic, Canonical Form, Shannon's Expansion, Minterms, Maxterms, Prime Implication"
      },
      {
        "id": "csit-2079-csc427-u3",
        "courseId": "csit-2079-csc427",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Combinational Network Design",
        "lectureHours": 5.0,
        "topics": [
          "K – Map, Synthesis and Minimization with K – Maps (AND – OR, OR -AND, NAND -NAND, NOR -NOR), Standard Combinational Networks"
        ],
        "topicsRaw": "K – Map, Synthesis and Minimization with K – Maps (AND – OR, OR -AND, NAND -NAND, NOR -NOR), Standard Combinational Networks"
      },
      {
        "id": "csit-2079-csc427-u4",
        "courseId": "csit-2079-csc427",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Quine- Mc Cluskey Method",
        "lectureHours": 7.0,
        "topics": [
          "Quine- Mc Cluskey Method, Minimization of Boolean expression with Quine-Mc Cluskey method , PROMs and EPROMs, Programmable Array Logic (PAL), Programmed Logic Array (PLA), Gate Arrays, Programmable Gate Array, Full Custom Design"
        ],
        "topicsRaw": "Quine- Mc Cluskey Method, Minimization of Boolean expression with Quine-Mc Cluskey method , PROMs and EPROMs, Programmable Array Logic (PAL), Programmed Logic Array (PLA), Gate Arrays, Programmable Gate Array, Full Custom Design"
      },
      {
        "id": "csit-2079-csc427-u5",
        "courseId": "csit-2079-csc427",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Sequential Networks",
        "lectureHours": 8.0,
        "topics": [
          "Transition from combinational to sequential network, Direct command flip flop, Initialization of sequential network, Level Enabled Flip-Flops, Synchronization of sequential networks, Edge-triggered Flip Flops, Synchronous and Asynchronous Signals"
        ],
        "topicsRaw": "Transition from combinational to sequential network, Direct command flip flop, Initialization of sequential network, Level Enabled Flip-Flops, Synchronization of sequential networks, Edge-triggered Flip Flops, Synchronous and Asynchronous Signals"
      },
      {
        "id": "csit-2079-csc427-u6",
        "courseId": "csit-2079-csc427",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Sequential Networks as Finite State Machines",
        "lectureHours": 6.0,
        "topics": [
          "Standard Models, Realization with ASM Diagrams, Synthesis of Synchronous FSM, Time Behavior of Synchronous FSM, Design of input forming, Logic and Output Forming Logic of state machine."
        ],
        "topicsRaw": "Standard Models, Realization with ASM Diagrams, Synthesis of Synchronous FSM, Time Behavior of Synchronous FSM, Design of input forming, Logic and Output Forming Logic of state machine."
      },
      {
        "id": "csit-2079-csc427-u7",
        "courseId": "csit-2079-csc427",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Field Programmable Gate Arrays (FPGA)",
        "lectureHours": 4.0,
        "topics": [
          "Field Programmable Gate Arrays (FPGA), VHDL and its use in programmable logic devices (PLDs) like FPGA"
        ],
        "topicsRaw": "Field Programmable Gate Arrays (FPGA), VHDL and its use in programmable logic devices (PLDs) like FPGA"
      },
      {
        "id": "csit-2079-csc427-u8",
        "courseId": "csit-2079-csc427",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Testing and Verification",
        "lectureHours": 6.0,
        "topics": [
          "Testing and Verification, Testing Logic Circuits, Combinational gate testing, Combinational network testing, Sequential Testing, Test vector generation, fault, fault model and fault detection, SA0, SA1, Design for Testability"
        ],
        "topicsRaw": "Testing and Verification, Testing Logic Circuits, Combinational gate testing, Combinational network testing, Sequential Testing, Test vector generation, fault, fault model and fault detection, SA0, SA1, Design for Testability"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Giuliano Donzellini, Luca Oneto, Domenico Ponta, Davide Anguita, Introduction to Digital System Design, Springer",
      "Wolf, Wayne, Modern VLSI Design-System on Silicon, Third Edition, Pearson",
      "Comer, David J. Digital Logic State Machine Design, Third Edition, Oxford University Press",
      "Ashenden, Peter J, The Student's Guide to VHDL, Morgan Kaufman"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 124-125",
    "alternateCourseCodes": [
      "CSC417"
    ],
    "electiveGroup": "Elective III",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Laboratory Exercise should cover the implementation of combinational and sequential circuits, FSM, FPGA and VHDL. Testing and verification of circuits."
  },
  {
    "id": "csit-2079-mgt428",
    "slug": "mgt428-international-marketing",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 7,
    "courseCode": "MGT428",
    "title": "International Marketing",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "80 + 20",
      "external": 80,
      "internal": 20
    },
    "passMarksRaw": "32 + 8",
    "nature": "Theory",
    "category": "elective",
    "description": "This is a comprehensive course that deals on the process and challenges of international marketing. The course includes topics such as scope and challenges of international marketing, dynamism in international trade, the cultural, political, and legal international environment, global marketing strategies, regional and multinational trade arrangements, and s tructure and dynamism in Nepal’s international trade.",
    "objectives": [
      "This course aims to provide an understanding of the process and dynamism of marketing practiced across the international markets. Course Description: This is a comprehensive course that deals on the process and challenges of international marketing. The course includes topics such as scope and challenges of international marketing, dynamism in international trade, the cultural, political, and legal international environment, global marketing strategies, regional and multinational trade arrangements, and s tructure and dynamism in Nepal’s international trade."
    ],
    "units": [
      {
        "id": "csit-2079-mgt428-u1",
        "courseId": "csit-2079-mgt428",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 6.0,
        "topics": [
          "Concept and growth of international marketing. International marketing tasks. Stages of international marketing involvement. Strategic orientations in international marketing. The dynamism in international trade – trade barriers, balance of payments, protectionism, tariffs, quotas, and embargoes. Movements against trade restrictions – GATT and WTO. Regional trading blocks."
        ],
        "topicsRaw": "Concept and growth of international marketing. International marketing tasks. Stages of international marketing involvement. Strategic orientations in international marketing. The dynamism in international trade – trade barriers, balance of payments, protectionism, tariffs, quotas, and embargoes. Movements against trade restrictions – GATT and WTO. Regional trading blocks."
      },
      {
        "id": "csit-2079-mgt428-u2",
        "courseId": "csit-2079-mgt428",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "International Marketing Environment",
        "lectureHours": 10.0,
        "topics": [
          "Cultural environment: Concept and origins of culture. Elements of culture. Cultural barriers in international trade. Importance of international cultural knowledge and cultural change in marketing. Political environment: Sovereign ty of nations. Political risks of international business. Political vulnerability assessment and risk minimization strategies. Legal environment: Bases of legal systems. Jurisdictions in international legal disputes and dispute resolution methods."
        ],
        "topicsRaw": "Cultural environment: Concept and origins of culture. Elements of culture. Cultural barriers in international trade. Importance of international cultural knowledge and cultural change in marketing. Political environment: Sovereign ty of nations. Political risks of international business. Political vulnerability assessment and risk minimization strategies. Legal environment: Bases of legal systems. Jurisdictions in international legal disputes and dispute resolution methods."
      },
      {
        "id": "csit-2079-mgt428-u3",
        "courseId": "csit-2079-mgt428",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "International Marketing Research Global Marketing Information System",
        "lectureHours": 8.0,
        "topics": [
          "Concept and Scope of international marketing research. Process of research – problem identification and research objectives. Concept and components of m arketing information system, sources of global marketing information."
        ],
        "topicsRaw": "Concept and Scope of international marketing research. Process of research – problem identification and research objectives. Concept and components of m arketing information system, sources of global marketing information."
      },
      {
        "id": "csit-2079-mgt428-u4",
        "courseId": "csit-2079-mgt428",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "International Marketing Management",
        "lectureHours": 11.0,
        "topics": [
          "Product development for international markets – quality, green marketing, and adaptation issues. Marketing opportunities in services. Challenges of managing brands globally. International marketing channels – distribution patterns in international markets. Marketing intermediaries and choice factors. Communications – Integrated marketing communications in international marketing. International advertising goals and strategy. International pricing – approaches to international pricing, price escalation and its effects. Transfer pricing strategy."
        ],
        "topicsRaw": "Product development for international markets – quality, green marketing, and adaptation issues. Marketing opportunities in services. Challenges of managing brands globally. International marketing channels – distribution patterns in international markets. Marketing intermediaries and choice factors. Communications – Integrated marketing communications in international marketing. International advertising goals and strategy. International pricing – approaches to international pricing, price escalation and its effects. Transfer pricing strategy."
      },
      {
        "id": "csit-2079-mgt428-u5",
        "courseId": "csit-2079-mgt428",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Nepal’s International Trade",
        "lectureHours": 10.0,
        "topics": [
          "Structural dynamism in Nepal’s foreign trade. Import and export sources. Import and export procedures and documentations. Institutional mechanism for international trade – Public, private, and non -governmental agencies for trade and export promotions. Key problems in Nepal’s international trade. SAPTA and SAFTA."
        ],
        "topicsRaw": "Structural dynamism in Nepal’s foreign trade. Import and export sources. Import and export procedures and documentations. Institutional mechanism for international trade – Public, private, and non -governmental agencies for trade and export promotions. Key problems in Nepal’s international trade. SAPTA and SAFTA."
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Cateora, Philip, John Graham, and Prasant Salwan, Internation al Marketing, Tata McGraw Hill.",
      "Terpstra, Vern and Ravi Sarathy, International Marketing, Dryden Press.",
      "Jain, Subhash, International Marketing Management, CBS Publications."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 126-127",
    "alternateCourseCodes": [
      "MGT418"
    ],
    "electiveGroup": "Elective III",
    "theoryHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc475",
    "slug": "csc475-advanced-database",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC475",
    "title": "Advanced Database",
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
    "description": "This course includes advanced concept of database system. The main topics covered are advanced concept of relational data model, Extended E -R model, new database management technologies, query optimization, NoSQL database and big data processing techniques.",
    "objectives": [
      "At the end of the coursestudents should be able to know new developments in database technology, interpret and explain the impact of emerging database standards, evaluate the contribution of database theory to practical implementations of database management systems. Also, students should be able to develop more advanced application using MapReduce and Hadoop."
    ],
    "units": [
      {
        "id": "csit-2079-csc475-u1",
        "courseId": "csit-2079-csc475",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Enhanced Entity Relationship Model and Relational Model",
        "lectureHours": 8.0,
        "topics": [
          "Entity Relationship Model Revised",
          "Subclasses, Superclasses and Inheritance",
          "Specialization and Generalization",
          "Constraints and characteristics of specialization and Generalization",
          "Union Types",
          "Aggregation",
          "Relational Model Revised",
          "Converting ER and EER Model to Relational Model",
          "SQL and Advanced Features",
          "Concepts of File Structures, Hashing, and Indexing"
        ],
        "topicsRaw": "Entity Relationship Model Revised; Subclasses, Superclasses and Inheritance; Specialization and Generalization; Constraints and characteristics of specialization and Generalization; Union Types; Aggregation; Relational Model Revised; Converting ER and EER Model to Relational Model; SQL and Advanced Features; Concepts of File Structures, Hashing, and Indexing"
      },
      {
        "id": "csit-2079-csc475-u2",
        "courseId": "csit-2079-csc475",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Object and Object Relational Databases",
        "lectureHours": 10.0,
        "topics": [
          "Object Database Concepts",
          "Object Database Extensions to SQL",
          "The ODMG Object Model and the Object Definition Language ODL",
          "Object Database Conceptual Design",
          "Object Query Language OQL",
          "Language Binding in the ODMG Standard"
        ],
        "topicsRaw": "Object Database Concepts; Object Database Extensions to SQL; The ODMG Object Model and the Object Definition Language ODL; Object Database Conceptual Design; Object Query Language OQL; Language Binding in the ODMG Standard"
      },
      {
        "id": "csit-2079-csc475-u3",
        "courseId": "csit-2079-csc475",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Query Processing and Optimization",
        "lectureHours": 7.0,
        "topics": [
          "Concept of Query Processing",
          "Query Trees and Heuristics for Query Optimization",
          "Choice of Query Execution Plans",
          "Cost-Based Optimization"
        ],
        "topicsRaw": "Concept of Query Processing; Query Trees and Heuristics for Query Optimization; Choice of Query Execution Plans; Cost-Based Optimization"
      },
      {
        "id": "csit-2079-csc475-u4",
        "courseId": "csit-2079-csc475",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Distributed Databases, NOSQL Systems, and BigData",
        "lectureHours": 12.0,
        "topics": [
          "Distributed Database Concepts and Advantages",
          "Data Fragmentation, Replication and Allocation Techniques for Distributed Database Design",
          "Types of Distributed Database Systems",
          "Distributed Database Architectures Introduction to NOSQL Systems",
          "The CAP Theorem",
          "Document -based, Key -value Stores, Column-based, and Graph-based Systems",
          "BigData",
          "MapReduce",
          "Hadoop"
        ],
        "topicsRaw": "Distributed Database Concepts and Advantages; Data Fragmentation, Replication and Allocation Techniques for Distributed Database Design; Types of Distributed Database Systems; Distributed Database Architectures Introduction to NOSQL Systems; The CAP Theorem; Document -based, Key -value Stores, Column-based, and Graph-based Systems; BigData; MapReduce; Hadoop"
      },
      {
        "id": "csit-2079-csc475-u5",
        "courseId": "csit-2079-csc475",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Advanced Database Models, Systems, and Applications",
        "lectureHours": 8.0,
        "topics": [
          "Active Database Concepts and Triggers",
          "Temporal Database Concepts",
          "Spatial Database Concepts",
          "Multimedia Database Concepts",
          "Deductive Database Concepts",
          "Introduction to Information Retrieval and Web Search"
        ],
        "topicsRaw": "Active Database Concepts and Triggers; Temporal Database Concepts; Spatial Database Concepts; Multimedia Database Concepts; Deductive Database Concepts; Introduction to Information Retrieval and Web Search"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Elmasri and Navathe, Fundamentals of Database Systems, Pearson Education.",
      "Raghu Ramakrishnan, Johannes Gehrke, Database Management Systems, McGraw-Hill",
      "Korth, Silberchatz, Sudarshan, Database System Concepts, McGraw-Hill.",
      "Peter Rob and Coronel, Database Systems, Design, Implementation and Management, Thomson Learning.",
      "C. J. Date & Longman, Introduction to Database Systems, Pearson Education",
      "Tiwari, Shashank and Safari, professional Nosql, O'Reilly Media Company.",
      "Gunarathne, Thilina Hadoop MapReduce v2 Cookbook: Explore the Hadoop MapReduce v2.",
      "Ecosystem to Gain Insights from very Large Datasets, 2nd Edition, PACKT Publishing."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 128-129",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Students should implement different concepts of database system studied in each unit of the course during lab time and should submit a mini project at the end the course."
  },
  {
    "id": "csit-2079-csc476",
    "slug": "csc476-internship",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC476",
    "title": "Internship",
    "creditHours": 6,
    "fullMarks": 200,
    "marksBreakdown": {
      "raw": "160+40",
      "external": 160,
      "internal": 40
    },
    "passMarksRaw": "64 +16",
    "nature": "Internship",
    "category": "compulsory",
    "description": "This course covers the real -world practice in industry. It includes using theoretical and practical knowledge while working in industry together with the understanding of industry culture.",
    "objectives": [
      "The objective of this course is to allow students into market industry and gain real world experience. The course is expected to make students more pragmatic and professional."
    ],
    "units": [],
    "textBooks": [],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 130-134",
    "structuredGuidelines": [
      {
        "title": "Nature of Internship",
        "items": [
          "The internship work should be relevant to the field of computer science and information technology. The nature internship may include design and development of software, hardware, network services, database systems etc. The internship duration should be minimum of 180 hours or ten weeks. The internship should be started tentatively by the 3 rd week of start of eighth semester. The internship host organizations can be software/hardware development companies, telecommunications companies, network and internet s ervice providers, financial organizations, health organizations etc. The internship is an individual activity. The student should be responsible for the timely completion of all the activities and projects assigned, maintaining the professional quality. Each student should be facilitated with a mentor at the intern organization and a supervisor at the college/campus. Student should inform the status of all assignments to the mentor and supervisor. The student is expected to communicate frequently with the advisors on the progress and status of intern project(s)/activities. Each student must prepare and submit individual internship report on the basis of his/ her work done during the internship period. Students working in group at the same organization should be able to distinguish their nature of work."
        ]
      },
      {
        "title": "Phases of Internship",
        "items": [
          "The following are the phases of internship evaluation: 1. Proposal Submission: Students must submit and present internship proposal planafter 2nd weekof start of the internship. 2. Mid-Term Submission: Students must submit progress report and defend midterm progress of their internship work in the 11thweek of the eight semester. 3. Final Submission: Students must submit and defend the internship work during last week of the eight semester but before final board examination. The final defense will be followed a viva voice conducted by an evaluation committee.Students must have to submit the internship final report to their respectiv e department of college/campus before at least 10 days of final defense date. The report should be submitted in standard format as prescribed. The hard/soft copy of report should be made available to the external before a week of presentation date."
        ]
      },
      {
        "title": "Provision of Supervision",
        "items": [
          "There should be a regular faculty member of the college assigned as a supervisor. The role of supervisor i s to supervise the students through out the internshipperiod. A supervisor can supervise at most four internship students in a section."
        ]
      },
      {
        "title": "Provision of Mentorship",
        "items": [
          "There should be a regular employee of the intern providing organization assigned as a mentor. The role of mentor is to guide the students throughout the internshipperiod at the organization."
        ]
      },
      {
        "title": "Evaluation Scheme",
        "items": [
          "1. ProposalDefense- 5% Marks of 200 (5 Marks Head/Program Coordinator + 5 Marks Supervisor) 2. Midterm- 15% Marks of 200 (5 Marks Head/Program Coordinator + 25 Marks Supervisor) 3. Final Defense - 80% Marks of 200 (100 Marks Mentor + 20 Marks Supervisor + 40 Marks External) The evaluation committee and evaluation criteria should be as follow; a. Evaluation committee - HOD/Coordinator - Project Supervisor - Mentor - External Examiner b. Marks Distribution: - Head / Program Coordinator – 10 - Supervisor – 50 - Mentor – 100 - External Examiner – 40 - Total – 200 c. Focus of the evaluation - Presentation Skills - Level of Work Done and Understanding of Internship Activities - Internship Report - Viva/Question Answer"
        ]
      },
      {
        "title": "Report Contents",
        "items": [
          "1. Prescribed content flow for the project proposal 1. Introduction 2. Problem Statement 3. Objectives 4. Description of Internship Work/Project 5. Internship Plan 6. Expected Outcome of Internship Activities 7. References 2. Prescribed content flowfor the internship report 1. Cover & Title Page 2. Certificate Page i. Mentors’ Recommendation from Company ii. Supervisors’ Recommendation iii. Examiners’ Approval Letter 3. Acknowledgement 4. Abstract Page 5. Table of Contents 6. List of Abbreviations, List of Figures, List of Tables, List of Abbreviations 7. Main Report 8. References 9. Bibliography (if any) 10. Appendices (Screen Shots/ Source Codes/ Work Logs etc…) 3. Prescribed chapters in the main report 1. Chapter 1: Introduction 1.1. Introduction (Introduce the project/ work done during internship) 1.2. Problem Statement 1.3. Objectives 1.4. Scope and Limitation 1.5. Report Organization 2. Chapter 2: Organization Details and Literature Review 2.1. Introduction to Organization 2.2. Organizational Hierarchy 2.3. Working Domains of Organization 2.4. Description of Intern Department/Unit 2.5. Literature Review / Related Study 3. Chapter 3: Internship Activities 3.1. Roles and Responsibilities 3.2. Weekly log (Log should contain the list of technical activities performed) 3.3. Description of the Project(s) Involved During Internship 3.4. Tasks / Activities Performed (Technical details of the activities done during the internship) 4. Chapter 4: Conclusion and Learning Outcomes 4.1. Conclusion 4.2. Learning Outcome Students should be able to relate and contextualize the above -mentioned concepts with their project work/activities done during internship at the host organization. Citation and Referencing The listing of references should be listed in the references section. The references contain the list of articles, books, URLs that are cited in the document. The books, articles, and others that are studied during the study but are not cited in the document can be listed in the bibliography section. The citation and referencing standard should be APA referencing standard. The text inside the document should be cited accordingly. The APA referencing standard can be found in the web at https://apastyle.apa.org/ Report Format Standards A. Page Number The pages from certificate page to the list of tables/figures/abbreviations/approvals should be numbered in roman starting from i. The pages from chapter 1 onwards should be numbered in numeric starting from 1. The page number should be inserted at bottom, aligned center. B. Page Size and Margin",
          "• The paper size must be a page size corresponding to A4. The margins must be set as Top = 1; Bottom = 1; Right = 1; Left 1.25 C. Paragraph Style",
          "• All paragraphs must be justified and have spacing of 1.5. D. Text Font of Document",
          "• The contents in the document should be in Times New Roman font",
          "• The font size in the paragraphs of document should be 12 E. Section Headings",
          "• Font size for the headings should be 16 for chapter headings,14 for section headings, 12 for sub-section headings. All the headings should be bold faced. F. Figures and Tables",
          "• Position of figures and tables should be aligned center. The figure caption should be centred below the figure and table captions should be centred above the table. All the captions should be of bold face with 12 font size."
        ]
      },
      {
        "title": "Final Report Binding and Submission",
        "items": [
          "No of Copies: 3 (College Library + Self + Dean Office) Look and Feel: Golden Embracing with Black Binding A final approved signed copy of the report should be submitted to the Dean Office, Exam Section, the Academic Examination Authority"
        ]
      }
    ]
  },
  {
    "id": "csit-2079-csc477",
    "slug": "csc477-advanced-networking-with-ipv6",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC477",
    "title": "Advanced Networking with IPv6",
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
    "description": "The course covers principles underlying IPv6 Network Design, Internet routing protocols (unicast, multicast and unidirectional) with IPv6, algorithmic issues related to the Internet, IPv6 Migration, measurement and performance, next generation Internet (IPv6, QoS) and applications.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of advanced networking with IPv6 including network design, routing, migration etc."
    ],
    "units": [
      {
        "id": "csit-2079-csc477-u1",
        "courseId": "csit-2079-csc477",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Networking",
        "lectureHours": 6.0,
        "topics": [
          "1.1.OSI Model 1.2.IPv4 addressing overview 1.3.VLSM & CIDR 1.4.Operational and managerial issues of Legacy IPv4 networking 1.5.Introduction to smart networking 1.6.Overview of Programmable networks: SDN and NFV 1.7.IPv6 network migration status"
        ],
        "topicsRaw": "1.1.OSI Model 1.2.IPv4 addressing overview 1.3.VLSM & CIDR 1.4.Operational and managerial issues of Legacy IPv4 networking 1.5.Introduction to smart networking 1.6.Overview of Programmable networks: SDN and NFV 1.7.IPv6 network migration status"
      },
      {
        "id": "csit-2079-csc477-u2",
        "courseId": "csit-2079-csc477",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "IP Next Generation",
        "lectureHours": 8.0,
        "topics": [
          "2.1.Internet Protocol Version 6 (IPv6) 2.2.History of IPv6 2.3.IPv6 Header Format 2.4.Features of IPv6 2.5.IPv6 Addressing 2.5.1. Unicast addressing and its types 2.5.2. Anycast addressing 2.5.3. Multicast addressing and its scope 2.6.Static and Dynamic addressing with IPv6 2.7.IPv6 extension headers"
        ],
        "topicsRaw": "2.1.Internet Protocol Version 6 (IPv6) 2.2.History of IPv6 2.3.IPv6 Header Format 2.4.Features of IPv6 2.5.IPv6 Addressing 2.5.1. Unicast addressing and its types 2.5.2. Anycast addressing 2.5.3. Multicast addressing and its scope 2.6.Static and Dynamic addressing with IPv6 2.7.IPv6 extension headers"
      },
      {
        "id": "csit-2079-csc477-u3",
        "courseId": "csit-2079-csc477",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "ICMPv6 and Neighbor Discovery",
        "lectureHours": 6.0,
        "topics": [
          "3.1.ICMPv6 General Message Format 3.2.ICMPv6 Error and Information Message Types 3.3.ICMPv6 features and its comparison with ICMPv4 3.4.Neighbor Cache and Destination Cache 3.5.Neighbor Discovery Processes and Messages 3.6.Path MTU Discovery 3.7.MLD overview"
        ],
        "topicsRaw": "3.1.ICMPv6 General Message Format 3.2.ICMPv6 Error and Information Message Types 3.3.ICMPv6 features and its comparison with ICMPv4 3.4.Neighbor Cache and Destination Cache 3.5.Neighbor Discovery Processes and Messages 3.6.Path MTU Discovery 3.7.MLD overview"
      },
      {
        "id": "csit-2079-csc477-u4",
        "courseId": "csit-2079-csc477",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Security and Quality of Service in IPv6",
        "lectureHours": 4.0,
        "topics": [
          "4.1.Types of Threats 4.2.Security Techniques 4.3.IPSEC Framework 4.4.QoS Paradigms 4.5.QoS in IPv6 Protocols"
        ],
        "topicsRaw": "4.1.Types of Threats 4.2.Security Techniques 4.3.IPSEC Framework 4.4.QoS Paradigms 4.5.QoS in IPv6 Protocols"
      },
      {
        "id": "csit-2079-csc477-u5",
        "courseId": "csit-2079-csc477",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "IPv6 Routing",
        "lectureHours": 5.0,
        "topics": [
          "5.1.RIPng 5.2.OSPF for IPv6 5.3.BGP extensions for IPv6 5.4.PIM-SM & DVMRP for IPv6"
        ],
        "topicsRaw": "5.1.RIPng 5.2.OSPF for IPv6 5.3.BGP extensions for IPv6 5.4.PIM-SM & DVMRP for IPv6"
      },
      {
        "id": "csit-2079-csc477-u6",
        "courseId": "csit-2079-csc477",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "IPv4/IPv6 Transition Mechanisms",
        "lectureHours": 8.0,
        "topics": [
          "6.1.Migration Strategies 6.2.Tunneling, dual stack and translations 6.3.Transition techniques 6.3.1. 6RD 6.3.2. Dual-stack lite 6.3.3. Stateful/Stateless AFT 6.3.4. 464XLAT, CGNAT 6.3.5. Other recent techniques"
        ],
        "topicsRaw": "6.1.Migration Strategies 6.2.Tunneling, dual stack and translations 6.3.Transition techniques 6.3.1. 6RD 6.3.2. Dual-stack lite 6.3.3. Stateful/Stateless AFT 6.3.4. 464XLAT, CGNAT 6.3.5. Other recent techniques"
      },
      {
        "id": "csit-2079-csc477-u7",
        "courseId": "csit-2079-csc477",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Future networking",
        "lectureHours": 8.0,
        "topics": [
          "7.1.Operation of SDN and NFV 7.2.Introduction to SDN based IPv6 Networking 7.3.SDN migration methods and practices 7.4.Features of Software-Defined IPv6 Networks (SoDIP6) 7.5.SoDIP6 Network Deployment: Challenges and Risks 7.6.SoDIP6 based NGN 7.7.Routing in Multi-Domain SoDIP6 Networks"
        ],
        "topicsRaw": "7.1.Operation of SDN and NFV 7.2.Introduction to SDN based IPv6 Networking 7.3.SDN migration methods and practices 7.4.Features of Software-Defined IPv6 Networks (SoDIP6) 7.5.SoDIP6 Network Deployment: Challenges and Risks 7.6.SoDIP6 based NGN 7.7.Routing in Multi-Domain SoDIP6 Networks"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Silvia Hagen: IPv6 Essentials, O’reilly",
      "Joseph Davies: Understanding IPv6; eastern economy edition",
      "SDN and NFV simplified: A Visual Guide to Understanding Software Defined Networks and Network Function Virtualization, by Jim Doherty Prerequisite: Networking & Communications Fundamentals"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 135-137",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "prerequisites": "Networking & Communications Fundamentals",
    "laboratoryWork": "For the lab work, one PC to one student either in virtual environment or real environment will be provided. Students will be divided into group of 3 students. The working environment and machine connectivity will look like the following: Tools Needed: TCPDUMP & WIRESHARK, VMWare Environment, Linux/FreeBSD, Windows Lab 1: Enable IPv6 in Windows/Linux Lab 2: IPv6 Header Analysis Lab 3: IPv6 Packet analysis (neighbor/router solicitation/discovery) Lab 4: Unicast Routing Implementation using Zebra-OSPF & OSPF phase analysis Lab 5: Multicast Routing Implementation using XORP-PIM/SM & PIM/SM phase analysis Lab 6: SDN enabled IPv6 network implementaion with Mininet Lab 7: ONOS, SDN-IP implementation for routing implementaiotn in SoDIP6 network"
  },
  {
    "id": "csit-2079-csc478",
    "slug": "csc478-distributed-networking",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC478",
    "title": "Distributed Networking",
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
    "description": "The course covers overview of distributed networking model, client server model, communication models, internetworking, interprocess communication, fault tolerance, reliability, replication, security issues and new developments in distributed networking.",
    "objectives": [
      "The course objective to make the students familiar with Distributed Network Systems, its models, communication paradigms, related protocols and architectures, its reliability and replication systems, and security issues. It also briefly introduces the current developments in distributed networking."
    ],
    "units": [
      {
        "id": "csit-2079-csc478-u1",
        "courseId": "csit-2079-csc478",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Overview",
        "lectureHours": 4.0,
        "topics": [
          "Distributed Systems, Computer Networks, Protocols and QoS, Software for Distributed Computing, Agent – based computing model"
        ],
        "topicsRaw": "Distributed Systems, Computer Networks, Protocols and QoS, Software for Distributed Computing, Agent – based computing model"
      },
      {
        "id": "csit-2079-csc478-u2",
        "courseId": "csit-2079-csc478",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Client Server Model",
        "lectureHours": 8.0,
        "topics": [
          "Issues, Client Server Model in Distributed Computing System, Cooperation between clients and servers, Extensions to the Client Server Model, Service Discovery, Client Server Interoperability"
        ],
        "topicsRaw": "Issues, Client Server Model in Distributed Computing System, Cooperation between clients and servers, Extensions to the Client Server Model, Service Discovery, Client Server Interoperability"
      },
      {
        "id": "csit-2079-csc478-u3",
        "courseId": "csit-2079-csc478",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Communication Paradigm",
        "lectureHours": 6.0,
        "topics": [
          "Message and message passing mechanisms, Remote Procedure Calls, Remote Method Invocation, Distributed Shared Memory, its design and implementation and consistency models"
        ],
        "topicsRaw": "Message and message passing mechanisms, Remote Procedure Calls, Remote Method Invocation, Distributed Shared Memory, its design and implementation and consistency models"
      },
      {
        "id": "csit-2079-csc478-u4",
        "courseId": "csit-2079-csc478",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Internetworking",
        "lectureHours": 5.0,
        "topics": [
          "Communication Protocol Architectures, TCP/IP Protocol Suite, IPv6"
        ],
        "topicsRaw": "Communication Protocol Architectures, TCP/IP Protocol Suite, IPv6"
      },
      {
        "id": "csit-2079-csc478-u5",
        "courseId": "csit-2079-csc478",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Interprocess communication using message passing",
        "lectureHours": 5.0,
        "topics": [
          "Developing distributed applications using message passing, sockets and system calls"
        ],
        "topicsRaw": "Developing distributed applications using message passing, sockets and system calls"
      },
      {
        "id": "csit-2079-csc478-u6",
        "courseId": "csit-2079-csc478",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Reliability and Replication Techniques",
        "lectureHours": 7.0,
        "topics": [
          "Fault Tolerance, Reliability, Availability, Failure Classification, Techniques to achieve reliability, Reliability Modelling, Fault Tolerant Distributed Algorithms, Replication and reliability, Replication schemes and consistency"
        ],
        "topicsRaw": "Fault Tolerance, Reliability, Availability, Failure Classification, Techniques to achieve reliability, Reliability Modelling, Fault Tolerant Distributed Algorithms, Replication and reliability, Replication schemes and consistency"
      },
      {
        "id": "csit-2079-csc478-u7",
        "courseId": "csit-2079-csc478",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Security",
        "lectureHours": 6.0,
        "topics": [
          "Secure Networks, Security Mechanisms on Internet, DDoS Attacks, Active and Passive Defense against DDoS attack"
        ],
        "topicsRaw": "Secure Networks, Security Mechanisms on Internet, DDoS Attacks, Active and Passive Defense against DDoS attack"
      },
      {
        "id": "csit-2079-csc478-u8",
        "courseId": "csit-2079-csc478",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Current Developments in Distributed Network System",
        "lectureHours": 4.0,
        "topics": [
          "Introduction and characteristics of Cluster Computing, Grid Computing, P2P Computing, Pervasive Computing"
        ],
        "topicsRaw": "Introduction and characteristics of Cluster Computing, Grid Computing, P2P Computing, Pervasive Computing"
      }
    ],
    "textBooks": [
      "Weijia Jia, Wanlei Zhou, Distributed Network Systems from Concept to Implementation, Springer"
    ],
    "referenceBooks": [
      "HagitAttiya, Jennifer Welch, Distributed Computing: Fundamentals, Simulations and Advanced Topics, 2nd Edition, March 2004",
      "Distributed Systems: Principles and Paradigms – Andrew Tanenbaum and Maarten van Steen, Prentice Hall, 2007 Prerequisite: Networking and Communication Fundamentals"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 138-139",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "prerequisites": "Networking and Communication Fundamentals",
    "laboratoryWork": "Laboratory exercise should consist of tasks related configuration of distributed system, client server applications, message passing, remo te method invocation, remote procedure calls, socket and system calls, and reliability and replication techniques."
  },
  {
    "id": "csit-2079-csc479",
    "slug": "csc479-game-technology",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC479",
    "title": "Game Technology",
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
    "description": "This course is a practical and conceptual introduction to game design and development including basic ideas of game design, learn to design a game, and working as a game designer. This course will provide ample opportunities to try out concepts and theorie s to design, develop and test 2D and 3D games. The main platform will be Unity, a cross-platform game editor and engine widely in use by many companies in the game industry.",
    "objectives": [
      "After completion of the course, students will learn",
      "basics of game development",
      "to design games",
      "to work as a game designer",
      "to use Unity game editor and engine to develop games"
    ],
    "units": [
      {
        "id": "csit-2079-csc479-u1",
        "courseId": "csit-2079-csc479",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Game Design Basics",
        "lectureHours": 12.0,
        "topics": [
          "Role of the Game Designer: An Advocate for the Player, Passions and Skills, A Playcentric Design Process, Designing for Innovation",
          "Structure of Games: Engaging the Player, The Sum of the Parts, Defining Games, Beyond Definitions",
          "Working with Formal Elements: Players, Objectives, Procedures, Rules, Resources, Conflict, Boundaries, Outcome",
          "Working with Dramatic Elements: Challenge, Play, Premise, Character, Story, World Building, The Dramatic Arc",
          "Working with System Dynamics: Games as Systems, System Dynamics, Interacting with Systems, Tuning Game Systems"
        ],
        "topicsRaw": "Role of the Game Designer: An Advocate for the Player, Passions and Skills, A Playcentric Design Process, Designing for Innovation; Structure of Games: Engaging the Player, The Sum of the Parts, Defining Games, Beyond Definitions; Working with Formal Elements: Players, Objectives, Procedures, Rules, Resources, Conflict, Boundaries, Outcome; Working with Dramatic Elements: Challenge, Play, Premise, Character, Story, World Building, The Dramatic Arc; Working with System Dynamics: Games as Systems, System Dynamics, Interacting with Systems, Tuning Game Systems"
      },
      {
        "id": "csit-2079-csc479-u2",
        "courseId": "csit-2079-csc479",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Designing a Game",
        "lectureHours": 25.0,
        "topics": [
          "Conceptualization: Where Do Ideas Come From, Alternative Methods, Editing and Refining, Turning Ideas into a Game, Ideas vs. Designs",
          "Prototyping: Methods of Prototyping, Prototyping Your Original Game Idea, Making the Physical Prototype Better, Beyond the Physical Prototype",
          "Digital Prototyping: Types, Designing Control Schemes, Selecting Viewpoints, Effective Interface Design, Prototyping Tools",
          "Playtesting: Playtesting and Iterative Design, Recruiting Playtesters, Conducting a Playtesting Sess ion, Methods of Playtesting, The Play Matrix, Taking Notes, Basic Usability Techniques, Data Gathering, Test Control Situations, Playtesting Practice",
          "Functionality, Completeness, and Balance: What Are You Testing For? Is Your Game Functional? Is Your Gam e Internally Complete? Is Your Game Balanced? Techniques for Balancing Your Game",
          "Fun and Accessibility: Is Your Game Fun? Improving Player Choices, Fun Killers, Beyond Fun, Is Your Game Accessible?"
        ],
        "topicsRaw": "Conceptualization: Where Do Ideas Come From, Alternative Methods, Editing and Refining, Turning Ideas into a Game, Ideas vs. Designs; Prototyping: Methods of Prototyping, Prototyping Your Original Game Idea, Making the Physical Prototype Better, Beyond the Physical Prototype; Digital Prototyping: Types, Designing Control Schemes, Selecting Viewpoints, Effective Interface Design, Prototyping Tools; Playtesting: Playtesting and Iterative Design, Recruiting Playtesters, Conducting a Playtesting Sess ion, Methods of Playtesting, The Play Matrix, Taking Notes, Basic Usability Techniques, Data Gathering, Test Control Situations, Playtesting Practice; Functionality, Completeness, and Balance: What Are You Testing For? Is Your Game Functional? Is Your Gam e Internally Complete? Is Your Game Balanced? Techniques for Balancing Your Game; Fun and Accessibility: Is Your Game Fun? Improving Player Choices, Fun Killers, Beyond Fun, Is Your Game Accessible?"
      },
      {
        "id": "csit-2079-csc479-u3",
        "courseId": "csit-2079-csc479",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Working as a Game Designer",
        "lectureHours": 8.0,
        "topics": [
          "Team Structures: Team Structure, Developer’s Team, Publisher’s Team, Team Profile, All Contribute to the Design, Team Communication",
          "Stages and Methods of Development: Stages, Using Agile Development",
          "Communication your Designs: Visualization, Flowcharts, Tables and Spreadsheets, Concept Art, Description, Formats, Contents, Design Macros",
          "Understanding the New Game Industry: Size, Platform for Distribution, Genres of Gameplay, Publishers, Developers, The Business of Game Publishing",
          "Selling Yourself and Your Ideas to the Game Industry: Getting a Job at a Publisher or Developer, Pitching Your Original Ideas, Independent Production"
        ],
        "topicsRaw": "Team Structures: Team Structure, Developer’s Team, Publisher’s Team, Team Profile, All Contribute to the Design, Team Communication; Stages and Methods of Development: Stages, Using Agile Development; Communication your Designs: Visualization, Flowcharts, Tables and Spreadsheets, Concept Art, Description, Formats, Contents, Design Macros; Understanding the New Game Industry: Size, Platform for Distribution, Genres of Gameplay, Publishers, Developers, The Business of Game Publishing; Selling Yourself and Your Ideas to the Game Industry: Getting a Job at a Publisher or Developer, Pitching Your Original Ideas, Independent Production"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Tracy Fullerton, Game Design Workshop: A Playcentric Approach to Creating Innovative Games, Fourth Edition, CRC Press,",
      "2. The Digital Gaming Handbook, Edited by Roberto Dillon, CRC Press, 2021."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 140-141",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The Laboratory work includes designing and developing games using Unity game editor and engine."
  },
  {
    "id": "csit-2079-csc480",
    "slug": "csc480-distributed-and-object-oriented-database",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC480",
    "title": "Distributed and Object Oriented Database",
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
    "description": "This course aims to discuss concepts of distributed and object oriented database management systems. Main focus is given to basic concepts of DDBMS, distributed database design, distributed query processing, distributed concurrency control, concepts of OODBMS, and language and design of object oriented database.",
    "objectives": [
      "Discuss basic concepts related to distribute DBMS.",
      "Exemplify design of distributed database.",
      "Describe distributed query processing and concurrency control.",
      "Discuss basic concepts of OODBMS.",
      "Demonstrate language and design for distributed database."
    ],
    "units": [
      {
        "id": "csit-2079-csc480-u1",
        "courseId": "csit-2079-csc480",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Distributed Database",
        "lectureHours": 4.0,
        "topics": [
          "Distributed Data Processing, Distributed Database Systems, Promises of DDBS, Complicating Factors, Design Issues of DDBMS, and Distributed DBMS Architectures: Autonomy, Distribution, Heterogeneity DDBMS Architecture – Client/Server, Peer to peer, MDBS."
        ],
        "topicsRaw": "Distributed Data Processing, Distributed Database Systems, Promises of DDBS, Complicating Factors, Design Issues of DDBMS, and Distributed DBMS Architectures: Autonomy, Distribution, Heterogeneity DDBMS Architecture – Client/Server, Peer to peer, MDBS."
      },
      {
        "id": "csit-2079-csc480-u2",
        "courseId": "csit-2079-csc480",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Distributed Database Design and Access Control",
        "lectureHours": 4.0,
        "topics": [
          "Top-Down Design Process, Distribution Design Issues, Fragmentation, Allocation, Data Directory, View Management, Data Security, Semantic Integrity Control."
        ],
        "topicsRaw": "Top-Down Design Process, Distribution Design Issues, Fragmentation, Allocation, Data Directory, View Management, Data Security, Semantic Integrity Control."
      },
      {
        "id": "csit-2079-csc480-u3",
        "courseId": "csit-2079-csc480",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Query Processing, Decomposition, and Localization",
        "lectureHours": 6.0,
        "topics": [
          "Query Processing Problem, Objectives of Query processing, Complexity of RA Operations, Characterization of Query Processors, Layers of Query Processing, Query Decomposition, Localization of Distributed Data."
        ],
        "topicsRaw": "Query Processing Problem, Objectives of Query processing, Complexity of RA Operations, Characterization of Query Processors, Layers of Query Processing, Query Decomposition, Localization of Distributed Data."
      },
      {
        "id": "csit-2079-csc480-u4",
        "courseId": "csit-2079-csc480",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Distributed Concurrency Control",
        "lectureHours": 8.0,
        "topics": [
          "Serializability Theory, Taxonomy of Concurrency Control Mechanisms, Lock Based Concurrency Control Algorithms, Time-Stamp Based Concurrency Control Algorithms, Optimistic Concurrency Control Algorithms, Deadlock management."
        ],
        "topicsRaw": "Serializability Theory, Taxonomy of Concurrency Control Mechanisms, Lock Based Concurrency Control Algorithms, Time-Stamp Based Concurrency Control Algorithms, Optimistic Concurrency Control Algorithms, Deadlock management."
      },
      {
        "id": "csit-2079-csc480-u5",
        "courseId": "csit-2079-csc480",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Object Oriented Database Concepts",
        "lectureHours": 6.0,
        "topics": [
          "Overview of Object -Oriented Concepts, Object Identity, Object Structure, and Type Constructors, Encapsulation of Operations, Methods, and Persistence, Type Hierarchies and Inheritance, Complex Objects, Other Objected-Oriented Concepts"
        ],
        "topicsRaw": "Overview of Object -Oriented Concepts, Object Identity, Object Structure, and Type Constructors, Encapsulation of Operations, Methods, and Persistence, Type Hierarchies and Inheritance, Complex Objects, Other Objected-Oriented Concepts"
      },
      {
        "id": "csit-2079-csc480-u6",
        "courseId": "csit-2079-csc480",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "OODBMS Languages and Design",
        "lectureHours": 6.0,
        "topics": [
          "Object Model, Object Definition Language, Object Query Language, Object Database Conceptual Design, Examples of ODBMSs."
        ],
        "topicsRaw": "Object Model, Object Definition Language, Object Query Language, Object Database Conceptual Design, Examples of ODBMSs."
      }
    ],
    "textBooks": [
      "M. Tamer Özsu and Patrick Valduriez, Principles of Distributed Database Systems, Fourth Edition, Springer,",
      "2. Elmasri Ramez and Navathe Shamkant, Fundamentals of Database System, Seventh Edition, Pearson Education, 2017."
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 142-143",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Students should implement all the concepts of object oriented and distributed databases mentioned in the course."
  },
  {
    "id": "csit-2079-csc481",
    "slug": "csc481-introduction-to-cloud-computing",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC481",
    "title": "Introduction to Cloud Computing",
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
    "description": "This course covers differen t concepts of cloud computing including introduction, architectures, cloud virtualization, programming models, security, and platforms and applications of cloud computing.",
    "objectives": [
      "The main objective of this course is to provide theoretical as well as practical knowledge of cloud computing including designing, implementing and managing the cloud computing."
    ],
    "units": [
      {
        "id": "csit-2079-csc481-u1",
        "courseId": "csit-2079-csc481",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Cloud Computing",
        "lectureHours": 6.0,
        "topics": [
          "Evolution of Cloud Computing, Characteristics of Cloud Computing, Types of cloud and its Cloud services, Benefits and challenges of cloud computing, Applications cloud computing, Cloud Storage, Cloud services requirements, cloud and dynamic infrastructure, Cloud adoption"
        ],
        "topicsRaw": "Evolution of Cloud Computing, Characteristics of Cloud Computing, Types of cloud and its Cloud services, Benefits and challenges of cloud computing, Applications cloud computing, Cloud Storage, Cloud services requirements, cloud and dynamic infrastructure, Cloud adoption"
      },
      {
        "id": "csit-2079-csc481-u2",
        "courseId": "csit-2079-csc481",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Cloud Computing Architecture",
        "lectureHours": 6.0,
        "topics": [
          "Platform as service, Software as a service, Infrastructure as service, Public clouds, Private clouds, Community cloud, Hybrid clouds, Cloud design and implementation using SOA, security, trust and privacy"
        ],
        "topicsRaw": "Platform as service, Software as a service, Infrastructure as service, Public clouds, Private clouds, Community cloud, Hybrid clouds, Cloud design and implementation using SOA, security, trust and privacy"
      },
      {
        "id": "csit-2079-csc481-u3",
        "courseId": "csit-2079-csc481",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Cloud Virtualization technology",
        "lectureHours": 10.0,
        "topics": [
          "Introduction to Virtualization, different types of Virtualization, Implementation Levels of Virtualization Structures, Benefits of virtualization, server virtualization, virtualization software, Types of Hypervisor, and Load balancing, Infrastructure requirement for virtualization"
        ],
        "topicsRaw": "Introduction to Virtualization, different types of Virtualization, Implementation Levels of Virtualization Structures, Benefits of virtualization, server virtualization, virtualization software, Types of Hypervisor, and Load balancing, Infrastructure requirement for virtualization"
      },
      {
        "id": "csit-2079-csc481-u4",
        "courseId": "csit-2079-csc481",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Cloud Programming Models",
        "lectureHours": 12.0,
        "topics": [
          "Thread programming, Task programming, Map -reduce programming, Parallel efficiency of Map-Reduce, Enterprise batch processin g using Map -Reduce, Comparisons between Thread, Task and Map reduce"
        ],
        "topicsRaw": "Thread programming, Task programming, Map -reduce programming, Parallel efficiency of Map-Reduce, Enterprise batch processin g using Map -Reduce, Comparisons between Thread, Task and Map reduce"
      },
      {
        "id": "csit-2079-csc481-u5",
        "courseId": "csit-2079-csc481",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Cloud security",
        "lectureHours": 6.0,
        "topics": [
          "Cloud Security issues, challenges and Risks, Software -as-a-Service Security, Security Monitoring, Security Architecture Design, Data and application Security, Virtual Machine Security, Legal issues and Aspects, Multi-tenancy issues"
        ],
        "topicsRaw": "Cloud Security issues, challenges and Risks, Software -as-a-Service Security, Security Monitoring, Security Architecture Design, Data and application Security, Virtual Machine Security, Legal issues and Aspects, Multi-tenancy issues"
      },
      {
        "id": "csit-2079-csc481-u6",
        "courseId": "csit-2079-csc481",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Cloud Platforms and Applications",
        "lectureHours": 12.0,
        "topics": [
          "Web services, AppEngine, Azures Platform, Aneka, Open challenges, Scientific applications,Business and Consumer applications"
        ],
        "topicsRaw": "Web services, AppEngine, Azures Platform, Aneka, Open challenges, Scientific applications,Business and Consumer applications"
      }
    ],
    "textBooks": [
      "Dr. Kumar Saurabh, Cloud Computing",
      "Raj Kumar Buyya, Christian Vecchiola, S. ThamaraiSelvi, Mastering Cloud Computing"
    ],
    "referenceBooks": [
      "David S. Linthicum, Cloud Computing and SOA Convergence in your enterprise",
      "Barrie Sosinsky, Cloud Computing Bible",
      "Saurabh, K. (2011). Cloud Computing – Insights into New -Era Infrastructure, Wiley India."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 144-145",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The practical work consists of all features of cloud computing."
  },
  {
    "id": "csit-2079-csc482",
    "slug": "csc482-geographical-information-system",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC482",
    "title": "Geographical Information System",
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
    "description": "The course covers about spatial data structure, modeling and database design, different techniques for capturing the real world, spatial data manipulation, analysis and visualization, spatial data infrastructure and data standardization, overview of open GIS and open source GIS data.",
    "objectives": [
      "The main obj ective of this course is to provide both theoretical and practical knowledge of Geographical Information System."
    ],
    "units": [
      {
        "id": "csit-2079-csc482-u1",
        "courseId": "csit-2079-csc482",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Geographic Information System (GIS)",
        "lectureHours": 5.0,
        "topics": [
          "1.1 Overview, concepts of GIS, components of GIS",
          "1.2 Origin of GIS, History of GIS and geospatial technology",
          "1.3 Functions and benefits of GIS",
          "1.4 Scope and application areas of GIS",
          "1.5 Data base management system (DBMS) and concept of spatial and attribute data"
        ],
        "topicsRaw": "1.1 Overview, concepts of GIS, components of GIS 1.2 Origin of GIS, History of GIS and geospatial technology 1.3 Functions and benefits of GIS 1.4 Scope and application areas of GIS 1.5 Data base management system (DBMS) and concept of spatial and attribute data"
      },
      {
        "id": "csit-2079-csc482-u2",
        "courseId": "csit-2079-csc482",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Digital Mapping Concepts and Visualization",
        "lectureHours": 5.0,
        "topics": [
          "2.1 Database and mapping concept: geographic features and attributes, thematic maps, map layers, map scales, resolution and representation",
          "2.2 Map outputs and elements, map design and layout",
          "2.3 Map projection: coordinate systems, projection systems, common map projections in GIS, conversion among coordinate systems"
        ],
        "topicsRaw": "2.1 Database and mapping concept: geographic features and attributes, thematic maps, map layers, map scales, resolution and representation 2.2 Map outputs and elements, map design and layout 2.3 Map projection: coordinate systems, projection systems, common map projections in GIS, conversion among coordinate systems"
      },
      {
        "id": "csit-2079-csc482-u3",
        "courseId": "csit-2079-csc482",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Spatial Data Structure and Database Design",
        "lectureHours": 6.0,
        "topics": [
          "3.1 concepts of geographic phenomena and data modeling, geographic objects and fields",
          "3.2 vector data and raster data model",
          "3.3 spatial relationships and topology",
          "3.4 GIS data formats and data conversion",
          "3.5 Spatial database design with the concepts of geo-database"
        ],
        "topicsRaw": "3.1 concepts of geographic phenomena and data modeling, geographic objects and fields 3.2 vector data and raster data model 3.3 spatial relationships and topology 3.4 GIS data formats and data conversion 3.5 Spatial database design with the concepts of geo-database"
      },
      {
        "id": "csit-2079-csc482-u4",
        "courseId": "csit-2079-csc482",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Data Acquisition, Data Quality and Management",
        "lectureHours": 9.0,
        "topics": [
          "4.1 different methods of data capture",
          "4.2 geo-referencing and digitization",
          "4.3 data preparation, conversion and integration",
          "4.4 spatial data quality and accuracy",
          "4.5 introduction to global navigation and satellite systems (GNSS)",
          "4.6 Basics of remote sensing (RS) technology",
          "4.7 integration of RS and GNSS data into GIS"
        ],
        "topicsRaw": "4.1 different methods of data capture 4.2 geo-referencing and digitization 4.3 data preparation, conversion and integration 4.4 spatial data quality and accuracy 4.5 introduction to global navigation and satellite systems (GNSS) 4.6 Basics of remote sensing (RS) technology 4.7 integration of RS and GNSS data into GIS"
      },
      {
        "id": "csit-2079-csc482-u5",
        "courseId": "csit-2079-csc482",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Spatial Analysis",
        "lectureHours": 10.0,
        "topics": [
          "5.1 vector data analysis: geo-processing, overlay analysis, buffering, network analysis",
          "5.2 raster analysis: local operations, focal operations, zonal operations, re-sampling, mosaic and clip, distance measurement",
          "5.2 spatial interpolation techniques, geo-statistics, GIS modeling",
          "5.3 GIS programming and customization: Opening and exploring Model Builder, Python script tools, Customizing QGIS with Python"
        ],
        "topicsRaw": "5.1 vector data analysis: geo-processing, overlay analysis, buffering, network analysis 5.2 raster analysis: local operations, focal operations, zonal operations, re-sampling, mosaic and clip, distance measurement 5.2 spatial interpolation techniques, geo-statistics, GIS modeling 5.3 GIS programming and customization: Opening and exploring Model Builder, Python script tools, Customizing QGIS with Python"
      },
      {
        "id": "csit-2079-csc482-u6",
        "courseId": "csit-2079-csc482",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Introduction to Spatial Data Infrastructure",
        "lectureHours": 3.0,
        "topics": [
          "6.1 SDI concepts, components of SDI and trends",
          "6.2 The concept of metadata and clearing house",
          "6.3 System Architecture for SDI Interoperability, Client Server Architecture, SDI technologies",
          "6.4 legal aspects of SDI"
        ],
        "topicsRaw": "6.1 SDI concepts, components of SDI and trends 6.2 The concept of metadata and clearing house 6.3 System Architecture for SDI Interoperability, Client Server Architecture, SDI technologies 6.4 legal aspects of SDI"
      },
      {
        "id": "csit-2079-csc482-u7",
        "courseId": "csit-2079-csc482",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Open GIS",
        "lectureHours": 7.0,
        "topics": [
          "7.1 Introduction of open concept in GIS",
          "7.2 Open source software for spatial data analysis",
          "7.3 Web Based GIS system",
          "7.4 Open source GIS data",
          "7.5 GIS application case studies"
        ],
        "topicsRaw": "7.1 Introduction of open concept in GIS 7.2 Open source software for spatial data analysis 7.3 Web Based GIS system 7.4 Open source GIS data 7.5 GIS application case studies"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Chang, K. T. Introduction to geographic information systems. Ninthedition, Boston: McGraw-Hill.",
      "Principles of geographic information systems: An introductory textbook, international institute for Geo-information science and Earth observation, the Netherlands- By rolf De By, Richard A. knippers, yuxian sun",
      "ESRI guide to GIS analysis Andy Mitchell, ESRI press, Red lands",
      "GIS Cook BOOK"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 146-147",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The lab should cover at least the concepts given in each chapter."
  },
  {
    "id": "csit-2079-csc483",
    "slug": "csc483-decision-support-system-and-expert-system",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC483",
    "title": "Decision Support System and Expert System",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60+ 20+20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24+8+8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course is a study uses of artificial intelligence in business decision making. Emphasis will be given in business decision making process, design and development of decision support systems and expert systems.",
    "objectives": [
      "Introduce intelligent business decision making",
      "Discuss design, development and evaluation of DSS Systems",
      "Discuss various models of building DSS systems",
      "Explain Concept behind expert systems"
    ],
    "units": [
      {
        "id": "csit-2079-csc483-u1",
        "courseId": "csit-2079-csc483",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Business Decision Making",
        "lectureHours": 10.0,
        "topics": [
          "1.1. Supporting Business Decision Making: Introduction, History, Conceptual Perspective, Decision Support vs. Transaction Processing System, Categories of DSS Applications and Products, DSS Framework, Building Decision Support Systems",
          "1.2. Gaining Competitive Advantage with Decision Support Systems: In troduction, Technology Trends, Gaining Competitive Advantage, Examples of Strategic DSS, Opportunities and IS Planning, DSS Benefits, Limitations, and Risks, Resistances to Using DSS",
          "1.3. Business Decision Making Process: Introduction, Managerial Decisions, Dec ision Making Context, Decision Making Process, Good Decision Making, Redesigning Decision Making Process"
        ],
        "topicsRaw": "1.1. Supporting Business Decision Making: Introduction, History, Conceptual Perspective, Decision Support vs. Transaction Processing System, Categories of DSS Applications and Products, DSS Framework, Building Decision Support Systems 1.2. Gaining Competitive Advantage with Decision Support Systems: In troduction, Technology Trends, Gaining Competitive Advantage, Examples of Strategic DSS, Opportunities and IS Planning, DSS Benefits, Limitations, and Risks, Resistances to Using DSS 1.3. Business Decision Making Process: Introduction, Managerial Decisions, Dec ision Making Context, Decision Making Process, Good Decision Making, Redesigning Decision Making Process"
      },
      {
        "id": "csit-2079-csc483-u2",
        "courseId": "csit-2079-csc483",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Designing, Developing, and Evaluating DSS Systems",
        "lectureHours": 10.0,
        "topics": [
          "2.1. Designing and Evaluating DSS Systems: Introduction, Design and Development Issues, Decision Oriented Diagnosis, Prepare a Feasibility Study, Choose a Development Approach, DSS Project Management and Participants.",
          "2.2. Designing and Evaluating DSS User Interfaces:Introduction, Overview of User Interface, User Interface Styles, ROMC Design Approach, Building DSS User Interface, Comments on Design Elements, Guidelines of Dialog and UI Design, Factors of UI Design Success.",
          "2.3. DSS Architecture, Networking, and Security Issues:Introduction, DSS Architecture and IT Infrastructure, Networking Issues, Improving Security for Decision Support Systems."
        ],
        "topicsRaw": "2.1. Designing and Evaluating DSS Systems: Introduction, Design and Development Issues, Decision Oriented Diagnosis, Prepare a Feasibility Study, Choose a Development Approach, DSS Project Management and Participants. 2.2. Designing and Evaluating DSS User Interfaces:Introduction, Overview of User Interface, User Interface Styles, ROMC Design Approach, Building DSS User Interface, Comments on Design Elements, Guidelines of Dialog and UI Design, Factors of UI Design Success. 2.3. DSS Architecture, Networking, and Security Issues:Introduction, DSS Architecture and IT Infrastructure, Networking Issues, Improving Security for Decision Support Systems."
      },
      {
        "id": "csit-2079-csc483-u3",
        "courseId": "csit-2079-csc483",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Building DSS Systems",
        "lectureHours": 10.0,
        "topics": [
          "3.1. Implementing Communication-Driven and Group Decision Support Systems, Building Data and Document Driven Decision Support Systems, Building Knowledge Driven Decision Support Systems, Building Model Driven Decision Support Systems, Building Web Based and Interorganizational Decision Support Systems, Evaluating DSS Projects"
        ],
        "topicsRaw": "3.1. Implementing Communication-Driven and Group Decision Support Systems, Building Data and Document Driven Decision Support Systems, Building Knowledge Driven Decision Support Systems, Building Model Driven Decision Support Systems, Building Web Based and Interorganizational Decision Support Systems, Evaluating DSS Projects"
      },
      {
        "id": "csit-2079-csc483-u4",
        "courseId": "csit-2079-csc483",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Expert Systems",
        "lectureHours": 8.0,
        "topics": [
          "4.1. Definition and Features of Expert Systems, Architecture and Compo nents of Expert Systems, Persons Who Interact with Expert Systems, Advantages and Disadvantages of Expert Systems, Expert Systems Development Life Cycle, Error Sources on Expert System Development"
        ],
        "topicsRaw": "4.1. Definition and Features of Expert Systems, Architecture and Compo nents of Expert Systems, Persons Who Interact with Expert Systems, Advantages and Disadvantages of Expert Systems, Expert Systems Development Life Cycle, Error Sources on Expert System Development"
      },
      {
        "id": "csit-2079-csc483-u5",
        "courseId": "csit-2079-csc483",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Fuzzy Expert Systems",
        "lectureHours": 7.0,
        "topics": [
          "5.1. Fuzzy Rule, Fuzzy Reasoning, Need of Fuzzy Expert Systems, Operations on Fuzzy Expert Systems, Fuzzy Inference Systems, Fuzzy Inference Process, Types of Fuzzy Expert Systems, Fuzzy Controller."
        ],
        "topicsRaw": "5.1. Fuzzy Rule, Fuzzy Reasoning, Need of Fuzzy Expert Systems, Operations on Fuzzy Expert Systems, Fuzzy Inference Systems, Fuzzy Inference Process, Types of Fuzzy Expert Systems, Fuzzy Controller."
      }
    ],
    "textBooks": [
      "Daniel J. Power, Decision Support Systems: Concepts and Resources for Managers, Illustrated Edition,Praeger.",
      "I. Gupta and G. Nag pal, Artificial Intelligence and Expert Systems,Mercury Learning & Information, 2020"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 148-149",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Student should study some widely used decision support systems and expert systems. Besides, student need to develop decision support systems or expert systems as a mini- project."
  },
  {
    "id": "csit-2079-csc484",
    "slug": "csc484-mobile-application-development",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC484",
    "title": "Mobile Application Development",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60+20+20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course introduces mobile application development frameworks, architectures, design and engineering issues, techniques, methodologies for mobile application development.",
    "objectives": [
      "The main objective of this co urse is to provide knowledge of understanding characterization and architecture with designing and developing of mobile applications."
    ],
    "units": [
      {
        "id": "csit-2079-csc484-u1",
        "courseId": "csit-2079-csc484",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction to Mobile Computing",
        "lectureHours": 5.0,
        "topics": [
          "Introduction to Mobile Computing, 3 -tier architecture of mobile computing, History of mobile, the evolution of devices (Brick era, Candy bar era, Feature phone era, Smartphone era, Touch era), Introduction to mobile application development frameworks (Swif tic, React Native, Xamarin, Ionic, Sencha, Adobe PhoneGap), Mobile ecosystem, Mobile application development environments, Factors in Developing Mobile Applications (Mobile Software Engineering, Framework and tools, User interface), Adding dimensions of mobile computing"
        ],
        "topicsRaw": "Introduction to Mobile Computing, 3 -tier architecture of mobile computing, History of mobile, the evolution of devices (Brick era, Candy bar era, Feature phone era, Smartphone era, Touch era), Introduction to mobile application development frameworks (Swif tic, React Native, Xamarin, Ionic, Sencha, Adobe PhoneGap), Mobile ecosystem, Mobile application development environments, Factors in Developing Mobile Applications (Mobile Software Engineering, Framework and tools, User interface), Adding dimensions of mobile computing"
      },
      {
        "id": "csit-2079-csc484-u2",
        "courseId": "csit-2079-csc484",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Architecture, Design and Mobile Development Frameworks",
        "lectureHours": 10.0,
        "topics": [
          "Mobile computing architectures, Fully centralized and client server architectures, N -tier architecture, Mobile information architecture, Mobile design, The mobile desi gn tent -pole, Elements of mobile design, Designing for right device and different size screen, Fully centralized framework, N -tier client server framework, Mobile operating system and Virtual machine, Hardware specific tools and frameworks, BREW (Binary Ru ntime Environment for Wireless), BREW SDK, Building and deploying BREW application, WAP Architecture, WAP UI, WAP proxies and gateways, Multimedia messaging services, WAP push, security, Publishing frameworks (cocoon architecture)"
        ],
        "topicsRaw": "Mobile computing architectures, Fully centralized and client server architectures, N -tier architecture, Mobile information architecture, Mobile design, The mobile desi gn tent -pole, Elements of mobile design, Designing for right device and different size screen, Fully centralized framework, N -tier client server framework, Mobile operating system and Virtual machine, Hardware specific tools and frameworks, BREW (Binary Ru ntime Environment for Wireless), BREW SDK, Building and deploying BREW application, WAP Architecture, WAP UI, WAP proxies and gateways, Multimedia messaging services, WAP push, security, Publishing frameworks (cocoon architecture)"
      },
      {
        "id": "csit-2079-csc484-u3",
        "courseId": "csit-2079-csc484",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "User Interfaces",
        "lectureHours": 10.0,
        "topics": [
          "Generic UI development, Human factors, Elements of the user interfaces (channels, interaction, prompts, response, commands, menus, forms, natural language), Resource files, Using UI widgets, Event driven programming, Context, (Taxonomy of context by domain, Extrinsic and Intrinsic context), User interface components, XForms, Developing mobile GUI, MVC, PAC, VUIs and mobile apps, Qualities of speech, Voice transcription, Voice recognition (Speech Grammar), Text to speech technologies, Speech synthesis, Multichannel and Multimodal UIs"
        ],
        "topicsRaw": "Generic UI development, Human factors, Elements of the user interfaces (channels, interaction, prompts, response, commands, menus, forms, natural language), Resource files, Using UI widgets, Event driven programming, Context, (Taxonomy of context by domain, Extrinsic and Intrinsic context), User interface components, XForms, Developing mobile GUI, MVC, PAC, VUIs and mobile apps, Qualities of speech, Voice transcription, Voice recognition (Speech Grammar), Text to speech technologies, Speech synthesis, Multichannel and Multimodal UIs"
      },
      {
        "id": "csit-2079-csc484-u4",
        "courseId": "csit-2079-csc484",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Testing and Publishing Apps",
        "lectureHours": 5.0,
        "topics": [
          "Mobile application build and delivery, Testing mobile applications, Automated versus Manual testing, Testing the mobile infrastructure, Coding standards, Unit testing, Black box testing, White box testing, Regression testing, App distribution through App stores, Monetizing Apps"
        ],
        "topicsRaw": "Mobile application build and delivery, Testing mobile applications, Automated versus Manual testing, Testing the mobile infrastructure, Coding standards, Unit testing, Black box testing, White box testing, Regression testing, App distribution through App stores, Monetizing Apps"
      },
      {
        "id": "csit-2079-csc484-u5",
        "courseId": "csit-2079-csc484",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Mobile Agent and Peer-to-Peer Architectures for Mobile Applications",
        "lectureHours": 3.0,
        "topics": [
          "Basics of Agent technologies, Mobile agents for mobile computing, Peer to peer applications for mobile computing, JXTA"
        ],
        "topicsRaw": "Basics of Agent technologies, Mobile agents for mobile computing, Peer to peer applications for mobile computing, JXTA"
      },
      {
        "id": "csit-2079-csc484-u6",
        "courseId": "csit-2079-csc484",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Wireless Connectivity and Mobile Applications",
        "lectureHours": 3.0,
        "topics": [
          "Modulation and Transmission techniques, Short range and long range wirele ss communication, Security in wireless network, Bluetooth security, Security in long range wireless networking technologies, Mobile IP, SMS"
        ],
        "topicsRaw": "Modulation and Transmission techniques, Short range and long range wirele ss communication, Security in wireless network, Bluetooth security, Security in long range wireless networking technologies, Mobile IP, SMS"
      },
      {
        "id": "csit-2079-csc484-u7",
        "courseId": "csit-2079-csc484",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Synchronization and Replication of Mobile Data",
        "lectureHours": 3.0,
        "topics": [
          "Taxonomy of synchronization and replication, Scalabi lity issues, Solving the mobile synchronization, Bluetooth synchronization, Working with the content provider"
        ],
        "topicsRaw": "Taxonomy of synchronization and replication, Scalabi lity issues, Solving the mobile synchronization, Bluetooth synchronization, Working with the content provider"
      },
      {
        "id": "csit-2079-csc484-u8",
        "courseId": "csit-2079-csc484",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Location and Sensing",
        "lectureHours": 4.0,
        "topics": [
          "Mobility and location based service, Data acquisition of location information, GPS based solution, Non GPS solution, Using GIS for mobile applications, Location information modeling, Location based service, Architecture for offering location services, Security and privacy of location information"
        ],
        "topicsRaw": "Mobility and location based service, Data acquisition of location information, GPS based solution, Non GPS solution, Using GIS for mobile applications, Location information modeling, Location based service, Architecture for offering location services, Security and privacy of location information"
      },
      {
        "id": "csit-2079-csc484-u9",
        "courseId": "csit-2079-csc484",
        "unitNumber": 9,
        "slug": "unit-9",
        "title": "Active Transactions",
        "lectureHours": 2.0,
        "topics": [
          "Active computing and wireless infrastructure, WAP Push, Mobile IP and Push, Session initiation protocol"
        ],
        "topicsRaw": "Active computing and wireless infrastructure, WAP Push, Mobile IP and Push, Session initiation protocol"
      }
    ],
    "textBooks": [
      "Mobile Computing Principles: Designing and Developing Mobile Applications with UML and XML, Reza B’Far, Cambridge University Press, 2005",
      "Mobile Design and Development, Brian Fling, O’Reilly, 2009"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 150-152",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "The laboratory should contain all the features mentioned in a course , which should include • Language overview (Java, Object oriented concept) • Basic Concept of Android application architecture o source, resource folder concept o Terminology for android • Concept of android Layouts o Concept of Linear layout, Relative layout, toolbar o Concepts of list view, recycler view, grid view, scroll view, view pag er, tab Layout o Create form and form validation o Alert Dialogs, Toast o Popup • Shared Preference • Menu o Option menu, context menu • Introduction to Activity, Fragment o Simple activity information o Working with intents • Theme and Style • Database o Simple overview to database (simple query) o SQLite overview • API Implementation o Working with volley o Working with Retrofit • Advanced o Thread o JSON Parsing o Google Play Service (Maps, GPS) o FCM (Firebase Cloud Messaging)"
  },
  {
    "id": "csit-2079-csc485",
    "slug": "csc485-real-time-systems",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC485",
    "title": "Real Time Systems",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60+20+20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24+8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "This course familiarizes students with different concepts of real time systems mainly focusing on scheduling, access control, memory management, optimization, and real time communications.",
    "objectives": [
      "The main objective of this course is to provide core knowledge of different concepts of real time system which will enhance the student capacity in building real time systems."
    ],
    "units": [
      {
        "id": "csit-2079-csc485-u1",
        "courseId": "csit-2079-csc485",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Introduction",
        "lectureHours": 4.0,
        "topics": [
          "Definition, Hard, Soft and Firm Real Time System, Real Time Vs. Embedded System, Timing Constraints, Application of Real Time System, Brief Survey of Real Time Programming: Ada 95, C, C++, C#, Fortran, Java, Occam 2, Special Real-Time Languages"
        ],
        "topicsRaw": "Definition, Hard, Soft and Firm Real Time System, Real Time Vs. Embedded System, Timing Constraints, Application of Real Time System, Brief Survey of Real Time Programming: Ada 95, C, C++, C#, Fortran, Java, Occam 2, Special Real-Time Languages"
      },
      {
        "id": "csit-2079-csc485-u2",
        "courseId": "csit-2079-csc485",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Reference Model of Real Time System",
        "lectureHours": 4.0,
        "topics": [
          "Processor and Resources, Temporal Parameters of Real -Time Workload, Periodic and Aperiodic Task Model, Precedence Constraints and Data Dependency, Other Dependencies, Functional Parameters, Resource Parameters of Jobs and Parameters of Resources"
        ],
        "topicsRaw": "Processor and Resources, Temporal Parameters of Real -Time Workload, Periodic and Aperiodic Task Model, Precedence Constraints and Data Dependency, Other Dependencies, Functional Parameters, Resource Parameters of Jobs and Parameters of Resources"
      },
      {
        "id": "csit-2079-csc485-u3",
        "courseId": "csit-2079-csc485",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Periodic Task Scheduling",
        "lectureHours": 7.0,
        "topics": [
          "Clock Driven Scheduling – Definition, Notations and Assumption, Scheduler Concepts, General Scheduling Structure, Cyclic Executives. Priority Driven Scheduling - Notations and Assumption, Fixed Priority Verses Dynamic Priority, Fixed Priority Scheduling Algorithms (RM and DM) and their Schedulability Analysis, Concept of Schedulability Tests – Inexact and Exact Schedulability Tests for RM and DM, Optimality of the RM and DM Algorithms, Practical Factors."
        ],
        "topicsRaw": "Clock Driven Scheduling – Definition, Notations and Assumption, Scheduler Concepts, General Scheduling Structure, Cyclic Executives. Priority Driven Scheduling - Notations and Assumption, Fixed Priority Verses Dynamic Priority, Fixed Priority Scheduling Algorithms (RM and DM) and their Schedulability Analysis, Concept of Schedulability Tests – Inexact and Exact Schedulability Tests for RM and DM, Optimality of the RM and DM Algorithms, Practical Factors."
      },
      {
        "id": "csit-2079-csc485-u4",
        "courseId": "csit-2079-csc485",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Aperiodic Task Scheduling",
        "lectureHours": 7.0,
        "topics": [
          "Aperiodic Task Scheduling: Assumption and Approaches, Server Based and Non -Server Based Fixed Priority Scheduling Algorithms: Polling Server, Deferrable Server, Simple Sporadic Server, Priority Exchange, Extended Priority Exchange, Slack Stealing. Introduction to Scheduling of Flexible Computations: Flexible Applications, Imprecise Computation Model and Firm Deadline Model. Introduction to Scheduling of Flexible Computations –Flexible Applications, Imprecise Computation Model and Firm Deadline Model."
        ],
        "topicsRaw": "Aperiodic Task Scheduling: Assumption and Approaches, Server Based and Non -Server Based Fixed Priority Scheduling Algorithms: Polling Server, Deferrable Server, Simple Sporadic Server, Priority Exchange, Extended Priority Exchange, Slack Stealing. Introduction to Scheduling of Flexible Computations: Flexible Applications, Imprecise Computation Model and Firm Deadline Model. Introduction to Scheduling of Flexible Computations –Flexible Applications, Imprecise Computation Model and Firm Deadline Model."
      },
      {
        "id": "csit-2079-csc485-u5",
        "courseId": "csit-2079-csc485",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Real-Time Memory Management",
        "lectureHours": 5.0,
        "topics": [
          "Process Stack Management, Multiple-Stack Arrangements, Memory Management in the Task- Control-Block Model, Swapping, Overlays, Block or Page Management, Memory Locking, Working Sets, Real-Time Garbage Collection, Contiguous File Systems"
        ],
        "topicsRaw": "Process Stack Management, Multiple-Stack Arrangements, Memory Management in the Task- Control-Block Model, Swapping, Overlays, Block or Page Management, Memory Locking, Working Sets, Real-Time Garbage Collection, Contiguous File Systems"
      },
      {
        "id": "csit-2079-csc485-u6",
        "courseId": "csit-2079-csc485",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Resources and Resource Access Control",
        "lectureHours": 5.0,
        "topics": [
          "Assumptions on Resources and their Usage, Effects of Resources Contention and Resource Access Control, Non Preemptive Critical Sections, Basic Priority-Inheritance Protocol, Basic Priority- Ceiling Protocol, Stack-Based, Priority-Ceiling (Ceiling-Priority) Protocol, Use of Priority-Ceiling Protocol In Dynamic-Priority System, Preemption-Ceiling Protocol, Controlling Accesses to Multiple-Unit Resources, Controlling Concurrent Accesses to Data Objects"
        ],
        "topicsRaw": "Assumptions on Resources and their Usage, Effects of Resources Contention and Resource Access Control, Non Preemptive Critical Sections, Basic Priority-Inheritance Protocol, Basic Priority- Ceiling Protocol, Stack-Based, Priority-Ceiling (Ceiling-Priority) Protocol, Use of Priority-Ceiling Protocol In Dynamic-Priority System, Preemption-Ceiling Protocol, Controlling Accesses to Multiple-Unit Resources, Controlling Concurrent Accesses to Data Objects"
      },
      {
        "id": "csit-2079-csc485-u7",
        "courseId": "csit-2079-csc485",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Performance Analysis and Optimization of Real-Time Systems",
        "lectureHours": 6.0,
        "topics": [
          "Challenges in Analyzing Real-Time Systems, Performance Analysis: Analysis of Round-Robin Systems, Response-Time Analysis for Fixed-Period Systems, Response-Time Analysis: RMA Example, Analysis of Sporadic and Aperiodic Interrupt Systems, Performance Optimization: Compute at Slowest Cycle, Scaled Numbers, Binary Angular Measure, Optimizing Memory Usage",
          "Analysis of Memory Requirements",
          "Reducing Memory Utilization: Variable Selection, Memory Fragmentation"
        ],
        "topicsRaw": "Challenges in Analyzing Real-Time Systems, Performance Analysis: Analysis of Round-Robin Systems, Response-Time Analysis for Fixed-Period Systems, Response-Time Analysis: RMA Example, Analysis of Sporadic and Aperiodic Interrupt Systems, Performance Optimization: Compute at Slowest Cycle, Scaled Numbers, Binary Angular Measure, Optimizing Memory Usage; Analysis of Memory Requirements; Reducing Memory Utilization: Variable Selection, Memory Fragmentation"
      },
      {
        "id": "csit-2079-csc485-u8",
        "courseId": "csit-2079-csc485",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Real Time Communication",
        "lectureHours": 7.0,
        "topics": [
          "Introduction, Model of Real -Time Communication, Real Time Traffic Model, Real Time Connections and Service Disciplines, Priority – Based Service Disciplines for Switched Network, Weighted Round -Robin Service Disciplines, Me dium Access -Control Protocols of Broadcast Networks, Internet and Resource Reservation Protocols, Real-Time Protocol Laboratory Work / Case Study: The laboratory work should focus on implementation of concepts related to scheduling, memory management, synchronization and optimization using suitable simulators and programming languages. There should also be a case study in group with at most 4 students focusing on any real time system implemented system."
        ],
        "topicsRaw": "Introduction, Model of Real -Time Communication, Real Time Traffic Model, Real Time Connections and Service Disciplines, Priority – Based Service Disciplines for Switched Network, Weighted Round -Robin Service Disciplines, Me dium Access -Control Protocols of Broadcast Networks, Internet and Resource Reservation Protocols, Real-Time Protocol Laboratory Work / Case Study: The laboratory work should focus on implementation of concepts related to scheduling, memory management, synchronization and optimization using suitable simulators and programming languages. There should also be a case study in group with at most 4 students focusing on any real time system implemented system."
      }
    ],
    "textBooks": [
      "Real-Time Systems, Jane W. S. Liu, Pearson Education Asia, Latest Edition",
      "Real-Time Systems, Design Principles for Distributed Embedded Applications Kopetz, Hermann, Springer Latest Edition"
    ],
    "referenceBooks": [],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 153-154",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3
  },
  {
    "id": "csit-2079-csc486",
    "slug": "csc486-network-and-system-administration",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC486",
    "title": "Network and System Administration",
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
    "description": "The course covers different concepts of network and system administration including subjects ranging from initial installation of OS to day -to-day administrative tasks such as Network and Server Configurations, management of user accounts and disk space, and even imparting the trouble-shooting skills future system administrators will need to cope with unexpected behavior.",
    "objectives": [
      "The main objective of this course is to provide knowledge of different concepts of network and system administration, configuration, and management."
    ],
    "units": [
      {
        "id": "csit-2079-csc486-u1",
        "courseId": "csit-2079-csc486",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Networking Overview",
        "lectureHours": 4.0,
        "topics": [
          "1.1 Overview of Reference Model (OSI, TCP/IP)",
          "1.2 Overview of IPv4 and IPv6 addressing",
          "1.3 Windows and Linux Networking Basics",
          "1.4 Switching and Routing basics",
          "1.5 Overview of SDN and OpenFlow"
        ],
        "topicsRaw": "1.1 Overview of Reference Model (OSI, TCP/IP) 1.2 Overview of IPv4 and IPv6 addressing 1.3 Windows and Linux Networking Basics 1.4 Switching and Routing basics 1.5 Overview of SDN and OpenFlow"
      },
      {
        "id": "csit-2079-csc486-u2",
        "courseId": "csit-2079-csc486",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Server Administration Basics",
        "lectureHours": 8.0,
        "topics": [
          "2.1 Open Source Server and Client Installation",
          "2.2 Linux installation, disk partitioning, logical volume manager",
          "2.3 Boot Process and Startup Services: Xinetd/Inetd",
          "2.4 Managing accounts: users, groups and other privileges",
          "2.5 File Systems and Quota Management",
          "2.6 Job Scheduling with cron, crontab, anacron and system log analysis",
          "2.7 Process controlling and management",
          "2.8 Online Server upgrade/update process",
          "2.9 Administering Database, web, and proxy server",
          "2.10 Shell programming fundamentals"
        ],
        "topicsRaw": "2.1 Open Source Server and Client Installation 2.2 Linux installation, disk partitioning, logical volume manager 2.3 Boot Process and Startup Services: Xinetd/Inetd 2.4 Managing accounts: users, groups and other privileges 2.5 File Systems and Quota Management 2.6 Job Scheduling with cron, crontab, anacron and system log analysis 2.7 Process controlling and management 2.8 Online Server upgrade/update process 2.9 Administering Database, web, and proxy server 2.10 Shell programming fundamentals"
      },
      {
        "id": "csit-2079-csc486-u3",
        "courseId": "csit-2079-csc486",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Network Configuration Basics",
        "lectureHours": 7.0,
        "topics": [
          "3.1 Network Interface Configuration",
          "3.2 Diagnosing Network startup issues",
          "3.3 Linux and Windows Firewall configuration",
          "3.4 Network troubleshooting commands",
          "3.5 Introduction to network programming with Mininet",
          "3.6 SDN controller and dataplane communication",
          "3.7 Routing configuration in SDN",
          "3.8 Open source networking monitoring (e.g. Nagios)"
        ],
        "topicsRaw": "3.1 Network Interface Configuration 3.2 Diagnosing Network startup issues 3.3 Linux and Windows Firewall configuration 3.4 Network troubleshooting commands 3.5 Introduction to network programming with Mininet 3.6 SDN controller and dataplane communication 3.7 Routing configuration in SDN 3.8 Open source networking monitoring (e.g. Nagios)"
      },
      {
        "id": "csit-2079-csc486-u4",
        "courseId": "csit-2079-csc486",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Dynamic Host Configuration Protocol (DHCP)",
        "lectureHours": 3.0,
        "topics": [
          "4.1 DHCP Principle",
          "4.2 DHCP Options, Scope, Reservation and Relaying",
          "4.3 DHCP Troubleshooting"
        ],
        "topicsRaw": "4.1 DHCP Principle 4.2 DHCP Options, Scope, Reservation and Relaying 4.3 DHCP Troubleshooting"
      },
      {
        "id": "csit-2079-csc486-u5",
        "courseId": "csit-2079-csc486",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Name Server and Configuration",
        "lectureHours": 7.0,
        "topics": [
          "5.1 DNS principles and Operations",
          "5.2 Basic Name Server and Client Configuration",
          "5.3 Caching Only name server",
          "5.4 Primary and Slave Name Server",
          "5.5 DNS Zone Transfers",
          "5.6 DNS Dynamic Updates",
          "5.7 DNS Delegation",
          "5.8 DNS Server Security",
          "5.9 Troubleshooting"
        ],
        "topicsRaw": "5.1 DNS principles and Operations 5.2 Basic Name Server and Client Configuration 5.3 Caching Only name server 5.4 Primary and Slave Name Server 5.5 DNS Zone Transfers 5.6 DNS Dynamic Updates 5.7 DNS Delegation 5.8 DNS Server Security 5.9 Troubleshooting"
      },
      {
        "id": "csit-2079-csc486-u6",
        "courseId": "csit-2079-csc486",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Web and Proxy Server Configuration",
        "lectureHours": 7.0,
        "topics": [
          "6.1 HTTP Server Configuration Basics",
          "6.2 Virtual Hosting",
          "6.3 HTTP Caching",
          "6.4 Proxy Caching Server Configuration",
          "6.5 Proxy ACL",
          "6.6 Proxy-Authentication Mechanisms",
          "6.7 Troubleshooting"
        ],
        "topicsRaw": "6.1 HTTP Server Configuration Basics 6.2 Virtual Hosting 6.3 HTTP Caching 6.4 Proxy Caching Server Configuration 6.5 Proxy ACL 6.6 Proxy-Authentication Mechanisms 6.7 Troubleshooting"
      },
      {
        "id": "csit-2079-csc486-u7",
        "courseId": "csit-2079-csc486",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "FTP, File, and Print Server",
        "lectureHours": 4.0,
        "topics": [
          "7.1 General Samba Configuration",
          "7.2 CUPS configuration basics",
          "7.3 FTP Principles",
          "7.4 Anonymous FTP Server",
          "7.5 Troubleshooting"
        ],
        "topicsRaw": "7.1 General Samba Configuration 7.2 CUPS configuration basics 7.3 FTP Principles 7.4 Anonymous FTP Server 7.5 Troubleshooting"
      },
      {
        "id": "csit-2079-csc486-u8",
        "courseId": "csit-2079-csc486",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Mail Server basics",
        "lectureHours": 5.0,
        "topics": [
          "8.1 SMTP, POP and IMAP principles",
          "8.2 SMTP Relaying Principles",
          "8.3 Mail Domain Administration",
          "8.4 Basic Mail Server Configuration (Sendmail, postfix, qmail, exim..)",
          "8.5 SPAM control and Filtering",
          "8.6 Troubleshooting"
        ],
        "topicsRaw": "8.1 SMTP, POP and IMAP principles 8.2 SMTP Relaying Principles 8.3 Mail Domain Administration 8.4 Basic Mail Server Configuration (Sendmail, postfix, qmail, exim..) 8.5 SPAM control and Filtering 8.6 Troubleshooting"
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "The Practice of System and Network Administration, Second Edition Thomas A. Limoncelli, Christina J. Hogan, Strata R. Chalup",
      "Advanced Linux Networking, Roderick W. Smith, Addison-Wesley Professional (Pearson Education),",
      "3. Linux Network Administrator's Guide, Tony Bautts, Terry Dawson, Gregor N. Purdy, O'Reilly, Third Edition, 2005 Prerequisite: Computer Networking Course"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 155-157",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "prerequisites": "Computer Networking Course",
    "laboratoryWork": "The laboratory work includes all the features mentioned in the course. Samples: 1. Server/Client Installation over VMware Environment 2. Packet Analysis by using TCPDUMP and WIRESHARK 3. Network Practice with Packet Tracer 4. System Administration: User/Group management, File System Management …. 5. Network Configuration: Start/Stop network Service, network interface configuration 6. Firewall Configuration 7. DNS and DHCP Configuration and Troubleshooting 8. Web and Proxy Server Configuration and Troubleshooting 9. Basic Mail Server Configuration and Troubleshooting 10. SAMBA, NFS, CUPS and FTP configuration and Troubleshooting 11. SDN controller installation and client network implementation (OpenDaylight) 12. Network topology programming with Mininet and visualization"
  },
  {
    "id": "csit-2079-csc487",
    "slug": "csc487-embedded-systems-programming",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "CSC487",
    "title": "Embedded Systems Programming",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "60+20+20",
      "external": 60,
      "practical": 20,
      "internal": 20
    },
    "passMarksRaw": "24 + 8 + 8",
    "nature": "Theory + Lab",
    "category": "elective",
    "description": "The course covers ARM based embedded system overview – assembly level programming, efficient C programming and embedded OS.",
    "objectives": [
      "The main objective of this course is to introduce the underlying principle of embedded system programming in assembly language and C language for ARM based embedded processor."
    ],
    "units": [
      {
        "id": "csit-2079-csc487-u1",
        "courseId": "csit-2079-csc487",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "ARM Embedded System",
        "lectureHours": 4.0,
        "topics": [
          "Introduction to Embedded Systems, Introduction to RISC Design Philosophy, The ARM Design Philosophy, Embedded System Hardware, Embedded System Software"
        ],
        "topicsRaw": "Introduction to Embedded Systems, Introduction to RISC Design Philosophy, The ARM Design Philosophy, Embedded System Hardware, Embedded System Software"
      },
      {
        "id": "csit-2079-csc487-u2",
        "courseId": "csit-2079-csc487",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "ARM Processor Fundamentals",
        "lectureHours": 4.0,
        "topics": [
          "The Acron RISC Machine, The ARM Prog rammer’s Model, ARM Development Tools, Registers, Current Program Status Register, Pipeline, Exceptions, Interrupts, Vector Table, ARM Processor Families"
        ],
        "topicsRaw": "The Acron RISC Machine, The ARM Prog rammer’s Model, ARM Development Tools, Registers, Current Program Status Register, Pipeline, Exceptions, Interrupts, Vector Table, ARM Processor Families"
      },
      {
        "id": "csit-2079-csc487-u3",
        "courseId": "csit-2079-csc487",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "Introduction to ARM Instruction Set",
        "lectureHours": 8.0,
        "topics": [
          "Data Processing Instructions, Branch Instruction s, Load – Store instructions, Software Interrupt Instructions, Program Status Register Instructions, Loading Constraints, Conditional Execution"
        ],
        "topicsRaw": "Data Processing Instructions, Branch Instruction s, Load – Store instructions, Software Interrupt Instructions, Program Status Register Instructions, Loading Constraints, Conditional Execution"
      },
      {
        "id": "csit-2079-csc487-u4",
        "courseId": "csit-2079-csc487",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "Thumb Instruction Set",
        "lectureHours": 8.0,
        "topics": [
          "The Thumb bit in the CPSR, The Thumb Programmer’s Model, Thumb Branch In structions, Thumb Software Interrupt Instructions, Thumb Data Processing Instructions, Thumb Single Register Data Transfer Instructions, Thumb Multiple Register Data Transfer Instructions, Thumb Breakdown Instruction, Thumb Implementation, Thumb Application"
        ],
        "topicsRaw": "The Thumb bit in the CPSR, The Thumb Programmer’s Model, Thumb Branch In structions, Thumb Software Interrupt Instructions, Thumb Data Processing Instructions, Thumb Single Register Data Transfer Instructions, Thumb Multiple Register Data Transfer Instructions, Thumb Breakdown Instruction, Thumb Implementation, Thumb Application"
      },
      {
        "id": "csit-2079-csc487-u5",
        "courseId": "csit-2079-csc487",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "Efficient C Programming for ARM",
        "lectureHours": 8.0,
        "topics": [
          "Basic Data Types, Expressions, Conditional Statements, Loops, Function Calls, Procedures, Use of Memory, Pointer Aliasing, Bit Field"
        ],
        "topicsRaw": "Basic Data Types, Expressions, Conditional Statements, Loops, Function Calls, Procedures, Use of Memory, Pointer Aliasing, Bit Field"
      },
      {
        "id": "csit-2079-csc487-u6",
        "courseId": "csit-2079-csc487",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "Writing and Optimizing ARM Assembly Code",
        "lectureHours": 8.0,
        "topics": [
          "Writing Assembly Code, Profiling and Cycle Counting, Instruction Scheduling, Register Allocation, Conditional Execution, Looping Constructs, Bit Manipulation, Efficient Switches, Handling Unaligned Data"
        ],
        "topicsRaw": "Writing Assembly Code, Profiling and Cycle Counting, Instruction Scheduling, Register Allocation, Conditional Execution, Looping Constructs, Bit Manipulation, Efficient Switches, Handling Unaligned Data"
      },
      {
        "id": "csit-2079-csc487-u7",
        "courseId": "csit-2079-csc487",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Firmware and Embedded OS",
        "lectureHours": 5.0,
        "topics": [
          "Firmware and Bootl oader, Fundamental Components of Embedded OS, Embedded Linux, Android OS"
        ],
        "topicsRaw": "Firmware and Bootl oader, Fundamental Components of Embedded OS, Embedded Linux, Android OS"
      }
    ],
    "textBooks": [
      "Andrew N. Sloss, Dominic Symes, Chris Wright “ARM System Developer’s Guide: Designing and Optimizing System Software”, Latest Edition, Morgan Kaufmann Publisher, An imprint of Elsevier"
    ],
    "referenceBooks": [
      "Steve Furber “ARM System – on – Chip Architecture”, Second Edition, Pearson Education Limited",
      "Warwick A. Smith “C Programming for Embedded Microcontrollers”"
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 158-159",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3,
    "labHoursPerWeek": 3,
    "laboratoryWork": "Programming in C and Assembly (KEIL and PROTEUS), GPIO Programming (LED, LCD, Keypad, Buzzer)"
  },
  {
    "id": "csit-2079-mgt488",
    "slug": "mgt488-international-business-management",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 8,
    "courseCode": "MGT488",
    "title": "International Business Management",
    "creditHours": 3,
    "fullMarks": 100,
    "marksBreakdown": {
      "raw": "80 + 20",
      "external": 80,
      "internal": 20
    },
    "passMarksRaw": "32+ 8",
    "nature": "Theory",
    "category": "elective",
    "description": "This course contains globalization and international business , global economy and regional, international trade and investment theories and practices, national difference in political, economic and socio -cultural environment, strategies for international business and international financial environment to provide the basic knowledge to students.",
    "objectives": [
      "The objective of this course is tofamiliarize students with the environment and challenges of doing business abroad. The course presents students with the opportunities to explore a number of issues and concerns relating to international business."
    ],
    "units": [
      {
        "id": "csit-2079-mgt488-u1",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 1,
        "slug": "unit-1",
        "title": "Globalization and International Business",
        "lectureHours": 8.0,
        "topics": [
          "Concept of domestic, international and global business. Opportunities and challenges of IB. Globalization: Concept and drivers, Types of globalization: economic, cultural, political, environmental, production, market. International Business Environment: Eco nomic, demographic, cultural and political -legal environment",
          "Globalization debate: positive and negative impact."
        ],
        "topicsRaw": "Concept of domestic, international and global business. Opportunities and challenges of IB. Globalization: Concept and drivers, Types of globalization: economic, cultural, political, environmental, production, market. International Business Environment: Eco nomic, demographic, cultural and political -legal environment; Globalization debate: positive and negative impact."
      },
      {
        "id": "csit-2079-mgt488-u2",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 2,
        "slug": "unit-2",
        "title": "Global Economy and Regional Economy",
        "lectureHours": 6.0,
        "topics": [
          "Global economy: concept, features and structures",
          "changing demographics of global busine ss. MNCs: Concept, types, structures, strategies, and problems. Global economic integration: WTO (Origin, goals, structure, and functions). Regional economic integration levels: preferential trading, free trade areas, customs union, common market, economic union, and political union",
          "International Economic Organizations: WTO, UNCTAD, World Bank, IMF EU, NAFTA, SAFTA, BIMSTEC (Origin, goals and structure)."
        ],
        "topicsRaw": "Global economy: concept, features and structures; changing demographics of global busine ss. MNCs: Concept, types, structures, strategies, and problems. Global economic integration: WTO (Origin, goals, structure, and functions). Regional economic integration levels: preferential trading, free trade areas, customs union, common market, economic union, and political union; International Economic Organizations: WTO, UNCTAD, World Bank, IMF EU, NAFTA, SAFTA, BIMSTEC (Origin, goals and structure)."
      },
      {
        "id": "csit-2079-mgt488-u3",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 3,
        "slug": "unit-3",
        "title": "National Differences in Socio-cultural Environment",
        "lectureHours": 3.0,
        "topics": [
          "Socio-cultural implication on IB. C ultural differences: Determinants of culture: Awareness, values, norms, communication, language and religion. Dealing with cultural differences."
        ],
        "topicsRaw": "Socio-cultural implication on IB. C ultural differences: Determinants of culture: Awareness, values, norms, communication, language and religion. Dealing with cultural differences."
      },
      {
        "id": "csit-2079-mgt488-u4",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 4,
        "slug": "unit-4",
        "title": "National Differences in Political Environment",
        "lectureHours": 3.0,
        "topics": [
          "Political systems: Democracy & totalitarian sp ectrum. Business-government relations. Political risk: concept and types. Impact of political environment on international business. Implications of legal systems in business. Intellectual property rights."
        ],
        "topicsRaw": "Political systems: Democracy & totalitarian sp ectrum. Business-government relations. Political risk: concept and types. Impact of political environment on international business. Implications of legal systems in business. Intellectual property rights."
      },
      {
        "id": "csit-2079-mgt488-u5",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 5,
        "slug": "unit-5",
        "title": "National Differences in Economic Environment",
        "lectureHours": 3.0,
        "topics": [
          "Economic system: market, command, mixed. Determinants of economic development: Inflation, Income (GDP, per capita income nominal & PPP, HDI). Level of economic development: developed, developing, and emerging economies (World Bank’s Criteria)."
        ],
        "topicsRaw": "Economic system: market, command, mixed. Determinants of economic development: Inflation, Income (GDP, per capita income nominal & PPP, HDI). Level of economic development: developed, developing, and emerging economies (World Bank’s Criteria)."
      },
      {
        "id": "csit-2079-mgt488-u6",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 6,
        "slug": "unit-6",
        "title": "International Financial Environment",
        "lectureHours": 8.0,
        "topics": [
          "Foreign exchange markets, Spot market, spot rate quotations, bid -ask spreads, trading in spot markets, cross exchange rates, forward markets, forward rate, long and short forward positions, forwards premium and discount",
          "Arbitrage, Hedging and Speculation",
          "Types of exchange rate systems: fixed and floating, soft peg, crawling peg, free float, managed float",
          "Factors affecting exchange rate- relative inflation rates, interest rates, relative interest rates, relative income levels, government controls, expectations",
          "Mode of payment in international trade."
        ],
        "topicsRaw": "Foreign exchange markets, Spot market, spot rate quotations, bid -ask spreads, trading in spot markets, cross exchange rates, forward markets, forward rate, long and short forward positions, forwards premium and discount; Arbitrage, Hedging and Speculation; Types of exchange rate systems: fixed and floating, soft peg, crawling peg, free float, managed float; Factors affecting exchange rate- relative inflation rates, interest rates, relative interest rates, relative income levels, government controls, expectations; Mode of payment in international trade."
      },
      {
        "id": "csit-2079-mgt488-u7",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 7,
        "slug": "unit-7",
        "title": "Strategies for IB",
        "lectureHours": 6.0,
        "topics": [
          "International strategic management: Concept and importance",
          "Modes of entry into a foreign market:Export and import",
          "strategic alliances: equity based (wholly owned subsidiaries, acquisition, greenfield venture, equity alliances, joint venture) and contractual based (licensing, franchising, turnkey operations, BOT, management contract). FDI & portfolio investment: benefits and drawbacks."
        ],
        "topicsRaw": "International strategic management: Concept and importance; Modes of entry into a foreign market:Export and import; strategic alliances: equity based (wholly owned subsidiaries, acquisition, greenfield venture, equity alliances, joint venture) and contractual based (licensing, franchising, turnkey operations, BOT, management contract). FDI & portfolio investment: benefits and drawbacks."
      },
      {
        "id": "csit-2079-mgt488-u8",
        "courseId": "csit-2079-mgt488",
        "unitNumber": 8,
        "slug": "unit-8",
        "title": "Functional Management and Operation of IB",
        "lectureHours": 8.0,
        "topics": [
          "Polycentric, ethnocentric, regiocentric and geocentric approach in functional management of IB. Global marketing strategies: Product strategy, distribution strategy, promotion st rategy, pricing strategy. Global production strategies: location, outsourcing, managing global supply chain. Global finance strategies: sources of fund, tax practices, tax haven. Global human resource management strategies: Staffing policy, expatriate mana gement, compensation, cultivating global mindsets."
        ],
        "topicsRaw": "Polycentric, ethnocentric, regiocentric and geocentric approach in functional management of IB. Global marketing strategies: Product strategy, distribution strategy, promotion st rategy, pricing strategy. Global production strategies: location, outsourcing, managing global supply chain. Global finance strategies: sources of fund, tax practices, tax haven. Global human resource management strategies: Staffing policy, expatriate mana gement, compensation, cultivating global mindsets."
      }
    ],
    "textBooks": [],
    "referenceBooks": [
      "Cavusgil S.T., Knight G. and Riesenberger J. (2017). International Business. Fourth Edition.England: Pearson Education Limited.",
      "Hill, Charles and Hult, Tomas. (2019). International Business. Twelfth Edition. New York:McGraw Hill Education.",
      "Daniel J.D., Radebaugh L.H., Sullivan D.P. (2015). International business. Fifteenth Edition.England: Pearson Education Limited.",
      "Rugman A.M. and Collinson, S. (2012). International business. Sixth Edution. England:Pearson Education Limited."
    ],
    "syllabusStatus": "verified_complete",
    "sourcePages": "pp. 160-161",
    "electiveGroup": "Elective IV / V",
    "theoryHoursPerWeek": 3
  }
];
