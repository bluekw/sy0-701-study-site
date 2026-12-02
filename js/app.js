(function () {
  "use strict";

  const STORAGE_KEY = "sy0_701_study_state_v1";
  const META = window.SY0_META;
  const CHAPTERS = [
    ...(window.SY0_CHAPTERS_PART1 || []),
    ...(window.SY0_CHAPTERS_PART2 || []),
    ...(window.SY0_CHAPTERS_PART3 || [])
  ];
  const QUIZZES = window.SY0_QUIZZES || [];
  const PBQS = window.SY0_PBQS || [];
  const LABS = window.SY0_LABS || [];
  const PORTS = window.SY0_PORTS || [];
  const ACRONYMS = window.SY0_ACRONYMS || [];

  function defaultState() {
    return {
      completedChapters: [],
      checkedEssentials: {},
      mistakes: [],
      quizStats: { totalAnswered: 0, totalCorrect: 0 },
      theme: "dark"
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        quizStats: { ...defaultState().quizStats, ...(parsed.quizStats || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
    updateSidebarMetrics();
  }

  // Runtime UI state
  const ui = {
    view: "dashboard",
    objDomainFilter: "ALL",
    chapterDomainFilter: "ALL",
    selectedChapterId: 1,
    quizTab: "mcq",
    quizFilterScope: "ALL", // ALL | D:1.0 | C:1
    quizCount: "10",
    quizTimerEnabled: false,
    session: null,
    timerId: null,
    pbqAnswers: {},
    pbqGraded: {},
    labTab: "hands-on",
    portSearch: "",
    portFilter: "ALL",
    acronymSearch: ""
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function domainBadgeClass(domainId) {
    const map = {
      "1.0": "badge-accent",
      "2.0": "badge-rose",
      "3.0": "badge-purple",
      "4.0": "badge-emerald",
      "5.0": "badge-amber"
    };
    return map[domainId] || "badge-muted";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️ 淺色" : "🌙 深色";
  }

  function updateSidebarMetrics() {
    const done = state.completedChapters.length;
    const total = CHAPTERS.length || 17;
    const pct = Math.round((done / total) * 100);
    const pill = document.getElementById("navChapterPill");
    const pctEl = document.getElementById("sidebarPct");
    const fillEl = document.getElementById("sidebarFill");
    const mistakeEl = document.getElementById("sidebarMistakeHint");
    if (pill) pill.textContent = `${done}/${total}`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (mistakeEl) mistakeEl.textContent = `錯題本：${state.mistakes.length} 題待複習`;
  }

  function stopTimer() {
    if (ui.timerId) {
      clearInterval(ui.timerId);
      ui.timerId = null;
    }
  }

  function setView(viewName, opts = {}) {
    stopTimer();
    ui.view = viewName;
    if (opts.chapterId) ui.selectedChapterId = opts.chapterId;
    if (opts.chapterDomainFilter !== undefined) ui.chapterDomainFilter = opts.chapterDomainFilter;
    if (opts.quizTab) ui.quizTab = opts.quizTab;
    if (opts.quizFilterScope) ui.quizFilterScope = opts.quizFilterScope;
    if (opts.labTab) ui.labTab = opts.labTab;

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });

    const crumbs = {
      dashboard: "總覽儀表板 · CompTIA Security+ (SY0-701)",
      chapters: "17 章節完整架構講義 · Chapple & Seidl",
      quiz: "原創模擬測驗、PBQ 與錯題本",
      labs: "實務攻防 Lab、Port 與縮寫速查"
    };
    document.getElementById("pageCrumb").textContent = crumbs[viewName] || "SY0-701";

    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    const root = document.getElementById("appView");
    if (!root) return;
    if (ui.view === "dashboard") renderDashboard(root);
    else if (ui.view === "chapters") renderChapters(root);
    else if (ui.view === "quiz") renderQuiz(root);
    else if (ui.view === "labs") renderLabs(root);
  }

  /* ===================== 1. DASHBOARD ===================== */
  function renderDashboard(root) {
    const doneCount = state.completedChapters.length;
    const totalCh = CHAPTERS.length;
    const pct = Math.round((doneCount / totalCh) * 100);
    const acc = state.quizStats.totalAnswered
      ? Math.round((state.quizStats.totalCorrect / state.quizStats.totalAnswered) * 100)
      : 0;
    const maxPages = Math.max(...CHAPTERS.map((c) => c.pageCount), 71);

    const domainCards = META.domains
      .map((d) => {
        const dDone = d.chapters.filter((cid) => state.completedChapters.includes(cid)).length;
        const dPct = Math.round((dDone / d.chapters.length) * 100);
        return `
          <div class="domain-row" data-jump-domain="${esc(d.id)}">
            <div class="domain-head">
              <div class="domain-name">${esc(d.id)} ${esc(d.nameZh)} <span class="muted">(${esc(d.nameEn)})</span></div>
              <span class="badge ${domainBadgeClass(d.id)}">占考題 ${d.weight}%</span>
            </div>
            <div class="domain-desc">${esc(d.desc)}</div>
            <div class="flex-between" style="font-size:12px; margin-bottom:4px;">
              <span class="muted">對應章節：${d.chapters.map((c) => `Ch.${String(c).padStart(2, "0")}`).join("、")}</span>
              <strong>${dDone}/${d.chapters.length} 章 (${dPct}%)</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${dPct}%; background:${d.color};"></div>
            </div>
          </div>`;
      })
      .join("");

    const chBars = CHAPTERS.map((ch) => {
      const w = Math.max(18, Math.round((ch.pageCount / maxPages) * 100));
      const isDone = state.completedChapters.includes(ch.id);
      return `
        <div class="ch-bar-item" data-jump-ch="${ch.id}" title="點擊開啟 ${esc(ch.code)} ${esc(ch.titleZh)}">
          <strong class="mono" style="color:var(--accent)">${esc(ch.code)}</strong>
          <div class="ch-bar-track">
            <div class="ch-bar-fill ${isDone ? "done" : ""}" style="width:${w}%"></div>
            <span class="ch-bar-label">${isDone ? "✓ " : ""}${esc(ch.titleZh)}</span>
          </div>
          <span class="muted mono" style="text-align:right">${ch.pageCount}頁</span>
        </div>`;
    }).join("");

    const filteredObjs =
      ui.objDomainFilter === "ALL"
        ? META.objectives
        : META.objectives.filter((o) => o.domain === ui.objDomainFilter);

    const objRows = filteredObjs
      .map(
        (o) => `
        <tr>
          <td><span class="badge ${domainBadgeClass(o.domain)}">${esc(o.id)}</span></td>
          <td>
            <div style="font-weight:700; color:var(--text-strong)">${esc(o.zh)}</div>
            <div class="muted" style="font-size:12px">${esc(o.en)}</div>
          </td>
          <td>
            ${o.chapters
              .map(
                (cid) =>
                  `<button class="obj-pill" data-jump-ch="${cid}">Ch.${String(cid).padStart(2, "0")}</button>`
              )
              .join("")}
          </td>
        </tr>`
      )
      .join("");

    root.innerHTML = `
      <section class="hero-banner">
        <div>
          <h1>CompTIA Security+ (SY0-701) 全書互動教學網</h1>
          <p>對應 <strong>${esc(META.book.authors)}</strong> 第 9 版全書 17 章（PDF 936 頁、正文 ${esc(META.book.bodyPageRange)}）與官方 5 大領域 28 條考綱。${esc(META.book.disclaimer)}</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="heroStartCh">📘 進入 17 章講義</button>
          <button class="btn" id="heroStartQuiz">🎯 開始模擬測驗</button>
          <button class="btn" id="heroStartLabs">🛠️ 實務攻防 Lab</button>
        </div>
      </section>

      <section class="grid-4 mb-16">
        <div class="stat-card">
          <div class="stat-label">SY0-701 考試規格</div>
          <div class="stat-val">${META.exam.maxQuestions} 題 / ${META.exam.durationMinutes} 分</div>
          <div class="stat-sub">及格線 ${META.exam.passingScore} / ${META.exam.maxScore}（選擇＋PBQ）</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">章節研讀進度</div>
          <div class="stat-val" style="color:var(--emerald)">${doneCount} / ${totalCh} 章</div>
          <div class="stat-sub">已完成 ${pct}%（自動保存於本機）</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">累計測驗正確率</div>
          <div class="stat-val" style="color:var(--accent)">${acc}%</div>
          <div class="stat-sub">累計作答 ${state.quizStats.totalAnswered} 題（答對 ${state.quizStats.totalCorrect} 題）</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">錯題本待複習</div>
          <div class="stat-val" style="color:${state.mistakes.length ? "var(--rose)" : "var(--emerald)"}">${state.mistakes.length} 題</div>
          <div class="stat-sub">內含 ${QUIZZES.length} 題原創題＋${PBQS.length} 題 PBQ</div>
        </div>
      </section>

      <section class="grid-2 mb-16">
        <div class="card">
          <div class="card-title">
            <span>🎯 五大考試領域權重與進度</span>
            <span class="muted" style="font-size:12px">點擊任一領域篩選對應章節</span>
          </div>
          ${domainCards}
        </div>

        <div class="card">
          <div class="card-title">
            <span>📚 全書 17 章篇幅比重（依原書實測頁數）</span>
            <span class="muted" style="font-size:12px">綠色＝已完成｜點擊跳轉</span>
          </div>
          <div class="muted mb-12" style="font-size:12.5px">
            最重五大長章：<strong>Ch.12 網路安全(71頁)</strong>、<strong>Ch.05 弱點測試(68頁)</strong>、<strong>Ch.07 密碼學(61頁)</strong>、<strong>Ch.06 應用安全(60頁)</strong>、<strong>Ch.16 治理合規(59頁)</strong>。
          </div>
          <div class="ch-bar-list">${chBars}</div>
        </div>
      </section>

      <section class="card">
        <div class="card-title">
          <span>🗺️ SY0-701 官方 28 條考綱 ↔ 書本章節對照矩陣（原書 p.37–38）</span>
        </div>
        <div class="filter-chips">
          ${["ALL", "1.0", "2.0", "3.0", "4.0", "5.0"]
            .map(
              (f) =>
                `<button class="chip ${ui.objDomainFilter === f ? "active" : ""}" data-obj-filter="${f}">${
                  f === "ALL" ? "全部領域 (28)" : `Domain ${f}`
                }</button>`
            )
            .join("")}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th style="width:90px">考綱編號</th><th>SY0-701 官方考試目標</th><th style="width:240px">對應書本章節（點擊閱讀）</th></tr>
            </thead>
            <tbody>${objRows}</tbody>
          </table>
        </div>
      </section>
    `;

    document.getElementById("heroStartCh").onclick = () => setView("chapters");
    document.getElementById("heroStartQuiz").onclick = () => setView("quiz");
    document.getElementById("heroStartLabs").onclick = () => setView("labs");

    root.querySelectorAll("[data-jump-domain]").forEach((el) => {
      el.onclick = () => {
        const dId = el.dataset.jumpDomain;
        const firstCh = CHAPTERS.find((c) => c.domains.includes(dId));
        setView("chapters", { chapterDomainFilter: dId, chapterId: firstCh ? firstCh.id : 1 });
      };
    });

    root.querySelectorAll("[data-jump-ch]").forEach((el) => {
      el.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: Number(el.dataset.jumpCh) });
    });

    root.querySelectorAll("[data-obj-filter]").forEach((btn) => {
      btn.onclick = () => {
        ui.objDomainFilter = btn.dataset.objFilter;
        renderDashboard(root);
      };
    });
  }

  /* ===================== 2. 17 CHAPTERS ===================== */
  function renderChapters(root) {
    const filtered =
      ui.chapterDomainFilter === "ALL"
        ? CHAPTERS
        : CHAPTERS.filter((c) => c.domains.includes(ui.chapterDomainFilter));

    let ch = filtered.find((c) => c.id === ui.selectedChapterId) || filtered[0] || CHAPTERS[0];
    ui.selectedChapterId = ch.id;

    const isDone = state.completedChapters.includes(ch.id);
    const chIndex = CHAPTERS.findIndex((c) => c.id === ch.id);
    const prevCh = chIndex > 0 ? CHAPTERS[chIndex - 1] : null;
    const nextCh = chIndex < CHAPTERS.length - 1 ? CHAPTERS[chIndex + 1] : null;

    const railHtml = filtered
      .map((c) => {
        const done = state.completedChapters.includes(c.id);
        return `
          <button class="rail-item ${c.id === ch.id ? "active" : ""}" data-select-ch="${c.id}">
            <div>
              <div class="rail-code">${esc(c.code)} · ${c.pageCount}頁</div>
              <div class="rail-title">${esc(c.titleZh)}</div>
              <div class="rail-meta">${c.domains.map((d) => `D${d}`).join(" / ")}</div>
            </div>
            <span class="check-dot ${done ? "done" : ""}">${done ? "✓" : ""}</span>
          </button>`;
      })
      .join("");

    const sectionsHtml = ch.sections
      .map(
        (s) => `
        <div class="section-card">
          <div class="section-head">
            <h3>${esc(s.titleZh)}</h3>
            <span class="section-en">${esc(s.titleEn)} · PDF p.${s.pdfPage}</span>
          </div>
          <ul class="kp-list">
            ${s.keyPoints.map((kp) => `<li>${kp}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");

    const tableHtml = ch.comparisonTable
      ? `
        <div class="mt-20">
          <h3 style="margin:0 0 10px; font-size:15.5px; color:var(--text-strong)">📌 ${esc(ch.comparisonTable.title)}</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>${ch.comparisonTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${ch.comparisonTable.rows
                  .map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`
      : "";

    const essentialsHtml = ch.essentials
      .map((item, idx) => {
        const key = `${ch.id}-${idx}`;
        const checked = !!state.checkedEssentials[key];
        return `
          <label class="checklist-item ${checked ? "checked" : ""}">
            <input type="checkbox" data-ess-key="${key}" ${checked ? "checked" : ""} />
            <span>${esc(item)}</span>
          </label>`;
      })
      .join("");

    const termsHtml = ch.terms
      .map(
        (t) => `
        <div class="term-card">
          <div class="term-head mono">${esc(t.term)}</div>
          <div class="term-zh">${esc(t.zh)}</div>
          <div class="term-desc">${esc(t.desc)}</div>
        </div>`
      )
      .join("");

    root.innerHTML = `
      <div class="chapters-layout">
        <aside class="chapter-rail">
          <div class="filter-chips">
            ${["ALL", "1.0", "2.0", "3.0", "4.0", "5.0"]
              .map(
                (f) =>
                  `<button class="chip ${ui.chapterDomainFilter === f ? "active" : ""}" data-ch-domain="${f}">${
                    f === "ALL" ? "全 17 章" : `D${f}`
                  }</button>`
              )
              .join("")}
          </div>
          <div>${railHtml}</div>
        </aside>

        <article class="card">
          <div class="flex-between mb-12">
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <span class="badge badge-accent mono">${esc(ch.code)}</span>
              <span class="badge badge-muted">原書 ${esc(ch.pdfPages)}（${ch.pageCount} 頁）</span>
              <span class="badge badge-amber">${esc(ch.priority)}</span>
              ${ch.domains.map((d) => `<span class="badge ${domainBadgeClass(d)}">Domain ${d}</span>`).join("")}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn ${isDone ? "btn-emerald" : ""}" id="toggleDoneBtn">
                ${isDone ? "✓ 已完成本章" : "○ 標記本章完成"}
              </button>
              <button class="btn btn-primary" id="practiceChapterBtn">🎯 做本章測驗</button>
            </div>
          </div>

          <h1 style="margin:0 0 4px; font-size:23px; color:var(--text-strong)">${esc(ch.titleZh)}</h1>
          <div class="muted mb-12" style="font-size:14px; font-weight:600">${esc(ch.titleEn)}</div>

          <div style="margin-bottom:14px; display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span class="muted" style="font-size:12px;">對應官方考綱：</span>
            ${ch.objectives.map((oid) => `<span class="badge badge-muted mono">Obj ${esc(oid)}</span>`).join("")}
          </div>

          <div class="callout callout-info" style="margin-top:0; margin-bottom:18px;">
            <strong>章節導讀：</strong>${esc(ch.summary)}
          </div>

          <h2 style="margin:0 0 12px; font-size:17px; color:var(--text-strong)">📖 章節核心結構講義</h2>
          ${sectionsHtml}

          ${tableHtml}

          <div class="mt-20">
            <h3 style="margin:0 0 10px; font-size:15.5px; color:var(--text-strong)">✅ Exam Essentials 考前必背檢核（勾選自動保存）</h3>
            ${essentialsHtml}
          </div>

          <div class="mt-20">
            <h3 style="margin:0 0 10px; font-size:15.5px; color:var(--text-strong)">🔑 本章高頻專有名詞與縮寫</h3>
            <div class="term-grid">${termsHtml}</div>
          </div>

          <div class="callout">
            <strong>💡 實務與應試秘訣：</strong>${ch.practicalTip}
          </div>

          <div class="flex-between mt-20" style="padding-top:16px; border-top:1px solid var(--border);">
            ${
              prevCh
                ? `<button class="btn" id="prevChBtn">← ${esc(prevCh.code)} ${esc(prevCh.titleZh)}</button>`
                : `<span></span>`
            }
            ${
              nextCh
                ? `<button class="btn btn-primary" id="nextChBtn">${esc(nextCh.code)} ${esc(nextCh.titleZh)} →</button>`
                : `<button class="btn btn-emerald" id="finishAllQuizBtn">🎯 前往全領域模擬考</button>`
            }
          </div>
        </article>
      </div>
    `;

    root.querySelectorAll("[data-ch-domain]").forEach((b) => {
      b.onclick = () => {
        ui.chapterDomainFilter = b.dataset.chDomain;
        renderChapters(root);
      };
    });

    root.querySelectorAll("[data-select-ch]").forEach((b) => {
      b.onclick = () => {
        ui.selectedChapterId = Number(b.dataset.selectCh);
        renderChapters(root);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    document.getElementById("toggleDoneBtn").onclick = () => {
      if (state.completedChapters.includes(ch.id)) {
        state.completedChapters = state.completedChapters.filter((id) => id !== ch.id);
      } else {
        state.completedChapters.push(ch.id);
      }
      saveState();
      renderChapters(root);
    };

    document.getElementById("practiceChapterBtn").onclick = () => {
      ui.session = null;
      setView("quiz", { quizTab: "mcq", quizFilterScope: `C:${ch.id}` });
      startQuizSession();
    };

    root.querySelectorAll("[data-ess-key]").forEach((cb) => {
      cb.onchange = () => {
        state.checkedEssentials[cb.dataset.essKey] = cb.checked;
        saveState();
        cb.closest(".checklist-item").classList.toggle("checked", cb.checked);
      };
    });

    const prevBtn = document.getElementById("prevChBtn");
    if (prevBtn) prevBtn.onclick = () => { ui.selectedChapterId = prevCh.id; renderChapters(root); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const nextBtn = document.getElementById("nextChBtn");
    if (nextBtn) nextBtn.onclick = () => { ui.selectedChapterId = nextCh.id; renderChapters(root); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const finishBtn = document.getElementById("finishAllQuizBtn");
    if (finishBtn) finishBtn.onclick = () => setView("quiz", { quizTab: "mcq", quizFilterScope: "ALL" });
  }

  /* ===================== 3. QUIZ, PBQ & MISTAKES ===================== */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getFilteredPool(scope) {
    if (scope === "MISTAKES") {
      return QUIZZES.filter((q) => state.mistakes.includes(q.id));
    }
    if (scope.startsWith("D:")) {
      const d = scope.slice(2);
      return QUIZZES.filter((q) => q.domain === d);
    }
    if (scope.startsWith("C:")) {
      const c = Number(scope.slice(2));
      return QUIZZES.filter((q) => q.chapter === c);
    }
    return QUIZZES.slice();
  }

  function startQuizSession(customQuestions = null) {
    stopTimer();
    const pool = customQuestions || shuffle(getFilteredPool(ui.quizFilterScope));
    if (!pool.length) {
      ui.session = null;
      render();
      return;
    }
    const maxN = ui.quizCount === "ALL" || customQuestions ? pool.length : Math.min(Number(ui.quizCount), pool.length);
    const selected = pool.slice(0, maxN);
    ui.session = {
      questions: selected,
      idx: 0,
      answers: {},
      finished: false,
      secondsLeft: ui.quizTimerEnabled ? selected.length * 60 : null
    };
    if (ui.quizTimerEnabled) {
      ui.timerId = setInterval(() => {
        if (!ui.session || ui.session.finished) { stopTimer(); return; }
        ui.session.secondsLeft -= 1;
        const tEl = document.getElementById("quizTimerBadge");
        if (tEl) tEl.textContent = formatTime(Math.max(0, ui.session.secondsLeft));
        if (ui.session.secondsLeft <= 0) {
          stopTimer();
          ui.session.finished = true;
          render();
        }
      }, 1000);
    }
    render();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuiz(root) {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${ui.quizTab === "mcq" ? "active" : ""}" data-qtab="mcq">📝 原創選擇題測驗（${QUIZZES.length} 題）</button>
        <button class="subtab ${ui.quizTab === "pbq" ? "active" : ""}" data-qtab="pbq">🧩 互動 PBQ 實作題（${PBQS.length} 大題）</button>
        <button class="subtab ${ui.quizTab === "mistakes" ? "active" : ""}" data-qtab="mistakes">📕 錯題本複習（${state.mistakes.length}）</button>
      </div>
      <div id="quizBody"></div>
    `;

    root.querySelectorAll("[data-qtab]").forEach((b) => {
      b.onclick = () => {
        stopTimer();
        ui.quizTab = b.dataset.qtab;
        renderQuiz(root);
      };
    });

    const body = document.getElementById("quizBody");
    if (ui.quizTab === "mcq") renderMcqTab(body);
    else if (ui.quizTab === "pbq") renderPbqTab(body);
    else renderMistakesTab(body);
  }

  function renderMcqTab(container) {
    const scopeOptions = [
      `<option value="ALL" ${ui.quizFilterScope === "ALL" ? "selected" : ""}>全書 17 章綜合模擬（${QUIZZES.length} 題）</option>`,
      `<optgroup label="依五大 Domain 篩選">`,
      ...META.domains.map(
        (d) => `<option value="D:${d.id}" ${ui.quizFilterScope === `D:${d.id}` ? "selected" : ""}>Domain ${d.id} ${esc(d.nameZh)}（${QUIZZES.filter((q) => q.domain === d.id).length} 題）</option>`
      ),
      `</optgroup>`,
      `<optgroup label="依單一章節篩選">`,
      ...CHAPTERS.map(
        (c) => `<option value="C:${c.id}" ${ui.quizFilterScope === `C:${c.id}` ? "selected" : ""}>${esc(c.code)} ${esc(c.titleZh)}（${QUIZZES.filter((q) => q.chapter === c.id).length} 題）</option>`
      ),
      `</optgroup>`
    ].join("");

    if (!ui.session) {
      const available = getFilteredPool(ui.quizFilterScope).length;
      container.innerHTML = `
        <div class="card">
          <div class="card-title"><span>🎯 設定 SY0-701 模擬測驗參數</span><span class="badge badge-accent">符合條件：${available} 題</span></div>
          <div class="quiz-controls">
            <div class="field">
              <label for="scopeSelect">出題範圍（領域或章節）</label>
              <select id="scopeSelect">${scopeOptions}</select>
            </div>
            <div class="field">
              <label for="countSelect">題目數量</label>
              <select id="countSelect">
                ${["5", "10", "20", "ALL"]
                  .map((v) => `<option value="${v}" ${ui.quizCount === v ? "selected" : ""}>${v === "ALL" ? "全部出題" : `${v} 題`}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="timerSelect">計時模式（每題 1 分鐘）</label>
              <select id="timerSelect">
                <option value="off" ${!ui.quizTimerEnabled ? "selected" : ""}>不限時練習模式</option>
                <option value="on" ${ui.quizTimerEnabled ? "selected" : ""}>開啟實戰倒數計時</option>
              </select>
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="startQuizBtn">▶ 開始測驗</button>
            ${
              state.mistakes.length
                ? `<button class="btn btn-rose" id="startMistakeQuizBtn">📕 直接重做錯題本（${state.mistakes.length} 題）</button>`
                : ""
            }
          </div>
        </div>
      `;

      document.getElementById("scopeSelect").onchange = (e) => { ui.quizFilterScope = e.target.value; renderMcqTab(container); };
      document.getElementById("countSelect").onchange = (e) => { ui.quizCount = e.target.value; };
      document.getElementById("timerSelect").onchange = (e) => { ui.quizTimerEnabled = e.target.value === "on"; };
      document.getElementById("startQuizBtn").onclick = () => startQuizSession();
      const mb = document.getElementById("startMistakeQuizBtn");
      if (mb) mb.onclick = () => startQuizSession(shuffle(getFilteredPool("MISTAKES")));
      return;
    }

    const s = ui.session;
    if (s.finished) {
      stopTimer();
      let correct = 0;
      const wrongQs = [];
      s.questions.forEach((q) => {
        if (s.answers[q.id] === q.answer) correct += 1;
        else wrongQs.push(q);
      });
      const pct = Math.round((correct / s.questions.length) * 100);
      const passed = pct >= 80;

      container.innerHTML = `
        <div class="card">
          <div class="flex-between mb-16">
            <div>
              <h2 style="margin:0 0 4px; color:var(--text-strong)">測驗完成！得分 ${pct}%（${correct} / ${s.questions.length}）</h2>
              <div class="muted">${passed ? "🎉 已達建議考前穩定通過門檻（80%+）！" : "📌 建議檢視下方錯題解析，並回對應章節加強觀念。"}</div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${wrongQs.length ? `<button class="btn btn-rose" id="retryWrongBtn">↺ 只重做本次錯題（${wrongQs.length} 題）</button>` : ""}
              <button class="btn btn-primary" id="newQuizBtn">🔄 重新設定測驗</button>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th style="width:70px">結果</th><th style="width:90px">章節/考綱</th><th>題目與重點解析</th></tr></thead>
              <tbody>
                ${s.questions
                  .map((q) => {
                    const ok = s.answers[q.id] === q.answer;
                    return `
                      <tr>
                        <td><span class="badge ${ok ? "badge-emerald" : "badge-rose"}">${ok ? "✓ 正確" : "✗ 錯誤"}</span></td>
                        <td><button class="obj-pill" data-open-ch="${q.chapter}">Ch.${String(q.chapter).padStart(2, "0")}</button><div class="muted mono" style="font-size:11px">Obj ${esc(q.objective)}</div></td>
                        <td>
                          <div style="font-weight:700; color:var(--text-strong); margin-bottom:4px;">${esc(q.question)}</div>
                          <div style="font-size:12.5px; color:var(--emerald); margin-bottom:4px;">正解：${String.fromCharCode(65 + q.answer)}. ${esc(q.options[q.answer])}</div>
                          <div class="muted" style="font-size:12.5px">${esc(q.explanation)}</div>
                        </td>
                      </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      const rw = document.getElementById("retryWrongBtn");
      if (rw) rw.onclick = () => startQuizSession(shuffle(wrongQs));
      document.getElementById("newQuizBtn").onclick = () => { ui.session = null; renderMcqTab(container); };
      container.querySelectorAll("[data-open-ch]").forEach((b) => {
        b.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: Number(b.dataset.openCh) });
      });
      return;
    }

    // Active question
    const q = s.questions[s.idx];
    const picked = s.answers[q.id];
    const answered = picked !== undefined;
    const isCorrect = answered && picked === q.answer;

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-12">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <span class="badge badge-accent">第 ${s.idx + 1} / ${s.questions.length} 題</span>
            <span class="badge ${domainBadgeClass(q.domain)}">Domain ${esc(q.domain)}</span>
            <span class="badge badge-muted mono">Ch.${String(q.chapter).padStart(2, "0")} · Obj ${esc(q.objective)}</span>
            <span class="badge badge-amber">${esc(q.difficulty)}</span>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            ${s.secondsLeft !== null ? `<span class="badge badge-rose mono" id="quizTimerBadge">${formatTime(s.secondsLeft)}</span>` : ""}
            <button class="mini-btn" id="quitQuizBtn">✕ 結束測驗</button>
          </div>
        </div>

        <div class="progress-track mb-16">
          <div class="progress-fill" style="width:${Math.round(((s.idx + (answered ? 1 : 0)) / s.questions.length) * 100)}%"></div>
        </div>

        <div class="quiz-question">${esc(q.question)}</div>

        <div>
          ${q.options
            .map((opt, i) => {
              let cls = "";
              if (answered) {
                if (i === q.answer) cls = "correct";
                else if (i === picked) cls = "wrong";
              }
              return `
                <button class="quiz-opt ${cls}" data-pick="${i}" ${answered ? "disabled" : ""}>
                  <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                  <span>${esc(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>

        ${
          answered
            ? `
            <div class="explain-box ${isCorrect ? "ok" : "bad"}">
              <div style="font-weight:800; margin-bottom:6px; color:${isCorrect ? "var(--emerald)" : "var(--rose)"}">
                ${isCorrect ? "✓ 答對了！" : `✗ 答錯了，正確答案為 ${String.fromCharCode(65 + q.answer)}`}
                ${!isCorrect ? "（已自動加入錯題本）" : ""}
              </div>
              <div>${esc(q.explanation)}</div>
              <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
                <button class="mini-btn" id="jumpChFromQuiz">📘 查看 Ch.${String(q.chapter).padStart(2, "0")} 講義</button>
              </div>
            </div>`
            : ""
        }

        <div class="flex-between mt-16">
          <button class="btn" id="prevQBtn" ${s.idx === 0 ? "disabled" : ""}>← 上一題</button>
          ${
            s.idx < s.questions.length - 1
              ? `<button class="btn btn-primary" id="nextQBtn">${answered ? "下一題 →" : "先跳過 →"}</button>`
              : `<button class="btn btn-emerald" id="submitQBtn">✓ 查看總結成績</button>`
          }
        </div>
      </div>
    `;

    container.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.onclick = () => {
        const choice = Number(btn.dataset.pick);
        s.answers[q.id] = choice;
        state.quizStats.totalAnswered += 1;
        if (choice === q.answer) {
          state.quizStats.totalCorrect += 1;
          state.mistakes = state.mistakes.filter((id) => id !== q.id);
        } else if (!state.mistakes.includes(q.id)) {
          state.mistakes.push(q.id);
        }
        saveState();
        renderMcqTab(container);
      };
    });

    document.getElementById("quitQuizBtn").onclick = () => { stopTimer(); ui.session = null; renderMcqTab(container); };
    const prevB = document.getElementById("prevQBtn");
    if (prevB) prevB.onclick = () => { if (s.idx > 0) { s.idx -= 1; renderMcqTab(container); } };
    const nextB = document.getElementById("nextQBtn");
    if (nextB) nextB.onclick = () => { s.idx += 1; renderMcqTab(container); };
    const subB = document.getElementById("submitQBtn");
    if (subB) subB.onclick = () => { s.finished = true; renderMcqTab(container); };
    const jumpB = document.getElementById("jumpChFromQuiz");
    if (jumpB) jumpB.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: q.chapter });
  }

  function renderPbqTab(container) {
    container.innerHTML = PBQS.map((pbq) => {
      const graded = !!ui.pbqGraded[pbq.id];
      const ansMap = ui.pbqAnswers[pbq.id] || {};
      let correctCount = 0;
      if (graded) {
        pbq.items.forEach((it, i) => {
          if (ansMap[i] === it.answer) correctCount += 1;
        });
      }

      const rulesTable = pbq.rules
        ? `
          <div class="table-wrap mb-16">
            <table>
              <thead><tr><th>Rule #</th><th>動作</th><th>協定</th><th>來源 IP</th><th>目的 IP</th><th>Port</th><th>說明</th></tr></thead>
              <tbody>
                ${pbq.rules
                  .map(
                    (r) => `
                  <tr>
                    <td class="mono"><strong>#${r.no}</strong></td>
                    <td><span class="badge ${r.action.startsWith("ALLOW") ? "badge-emerald" : "badge-rose"}">${esc(r.action)}</span></td>
                    <td class="mono">${esc(r.proto)}</td>
                    <td class="mono">${esc(r.src)}</td>
                    <td class="mono">${esc(r.dst)}</td>
                    <td class="mono">${esc(r.port)}</td>
                    <td class="muted">${esc(r.note)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`
        : "";

      const rowsHtml = pbq.items
        .map((it, idx) => {
          const val = ansMap[idx] || "";
          const ok = graded && val === it.answer;
          const borderStyle = graded
            ? ok
              ? "border-color: var(--emerald); background: var(--emerald-soft);"
              : "border-color: var(--rose); background: var(--rose-soft);"
            : "";
          return `
            <div class="pbq-row" style="${borderStyle}">
              <div class="pbq-row-top">
                <div class="pbq-label mono" style="font-family:inherit">${esc(it.label)}</div>
                <select class="pbq-select" data-pbq-id="${pbq.id}" data-item-idx="${idx}">
                  <option value="">-- 請選擇答案 --</option>
                  ${it.options
                    .map((o) => `<option value="${esc(o)}" ${val === o ? "selected" : ""}>${esc(o)}</option>`)
                    .join("")}
                </select>
              </div>
              ${
                graded
                  ? `<div style="margin-top:8px; font-size:12.8px;">
                      <strong style="color:${ok ? "var(--emerald)" : "var(--rose)"}">${ok ? "✓ 正確" : `✗ 正解：${esc(it.answer)}`}</strong> — ${esc(it.explain)}
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("");

      return `
        <div class="pbq-card">
          <div class="flex-between mb-12">
            <h2 style="margin:0; font-size:17.5px; color:var(--text-strong)">${esc(pbq.title)}</h2>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${pbq.chapters.map((c) => `<button class="obj-pill" data-pbq-ch="${c}">Ch.${String(c).padStart(2, "0")}</button>`).join("")}
              ${pbq.objectives.map((o) => `<span class="badge badge-muted mono">Obj ${esc(o)}</span>`).join("")}
            </div>
          </div>
          <p class="muted mb-16">${esc(pbq.scenario)}</p>
          ${rulesTable}
          ${rowsHtml}
          <div class="flex-between mt-16">
            <div style="display:flex; gap:8px;">
              <button class="btn btn-primary" data-grade-pbq="${pbq.id}">✓ 批改此題 PBQ</button>
              <button class="btn" data-reset-pbq="${pbq.id}">↺ 重設選項</button>
            </div>
            ${
              graded
                ? `<span class="badge ${correctCount === pbq.items.length ? "badge-emerald" : "badge-amber"}" style="font-size:13px">得分：${correctCount} / ${pbq.items.length}</span>`
                : ""
            }
          </div>
        </div>`;
    }).join("");

    container.querySelectorAll(".pbq-select").forEach((sel) => {
      sel.onchange = () => {
        const pid = sel.dataset.pbqId;
        const idx = Number(sel.dataset.itemIdx);
        if (!ui.pbqAnswers[pid]) ui.pbqAnswers[pid] = {};
        ui.pbqAnswers[pid][idx] = sel.value;
      };
    });

    container.querySelectorAll("[data-grade-pbq]").forEach((b) => {
      b.onclick = () => { ui.pbqGraded[b.dataset.gradePbq] = true; renderPbqTab(container); };
    });
    container.querySelectorAll("[data-reset-pbq]").forEach((b) => {
      b.onclick = () => {
        const pid = b.dataset.resetPbq;
        ui.pbqAnswers[pid] = {};
        ui.pbqGraded[pid] = false;
        renderPbqTab(container);
      };
    });
    container.querySelectorAll("[data-pbq-ch]").forEach((b) => {
      b.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: Number(b.dataset.pbqCh) });
    });
  }

  function renderMistakesTab(container) {
    const list = QUIZZES.filter((q) => state.mistakes.includes(q.id));
    if (!list.length) {
      container.innerHTML = `
        <div class="card" style="text-align:center; padding:40px 20px;">
          <div style="font-size:36px; margin-bottom:8px;">🎉</div>
          <h3 style="margin:0 0 6px; color:var(--text-strong)">目前錯題本是空的！</h3>
          <p class="muted mb-16">當你在模擬測驗答錯題目時，系統會自動收錄於此方便集中補強。</p>
          <button class="btn btn-primary" id="goPracticeFromEmpty">前往選擇題模擬測驗</button>
        </div>`;
      document.getElementById("goPracticeFromEmpty").onclick = () => { ui.quizTab = "mcq"; render(); };
      return;
    }

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-16">
          <div>
            <h2 style="margin:0 0 4px; font-size:18px; color:var(--text-strong)">錯題本（共 ${list.length} 題待強化）</h2>
            <div class="muted">在重測模式答對後會自動從錯題本移除，也可手動標記已學會。</div>
          </div>
          <button class="btn btn-primary" id="practiceAllMistakesBtn">🎯 立刻重測全部錯題</button>
        </div>

        ${list
          .map(
            (q) => `
          <div class="section-card">
            <div class="flex-between mb-12">
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <span class="badge ${domainBadgeClass(q.domain)}">Domain ${esc(q.domain)}</span>
                <button class="obj-pill" data-m-ch="${q.chapter}">Ch.${String(q.chapter).padStart(2, "0")}</button>
                <span class="badge badge-muted mono">Obj ${esc(q.objective)}</span>
              </div>
              <button class="mini-btn" data-remove-mistake="${q.id}">✓ 標記已學會</button>
            </div>
            <div style="font-weight:700; color:var(--text-strong); margin-bottom:8px;">${esc(q.question)}</div>
            <div style="color:var(--emerald); font-size:13.5px; font-weight:700; margin-bottom:6px;">
              正解：${String.fromCharCode(65 + q.answer)}. ${esc(q.options[q.answer])}
            </div>
            <div class="muted" style="font-size:13px">${esc(q.explanation)}</div>
          </div>`
          )
          .join("")}
      </div>
    `;

    document.getElementById("practiceAllMistakesBtn").onclick = () => {
      ui.quizTab = "mcq";
      startQuizSession(shuffle(list));
    };

    container.querySelectorAll("[data-remove-mistake]").forEach((b) => {
      b.onclick = () => {
        state.mistakes = state.mistakes.filter((id) => id !== b.dataset.removeMistake);
        saveState();
        render();
      };
    });

    container.querySelectorAll("[data-m-ch]").forEach((b) => {
      b.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: Number(b.dataset.mCh) });
    });
  }

  /* ===================== 4. LABS & CHEAT SHEETS ===================== */
  function renderLabs(root) {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${ui.labTab === "hands-on" ? "active" : ""}" data-ltab="hands-on">🛠️ 6 大實務操作 Lab（含工控 OT）</button>
        <button class="subtab ${ui.labTab === "ports" ? "active" : ""}" data-ltab="ports">🔌 常考協定與 Port 速查（${PORTS.length}）</button>
        <button class="subtab ${ui.labTab === "acronyms" ? "active" : ""}" data-ltab="acronyms">🔤 高頻英文縮寫速查（${ACRONYMS.length}）</button>
      </div>
      <div id="labsBody"></div>
    `;

    root.querySelectorAll("[data-ltab]").forEach((b) => {
      b.onclick = () => { ui.labTab = b.dataset.ltab; renderLabs(root); };
    });

    const body = document.getElementById("labsBody");
    if (ui.labTab === "hands-on") renderHandsOnLabs(body);
    else if (ui.labTab === "ports") renderPortsTable(body);
    else renderAcronymsTable(body);
  }

  function renderHandsOnLabs(container) {
    container.innerHTML = LABS.map(
      (lab, lIdx) => `
      <div class="lab-card">
        <div class="flex-between mb-12">
          <div>
            <h2 style="margin:0 0 4px; font-size:18px; color:var(--text-strong)">${esc(lab.title)}</h2>
            <div class="muted">執行環境：<strong>${esc(lab.env)}</strong></div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${lab.chapters.map((c) => `<button class="obj-pill" data-lab-ch="${c}">Ch.${String(c).padStart(2, "0")}</button>`).join("")}
            ${lab.objectives.map((o) => `<span class="badge badge-muted mono">Obj ${esc(o)}</span>`).join("")}
          </div>
        </div>
        <p style="margin:0 0 14px; font-size:14px;">${esc(lab.goal)}</p>

        ${lab.steps
          .map(
            (st, sIdx) => `
          <div class="section-card">
            <div class="flex-between" style="margin-bottom:6px;">
              <strong style="color:var(--text-strong); font-size:14px">${esc(st.stepTitle)}</strong>
              <span class="badge badge-accent">${esc(st.env)}</span>
            </div>
            <div class="code-wrap">
              <div class="code-bar">
                <span class="mono">${esc(st.env)}</span>
                <button class="copy-btn" data-copy="${lIdx}-${sIdx}">📋 複製指令</button>
              </div>
              <pre><code>${esc(st.cmd)}</code></pre>
            </div>
            <div class="muted" style="font-size:13px"><strong>用途說明：</strong>${esc(st.purpose)}</div>
          </div>`
          )
          .join("")}

        <div class="callout"><strong>🎯 考點連結：</strong>${lab.takeaway}</div>
      </div>`
    ).join("");

    container.querySelectorAll("[data-lab-ch]").forEach((b) => {
      b.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: Number(b.dataset.labCh) });
    });

    container.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.onclick = async () => {
        const [li, si] = btn.dataset.copy.split("-").map(Number);
        const text = LABS[li].steps[si].cmd;
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = "✓ 已複製";
          setTimeout(() => { btn.textContent = "📋 複製指令"; }, 1400);
        } catch {
          btn.textContent = "請手動複製";
        }
      };
    });
  }

  function renderPortsTable(container) {
    const q = ui.portSearch.trim().toLowerCase();
    const list = PORTS.filter((p) => {
      if (ui.portFilter === "INSECURE" && p.secure) return false;
      if (ui.portFilter === "SECURE" && !p.secure) return false;
      if (!q) return true;
      return `${p.port} ${p.proto} ${p.service} ${p.note}`.toLowerCase().includes(q);
    });

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-12">
          <div class="field" style="flex:1; min-width:220px;">
            <input type="text" id="portSearchInput" value="${esc(ui.portSearch)}" placeholder="搜尋 Port 號或協定（例如：22、443、502、Modbus、LDAP、RADIUS）..." />
          </div>
          <div class="filter-chips" style="margin:0;">
            <button class="chip ${ui.portFilter === "ALL" ? "active" : ""}" data-pf="ALL">全部 (${PORTS.length})</button>
            <button class="chip ${ui.portFilter === "INSECURE" ? "active" : ""}" data-pf="INSECURE">⚠️ 明文／高風險</button>
            <button class="chip ${ui.portFilter === "SECURE" ? "active" : ""}" data-pf="SECURE">🔒 加密／安全協定</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th style="width:110px">Port</th><th style="width:95px">傳輸協定</th><th style="width:185px">服務名稱</th><th style="width:105px">安全屬性</th><th>用途與 SY0-701 考點提示</th></tr></thead>
            <tbody>
              ${list
                .map(
                  (p) => `
                <tr>
                  <td class="mono"><strong>${esc(p.port)}</strong></td>
                  <td class="mono">${esc(p.proto)}</td>
                  <td><strong>${esc(p.service)}</strong></td>
                  <td><span class="badge ${p.secure ? "badge-emerald" : "badge-rose"}">${p.secure ? "🔒 加密/支援" : "⚠️ 明文/風險"}</span></td>
                  <td>${esc(p.note)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const inp = document.getElementById("portSearchInput");
    inp.oninput = (e) => {
      ui.portSearch = e.target.value;
      renderPortsTable(container);
      const nextInp = document.getElementById("portSearchInput");
      if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length); }
    };
    container.querySelectorAll("[data-pf]").forEach((b) => {
      b.onclick = () => { ui.portFilter = b.dataset.pf; renderPortsTable(container); };
    });
  }

  function renderAcronymsTable(container) {
    const q = ui.acronymSearch.trim().toLowerCase();
    const list = ACRONYMS.filter((a) => !q || `${a.abbr} ${a.full} ${a.zh}`.toLowerCase().includes(q));

    container.innerHTML = `
      <div class="card">
        <div class="field mb-16">
          <input type="text" id="acrSearchInput" value="${esc(ui.acronymSearch)}" placeholder="搜尋英文縮寫或中文（例如：SIEM、RPO、ALE、SAML、ICS、PFS）..." />
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th style="width:120px">縮寫</th><th>英文全名</th><th>繁中意義與考點</th><th style="width:95px">章節</th></tr></thead>
            <tbody>
              ${list
                .map(
                  (a) => `
                <tr>
                  <td class="mono"><strong style="color:var(--accent)">${esc(a.abbr)}</strong></td>
                  <td style="font-size:13px">${esc(a.full)}</td>
                  <td>${esc(a.zh)}</td>
                  <td><button class="obj-pill" data-acr-ch="${a.ch}">Ch.${String(a.ch).padStart(2, "0")}</button></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const inp = document.getElementById("acrSearchInput");
    inp.oninput = (e) => {
      ui.acronymSearch = e.target.value;
      renderAcronymsTable(container);
      const nextInp = document.getElementById("acrSearchInput");
      if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length); }
    };
    container.querySelectorAll("[data-acr-ch]").forEach((b) => {
      b.onclick = () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: Number(b.dataset.acrCh) });
    });
  }

  /* ===================== 5. GLOBAL SEARCH ===================== */
  function openSearch() {
    const modal = document.getElementById("searchModal");
    const inp = document.getElementById("searchInput");
    modal.classList.add("open");
    inp.value = "";
    renderSearchResults("");
    setTimeout(() => inp.focus(), 40);
  }

  function closeSearch() {
    document.getElementById("searchModal").classList.remove("open");
  }

  function renderSearchResults(query) {
    const box = document.getElementById("searchResults");
    const q = query.trim().toLowerCase();
    const hits = [];

    if (!q) {
      box.innerHTML = `<div class="muted" style="padding:14px 12px;">試著輸入：<code>Zero Trust</code>、<code>SQLi</code>、<code>Password Spraying</code>、<code>Modbus</code>、<code>RPO</code>、<code>Order of Volatility</code>、<code>443</code></div>`;
      return;
    }

    CHAPTERS.forEach((c) => {
      const hay = `${c.code} ${c.titleEn} ${c.titleZh} ${c.summary} ${c.sections.map((s) => s.titleEn + s.titleZh).join(" ")}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({ type: "章節", title: `${c.code} ${c.titleZh}`, sub: c.titleEn, action: () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: c.id }) });
      }
      c.terms.forEach((t) => {
        if (`${t.term} ${t.zh} ${t.desc}`.toLowerCase().includes(q)) {
          hits.push({ type: "術語", title: `${t.term}（${t.zh}）`, sub: `${c.code} · ${t.desc}`, action: () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: c.id }) });
        }
      });
    });

    META.objectives.forEach((o) => {
      if (`${o.id} ${o.en} ${o.zh}`.toLowerCase().includes(q)) {
        hits.push({ type: "考綱", title: `Obj ${o.id} ${o.zh}`, sub: `對應章節 Ch.${o.chapters.join(", Ch.")}`, action: () => setView("chapters", { chapterDomainFilter: "ALL", chapterId: o.chapters[0] }) });
      }
    });

    PORTS.forEach((p) => {
      if (`${p.port} ${p.service} ${p.note}`.toLowerCase().includes(q)) {
        hits.push({ type: "Port", title: `Port ${p.port} · ${p.service}`, sub: p.note, action: () => { ui.portSearch = query; setView("labs", { labTab: "ports" }); } });
      }
    });

    LABS.forEach((l) => {
      if (`${l.title} ${l.goal} ${l.env}`.toLowerCase().includes(q)) {
        hits.push({ type: "Lab", title: l.title, sub: l.env, action: () => setView("labs", { labTab: "hands-on" }) });
      }
    });

    const sliced = hits.slice(0, 18);
    if (!sliced.length) {
      box.innerHTML = `<div class="muted" style="padding:18px 12px;">找不到與「${esc(query)}」相符的內容。</div>`;
      return;
    }

    box.innerHTML = sliced
      .map(
        (h, i) => `
      <button class="search-item" data-hit="${i}">
        <div>
          <div style="font-weight:700; color:var(--text-strong); font-size:13.5px">${esc(h.title)}</div>
          <div class="muted" style="font-size:12px">${esc(h.sub)}</div>
        </div>
        <span class="badge badge-accent">${esc(h.type)}</span>
      </button>`
      )
      .join("");

    box.querySelectorAll("[data-hit]").forEach((b) => {
      b.onclick = () => {
        closeSearch();
        sliced[Number(b.dataset.hit)].action();
      };
    });
  }

  /* ===================== 6. MOBILE & GLOBAL EVENTS ===================== */
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("mobileOverlay").classList.remove("open");
  }

  function initEvents() {
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.onclick = () => setView(b.dataset.view);
    });

    document.getElementById("menuToggle").onclick = () => {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("mobileOverlay").classList.toggle("open");
    };
    document.getElementById("mobileOverlay").onclick = closeMobileSidebar;

    document.getElementById("themeToggle").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    };

    document.getElementById("searchTrigger").onclick = openSearch;
    document.getElementById("searchClose").onclick = closeSearch;
    document.getElementById("searchModal").onclick = (e) => {
      if (e.target.id === "searchModal") closeSearch();
    };
    document.getElementById("searchInput").oninput = (e) => renderSearchResults(e.target.value);

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        closeSearch();
      }
    });

    document.getElementById("exportBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sy0-701-study-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    };

    const importFile = document.getElementById("importFile");
    document.getElementById("importBtn").onclick = () => importFile.click();
    importFile.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...defaultState(), ...parsed };
          saveState();
          applyTheme();
          render();
          alert("已成功匯入學習進度！");
        } catch {
          alert("JSON 格式錯誤，無法匯入。");
        }
      };
      reader.readAsText(file);
      importFile.value = "";
    };

    document.getElementById("resetBtn").onclick = () => {
      if (!confirm("確定要清除所有章節完成紀錄、檢核清單與錯題本嗎？")) return;
      const keepTheme = state.theme;
      state = { ...defaultState(), theme: keepTheme };
      ui.session = null;
      saveState();
      render();
    };
  }

  // Boot
  applyTheme();
  updateSidebarMetrics();
  initEvents();
  render();
})();
