const companyData = [
  {
    id: "comp-google",
    name: "Google",
    tagline: "Organize the world's information and make it universally accessible and useful.",
    logoColor: "#4285F4",
    difficulty: "Hard",
    eligibility: {
      degree: "B.E. / B.Tech / M.Tech / MS / Ph.D in Computer Science, IT, or related quantitative disciplines.",
      cgpa: "No strict cut-off, but 8.0+ CGPA is generally preferred to stand out in resume screening.",
      backlogs: "No active backlogs at the time of recruitment.",
      branches: "CS, IT, ECE, EEE, Math & Computing."
    },
    examPattern: {
      stagesCount: 5,
      stages: [
        "Resume Screening & Shortlisting",
        "Online Coding Challenge (1-2 OA questions on Google Forms/HackerEarth)",
        "Technical Phone Screen (1 Round - DSA & System Basics)",
        "Onsite Technical Interviews (3-4 Rounds - DSA, Complex Problems, System Design)",
        "Behavioral/Googley-ness Interview (1 Round - Leadership, Culture, Decision-making)"
      ],
      timeDuration: "OAs: 60-90 minutes | Technical interviews: 45 minutes each."
    },
    syllabus: [
      { category: "Algorithms", topics: ["Dynamic Programming (Advanced)", "Graph Theory (Dijkstra, DFS/BFS)", "Greedy Methods", "Sliding Window", "Binary Search"] },
      { category: "Data Structures", topics: ["Tries", "Segment Trees / Fenwick Trees", "Heaps/Priority Queues", "Hash Maps", "Graphs", "Trees (BST, AVL)"] },
      { category: "Other Core", topics: ["System Design (System Scalability, Databases, Caching)", "Googley-ness (Behavioral scenarios, conflict resolution)"] }
    ],
    tips: [
      "Explain your thought process: Google interviewers care as much about HOW you think as getting the correct code. Talk out loud.",
      "Optimize always: After offering a brute-force approach, immediately discuss how to optimize time and space complexity.",
      "Googley-ness matters: Show empathy, humility, collaborative spirit, and intellectual curiosity during behavioral rounds."
    ]
  },
  {
    id: "comp-amazon",
    name: "Amazon",
    tagline: "Earth's most customer-centric company.",
    logoColor: "#FF9900",
    difficulty: "Hard",
    eligibility: {
      degree: "B.E. / B.Tech / MCA / M.Tech in CS, IT, or circuit branches.",
      cgpa: "6.5+ CGPA or 65% throughout 10th, 12th, and graduation.",
      backlogs: "Zero active backlogs allowed.",
      branches: "All circuit branches (CS, IT, ECE, EEE) are eligible."
    },
    examPattern: {
      stagesCount: 4,
      stages: [
        "Online Assessment (2 Coding Questions + Work Style Simulation + Aptitude)",
        "Technical Interview Round 1 (Data Structures, Algorithms)",
        "Technical Interview Round 2 (DSA + System Design for Mid-level)",
        "Bar Raiser Round (Focus on Amazon Leadership Principles and technical deep dive)"
      ],
      timeDuration: "OA: 120 minutes | Interviews: 60 minutes each."
    },
    syllabus: [
      { category: "Algorithms", topics: ["String Manipulation", "Dynamic Programming", "Recursion & Backtracking", "Sorting & Searching"] },
      { category: "Data Structures", topics: ["Binary Trees & BST", "Linked Lists", "Arrays", "Stacks & Queues", "Heaps", "Graphs"] },
      { category: "Leadership Principles", topics: ["Customer Obsession", "Ownership", "Bias for Action", "Deliver Results", "Deep Dive", "Invent & Simplify"] }
    ],
    tips: [
      "Memorize the 16 Leadership Principles: Frame ALL your behavioral answers (STAR format) using these principles.",
      "Master Trees & Graphs: Amazon is notorious for asking BST, Binary Tree traversals, and Graph BFS/DFS questions.",
      "Write compilable code: In the OA, make sure your code passes edge cases (empty inputs, large values, bounds)."
    ]
  },
  {
    id: "comp-microsoft",
    name: "Microsoft",
    tagline: "Empower every person and organization on the planet to achieve more.",
    logoColor: "#00A4EF",
    difficulty: "Hard",
    eligibility: {
      degree: "B.Tech/M.Tech/MS in Computer Science or related engineering stream.",
      cgpa: "7.0+ CGPA or 70% in all levels (10th, 12th, Graduation).",
      backlogs: "No active backlogs allowed.",
      branches: "CS, IT, Software Engineering, ECE, and relevant domains."
    },
    examPattern: {
      stagesCount: 4,
      stages: [
        "Online Coding Round (3 Questions on Codility)",
        "Technical Round 1 (Coding & Debugging, OOP concepts)",
        "Technical Round 2 (Data Structures, System Design, OS fundamentals)",
        "AA Round (As-Appropriate / Hiring Manager Round - Technical + Cultural fit)"
      ],
      timeDuration: "OA: 110 minutes | Technical interviews: 45-60 minutes."
    },
    syllabus: [
      { category: "Algorithms", topics: ["Dynamic Programming", "Two Pointers", "Sorting & Binary Search", "Bit Manipulation"] },
      { category: "Data Structures", topics: ["Arrays & Matrix operations", "Linked Lists (very common)", "Binary Trees (LCA, View)", "Graphs", "Tries"] },
      { category: "CS Core Concepts", topics: ["Object-Oriented Programming (Polymorphism, Inheritance)", "Operating Systems (Threading, Process Synchronization)", "DBMS Basics"] }
    ],
    tips: [
      "Review Linked Lists and Arrays: Microsoft interviewers love to ask pointer-based questions like reversing sub-lists, cycle detections, etc.",
      "Understand OOPs inside-out: Be ready to explain OOP principles with real-life code examples.",
      "Think about edge cases: Microsoft values robust, error-free code that checks for null pointers and boundary conditions."
    ]
  },
  {
    id: "comp-tcs",
    name: "TCS (Ninja & Digital)",
    tagline: "Building on belief. Global leader in IT services, consulting & business solutions.",
    logoColor: "#1D5F8A",
    difficulty: "Medium",
    eligibility: {
      degree: "B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc (CS/IT/Electronics).",
      cgpa: "6.0+ CGPA or 60% throughout standard education (10th, 12th, Graduation).",
      backlogs: "Maximum 1 active backlog allowed at the time of appearing.",
      branches: "Open to all branches (including mechanical/civil, provided basic coding is cleared)."
    },
    examPattern: {
      stagesCount: 2,
      stages: [
        "TCS NQT National Qualifier Test (Integrated Test: Cognitive + Technical + Coding)",
        "Single Consolidated Interview (Technical Round + Managerial Round + HR Round)"
      ],
      timeDuration: "NQT Test: 166 minutes | Interview: 30-45 minutes."
    },
    syllabus: [
      { category: "Cognitive Skills", topics: ["Numerical Ability (Percentages, Profit/Loss, Time/Work, Speed)", "Verbal Ability (Grammar, Sentence Completion)", "Reasoning Ability (Coding-Decoding, Seating Arrangements)"] },
      { category: "Technical MCQ", topics: ["C, C++, Java Programming concepts", "Data Structures basics", "DBMS & SQL queries", "Software Engineering concepts"] },
      { category: "Hands-on Coding", topics: ["Basic Coding (1 Easy array/string, 1 Medium mathematical/logical question)"] }
    ],
    tips: [
      "Focus on the Cognitive section: Many candidates fail to clear NQT because of the high cut-off in Numerical & Analytical reasoning.",
      "Perfect your resume: Interviewers will ask questions directly from your projects. Be ready to explain your database tables and frontend.",
      "Know basic C/Java syntaxes: Common interview questions include 'difference between C and C++', 'What is a static variable?', etc."
    ]
  },
  {
    id: "comp-infosys",
    name: "Infosys",
    tagline: "Navigate your next. A global leader in next-generation digital services and consulting.",
    logoColor: "#007CC3",
    difficulty: "Medium",
    eligibility: {
      degree: "B.E./B.Tech/M.E./M.Tech/MCA/M.Sc.",
      cgpa: "6.0+ CGPA or 60% throughout. (Sometimes 6.5+ for Power Programmer).",
      backlogs: "Zero active backlogs.",
      branches: "All branches, circuit branches preferred."
    },
    examPattern: {
      stagesCount: 3,
      stages: [
        "Infosys Recruitment Test (System Engineer) OR HackwithInfy / InfyTQ (Specialist Programmer)",
        "Technical Interview",
        "HR Interview"
      ],
      timeDuration: "Test: 100 minutes | Interviews: 30 minutes each."
    },
    syllabus: [
      { category: "Aptitude & Verbal", topics: ["Mathematical Ability", "Logical Reasoning", "Pseudocode solving (crucial)", "Verbal Comprehension"] },
      { category: "Technical & Coding", topics: ["Hands-on Coding (Python/Java/C/C++)", "DBMS & SQL schemas", "OOP concepts"] },
      { category: "Web Basics", topics: ["HTML, CSS, JavaScript, SDLC processes"] }
    ],
    tips: [
      "Succeed in Pseudocode: Infosys tests contain an exclusive section on dry-running pseudocode to find loop outputs. Practice this.",
      "Know your final-year project inside out: You must be able to justify your role, architectural choices, and tech stacks used.",
      "Be flexible: Infosys works on multiple client technologies. Expressing a willingness to learn any technology/language is highly appreciated in HR."
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { companyData };
} else {
  window.companyData = companyData;
}
