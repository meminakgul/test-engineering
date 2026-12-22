// ========================================================
// CEN315 Test Engineering — Vize + Final Soru Bankası & Senaryolar
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
  if (typeof QUESTIONS === 'undefined' || !Array.isArray(QUESTIONS) || QUESTIONS.length === 0) {
    document.getElementById('questionText').innerText = "Hata: Sorular yüklenemedi. Lütfen questions.js dosyasını kontrol edin.";
    return;
  }

  const LS = {
    theme: 'cen315_vf_theme',
    answers: 'cen315_vf_user_answers',
    scope: 'cen315_vf_scope',
    week: 'cen315_vf_week',
    index: 'cen315_vf_current_index',
    shuffle: 'cen315_vf_is_shuffle',
    order: 'cen315_vf_order',
    view: 'cen315_vf_view',
    scenarioId: 'cen315_vf_scenario_id',
    scenarioNotes: 'cen315_vf_scenario_notes',
    scenarioScores: 'cen315_vf_scenario_scores',
  };

  // DOM Elemanları
  const tabQuizBtn = document.getElementById('tabQuizBtn');
  const tabScenariosBtn = document.getElementById('tabScenariosBtn');
  const quizView = document.getElementById('quizView');
  const scenariosView = document.getElementById('scenariosView');
  const filterBar = document.getElementById('filterBar');
  const jumpControlWrap = document.getElementById('jumpControlWrap');

  const counterEl = document.getElementById('questionCounter');
  const topicBadgeEl = document.getElementById('topicBadge');
  const questionTextEl = document.getElementById('questionText');
  const optionsContainerEl = document.getElementById('optionsContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const shuffleBtn = document.getElementById('shuffleBtn');
  const shuffleText = document.getElementById('shuffleText');
  const resetShuffleBtn = document.getElementById('resetShuffleBtn');
  const resetProgressBtn = document.getElementById('resetProgressBtn');
  const jumpDropdownBtn = document.getElementById('jumpDropdownBtn');
  const jumpBtnLabel = document.getElementById('jumpBtnLabel');
  const jumpMenuTitle = document.getElementById('jumpMenuTitle');
  const jumpMenu = document.getElementById('jumpMenu');
  const closeJumpMenu = document.getElementById('closeJumpMenu');
  const jumpGrid = document.getElementById('jumpGrid');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const explainBtn = document.getElementById('explainBtn');
  const explainBtnText = document.getElementById('explainBtnText');
  const explanationBox = document.getElementById('explanationBox');
  const explanationContent = document.getElementById('explanationContent');
  const filterPills = document.querySelectorAll('.filter-pill');
  const weekSelect = document.getElementById('weekSelect');
  const progressStats = document.getElementById('progressStats');
  const scenarioSelector = document.getElementById('scenarioSelector');
  const scenarioStage = document.getElementById('scenarioStage');

  // Sayım rozetlerini dinamik güncelle
  const midtermCount = QUESTIONS.filter(q => q.chapter <= 6).length;
  const finalCount = QUESTIONS.filter(q => q.chapter >= 7).length;
  document.getElementById('countAll').innerText = QUESTIONS.length;
  document.getElementById('countMidterm').innerText = midtermCount;
  document.getElementById('countFinal').innerText = finalCount;

  const optionLetters = ['A', 'B', 'C', 'D'];

  // Durum değişkenleri
  let currentView = 'quiz'; // 'quiz' | 'scenarios'
  let activeScope = 'all';  // 'all' | 'midterm' | 'final' | 'week'
  let activeWeek = 'none';
  let filteredIndices = [];
  let order = [];
  let currentIndex = 0;
  let isShuffle = false;
  let isExplanationOpen = false;
  let userAnswers = {};
  let activeScenarioId = 1;
  let scenarioNotes = {};
  let scenarioScores = {};

  // Tema Yönetimi
  const savedTheme = localStorage.getItem(LS.theme) || localStorage.getItem('test_eng_theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(LS.theme, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(LS.theme, 'dark');
    }
  });

  // Fisher-Yates Karıştırma
  function shuffleArray(arr) {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Aktif filtreye göre soru indekslerini hesapla
  function computeFilteredIndices() {
    const indices = [];
    QUESTIONS.forEach((q, idx) => {
      if (activeScope === 'all') {
        indices.push(idx);
      } else if (activeScope === 'midterm' && q.chapter <= 6) {
        indices.push(idx);
      } else if (activeScope === 'final' && q.chapter >= 7) {
        indices.push(idx);
      } else if (activeScope === 'week' && String(q.chapter) === String(activeWeek)) {
        indices.push(idx);
      }
    });
    return indices;
  }

  function applyFilter(scope, weekVal = 'none', resetPos = true) {
    activeScope = scope;
    activeWeek = weekVal;
    filteredIndices = computeFilteredIndices();
    order = isShuffle ? shuffleArray(filteredIndices) : [...filteredIndices];
    if (resetPos || currentIndex >= order.length) {
      currentIndex = 0;
    }

    // Pill ve dropdown aktiflik durumu
    filterPills.forEach(p => {
      p.classList.toggle('active', p.dataset.scope === activeScope);
    });
    if (activeScope === 'week') {
      weekSelect.value = String(activeWeek);
      weekSelect.classList.add('active');
    } else {
      weekSelect.value = 'none';
      weekSelect.classList.remove('active');
    }

    buildJumpGrid();
    saveState();
    renderQuestion();
  }

  // Görünüm Değiştirme (Soru Bankası <-> Senaryolar)
  function switchView(viewName) {
    currentView = viewName;
    const isQuiz = (viewName === 'quiz');

    tabQuizBtn.classList.toggle('active', isQuiz);
    tabQuizBtn.setAttribute('aria-selected', isQuiz ? 'true' : 'false');
    tabScenariosBtn.classList.toggle('active', !isQuiz);
    tabScenariosBtn.setAttribute('aria-selected', !isQuiz ? 'true' : 'false');

    quizView.style.display = isQuiz ? 'flex' : 'none';
    filterBar.style.display = isQuiz ? 'flex' : 'none';
    jumpControlWrap.style.display = isQuiz ? 'flex' : 'none';
    shuffleBtn.style.display = isQuiz ? 'inline-flex' : 'none';
    resetShuffleBtn.style.display = (isQuiz && isShuffle) ? 'inline-flex' : 'none';
    if (resetProgressBtn) resetProgressBtn.style.display = isQuiz ? 'inline-flex' : 'none';
    scenariosView.style.display = isQuiz ? 'none' : 'flex';

    if (!isQuiz) {
      jumpMenu.classList.remove('open');
      renderScenarioStage();
    }
    saveState();
  }

  tabQuizBtn.addEventListener('click', () => switchView('quiz'));
  tabScenariosBtn.addEventListener('click', () => switchView('scenarios'));

  // Filtre Olayları
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      applyFilter(pill.dataset.scope, 'none', true);
    });
  });

  weekSelect.addEventListener('change', () => {
    if (weekSelect.value === 'none') {
      applyFilter('all', 'none', true);
    } else {
      applyFilter('week', weekSelect.value, true);
    }
  });

  // Açıklama Kutusu
  function setExplanationState(open) {
    isExplanationOpen = open;
    if (!explainBtn || !explanationBox || !explanationContent) return;
    if (isExplanationOpen) {
      const q = QUESTIONS[order[currentIndex]];
      explanationContent.innerHTML = q ? (q.explanation || "Bu soru için ek açıklama bulunmuyor.") : "";
      explanationBox.style.display = 'block';
      explainBtnText.innerText = "Açıklamayı Gizle";
      explainBtn.classList.add('active');
    } else {
      explanationBox.style.display = 'none';
      explainBtnText.innerText = "Açıklamayı Göster";
      explainBtn.classList.remove('active');
    }
  }

  explainBtn.addEventListener('click', () => setExplanationState(!isExplanationOpen));

  // LocalStorage Kayıt & Geri Yükleme
  function saveState() {
    try {
      localStorage.setItem(LS.answers, JSON.stringify(userAnswers));
      localStorage.setItem(LS.scope, activeScope);
      localStorage.setItem(LS.week, String(activeWeek));
      localStorage.setItem(LS.index, String(currentIndex));
      localStorage.setItem(LS.shuffle, isShuffle ? 'true' : 'false');
      localStorage.setItem(LS.view, currentView);
      localStorage.setItem(LS.scenarioId, String(activeScenarioId));
      localStorage.setItem(LS.scenarioNotes, JSON.stringify(scenarioNotes));
      localStorage.setItem(LS.scenarioScores, JSON.stringify(scenarioScores));
      if (isShuffle) {
        localStorage.setItem(LS.order, JSON.stringify(order));
      } else {
        localStorage.removeItem(LS.order);
      }
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  function restoreState() {
    try {
      const savedAnswers = localStorage.getItem(LS.answers) || localStorage.getItem('test_eng_user_answers');
      if (savedAnswers) userAnswers = JSON.parse(savedAnswers) || {};

      const savedNotes = localStorage.getItem(LS.scenarioNotes);
      if (savedNotes) scenarioNotes = JSON.parse(savedNotes) || {};

      const savedScores = localStorage.getItem(LS.scenarioScores);
      if (savedScores) scenarioScores = JSON.parse(savedScores) || {};

      const savedScId = parseInt(localStorage.getItem(LS.scenarioId), 10);
      if (!isNaN(savedScId) && typeof SCENARIOS !== 'undefined' && SCENARIOS.some(s => s.id === savedScId)) {
        activeScenarioId = savedScId;
      }

      const savedScope = localStorage.getItem(LS.scope) || 'all';
      const savedWeek = localStorage.getItem(LS.week) || 'none';
      activeScope = savedScope;
      activeWeek = savedWeek;
      filteredIndices = computeFilteredIndices();
      if (filteredIndices.length === 0) {
        activeScope = 'all';
        activeWeek = 'none';
        filteredIndices = computeFilteredIndices();
      }

      const savedShuffle = localStorage.getItem(LS.shuffle);
      if (savedShuffle === 'true') {
        isShuffle = true;
        shuffleBtn.classList.add('active');
        shuffleText.innerText = "Karışık: Açık";
        resetShuffleBtn.style.display = "inline-flex";
        const savedOrder = localStorage.getItem(LS.order);
        if (savedOrder) {
          const parsedOrder = JSON.parse(savedOrder);
          if (Array.isArray(parsedOrder) && parsedOrder.length === filteredIndices.length) {
            order = parsedOrder;
          } else {
            order = shuffleArray(filteredIndices);
          }
        } else {
          order = shuffleArray(filteredIndices);
        }
      } else {
        order = [...filteredIndices];
      }

      const savedIdx = parseInt(localStorage.getItem(LS.index), 10);
      if (!isNaN(savedIdx) && savedIdx >= 0 && savedIdx < order.length) {
        currentIndex = savedIdx;
      }

      // Pill & dropdown sync
      filterPills.forEach(p => p.classList.toggle('active', p.dataset.scope === activeScope));
      if (activeScope === 'week') {
        weekSelect.value = String(activeWeek);
        weekSelect.classList.add('active');
      }

      const savedView = localStorage.getItem(LS.view) || 'quiz';
      currentView = savedView;
    } catch (e) {
      console.warn('LocalStorage restore error:', e);
      filteredIndices = computeFilteredIndices();
      order = [...filteredIndices];
    }
  }

  // Shuffle
  shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    if (isShuffle) {
      order = shuffleArray(filteredIndices);
      shuffleBtn.classList.add('active');
      shuffleText.innerText = "Karışık: Açık";
      resetShuffleBtn.style.display = "inline-flex";
      currentIndex = 0;
    } else {
      order = [...filteredIndices];
      shuffleBtn.classList.remove('active');
      shuffleText.innerText = "Karışık: Kapalı";
      resetShuffleBtn.style.display = "none";
      currentIndex = 0;
    }
    saveState();
    buildJumpGrid();
    renderQuestion();
  });

  resetShuffleBtn.addEventListener('click', () => {
    if (isShuffle) {
      order = shuffleArray(filteredIndices);
      currentIndex = 0;
      saveState();
      buildJumpGrid();
      renderQuestion();
    }
  });

  if (resetProgressBtn) {
    resetProgressBtn.addEventListener('click', () => {
      if (!confirm('Soru bankasındaki tüm işaretlenmiş cevapları sıfırlamak istiyor musun?')) return;
      userAnswers = {};
      currentIndex = 0;
      try {
        localStorage.removeItem(LS.answers);
        localStorage.removeItem('test_eng_user_answers');
      } catch (e) {}
      saveState();
      renderQuestion();
    });
  }

  // Güvenli Geçiş
  let isTransitioning = false;
  function goToNextQuestion() {
    if (isTransitioning) return;
    if (currentIndex < order.length - 1) {
      isTransitioning = true;
      currentIndex++;
      saveState();
      renderQuestion();
      setTimeout(() => { isTransitioning = false; }, 260);
    }
  }

  function updateProgressStats() {
    const solvedInScope = order.filter(idx => {
      const q = QUESTIONS[idx];
      return userAnswers[q.id] && userAnswers[q.id].solved;
    }).length;
    progressStats.innerText = `Çözülen: ${solvedInScope} / ${order.length}`;
  }

  // Soruyu Çiz
  function renderQuestion() {
    const total = order.length;
    if (total === 0) return;

    const q = QUESTIONS[order[currentIndex]];
    setExplanationState(false);

    counterEl.innerText = `Soru: ${currentIndex + 1} / ${total}`;
    jumpBtnLabel.innerText = `${currentIndex + 1} / ${total}`;
    const examType = q.chapter <= 6 ? 'Vize' : 'Final';
    topicBadgeEl.innerText = `Week ${q.chapter} (${examType}) • ${q.topic}`;
    questionTextEl.innerText = `${q.id}. ${q.question}`;

    optionsContainerEl.innerHTML = '';
    const state = userAnswers[q.id] || { solved: false, wrongAttempts: [] };

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.setAttribute('data-index', optIdx);

      const letterSpan = document.createElement('span');
      letterSpan.style.fontWeight = 'bold';
      letterSpan.innerText = `${optionLetters[optIdx]}) `;

      const textSpan = document.createElement('span');
      textSpan.innerText = optText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);

      if (state.solved) {
        if (optIdx === q.answer) {
          btn.classList.add('correct');
        } else {
          btn.disabled = true;
          if (state.wrongAttempts && state.wrongAttempts.includes(optIdx)) {
            btn.classList.add('wrong');
          }
        }
      } else if (state.wrongAttempts && state.wrongAttempts.includes(optIdx)) {
        btn.classList.add('wrong');
        btn.disabled = true;
      }

      btn.addEventListener('click', () => handleOptionSelect(q, optIdx));
      optionsContainerEl.appendChild(btn);
    });

    prevBtn.disabled = (currentIndex === 0);
    nextBtn.disabled = (currentIndex === total - 1);

    updateProgressStats();
    updateJumpGridStatus();
  }

  function handleOptionSelect(q, selectedIdx) {
    if (!userAnswers[q.id]) {
      userAnswers[q.id] = { solved: false, wrongAttempts: [] };
    }
    const state = userAnswers[q.id];
    const buttons = optionsContainerEl.querySelectorAll('.option-btn');
    const clickedBtn = buttons[selectedIdx];

    if (selectedIdx === q.answer) {
      if (!state.solved) {
        state.solved = true;
        clickedBtn.classList.remove('wrong');
        clickedBtn.classList.add('correct');
        buttons.forEach((btn, idx) => {
          if (idx !== q.answer) btn.disabled = true;
        });
        saveState();
        updateProgressStats();
        updateJumpGridStatus();
      } else {
        goToNextQuestion();
      }
    } else if (!state.solved) {
      if (!state.wrongAttempts.includes(selectedIdx)) {
        state.wrongAttempts.push(selectedIdx);
      }
      clickedBtn.classList.add('wrong');
      clickedBtn.disabled = true;
      saveState();
      updateJumpGridStatus();
    }
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      saveState();
      renderQuestion();
    }
  });
  nextBtn.addEventListener('click', () => goToNextQuestion());

  // Klavye Kısayolları (Yalnızca Soru Bankası açıkken ve input odakta değilken)
  document.addEventListener('keydown', (e) => {
    if (currentView !== 'quiz') return;
    if (jumpMenu.classList.contains('open')) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'ArrowLeft' && currentIndex > 0) {
      currentIndex--;
      saveState();
      renderQuestion();
    } else if (e.key === 'ArrowRight' && currentIndex < order.length - 1) {
      goToNextQuestion();
    } else if (e.key.toLowerCase() === 'e') {
      setExplanationState(!isExplanationOpen);
    } else {
      const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      const selectedIndex = keyMap[e.key.toLowerCase()];
      if (selectedIndex !== undefined) {
        const q = QUESTIONS[order[currentIndex]];
        handleOptionSelect(q, selectedIndex);
      }
    }
  });

  // Hızlı Soru Atlama Menüsü
  function buildJumpGrid() {
    jumpGrid.innerHTML = '';
    jumpMenuTitle.innerText = `Soru Seç (Toplam ${order.length})`;
    for (let i = 0; i < order.length; i++) {
      const itemBtn = document.createElement('div');
      itemBtn.className = 'jump-item';
      itemBtn.innerText = i + 1;
      itemBtn.title = `Soru #${QUESTIONS[order[i]].id} (Week ${QUESTIONS[order[i]].chapter})`;
      itemBtn.addEventListener('click', () => {
        currentIndex = i;
        saveState();
        renderQuestion();
        jumpMenu.classList.remove('open');
      });
      jumpGrid.appendChild(itemBtn);
    }
    updateJumpGridStatus();
  }

  function updateJumpGridStatus() {
    const items = jumpGrid.querySelectorAll('.jump-item');
    items.forEach((item, i) => {
      const q = QUESTIONS[order[i]];
      if (!q) return;
      const answerState = userAnswers[q.id];
      item.className = 'jump-item';
      if (i === currentIndex) item.classList.add('current');
      if (answerState) {
        if (answerState.solved) {
          item.classList.add('answered-correct');
        } else if (answerState.wrongAttempts && answerState.wrongAttempts.length > 0) {
          item.classList.add('answered-wrong');
        }
      }
    });
  }

  jumpDropdownBtn.addEventListener('click', () => {
    const isOpen = jumpMenu.classList.toggle('open');
    if (isOpen) updateJumpGridStatus();
  });
  closeJumpMenu.addEventListener('click', () => jumpMenu.classList.remove('open'));
  document.addEventListener('click', (e) => {
    if (!jumpDropdownBtn.contains(e.target) && !jumpMenu.contains(e.target)) {
      jumpMenu.classList.remove('open');
    }
  });

  // ========================================================
  // SENARYOLAR MODÜLÜ
  // ========================================================
  function buildScenarioSelector() {
    if (typeof SCENARIOS === 'undefined' || !Array.isArray(SCENARIOS)) return;
    scenarioSelector.innerHTML = '';
    SCENARIOS.forEach(sc => {
      const btn = document.createElement('button');
      btn.className = 'scenario-pill' + (sc.id === activeScenarioId ? ' active' : '');
      btn.innerText = `Senaryo ${sc.id} (${sc.weeks})`;
      btn.addEventListener('click', () => {
        activeScenarioId = sc.id;
        saveState();
        buildScenarioSelector();
        renderScenarioStage();
      });
      scenarioSelector.appendChild(btn);
    });
  }

  function computeScenarioTotal(sc) {
    let sum = 0;
    sc.parts.forEach(p => {
      const key = `${sc.id}_${p.label}`;
      const val = parseFloat(scenarioScores[key]);
      if (!isNaN(val)) sum += Math.min(p.points, Math.max(0, val));
    });
    return sum;
  }

  function renderScenarioStage() {
    if (typeof SCENARIOS === 'undefined') return;
    const sc = SCENARIOS.find(s => s.id === activeScenarioId) || SCENARIOS[0];
    scenarioStage.innerHTML = '';

    // Header & Context Card
    const headerCard = document.createElement('div');
    headerCard.className = 'scenario-header-card';

    const metaTop = document.createElement('div');
    metaTop.className = 'scenario-meta-top';
    metaTop.innerHTML = `<span class="topic-badge">${sc.badge}</span><span class="topic-badge">${sc.weeks} • ${sc.points} Puan</span>`;

    const titleEl = document.createElement('h2');
    titleEl.className = 'scenario-title';
    titleEl.innerText = sc.title;

    const sumEl = document.createElement('p');
    sumEl.className = 'scenario-summary';
    sumEl.innerText = sc.summary;

    const ctxEl = document.createElement('pre');
    ctxEl.className = 'scenario-context';
    ctxEl.innerText = sc.context;

    const scoreBar = document.createElement('div');
    scoreBar.className = 'scenario-score-bar';
    const scoreText = document.createElement('span');
    scoreText.id = 'scenarioTotalScore';
    scoreText.innerText = `Öz-Değerlendirme Puanın: ${computeScenarioTotal(sc)} / ${sc.points}`;
    scoreBar.appendChild(scoreText);

    headerCard.appendChild(metaTop);
    headerCard.appendChild(titleEl);
    headerCard.appendChild(sumEl);
    headerCard.appendChild(ctxEl);
    headerCard.appendChild(scoreBar);
    scenarioStage.appendChild(headerCard);

    // Sub-parts a, b, c, d
    sc.parts.forEach(p => {
      const partKey = `${sc.id}_${p.label}`;
      const card = document.createElement('div');
      card.className = 'scenario-part-card';

      const ph = document.createElement('div');
      ph.className = 'part-header';
      ph.innerHTML = `
        <span class="part-title">Bölüm (${p.label}) — ${p.points} Puan</span>
        <span class="part-tags">${p.pc}</span>
      `;

      const promptEl = document.createElement('div');
      promptEl.className = 'part-prompt';
      promptEl.innerText = p.prompt;

      const ta = document.createElement('textarea');
      ta.className = 'scratchpad';
      ta.placeholder = `(${p.label}) için kendi cevabını / notlarını buraya yazabilirsin (otomatik kaydedilir)...`;
      ta.value = scenarioNotes[partKey] || '';
      ta.addEventListener('input', () => {
        scenarioNotes[partKey] = ta.value;
        saveState();
      });

      const actions = document.createElement('div');
      actions.className = 'part-actions';

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'explain-btn';
      toggleBtn.innerHTML = '<span>💡</span> <span>Model Cevap &amp; Rubriği Göster</span>';

      const rubricBox = document.createElement('div');
      rubricBox.className = 'rubric-box';
      rubricBox.style.display = 'none';
      rubricBox.innerText = p.rubric;

      toggleBtn.addEventListener('click', () => {
        const open = rubricBox.style.display === 'none';
        rubricBox.style.display = open ? 'block' : 'none';
        toggleBtn.classList.toggle('active', open);
        toggleBtn.innerHTML = open
          ? '<span>💡</span> <span>Model Cevap &amp; Rubriği Gizle</span>'
          : '<span>💡</span> <span>Model Cevap &amp; Rubriği Göster</span>';
      });

      const gradeWrap = document.createElement('label');
      gradeWrap.className = 'self-grade-wrap';
      gradeWrap.innerText = 'Kendine Puan: ';
      const gradeInput = document.createElement('input');
      gradeInput.type = 'number';
      gradeInput.min = '0';
      gradeInput.max = String(p.points);
      gradeInput.className = 'self-grade-input';
      gradeInput.value = scenarioScores[partKey] !== undefined ? scenarioScores[partKey] : '';
      gradeInput.placeholder = '0';
      gradeInput.addEventListener('input', () => {
        scenarioScores[partKey] = gradeInput.value;
        saveState();
        const totalEl = document.getElementById('scenarioTotalScore');
        if (totalEl) totalEl.innerText = `Öz-Değerlendirme Puanın: ${computeScenarioTotal(sc)} / ${sc.points}`;
      });
      const maxSpan = document.createElement('span');
      maxSpan.innerText = `/ ${p.points}`;
      gradeWrap.appendChild(gradeInput);
      gradeWrap.appendChild(maxSpan);

      actions.appendChild(toggleBtn);
      actions.appendChild(gradeWrap);

      card.appendChild(ph);
      card.appendChild(promptEl);
      card.appendChild(ta);
      card.appendChild(actions);
      card.appendChild(rubricBox);
      scenarioStage.appendChild(card);
    });
  }

  // Başlatma
  restoreState();
  buildJumpGrid();
  buildScenarioSelector();
  renderQuestion();
  switchView(currentView);
});
