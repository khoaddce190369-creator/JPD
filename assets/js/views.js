/* ============================================================
   views.js — JPD123 Study Hub Views (Chuẩn FPT Syllabus ID 14470)
   - renderHome: Dashboard FPT Syllabus 14470 + Bài 4–7 & Nền tảng 1–3
   - renderRoadmap: 20 Sessions FPT (60 Tiết) & Lộ trình ôn thi 10 ngày
   - renderLesson: Bài 1–3 (chấm 🟢🟡🔴 & lọc ưu tiên) + Bài 4–7 (ST, 43 Kanji, CQ)
   - renderSpeaking: Đề Demo A-0/B-0, 34 câu hỏi FPT, 35 Reading, 63 Talking, 62 Tranh
   - renderExamHome, startExam, submitExam: Mock Test FE 30 câu / 30 phút (Bài 4–7)
   ============================================================ */

function playJapaneseSpeech(text, btn = null) {
  if (typeof playVocabularyAudio === "function") {
    playVocabularyAudio(text, null, btn);
  } else if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
    const clean = (text || "").replace(/\([^)]*\)/g, "").replace(/（[^）]*）/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "ja-JP";
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  }
}

function markLessonDone(id) {
  toggleLessonDone(id);
  renderLesson(id, true);
}

/* ============================================================
   1. HOME VIEW — DASHBOARD CHUẨN SYLLABUS FPT 14470
   ============================================================ */
function renderHome() {
  window.scrollTo({ top: 0, behavior: "instant" });
  setActiveNav("home");
  const main = document.getElementById("main");
  const lessonDone = state.doneLessons.length;
  const roadmapList = (typeof activeRoadmapMode !== "undefined" && activeRoadmapMode === "sprint")
    ? (typeof ROADMAP_SPRINT !== "undefined" ? ROADMAP_SPRINT : [])
    : (typeof ROADMAP !== "undefined" ? ROADMAP : []);
  const roadmapDone = (typeof activeRoadmapMode !== "undefined" && activeRoadmapMode === "sprint")
    ? roadmapList.filter(item => !!state.roadmapCheck[`sprint-${item.day}`]).length
    : roadmapList.filter(item => isRoadmapDayDone(item.day)).length;
  const totalUnits = LESSONS.length + (roadmapList.length || 20);
  const totalPercent = Math.min(100, Math.round(((lessonDone + roadmapDone) / totalUnits) * 100));
  const quizDone = Object.keys(state.scores).length;

  const coreLessons = LESSONS.filter(l => !l.isFoundation);
  const foundLessons = LESSONS.filter(l => l.isFoundation);
  const syl = typeof SYLLABUS_INFO !== "undefined" ? SYLLABUS_INFO : null;

  main.innerHTML = `
    <div class="page">
      <!-- Stats row -->
      <div class="stat-row">
        <div class="stat-card stat-blue">
          <div class="stat-number" data-target="${lessonDone}">${lessonDone}</div>
          <div class="stat-label">/ ${LESSONS.length} bài xong</div>
        </div>
        <div class="stat-card stat-amber">
          <div class="stat-number" data-target="${roadmapDone}">${roadmapDone}</div>
          <div class="stat-label">/ ${roadmapList.length} chặng xong</div>
        </div>
        <div class="stat-card stat-green">
          <div class="stat-number" data-target="${totalPercent}">${totalPercent}</div>
          <div class="stat-label">% tiến độ</div>
        </div>
        <div class="stat-card stat-navy">
          <div class="stat-number" data-target="${quizDone}">${quizDone}</div>
          <div class="stat-label">quiz đã làm</div>
        </div>
      </div>

      <!-- Quick actions -->
      <div class="quick-actions" style="margin-bottom:24px;">
        <button class="btn btn-primary btn-lg" id="goRoadmap">Lộ trình 20 Sessions FPT</button>
        <button class="btn btn-secondary btn-lg" id="goCounting">Học đếm tiếng Nhật</button>
        <button class="btn btn-secondary btn-lg" id="goPractice">Small Test 1 &amp; 2</button>
        <button class="btn btn-secondary btn-lg" id="goSpeaking">Speaking Hub</button>
        <button class="btn btn-secondary btn-lg" id="goExam">Mock Test FE (30 câu)</button>
      </div>

      ${syl ? `
      <!-- FPT Syllabus Summary Card -->
      <section class="card" style="margin-bottom:20px;">
        <div class="section-head" style="flex-wrap:wrap; gap:8px;">
          <div>
            <h3>Chương trình JPD123 — Đại học FPT (Syllabus ID: ${syl.id})</h3>
            <span class="text-muted">${syl.name} • ${syl.credits} tín chỉ • Tiên quyết: ${syl.prerequisite} • ${syl.timeAllocation}</span>
          </div>
          <span class="badge badge-info">${syl.decision}</span>
        </div>

        <div class="assessment-grid">
          ${syl.assessments.map(a => `
            <div class="assessment-item">
              <div class="assessment-top">
                <strong>${a.name}</strong>
                <span class="assessment-weight">${a.weight}</span>
              </div>
              <div class="assessment-meta">${a.type}</div>
              <div class="assessment-desc">${a.detail}</div>
            </div>
          `).join("")}
        </div>
        <div class="callout" style="margin-top:12px;">
          <strong>Điều kiện qua môn:</strong> ${syl.passCondition}
        </div>
      </section>
      ` : ""}

      <!-- Core JPD123 Lessons (4-7) -->
      <section class="card" style="margin-bottom:20px;">
        <div class="section-head">
          <h3>Chính khóa JPD123 — Giáo trình Dekiru Nihongo (Bài 4–7)</h3>
          <span class="text-muted">${coreLessons.reduce((s, l) => s + (l.vocab ? l.vocab.length : 0), 0)} Từ vựng (giáo trình + slide/bài tập) • ${coreLessons.reduce((s, l) => s + (l.kanji ? l.kanji.length : 0), 0)} Kanji chính thức • ${coreLessons.reduce((s, l) => s + (l.grammar ? l.grammar.length : 0), 0)} Ngữ pháp</span>
        </div>
        <div class="lesson-overview-list">
          ${coreLessons.map(l => {
            const isDone = isLessonDone(l.id);
            return `
            <div class="lesson-overview-row ${isDone ? 'is-done' : ''}" data-id="${l.id}">
              <div class="lesson-row-left">
                <span class="lesson-badge ${isDone ? 'badge-done' : ''}">${isDone ? '✓' : l.id}</span>
                <div>
                  <div class="lesson-row-title">${l.title}</div>
                  <div class="lesson-row-desc text-muted">${l.vnTitle} • ${l.vocab ? l.vocab.length : 0} từ • ${l.kanji ? l.kanji.length : 0} Kanji</div>
                </div>
              </div>
              <div class="lesson-row-right">
                <button class="btn btn-sm ${isDone ? 'btn-secondary' : 'btn-primary'} open-lesson-btn" data-id="${l.id}">
                  ${isDone ? 'Ôn lại' : 'Học ngay'}
                </button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <!-- Foundation JPD113 Lessons (1-3) -->
      <section class="card">
        <div class="section-head" style="flex-wrap:wrap; gap:8px;">
          <div>
            <h3>Ôn tập nền tảng JPD113 (Bài 1–3)</h3>
            <span class="text-muted">Đã gắn chấm phân loại mức độ cần học cho JPD123</span>
          </div>
          <div class="priority-legend">
            <span><span class="priority-dot dot-green"></span> Quan trọng</span>
            <span><span class="priority-dot dot-yellow"></span> Nên học</span>
            <span><span class="priority-dot dot-red"></span> Không cần học</span>
          </div>
        </div>
        <div class="lesson-overview-list">
          ${foundLessons.map(l => {
            const isDone = isLessonDone(l.id);
            const gCount = (l.vocab || []).filter(v => v.priority === "green").length;
            return `
            <div class="lesson-overview-row ${isDone ? 'is-done' : ''}" data-id="${l.id}">
              <div class="lesson-row-left">
                <span class="lesson-badge ${isDone ? 'badge-done' : ''}">${isDone ? '✓' : l.id}</span>
                <div>
                  <div class="lesson-row-title">${l.title}</div>
                  <div class="lesson-row-desc text-muted">${l.vnTitle} • ${gCount}/${l.vocab.length} từ trọng tâm 🟢 • ${l.kanji.length} Kanji</div>
                </div>
              </div>
              <div class="lesson-row-right">
                <button class="btn btn-sm ${isDone ? 'btn-secondary' : 'btn-primary'} open-lesson-btn" data-id="${l.id}">
                  ${isDone ? 'Ôn lại' : 'Xem phân loại'}
                </button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>
    </div>
  `;

  document.getElementById("goRoadmap").onclick = () => renderRoadmap();
  document.getElementById("goCounting").onclick = () => renderCounting();
  document.getElementById("goPractice").onclick = () => renderPracticeHub();
  document.getElementById("goSpeaking").onclick = () => renderSpeaking();
  document.getElementById("goExam").onclick = () => renderExamHome();

  document.querySelectorAll(".open-lesson-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      renderLesson(Number(btn.dataset.id));
    };
  });
  document.querySelectorAll(".lesson-overview-row").forEach(row => {
    row.onclick = () => renderLesson(Number(row.dataset.id));
  });
}

/* ============================================================
   2. ROADMAP VIEW — 20 SESSIONS FPT (60 TIẾT) & ÔN THI CẤP TỐC
   ============================================================ */
let activeRoadmapMode = "fpt"; // 'fpt' | 'sprint'

function renderRoadmap() {
  window.scrollTo({ top: 0, behavior: "instant" });
  setActiveNav("roadmap");
  const main = document.getElementById("main");

  const isSprint = activeRoadmapMode === "sprint";
  const data = isSprint ? ROADMAP_SPRINT : (state.customRoadmap || ROADMAP);

  let doneCount = 0;
  data.forEach(item => {
    const key = isSprint ? `sprint-${item.day}` : item.day;
    if (isSprint ? state.roadmapCheck[key] : isRoadmapDayDone(item.day)) doneCount++;
  });

  main.innerHTML = `
    <div class="page">
      <div class="page-header" style="flex-wrap:wrap; gap:12px;">
        <div>
          <h2>Lộ trình học tập JPD123</h2>
          <span class="text-muted">${doneCount}/${data.length} chặng đã hoàn thành</span>
        </div>

        <div class="btn-row">
          <button class="btn btn-sm ${!isSprint ? "btn-primary" : "btn-secondary"}" id="toggleFptMode">
            Lộ trình 20 Sessions FPT (60 Tiết)
          </button>
          <button class="btn btn-sm ${isSprint ? "btn-primary" : "btn-secondary"}" id="toggleSprintMode">
            Ôn thi cấp tốc (10 ngày)
          </button>
        </div>
      </div>

      <div class="roadmap-container">
        ${isSprint ? renderSprintRoadmapHtml(data) : renderStandardRoadmapHtml(data)}
      </div>
    </div>
  `;

  document.getElementById("toggleFptMode").onclick = () => {
    activeRoadmapMode = "fpt";
    renderRoadmap();
  };
  document.getElementById("toggleSprintMode").onclick = () => {
    activeRoadmapMode = "sprint";
    renderRoadmap();
  };

  document.querySelectorAll(".toggle-sprint-day").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const day = Number(btn.dataset.day);
      const key = `sprint-${day}`;
      state.roadmapCheck[key] = !state.roadmapCheck[key];
      saveState();
      const isDone = !!state.roadmapCheck[key];
      const planDay = btn.closest(".plan-day");
      if (planDay) planDay.classList.toggle("plan-done", isDone);
      btn.className = `status-toggle-btn ${isDone ? "status-done" : "status-undone"} toggle-sprint-day`;
      btn.textContent = isDone ? "✓ Đã xong" : "○ Chưa xong";
      const countEl = document.querySelector(".page-header .text-muted");
      if (countEl) {
        const done = ROADMAP_SPRINT.filter(item => !!state.roadmapCheck[`sprint-${item.day}`]).length;
        countEl.textContent = `${done}/${ROADMAP_SPRINT.length} chặng đã hoàn thành`;
      }
    };
  });

  document.querySelectorAll(".toggle-standard-day").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const day = Number(btn.dataset.day);
      toggleRoadmapDay(day);
      const isDone = isRoadmapDayDone(day);
      const planDay = btn.closest(".plan-day");
      if (planDay) planDay.classList.toggle("plan-done", isDone);
      btn.className = `status-toggle-btn ${isDone ? "status-done" : "status-undone"} toggle-standard-day`;
      btn.textContent = isDone ? "✓ Hoàn thành" : "○ Chưa xong";
      const countEl = document.querySelector(".page-header .text-muted");
      if (countEl) {
        const stdData = state.customRoadmap || ROADMAP;
        const done = stdData.filter(item => isRoadmapDayDone(item.day)).length;
        countEl.textContent = `${done}/${stdData.length} chặng đã hoàn thành`;
      }
    };
  });
}

