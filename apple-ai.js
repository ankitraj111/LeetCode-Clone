/* ==================== DEDICATED APPLE AI (IS&T · AiDP) PREP CONTROLLER ==================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'apple_ai_prep_v1';
  const D = () => window.APPLE_AI_DATA || {};

  function loadState() {
    try {
      return Object.assign(
        { planDone: {}, dsaDone: {}, testResults: {}, mockDrafts: {}, mockEvals: {} },
        JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      );
    } catch {
      return { planDone: {}, dsaDone: {}, testResults: {}, mockDrafts: {}, mockEvals: {} };
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  let activeTab = 'overview'; // overview | genai | sql | stack | dsa | projects
  let activeQuiz = null;      // { test, idx, answers, submitted, result }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getBridge() {
    return window.LC_BRIDGE || { getProblems: () => [], openProblem: () => {}, toast: () => {} };
  }

  function ring(pct, label = 'Ready', size = 100) {
    const stroke = 8, r = (size - stroke) / 2, circ = 2 * Math.PI * r;
    const dash = circ * (pct / 100);
    const col = pct >= 75 ? 'var(--green)' : pct >= 40 ? 'var(--brand)' : 'var(--blue)';
    return `
      <div class="st-ring" style="width:${size}px;height:${size}px">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--bg-surface-3)" stroke-width="${stroke}" />
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-dasharray="${dash} ${circ}" stroke-linecap="round" />
        </svg>
        <div class="st-ring-text"><strong>${pct}%</strong><span>${label}</span></div>
      </div>`;
  }

  function calcReadiness() {
    const data = D();
    const totalTasks = (data.studyPlan || []).reduce((a, w) => a + w.tasks.length, 0);
    const doneTasks = Object.keys(state.planDone).filter((k) => state.planDone[k]).length;
    const totalDsa = (data.dsaChecklist || []).length;
    const doneDsa = Object.keys(state.dsaDone).filter((k) => state.dsaDone[k]).length;
    const tests = data.tests || [];
    const testAvg = tests.length
      ? tests.reduce((a, t) => a + ((state.testResults[t.id] && state.testResults[t.id].bestPct) || 0), 0) / tests.length
      : 0;
    const planPct = totalTasks ? (doneTasks / totalTasks) * 100 : 0;
    const dsaPct = totalDsa ? (doneDsa / totalDsa) * 100 : 0;
    return Math.round(planPct * 0.35 + dsaPct * 0.25 + testAvg * 0.4);
  }

  function renderTestsStrip(group) {
    const tests = (D().tests || []).filter((t) => t.group === group);
    if (!tests.length) return '';
    if (activeQuiz && activeQuiz.test.group === group) return renderQuizRunner();

    return `
      <div class="st-test-list" style="margin-top:12px">
        ${tests.map((t) => {
          const r = state.testResults[t.id];
          return `
            <div class="st-test-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <h4>${esc(t.title)}</h4>
                ${r ? `<span class="st-score-pill">${r.bestPct}%</span>` : ''}
              </div>
              <div class="st-test-meta">
                <span>${t.questions.length} MCQs</span>
                <span>${r ? `Attempts: ${r.attempts}` : 'Not taken'}</span>
              </div>
              <button class="${r ? 'btn-secondary' : 'btn-submit'}" data-aa-start-test="${esc(t.id)}" style="margin-top:auto">
                ${r ? `Retake (Last: ${r.lastPct}%)` : 'Start Test →'}
              </button>
            </div>`;
        }).join('')}
      </div>`;
  }

  function renderQuizRunner() {
    const t = activeQuiz.test;
    if (activeQuiz.submitted && activeQuiz.result) {
      const res = activeQuiz.result;
      return `
        <div class="st-result-hero" style="margin-top:12px">
          ${ring(res.pct, 'Score', 96)}
          <div style="flex:1">
            <h3>${esc(t.title)}</h3>
            <p style="font-size:13px;margin:6px 0">
              <span style="color:var(--green)">✓ Correct: <b>${res.correct}</b></span> &nbsp;
              <span style="color:var(--red)">✗ Wrong: <b>${res.wrong}</b></span> &nbsp;
              <span>○ Skipped: <b>${res.skipped}</b></span>
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-secondary" data-aa-start-test="${esc(t.id)}">Retake</button>
              <button class="btn-secondary" data-aa-close-quiz="1">All Tests</button>
            </div>
          </div>
        </div>
        ${t.questions.map((q, i) => {
          const picked = activeQuiz.answers[i];
          const ok = picked === q.ans;
          return `
            <div class="st-review-item ${ok ? 'ok' : 'bad'}">
              <strong>Q${i + 1}. ${esc(q.q)}</strong>
              <div style="font-size:12.5px;margin:4px 0">
                Your answer: <b style="color:${ok ? 'var(--green)' : 'var(--red)'}">${picked !== undefined ? esc(q.options[picked]) : 'Skipped'}</b>
                ${!ok ? ` | Correct: <b style="color:var(--green)">${esc(q.options[q.ans])}</b>` : ''}
              </div>
              <p class="muted-text">${esc(q.exp)}</p>
            </div>`;
        }).join('')}`;
    }

    const q = t.questions[activeQuiz.idx];
    const picked = activeQuiz.answers[activeQuiz.idx];
    const keys = ['A', 'B', 'C', 'D'];
    return `
      <div class="st-q-card" style="margin-top:12px">
        <div class="st-quiz-head">
          <strong>${esc(t.title)} — Q${activeQuiz.idx + 1}/${t.questions.length}</strong>
          <button class="btn-secondary" data-aa-close-quiz="1">Exit</button>
        </div>
        <div class="st-q-prompt">${esc(q.q)}</div>
        <div class="st-opt-list">
          ${q.options.map((opt, oi) => `
            <button class="st-opt-btn ${picked === oi ? 'selected' : ''}" data-aa-pick="${oi}">
              <span class="st-opt-key">${keys[oi]}</span><span>${esc(opt)}</span>
            </button>`).join('')}
        </div>
        <div class="st-quiz-actions">
          <button class="btn-secondary" data-aa-prev="1" ${activeQuiz.idx === 0 ? 'disabled style="opacity:0.45"' : ''}>← Prev</button>
          <div style="display:flex;gap:8px">
            ${activeQuiz.idx < t.questions.length - 1 ? `<button class="btn-secondary" data-aa-next="1">Next →</button>` : ''}
            <button class="btn-submit" data-aa-submit-quiz="1">Submit Test</button>
          </div>
        </div>
      </div>`;
  }

  function renderOverview() {
    const data = D();
    return `
      <div class="aa-grid-2">
        <div class="aa-card">
          <h2>3-Week Evening Study Plan (3h/day)</h2>
          ${(data.studyPlan || []).map((w) => {
            const done = w.tasks.filter((t) => state.planDone[t.id]).length;
            return `
              <div class="aa-week">
                <div class="aa-week-head">
                  <strong>${esc(w.week)}</strong>
                  <span class="muted-text">${done}/${w.tasks.length} done</span>
                </div>
                <p class="muted-text" style="margin-bottom:8px">${esc(w.focus)}</p>
                ${w.tasks.map((t) => `
                  <label class="aa-task-row ${state.planDone[t.id] ? 'done' : ''}">
                    <input type="checkbox" data-aa-task="${esc(t.id)}" ${state.planDone[t.id] ? 'checked' : ''} />
                    <span><b>${esc(t.day)} (${esc(t.hrs)}):</b> ${esc(t.text)}</span>
                  </label>`).join('')}
              </div>`;
          }).join('')}
        </div>

        <div class="aa-card">
          <h2>Apple JD Fit &amp; Gap Analysis</h2>
          <table class="aa-table">
            <thead><tr><th>JD Area</th><th>Type</th><th>Action / Gap</th></tr></thead>
            <tbody>
              ${(data.jdMatrix || []).map((row) => `
                <tr>
                  <td><b>${esc(row.area)}</b><div class="muted-text" style="font-size:11.5px">${esc(row.have)}</div></td>
                  <td><span class="meta-pill">${esc(row.type)}</span></td>
                  <td style="font-size:12px">${esc(row.gap)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderGenAI() {
    const data = D();
    return `
      <div class="aa-grid-2">
        <div class="aa-card">
          <h2>GenAI, RAG &amp; Agentic AI — Deep Notes (30%)</h2>
          <div class="st-notes">${data.genaiNotes}</div>
          <h3 style="margin-top:20px">Practice Tests (3 Distinct Tests)</h3>
          ${renderTestsStrip('genai')}
        </div>
        <div class="aa-card">
          <h2>Top 10 Apple AI Questions (${data.genaiFaqs.length})</h2>
          ${data.genaiFaqs.map((f) => `
            <div class="st-faq-item" style="margin-bottom:8px">
              <button class="st-faq-q" data-aa-faq="1">
                <span>${esc(f.q)}</span><span style="color:var(--text-muted)">+</span>
              </button>
              <div class="st-faq-a" hidden>
                <span class="st-comp-chip apple" style="display:inline-block;margin-bottom:6px">${esc(f.tag)}</span>
                <p>${esc(f.a)}</p>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderSqlDesign() {
    const data = D();
    return `
      <div class="aa-grid-2">
        <div class="aa-card">
          <h2>SQL Window Functions &amp; Data Warehouse (15%)</h2>
          <div class="st-notes">${data.sqlDesignNotes}</div>
          <h3 style="margin-top:18px">Practice Tests (2 Distinct Tests)</h3>
          ${renderTestsStrip('sql')}
        </div>
        <div class="aa-card">
          <h2>5 Enterprise System Design Blueprints</h2>
          ${(data.systemDesigns || []).map((sd) => `
            <div class="aa-sd-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
                <strong>${esc(sd.title)}</strong>
                <span class="st-comp-chip apple">${esc(sd.focus)}</span>
              </div>
              <ul>${sd.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderStackML() {
    const data = D();
    return `
      <div class="aa-card">
        <h2>Python, Java &amp; Applied ML Fundamentals (20%)</h2>
        <div class="st-notes">${data.stackNotes}</div>
        <h3 style="margin-top:18px">Practice Tests (2 Distinct Tests)</h3>
        ${renderTestsStrip('stack')}
      </div>`;
  }

  function renderDSA() {
    const data = D();
    const allProbs = getBridge().getProblems();
    return `
      <div class="aa-card">
        <h2>Apple SWE: AI — Priority Python DSA List (25%)</h2>
        <p class="muted-text" style="margin-bottom:12px">Target: 2 problems daily in Python, explaining time &amp; space complexity aloud.</p>
        ${(data.dsaChecklist || []).map((item) => {
          const match = item.refTitle ? allProbs.find((p) => p.title.toLowerCase() === item.refTitle.toLowerCase()) : null;
          return `
            <div class="aa-task-row ${state.dsaDone[item.id] ? 'done' : ''}" style="justify-content:space-between;align-items:center">
              <label style="display:flex;gap:10px;align-items:center;flex:1;cursor:pointer">
                <input type="checkbox" data-aa-dsa="${esc(item.id)}" ${state.dsaDone[item.id] ? 'checked' : ''} />
                <span><b>${esc(item.title)}</b> <span class="muted-text">&bull; ${esc(item.topic)} &bull; <code>${esc(item.comp)}</code></span></span>
              </label>
              ${match ? `<button class="btn-secondary" data-aa-open-prob="${match.id}" style="padding:4px 10px;font-size:12px">Open →</button>` : ''}
            </div>`;
        }).join('')}
      </div>`;
  }

  function renderProjectsMock() {
    const data = D();
    return `
      <div class="aa-grid-2">
        <div class="aa-card">
          <h2>Project Deep Dives (Bharat AI Wealth &amp; DRDO-ISSA)</h2>
          ${(data.projects || []).map((proj) => `
            <div style="margin-bottom:18px">
              <h3 style="color:var(--brand);margin-bottom:2px">${esc(proj.name)}</h3>
              <p class="muted-text" style="margin-bottom:8px">${esc(proj.subtitle)}</p>
              ${proj.questions.map((f) => `
                <div class="st-faq-item" style="margin-bottom:8px">
                  <button class="st-faq-q" data-aa-faq="1"><span>${esc(f.q)}</span><span>+</span></button>
                  <div class="st-faq-a" hidden><p>${esc(f.a)}</p></div>
                </div>`).join('')}
            </div>`).join('')}
        </div>

        <div class="aa-card">
          <h2>Apple Mock Interview Panel (6 Rounds)</h2>
          <p class="muted-text" style="margin-bottom:12px">Draft real answers from your experience — get instant rubric coverage feedback.</p>
          ${(data.mockQuestions || []).map((mq, i) => {
            const draft = state.mockDrafts[i] || '';
            const ev = state.mockEvals[i];
            return `
              <div class="aa-mock-card">
                <span class="st-comp-chip apple">${esc(mq.round)}</span>
                <p style="font-weight:600;margin-top:6px;font-size:13.5px">${esc(mq.prompt)}</p>
                <textarea data-aa-draft="${i}" placeholder="Write your answer here (English)...">${esc(draft)}</textarea>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:8px;flex-wrap:wrap">
                  <span class="muted-text" style="font-size:11.5px">Tip: ${esc(mq.tip)}</span>
                  <button class="btn-submit" data-aa-eval="${i}">Evaluate Answer</button>
                </div>
                ${ev ? `
                  <div class="aa-eval-box">
                    <strong>Rubric Score: ${ev.pct}%</strong> (${ev.words} words) &bull;
                    Matched concepts: <b>${ev.matched.join(', ') || 'None yet'}</b>
                    ${ev.missing.length ? `<div class="muted-text" style="margin-top:4px">Try adding: ${ev.missing.join(', ')}</div>` : ''}
                  </div>` : ''}
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function render() {
    const root = document.getElementById('view-apple-ai');
    if (!root) return;
    const data = D();
    const m = data.meta || {};
    const readiness = calcReadiness();

    const tabs = [
      { id: 'overview', label: 'Overview & 3-Week Plan' },
      { id: 'genai', label: 'GenAI, RAG & Agents (30%)' },
      { id: 'sql', label: 'SQL & System Design (15%)' },
      { id: 'stack', label: 'Python, Java & ML (20%)' },
      { id: 'dsa', label: 'DSA — Python (25%)' },
      { id: 'projects', label: 'Projects & Mock Interview (10%)' }
    ];

    let body = '';
    if (activeTab === 'overview') body = renderOverview();
    else if (activeTab === 'genai') body = renderGenAI();
    else if (activeTab === 'sql') body = renderSqlDesign();
    else if (activeTab === 'stack') body = renderStackML();
    else if (activeTab === 'dsa') body = renderDSA();
    else if (activeTab === 'projects') body = renderProjectsMock();

    root.innerHTML = `
      <div class="aa-shell">
        <div class="aa-hero">
          <div class="aa-hero-left">
            <div class="aa-role-kicker">Apple Target Role &bull; #${esc(m.roleNumber)}</div>
            <h1>${esc(m.role)} — ${esc(m.org)}</h1>
            <p class="muted-text">${esc(m.team)} &bull; ${esc(m.locations)}</p>
            <div class="aa-meta-row">
              <span class="aa-meta-chip submitted">● ${esc(m.status)}</span>
              <span class="aa-meta-chip">Referral: <b>${esc(m.referral)}</b></span>
              <span class="aa-meta-chip">Posted: ${esc(m.posted)}</span>
            </div>
          </div>
          ${ring(readiness, 'Readiness', 108)}
        </div>

        <div class="aa-weights">
          ${(data.weights || []).map((w) => `
            <button class="aa-weight-card" data-aa-tab="${esc(w.id)}">
              <div class="aa-weight-top">
                <strong style="color:${w.color}">${w.pct}%</strong>
                <span class="muted-text">→</span>
              </div>
              <h4>${esc(w.label)}</h4>
              <p>${esc(w.desc)}</p>
            </button>`).join('')}
        </div>

        <div class="aa-subnav">
          ${tabs.map((t) => `<button class="aa-tab ${activeTab === t.id ? 'active' : ''}" data-aa-tab="${t.id}">${t.label}</button>`).join('')}
        </div>

        ${body}
      </div>`;

    bind(root);
  }

  function bind(root) {
    root.querySelectorAll('[data-aa-tab]').forEach((b) => {
      b.addEventListener('click', () => { activeTab = b.dataset.aaTab; activeQuiz = null; render(); });
    });
    root.querySelectorAll('[data-aa-faq]').forEach((b) => {
      b.addEventListener('click', () => {
        const a = b.nextElementSibling;
        a.hidden = !a.hidden;
        b.querySelector('span:last-child').textContent = a.hidden ? '+' : '−';
      });
    });
    root.querySelectorAll('[data-aa-task]').forEach((cb) => {
      cb.addEventListener('change', () => { state.planDone[cb.dataset.aaTask] = cb.checked; saveState(); render(); });
    });
    root.querySelectorAll('[data-aa-dsa]').forEach((cb) => {
      cb.addEventListener('change', () => { state.dsaDone[cb.dataset.aaDsa] = cb.checked; saveState(); render(); });
    });
    root.querySelectorAll('[data-aa-open-prob]').forEach((b) => {
      b.addEventListener('click', () => getBridge().openProblem(Number(b.dataset.aaOpenProb)));
    });
    root.querySelectorAll('[data-aa-start-test]').forEach((b) => {
      b.addEventListener('click', () => {
        const t = (D().tests || []).find((x) => x.id === b.dataset.aaStartTest);
        if (!t) return;
        activeQuiz = { test: t, idx: 0, answers: {}, submitted: false, result: null };
        render();
      });
    });
    root.querySelectorAll('[data-aa-close-quiz]').forEach((b) => {
      b.addEventListener('click', () => { activeQuiz = null; render(); });
    });
    root.querySelectorAll('[data-aa-pick]').forEach((b) => {
      b.addEventListener('click', () => { activeQuiz.answers[activeQuiz.idx] = Number(b.dataset.aaPick); render(); });
    });
    root.querySelectorAll('[data-aa-prev]').forEach((b) => {
      b.addEventListener('click', () => { if (activeQuiz.idx > 0) { activeQuiz.idx--; render(); } });
    });
    root.querySelectorAll('[data-aa-next]').forEach((b) => {
      b.addEventListener('click', () => {
        if (activeQuiz.idx < activeQuiz.test.questions.length - 1) { activeQuiz.idx++; render(); }
      });
    });
    root.querySelectorAll('[data-aa-submit-quiz]').forEach((b) => {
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
        const prev = state.testResults[t.id];
        state.testResults[t.id] = { bestPct: Math.max(pct, prev ? prev.bestPct : 0), lastPct: pct, attempts: (prev ? prev.attempts : 0) + 1 };
        saveState();
        activeQuiz.submitted = true;
        activeQuiz.result = { correct, wrong, skipped, pct };
        getBridge().toast(`Apple AI Test Score: ${pct}% (${correct}/${t.questions.length})`, pct >= 60 ? 'success' : 'warn');
        render();
      });
    });
    root.querySelectorAll('[data-aa-draft]').forEach((ta) => {
      ta.addEventListener('input', () => { state.mockDrafts[ta.dataset.aaDraft] = ta.value; saveState(); });
    });
    root.querySelectorAll('[data-aa-eval]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.aaEval);
        const mq = (D().mockQuestions || [])[i];
        const text = (state.mockDrafts[i] || '').toLowerCase();
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const matched = mq.keywords.filter((k) => text.includes(k));
        const missing = mq.keywords.filter((k) => !text.includes(k)).slice(0, 5);
        const kwScore = Math.round((matched.length / mq.keywords.length) * 80);
        const lenScore = Math.min(20, Math.round((words / 60) * 20));
        state.mockEvals[i] = { pct: kwScore + lenScore, words, matched, missing };
        saveState();
        render();
      });
    });
  }

  window.APPLE_AI_APP = { render };
})();
