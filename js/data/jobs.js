const jobListings = [
  {
    id: "job-1",
    title: "Software Engineer - Frontend (React/TS)",
    company: "Google",
    logoColor: "#4285F4",
    location: "Bangalore, India",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Entry (0-2 years)",
    salary: "₹18,00,000 - ₹28,00,000 / year",
    postedDate: "2 days ago",
    description: "Join the Google Cloud developer experience team and work on building high-performance developer tools, dashboards, and scalable web platforms using React, TypeScript, and modern browser APIs.",
    requirements: [
      "Bachelor's degree in Computer Science or equivalent practical experience.",
      "1+ years of experience with modern frontend frameworks, specifically React or Angular.",
      "Strong proficiency in JavaScript/TypeScript, CSS grid/flexbox, and web security fundamentals.",
      "Familiarity with data structures, algorithms, and modular design patterns."
    ],
    responsibilities: [
      "Collaborate with UX designers and product managers to build elegant, accessible web interfaces.",
      "Optimize web applications for maximum speed, scalability, and responsiveness.",
      "Write clean, maintainable, and thoroughly tested client-side code."
    ],
    tags: ["React", "TypeScript", "Google Cloud", "Web Performance"]
  },
  {
    id: "job-2",
    title: "Software Development Engineer (SDE-1)",
    company: "Amazon",
    logoColor: "#FF9900",
    location: "Hyderabad, India",
    type: "Full-time",
    workMode: "On-site",
    experience: "Entry (0-2 years)",
    salary: "₹16,00,000 - ₹24,00,000 / year",
    postedDate: "1 day ago",
    description: "Amazon is looking for a Software Development Engineer to join our Prime Video core streaming systems. You will build highly scalable distributed microservices that power digital video delivery globally.",
    requirements: [
      "Bachelor's/Master's degree in Computer Science or related fields.",
      "Solid understanding of Object-Oriented Programming (OOP) concepts and languages like Java, C++, or Go.",
      "Knowledge of database schemas, SQL, and NoSQL systems.",
      "Excellent problem-solving, debugging, and analytical skills."
    ],
    responsibilities: [
      "Design, implement, and support secure, scalable, and low-latency microservices.",
      "Analyze and solve complex system-level problems in a fast-paced environment.",
      "Participate in code reviews, design reviews, and operational excellence initiatives."
    ],
    tags: ["Java", "AWS", "Microservices", "System Design"]
  },
  {
    id: "job-3",
    title: "Software Engineer II - Backend",
    company: "Microsoft",
    logoColor: "#00A4EF",
    location: "Noida, India",
    type: "Full-time",
    workMode: "Remote",
    experience: "Mid (2-5 years)",
    salary: "₹22,00,000 - ₹34,00,000 / year",
    postedDate: "3 days ago",
    description: "We are seeking a backend SDE to help scale Microsoft Teams cloud infrastructure. You will work on low-latency streaming services, distributed caches, and cross-region synchronization strategies.",
    requirements: [
      "B.Tech/M.Tech in CS or equivalent.",
      "3+ years of experience building scalable backend platforms in C#, Java, or Rust.",
      "Deep understanding of distributed consensus protocols, Redis, or Kafka.",
      "Experience deploying and operating applications on Azure or AWS."
    ],
    responsibilities: [
      "Architect and code scalable cloud-native backend services.",
      "Drive performance profiling, memory leak detection, and load testing.",
      "Mentor junior team members and champion clean coding practices."
    ],
    tags: ["C#", "Azure", "Distributed Systems", "Redis"]
  },
  {
    id: "job-4",
    title: "Systems Engineer (TCS Ninja/Digital)",
    company: "TCS",
    logoColor: "#1D5F8A",
    location: "Chennai, India",
    type: "Full-time",
    workMode: "On-site",
    experience: "Freshers (0 years)",
    salary: "₹3,60,000 - ₹7,00,000 / year",
    postedDate: "5 days ago",
    description: "TCS is recruiting fresh engineering and science graduates for foundational engineering roles across banking, retail, and manufacturing client delivery systems.",
    requirements: [
      "B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc from graduating batch.",
      "Minimum 60% or 6 CGPA across 10th, 12th, and Graduation.",
      "Basic understanding of any programming language (C, C++, Java, Python).",
      "Good communication and team-player skills."
    ],
    responsibilities: [
      "Understand client requirements and assist in translating them into technical designs.",
      "Write, test, and document code modules based on technical specifications.",
      "Provide support and maintenance for live production applications."
    ],
    tags: ["Java", "SQL", "C++", "Freshers", "TCS Digital"]
  },
  {
    id: "job-5",
    title: "Systems Associate / Power Programmer",
    company: "Infosys",
    logoColor: "#007CC3",
    location: "Pune, India",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Freshers (0 years)",
    salary: "₹4,20,000 - ₹9,50,000 / year",
    postedDate: "1 week ago",
    description: "Infosys is looking for high-caliber coders for the Power Programmer and Systems Associate roles, focusing on full-stack application development, cloud migration, and advanced analytics pipelines.",
    requirements: [
      "B.E./B.Tech/MCA/M.Sc degree in Computer Science, IT, or Electronics.",
      "Strong coding proficiency in one or more languages: Python, Java, JavaScript.",
      "Familiarity with databases (SQL/NoSQL) and basic web frameworks.",
      "Candidate must clear Infosys InfyTQ or HackwithInfy challenges."
    ],
    responsibilities: [
      "Develop rapid prototypes and full-scale features under expert guidance.",
      "Engage in continuous learning modules including cloud certifications.",
      "Collaborate across international scrum teams to deliver project sprints."
    ],
    tags: ["Python", "JavaScript", "SQL", "Bootcamp"]
  },
  {
    id: "job-6",
    title: "SDE Internship (Summer 2026)",
    company: "Amazon",
    logoColor: "#FF9900",
    location: "Bangalore, India",
    type: "Internship",
    workMode: "On-site",
    experience: "Students (Pref. 3rd/4th year)",
    salary: "₹80,000 / month",
    postedDate: "Yesterday",
    description: "Amazon SDE internships offer a unique opportunity to build real solutions for our customers. You will work side-by-side with full-time engineers on a defined 10-12 week project.",
    requirements: [
      "Currently enrolled in a Bachelor's or Master's degree in CS, Computer Engineering, or related technical discipline.",
      "Proficient in Java, C++, or Python.",
      "Solid knowledge of computer science fundamentals: DSA, OOPs, databases.",
      "Graduating in late 2026 or 2027."
    ],
    responsibilities: [
      "Design, implement, and test an independent software component for production systems.",
      "Present project designs and deliverable results to engineering leadership.",
      "Write modular, self-documenting code with comprehensive unit tests."
    ],
    tags: ["Internship", "C++", "Java", "DSA"]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { jobListings };
} else {
  window.jobListings = jobListings;
}