function renderSprintRoadmapHtml(data) {
  let html = "";
  let currentPhase = "";

  data.forEach(item => {
    if (item.phase !== currentPhase) {
      currentPhase = item.phase;
      html += `
        <div class="roadmap-phase-header">
          <span class="roadmap-phase-title">${currentPhase}</span>
          <span class="roadmap-phase-badge">${item.phase.includes("Small Test 1") ? "Small Test 1" : item.phase.includes("Final") ? "Về đích" : "Small Test 2"}</span>
        </div>
      `;
    }

    const key = `sprint-${item.day}`;
    const isDone = !!state.roadmapCheck[key];
    html += `
      <div class="plan-day ${isDone ? "plan-done" : ""}" style="margin-bottom:12px;">
        <div class="plan-top">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="plan-num" style="background:#0284c7; color:#fff; padding:2px 8px; border-radius:4px; font-size:12px;">${item.date}</span>
            <strong style="font-size:14px; color:#0f172a;">${item.title}</strong>
          </div>
          <button class="status-toggle-btn ${isDone ? "status-done" : "status-undone"} toggle-sprint-day" data-day="${item.day}" title="Bấm để đổi trạng thái">
            ${isDone ? "✓ Đã xong" : "○ Chưa xong"}
          </button>
        </div>
        <ul class="plan-tasks" style="margin-top:8px;">
          ${item.tasks.map(t => `<li>${t}</li>`).join("")}
        </ul>
      </div>
    `;
  });

  return html;
}

function renderStandardRoadmapHtml(data) {
  return `
    <div class="roadmap-grid">
      ${data.map(item => {
        const isDone = isRoadmapDayDone(item.day);
        const isTestSession = (item.title || "").includes("SMALL TEST");
        return `
        <div class="plan-day ${isDone ? "plan-done" : ""} ${isTestSession ? "plan-highlight" : ""}">
          <div class="plan-top">
            <span class="plan-num">${item.session || `Session ${item.day}`}</span>
            <button class="status-toggle-btn ${isDone ? "status-done" : "status-undone"} toggle-standard-day" data-day="${item.day}" title="Bấm để đổi trạng thái">
              ${isDone ? "✓ Hoàn thành" : "○ Chưa xong"}
            </button>
          </div>
          <div class="plan-title">${item.title}</div>
          <ul class="plan-tasks">
            ${item.tasks.map(t => `<li>${t}</li>`).join("")}
          </ul>
        </div>`;
      }).join("")}
    </div>
  `;
}

function renderRoadmapEdit() {
  renderRoadmap();
}

/* ============================================================
   3. LESSON VIEW — CHI TIẾT BÀI HỌC (HỖ TRỢ CHẤM 🟢🟡🔴 CHO BÀI 1–3)
   ============================================================ */
function renderPriorityDotHtml(priority) {
  if (!priority) return "";
  const labels = {
    green: "Quan trọng (Ưu tiên học hàng đầu)",
    yellow: "Nên học (Bổ trợ giao tiếp & đọc hiểu)",
    red: "Không cần học (Ít dùng trong JPD123)"
  };
  return `<span class="priority-dot dot-${priority}" title="${labels[priority] || ""}"></span>`;
}

/* ============================================================
   SHARED SPEAKING CARD HELPERS & GLOBAL DELEGATION
   ============================================================ */
let globalSpeakingDelegatedBound = false;

