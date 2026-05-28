/**
 * Career Launchpad - Core Application Controller
 * Handles Routing, LocalStorage State Management, and Multi-Module Component Logic
 */

class AppController {
  constructor() {
    // 1. Initial State Definition
    this.state = {
      jobs: [],             // All jobs (preloaded + custom)
      dsaProblems: [],      // All DSA problems (preloaded + custom)
      appliedJobs: [],      // Mock applications submitted by student
      dsaProgress: {},      // Problem ID -> { solved, revision, note }
      quizScores: {},       // Category -> high score
      todoList: {
        resume: true,       // Created by default
        dsaCount: 0,
        quizTaken: false,
        applied: false
      },
      currentPrepCategory: 'aptitude',
      currentQuizState: {
        active: false,
        questionIndex: 0,
        selectedOption: null,
        isAnswered: false,
        score: 0
      },
      chatMessages: []
    };

    // Bind event handlers
    this.init();
  }

  // 2. Setup and Storage Sync
  init() {
    this.syncStorage();
    this.setupViewRouter();
    this.renderDashboard();
    this.renderJobListings();
    this.renderPrepCategory();
    this.renderDsaTracker();
    this.renderCompanyHub();
    this.renderRecruiterPanel();
    this.setupNotificationSystem();
  }

  syncStorage() {
    // Sync Jobs Data
    const storedJobs = localStorage.getItem('cl_custom_jobs');
    const customJobs = storedJobs ? JSON.parse(storedJobs) : [];
    // Combine preloaded from window.jobListings (defined in jobs.js) and custom ones
    this.state.jobs = [...(window.jobListings || []), ...customJobs];

    // Sync DSA Problems
    const storedDsa = localStorage.getItem('cl_custom_dsa');
    const customDsa = storedDsa ? JSON.parse(storedDsa) : [];
    this.state.dsaProblems = [...(window.dsaProblems || []), ...customDsa];

    // Sync Applications
    const storedApps = localStorage.getItem('cl_applications');
    this.state.appliedJobs = storedApps ? JSON.parse(storedApps) : [];

    // Sync DSA Progress
    const storedDsaProgress = localStorage.getItem('cl_dsa_progress');
    this.state.dsaProgress = storedDsaProgress ? JSON.parse(storedDsaProgress) : {};

    // Sync Quiz Scores
    const storedScores = localStorage.getItem('cl_quiz_scores');
    this.state.quizScores = storedScores ? JSON.parse(storedScores) : {};

    // Sync HR chatbot
    const storedChat = localStorage.getItem('cl_hr_chat');
    this.state.chatMessages = storedChat ? JSON.parse(storedChat) : [
      { sender: 'bot', text: window.prepContent?.hr?.chatbot?.initialGreeting || "Hi, I am your HR coach." }
    ];
  }

  saveCustomJobs(customJobs) {
    localStorage.setItem('cl_custom_jobs', JSON.stringify(customJobs));
    this.syncStorage();
    this.renderJobListings();
    this.renderDashboard();
  }

  saveCustomDsa(customDsa) {
    localStorage.setItem('cl_custom_dsa', JSON.stringify(customDsa));
    this.syncStorage();
    this.renderDsaTracker();
    this.renderDashboard();
  }

  saveApplications() {
    localStorage.setItem('cl_applications', JSON.stringify(this.state.appliedJobs));
    this.renderJobListings();
    this.renderRecruiterPanel();
    this.renderDashboard();
  }

  saveDsaProgress() {
    localStorage.setItem('cl_dsa_progress', JSON.stringify(this.state.dsaProgress));
    this.renderDsaTracker();
    this.renderDashboard();
  }

  saveQuizScores() {
    localStorage.setItem('cl_quiz_scores', JSON.stringify(this.state.quizScores));
    this.renderDashboard();
  }

  saveChatMessages() {
    localStorage.setItem('cl_hr_chat', JSON.stringify(this.state.chatMessages));
  }

  // Reset progress helper
  resetProgress() {
    if (confirm("Are you sure you want to reset all your preparation progress, solved questions, quiz high-scores, and job applications? This cannot be undone.")) {
      localStorage.removeItem('cl_custom_jobs');
      localStorage.removeItem('cl_custom_dsa');
      localStorage.removeItem('cl_applications');
      localStorage.removeItem('cl_dsa_progress');
      localStorage.removeItem('cl_quiz_scores');
      localStorage.removeItem('cl_hr_chat');
      
      this.init();
      alert("All progress has been reset successfully!");
    }
  }

