const prepContent = {
  aptitude: {
    title: "Aptitude & Logical Reasoning",
    description: "Master quantitative analysis, logical deduction, and verbal reasoning skills required for passing preliminary online assessment rounds.",
    notes: [
      {
        id: "apt-note-1",
        title: "Quantitative Aptitude: Time & Work",
        content: `
### Fundamentals of Time & Work
* **Work Done = Rate of Work × Time Taken** (W = R × T)
* If a person can complete a piece of work in *N* days, then the work done by that person in 1 day is **1/N**.
* Similarly, if a person's 1-day work is **1/N**, they will take **N** days to complete the entire work.
* If A is twice as good a workman as B, then:
  * Ratio of work done by A and B in same time = **2 : 1**.
  * Ratio of times taken by A and B to finish same work = **1 : 2**.

### Standard Formulas
1. **Combined Work Rates**: If A takes *X* days and B takes *Y* days, working together they take:
   $$\\text{Time Taken} = \\frac{X \\times Y}{X + Y} \\text{ days}$$
2. **Work Equivalence (Man-Days)**: If $M_1$ men can do $W_1$ work in $D_1$ days working $H_1$ hours per day, and $M_2$ men can do $W_2$ work in $D_2$ days working $H_2$ hours, then:
   $$\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}$$

### Typical Problem Patterns
* **Pipes & Cisterns**: Same concept as Time & Work. Inlet pipes have positive work rates ($+1/N$), while outlet/leak pipes have negative work rates ($-1/M$).
* **Alternative Days**: Find work done in a 2-day cycle (A on Day 1, B on Day 2), then scale up to the nearest multiple of work remaining.
        `
      },
      {
        id: "apt-note-2",
        title: "Logical Reasoning: Syllogisms & Venn Diagrams",
        content: `
### Syllogism Rules & Venn Representations
A syllogism is a form of logical argument where a conclusion is drawn from two or three given propositions (premises).

### Classification of Statements
1. **Universal Positive (All A are B)**: represented by a circle A completely inside circle B.
2. **Universal Negative (No A is B)**: represented by two completely disjoint circles A and B.
3. **Particular Positive (Some A are B)**: represented by overlapping circles A and B.
4. **Particular Negative (Some A are not B)**: represented by circle A having a portion that does not touch B.

### Tips for solving Syllogisms
* **Always draw Venn Diagrams**: Draw the **least overlapping** (standard) diagram first, then test alternative (maximal overlapping) diagrams.
* A conclusion is valid **only if** it holds true in **all possible** Venn diagrams.
* Watch out for **Either-Or cases**: Usually occurs when both conclusions are individually false, one is positive (Some/All) and one is negative (No/Some Not), and they share the same subject and predicate.
        `
      }
    ],
    quiz: [
      {
        id: "apt-q-1",
        question: "A can do a piece of work in 10 days and B can do the same work in 15 days. If they work together, how many days will they take to complete the work?",
        options: ["5 days", "6 days", "8 days", "7.5 days"],
        answerIndex: 1,
        explanation: "Using the formula: Time Taken = (X * Y) / (X + Y) = (10 * 15) / (10 + 15) = 150 / 25 = 6 days. Alternatively, assume total work is LCM(10, 15) = 30 units. Efficiency of A = 3 units/day, Efficiency of B = 2 units/day. Combined efficiency = 5 units/day. Total days = 30 / 5 = 6 days."
      },
      {
        id: "apt-q-2",
        question: "A pipe can fill a tank in 8 hours and another outlet pipe can empty it in 12 hours. If both pipes are opened simultaneously in an empty tank, how long will it take to fill it completely?",
        options: ["20 hours", "10 hours", "24 hours", "16 hours"],
        answerIndex: 2,
        explanation: "Inlet rate = +1/8 per hour. Outlet rate = -1/12 per hour. Combined rate = (1/8) - (1/12) = (3 - 2)/24 = 1/24. Thus, it will take 24 hours to fill the tank."
      },
      {
        id: "apt-q-3",
        question: "In a family, there are six members A, B, C, D, E, and F. B is the son of C but C is not the mother of B. A and C are a married couple. E is the brother of C. D is the daughter of A. F is the brother of B. Who is the mother of B?",
        options: ["D", "A", "F", "E"],
        answerIndex: 1,
        explanation: "B is the son of C. C is not the mother, so C must be the father. A and C are a married couple, so A must be the mother. Since B is C's son, A is B's mother."
      }
    ]
  },
  technical: {
    title: "Technical Subjects (CS Core)",
    description: "Deep dive into foundational Computer Science topics: Operating Systems, Database Management Systems, and Computer Networks.",
    notes: [
      {
        id: "tech-note-1",
        title: "DBMS: Normalization (1NF, 2NF, 3NF, BCNF)",
        content: `
### What is Normalization?
Normalization is a systematic process of organizing a database to reduce data redundancy (duplication) and eliminate insertion, update, and deletion anomalies.

### Normal Forms Cheat Sheet
1. **First Normal Form (1NF)**:
   * A relation is in 1NF if and only if all attribute values are **atomic** (single values, no arrays or composite attributes).
2. **Second Normal Form (2NF)**:
   * Must already be in **1NF**.
   * **No Partial Dependency**: No non-prime attribute (attributes not part of any candidate key) should be functionally dependent on a *part/proper subset* of a candidate key.
3. **Third Normal Form (3NF)**:
   * Must already be in **2NF**.
   * **No Transitive Dependency**: Non-prime attributes should not determine other non-prime attributes. Formally, for $X \\rightarrow Y$, either $X$ is a super key or $Y$ is a prime attribute.
4. **Boyce-Codd Normal Form (BCNF)**:
   * A stronger version of 3NF.
   * For every functional dependency $X \\rightarrow Y$, **X must be a super key**.
        `
      },
      {
        id: "tech-note-2",
        title: "Operating Systems: CPU Scheduling & Deadlocks",
        content: `
### CPU Scheduling Algorithms
Operating systems use scheduling to allocate the CPU to running processes:
* **First-Come, First-Served (FCFS)**: Non-preemptive, suffers from the Convoy Effect (short processes waiting behind long ones).
* **Shortest Job First (SJF)**: Gives optimal average waiting time, but can cause starvation of long processes.
* **Round Robin (RR)**: Preemptive, uses a time quantum. Prevents starvation, but performance depends heavily on the size of the time quantum.

### Deadlocks
A deadlock is a state where a set of processes are blocked because each process is holding a resource and waiting for another resource held by some other process.

#### The Four Coffman Conditions (Must all hold for deadlock):
1. **Mutual Exclusion**: At least one resource must be held in a non-shareable mode.
2. **Hold and Wait**: A process must hold at least one resource and be waiting to acquire additional resources held by others.
3. **No Preemption**: Resources cannot be forcibly taken from a process.
4. **Circular Wait**: A closed chain of processes exists such that each process holds resources needed by the next.

#### Deadlock Handling:
* **Prevention**: Design protocols that guarantee at least one Coffman condition is never met.
* **Avoidance**: Dynamically check resource allocation state (e.g., **Banker's Algorithm**).
* **Detection & Recovery**: Let deadlocks occur, detect them, and resolve them (terminating processes or preempting resources).
        `
      }
    ],
    quiz: [
      {
        id: "tech-q-1",
        question: "Which of the following is true for BCNF (Boyce-Codd Normal Form)?",
        options: [
          "It is weaker than 3NF",
          "For any functional dependency X -> Y, X must be a super key",
          "It allows partial dependencies on candidate keys",
          "It resolves multi-valued dependencies"
        ],
        answerIndex: 1,
        explanation: "By definition, a relation R is in BCNF if for every non-trivial functional dependency X -> Y, X is a superkey of R. BCNF is stricter than 3NF."
      },
      {
        id: "tech-q-2",
        question: "Which CPU scheduling algorithm can suffer from the Convoy Effect?",
        options: ["Round Robin", "Shortest Job First (SJF)", "First-Come First-Served (FCFS)", "Priority Scheduling"],
        answerIndex: 2,
        explanation: "FCFS can suffer from the convoy effect. If a CPU-bound process with a huge burst time arrives first, all subsequent interactive/I/O-bound processes are delayed in the ready queue, resulting in poor resource utilization."
      },
      {
        id: "tech-q-3",
        question: "Which of the following is NOT one of the four Coffman conditions required for a deadlock to occur?",
        options: ["Mutual Exclusion", "No Preemption", "Resource Preemption", "Hold and Wait"],
        answerIndex: 2,
        explanation: "The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. 'Resource Preemption' is actually a method to recover from deadlock, not a condition that causes it."
      }
    ]
  },
  hr: {
    title: "HR Interview & Behavioral Prep",
    description: "Ace your behavioral interviews, culture-fit rounds, and learn to answer complex questions using the STAR framework.",
    notes: [
      {
        id: "hr-note-1",
        title: "The STAR Interview Framework",
        content: `
### What is the STAR Method?
The **STAR** method is a structured manner of responding to behavioral-based interview questions (e.g., "Tell me about a time when...") by discussing the specific situation, task, action, and result of the situation you are describing.

* **S - Situation**: Set the scene. Give the context of the situation—what was happening, who was involved, and when did this occur? Keep this brief (15% of your answer).
* **T - Task**: Describe the challenge or responsibility. What needed to be done? What was the target or expectation? (15% of your answer).
* **A - Action**: Explain what *you* did. What steps did *you* take? How did you collaborate? Focus on your contributions using "I" instead of "We". This is the core (50% of your answer).
* **R - Result**: Share the outcome. What was achieved? What was the business impact? Use **quantifiable metrics** if possible (e.g., 'reduced latency by 20%', 'increased sales by 12%'). Mention what you learned (20% of your answer).
        `
      },
      {
        id: "hr-note-2",
        title: "Answering 'Tell Me About Yourself'",
        content: `
This is almost always the first question in any interview. It sets the tone for the entire conversation.

### The Present-Past-Future Formula
1. **Present**: Talk about your current role, recent accomplishments, and current focus area (e.g., final-year student, recent intern project).
2. **Past**: Briefly touch upon how you got there. Mention a relevant project, a coding contest, or past experiences that developed your core technical skills.
3. **Future**: Connect your aspirations directly to this job. Explain why you are excited about *this* role at *this* specific company and how it aligns with your career trajectory.

### Critical Tips
* Keep your answer between **90 to 120 seconds**.
* Do not just read your resume; tell a cohesive story.
* Tailor the skills you highlight to match the job description!
        `
      }
    ],
    chatbot: {
      botName: "Elevate HR Coach",
      initialGreeting: "Hello! I am your interactive HR Coach. I will help you practice and refine your answers to standard behavioral and cultural-fit interview questions. Let's do a mock interview. Ready? \n\nLet's start: **'Tell me about yourself and why you're interested in joining our company.'**",
      dialogs: [
        {
          triggerKeywords: ["myself", "introducing", "engineering", "graduated", "developer", "student", "rekha", "love coding", "i am", "intern"],
          response: "Excellent introduction! You highlighted your engineering/coding background well. Let's move to a behavioral scenario:\n\n**'Tell me about a time you faced a difficult technical challenge in a project. How did you approach it and what was the outcome?'** (Try to structure this using the STAR method!)"
        },
        {
          triggerKeywords: ["project", "challenge", "bug", "solved", "implemented", "react", "database", "api", "team", "error", "difficult", "latency", "star"],
          response: "Great use of details! Resolving complex challenges shows high problem-solving capability. Let's talk about teamwork:\n\n**'Can you describe a situation where you had a conflict or disagreement with a teammate or peer? How did you handle it to ensure the project succeeded?'**"
        },
        {
          triggerKeywords: ["conflict", "disagreement", "teammate", "agreed", "communication", "talked", "collaborated", "compromise", "peer", "member"],
          response: "Wonderful. Resolving conflicts maturely through communication is a key sign of strong emotional intelligence (EQ). \n\nHere is my final question for you today:\n\n**'Where do you see yourself in five years, and how does this role fit into that vision?'**"
        },
        {
          triggerKeywords: ["five years", "future", "growth", "senior", "lead", "architect", "manager", "learn", "long term"],
          response: "That's a very clear and realistic vision! It's great that you aim to deepen your technical expertise while taking on leadership responsibilities. \n\nYou've finished this mock round! You can type another answer to keep practicing or reset the chat to start over. Keep up the awesome preparation!"
        }
      ],
      defaultResponse: "That is a solid response! Can you elaborate on the **Actions** you personally took or the **Result** (with metrics, if possible) to make your answer even more compelling? Or type 'next' to proceed to the next question."
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { prepContent };
} else {
  window.prepContent = prepContent;
}