function ensureSpeakingDelegation() {
  if (globalSpeakingDelegatedBound) return;
  const main = document.getElementById("main");
  if (!main) return;
  globalSpeakingDelegatedBound = true;
  main.addEventListener("click", (e) => {
    const ttsBtn = e.target.closest(".play-tts-btn");
    if (ttsBtn) {
      const text = ttsBtn.dataset.text;
      if (text) playJapaneseSpeech(text, ttsBtn);
      return;
    }

    const toggleExtra = e.target.closest(".toggle-extra-btn");
    if (toggleExtra) {
      const targetId = toggleExtra.dataset.target;
      const el = document.getElementById(targetId);
      if (el) {
        const isHidden = el.style.display === "none";
        el.style.display = isHidden ? "block" : "none";
        toggleExtra.textContent = isHidden ? "Ẩn Romaji & Dịch" : "Hiện Romaji & Dịch";
      }
    }
  });
}

function renderSpeakingReadingCardHtml(r, idPrefix = "spk") {
  const extraId = `${idPrefix}-reading-extra-${r.no}`;
  return `
    <div class="spk-reading-card">
      <div class="spk-card-head">
        <span class="spk-badge">Bài đọc ${r.no} • ${r.hint || "JPD123"}</span>
        <div class="btn-row">
          <button type="button" class="btn btn-sm btn-primary play-tts-btn" data-text="${r.text.replace(/"/g, "&quot;")}">
            Đọc giọng máy (TTS)
          </button>
          <button type="button" class="btn btn-sm btn-secondary toggle-extra-btn" data-target="${extraId}">
            Hiện Romaji &amp; Dịch
          </button>
        </div>
      </div>

      <div class="spk-japanese-text jp">${r.text}</div>

      ${r.audio ? `
        <div class="spk-audio-row">
          <span style="font-size:12.5px; font-weight:600; color:#0369a1;">Bản thu âm giọng thật:</span>
          <audio controls preload="none" src="${r.audio}" style="height:32px; max-width:280px;"></audio>
        </div>
      ` : ""}

      <div class="spk-extra-box" id="${extraId}" style="display:none;">
        <div style="font-weight:600; color:#0369a1; margin-bottom:4px;">Phiên âm Romaji:</div>
        <div style="color:#475569; margin-bottom:10px; font-size:13px; font-style:italic;">${r.romaji || ""}</div>
        <div style="font-weight:600; color:#0369a1; margin-bottom:4px;">Bản dịch tiếng Việt:</div>
        <div style="color:#334155;">${r.translation || ""}</div>
      </div>
    </div>
  `;
}

function renderSpeakingTalkingCardHtml(t) {
  return `
    <div class="spk-qa-box">
      <div class="spk-qa-q">
        <span class="spk-badge" style="background:#e2e8f0; color:#334155;">#${t.no}</span>
        <span class="jp">${t.question}</span>
        <button type="button" class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px; margin-left:auto;" data-text="${t.question.replace(/"/g, "&quot;")}">
          Nghe câu hỏi
        </button>
      </div>
      <div class="spk-qa-hint">Ý nghĩa: ${t.hint}</div>

      <details class="spk-details">
        <summary>Bấm xem câu trả lời mẫu 8.5+</summary>
        <div class="spk-details-content">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:8px;">
            <strong class="jp" style="font-size:15px; color:#15803d;">${t.example}</strong>
            <button type="button" class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px;" data-text="${t.example.replace(/"/g, "&quot;")}">
              Nghe câu trả lời
            </button>
          </div>
          ${t.romaji ? `
            <div style="font-size:12px; color:#64748b; font-style:italic;">
              Q: ${t.romaji.question || ""}<br>A: ${t.romaji.example || ""}
            </div>
          ` : ""}
        </div>
      </details>
    </div>
  `;
}