  // 3. Client Side Navigation (SPA)
  setupViewRouter() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetView = link.getAttribute('data-view');
        this.switchView(targetView);
      });
    });
  }

  switchView(viewId) {
    // Hide all views, display the selected one
    const views = document.querySelectorAll('.content-view');
    views.forEach(v => v.classList.remove('active-view'));
    
    const activeView = document.getElementById(viewId);
    if (activeView) {
      activeView.classList.add('active-view');
    }

    // Toggle nav active state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      if (link.getAttribute('data-view') === viewId) {
        link.classList.add('active');
        // Update header heading
        const headingText = link.querySelector('span').innerText;
        document.getElementById('page-title-heading').innerText = headingText;
      } else {
        link.classList.remove('active');
      }
    });

    // Handle special view initializations
    if (viewId === 'view-dashboard') this.renderDashboard();
    if (viewId === 'view-jobs') this.renderJobListings();
    if (viewId === 'view-prep') this.renderPrepCategory();
    if (viewId === 'view-dsa') this.renderDsaTracker();
    if (viewId === 'view-companies') this.renderCompanyHub();
    if (viewId === 'view-recruiter') this.renderRecruiterPanel();

    // Scroll main panel to top
    document.querySelector('.main-content').scrollTop = 0;
  }

  // 4. RENDERING DASHBOARD PANEL
  renderDashboard() {
    // Solve stats calculation
    const totalDsa = this.state.dsaProblems.length;
    let solvedCount = 0;
    let revisionCount = 0;
    
    Object.keys(this.state.dsaProgress).forEach(id => {
      if (this.state.dsaProgress[id].solved) solvedCount++;
      if (this.state.dsaProgress[id].revision) revisionCount++;
    });

    // Update stat numbers
    document.getElementById('stat-dsa-count').innerText = `${solvedCount} / ${totalDsa}`;
    document.getElementById('stat-applied-count').innerText = this.state.appliedJobs.length;
    document.getElementById('stat-revision-count').innerText = revisionCount;

    // Calculate quiz average score
    const scoreVals = Object.values(this.state.quizScores);
    const avgScore = scoreVals.length > 0 ? Math.round(scoreVals.reduce((a, b) => a + b, 0) / scoreVals.length) : 0;
    document.getElementById('stat-quiz-score').innerText = `${avgScore}%`;

    // Render Circular Progress Bar
    const percentSolved = totalDsa > 0 ? Math.round((solvedCount / totalDsa) * 100) : 0;
    document.getElementById('dsa-progress-percent').innerText = `${percentSolved}%`;
    const circle = document.getElementById('dsa-progress-circle');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentSolved / 100) * circumference;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = offset;

    // Update To-Do checkboxes
    const dsaCheck = document.getElementById('todo-dsa-check');
    if (solvedCount >= 10) {
      dsaCheck.className = "fa-regular fa-square-check";
      dsaCheck.style.color = "var(--success)";
    } else {
      dsaCheck.className = "fa-regular fa-square";
      dsaCheck.style.color = "inherit";
    }

    const quizCheck = document.getElementById('todo-quiz-check');
    if (scoreVals.length > 0) {
      quizCheck.className = "fa-regular fa-square-check";
      quizCheck.style.color = "var(--success)";
    } else {
      quizCheck.className = "fa-regular fa-square";
      quizCheck.style.color = "inherit";
    }

    const applyCheck = document.getElementById('todo-apply-check');
    if (this.state.appliedJobs.length >= 1) {
      applyCheck.className = "fa-regular fa-square-check";
      applyCheck.style.color = "var(--success)";
    } else {
      applyCheck.className = "fa-regular fa-square";
      applyCheck.style.color = "inherit";
    }

    // Load 3 Recommended Jobs on Dashboard
    const container = document.getElementById('dashboard-jobs-container');
    container.innerHTML = '';
    
    // Select first 3 jobs
    const dashboardJobs = this.state.jobs.slice(0, 3);
    dashboardJobs.forEach(job => {
      const isApplied = this.state.appliedJobs.some(app => app.jobId === job.id);
      
      const jobEl = document.createElement('div');
      jobEl.className = 'job-card card';
      jobEl.innerHTML = `
        <div class="job-main-info">
          <div class="company-logo-avatar" style="background-color: ${job.logoColor || '#18181b'}">
            ${job.company ? job.company.charAt(0) : 'J'}
          </div>
          <div class="job-details-text">
            <h3>${job.title}</h3>
            <div class="job-meta-line">
              <span class="job-meta-item"><i class="fa-solid fa-building"></i> ${job.company}</span>
              <span class="job-meta-item"><i class="fa-solid fa-map-marker-alt"></i> ${job.location}</span>
              <span class="job-meta-item"><i class="fa-solid fa-house-laptop"></i> ${job.workMode}</span>
            </div>
          </div>
        </div>
        <div class="job-action-side">
          <span class="job-salary-display">${job.salary}</span>
          ${isApplied 
            ? `<span class="badge badge-easy"><i class="fa-solid fa-check"></i> Applied</span>`
            : `<button class="btn btn-secondary" onclick="appController.openJobDetails('${job.id}')">View & Apply</button>`
          }
        </div>
      `;
      container.appendChild(jobEl);
    });
  }

  // 5. RENDERING JOB BOARD OPENINGS & KANBAN TRACKER
  renderJobListings() {
    const listingsContainer = document.getElementById('job-portal-listings-container');
    listingsContainer.innerHTML = '';

    const query = document.getElementById('job-search-input').value.toLowerCase();
    const typeFilter = document.getElementById('job-filter-type').value;
    const modeFilter = document.getElementById('job-filter-workmode').value;

    const filtered = this.state.jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(query) || 
                            job.company.toLowerCase().includes(query) || 
                            job.description.toLowerCase().includes(query) ||
                            job.tags.some(tag => tag.toLowerCase().includes(query));
      
      const matchesType = typeFilter === 'All' || job.type === typeFilter;
      const matchesMode = modeFilter === 'All' || job.workMode === modeFilter;

      return matchesSearch && matchesType && matchesMode;
    });

    if (filtered.length === 0) {
      listingsContainer.innerHTML = `
        <div class="card" style="text-align: center; padding: 40px; color: var(--text-secondary);">
          <i class="fa-solid fa-face-frown" style="font-size: 2.5rem; margin-bottom: 12px; color: var(--text-muted);"></i>
          <h3>No matching job roles found</h3>
          <p style="margin-top: 8px;">Try adjusting your keyword searches or clearing the drop-down filters.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(job => {
      const isApplied = this.state.appliedJobs.some(app => app.jobId === job.id);
      
      const card = document.createElement('div');
      card.className = 'job-card card';
      card.innerHTML = `
        <div class="job-main-info">
          <div class="company-logo-avatar" style="background-color: ${job.logoColor || '#18181b'}">
            ${job.company.charAt(0)}
          </div>
          <div class="job-details-text">
            <h3>${job.title}</h3>
            <div class="job-meta-line">
              <span class="job-meta-item"><i class="fa-solid fa-building"></i> <strong>${job.company}</strong></span>
              <span class="job-meta-item"><i class="fa-solid fa-map-marker-alt"></i> ${job.location}</span>
              <span class="job-meta-item"><i class="fa-solid fa-clock"></i> ${job.type}</span>
              <span class="job-meta-item"><i class="fa-solid fa-house-laptop"></i> ${job.workMode}</span>
              <span class="job-meta-item"><i class="fa-solid fa-graduation-cap"></i> ${job.experience}</span>
            </div>
            <div class="job-tags-row">
              ${job.tags.map(tag => `<span class="badge badge-outline">${tag}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="job-action-side">
          <span class="job-salary-display">${job.salary}</span>
          ${isApplied 
            ? `<span class="badge badge-easy" style="padding: 8px 14px;"><i class="fa-solid fa-square-check"></i> Applied</span>`
            : `<button class="btn btn-primary" onclick="appController.openJobDetails('${job.id}')">View Details</button>`
          }
        </div>
      `;
      listingsContainer.appendChild(card);
    });

    // Populate Applied Tracker Boards
    this.renderKanbanTracker();
  }

  toggleJobPortalTab(tabName) {
    const listPanel = document.getElementById('job-portal-listings-panel');
    const trackerPanel = document.getElementById('job-portal-tracker-panel');
    const listTab = document.getElementById('tab-job-listings');
    const trackerTab = document.getElementById('tab-job-tracker');

    if (tabName === 'listings') {
      listPanel.style.display = 'block';
      trackerPanel.style.display = 'none';
      listTab.classList.add('active');
      trackerTab.classList.remove('active');
    } else {
      listPanel.style.display = 'none';
      trackerPanel.style.display = 'block';
      listTab.classList.remove('active');
      trackerTab.classList.add('active');
      this.renderKanbanTracker();
    }
  }

  renderKanbanTracker() {
    const statuses = ["Applied", "Under Review", "Interviewing", "Offered"];
    
    // Set total indicator count
    document.getElementById('job-tracker-badge').innerText = this.state.appliedJobs.length;

    statuses.forEach(status => {
      const containerId = status === "Under Review" ? "tracker-list-Review" : `tracker-list-${status}`;
      const badgeId = status === "Under Review" ? "count-Review" : `count-${status}`;
      
      const listContainer = document.getElementById(containerId);
      if (!listContainer) return;
      
      listContainer.innerHTML = '';
      
      const matchedApps = this.state.appliedJobs.filter(app => app.status === status);
      document.getElementById(badgeId).innerText = matchedApps.length;

      if (matchedApps.length === 0) {
        listContainer.innerHTML = `
          <div style="text-align:center; padding:24px 0; color:var(--text-muted); font-size:0.8rem; border: 1px dashed rgba(255,255,255,0.02); border-radius:6px;">
            No applications
          </div>
        `;
        return;
      }

      matchedApps.forEach(app => {
        const job = this.state.jobs.find(j => j.id === app.jobId);
        if (!job) return;

        const card = document.createElement('div');
        card.className = 'tracker-card';
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:6px;">
            <strong style="font-size:0.85rem; color:var(--text-primary); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:80%;">${job.title}</strong>
            <span class="company-logo-badge" style="background-color: ${job.logoColor || '#333'}; width:18px; height:18px; font-size:0.55rem; border-radius:3px;">
              ${job.company.charAt(0)}
            </span>
          </div>
          <span style="font-size:0.75rem; color:var(--text-secondary); display:block;">${job.company}</span>
          <span style="font-size:0.7rem; color:var(--text-muted); display:block; margin-top:8px;">Applied: ${app.appliedDate}</span>
        `;
        
        card.addEventListener('click', () => {
          this.openJobDetails(job.id);
        });

        listContainer.appendChild(card);
      });
    });
  }

  filterJobs() {
    this.renderJobListings();
  }

  // Open Detailed Job Overlay
  openJobDetails(jobId) {
    const job = this.state.jobs.find(j => j.id === jobId);
    if (!job) return;

    document.getElementById('detail-modal-logo').innerText = job.company.charAt(0);
    document.getElementById('detail-modal-logo').style.backgroundColor = job.logoColor || '#18181b';
    document.getElementById('detail-modal-company').innerText = job.company;
    document.getElementById('detail-modal-title').innerText = job.title;
    document.getElementById('detail-modal-location').innerHTML = `<i class="fa-solid fa-map-marker-alt"></i> ${job.location}`;
    document.getElementById('detail-modal-type').innerHTML = `<i class="fa-solid fa-clock"></i> ${job.type}`;
    document.getElementById('detail-modal-workmode').innerHTML = `<i class="fa-solid fa-house-laptop"></i> ${job.workMode}`;
    document.getElementById('detail-modal-salary').innerText = job.salary;
    document.getElementById('detail-modal-desc').innerText = job.description;

    const reqContainer = document.getElementById('detail-modal-requirements');
    reqContainer.innerHTML = '';
    job.requirements.forEach(req => {
      const li = document.createElement('li');
      li.innerText = req;
      reqContainer.appendChild(li);
    });

    const isApplied = this.state.appliedJobs.some(app => app.jobId === job.id);
    const applyBtn = document.getElementById('detail-modal-apply-btn');
    if (isApplied) {
      applyBtn.className = "btn btn-secondary";
      applyBtn.innerText = "Already Applied";
      applyBtn.disabled = true;
    } else {
      applyBtn.className = "btn btn-primary";
      applyBtn.innerText = "Apply Now";
      applyBtn.disabled = false;
      applyBtn.onclick = () => {
        this.closeModal('modal-job-details');
        this.openApplyPortal(job.id);
      };
    }

    this.openModal('modal-job-details');
  }

  openApplyPortal(jobId) {
    const job = this.state.jobs.find(j => j.id === jobId);
    if (!job) return;

    document.getElementById('apply-job-id').value = job.id;
    document.getElementById('apply-modal-job-title').innerText = job.title;
    document.getElementById('apply-modal-company-name').innerText = job.company;

    this.openModal('modal-job-apply');
  }

  handleApplySubmit(event) {
    event.preventDefault();
    const jobId = document.getElementById('apply-job-id').value;
    const name = document.getElementById('apply-name').value;
    const email = document.getElementById('apply-email').value;
    const gradYear = document.getElementById('apply-grad-year').value;
    const cgpa = parseFloat(document.getElementById('apply-cgpa').value);
    const cover = document.getElementById('apply-cover-letter').value;

    const date = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

    const newApp = {
      id: `app-${Date.now()}`,
      jobId,
      name,
      email,
      gradYear,
      cgpa,
      coverLetter: cover,
      status: "Applied",
      appliedDate: date
    };

    this.state.appliedJobs.push(newApp);
    this.saveApplications();
    this.closeModal('modal-job-apply');

    // Create custom notification message
    const targetJob = this.state.jobs.find(j => j.id === jobId);
    this.triggerNotification(`Mock Application submitted successfully for ${targetJob.title} at ${targetJob.company}!`);
    
    // Switch to status board tab to let user see
    this.toggleJobPortalTab('tracker');
  }

  // 6. RENDERING PREPARATION ZONE (NOTES & INTERACTIVE QUIZZES / HR BOT)
  switchPrepCategory(category) {
    this.state.currentPrepCategory = category;

    // Toggle Tab classes
    const tabs = document.querySelectorAll('[data-prep]');
    tabs.forEach(tab => {
      if (tab.getAttribute('data-prep') === category) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    this.renderPrepCategory();
  }

  renderPrepCategory() {
    const cat = this.state.currentPrepCategory;
    const catData = window.prepContent[cat];
    if (!catData) return;

    // 1. Render Subject Notes
    document.getElementById('prep-notes-title').innerHTML = `<i class="fa-solid fa-book-open"></i> ${catData.title} Study Notes`;
    
    const notesContainer = document.getElementById('prep-notes-container');
    notesContainer.innerHTML = '';

    catData.notes.forEach(note => {
      const block = document.createElement('div');
      block.className = 'note-section-block';
      
      // Perform primitive markdown translations for rendering code/lists beautifully
      let parsedContent = note.content
        .replace(/### (.*)/g, '<h4 style="margin:16px 0 8px 0; color:var(--text-primary); font-family:var(--font-heading);">$1</h4>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\* (.*)/g, '<li style="margin-left:20px; list-style-type:disc; color:var(--text-secondary);">$1</li>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        // Pre-formatted code blocks
        .replace(/```javascript([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
        .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
        // Math representation equations cleanups
        .replace(/\\\text{([^}]+)}/g, '$1')
        .replace(/\\times/g, '&times;')
        .replace(/\\frac{([^}]+)}{([^}]+)}/g, '($1 / $2)')
        .replace(/\$\$([\s\S]*?)\$\$/g, '<div style="text-align:center; padding:10px; font-weight:600; color:var(--primary-color);">$1</div>');

      block.innerHTML = `
        <h3>${note.title}</h3>
        <div>${parsedContent}</div>
      `;
      notesContainer.appendChild(block);
    });

    // Reset notes viewport position
    notesContainer.scrollTop = 0;

    // 2. Toggle Quiz vs Chatbot sidebar
    const quizCard = document.getElementById('prep-interactive-card');
    const chatCard = document.getElementById('prep-chatbot-card');

    if (cat === 'hr') {
      quizCard.style.display = 'none';
      chatCard.style.display = 'flex';
      this.renderHRChatbot();
    } else {
      quizCard.style.display = 'block';
      chatCard.style.display = 'none';
      this.initQuiz(cat);
    }
  }

  // Interactive Quiz Logic
  initQuiz(category) {
    const quizData = window.prepContent[category].quiz;
    this.state.currentQuizState = {
      active: true,
      category: category,
      questionIndex: 0,
      selectedOption: null,
      isAnswered: false,
      score: 0
    };

    // Set quiz header score display
    const cachedScore = this.state.quizScores[category] || 0;
    document.getElementById('quiz-score-badge').innerText = `Best: ${cachedScore}%`;
    document.getElementById('quiz-title-head').innerHTML = `<i class="fa-solid fa-circle-question"></i> ${window.prepContent[category].title} Quiz`;

    this.renderQuizQuestion();
  }

  renderQuizQuestion() {
    const qState = this.state.currentQuizState;
    const questions = window.prepContent[qState.category].quiz;
    const currentQ = questions[qState.questionIndex];
    
    const body = document.getElementById('quiz-interactive-body');
    body.innerHTML = '';

    if (!currentQ) {
      // Quiz Finished!
      const totalQuestions = questions.length;
      const scorePercent = Math.round((qState.score / totalQuestions) * 100);
      
      // Update Highscore
      const prevBest = this.state.quizScores[qState.category] || 0;
      if (scorePercent > prevBest) {
        this.state.quizScores[qState.category] = scorePercent;
        this.saveQuizScores();
        document.getElementById('quiz-score-badge').innerText = `Best: ${scorePercent}%`;
      }

      body.innerHTML = `
        <div style="text-align: center; padding: 24px 12px;">
          <div style="width:72px; height:72px; border-radius:50%; background:rgba(16,185,129,0.1); color:var(--success); display:flex; align-items:center; justify-content:center; margin:0 auto 16px auto; font-size:2rem;">
            <i class="fa-solid fa-medal"></i>
          </div>
          <h4 style="font-family:var(--font-heading); font-size:1.3rem; margin-bottom:8px;">Quiz Completed!</h4>
          <p style="color:var(--text-secondary); margin-bottom:16px;">You scored <strong>${qState.score} out of ${totalQuestions}</strong> correct answers (${scorePercent}%).</p>
          <button class="btn btn-primary" onclick="appController.initQuiz('${qState.category}')">
            Retake Quiz <i class="fa-solid fa-rotate-right"></i>
          </button>
        </div>
      `;
      return;
    }

    const questionNumText = `Question ${qState.questionIndex + 1} of ${questions.length}`;
    
    const content = document.createElement('div');
    content.innerHTML = `
      <span class="quiz-question-number">${questionNumText}</span>
      <h4 class="quiz-question-text">${currentQ.question}</h4>
      <div class="quiz-options-list">
        ${currentQ.options.map((opt, i) => `
          <button class="quiz-option-btn" data-opt-idx="${i}" onclick="appController.selectQuizOption(${i})">
            ${opt}
          </button>
        `).join('')}
      </div>
      
      <div id="quiz-explanation-placeholder"></div>

      <div class="quiz-footer">
        <span style="font-size:0.8rem; color:var(--text-muted);"><i class="fa-solid fa-check-double"></i> Select best response</span>
        ${qState.isAnswered 
          ? `<button class="btn btn-primary" onclick="appController.nextQuizQuestion()">Next <i class="fa-solid fa-arrow-right"></i></button>`
          : `<button class="btn btn-primary" id="submit-quiz-ans-btn" disabled onclick="appController.submitQuizAnswer()">Submit Answer</button>`
        }
      </div>
    `;
    body.appendChild(content);
  }

  selectQuizOption(idx) {
    if (this.state.currentQuizState.isAnswered) return;

    this.state.currentQuizState.selectedOption = idx;

    // Reset styles
    const btns = document.querySelectorAll('.quiz-option-btn');
    btns.forEach(btn => {
      if (parseInt(btn.getAttribute('data-opt-idx')) === idx) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    document.getElementById('submit-quiz-ans-btn').disabled = false;
  }

  submitQuizAnswer() {
    const qState = this.state.currentQuizState;
    if (qState.isAnswered || qState.selectedOption === null) return;

    qState.isAnswered = true;
    const questions = window.prepContent[qState.category].quiz;
    const currentQ = questions[qState.questionIndex];
    const isCorrect = qState.selectedOption === currentQ.answerIndex;

    if (isCorrect) {
      qState.score++;
    }

    // Highlight Correct / Wrong Options
    const btns = document.querySelectorAll('.quiz-option-btn');
    btns.forEach(btn => {
      const idx = parseInt(btn.getAttribute('data-opt-idx'));
      if (idx === currentQ.answerIndex) {
        btn.classList.add('correct-reveal');
      } else if (idx === qState.selectedOption && !isCorrect) {
        btn.classList.add('wrong-reveal');
      }
      btn.disabled = true;
    });

    // Show explanation box
    const expPlaceholder = document.getElementById('quiz-explanation-placeholder');
    expPlaceholder.innerHTML = `
      <div class="quiz-explanation-box">
        <strong style="color: ${isCorrect ? 'var(--success)' : 'var(--danger)'}; display:block; margin-bottom:4px;">
          ${isCorrect ? '<i class="fa-solid fa-check"></i> Correct!' : '<i class="fa-solid fa-times"></i> Incorrect'}
        </strong>
        ${currentQ.explanation}
      </div>
    `;

    // Swap submit btn to Next btn in the UI footer
    const footer = document.querySelector('.quiz-footer');
    footer.lastElementChild.outerHTML = `<button class="btn btn-primary" onclick="appController.nextQuizQuestion()">Next <i class="fa-solid fa-arrow-right"></i></button>`;
  }

  nextQuizQuestion() {
    this.state.currentQuizState.questionIndex++;
    this.state.currentQuizState.selectedOption = null;
    this.state.currentQuizState.isAnswered = false;
    this.renderQuizQuestion();
  }

  // HR Mock Chatbot System
  renderHRChatbot() {
    const container = document.getElementById('chatbot-messages-container');
    container.innerHTML = '';

    this.state.chatMessages.forEach(msg => {
      const msgEl = document.createElement('div');
      msgEl.className = msg.sender === 'user' ? 'chat-msg chat-msg-user' : 'chat-msg chat-msg-bot';
      msgEl.innerText = msg.text;
      container.appendChild(msgEl);
    });

    // Auto Scroll to bottom
    container.scrollTop = container.scrollHeight;
  }

  sendChatMessage() {
    const input = document.getElementById('chatbot-text-input');
    const txt = input.value.trim();
    if (!txt) return;

    // Save user response
    this.state.chatMessages.push({ sender: 'user', text: txt });
    input.value = '';
    this.renderHRChatbot();
    this.saveChatMessages();

    // Trigger mock typing effect
    const container = document.getElementById('chatbot-messages-container');
    const typingBubble = document.createElement('div');
    typingBubble.className = 'chat-msg chat-msg-bot';
    typingBubble.innerHTML = `<i class="fa-solid fa-ellipsis fa-bounce"></i> Coach is typing...`;
    container.appendChild(typingBubble);
    container.scrollTop = container.scrollHeight;

    setTimeout(() => {
      // Remove typing bubble
      typingBubble.remove();

      // Formulate smart dynamic reply based on keywords
      const hrData = window.prepContent.hr.chatbot;
      let replyText = hrData.defaultResponse;

      const lowerTxt = txt.toLowerCase();
      // Match keywords in dialogues array
      for (const diag of hrData.dialogs) {
        const matched = diag.triggerKeywords.some(kw => lowerTxt.includes(kw));
        if (matched) {
          replyText = diag.response;
          break;
        }
      }

      this.state.chatMessages.push({ sender: 'bot', text: replyText });
      this.renderHRChatbot();
      this.saveChatMessages();
    }, 1200);
  }

  // 7. RENDERING DEDICATED DSA SHEET TRACKER TABLE
  renderDsaTracker() {
    const tbody = document.getElementById('dsa-sheet-table-body');
    tbody.innerHTML = '';

    const query = document.getElementById('dsa-search-input').value.toLowerCase();
    const topicFilter = document.getElementById('dsa-filter-topic').value;
    const diffFilter = document.getElementById('dsa-filter-difficulty').value;

    const filtered = this.state.dsaProblems.filter(prob => {
      const matchesSearch = prob.title.toLowerCase().includes(query) || 
                            prob.topic.toLowerCase().includes(query) ||
                            (prob.description && prob.description.toLowerCase().includes(query));
      
      const matchesTopic = topicFilter === 'All' || prob.topic === topicFilter;
      const matchesDiff = diffFilter === 'All' || prob.difficulty === diffFilter;

      return matchesSearch && matchesTopic && matchesDiff;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center; padding:32px; color:var(--text-secondary);">
            <i class="fa-solid fa-magnifying-glass-minus" style="font-size:2rem; color:var(--text-muted); margin-bottom:8px; display:block;"></i>
            No DSA checklist items match these query combinations.
          </td>
        </tr>
      `;
      return;
    }

    filtered.forEach(prob => {
      const progress = this.state.dsaProgress[prob.id] || { solved: false, revision: false, note: "" };
      
      const tr = document.createElement('tr');
      tr.className = `dsa-prob-row ${progress.solved ? 'solved-row' : ''}`;
      
      tr.innerHTML = `
        <td style="text-align: center;">
          <label class="custom-checkbox-wrapper">
            <input type="checkbox" class="custom-checkbox-input" ${progress.solved ? 'checked' : ''} onchange="appController.toggleDsaSolved('${prob.id}', this.checked)">
            <div class="custom-checkbox-box"><i class="fa-solid fa-check"></i></div>
          </label>
        </td>
        
        <td>
          <span class="dsa-prob-title">${prob.title}</span>
          ${prob.description ? `<p style="font-size:0.75rem; color:var(--text-muted); margin-top:4px; font-weight:normal; line-height:1.3;">${prob.description}</p>` : ''}
        </td>
        
        <td><span class="badge badge-outline">${prob.topic}</span></td>
        
        <td><span class="badge badge-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span></td>
        
        <td>
          <div style="display:flex; gap:12px;">
            ${prob.leetcodeUrl ? `<a href="${prob.leetcodeUrl}" target="_blank" class="dsa-link"><i class="fa-solid fa-code"></i> LeetCode</a>` : ''}
            ${prob.gfgUrl ? `<a href="${prob.gfgUrl}" target="_blank" class="dsa-link"><i class="fa-solid fa-graduation-cap"></i> GFG</a>` : ''}
          </div>
        </td>
        
        <td style="text-align: center;">
          <button class="revision-flag-btn ${progress.revision ? 'flagged' : ''}" onclick="appController.toggleDsaRevision('${prob.id}')">
            <i class="fa-${progress.revision ? 'solid' : 'regular'} fa-bookmark"></i>
          </button>
        </td>
        
        <td style="text-align: center;">
          <button class="dsa-notes-indicator-btn ${progress.note ? 'has-notes' : ''}" onclick="appController.openDsaNotesModal('${prob.id}')">
            <i class="fa-${progress.note ? 'solid' : 'regular'} fa-clipboard"></i>
          </button>
        </td>
      `;
      
      tbody.appendChild(tr);
    });
  }

  filterDsa() {
    this.renderDsaTracker();
  }

  toggleDsaSolved(probId, isChecked) {
    if (!this.state.dsaProgress[probId]) {
      this.state.dsaProgress[probId] = { solved: false, revision: false, note: "" };
    }
    this.state.dsaProgress[probId].solved = isChecked;
    this.saveDsaProgress();

    if (isChecked) {
      this.triggerNotification(`Checked off: solved! Keep pushing!`);
    }
  }

  toggleDsaRevision(probId) {
    if (!this.state.dsaProgress[probId]) {
      this.state.dsaProgress[probId] = { solved: false, revision: false, note: "" };
    }
    this.state.dsaProgress[probId].revision = !this.state.dsaProgress[probId].revision;
    this.saveDsaProgress();
  }

  // DSA Notes Modal controls
  openDsaNotesModal(probId) {
    const prob = this.state.dsaProblems.find(p => p.id === probId);
    if (!prob) return;

    const progress = this.state.dsaProgress[probId] || { note: "" };

    document.getElementById('notes-problem-id').value = probId;
    document.getElementById('notes-problem-title').innerText = prob.title;
    document.getElementById('notes-problem-textarea').value = progress.note || "";

    this.openModal('modal-dsa-notes');
  }

  saveProblemNote() {
    const probId = document.getElementById('notes-problem-id').value;
    const txt = document.getElementById('notes-problem-textarea').value;

    if (!this.state.dsaProgress[probId]) {
      this.state.dsaProgress[probId] = { solved: false, revision: false, note: "" };
    }
    this.state.dsaProgress[probId].note = txt;
    this.saveDsaProgress();
    this.closeModal('modal-dsa-notes');
  }

  // Custom DSA Problems Creators
  openCustomDsaModal() {
    document.getElementById('custom-dsa-form').reset();
    this.openModal('modal-custom-dsa');
  }

  handleCustomDsaSubmit(event) {
    event.preventDefault();
    const title = document.getElementById('custom-dsa-title').value;
    const topic = document.getElementById('custom-dsa-topic').value;
    const difficulty = document.getElementById('custom-dsa-difficulty').value;
    const leetcode = document.getElementById('custom-dsa-leetcode').value;
    const gfg = document.getElementById('custom-dsa-gfg').value;
    const desc = document.getElementById('custom-dsa-desc').value;

    const newProb = {
      id: `dsa-custom-${Date.now()}`,
      topic,
      title,
      difficulty,
      leetcodeUrl: leetcode || null,
      gfgUrl: gfg || null,
      description: desc || null
    };

    // Fetch custom list from LS
    const storedDsa = localStorage.getItem('cl_custom_dsa');
    const customList = storedDsa ? JSON.parse(storedDsa) : [];
    customList.push(newProb);

    this.saveCustomDsa(customList);
    this.closeModal('modal-custom-dsa');
    this.triggerNotification(`Added custom problem: "${title}" to your DSA Tracker!`);
  }

  // 8. RENDERING COMPANY BLUEPRINTS HUB
  renderCompanyHub() {
    const grid = document.getElementById('company-hub-card-list');
    grid.innerHTML = '';

    window.companyData.forEach(comp => {
      const card = document.createElement('div');
      card.className = 'card stat-card';
      card.style.cursor = 'pointer';
      
      card.innerHTML = `
        <div class="company-logo-badge" style="background-color: ${comp.logoColor || '#333'}">
          ${comp.name.charAt(0)}
        </div>
        <div style="flex-grow:1;">
          <h4 style="font-family:var(--font-heading); font-size:1.1rem; display:flex; justify-content:space-between; align-items:center;">
            ${comp.name}
            <span class="badge badge-${comp.difficulty.toLowerCase()}">${comp.difficulty}</span>
          </h4>
          <p style="color:var(--text-secondary); font-size:0.75rem; line-height:1.3; margin-top:4px;">${comp.tagline}</p>
        </div>
      `;

      card.addEventListener('click', () => {
        this.openCompanyDetails(comp.id);
      });

      grid.appendChild(card);
    });
  }

  openCompanyDetails(compId) {
    const comp = window.companyData.find(c => c.id === compId);
    if (!comp) return;

    document.getElementById('company-detail-name').innerText = `${comp.name} Hiring Blueprint`;

    // 1. Eligibility
    document.getElementById('comp-elig-degree').innerText = comp.eligibility.degree;
    document.getElementById('comp-elig-cgpa').innerText = comp.eligibility.cgpa;
    document.getElementById('comp-elig-backlogs').innerText = comp.eligibility.backlogs;
    document.getElementById('comp-elig-branches').innerText = comp.eligibility.branches;

    // 2. Exam Duration
    document.getElementById('comp-exam-stages').innerText = `${comp.examPattern.stagesCount} Stages`;
    document.getElementById('comp-exam-duration').innerText = comp.examPattern.timeDuration;

    // 3. Selection Rounds
    const stagesContainer = document.getElementById('comp-stages-container');
    stagesContainer.innerHTML = '';
    comp.examPattern.stages.forEach((stage, index) => {
      const el = document.createElement('div');
      el.className = 'stage-item';
      el.innerHTML = `
        <div class="stage-num">${index + 1}</div>
        <div class="stage-text">${stage}</div>
      `;
      stagesContainer.appendChild(el);
    });

    // 4. Syllabus subtopics
    const syllaContainer = document.getElementById('comp-syllabus-container');
    syllaContainer.innerHTML = '';
    comp.syllabus.forEach(syll => {
      const el = document.createElement('div');
      el.className = 'syllabus-item';
      el.innerHTML = `
        <h5>${syll.category}</h5>
        <div class="syllabus-chips">
          ${syll.topics.map(t => `<span class="syllabus-chip">${t}</span>`).join('')}
        </div>
      `;
      syllaContainer.appendChild(el);
    });

    // 5. Tips
    const tipsContainer = document.getElementById('comp-tips-container');
    tipsContainer.innerHTML = '';
    comp.tips.forEach(tip => {
      const li = document.createElement('li');
      li.innerText = tip;
      tipsContainer.appendChild(li);
    });

    const panel = document.getElementById('company-detail-card');
    panel.style.display = 'block';
    
    // Auto scroll down to detailed card
    panel.scrollIntoView({ behavior: 'smooth' });
  }

  // 9. RENDERING RECRUITER MANAGER AND POST JOB OPENINGS
  renderRecruiterPanel() {
    const tbody = document.getElementById('recruiter-applicants-table-body');
    tbody.innerHTML = '';

    if (this.state.appliedJobs.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px; color:var(--text-secondary);">
            No applicant entries submitted yet. Try applying for a job role in the careers tab!
          </td>
        </tr>
      `;
      return;
    }

    this.state.appliedJobs.forEach(app => {
      const job = this.state.jobs.find(j => j.id === app.jobId);
      if (!job) return;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="font-weight:600; color:var(--text-primary);">${app.name}</div>
          <span style="font-size:0.75rem; color:var(--text-muted);">${app.email}</span>
        </td>
        <td>${job.title}</td>
        <td><strong style="color:var(--primary-color);">${job.company}</strong></td>
        <td><span style="font-weight:600; color:var(--info);">${app.cgpa}</span></td>
        <td>
          <span class="badge ${app.status === 'Offered' ? 'badge-easy' : 'badge-outline'}">${app.status}</span>
        </td>
        <td>
          <div style="display:flex; gap:8px;">
            ${app.status !== 'Offered' 
              ? `<button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="appController.advanceApplicantStatus('${app.id}')">Advance State</button>`
              : ''
            }
            <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem; color:var(--danger); border-color:rgba(244,63,94,0.2);" onclick="appController.rejectApplicant('${app.id}')">Reject</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  advanceApplicantStatus(appId) {
    const appIndex = this.state.appliedJobs.findIndex(a => a.id === appId);
    if (appIndex === -1) return;

    const currentStatus = this.state.appliedJobs[appIndex].status;
    let nextStatus = currentStatus;

    if (currentStatus === "Applied") nextStatus = "Under Review";
    else if (currentStatus === "Under Review") nextStatus = "Interviewing";
    else if (currentStatus === "Interviewing") nextStatus = "Offered";

    this.state.appliedJobs[appIndex].status = nextStatus;
    this.saveApplications();
    this.renderRecruiterPanel();

    const job = this.state.jobs.find(j => j.id === this.state.appliedJobs[appIndex].jobId);
    this.triggerNotification(`Status updated! "${this.state.appliedJobs[appIndex].name}" is now "${nextStatus}" for ${job.title}.`);
  }

  rejectApplicant(appId) {
    if (confirm("Are you sure you want to decline/reject this candidate's application? This deletes the mock applicant file.")) {
      this.state.appliedJobs = this.state.appliedJobs.filter(a => a.id !== appId);
      this.saveApplications();
      this.renderRecruiterPanel();
      this.triggerNotification("Mock application successfully rejected and closed.");
    }
  }

  handlePostMockJob(event) {
    event.preventDefault();
    const title = document.getElementById('post-title').value;
    const company = document.getElementById('post-company').value;
    const location = document.getElementById('post-location').value;
    const type = document.getElementById('post-type').value;
    const workMode = document.getElementById('post-workmode').value;
    const experience = document.getElementById('post-experience').value;
    const salary = document.getElementById('post-salary').value;
    const rawReqs = document.getElementById('post-requirements').value;
    const desc = document.getElementById('post-description').value;

    const requirements = rawReqs ? rawReqs.split(',').map(s => s.trim()) : ["Strong software engineering basics."];

    // Colors mapping to create beautiful logo blocks
    const colors = ["#4285F4", "#FF9900", "#00A4EF", "#a855f7", "#10b981", "#ec4899"];
    const logoColor = colors[Math.floor(Math.random() * colors.length)];

    const newJob = {
      id: `job-custom-${Date.now()}`,
      title,
      company,
      logoColor,
      location,
      type,
      workMode,
      experience,
      salary,
      postedDate: "Just now",
      description: desc,
      requirements,
      responsibilities: ["Develop and deliver high quality features.", "Participate in architecture reviews and discussions.", "Write thorough tests for production code."],
      tags: requirements.slice(0, 4)
    };

    const storedJobs = localStorage.getItem('cl_custom_jobs');
    const customList = storedJobs ? JSON.parse(storedJobs) : [];
    customList.push(newJob);

    this.saveCustomJobs(customList);
    document.getElementById('recruiter-post-job-form').reset();
    
    this.triggerNotification(`Successfully published job opening: "${title}" at ${company}!`);
    // Navigate user to jobs board view to see it
    this.switchView('view-jobs');
  }

  // 10. MODAL DISPLAY SYSTEM
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.add('active');
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.remove('active');
  }

  // 11. NOTIFICATION SYSTEM
  setupNotificationSystem() {
    const bell = document.querySelector('.notification-bell');
    bell.addEventListener('click', () => {
      const badge = document.querySelector('.notification-badge');
      badge.style.display = 'none';
      alert("Notification Center:\n\n- Welcome to Career Launchpad!\n- Sync with LocalStorage fully active.\n- Mock Recruiter pipeline initialized.");
    });
  }

  triggerNotification(msgText) {
    const badge = document.querySelector('.notification-badge');
    badge.style.display = 'block';
    
    // Smooth toast notification fallback
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = 'var(--brand-gradient)';
    toast.style.color = '#fff';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = 'var(--shadow-glass)';
    toast.style.zIndex = '999';
    toast.style.fontSize = '0.9rem';
    toast.style.fontWeight = '600';
    toast.style.animation = 'fadeIn 0.3s ease-out';
    toast.innerText = msgText;

    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.5s ease';
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  }
}

// Global Instantiate
window.addEventListener('DOMContentLoaded', () => {
  window.appController = new AppController();
});
