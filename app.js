/**
 * IELTS Speaking Studio — Interactive Logic
 * Handles filtering, search, cursor spotlight hover, progress tracking,
 * timed Part 2 simulator, Part 3 examiner focus mode, and voice self-recording.
 */
(() => {
  "use strict";

  const STORAGE_PRACTICED_KEY = "ielts_speaking_practiced_v1";
  const STORAGE_NOTES_KEY = "ielts_speaking_notes_v1";
  const RING_CIRCUMFERENCE = 2 * Math.PI * 44; // r = 44 -> ~276.46

  // Application State
  const state = {
    activeCategory: "all",
    searchQuery: "",
    unpracticedOnly: false,
    expandAllFollowups: false,
    expandedCardIds: new Set(),
    practicedIds: new Set(loadJson(STORAGE_PRACTICED_KEY, [])),
    notesById: loadJson(STORAGE_NOTES_KEY, {}),
    currentTopicIndex: 0,
    spotlightQuestionIndex: 0,
    timerTotalSeconds: 60,
    timerRemainingSeconds: 60,
    timerInterval: null,
    timerRunning: false,
    mediaRecorder: null,
    audioChunks: [],
    recordedUrl: null
  };

  // DOM Elements
  const els = {
    cursorGlow: document.getElementById("cursorGlow"),
    cardsGrid: document.getElementById("cardsGrid"),
    emptyState: document.getElementById("emptyState"),
    visibleCount: document.getElementById("visibleCount"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    filterTabs: document.querySelectorAll(".filter-tab"),
    unpracticedOnlyBtn: document.getElementById("unpracticedOnlyBtn"),
    toggleAllFollowupsBtn: document.getElementById("toggleAllFollowupsBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    headerProgressBtn: document.getElementById("headerProgressBtn"),
    headerProgressText: document.getElementById("headerProgressText"),
    mobileProgressBtn: document.getElementById("mobileProgressBtn"),
    mobileProgressText: document.getElementById("mobileProgressText"),
    mobileRandomBtn: document.getElementById("mobileRandomBtn"),
    masteryCountText: document.getElementById("masteryCountText"),
    masteryProgressBar: document.getElementById("masteryProgressBar"),
    masteryProgressFill: document.getElementById("masteryProgressFill"),

    // Hero Showcase
    heroStartBtn: document.getElementById("heroStartBtn"),
    headerRandomBtn: document.getElementById("headerRandomBtn"),
    heroShuffleBtn: document.getElementById("heroShuffleBtn"),
    heroPracticeThisBtn: document.getElementById("heroPracticeThisBtn"),
    heroCardNum: document.getElementById("heroCardNum"),
    heroCardPrompt: document.getElementById("heroCardPrompt"),
    heroCardBullets: document.getElementById("heroCardBullets"),

    // Modal Simulator
    modal: document.getElementById("simulatorModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalCardBadge: document.getElementById("modalCardBadge"),
    modalCategoryPill: document.getElementById("modalCategoryPill"),
    modalPracticedToggle: document.getElementById("modalPracticedToggle"),
    modalPracticedLabel: document.getElementById("modalPracticedLabel"),
    modalPromptTitle: document.getElementById("modalPromptTitle"),
    modalBullets: document.getElementById("modalBullets"),
    modalQuestionsList: document.getElementById("modalQuestionsList"),
    modalTopicPosition: document.getElementById("modalTopicPosition"),
    modalPrevTopicBtn: document.getElementById("modalPrevTopicBtn"),
    modalNextTopicBtn: document.getElementById("modalNextTopicBtn"),

    // Timer
    prepModeBtn: document.getElementById("prepModeBtn"),
    speakModeBtn: document.getElementById("speakModeBtn"),
    timerRingProgress: document.getElementById("timerRingProgress"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerStatusText: document.getElementById("timerStatusText"),
    timerStartPauseBtn: document.getElementById("timerStartPauseBtn"),
    timerResetBtn: document.getElementById("timerResetBtn"),

    // Notes & Part 3 Mode
    prepNotesInput: document.getElementById("prepNotesInput"),
    notesSavedHint: document.getElementById("notesSavedHint"),
    viewAllQBtn: document.getElementById("viewAllQBtn"),
    viewSpotlightQBtn: document.getElementById("viewSpotlightQBtn"),
    examinerSpotlight: document.getElementById("examinerSpotlight"),
    spotlightStepLabel: document.getElementById("spotlightStepLabel"),
    spotlightQuestionText: document.getElementById("spotlightQuestionText"),
    prevQuestionBtn: document.getElementById("prevQuestionBtn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),

    // Recorder
    recordToggleBtn: document.getElementById("recordToggleBtn"),
    recordBtnLabel: document.getElementById("recordBtnLabel"),
    recWave: document.getElementById("recWave"),
    recStatusHint: document.getElementById("recStatusHint"),
    recordedAudio: document.getElementById("recordedAudio")
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function padTwo(num) {
    return String(num).padStart(2, "0");
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${padTwo(mins)}:${padTwo(secs)}`;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /* ========================================================================
     Mouse Hover Spotlight & Ambient Cursor Glow
     ======================================================================== */
  function initMouseInteractions() {
    document.addEventListener("mousemove", (event) => {
      if (els.cursorGlow) {
        els.cursorGlow.style.left = `${event.clientX}px`;
        els.cursorGlow.style.top = `${event.clientY}px`;
        els.cursorGlow.classList.add("active");
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      const card = targetEl ? targetEl.closest(".hover-spotlight") : null;
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      }
    });

    document.addEventListener("mouseleave", () => {
      if (els.cursorGlow) {
        els.cursorGlow.classList.remove("active");
      }
    });
  }

  /* ========================================================================
     Progress & Filtering
     ======================================================================== */
  function updateProgressUI() {
    const count = state.practicedIds.size;
    const total = IELTS_TOPICS.length;
    const percent = (count / total) * 100;

    els.headerProgressText.textContent = `${count} / ${total} Mastered`;
    if (els.mobileProgressText) {
      els.mobileProgressText.textContent = `${count}/${total} Done`;
    }
    els.masteryCountText.textContent = `${count} of ${total} completed`;
    els.masteryProgressBar.setAttribute("aria-valuenow", String(count));
    els.masteryProgressFill.style.width = `${percent}%`;
  }

  function getFilteredTopics() {
    const q = state.searchQuery.trim().toLowerCase();

    return IELTS_TOPICS.filter((topic) => {
      const matchesCategory =
        state.activeCategory === "all" || topic.categorySlug === state.activeCategory;
      if (!matchesCategory) return false;

      if (state.unpracticedOnly && state.practicedIds.has(topic.id)) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        topic.part2Prompt,
        topic.category,
        ...topic.bullets,
        ...topic.followUpQuestions
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function renderCards() {
    const filtered = getFilteredTopics();
    els.visibleCount.textContent = String(filtered.length);

    if (filtered.length === 0) {
      els.cardsGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    const html = filtered
      .map((topic) => {
        const isPracticed = state.practicedIds.has(topic.id);
        const expanded = state.expandAllFollowups || state.expandedCardIds.has(topic.id);

        const bulletsHtml = topic.bullets
          .map((b) => `<li>${escapeHtml(b)}</li>`)
          .join("");

        const followupsHtml = topic.followUpQuestions
          .map((fq) => `<li>${escapeHtml(fq)}</li>`)
          .join("");

        return `
          <article class="cue-card hover-spotlight ${isPracticed ? "is-practiced" : ""}" data-id="${topic.id}">
            <div class="card-top">
              <div class="card-badges">
                <span class="card-number">${padTwo(topic.id)}</span>
                <span class="card-category">${escapeHtml(topic.category)}</span>
              </div>
              <button
                type="button"
                class="practiced-btn ${isPracticed ? "active" : ""}"
                data-action="toggle-practiced"
                data-id="${topic.id}"
                aria-pressed="${isPracticed}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>${isPracticed ? "Practiced" : "Mark Done"}</span>
              </button>
            </div>

            <h3 class="card-prompt">${escapeHtml(topic.part2Prompt)}</h3>

            <div class="card-bullets-box">
              <span class="card-bullets-label">You should say:</span>
              <ul class="card-bullets">${bulletsHtml}</ul>
            </div>

            <div class="followup-drawer">
              <button
                type="button"
                class="followup-toggle-btn"
                data-action="toggle-followup"
                data-id="${topic.id}"
                aria-expanded="${expanded}"
              >
                <span>Part 3 Follow-up Questions (${topic.followUpQuestions.length})</span>
                <svg class="followup-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <ol class="followup-list ${expanded ? "" : "hidden"}">${followupsHtml}</ol>
            </div>

            <div class="card-footer">
              <span class="card-meta-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                1m Prep &bull; 2m Talk
              </span>
              <button type="button" class="practice-card-btn" data-action="open-sim" data-id="${topic.id}">
                Practice Card &rarr;
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    els.cardsGrid.innerHTML = html;
  }

  function togglePracticed(topicId) {
    if (state.practicedIds.has(topicId)) {
      state.practicedIds.delete(topicId);
    } else {
      state.practicedIds.add(topicId);
    }
    saveJson(STORAGE_PRACTICED_KEY, Array.from(state.practicedIds));
    updateProgressUI();
    renderCards();
    syncModalPracticedState();
  }

  /* ========================================================================
     Hero Showcase Helper
     ======================================================================== */
  let heroShowcaseTopicId = 1;

  function setHeroShowcase(topic) {
    heroShowcaseTopicId = topic.id;
    els.heroCardNum.textContent = padTwo(topic.id);
    els.heroCardPrompt.textContent = topic.part2Prompt;
    els.heroCardBullets.innerHTML = topic.bullets
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");
  }

  function shuffleHeroShowcase() {
    const others = IELTS_TOPICS.filter((t) => t.id !== heroShowcaseTopicId);
    const pool = others.length ? others : IELTS_TOPICS;
    const topic = pool[Math.floor(Math.random() * pool.length)];
    setHeroShowcase(topic);
  }

  function openRandomTopic() {
    const randomIndex = Math.floor(Math.random() * IELTS_TOPICS.length);
    const topic = IELTS_TOPICS[randomIndex];
    setHeroShowcase(topic);
    openSimulatorById(topic.id);
  }

  /* ========================================================================
     IELTS Simulator Modal
     ======================================================================== */
  function setPart3ViewMode(mode) {
    const isSpotlight = mode === "spotlight";
    els.viewAllQBtn.classList.toggle("active", !isSpotlight);
    els.viewSpotlightQBtn.classList.toggle("active", isSpotlight);
    els.modalQuestionsList.classList.toggle("hidden", isSpotlight);
    els.examinerSpotlight.classList.toggle("hidden", !isSpotlight);
  }

  function resetRecorderUI() {
    stopRecordingIfActive();
    if (state.recordedUrl) {
      URL.revokeObjectURL(state.recordedUrl);
      state.recordedUrl = null;
    }
    els.recordedAudio.removeAttribute("src");
    els.recordedAudio.classList.add("hidden");
    els.recordToggleBtn.classList.remove("recording");
    els.recordBtnLabel.textContent = "Record Response";
    els.recWave.classList.add("hidden");
    els.recStatusHint.textContent = "Optional self-evaluation";
  }

  function openSimulatorById(topicId) {
    const idx = IELTS_TOPICS.findIndex((t) => t.id === topicId);
    if (idx === -1) return;

    state.currentTopicIndex = idx;
    state.spotlightQuestionIndex = 0;

    renderModalTopic();
    setPart3ViewMode("all");
    setTimerMode(60, "Ready for 1-minute preparation");
    resetRecorderUI();

    els.modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    els.closeModalBtn.focus();
  }

  function switchModalTopic(delta) {
    state.currentTopicIndex =
      (state.currentTopicIndex + delta + IELTS_TOPICS.length) % IELTS_TOPICS.length;
    state.spotlightQuestionIndex = 0;
    renderModalTopic();
    setPart3ViewMode("all");
    setTimerMode(60, "Ready for 1-minute preparation");
    resetRecorderUI();
  }

  function closeSimulator() {
    pauseTimer();
    stopRecordingIfActive();
    els.modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function renderModalTopic() {
    const topic = IELTS_TOPICS[state.currentTopicIndex];

    els.modalCardBadge.textContent = `Cue Card ${padTwo(topic.id)}`;
    els.modalCategoryPill.textContent = topic.category;
    els.modalPromptTitle.textContent = topic.part2Prompt;
    els.modalTopicPosition.textContent = `Topic ${state.currentTopicIndex + 1} of ${IELTS_TOPICS.length}`;

    els.modalBullets.innerHTML = topic.bullets
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");

    els.modalQuestionsList.innerHTML = topic.followUpQuestions
      .map((q, index) => `<li data-q-index="${index}" title="Click to practice in Examiner Focus">${escapeHtml(q)}</li>`)
      .join("");

    els.prepNotesInput.value = state.notesById[topic.id] || "";
    els.notesSavedHint.textContent = "Auto-saved locally";

    updateSpotlightQuestion();
    syncModalPracticedState();
  }

  function syncModalPracticedState() {
    const topic = IELTS_TOPICS[state.currentTopicIndex];
    if (!topic) return;
    const isPracticed = state.practicedIds.has(topic.id);
    els.modalPracticedToggle.classList.toggle("active", isPracticed);
    els.modalPracticedLabel.textContent = isPracticed ? "Practiced" : "Mark Practiced";
  }

  function updateSpotlightQuestion() {
    const topic = IELTS_TOPICS[state.currentTopicIndex];
    const total = topic.followUpQuestions.length;
    const q = topic.followUpQuestions[state.spotlightQuestionIndex];

    els.spotlightStepLabel.textContent = `Question ${state.spotlightQuestionIndex + 1} of ${total}`;
    els.spotlightQuestionText.textContent = q;
    els.prevQuestionBtn.disabled = state.spotlightQuestionIndex === 0;
    els.nextQuestionBtn.disabled = state.spotlightQuestionIndex === total - 1;
  }

  /* ========================================================================
     Countdown Timer & Subtle Completion Tone
     ======================================================================== */
  function setTimerMode(seconds, label) {
    pauseTimer();
    state.timerTotalSeconds = seconds;
    state.timerRemainingSeconds = seconds;

    els.prepModeBtn.classList.toggle("active", seconds === 60);
    els.speakModeBtn.classList.toggle("active", seconds === 120);
    els.timerStatusText.textContent = label;
    els.timerStartPauseBtn.textContent = "Start Timer";
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    els.timerDisplay.textContent = formatTime(state.timerRemainingSeconds);
    const ratio = state.timerRemainingSeconds / state.timerTotalSeconds;
    const offset = RING_CIRCUMFERENCE * (1 - ratio);
    els.timerRingProgress.style.strokeDashoffset = String(offset);
  }

  function playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch {
      // Audio playback blocked or unavailable
    }
  }

  function startTimer() {
    if (state.timerRunning) return;
    if (state.timerRemainingSeconds <= 0) {
      state.timerRemainingSeconds = state.timerTotalSeconds;
      updateTimerDisplay();
    }

    state.timerRunning = true;
    els.timerStartPauseBtn.textContent = "Pause";
    els.timerStatusText.textContent =
      state.timerTotalSeconds === 60
        ? "Preparing keywords (1 minute)..."
        : "Speaking long turn (2 minutes)...";

    state.timerInterval = window.setInterval(() => {
      state.timerRemainingSeconds -= 1;
      updateTimerDisplay();

      if (state.timerRemainingSeconds <= 0) {
        pauseTimer(true);
        playGentleChime();
        els.timerStatusText.textContent =
          state.timerTotalSeconds === 60
            ? "Prep time complete! Switch to 2:00 Speak."
            : "2-minute speaking turn complete!";
      }
    }, 1000);
  }

  function pauseTimer(completed = false) {
    if (state.timerInterval) {
      window.clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
    els.timerStartPauseBtn.textContent =
      !completed && state.timerRemainingSeconds < state.timerTotalSeconds && state.timerRemainingSeconds > 0
        ? "Resume"
        : "Start Timer";
  }

  /* ========================================================================
     Optional Browser Voice Recorder
     ======================================================================== */
  async function toggleRecording() {
    if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
      state.mediaRecorder.stop();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      els.recStatusHint.textContent = "Mic recording not supported in this browser.";
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.audioChunks = [];

      const recorder = new MediaRecorder(stream);
      state.mediaRecorder = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) state.audioChunks.push(e.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(state.audioChunks, { type: "audio/webm" });
        if (state.recordedUrl) URL.revokeObjectURL(state.recordedUrl);
        state.recordedUrl = URL.createObjectURL(blob);

        els.recordedAudio.src = state.recordedUrl;
        els.recordedAudio.classList.remove("hidden");
        els.recordToggleBtn.classList.remove("recording");
        els.recordBtnLabel.textContent = "Record Again";
        els.recWave.classList.add("hidden");
        els.recStatusHint.textContent = "Recording ready for playback";
      };

      recorder.start();
      els.recordToggleBtn.classList.add("recording");
      els.recordBtnLabel.textContent = "Stop Recording";
      els.recWave.classList.remove("hidden");
      els.recStatusHint.textContent = "Listening...";
    } catch {
      els.recStatusHint.textContent = "Microphone access declined or unavailable.";
    }
  }

  function stopRecordingIfActive() {
    if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
      state.mediaRecorder.stop();
    }
  }

  /* ========================================================================
     Event Listeners
     ======================================================================== */
  function bindEvents() {
    // Category tabs
    els.filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        els.filterTabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        state.activeCategory = tab.dataset.category || "all";
        renderCards();
      });
    });

    // Search & Clear
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      els.clearSearchBtn.classList.toggle("hidden", state.searchQuery.length === 0);
      renderCards();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.clearSearchBtn.classList.add("hidden");
      renderCards();
      els.searchInput.focus();
    });

    // Unpracticed Only toggle
    els.unpracticedOnlyBtn.addEventListener("click", () => {
      state.unpracticedOnly = !state.unpracticedOnly;
      els.unpracticedOnlyBtn.setAttribute("aria-pressed", String(state.unpracticedOnly));
      renderCards();
    });

    // Reset filters
    els.resetFiltersBtn.addEventListener("click", () => {
      state.activeCategory = "all";
      state.searchQuery = "";
      state.unpracticedOnly = false;
      els.searchInput.value = "";
      els.clearSearchBtn.classList.add("hidden");
      els.unpracticedOnlyBtn.setAttribute("aria-pressed", "false");
      els.filterTabs.forEach((t) => {
        const isAll = t.dataset.category === "all";
        t.classList.toggle("active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });
      renderCards();
    });

    // Expand/Collapse all Part 3 drawers
    els.toggleAllFollowupsBtn.addEventListener("click", () => {
      state.expandAllFollowups = !state.expandAllFollowups;
      if (!state.expandAllFollowups) {
        state.expandedCardIds.clear();
      }
      els.toggleAllFollowupsBtn.setAttribute("aria-pressed", String(state.expandAllFollowups));
      els.toggleAllFollowupsBtn.textContent = state.expandAllFollowups
        ? "Collapse All Part 3"
        : "Expand All Part 3";
      renderCards();
    });

    // Card Grid Delegated Clicks
    els.cardsGrid.addEventListener("click", (e) => {
      const targetEl = e.target instanceof Element ? e.target : e.target.parentElement;
      const actionBtn = targetEl ? targetEl.closest("[data-action]") : null;
      if (!actionBtn) return;

      const action = actionBtn.dataset.action;

      if (action === "toggle-followup") {
        const id = Number(actionBtn.dataset.id);
        const drawer = actionBtn.closest(".followup-drawer");
        const list = drawer.querySelector(".followup-list");
        const isExpanded = actionBtn.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
          state.expandedCardIds.delete(id);
        } else {
          state.expandedCardIds.add(id);
        }

        actionBtn.setAttribute("aria-expanded", String(!isExpanded));
        list.classList.toggle("hidden", isExpanded);
      } else if (action === "toggle-practiced") {
        const id = Number(actionBtn.dataset.id);
        togglePracticed(id);
      } else if (action === "open-sim") {
        const id = Number(actionBtn.dataset.id);
        openSimulatorById(id);
      }
    });

    // Header & Mobile Bottom Nav Actions
    els.headerProgressBtn.addEventListener("click", () => {
      const section = document.getElementById("cue-cards");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    });

    if (els.mobileProgressBtn) {
      els.mobileProgressBtn.addEventListener("click", () => {
        const section = document.getElementById("cue-cards");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      });
    }

    if (els.mobileRandomBtn) {
      els.mobileRandomBtn.addEventListener("click", openRandomTopic);
    }

    els.heroStartBtn.addEventListener("click", openRandomTopic);
    els.headerRandomBtn.addEventListener("click", openRandomTopic);
    els.heroShuffleBtn.addEventListener("click", shuffleHeroShowcase);
    els.heroPracticeThisBtn.addEventListener("click", () => {
      openSimulatorById(heroShowcaseTopicId);
    });

    // Modal Controls
    els.closeModalBtn.addEventListener("click", closeSimulator);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeSimulator();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.modal.classList.contains("hidden")) {
        closeSimulator();
      }
    });

    els.modalPracticedToggle.addEventListener("click", () => {
      const topic = IELTS_TOPICS[state.currentTopicIndex];
      togglePracticed(topic.id);
    });

    els.modalPrevTopicBtn.addEventListener("click", () => {
      switchModalTopic(-1);
    });

    els.modalNextTopicBtn.addEventListener("click", () => {
      switchModalTopic(1);
    });

    // Notes auto-save
    els.prepNotesInput.addEventListener("input", () => {
      const topic = IELTS_TOPICS[state.currentTopicIndex];
      state.notesById[topic.id] = els.prepNotesInput.value;
      saveJson(STORAGE_NOTES_KEY, state.notesById);
      els.notesSavedHint.textContent = "Saved";
    });

    // Timer buttons
    els.prepModeBtn.addEventListener("click", () => {
      setTimerMode(60, "Ready for 1-minute preparation");
    });

    els.speakModeBtn.addEventListener("click", () => {
      setTimerMode(120, "Ready for 2-minute long turn");
    });

    els.timerStartPauseBtn.addEventListener("click", () => {
      if (state.timerRunning) {
        pauseTimer();
        els.timerStatusText.textContent = "Timer paused";
      } else {
        startTimer();
      }
    });

    els.timerResetBtn.addEventListener("click", () => {
      setTimerMode(
        state.timerTotalSeconds,
        state.timerTotalSeconds === 60
          ? "Ready for 1-minute preparation"
          : "Ready for 2-minute long turn"
      );
    });

    // Part 3 View Mode
    els.viewAllQBtn.addEventListener("click", () => {
      setPart3ViewMode("all");
    });

    els.viewSpotlightQBtn.addEventListener("click", () => {
      setPart3ViewMode("spotlight");
    });

    els.modalQuestionsList.addEventListener("click", (e) => {
      const targetEl = e.target instanceof Element ? e.target : e.target.parentElement;
      const li = targetEl ? targetEl.closest("li[data-q-index]") : null;
      if (!li) return;
      state.spotlightQuestionIndex = Number(li.dataset.qIndex);
      updateSpotlightQuestion();
      setPart3ViewMode("spotlight");
    });

    els.prevQuestionBtn.addEventListener("click", () => {
      if (state.spotlightQuestionIndex > 0) {
        state.spotlightQuestionIndex -= 1;
        updateSpotlightQuestion();
      }
    });

    els.nextQuestionBtn.addEventListener("click", () => {
      const total = IELTS_TOPICS[state.currentTopicIndex].followUpQuestions.length;
      if (state.spotlightQuestionIndex < total - 1) {
        state.spotlightQuestionIndex += 1;
        updateSpotlightQuestion();
      }
    });

    // Voice Recorder
    els.recordToggleBtn.addEventListener("click", toggleRecording);
  }

  function init() {
    initMouseInteractions();
    updateProgressUI();
    renderCards();
    setHeroShowcase(IELTS_TOPICS[0]);
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