function renderSpeakingPictureCardHtml(p) {
  return `
    <div class="spk-qa-box" style="margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="spk-badge" style="background:#ede9fe; color:#6366f1;">Bộ tranh #${p.no}</span>
      </div>

      ${p.image && p.image.src ? `
        <div style="text-align:center; margin-bottom:12px;">
          <img src="${p.image.src}" alt="${p.image.alt || "Tranh thi nói JPD123"}" class="spk-pic-img" style="max-height:260px; object-fit:contain;">
        </div>
      ` : ""}

      <div style="display:flex; flex-direction:column; gap:10px;">
        ${(p.questions || []).map((q, qi) => `
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; gap:8px;">
              <strong class="jp" style="font-size:15px; color:#0f172a;">Q${qi + 1}: ${q.question}</strong>
              <button type="button" class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px;" data-text="${q.question.replace(/"/g, "&quot;")}">
                Nghe
              </button>
            </div>
            <div style="font-size:12.5px; color:#64748b; margin-bottom:8px;">${q.hint || ""}</div>
            <div style="background:#f0fdf4; border-left:3px solid #16a34a; padding:6px 10px; border-radius:0 6px 6px 0;">
              <div style="font-size:14px; font-weight:600; color:#15803d;" class="jp">Đáp án: ${q.example || ""}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function getLessonCuratedSpeaking(lesson) {
  const cur = lesson && lesson.speakingCurated;
  const spk = typeof SPEAKING_DATA !== "undefined" ? SPEAKING_DATA : null;
  if (!cur || !spk) return { readings: [], talkings: [], pictures: [] };
  const rMap = new Map(spk.reading.map(x => [x.no, x]));
  const tMap = new Map(spk.talking_without_pictures.map(x => [x.no, x]));
  const pMap = new Map(spk.talking_with_pictures.map(x => [x.no, x]));
  return {
    readings: (cur.readingNos || []).map(n => rMap.get(n)).filter(Boolean),
    talkings: (cur.talkingNos || []).map(n => tMap.get(n)).filter(Boolean),
    pictures: (cur.pictureNos || []).map(n => pMap.get(n)).filter(Boolean)
  };
}

function renderLesson(id, preserveScroll = false) {
  if (!preserveScroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  setActiveNav(`lesson-${id}`);
  const lesson = LESSONS.find(x => x.id === id);
  const main = document.getElementById("main");
  const isDone = isLessonDone(id);
  const isFound = !!lesson.isFoundation;

  const gBank = (typeof GRAMMAR_EXTENDED_BANK !== "undefined" && GRAMMAR_EXTENDED_BANK[id])
    ? GRAMMAR_EXTENDED_BANK[id]
    : ((typeof GRAMMAR_BANK !== "undefined" && GRAMMAR_BANK[id]) ? GRAMMAR_BANK[id] : []);
  const gTotal = gBank.length;

  const kBank = (typeof KANJI_EXAM_BANK !== "undefined" && KANJI_EXAM_BANK[id])
    ? KANJI_EXAM_BANK[id]
    : (lesson.kanji || []);
  const kTotal = kBank.length;

  // Priority summary counts for Foundation Lessons (1-3)
  const prioCounts = (arr) => ({
    green: (arr || []).filter(x => x.priority === "green").length,
    yellow: (arr || []).filter(x => x.priority === "yellow").length,
    red: (arr || []).filter(x => x.priority === "red").length
  });
  const vPrio = isFound ? prioCounts(lesson.vocab) : null;

  main.innerHTML = `
    <div class="page">

      <!-- Lesson header -->
      <div class="lesson-header">
        <div class="lesson-header-left">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
            <span class="badge ${isFound ? "badge-warn" : "badge-info"}">${isFound ? "Nền tảng JPD113" : "Chính khóa JPD123 • FPT"}</span>
            ${lesson.days ? `<span class="text-muted" style="font-size:12px;">${lesson.days}</span>` : ""}
          </div>
          <h2>${lesson.title}</h2>
          <p class="text-muted">${lesson.objective}</p>
        </div>
        <div class="lesson-header-right">
          <button class="btn ${isDone ? "btn-done" : "btn-secondary"} btn-toggle-lesson" id="doneLessonBtn" title="${isDone ? "Bấm để chuyển về Chưa hoàn thành" : "Bấm để đánh dấu Hoàn thành"}">
            ${isDone ? "✓ Đã hoàn thành (Bấm để hủy)" : "○ Đánh dấu hoàn thành"}
          </button>
        </div>
      </div>

      ${isFound ? `
      <!-- Priority Filter Bar for Lessons 1, 2, 3 -->
      <section class="card priority-banner" style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div class="priority-legend">
            <strong>Phân loại học nhanh cho JPD123:</strong>
            <span><span class="priority-dot dot-green"></span> Quan trọng (${vPrio.green} từ)</span>
            <span><span class="priority-dot dot-yellow"></span> Nên học (${vPrio.yellow} từ)</span>
            <span><span class="priority-dot dot-red"></span> Không cần học (${vPrio.red} từ)</span>
          </div>
          <div class="btn-row" style="gap:6px;">
            <button type="button" class="btn btn-xs btn-primary prio-filter-btn" data-prio="all">Tất cả</button>
            <button type="button" class="btn btn-xs btn-secondary prio-filter-btn" data-prio="green">🟢 Quan trọng</button>
            <button type="button" class="btn btn-xs btn-secondary prio-filter-btn" data-prio="yellow">🟡 Nên học</button>
            <button type="button" class="btn btn-xs btn-secondary prio-filter-btn" data-prio="red">🔴 Không cần học</button>
          </div>
        </div>
      </section>
      ` : (lesson.cqs && lesson.cqs.length ? `
      <!-- Syllabus Sessions & Constructive Questions (CQ) for Lessons 4-7 -->
      <section class="card" style="margin-bottom:16px; background:rgba(37,99,235,0.03); border-color:rgba(37,99,235,0.2);">
        <div class="section-head" style="margin-bottom:8px;">
          <h3 style="font-size:15px;">Lịch học &amp; Câu hỏi thảo luận (CQ) theo Syllabus FPT</h3>
          <button type="button" class="btn btn-xs btn-secondary" id="toggleCqBtn">Xem chi tiết</button>
        </div>
        <div class="text-muted" style="font-size:13px;">${lesson.sessions || ""}</div>
        <ul id="cqDetailList" style="display:none; margin:10px 0 0 18px; font-size:13px; color:var(--text); line-height:1.6;">
          ${lesson.cqs.map(c => `<li>${c}</li>`).join("")}
        </ul>
      </section>
      ` : "")}

      <!-- 1. Vocab -->
      <section class="card" id="vocabTableSection">
        <div class="section-head">
          <h3>1. Từ vựng <span class="count-badge">${lesson.vocab.length}</span></h3>
          <div class="section-actions">
            ${scoreLabel(`vocab-${id}`)}
            <button class="status-toggle-btn ${isSectionDone(`l${id}-vocab`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-vocab" title="Đánh dấu đã học xong từ vựng">
              ${isSectionDone(`l${id}-vocab`) ? "✓ Đã xong" : "○ Chưa xong"}
            </button>
          </div>
        </div>

        <div class="vocab-selection-bar" id="vocabSelectionBar">
          <span class="sel-count">0 từ đã chọn</span>
          <div class="btn-row">
            <button class="btn btn-primary btn-sm" id="studySelectedBtn">Học từ đã chọn</button>
            <button class="btn btn-secondary btn-sm" id="clearSelectionBtn">Bỏ chọn</button>
          </div>
        </div>

        <div class="table-responsive">
          <table>
            <thead><tr><th>Từ</th><th>Đọc</th><th>Nghĩa</th></tr></thead>
            <tbody>
              ${lesson.vocab.map(v => `
                <tr class="prio-item ${v.priority ? `prio-row-${v.priority}` : ""}" data-prio="${v.priority || "none"}">
                  <td class="jp">
                    <div class="vocab-cell">
                      ${renderPriorityDotHtml(v.priority)}
                      <strong>${v.jp}</strong>
                      ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(v.jp, v.reading) : ""}
                      ${v.topic ? `<span class="topic-pill">${v.topic}</span>` : ""}
                    </div>
                  </td>
                  <td class="jp">${v.reading || "—"}</td>
                  <td>${v.vi}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="quiz-control-bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:20px; margin-bottom:10px; padding:10px 14px; background:rgba(56,189,248,0.05); border:1px solid rgba(56,189,248,0.2); border-radius:10px;">
          <div style="font-weight:600; font-size:0.92rem; color:var(--text-primary); display:flex; align-items:center; gap:6px;">
            <span>Luyện tập Từ vựng</span>
            <span class="badge badge-info" style="font-size:0.75rem;">${isFound ? "Chỉ mục 🟢 Xanh lá" : "Bám sát file bài tập thầy"}</span>
          </div>
          <div class="btn-row" style="gap:6px;">
            <button class="btn btn-xs btn-primary quiz-vmode-btn" data-mode="all">Toàn diện (20 câu)</button>
            <button class="btn btn-xs btn-secondary quiz-vmode-btn" data-mode="context">Điền câu ngữ cảnh (20 câu)</button>
            <button class="btn btn-xs btn-secondary quiz-vmode-btn" data-mode="meaning">Tra nghĩa &amp; Đọc</button>
          </div>
        </div>
        <div class="quiz-wrap" id="vocabQuizWrap"></div>
      </section>

      <!-- 2. Grammar -->
      <section class="card">
        <div class="section-head">
          <h3>2. Ngữ pháp <span class="count-badge">${lesson.grammar.length}</span></h3>
          <div class="section-actions">
            ${scoreLabel(`grammar-${id}`)}
            <button class="status-toggle-btn ${isSectionDone(`l${id}-grammar`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-grammar" title="Đánh dấu đã học xong ngữ pháp">
              ${isSectionDone(`l${id}-grammar`) ? "✓ Đã xong" : "○ Chưa xong"}
            </button>
          </div>
        </div>
        <div class="grammar-list">
          ${lesson.grammar.map(g => `
            <div class="grammar-card prio-item ${g.priority ? `prio-card-${g.priority}` : ""}" data-prio="${g.priority || "none"}">
              <div class="grammar-pattern jp" style="display:flex; align-items:center; gap:8px;">
                ${renderPriorityDotHtml(g.priority)}
                <code>${g.pattern}</code>
              </div>
              <div class="grammar-use">${g.use}</div>
              <div class="grammar-example jp">${g.example}</div>
            </div>
          `).join("")}
        </div>

        <div class="quiz-control-bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:20px; margin-bottom:10px; padding:10px 14px; background:rgba(168,85,247,0.05); border:1px solid rgba(168,85,247,0.2); border-radius:10px;">
          <div style="font-weight:600; font-size:0.92rem; color:var(--text-primary); display:flex; align-items:center; gap:6px;">
            <span>Luyện tập Ngữ pháp</span>
            <span class="badge badge-info" style="font-size:0.75rem;">${gTotal} câu ${isFound ? "• Chỉ mục 🟢" : "• Đề trường & bài tập thầy"}</span>
          </div>
          <div class="btn-row" style="gap:6px;">
            <button class="btn btn-xs btn-primary quiz-gmode-btn" data-limit="all">Toàn bộ (${gTotal} câu)</button>
            <button class="btn btn-xs btn-secondary quiz-gmode-btn" data-limit="10">Rút gọn 10 câu</button>
          </div>
        </div>
        <div class="quiz-wrap" id="grammarQuizWrap"></div>
      </section>

      <!-- 3+4. Katakana & Passage -->
      <div class="grid-2">
        <section class="card">
          <div class="section-head">
            <h3>3. Katakana</h3>
            <button class="status-toggle-btn ${isSectionDone(`l${id}-kata`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-kata">
              ${isSectionDone(`l${id}-kata`) ? "✓ Đã xong" : "○ Chưa xong"}
            </button>
          </div>
          <div class="kata-grid">
            ${lesson.katakana.map(k => `
              <div class="kata-item">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="jp kata-word">${k.word}</div>
                  ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(k.word, k.word) : ""}
                </div>
                <div class="kata-note">${k.note}</div>
              </div>
            `).join("")}
          </div>
          <div class="note" style="margin-top:12px">Đọc 3 vòng: chậm → vừa → nhanh.</div>
        </section>

        <section class="card">
          <div class="section-head">
            <h3>4. Đoạn văn ứng dụng</h3>
            <div style="display:flex; align-items:center; gap:8px;">
              <button class="btn btn-xs btn-primary play-tts-btn" data-text="${(lesson.reading || "").replace(/"/g, "&quot;")}">Nghe đọc (TTS)</button>
              <button class="status-toggle-btn ${isSectionDone(`l${id}-reading`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-reading">
                ${isSectionDone(`l${id}-reading`) ? "✓ Đã xong" : "○ Chưa xong"}
              </button>
            </div>
          </div>
          <div class="reading jp">${lesson.reading}</div>
        </section>
      </div>

      <!-- 5. Kanji -->
      <section class="card">
        <div class="section-head">
          <h3>5. Kanji <span class="count-badge">${lesson.kanji.length}</span></h3>
          <div class="section-actions">
            ${scoreLabel(`kanji-${id}`)}
            <button class="status-toggle-btn ${isSectionDone(`l${id}-kanji`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-kanji" title="Đánh dấu đã học xong Kanji">
              ${isSectionDone(`l${id}-kanji`) ? "✓ Đã xong" : "○ Chưa xong"}
            </button>
          </div>
        </div>
        <div class="k-grid ${!isFound ? "k-grid-rich" : ""}">
          ${lesson.kanji.map(k => `
            <div class="kanji-item prio-item ${k.priority ? `prio-card-${k.priority}` : ""}" data-prio="${k.priority || "none"}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <div style="display:flex; align-items:center; gap:6px;">
                  ${renderPriorityDotHtml(k.priority)}
                  <div class="kanji-word jp">${k.word}</div>
                  ${k.hanviet ? `<span class="kanji-hv">${k.hanviet}</span>` : ""}
                </div>
                ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(k.word, k.reading) : ""}
              </div>
              ${(k.kun || k.on) ? `
                <div class="kanji-onkun">
                  ${k.kun && k.kun !== "—" ? `<span><strong>Kun:</strong> <span class="jp">${k.kun}</span></span>` : ""}
                  ${k.on && k.on !== "—" ? `<span><strong>On:</strong> <span class="jp">${k.on}</span></span>` : ""}
                </div>
              ` : `<div class="kanji-reading jp">${k.reading}</div>`}
              <div class="kanji-meaning">${k.meaning}</div>
              ${k.compounds && k.compounds.length ? `
                <div class="kanji-compounds">
                  ${k.compounds.map(c => `
                    <div class="kanji-comp-chip" onclick="event.stopPropagation(); playVocabularyAudio('${c.word}', '${c.reading}', this);" title="Bấm để nghe">
                      <span class="jp"><strong>${c.word}</strong> (${c.reading})</span> — ${c.meaning}
                    </div>
                  `).join("")}
                </div>
              ` : ""}
            </div>
          `).join("")}
        </div>

        <div class="quiz-control-bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:20px; margin-bottom:10px; padding:10px 14px; background:rgba(34,197,94,0.05); border:1px solid rgba(34,197,94,0.2); border-radius:10px;">
          <div style="font-weight:600; font-size:0.92rem; color:var(--text-primary); display:flex; align-items:center; gap:6px;">
            <span>Luyện tập Hán tự Kanji</span>
            <span class="badge badge-info" style="font-size:0.75rem;">${kTotal} câu ${isFound ? "• Chỉ mục 🟢" : "• Chuẩn Kanji FPT"}</span>
          </div>
          <div class="btn-row" style="gap:6px;">
            <button class="btn btn-xs btn-primary quiz-kmode-btn" data-limit="all">Đề thi đầy đủ (${kTotal} câu)</button>
            <button class="btn btn-xs btn-secondary quiz-kmode-btn" data-limit="8">Rút gọn 8 câu</button>
          </div>
        </div>
        <div class="quiz-wrap" id="kanjiQuizWrap"></div>
      </section>

      ${!isFound ? `
      <!-- 6. Speaking (Chỉ hiển thị cho Bài 4–7 để chạy nước rút nhanh ở Bài 1–3) -->
      <section class="card">
        <div class="section-head">
          <h3>6. Speaking drill &amp; Luyện thi nói theo bài</h3>
          <button class="status-toggle-btn ${isSectionDone(`l${id}-speaking`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-speaking">
            ${isSectionDone(`l${id}-speaking`) ? "✓ Đã xong" : "○ Chưa xong"}
          </button>
        </div>
        <div class="speaking-list">
          ${lesson.speaking.map((s, i) => `
            <div class="speaking-item">
              <div class="speaking-label">Q${i + 1}</div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div class="speaking-q jp">${s.q}</div>
                ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(s.q, null) : ""}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-top:6px;">
                <div class="speaking-a jp">${s.a}</div>
                ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(s.a, null) : ""}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="callout" style="margin-top:12px">Trả lời trong 3–6 giây. Đúng mẫu trước, thêm ý sau. Bấm loa để nghe phát âm giọng chuẩn.</div>

        ${(() => {
          const cur = getLessonCuratedSpeaking(lesson);
          const fptQs = (typeof FPT_SPEAKING_GUIDE !== "undefined" && FPT_SPEAKING_GUIDE.referenceQuestions && FPT_SPEAKING_GUIDE.referenceQuestions[id]) || [];
          const totalCur = fptQs.length + cur.readings.length + cur.talkings.length + cur.pictures.length;
          if (!totalCur) return "";
          return `
            <div class="lesson-speaking-curated" style="margin-top:20px; padding-top:16px; border-top:1px solid var(--line);">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                <div>
                  <strong style="font-size:15px; color:var(--header-from);">Kho đề Speaking đúng năng lực Bài ${id} (File HD thi nói thầy + Kho đề)</strong>
                  <div class="text-muted" style="font-size:12.5px;">Bám sát file HD thi nói FPT &amp; đã lọc bỏ bài vượt cấp — luyện Speaking song song ngay khi học Bài ${id}</div>
                </div>
              </div>
              <div class="spk-tabs" style="margin-bottom:14px;">
                <button type="button" class="spk-tab-btn lesson-spk-tab active" data-ltab="fpt">Câu hỏi thi nói FPT (${fptQs.length})</button>
                <button type="button" class="spk-tab-btn lesson-spk-tab" data-ltab="reading">Bài đọc Reading (${cur.readings.length})</button>
                <button type="button" class="spk-tab-btn lesson-spk-tab" data-ltab="talking">Câu hỏi phản xạ (${cur.talkings.length})</button>
                <button type="button" class="spk-tab-btn lesson-spk-tab" data-ltab="pictures">Tranh thi nói (${cur.pictures.length})</button>
              </div>
              <div id="lessonSpkPanel-fpt" class="lesson-spk-panel">
                ${fptQs.map((rq, idx) => `
                  <div class="spk-qa-box">
                    <div class="spk-qa-q">
                      <span class="spk-badge" style="background:#dbeafe; color:#1d4ed8;">HD Bài ${id}.${idx + 1}</span>
                      <span class="jp">${rq.q}</span>
                      <button type="button" class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px; margin-left:auto;" data-text="${rq.q.replace(/"/g, "&quot;")}">Nghe</button>
                    </div>
                    <details class="spk-details">
                      <summary>Xem đáp án gợi ý 8.5+</summary>
                      <div class="spk-details-content">
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong class="jp" style="font-size:15px; color:#15803d;">${rq.sample}</strong>
                          <button type="button" class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px;" data-text="${rq.sample.replace(/"/g, "&quot;")}">Nghe mẫu</button>
                        </div>
                      </div>
                    </details>
                  </div>
                `).join("")}
              </div>
              <div id="lessonSpkPanel-reading" class="lesson-spk-panel" style="display:none;">
                ${cur.readings.map(r => renderSpeakingReadingCardHtml(r, `l${id}`)).join("")}
              </div>
              <div id="lessonSpkPanel-talking" class="lesson-spk-panel" style="display:none;">
                ${cur.talkings.map(t => renderSpeakingTalkingCardHtml(t)).join("")}
              </div>
              <div id="lessonSpkPanel-pictures" class="lesson-spk-panel" style="display:none;">
                ${cur.pictures.map(p => renderSpeakingPictureCardHtml(p)).join("")}
              </div>
            </div>
          `;
        })()}
      </section>
      ` : ""}

      <!-- Small Test Tổng Hợp Chuẩn FPT -->
      <section class="card" id="smallTestSection" style="border: 1px solid rgba(245,158,11,0.3); background: rgba(245,158,11,0.02);">
        <div class="section-head" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h3 style="color:#d97706;">${isFound ? "6" : "7"}. Kiểm tra tổng hợp Bài ${id}</h3>
            <span class="text-muted">15 câu • 5 Từ vựng ngữ cảnh + 4 Kanji đề thi + 6 Ngữ pháp • Đạt 80%+ trước khi qua bài mới</span>
          </div>
          <div class="section-actions">
            ${scoreLabel(`smalltest-${id}`)}
            <button class="status-toggle-btn ${isSectionDone(`l${id}-smalltest`) ? "status-done" : "status-undone"} toggle-section-btn" data-key="l${id}-smalltest" title="Đánh dấu đã hoàn thành">
              ${isSectionDone(`l${id}-smalltest`) ? "✓ Đã xong" : "○ Chưa xong"}
            </button>
          </div>
        </div>
        <div class="quiz-wrap" id="smallTestQuizWrap"></div>
      </section>

    </div>
  `;

  // CQ toggle
  const cqBtn = document.getElementById("toggleCqBtn");
  const cqList = document.getElementById("cqDetailList");
  if (cqBtn && cqList) {
    cqBtn.onclick = () => {
      const hidden = cqList.style.display === "none";
      cqList.style.display = hidden ? "block" : "none";
      cqBtn.textContent = hidden ? "Thu gọn" : "Xem chi tiết";
    };
  }

  // Priority filter for Lessons 1-3
  if (isFound) {
    document.querySelectorAll(".prio-filter-btn").forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.prio;
        document.querySelectorAll(".prio-filter-btn").forEach(b => {
          b.classList.toggle("btn-primary", b === btn);
          b.classList.toggle("btn-secondary", b !== btn);
        });
        document.querySelectorAll(".prio-item").forEach(el => {
          const match = target === "all" || el.dataset.prio === target;
          el.style.display = match ? "" : "none";
        });
      };
    });
  }

  const doneBtn = document.getElementById("doneLessonBtn");
  if (doneBtn) {
    doneBtn.onclick = (e) => {
      e.preventDefault();
      const nowDone = toggleLessonDone(id);
      doneBtn.className = `btn ${nowDone ? "btn-done" : "btn-secondary"} btn-toggle-lesson`;
      doneBtn.title = nowDone ? "Bấm để chuyển về Chưa hoàn thành" : "Bấm để đánh dấu Hoàn thành";
      doneBtn.textContent = nowDone ? "✓ Đã hoàn thành (Bấm để hủy)" : "○ Đánh dấu hoàn thành";
    };
  }
  document.querySelectorAll(".toggle-section-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      const key = btn.dataset.key;
      const nowDone = toggleSectionDone(key);
      btn.className = `status-toggle-btn ${nowDone ? "status-done" : "status-undone"} toggle-section-btn`;
      btn.textContent = nowDone ? "✓ Đã xong" : "○ Chưa xong";
    };
  });

  ensureSpeakingDelegation();

  // Curated Speaking sub-tabs inside Lesson 4-7
  document.querySelectorAll(".lesson-spk-tab").forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.ltab;
      document.querySelectorAll(".lesson-spk-tab").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".lesson-spk-panel").forEach(p => {
        p.style.display = p.id === `lessonSpkPanel-${target}` ? "block" : "none";
      });
    };
  });

  // 1. Vocab Quiz Init
  let currentVocabMode = "all";
  function loadVocabQuiz() {
    buildMCQ("vocabQuizWrap", makeVocabQuestions(lesson, currentVocabMode), `vocab-${id}`, loadVocabQuiz);
  }
  loadVocabQuiz();
  document.querySelectorAll(".quiz-vmode-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".quiz-vmode-btn").forEach(b => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-secondary");
      });
      btn.classList.remove("btn-secondary");
      btn.classList.add("btn-primary");
      currentVocabMode = btn.dataset.mode;
      loadVocabQuiz();
    };
  });

  // 2. Grammar Quiz Init
  let currentGrammarLimit = null;
  function loadGrammarQuiz() {
    buildMCQ("grammarQuizWrap", makeGrammarQuestions(id, currentGrammarLimit), `grammar-${id}`, loadGrammarQuiz);
  }
  loadGrammarQuiz();
  document.querySelectorAll(".quiz-gmode-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".quiz-gmode-btn").forEach(b => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-secondary");
      });
      btn.classList.remove("btn-secondary");
      btn.classList.add("btn-primary");
      currentGrammarLimit = btn.dataset.limit === "all" ? null : Number(btn.dataset.limit);
      loadGrammarQuiz();
    };
  });

  // 5. Kanji Quiz Init
  let currentKanjiLimit = null;
  function loadKanjiQuiz() {
    buildMCQ("kanjiQuizWrap", makeKanjiQuestions(lesson, currentKanjiLimit), `kanji-${id}`, loadKanjiQuiz);
  }
  loadKanjiQuiz();
  document.querySelectorAll(".quiz-kmode-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".quiz-kmode-btn").forEach(b => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-secondary");
      });
      btn.classList.remove("btn-secondary");
      btn.classList.add("btn-primary");
      currentKanjiLimit = btn.dataset.limit === "all" ? null : Number(btn.dataset.limit);
      loadKanjiQuiz();
    };
  });

  // 7. Small Test Init
  function loadSmallTest() {
    buildMCQ("smallTestQuizWrap", makeSmallTest(id), `smalltest-${id}`, loadSmallTest);
  }
  loadSmallTest();

  initVocabSelection(lesson);

  document.getElementById("studySelectedBtn").onclick = () => {
    openVocabStudy(getSelectedVocab());
  };

  document.getElementById("clearSelectionBtn").onclick = () => {
    document.querySelectorAll(".vocab-check").forEach(cb => cb.checked = false);
    const sa = document.getElementById("selectAllVocab");
    if (sa) { sa.checked = false; sa.indeterminate = false; }
    updateSelectionBar();
  };

  setTimeout(() => patchVocabularyTables(main), 0);
}

