export type Flashcard = {
  id: string;
  topic: string;
  question: string;
  answer: string;
};

export const flashcards: Flashcard[] = [
  {
    id: "1",
    topic: "Data Structures",
    question: "What is a Binary Search Tree?",
    answer:
      "A binary tree where all left nodes are less than the parent and all right nodes are greater than the parent.",
  },
  {
    id: "2",
    topic: "Algorithms",
    question: "Explain Quick Sort",
    answer:
      "A divide-and-conquer sorting algorithm that picks a pivot element and partitions the array around it.",
  },
  {
    id: "3",
    topic: "JavaScript",
    question: "What is closure in JavaScript?",
    answer:
      "A closure is the combination of a function and the lexical environment within which that function was declared, allowing access to variables in the outer scope.",
  },
  {
    id: "4",
    topic: "React",
    question: "Explain React useEffect hook",
    answer:
      "useEffect is a hook that lets you perform side effects in function components. It runs after every render and can be configured to run only when specific dependencies change.",
  },
  {
    id: "5",
    topic: "System Design",
    question: "What is a Load Balancer?",
    answer:
      "A load balancer distributes incoming network traffic across multiple servers to ensure no single server bears too much load, improving reliability and availability.",
  },
  {
    id: "6",
    topic: "Database",
    question: "What is Database Indexing?",
    answer:
      "Indexing is a data structure technique that improves the speed of data retrieval operations by providing quick access to rows in a database table, at the cost of additional storage and slower writes.",
  },
  {
    id: "7",
    topic: "Data Structures",
    question: "What is a Hash Table?",
    answer:
      "A data structure that implements an associative array abstract data type, a structure that can map keys to values using a hash function to compute an index into an array.",
  },
  {
    id: "8",
    topic: "Algorithms",
    question: "Explain Merge Sort",
    answer:
      "A divide-and-conquer sorting algorithm that recursively splits an array in half, sorts each half, and then merges them back together in sorted order.",
  },
  {
    id: "9",
    topic: "JavaScript",
    question: "What is Event Delegation?",
    answer:
      "A technique where you attach a single event listener to a parent element to handle events on its current and future children, leveraging event bubbling.",
  },
  {
    id: "10",
    topic: "React",
    question: "What is React Context?",
    answer:
      "Context provides a way to pass data through the component tree without having to pass props manually at every level, useful for sharing global data.",
  },
  {
    id: "11",
    topic: "System Design",
    question: "What is a Microservice Architecture?",
    answer:
      "An architectural style that structures an application as a collection of small, loosely coupled services that communicate through lightweight protocols, allowing for independent deployment and scaling.",
  },
  {
    id: "12",
    topic: "Database",
    question: "Explain the difference between SQL and NoSQL databases",
    answer:
      "SQL databases are relational, table-based, and use structured query language with predefined schemas. NoSQL databases are non-relational, document/key-value/graph-based, with dynamic schemas for unstructured data and typically scale horizontally.",
  },
  {
    id: "13",
    topic: "JavaScript",
    question: "What are Promises in JavaScript?",
    answer:
      "Promises are objects representing the eventual completion or failure of an asynchronous operation. They allow you to chain asynchronous operations and handle success or failure in a more elegant way than callbacks.",
  },
  {
    id: "14",
    topic: "Data Structures",
    question: "What is a Trie data structure?",
    answer:
      "A tree-like data structure used to store a dynamic set of strings, where the keys are usually strings. Each node represents a character, and paths from root to leaf form complete words, making it efficient for prefix searches.",
  },
  {
    id: "15",
    topic: "Algorithms",
    question: "What is Dynamic Programming?",
    answer:
      "An algorithmic technique that solves complex problems by breaking them down into simpler subproblems, solving each subproblem once, and storing the solutions to avoid redundant computations.",
  },
  {
    id: "16",
    topic: "React",
    question: "What are React Hooks?",
    answer:
      "Functions that let you use state and other React features in functional components without writing a class. Common hooks include useState, useEffect, useContext, useReducer, and useMemo.",
  },
  {
    id: "17",
    topic: "System Design",
    question: "Explain CAP Theorem",
    answer:
      "A theorem stating that distributed data systems can only provide two of three guarantees simultaneously: Consistency (all nodes see the same data), Availability (every request receives a response), and Partition tolerance (system continues to operate despite network failures).",
  },
  {
    id: "18",
    topic: "Database",
    question: "What is Database Sharding?",
    answer:
      "A database architecture pattern where a large database is partitioned into smaller, faster, more manageable pieces called shards, which can be spread across multiple servers to distribute load and improve performance.",
  },
  {
    id: "19",
    topic: "Algorithms",
    question: "What is Big O Notation?",
    answer:
      "A mathematical notation that describes the limiting behavior of a function when the argument tends towards a particular value or infinity, used to classify algorithms according to their time or space complexity as input size grows.",
  },
  {
    id: "20",
    topic: "JavaScript",
    question: "What is the Event Loop in JavaScript?",
    answer:
      "A programming construct that waits for and dispatches events in a program. In JavaScript, it allows for asynchronous operations by pushing callbacks onto a queue and executing them after the current call stack is empty.",
  },
  {
    id: "21",
    topic: "Git",
    question: "What is Git branching and merging?",
    answer:
      "Branching allows you to create separate lines of development from the main codebase. Merging combines changes from different branches back into a single branch, with Git automatically handling conflicts when the same lines are modified in different branches.",
  },
  {
    id: "22",
    topic: "Testing",
    question: "What is Test-Driven Development (TDD)?",
    answer:
      "A software development methodology where you write tests before writing the actual code. The process follows a cycle: write a failing test, write code to make the test pass, then refactor the code while keeping tests green.",
  },
  {
    id: "23",
    topic: "Security",
    question: "What is SQL Injection and how to prevent it?",
    answer:
      "SQL injection is a code injection technique where malicious SQL statements are inserted into entry fields. Prevention methods include using parameterized queries, input validation, escaping user inputs, and using ORM libraries that handle SQL safely.",
  },
  {
    id: "24",
    topic: "DevOps",
    question: "What is Continuous Integration/Continuous Deployment (CI/CD)?",
    answer:
      "CI/CD is a method to frequently deliver apps to customers by introducing automation into the stages of app development. CI ensures code changes are automatically built and tested, while CD automatically deploys all code changes to production.",
  },
  {
    id: "25",
    topic: "Data Structures",
    question: "What is a Red-Black Tree?",
    answer:
      "A self-balancing binary search tree where each node has an extra bit for denoting the color of the node. It maintains balance through color properties: root is black, red nodes cannot have red children, and every path from root to leaves has the same number of black nodes.",
  },
  {
    id: "26",
    topic: "Algorithms",
    question: "What is the difference between BFS and DFS?",
    answer:
      "Breadth-First Search explores all nodes at the current depth before moving to nodes at the next depth level, using a queue. Depth-First Search explores as far as possible along each branch before backtracking, using a stack or recursion. BFS is better for finding shortest paths, while DFS uses less memory.",
  },
  {
    id: "27",
    topic: "System Design",
    question: "What is a CDN and why use it?",
    answer:
      "A Content Delivery Network is a distributed network of servers that deliver web content based on the geographic location of the user. It improves performance by reducing latency, handles high traffic loads, provides redundancy, and can protect against DDoS attacks.",
  },
  {
    id: "28",
    topic: "JavaScript",
    question: "What is the difference between let, const, and var?",
    answer:
      "var has function scope and can be redeclared and reassigned. let has block scope, can be reassigned but not redeclared, and is not hoisted. const has block scope, cannot be reassigned or redeclared, and must be initialized when declared.",
  },
  {
    id: "29",
    topic: "Database",
    question: "What is ACID in database transactions?",
    answer:
      "ACID stands for Atomicity (all operations succeed or all fail), Consistency (database remains in valid state), Isolation (concurrent transactions don't interfere), and Durability (committed transactions persist even after system failure). These properties ensure reliable transaction processing.",
  },
  {
    id: "30",
    topic: "React",
    question: "What is the Virtual DOM in React?",
    answer:
      "A lightweight copy of the actual DOM that React uses to optimize rendering performance. When state changes, React creates a new virtual DOM tree, compares it with the previous one (diffing), and updates only the necessary parts of the actual DOM, reducing expensive DOM operations.",
  },
  {
    id: "31",
    topic: "Networking",
    question: "What is the difference between HTTP and HTTPS?",
    answer:
      "HTTP (Hypertext Transfer Protocol) is unencrypted and sends data in plain text, making it vulnerable to interception. HTTPS (HTTP Secure) uses SSL/TLS encryption to secure data transmission, providing confidentiality, integrity, and authentication for web communications.",
  },
  {
    id: "32",
    topic: "Design Patterns",
    question: "What is the Singleton design pattern?",
    answer:
      "A creational design pattern that ensures a class has only one instance and provides a global point of access to it. It's useful for managing shared resources like database connections, logging, or configuration settings, but should be used sparingly as it can make code harder to test.",
  },
  {
    id: "33",
    topic: "Cloud Computing",
    question: "What is the difference between IaaS, PaaS, and SaaS?",
    answer:
      "IaaS (Infrastructure as a Service) provides virtualized computing resources over the internet. PaaS (Platform as a Service) provides a platform for developing and deploying applications. SaaS (Software as a Service) delivers software applications over the internet on a subscription basis. Each abstracts different levels of the technology stack.",
  },
  {
    id: "34",
    topic: "Data Structures",
    question: "What is a Graph data structure?",
    answer:
      "A non-linear data structure consisting of nodes (vertices) connected by edges. Graphs can be directed or undirected, weighted or unweighted. They're used to represent relationships between objects and are fundamental in modeling networks, social connections, maps, and dependency relationships.",
  },
  {
    id: "35",
    topic: "Algorithms",
    question: "What is the difference between a Stack and a Queue?",
    answer:
      "A Stack follows LIFO (Last In, First Out) principle where the last element added is the first one removed, like a stack of plates. A Queue follows FIFO (First In, First Out) principle where the first element added is the first one removed, like a line of people. Stacks use push/pop operations, queues use enqueue/dequeue operations.",
  },
  {
    id: "36",
    topic: "Security",
    question: "What is Cross-Site Scripting (XSS) and how to prevent it?",
    answer:
      "XSS is a security vulnerability where attackers inject malicious scripts into web pages viewed by other users. Prevention methods include input validation and sanitization, output encoding, using Content Security Policy (CSP) headers, and implementing proper session management to prevent script execution in user contexts.",
  },
  {
    id: "37",
    topic: "JavaScript",
    question: "What is async/await in JavaScript?",
    answer:
      "Async/await is a modern way to handle asynchronous operations in JavaScript. The async keyword declares an asynchronous function that returns a Promise, while await pauses execution until a Promise resolves. It provides a cleaner, more readable alternative to Promise chains and makes asynchronous code look synchronous.",
  },
  {
    id: "38",
    topic: "System Design",
    question: "What is a Message Queue and when to use it?",
    answer:
      "A message queue is a form of asynchronous service-to-service communication used in distributed systems. Messages are stored in a queue until they are processed by consumers. It's useful for decoupling services, handling traffic spikes, ensuring message delivery, and implementing event-driven architectures.",
  },
  {
    id: "39",
    topic: "Database",
    question: "What is Database Normalization?",
    answer:
      "A process of organizing data in a database to reduce redundancy and improve data integrity. It involves decomposing tables to eliminate data anomalies and ensure that data dependencies make sense. The process follows normal forms (1NF, 2NF, 3NF, BCNF) with each form addressing specific types of redundancy.",
  },
  {
    id: "40",
    topic: "React",
    question: "What is React.memo and when should you use it?",
    answer:
      "React.memo is a higher-order component that memoizes a functional component, preventing unnecessary re-renders when props haven't changed. It performs a shallow comparison of props and only re-renders if props are different. Use it for expensive components or when you want to optimize performance, but avoid premature optimization.",
  },
  {
    id: "41",
    topic: "Software Engineering",
    question: "What are the Characteristics of Software?",
    answer:
      "Key characteristics include Functionality, Reliability, Usability, Efficiency, Flexibility, Maintainability, Portability, and Integrity. These describe how software performs its purpose, adapts, and maintains accuracy across platforms and over time.",
  },
  {
    id: "42",
    topic: "Software Engineering",
    question: "What are the Various Categories of Software?",
    answer:
      "Software can be categorized by Application (System, Application, Web, Embedded, Reservation, Business, AI, Scientific) and by Copyright (Commercial, Shareware, Freeware, Public Domain). Each type serves different domains such as healthcare, finance, or research.",
  },
  {
    id: "43",
    topic: "SDLC",
    question: "Explain SDLC and its Phases.",
    answer:
      "The Software Development Life Cycle (SDLC) is a structured process for building software. Its phases are: 1. Planning & Requirement Analysis, 2. Defining Requirements, 3. Designing Architecture, 4. Development, 5. Testing & Integration, 6. Deployment & Maintenance.",
  },
  {
    id: "44",
    topic: "SDLC",
    question: "What are different SDLC Models Available?",
    answer:
      "Common SDLC models include: Waterfall, V-Model, Incremental, RAD, Iterative, Spiral, Prototype, and Agile. Each model differs in structure, flexibility, and focus on user feedback or risk management.",
  },
  {
    id: "45",
    topic: "SDLC",
    question: "What is the Waterfall Method and its Use Cases?",
    answer:
      "The Waterfall model is a sequential approach with phases: Requirements, Design, Implementation & Unit Testing, Integration & System Testing, Deployment, and Maintenance. Best used when requirements are fixed, technology is well understood, projects are short, and risks are minimal.",
  },
  {
    id: "46",
    topic: "Testing",
    question: "What is Black Box Testing?",
    answer:
      "A software testing technique where the tester focuses on input and output without knowing the internal code or structure. It validates functionality against requirements.",
  },
  {
    id: "47",
    topic: "Testing",
    question: "What is White Box Testing?",
    answer:
      "A testing method where the internal structure, design, and code of the software are analyzed. Also called glass-box or structural testing, it focuses on logic, code paths, and data flows.",
  },
  {
    id: "48",
    topic: "Testing",
    question: "Distinguish between Alpha and Beta Testing.",
    answer:
      "Alpha Testing: Done by internal teams, includes both white-box and black-box methods, performed in a controlled environment. Beta Testing: Done by real users, mostly black-box, performed in the real environment to gather feedback before release.",
  },
  {
    id: "49",
    topic: "Debugging",
    question: "What is Debugging?",
    answer:
      "The process of identifying, analyzing, and fixing bugs in software to ensure correct functionality. It is essential for maintaining performance and reliability.",
  },
  {
    id: "50",
    topic: "Software Engineering",
    question: "What is a Feasibility Study?",
    answer:
      "An analysis to determine whether a proposed software project is practical. It evaluates technical, financial, and operational viability, helping reduce risks and avoid wasted resources.",
  },
  {
    id: "51",
    topic: "Modeling",
    question: "What is a Use Case Diagram?",
    answer:
      "A behavior diagram that shows interactions between users (actors) and the system. It highlights use cases (functionalities) and how actors engage with them.",
  },
  {
    id: "52",
    topic: "Software Engineering",
    question: "What is the difference between Verification and Validation?",
    answer:
      "Verification: A static process that checks documents, designs, and code to ensure correctness. Validation: A dynamic process that tests the actual product to ensure it meets user needs.",
  },
  {
    id: "53",
    topic: "Software Engineering",
    question: "What is a Baseline?",
    answer:
      "A reference point marking the completion of a project phase. It serves as a foundation for tracking progress and comparing future development activities.",
  },
  {
    id: "54",
    topic: "Software Design",
    question: "What is Cohesion and Coupling?",
    answer:
      "Cohesion: The degree to which elements of a module belong together (high cohesion is desirable). Coupling: The degree of dependency between modules (low coupling is desirable). A system should have high cohesion and low coupling.",
  },
  {
    id: "55",
    topic: "Agile",
    question: "What is the Agile software development model?",
    answer:
      "An iterative and incremental approach focused on adaptability and customer satisfaction. Work is delivered in small increments (sprints) with continuous collaboration and feedback. Agile welcomes changing requirements even late in development.",
  },
  {
    id: "56",
    topic: "Quality",
    question:
      "What is the Difference Between Quality Assurance (QA) and Quality Control (QC)?",
    answer:
      "QA: A process-oriented approach that ensures software development follows correct standards and practices. QC: A product-oriented approach that focuses on identifying defects in the actual software product.",
  },
  {
    id: "57",
    topic: "SDLC",
    question: "What is the Spiral Model, and its Disadvantages?",
    answer:
      "The Spiral Model combines iterative development with risk analysis. Each loop involves planning, design, development, and testing. Disadvantages: costly, requires expert risk analysis, not suitable for small projects, and highly dependent on risk management.",
  },
  {
    id: "58",
    topic: "SDLC",
    question: "What is the RAD Model, and its limitations?",
    answer:
      "The Rapid Application Development (RAD) model focuses on quick delivery using prototypes and modular components. Limitations: requires skilled resources, high user commitment, not suitable for projects that can’t be modularized, may fail under tight deadlines.",
  },
  {
    id: "59",
    topic: "Testing",
    question: "What is Regression Testing?",
    answer:
      "A type of testing that ensures recent code changes have not negatively affected existing functionality. It involves rerunning previously successful test cases to confirm continued correctness.",
  },
  {
    id: "60",
    topic: "Software Engineering",
    question: "What are CASE Tools?",
    answer:
      "CASE (Computer-Aided Software Engineering) tools are software applications that support and automate SDLC activities, such as design, coding, testing, and documentation.",
  },
  {
    id: "61",
    topic: "Modeling",
    question: "What is Physical and Logical DFD?",
    answer:
      "Logical DFD: Focuses on what the system does, showing processes and data flow without implementation details. Physical DFD: Shows how the system is implemented, including hardware, files, and people involved.",
  },
  {
    id: "62",
    topic: "Software Engineering",
    question: "What is Software Re-engineering?",
    answer:
      "The process of analyzing, modifying, and restructuring existing software to improve efficiency, maintainability, and performance while reducing costs.",
  },
  {
    id: "63",
    topic: "Software Engineering",
    question: "What is Reverse Engineering?",
    answer:
      "The process of analyzing software to recover its design, specifications, and functionality from its code. Goals include understanding complexity, recovering lost information, detecting side effects, and enabling reuse.",
  },
  {
    id: "64",
    topic: "Project Management",
    question: "What are Software Project Estimation Techniques?",
    answer:
      "Common techniques include PERT (Program Evaluation Review Technique), WBS (Work Breakdown Structure), Delphi method, and Use Case Points.",
  },
  {
    id: "65",
    topic: "Software Engineering",
    question: "How to Measure the Complexity of Software?",
    answer:
      "Software complexity can be measured using metrics such as Lines of Code (LOC), Cyclomatic Complexity, Class Coupling, and Depth of Inheritance.",
  },
  {
    id: "66",
    topic: "Software Design",
    question: "Mention some Software Analysis and Design Tools.",
    answer:
      "Common tools include Data Flow Diagrams, Structured Charts, Structured English, Data Dictionary, HIPO Diagrams, Entity Relationship Diagrams, and Decision Tables.",
  },
  {
    id: "67",
    topic: "Software Engineering",
    question: "What are the Various CASE Tools?",
    answer:
      "Types include Requirement Analysis Tools, Structure Analysis Tools, Software Design Tools, Code Generators, Test Case Generators, Documentation Tools, and Reverse Engineering Tools.",
  },
  {
    id: "68",
    topic: "Requirements",
    question: "What is SRS?",
    answer:
      "Software Requirement Specification (SRS) is a detailed description of the software system to be developed, including both functional and non-functional requirements, to ensure clarity between stakeholders.",
  },
  {
    id: "69",
    topic: "Modeling",
    question: "What is Level-0 DFD?",
    answer:
      "Also called a context-level DFD, it represents the entire system as a single process with interactions from external entities and data flows.",
  },
  {
    id: "70",
    topic: "Metrics",
    question: "What is a Function Point?",
    answer:
      "A metric to measure software functionality from the user’s perspective, based on inputs, outputs, user interactions, and files used by the system.",
  },
  {
    id: "71",
    topic: "Metrics",
    question: "What is the formula to Calculate the Cyclomatic Complexity?",
    answer:
      "Cyclomatic Complexity (C) = E - N + 2P, where E = number of edges, N = number of nodes, P = number of connected components (predicates).",
  },
  {
    id: "72",
    topic: "Metrics",
    question:
      "What is the Cyclomatic Complexity of a Module with 17 Edges and 13 Nodes?",
    answer: "Using the formula C = E - N + 2 → C = 17 - 13 + 2 = 6.",
  },
  {
    id: "73",
    topic: "Project Management",
    question: "What is the COCOMO Model?",
    answer:
      "COCOMO (Constructive Cost Model) is an estimation model that predicts software development effort and cost using inputs such as Object Points, Function Points, or Lines of Code.",
  },
  {
    id: "74",
    topic: "Project Management",
    question:
      "Define an Estimation of Software Development Effort for Organic Software in the COCOMO Model.",
    answer:
      "In the Basic COCOMO Model: Effort (PM) = 2.4 × (KLOC)^1.05 for Organic projects.",
  },
  {
    id: "75",
    topic: "Software Engineering",
    question: "What Activities Come Under Umbrella Activities?",
    answer:
      "Umbrella activities span across the SDLC and include: Project Tracking & Control, Risk Management, Quality Assurance, Technical Reviews, Measurement, Configuration Management, Reusability Management, and Documentation.",
  },
  {
    id: "76",
    topic: "SDLC",
    question: "Which SDLC Model is the Best?",
    answer:
      "No single model is best; it depends on project needs. Waterfall is good for fixed requirements, Agile is best for adaptability, Spiral for risk-heavy projects, and RAD for rapid delivery. The best choice aligns with project scope, risks, and goals.",
  },
  {
    id: "77",
    topic: "Modeling",
    question: "What is the Black Hole Concept in DFD?",
    answer:
      "A process that has input flows but no output flows, meaning data enters but never leaves. This indicates an incomplete or invalid process representation.",
  },
  {
    id: "78",
    topic: "Testing",
    question: "Which Testing is Used for Fault Simulation?",
    answer:
      "Mutation Testing is used for fault simulation. It deliberately injects small changes (mutations) into code to evaluate the effectiveness of test cases.",
  },
  {
    id: "79",
    topic: "Software Engineering",
    question: "Which Model is Used to Check Software Reliability?",
    answer:
      "The Rayleigh model is commonly used. It uses statistical distributions to project defect rates and reliability over time.",
  },
  {
    id: "80",
    topic: "Risk Management",
    question: "What is the Difference between Risk and Uncertainty?",
    answer:
      "Risk is measurable and can be managed with preventive plans. Uncertainty cannot be measured or predicted, making it impossible to prepare concrete plans.",
  },
  {
    id: "81",
    topic: "Process Maturity",
    question: "What is CMM?",
    answer:
      "CMM (Capability Maturity Model) defines five maturity levels of an organization’s software process: Level 1 - Initial, Level 2 - Repeatable, Level 3 - Defined, Level 4 - Managed, Level 5 - Optimizing.",
  },
  {
    id: "82",
    topic: "Software Engineering",
    question: "Why does software deteriorate as it evolves?",
    answer:
      "Software does not wear out physically but deteriorates due to multiple change requests introducing bugs, increased complexity, and compatibility issues over time.",
  },
  {
    id: "83",
    topic: "System Modeling",
    question:
      "What are the elements to be considered in System Model Construction?",
    answer:
      "Factors include: type and size of software, user needs, development team capability, risks, tools, techniques, and methods. Proper planning ensures development success.",
  },
  {
    id: "84",
    topic: "Maintenance",
    question: "Define Adaptive Maintenance.",
    answer:
      "Adaptive maintenance involves updating software to work with new platforms, operating systems, or hardware environments as customer needs change.",
  },
  {
    id: "85",
    topic: "Project Management",
    question: "Define WBS (Work Breakdown Structure).",
    answer:
      "WBS divides a large project into smaller, manageable tasks using a top-down approach. Each activity is recursively broken down until they become independent tasks.",
  },
  {
    id: "86",
    topic: "Project Management",
    question: "How to Find the Size of a Software Product?",
    answer:
      "Software size can be measured using: Lines of Code, Number of entities in ER diagrams, Total processes in DFDs, and Function Points.",
  },
  {
    id: "87",
    topic: "Concurrency",
    question: "What is Concurrency, and How to Achieve it?",
    answer:
      "Concurrency is the ability of a system to execute multiple tasks in overlapping time periods. Achieved using multithreading, multiprocessing, or asynchronous programming in languages like Java or C++.",
  },
  {
    id: "88",
    topic: "Software Design",
    question: "Why is Modularization important in Software Engineering?",
    answer:
      "Modularization divides code into smaller, independent modules. This improves readability, maintainability, reusability, and reduces complexity compared to monolithic designs.",
  },
  {
    id: "89",
    topic: "SDLC",
    question:
      "Which Process Model Removes Defects before Software gets into trouble?",
    answer:
      "Cleanroom Software Engineering emphasizes formal methods, reviews, and correctness proofs to remove defects before implementation, reducing reliance on debugging.",
  },
  {
    id: "90",
    topic: "Programming",
    question: "What is the Difference between an EXE and DLL?",
    answer:
      "An EXE is a standalone executable that runs in its own process. A DLL (Dynamic Link Library) is a shared library that requires a host process to execute and provides reusable functions.",
  },
];
