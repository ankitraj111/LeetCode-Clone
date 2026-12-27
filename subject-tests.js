/* ==================== SUBJECT-WISE NOTES, FAANG/APPLE Q&A & TEST ENGINE ==================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'faang_subject_tests_v1';

  function getChapters() {
    return [...(window.SUBJECT_CS_CHAPTERS || []), ...(window.SUBJECT_DSA_CHAPTERS || [])];
  }

  function loadResults() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  let results = loadResults(); // { [testId]: { bestPct, lastPct, attempts, lastDate, lastScore, total } }
  function saveResults() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    } catch {}
  }

  let categoryFilter = 'All';
  let companyFilter = 'All';
  let selectedChapterId = null;
  let chapterTab = 'tests'; // 'notes' | 'tests' | 'coding'
  let activeQuiz = null;    // { chapterId, test, idx, answers, submitted, result, startMs }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getBridge() {
    return window.LC_BRIDGE || {
      getProblems: () => [],
      isSolved: () => false,
      openProblem: () => {},
      toast: () => {}
    };
  }

  function getChapterStats(ch) {
    const totalTests = ch.tests.length;
    let attempted = 0;
    let pctSum = 0;
    ch.tests.forEach((t) => {
      const r = results[t.id];
      if (r) {
        attempted++;
        pctSum += r.bestPct;
      }
    });
    const avgBest = attempted ? Math.round(pctSum / attempted) : 0;
    return { totalTests, attempted, avgBest };
  }

  function getGlobalStats(chapters) {
    let totalTests = 0;
    let totalQuestions = 0;
    let attemptedTests = 0;
    let pctSum = 0;
    chapters.forEach((ch) => {
      ch.tests.forEach((t) => {
        totalTests++;
        totalQuestions += t.questions.length;
        const r = results[t.id];
        if (r) {
          attemptedTests++;
          pctSum += r.bestPct;
        }
      });
    });
    return {
      totalChapters: chapters.length,
      totalTests,
      totalQuestions,
      attemptedTests,
      overallPct: attemptedTests ? Math.round(pctSum / attemptedTests) : 0
    };
  }

  function renderRing(pct, size = 104) {
    const stroke = 9;
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const dash = circ * (pct / 100);
    const color = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--yellow)' : 'var(--red)';
    return `
      <div class="st-ring" style="width:${size}px;height:${size}px">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--bg-surface-3)" stroke-width="${stroke}" />
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${dash} ${circ}" stroke-linecap="round" />
        </svg>
        <div class="st-ring-text">
          <strong style="color:${color}">${pct}%</strong>
          <span>Score</span>
        </div>
      </div>
    `;
  }

  function companyChips(list) {
    return (list || [])
      .map((c) => `<span class="st-comp-chip ${c === 'Apple' ? 'apple' : ''}">${esc(c)}</span>`)
      .join('');
  }

  function renderHome(chapters) {
    const g = getGlobalStats(chapters);
    const filtered = chapters.filter((ch) => categoryFilter === 'All' || ch.category === categoryFilter);
    const cats = ['All', 'Core CS', 'System Design', 'Striver-180 DSA'];

    return `
      <div class="st-wrap">
        <div class="st-top-stats">
          <div class="st-stat-card"><strong>${g.totalChapters}</strong><span>Subject Chapters (CS + Striver-180)</span></div>
          <div class="st-stat-card"><strong>${g.totalTests}</strong><span>Distinct FAANG &amp; Apple Tests</span></div>
          <div class="st-stat-card"><strong>${g.totalQuestions}</strong><span>English Test Questions</span></div>
          <div class="st-stat-card"><strong style="color:${g.overallPct >= 75 ? 'var(--green)' : 'var(--brand)'}">${g.overallPct}%</strong><span>Average Score (${g.attemptedTests}/${g.totalTests} taken)</span></div>
        </div>

        <div class="st-section-head">
          <h2>Subject-Wise Chapters &amp; Test Series</h2>
          <div class="st-cat-pills">
            ${cats.map((c) => `<button class="topic-pill ${categoryFilter === c ? 'active' : ''}" data-st-cat="${esc(c)}">${esc(c)}</button>`).join('')}
          </div>
        </div>

        <div class="st-grid">
          ${filtered.map((ch) => {
            const s = getChapterStats(ch);
            const progW = s.totalTests ? Math.round((s.attempted / s.totalTests) * 100) : 0;
            return `
              <button class="st-chapter-card" data-st-open="${esc(ch.id)}">
                <div class="st-card-top">
                  <div class="st-badge" style="background:${ch.color}">${esc(ch.short)}</div>
                  <div>
                    <h3>${esc(ch.name)}</h3>
                    <span class="st-card-cat">${esc(ch.category)} &bull; ${ch.tests.length} Tests</span>
                  </div>
                </div>
                <p class="st-card-desc">${esc(ch.summary)}</p>
                <div class="st-company-row">${companyChips(ch.companies)}</div>
                <div class="st-progress-bar"><div class="st-progress-fill" style="width:${progW}%"></div></div>
                <div class="st-card-footer">
                  <span>${s.attempted}/${s.totalTests} tests taken</span>
                  <span class="st-score-pill">${s.attempted ? `Best: ${s.avgBest}%` : 'Start →'}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderQuizView(ch) {
    const t = activeQuiz.test;
    if (activeQuiz.submitted && activeQuiz.result) {
      const res = activeQuiz.result;
      const verdict = res.pct >= 80 ? 'Excellent! Interview Ready 🎉' : res.pct >= 60 ? 'Good Progress — Revise Missed Qs' : 'Needs Revision — Review Notes & Retake';
      const nextIdx = ch.tests.findIndex((x) => x.id === t.id) + 1;
      const nextTest = ch.tests[nextIdx];

      return `
        <div class="st-result-hero">
          ${renderRing(res.pct)}
          <div style="flex:1;min-width:200px">
            <h3 style="font-size:18px;margin-bottom:4px">${esc(t.title)}</h3>
            <p style="font-weight:600;color:var(--brand);margin-bottom:8px">${verdict}</p>
            <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px">
              <span style="color:var(--green)">✓ Correct: <b>${res.correct}</b></span>
              <span style="color:var(--red)">✗ Wrong: <b>${res.wrong}</b></span>
              <span style="color:var(--text-muted)">○ Skipped: <b>${res.skipped}</b></span>
              <span>Time: <b>${res.timeStr}</b></span>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
              <button class="btn-secondary" data-st-retake="${esc(t.id)}">Retake Test</button>
              ${nextTest ? `<button class="btn-submit" data-st-start-test="${esc(nextTest.id)}">Next: Test ${nextIdx + 1} →</button>` : ''}
              <button class="btn-secondary" data-st-exit-quiz="1">All Tests</button>
            </div>
          </div>
        </div>

        <h4 style="margin-bottom:10px;font-size:14px">Answer Review &amp; Explanations</h4>
        ${t.questions.map((q, qi) => {
          const picked = activeQuiz.answers[qi];
          const ok = picked === q.ans;
          return `
            <div class="st-review-item ${ok ? 'ok' : 'bad'}">
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                <strong>Q${qi + 1}. ${esc(q.q)}</strong>
                <span class="st-comp-chip ${q.company === 'Apple' ? 'apple' : ''}">${esc(q.company)}</span>
              </div>
              <div style="font-size:12.5px;margin-bottom:4px">
                Your answer: <b style="color:${ok ? 'var(--green)' : 'var(--red)'}">${picked !== undefined ? esc(q.options[picked]) : 'Skipped'}</b>
                ${!ok ? ` &nbsp;|&nbsp; Correct: <b style="color:var(--green)">${esc(q.options[q.ans])}</b>` : ''}
              </div>
              <p style="font-size:12.5px;color:var(--text-secondary)"><strong>Explanation:</strong> ${esc(q.exp)}</p>
            </div>
          `;
        }).join('')}
      `;
    }

    const q = t.questions[activeQuiz.idx];
    const picked = activeQuiz.answers[activeQuiz.idx];
    const answeredCount = Object.keys(activeQuiz.answers).length;
    const keys = ['A', 'B', 'C', 'D'];

    return `
      <div class="st-quiz-head">
        <div>
          <h3 style="font-size:16px">${esc(t.title)}</h3>
          <span class="muted-text">${answeredCount}/${t.questions.length} answered &bull; ${esc(t.difficulty)}</span>
        </div>
        <button class="btn-secondary" data-st-exit-quiz="1">← Back to Tests</button>
      </div>

      <div class="st-progress-bar" style="margin-bottom:12px">
        <div class="st-progress-fill" style="width:${Math.round((answeredCount / t.questions.length) * 100)}%;background:var(--brand)"></div>
      </div>

      <div class="st-q-pills">
        ${t.questions.map((_, i) => `
          <button class="st-q-pill ${i === activeQuiz.idx ? 'current' : ''} ${activeQuiz.answers[i] !== undefined ? 'answered' : ''}" data-st-qidx="${i}">${i + 1}</button>
        `).join('')}
      </div>

      <div class="st-q-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="meta-pill">Question ${activeQuiz.idx + 1} of ${t.questions.length}</span>
          <span class="st-comp-chip ${q.company === 'Apple' ? 'apple' : ''}">Frequently asked at ${esc(q.company)}</span>
        </div>
        <div class="st-q-prompt">${esc(q.q)}</div>
        <div class="st-opt-list">
          ${q.options.map((opt, oi) => `
            <button class="st-opt-btn ${picked === oi ? 'selected' : ''}" data-st-pick="${oi}">
              <span class="st-opt-key">${keys[oi]}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join('')}
        </div>
        <div class="st-quiz-actions">
          <button class="btn-secondary" data-st-prev="1" ${activeQuiz.idx === 0 ? 'disabled style="opacity:0.45"' : ''}>← Previous</button>
          <div style="display:flex;gap:8px">
            ${activeQuiz.idx < t.questions.length - 1 ? `<button class="btn-secondary" data-st-next="1">Next →</button>` : ''}
            <button class="btn-submit" data-st-submit-quiz="1">Submit Test</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderChapterDetail(ch) {
    const s = getChapterStats(ch);
    const faqs = (ch.faqs || []).filter((f) => companyFilter === 'All' || (f.companies || []).includes(companyFilter));
    const linkedProblems = ch.dsaModule
      ? getBridge().getProblems().filter((p) => p.moduleName === ch.dsaModule)
      : [];

    let leftBody = '';
    if (activeQuiz && activeQuiz.chapterId === ch.id) {
      leftBody = renderQuizView(ch);
    } else if (chapterTab === 'notes') {
      leftBody = `<div class="st-notes">${ch.notes}</div>`;
    } else if (chapterTab === 'coding' && linkedProblems.length) {
      leftBody = `
        <h3 style="font-size:15px;margin-bottom:6px">Striver-180 Practice Problems (${linkedProblems.length})</h3>
        <p class="muted-text" style="margin-bottom:10px">Click any problem to open it directly in the coding workspace.</p>
        <div class="st-linked-list">
          ${linkedProblems.map((p) => `
            <button class="st-linked-btn" data-st-open-prob="${p.id}">
              <span><b>${p.id}. ${esc(p.title)}</b> <span class="muted-text">• ${esc(p.patternName)}</span></span>
              <span class="diff-badge diff-${p.difficulty}">${getBridge().isSolved(p.id) ? 'Solved ✓' : p.difficulty}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      leftBody = `
        <div class="st-test-list">
          ${ch.tests.map((t) => {
            const r = results[t.id];
            return `
              <div class="st-test-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                  <h4>${esc(t.title)}</h4>
                  ${r ? `<span class="st-score-pill">${r.bestPct}%</span>` : ''}
                </div>
                <div class="st-test-meta">
                  <span>${t.questions.length} MCQs &bull; ${esc(t.difficulty)}</span>
                  <span>${r ? `Attempts: ${r.attempts}` : 'Not taken'}</span>
                </div>
                <div class="st-company-row">${companyChips(t.companies.slice(0, 4))}</div>
                <button class="${r ? 'btn-secondary' : 'btn-submit'}" data-st-start-test="${esc(t.id)}" style="margin-top:auto">
                  ${r ? `Retake (Last: ${r.lastPct}%)` : 'Start Test →'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    const compPills = ['All', 'Apple', 'Google', 'Amazon', 'Meta', 'Microsoft'];

    return `
      <div class="st-wrap">
        <div class="st-detail-head">
          <div class="st-detail-title">
            <button class="btn-secondary" data-st-back="1">← All Subjects</button>
            <div class="st-badge" style="background:${ch.color}">${esc(ch.short)}</div>
            <div>
              <h2>${esc(ch.name)}</h2>
              <p>${s.attempted}/${s.totalTests} tests completed &bull; Average best score: <b style="color:var(--green)">${s.avgBest}%</b></p>
            </div>
          </div>
          <div class="st-company-row">${companyChips(ch.companies)}</div>
        </div>

        <div class="st-split">
          <!-- Left: Tests / Notes / Coding -->
          <div class="st-panel">
            <div class="st-panel-tabs">
              <button class="pane-tab ${chapterTab === 'tests' && !activeQuiz ? 'active' : ''}" data-st-chtab="tests">Tests (${ch.tests.length})</button>
              <button class="pane-tab ${chapterTab === 'notes' && !activeQuiz ? 'active' : ''}" data-st-chtab="notes">Chapter Notes</button>
              ${linkedProblems.length ? `<button class="pane-tab ${chapterTab === 'coding' && !activeQuiz ? 'active' : ''}" data-st-chtab="coding">Striver-180 Problems (${linkedProblems.length})</button>` : ''}
            </div>
            <div class="st-panel-body">${leftBody}</div>
          </div>

          <!-- Right: Dedicated FAANG & Apple Questions Side Panel -->
          <aside class="st-panel">
            <div class="st-faq-head">
              <h3>FAANG &amp; Apple Questions (${faqs.length})</h3>
              <div class="st-company-row">
                ${compPills.map((c) => `<button class="topic-pill ${companyFilter === c ? 'active' : ''}" data-st-comp="${c}" style="padding:3px 9px;font-size:11px">${c}</button>`).join('')}
              </div>
            </div>
            <div class="st-faq-list">
              ${faqs.length
                ? faqs.map((f, i) => `
                  <div class="st-faq-item">
                    <button class="st-faq-q" data-st-faq="${i}">
                      <span>${esc(f.q)}</span>
                      <span style="flex-shrink:0;color:var(--text-muted)">+</span>
                    </button>
                    <div class="st-faq-a" hidden>
                      <div class="st-company-row" style="margin-bottom:6px">${companyChips(f.companies)}</div>
                      <p>${esc(f.a)}</p>
                    </div>
                  </div>
                `).join('')
                : `<p class="muted-text">No FAQs for ${esc(companyFilter)} in this chapter yet. Try "All".</p>`
              }
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function renderHTML() {
    const chapters = getChapters();
    if (!selectedChapterId) return renderHome(chapters);
    const ch = chapters.find((c) => c.id === selectedChapterId);
    if (!ch) { selectedChapterId = null; return renderHome(chapters); }
    return renderChapterDetail(ch);
  }

  function bind(root, rerender) {
    const chapters = getChapters();
    root.querySelectorAll('[data-st-cat]').forEach((b) => {
      b.addEventListener('click', () => { categoryFilter = b.dataset.stCat; rerender(); });
    });
    root.querySelectorAll('[data-st-open]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedChapterId = b.dataset.stOpen;
        chapterTab = 'tests';
        companyFilter = 'All';
        activeQuiz = null;
        rerender();
      });
    });
    root.querySelectorAll('[data-st-back]').forEach((b) => {
      b.addEventListener('click', () => { selectedChapterId = null; activeQuiz = null; rerender(); });
    });
    root.querySelectorAll('[data-st-chtab]').forEach((b) => {
      b.addEventListener('click', () => { chapterTab = b.dataset.stChtab; activeQuiz = null; rerender(); });
    });
    root.querySelectorAll('[data-st-comp]').forEach((b) => {
      b.addEventListener('click', () => { companyFilter = b.dataset.stComp; rerender(); });
    });
    root.querySelectorAll('[data-st-faq]').forEach((b) => {
      b.addEventListener('click', () => {
        const ans = b.nextElementSibling;
        ans.hidden = !ans.hidden;
        b.querySelector('span:last-child').textContent = ans.hidden ? '+' : '−';
      });
    });
    root.querySelectorAll('[data-st-open-prob]').forEach((b) => {
      b.addEventListener('click', () => getBridge().openProblem(Number(b.dataset.stOpenProb)));
    });
    root.querySelectorAll('[data-st-start-test], [data-st-retake]').forEach((b) => {
      b.addEventListener('click', () => {
        const tid = b.dataset.stStartTest || b.dataset.stRetake;
        const ch = chapters.find((c) => c.id === selectedChapterId);
        const test = ch && ch.tests.find((t) => t.id === tid);
        if (!test) return;
        activeQuiz = { chapterId: ch.id, test, idx: 0, answers: {}, submitted: false, result: null, startMs: Date.now() };
        rerender();
      });
    });
    root.querySelectorAll('[data-st-exit-quiz]').forEach((b) => {
      b.addEventListener('click', () => { activeQuiz = null; chapterTab = 'tests'; rerender(); });
    });
    root.querySelectorAll('[data-st-qidx]').forEach((b) => {
      b.addEventListener('click', () => { activeQuiz.idx = Number(b.dataset.stQidx); rerender(); });
    });
    root.querySelectorAll('[data-st-pick]').forEach((b) => {
      b.addEventListener('click', () => { activeQuiz.answers[activeQuiz.idx] = Number(b.dataset.stPick); rerender(); });
    });
    root.querySelectorAll('[data-st-prev]').forEach((b) => {
      b.addEventListener('click', () => { if (activeQuiz.idx > 0) { activeQuiz.idx--; rerender(); } });
    });
    root.querySelectorAll('[data-st-next]').forEach((b) => {
      b.addEventListener('click', () => {
        if (activeQuiz.idx < activeQuiz.test.questions.length - 1) { activeQuiz.idx++; rerender(); }
      });
    });
    root.querySelectorAll('[data-st-submit-quiz]').forEach((b) => {
      b.addEventListener('click', () => {
        const t = activeQuiz.test;
        let correct = 0, wrong = 0, skipped = 0;
        t.questions.forEach((q, i) => {
          const a = activeQuiz.answers[i];
          if (a === undefined) skipped++;
          else if (a === q.ans) correct++;
          else wrong++;
        });
        const pct = Math.round((correct / t.questions.length) * 100);
        const secs = Math.max(1, Math.round((Date.now() - activeQuiz.startMs) / 1000));
        const timeStr = `${Math.floor(secs / 60)}m ${secs % 60}s`;
        const prev = results[t.id];
        results[t.id] = {
          bestPct: Math.max(pct, prev ? prev.bestPct : 0),
          lastPct: pct,
          attempts: (prev ? prev.attempts : 0) + 1,
          lastScore: correct,
          total: t.questions.length,
          lastDate: new Date().toISOString().slice(0, 10)
        };
        saveResults();
        activeQuiz.submitted = true;
        activeQuiz.result = { correct, wrong, skipped, pct, timeStr };
        getBridge().toast(`Test submitted! Score: ${pct}% (${correct}/${t.questions.length})`, pct >= 60 ? 'success' : 'warn');
        rerender();
      });
    });
  }

  window.SUBJECT_TESTS = { renderHTML, bind };
})();