/* ============================================================
   4. SPEAKING HUB VIEW — CHUẨN HƯỚNG DẪN THI NÓI FPT + DEMO A-0/B-0
   ============================================================ */
let activeSpeakingTab = "fpt_demo"; // 'fpt_demo' | 'reading' | 'talking' | 'pictures' | 'tips'
let speakingRefFilter = "all";

function renderSpeaking() {
  window.scrollTo({ top: 0, behavior: "instant" });
  setActiveNav("speaking");
  const main = document.getElementById("main");

  const spk = typeof SPEAKING_DATA !== "undefined" ? SPEAKING_DATA : null;
  const readings = spk ? spk.reading : [];
  const talkings = spk ? spk.talking_without_pictures : [];
  const pictures = spk ? spk.talking_with_pictures : [];
  const tips = spk ? spk.tips : [];

  main.innerHTML = `
    <div class="page">
      <div class="page-header" style="flex-wrap:wrap; gap:12px;">
        <div>
          <h2>Speaking Hub — Luyện thi Nói JPD123 (FPT University)</h2>
          <span class="text-muted">Đề Demo A-0/B-0 • 34 câu ôn trường • 35 bài đọc • 63 câu Talking • 62 bộ tranh (30% điểm môn)</span>
        </div>
      </div>

      <div class="spk-tabs">
        <button class="spk-tab-btn ${activeSpeakingTab === "fpt_demo" ? "active" : ""}" data-tab="fpt_demo">
          Đề Demo &amp; Câu hỏi FPT
        </button>
        <button class="spk-tab-btn ${activeSpeakingTab === "reading" ? "active" : ""}" data-tab="reading">
          35 Bài đọc (Reading)
        </button>
        <button class="spk-tab-btn ${activeSpeakingTab === "talking" ? "active" : ""}" data-tab="talking">
          63 Câu phản xạ (Talking)
        </button>
        <button class="spk-tab-btn ${activeSpeakingTab === "pictures" ? "active" : ""}" data-tab="pictures">
          62 Bộ tranh thi nói (Pictures)
        </button>
        <button class="spk-tab-btn ${activeSpeakingTab === "tips" ? "active" : ""}" data-tab="tips">
          Thang điểm 45/45/10 &amp; Bí kíp
        </button>
      </div>

      <div id="spkTabContent">
        ${renderSpeakingTabContent(activeSpeakingTab, readings, talkings, pictures, tips)}
      </div>
    </div>
  `;

  document.querySelectorAll(".spk-tab-btn").forEach(btn => {
    btn.onclick = () => {
      activeSpeakingTab = btn.dataset.tab;
      renderSpeaking();
    };
  });

  document.querySelectorAll(".spk-ref-filter-btn").forEach(btn => {
    btn.onclick = () => {
      speakingRefFilter = btn.dataset.lesson;
      renderSpeaking();
    };
  });

  ensureSpeakingDelegation();
}

function renderSpeakingTabContent(tab, readings, talkings, pictures, tips) {
  if (tab === "fpt_demo") {
    const g = typeof FPT_SPEAKING_GUIDE !== "undefined" ? FPT_SPEAKING_GUIDE : null;
    if (!g) return "";
    const refLessons = [4, 5, 6, 7].filter(lid => speakingRefFilter === "all" || Number(speakingRefFilter) === lid);
    return `
      <div>
        <!-- Official Demo A-0 / B-0 -->
        <section class="card" style="margin-bottom:20px;">
          <div class="section-head" style="flex-wrap:wrap; gap:8px;">
            <div>
              <h3>Đề thi Speaking Demo chính thức từ giảng viên (A-0 &amp; Q&amp;A B-0)</h3>
              <span class="text-muted">Chuẩn bị 20 giây cho Reading • Tối đa 3 lần hỏi / mỗi lần không suy nghĩ quá 10 giây cho Q&amp;A</span>
            </div>
          </div>

          <div class="spk-reading-card" style="margin-bottom:16px;">
            <div class="spk-card-head">
              <span class="spk-badge">${g.demo.readingCode} • Part 1: Reading (45/100 điểm)</span>
              <div class="btn-row">
                <button class="btn btn-sm btn-primary play-tts-btn" data-text="${g.demo.readingText.replace(/"/g, "&quot;")}">Đọc mẫu (TTS)</button>
                <button class="btn btn-sm btn-secondary toggle-extra-btn" data-target="demo-reading-extra">Hiện Romaji &amp; Dịch</button>
              </div>
            </div>
            <div class="spk-japanese-text jp">${g.demo.readingText}</div>
            <div class="spk-extra-box" id="demo-reading-extra" style="display:none;">
              <div style="font-weight:600; color:#0369a1; margin-bottom:4px;">Romaji:</div>
              <div style="color:#475569; margin-bottom:10px; font-size:13px; font-style:italic;">${g.demo.readingRomaji}</div>
              <div style="font-weight:600; color:#0369a1; margin-bottom:4px;">Dịch nghĩa:</div>
              <div style="color:#334155;">${g.demo.readingTranslation}</div>
            </div>
          </div>

          <div class="callout" style="margin-bottom:12px;">
            <strong>${g.demo.qaCode} • Part 2: Q&amp;A (45/100 điểm)</strong> — ${g.demo.qaPictureHint}
          </div>
          ${g.demo.qaQuestions.map((item, idx) => `
            <div class="spk-qa-box">
              <div class="spk-qa-q">
                <span class="spk-badge" style="background:#dbeafe; color:#1d4ed8;">Câu ${idx + 1}</span>
                <span class="jp">${item.q}</span>
                <button class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px; margin-left:auto;" data-text="${item.q.replace(/"/g, "&quot;")}">Nghe</button>
              </div>
              <div class="spk-qa-hint">${item.hint}</div>
              <details class="spk-details">
                <summary>Xem đáp án gợi ý 8.5+</summary>
                <div class="spk-details-content">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong class="jp" style="font-size:15px; color:#15803d;">${item.sample}</strong>
                    <button class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px;" data-text="${item.sample.replace(/"/g, "&quot;")}">Nghe mẫu</button>
                  </div>
                </div>
              </details>
            </div>
          `).join("")}
        </section>

        <!-- 34 Reference Q&A from FPT Guide -->
        <section class="card">
          <div class="section-head" style="flex-wrap:wrap; gap:10px;">
            <div>
              <h3>34 Câu hỏi ôn tập tham khảo (HD thi nói FPT Bài 4–7)</h3>
              <span class="text-muted">Bấm chọn từng bài để ôn tập phản xạ nhanh</span>
            </div>
            <div class="btn-row" style="gap:6px;">
              ${[
                ["all", "Tất cả (Bài 4–7)"],
                ["4", "Bài 4 (9 câu)"],
                ["5", "Bài 5 (8 câu)"],
                ["6", "Bài 6 (8 câu)"],
                ["7", "Bài 7 (9 câu)"]
              ].map(([k, lbl]) => `
                <button type="button" class="btn btn-xs ${speakingRefFilter === k ? "btn-primary" : "btn-secondary"} spk-ref-filter-btn" data-lesson="${k}">${lbl}</button>
              `).join("")}
            </div>
          </div>

          ${refLessons.map(lid => `
            <div style="margin-top:14px;">
              <h4 style="margin:0 0 10px; color:var(--header-from);">第${lid}課 — Bài ${lid}</h4>
              ${(g.referenceQuestions[lid] || []).map((rq, idx) => `
                <div class="spk-qa-box">
                  <div class="spk-qa-q">
                    <span class="spk-badge" style="background:#e2e8f0; color:#334155;">B${lid}.${idx + 1}</span>
                    <span class="jp">${rq.q}</span>
                    <button class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px; margin-left:auto;" data-text="${rq.q.replace(/"/g, "&quot;")}">Nghe</button>
                  </div>
                  <details class="spk-details">
                    <summary>Xem câu trả lời gợi ý</summary>
                    <div class="spk-details-content">
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <strong class="jp" style="font-size:15px; color:#15803d;">${rq.sample}</strong>
                        <button class="btn btn-sm btn-secondary play-tts-btn" style="padding:2px 8px; font-size:11px;" data-text="${rq.sample.replace(/"/g, "&quot;")}">Nghe mẫu</button>
                      </div>
                    </div>
                  </details>
                </div>
              `).join("")}
            </div>
          `).join("")}
        </section>
      </div>
    `;
  } else if (tab === "reading") {
    return `
      <div>
        <div style="margin-bottom:16px; padding:12px; background:rgba(56,189,248,0.06); border-radius:8px; border:1px solid rgba(56,189,248,0.2); font-size:13.5px; color:#334155;">
          <strong>Mục tiêu phần Reading (45/100 điểm thi Speaking FE):</strong> Chuẩn bị 20 giây, đọc trôi chảy ~150 chữ (tối thiểu 5–7 chữ Hán, 2–4 Katakana), ngắt nghỉ đúng dấu phẩy (、) và dấu chấm (。).
        </div>
        ${readings.map(r => renderSpeakingReadingCardHtml(r, "spk")).join("")}
      </div>
    `;
  } else if (tab === "talking") {
    return `
      <div>
        <div style="margin-bottom:16px; padding:12px; background:rgba(16,185,129,0.06); border-radius:8px; border:1px solid rgba(16,185,129,0.2); font-size:13.5px; color:#334155;">
          <strong>Mục tiêu phần Q&amp;A (45/100 điểm thi Speaking FE):</strong> Không suy nghĩ quá 10 giây mỗi lần hỏi. Luôn nói tối thiểu 2 câu (kèm 1 câu giải thích lý do với ～から) để đạt 8.5+.
        </div>
        ${talkings.map(t => renderSpeakingTalkingCardHtml(t)).join("")}
      </div>
    `;
  } else if (tab === "pictures") {
    return `
      <div>
        <div style="margin-bottom:16px; padding:12px; background:rgba(99,102,241,0.06); border-radius:8px; border:1px solid rgba(99,102,241,0.2); font-size:13.5px; color:#334155;">
          <strong>Phần thi nói theo tranh (1 trong 3 câu Q&amp;A):</strong> Giám khảo sẽ chỉ vào tranh và hỏi câu hỏi liên quan. Hãy quan sát vị trí (に あります/います), thời gian di chuyển (から〜まで〜で) hoặc hành động đang làm (Vています).
        </div>
        ${pictures.map(p => renderSpeakingPictureCardHtml(p)).join("")}
      </div>
    `;
  } else if (tab === "tips") {
    const g = typeof FPT_SPEAKING_GUIDE !== "undefined" ? FPT_SPEAKING_GUIDE : null;
    return `
      <div>
        <div class="card" style="margin-bottom:16px;">
          <div class="section-head">
            <h3>Cơ cấu điểm Speaking FE chính thức FPT (100 điểm = 30% tổng môn)</h3>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:12px; font-size:13.5px; line-height:1.6;">
            ${(g ? g.rubric : []).map(r => `
              <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:14px;">
                <strong style="color:#1e3a5f; font-size:14.5px;">${r.part}</strong>
                <div style="color:#2563eb; font-weight:700; margin:4px 0;">${r.points}</div>
                <div style="color:#334155;">${r.desc}</div>
              </div>
            `).join("")}
          </div>
          ${g ? `
          <div style="margin-top:14px; padding:12px; background:#fef3c7; border:1px solid #fcd34d; border-radius:8px; font-size:13px; color:#78350f;">
            <strong>Quy định phòng thi bắt buộc:</strong>
            <ul style="margin:6px 0 0 18px;">
              ${g.rules.map(rule => `<li>${rule}</li>`).join("")}
            </ul>
          </div>
          ` : ""}
        </div>

        <div class="card">
          <div class="section-head">
            <h3>Bí kíp lấy điểm 8.5+ Speaking</h3>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px; font-size:13.5px; line-height:1.6;">
            ${(tips || []).map(t => `
              <div style="padding:10px 12px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:0 8px 8px 0;">
                ${t}
              </div>
            `).join("")}
            <div style="padding:12px; background:#f8fafc; border-left:4px solid #0284c7; border-radius:0 8px 8px 0;">
              <strong>Chào hỏi vào &amp; ra phòng thi:</strong> Mở cửa nói <em>失礼します (Shitsurei shimasu)</em> và <em>よろしくお願いします</em>. Kết thúc nói <em>どうもありがとうございました</em>.
            </div>
            <div style="padding:12px; background:#f8fafc; border-left:4px solid #0284c7; border-radius:0 8px 8px 0;">
              <strong>Công thức trả lời 8.5+:</strong> [Câu trả lời chính] + [Liên từ そして / それから / ～から] + [Câu mở rộng]. Nếu nghe chưa rõ, nói ngay: <em>すみません、もう一度お願いします</em>.
            </div>
          </div>
        </div>
      </div>
    `;
  }
  return "";
}

/* ============================================================
   5. EXAM VIEW — MOCK TEST FINAL EXAM (30 CÂU / 30 PHÚT • BÀI 4–7)
   ============================================================ */
let currentExam = null;
let examTimer = null;
let examTimeLeft = 30 * 60;

function renderExamHome() {
  window.scrollTo({ top: 0, behavior: "instant" });
  setActiveNav("exam");
  const main = document.getElementById("main");
  const lastScore = state.scores["mock-all"];

  main.innerHTML = `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>Mock Test Final Exam (Chuẩn Syllabus FPT)</h2>
          <span class="text-muted">30 câu (10 Từ vựng + 7 Chữ Hán + 10 Ngữ pháp + 3 Đọc hiểu Bài 4–7) • 30 phút • Chiếm 15% tổng môn</span>
        </div>
        ${lastScore ? `<div class="last-score">${scoreLabel("mock-all")}</div>` : ""}
      </div>

      <section class="card">
        <div class="threshold-row">
          <div class="threshold-item">
            <span class="threshold-pct text-success">≥ 80% (24/30)</span>
            <span class="threshold-desc">Mục tiêu 8+ đạt chuẩn!</span>
          </div>
          <div class="threshold-sep"></div>
          <div class="threshold-item">
            <span class="threshold-pct text-warn">60–79% (18–23/30)</span>
            <span class="threshold-desc">Còn lỗ hổng kiến thức</span>
          </div>
          <div class="threshold-sep"></div>
          <div class="threshold-item">
            <span class="threshold-pct text-danger">&lt; 40% (&lt; 12/30)</span>
            <span class="threshold-desc">Dưới ngưỡng qua môn FE (4/10)</span>
          </div>
        </div>
        <div style="margin-top:20px; text-align:center;">
          <button class="btn btn-primary btn-lg" id="startExamBtn" style="padding:14px 32px; font-size:16px;">
            Bắt đầu thi thử Final Exam (30 câu / 30 phút)
          </button>
        </div>
      </section>
    </div>
  `;
  document.getElementById("startExamBtn").onclick = startExam;
}

function startExam() {
  window.scrollTo({ top: 0, behavior: "instant" });
  currentExam = makeExamSet();
  examTimeLeft = 30 * 60;
  clearInterval(examTimer);

  const main = document.getElementById("main");
  main.innerHTML = `
    <div class="page">
      <div class="exam-bar">
        <span class="exam-title">Mock Test Final Exam (Bài 4–7) — 30 câu</span>
        <div class="timer" id="examTimer">30:00</div>
      </div>

      <section class="card">
        ${currentExam.map((q, qi) => `
          <div class="q-block" id="exam-qblock-${qi}">
            ${q.group ? `<div class="q-group-tag">${q.group}</div>` : ""}
            <div class="q-text"><strong>${qi + 1}.</strong> <span class="jp">${q.q}</span></div>
            ${q.choices.map((choice, ci) => `
              <label class="choice" id="choice-lbl-${qi}-${ci}">
                <input type="radio" name="exam-q${qi}" value="${ci}">
                <span class="jp">${choice}</span>
              </label>
            `).join("")}
            <div id="exam-explain-${qi}" class="exam-review-explain" style="display:none;"></div>
          </div>
        `).join("")}
        <div class="btn-row" style="margin-top:20px" id="examActionRow">
          <button class="btn btn-primary btn-lg" id="submitExamBtn">Nộp bài</button>
          <button class="btn btn-secondary btn-lg" id="cancelExamBtn">Hủy</button>
        </div>
        <div id="examResult"></div>
      </section>
    </div>
  `;

  examTimer = setInterval(() => {
    examTimeLeft--;
    const el = document.getElementById("examTimer");
    if (el) {
      const m = String(Math.floor(examTimeLeft / 60)).padStart(2, "0");
      const s = String(examTimeLeft % 60).padStart(2, "0");
      el.textContent = `${m}:${s}`;
      if (examTimeLeft <= 120) el.classList.add("timer-urgent");
    }
    if (examTimeLeft <= 0) { clearInterval(examTimer); submitExam(); }
  }, 1000);

  document.getElementById("submitExamBtn").onclick = submitExam;
  document.getElementById("cancelExamBtn").onclick = () => { clearInterval(examTimer); renderExamHome(); };
}

function submitExam() {
  clearInterval(examTimer);
  if (!currentExam) return;
  let score = 0;

  currentExam.forEach((q, qi) => {
    const chosen = document.querySelector(`input[name="exam-q${qi}"]:checked`);
    const qBlock = document.getElementById(`exam-qblock-${qi}`);
    const explainBox = document.getElementById(`exam-explain-${qi}`);
    const isCorrect = chosen && Number(chosen.value) === q.answer;

    if (isCorrect) {
      score++;
      if (qBlock) qBlock.classList.add("q-correct");
    } else {
      if (qBlock) qBlock.classList.add("q-incorrect");
    }

    const correctLbl = document.getElementById(`choice-lbl-${qi}-${q.answer}`);
    if (correctLbl) correctLbl.style.fontWeight = "bold";

    if (explainBox) {
      explainBox.style.display = "block";
      explainBox.innerHTML = `
        <strong>${isCorrect ? "✓ Đúng!" : "✗ Sai!"}</strong> Đáp án đúng là: <strong>${q.choices[q.answer]}</strong>.
        ${q.explain ? `<div><em>${q.explain}</em></div>` : ""}
      `;
    }
  });

  const pct = Math.round((score / currentExam.length) * 100);
  saveScore("mock-all", score, currentExam.length);

  const cls = pct >= 80 ? "result-good" : pct >= 60 ? "result-warn" : "result-bad";
  document.getElementById("examResult").innerHTML = `
    <div class="quiz-result ${cls}" style="margin-top:20px; padding:18px;">
      <strong style="font-size:22px;">Điểm số: ${score}/${currentExam.length} — ${pct}%</strong>
      <div class="result-msg" style="margin-top:6px; font-size:14px;">
        ${pct >= 80 ? "Rất xuất sắc! Kiến thức Bài 4–7 của bạn đã sẵn sàng cho mục tiêu 8+ Final Exam JPD123." :
          pct >= 60 ? "Khá tốt nhưng còn một số câu sai. Hãy cuộn lên xem kỹ phần giải thích chi tiết." :
          "Cần rà soát lại các bài 4–7 yếu rồi thử lại nhé!"}
      </div>
    </div>
    <div class="btn-row" style="margin-top:16px">
      <button class="btn btn-primary" id="retryExamBtn">Làm lại đề khác</button>
      <button class="btn btn-secondary" id="toSpeakingBtn">Qua Speaking Hub luyện nói</button>
    </div>
  `;
  document.getElementById("retryExamBtn").onclick = startExam;
  document.getElementById("toSpeakingBtn").onclick = renderSpeaking;

  const actionRow = document.getElementById("examActionRow");
  if (actionRow) actionRow.style.display = "none";
}
