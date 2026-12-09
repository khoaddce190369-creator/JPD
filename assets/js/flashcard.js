/* ============================================================
   flashcard.js — Vocab & Kanji Vocab selection + Flashcard/Quiz
   - Hỗ trợ 2 bảng: Từ vựng chuẩn & Từ vựng Kanji (ghép / Kanji+Kana)
   - Chế độ Kanji "Che Hiragana 2 chiều":
     + Nhật -> Việt: giấu phát âm Hiragana ở mặt trước, hiện bên thẻ Việt
     + Việt -> Nhật: che phát âm Hiragana ở mặt sau (phía Nhật) cho tới khi bấm hiện
   ============================================================ */

/* ---- State ---- */
let _studyVocab = [];
let _studyIndex = 0;
let _studyFlipped = false;
let _studyMode = "flashcard-jp"; // "flashcard-jp" | "flashcard-vi" | "quiz"
let _studyHideReading = false;
let _studyReadingRevealed = false;
let _studyModalTitle = "Học từ vựng";
let _studyKnown = new Set();
let _studyWrong = new Set();
let _studyShuffled = [];

/* ============================================================
   KANJI VOCAB EXTRACTION (Chữ ghép & Kanji + Kana)
   ============================================================ */
function getKanjiVocabList(lesson) {
  if (!lesson) return [];
  const isFound = !!lesson.isFoundation;
  const byWord = new Map();

  const upsertItem = (jp, reading, vi, priority, hanviet) => {
    const cleanJp = String(jp || "").trim();
    if (!cleanJp) return;
    if (!byWord.has(cleanJp)) {
      byWord.set(cleanJp, {
        jp: cleanJp,
        reading: String(reading || "").trim(),
        vi: String(vi || "").trim(),
        priority: priority || "core",
        hanviet: hanviet || ""
      });
    } else {
      const existing = byWord.get(cleanJp);
      if (!existing.reading && reading) existing.reading = String(reading).trim();
      if (!existing.vi && vi) existing.vi = String(vi).trim();
      if (!existing.hanviet && hanviet) existing.hanviet = hanviet;
    }
  };

  (lesson.kanji || []).forEach(k => {
    if (isFound && k.priority !== "green") return;
    if (Array.isArray(k.compounds) && k.compounds.length) {
      k.compounds.forEach(c => upsertItem(c.word, c.reading, c.meaning, k.priority, k.hanviet));
    } else if (/[\u4e00-\u9faf]/.test(k.word || "")) {
      upsertItem(k.word, k.reading, k.meaning, k.priority, k.hanviet);
    }
  });

  (lesson.vocab || []).forEach(v => {
    if (isFound && v.priority !== "green") return;
    if (/[\u4e00-\u9faf]/.test(v.jp || "")) {
      upsertItem(v.jp, v.reading, v.vi, v.priority, "");
    }
  });

  return [...byWord.values()];
}

/* ============================================================
   SELECTION BARS — shared table checkbox controller
   ============================================================ */
function escAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function getSelectedByClass(checkClass) {
  return [...document.querySelectorAll(`.${checkClass}:checked`)].map(cb => ({
    jp: cb.dataset.jp,
    reading: cb.dataset.reading,
    vi: cb.dataset.vi
  }));
}

function updateSelectionBarFor({ checkClass, barId, unitLabel = "từ" }) {
  const selected = getSelectedByClass(checkClass);
  const bar = document.getElementById(barId);
  if (!bar) return;

  if (selected.length > 0) {
    bar.classList.add("bar-active");
    const countEl = bar.querySelector(".sel-count");
    if (countEl) countEl.textContent = `${selected.length} ${unitLabel} đã chọn`;
  } else {
    bar.classList.remove("bar-active");
  }
}

function initTableSelection({ sectionId, checkClass, selectAllId, barId, items, unitLabel = "từ" }) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const table = section.querySelector("table");
  if (!table || !Array.isArray(items)) return;

  const thead = table.querySelector("thead tr");
  if (thead && !thead.querySelector(".col-check")) {
    const checkTh = document.createElement("th");
    checkTh.className = "col-check";
    checkTh.innerHTML = `<input type="checkbox" id="${selectAllId}" title="Chọn tất cả">`;
    thead.prepend(checkTh);
  }

  const rows = table.querySelectorAll("tbody tr");
  rows.forEach((row, i) => {
    const item = items[i];
    if (!item || row.querySelector(".col-check")) return;
    const td = document.createElement("td");
    td.className = "col-check";
    td.innerHTML = `<input type="checkbox" class="${checkClass}"
      data-jp="${escAttr(item.jp)}"
      data-reading="${escAttr(item.reading || "")}"
      data-vi="${escAttr(item.vi || "")}">`;
    row.prepend(td);
  });

  const selAllEl = document.getElementById(selectAllId);
  if (selAllEl) {
    selAllEl.addEventListener("change", function () {
      table.querySelectorAll(`.${checkClass}`).forEach(cb => {
        const row = cb.closest("tr");
        if (row && row.style.display === "none") return;
        cb.checked = this.checked;
      });
      updateSelectionBarFor({ checkClass, barId, unitLabel });
    });
  }

  table.addEventListener("change", e => {
    if (!e.target.classList.contains(checkClass)) return;
    updateSelectionBarFor({ checkClass, barId, unitLabel });
    const all = [...table.querySelectorAll(`.${checkClass}`)];
    const chk = all.filter(x => x.checked);
    const sa = document.getElementById(selectAllId);
    if (sa) {
      sa.checked = chk.length === all.length && all.length > 0;
      sa.indeterminate = chk.length > 0 && chk.length < all.length;
    }
  });

  updateSelectionBarFor({ checkClass, barId, unitLabel });
}

function initVocabSelection(lesson) {
  initTableSelection({
    sectionId: "vocabTableSection",
    checkClass: "vocab-check",
    selectAllId: "selectAllVocab",
    barId: "vocabSelectionBar",
    items: lesson ? (lesson.vocab || []) : [],
    unitLabel: "từ"
  });
}

function getSelectedVocab() {
  return getSelectedByClass("vocab-check");
}

function updateSelectionBar() {
  updateSelectionBarFor({ checkClass: "vocab-check", barId: "vocabSelectionBar", unitLabel: "từ" });
}

function initKanjiVocabSelection(lesson, kanjiVocabRows = null) {
  const list = Array.isArray(kanjiVocabRows) ? kanjiVocabRows : getKanjiVocabList(lesson);
  initTableSelection({
    sectionId: "kanjiVocabTableSection",
    checkClass: "kanji-vocab-check",
    selectAllId: "selectAllKanjiVocab",
    barId: "kanjiSelectionBar",
    items: list,
    unitLabel: "từ Kanji"
  });
}

function getSelectedKanjiVocab() {
  return getSelectedByClass("kanji-vocab-check");
}

function updateKanjiSelectionBar() {
  updateSelectionBarFor({ checkClass: "kanji-vocab-check", barId: "kanjiSelectionBar", unitLabel: "từ Kanji" });
}

/* ============================================================
   STUDY MODAL ENTRY POINTS
   ============================================================ */
function openVocabStudy(vocabList, opts = {}) {
  if (!vocabList || !vocabList.length) {
    if (typeof showToast === "function") showToast("Chọn ít nhất 1 từ để học.", "error");
    return;
  }
  _studyVocab = vocabList;
  _studyMode = "flashcard-jp";
  _studyHideReading = !!opts.hideReading;
  _studyReadingRevealed = false;
  _studyModalTitle = opts.title || (_studyHideReading ? "Flashcard Từ vựng Kanji" : "Học từ vựng");
  _studyIndex = 0;
  _studyFlipped = false;
  _studyKnown = new Set();
  _studyWrong = new Set();
  _studyShuffled = shuffle([..._studyVocab]);

  renderStudyModal();
}

function openKanjiStudy(kanjiList) {
  openVocabStudy(kanjiList, {
    hideReading: true,
    title: "Flashcard Từ vựng Kanji"
  });
}

/* ============================================================
   MODAL SHELL
   ============================================================ */
function renderStudyModal() {
  let modal = document.getElementById("studyModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "studyModal";
    modal.className = "study-modal-overlay";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="study-modal">
      <div class="study-modal-header">
        <span class="study-modal-title">${_studyModalTitle} — ${_studyVocab.length} từ</span>
        <div class="study-tabs">
          <button class="study-tab ${_studyMode === "flashcard-jp" ? "active" : ""}" data-mode="flashcard-jp">Thẻ (Nhật → Việt)</button>
          <button class="study-tab ${_studyMode === "flashcard-vi" ? "active" : ""}" data-mode="flashcard-vi">Thẻ (Việt → Nhật)</button>
          <button class="study-tab ${_studyMode === "quiz" ? "active" : ""}" data-mode="quiz">Trắc nghiệm</button>
          <button type="button" class="fc-hide-pill ${_studyHideReading ? "active" : ""}" id="toggleHideReadingBtn" title="Bắt buộc đoán cách đọc Hiragana ở cả 2 chiều">
            ${_studyHideReading ? "Che Hiragana 2 chiều: BẬT" : "Che Hiragana: TẮT"}
          </button>
        </div>
        <button class="study-close" id="closeStudyModal" aria-label="Đóng">${typeof svgIcon === "function" ? svgIcon("close", 16) : "X"}</button>
      </div>
      <div class="study-modal-body" id="studyModalBody"></div>
    </div>
  `;

  modal.querySelectorAll(".study-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      _studyMode = btn.dataset.mode;
      _studyIndex = 0;
      _studyFlipped = false;
      _studyReadingRevealed = false;
      _studyKnown = new Set();
      _studyWrong = new Set();
      _studyShuffled = shuffle([..._studyVocab]).map(c => ({ jp: c.jp, reading: c.reading, vi: c.vi }));
      modal.querySelectorAll(".study-tab").forEach(t => t.classList.toggle("active", t === btn));
      renderStudyBody();
    });
  });

  const hideBtn = document.getElementById("toggleHideReadingBtn");
  if (hideBtn) {
    hideBtn.addEventListener("click", () => {
      _studyHideReading = !_studyHideReading;
      _studyReadingRevealed = false;
      hideBtn.classList.toggle("active", _studyHideReading);
      hideBtn.textContent = _studyHideReading ? "Che Hiragana 2 chiều: BẬT" : "Che Hiragana: TẮT";
      if (_studyMode === "quiz") {
        _studyShuffled = shuffle([..._studyVocab]).map(c => ({ jp: c.jp, reading: c.reading, vi: c.vi }));
        _studyIndex = 0;
      }
      renderStudyBody();
    });
  }

  document.getElementById("closeStudyModal").addEventListener("click", closeStudyModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeStudyModal(); });

  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modal.classList.add("study-modal-visible"));
  renderStudyBody();
}

function closeStudyModal() {
  const modal = document.getElementById("studyModal");
  if (!modal) return;
  document.body.classList.remove("modal-open");
  modal.classList.remove("study-modal-visible");
  setTimeout(() => modal.remove(), 280);
}

/* ============================================================
   RENDER BODY per mode
   ============================================================ */
function renderStudyBody() {
  const body = document.getElementById("studyModalBody");
  if (!body) return;

  if (_studyMode === "flashcard-jp" || _studyMode === "flashcard-vi") {
    renderFlashcardMode(body);
  } else if (_studyMode === "quiz") {
    renderQuizMode(body);
  }
}

function progressHtml(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return `
    <div class="study-progress">
      <span class="study-prog-text">${done} / ${total}</span>
      <div class="study-prog-bar"><div class="study-prog-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}

/* ============================================================
   FLASHCARD MODE (Standard & Kanji 2-way reading-hide)
   ============================================================ */
function renderFlashcardMode(body) {
  if (_studyShuffled.length === 0) { renderStudyDone(body); return; }

  const card = _studyShuffled[_studyIndex];
  const done = _studyKnown.size + _studyWrong.size;
  const total = _studyVocab.length;
  const remaining = _studyShuffled.length;

  const speakSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const copySvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

  const speakBtnHtml = `<button type="button" class="speak-btn flashcard-speak" data-jp="${escAttr(card.jp)}" data-reading="${escAttr(card.reading)}" title="Nghe phát âm">${speakSvg}</button>`;
  const copyBtnHtml = (txt) => `<button type="button" class="fc-copy-btn flashcard-copy" data-copy="${escAttr(txt)}" title="Sao chép từ này">${copySvg}</button>`;

  const isViMode = _studyMode === "flashcard-vi";

  // Mặt trước:
  // - Việt -> Nhật: hiện nghĩa Việt
  // - Nhật -> Việt (thường): hiện jp + reading + nghe
  // - Nhật -> Việt (Kanji che 2 chiều): CHỈ hiện jp (giấu reading + nghe sang mặt sau bên thẻ Việt!)
  const frontHtml = isViMode ? `
    <div class="fc-word" style="font-size:24px; font-weight:700;">
      <span>${card.vi}</span>
      <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${copyBtnHtml(card.vi)}</span>
    </div>
    <div class="fc-hint">${_studyHideReading ? "Đoán chữ Kanji & cách đọc Hiragana rồi nhấn để lật" : "Nhấn để lật"}</div>
  ` : `
    <div class="fc-word jp">
      <span>${card.jp}</span>
      <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${_studyHideReading ? "" : speakBtnHtml}${copyBtnHtml(card.jp)}</span>
    </div>
    ${!_studyHideReading && card.reading ? `<div class="fc-reading jp">${card.reading}</div>` : ""}
    <div class="fc-hint">${_studyHideReading ? "Đoán cách đọc Hiragana & nghĩa rồi nhấn để lật" : "Nhấn để lật"}</div>
  `;

  // Mặt sau:
  // - Nhật -> Việt: hiện đầy đủ nghĩa Việt + cách đọc Hiragana (đã giấu ở mặt trước!) + nút Nghe
  // - Việt -> Nhật (Kanji che 2 chiều): hiện Kanji, còn Hiragana bị che cho tới khi bấm "Hiện cách đọc" (hoặc phím H)
  const backReadingHtml = card.reading ? (
    (_studyHideReading && isViMode && !_studyReadingRevealed)
      ? `<div class="fc-reading-masked">
           <button type="button" class="fc-reveal-reading-btn" id="fcRevealReadingBtn">Hiện cách đọc Hiragana (Phím H)</button>
         </div>`
      : `<div class="fc-reading jp">${card.reading}</div>`
  ) : "";

  const backSpeakHtml = (_studyHideReading && isViMode && card.reading && !_studyReadingRevealed) ? "" : speakBtnHtml;

  body.innerHTML = `
    ${progressHtml(done, total)}

    <div class="study-info-row">
      <span class="study-remaining">${remaining} thẻ còn lại</span>
      <span class="study-legend">
        <span class="leg-known">${svgIcon("check", 12)} ${_studyKnown.size} nhớ</span>
        <span class="leg-wrong">${svgIcon("close", 12)} ${_studyWrong.size} chưa nhớ</span>
      </span>
    </div>

    <div class="flashcard ${_studyFlipped ? "flipped" : ""}" id="theFlashcard">
      <div class="fc-front">
        ${frontHtml}
      </div>
      <div class="fc-back">
        <div class="fc-word jp">
          <span>${card.jp}</span>
          <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${backSpeakHtml}${copyBtnHtml(card.jp)}</span>
        </div>
        ${backReadingHtml}
        <div class="fc-meaning">
          <span>${card.vi}</span>
          <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${copyBtnHtml(card.vi)}</span>
        </div>
      </div>
    </div>

    <div class="fc-actions ${_studyFlipped ? "" : "hidden"}">
      <button class="btn btn-fc-wrong" id="fcWrong">${svgIcon("close", 14)} Chưa nhớ</button>
      <button class="btn btn-fc-known" id="fcKnown">${svgIcon("check", 14)} Đã nhớ</button>
    </div>

    ${!_studyFlipped ? `<div class="fc-flip-hint">Nhấn vào thẻ để xem đáp án (Có thể bôi đen chữ để copy)</div>` : ""}
  `;

  document.getElementById("theFlashcard").addEventListener("click", (e) => {
    if (e.target.closest(".speak-btn, .flashcard-speak, .fc-copy-btn, .flashcard-copy, .fc-reveal-reading-btn")) return;
    const sel = window.getSelection ? window.getSelection().toString() : "";
    if (sel && sel.trim().length > 0) return;

    _studyFlipped = !_studyFlipped;
    if (!_studyFlipped) _studyReadingRevealed = false;
    renderFlashcardMode(body);
  });

  const revealBtn = document.getElementById("fcRevealReadingBtn");
  if (revealBtn) {
    revealBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      _studyReadingRevealed = true;
      renderFlashcardMode(body);
    });
  }

  document.querySelectorAll(".flashcard-speak").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (typeof playVocabularyAudio === "function") {
        playVocabularyAudio(btn.dataset.jp, btn.dataset.reading, btn);
      }
    });
  });

  document.querySelectorAll(".flashcard-copy").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const txt = btn.dataset.copy || "";
      if (!txt) return;

      const finishCopy = () => {
        btn.classList.add("copied");
        if (typeof showToast === "function") showToast(`Đã sao chép: "${txt}"`, "success");
        setTimeout(() => btn.classList.remove("copied"), 1500);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(finishCopy).catch(() => fallbackCopy(txt, btn));
      } else {
        fallbackCopy(txt, btn);
      }
    });
  });

  function fallbackCopy(text, btn) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      btn.classList.add("copied");
      if (typeof showToast === "function") showToast(`Đã sao chép: "${text}"`, "success");
      setTimeout(() => btn.classList.remove("copied"), 1500);
    } catch (_) {
      if (typeof showToast === "function") showToast("Không thể sao chép.", "error");
    }
    document.body.removeChild(ta);
  }

  if (_studyFlipped) {
    document.getElementById("fcKnown").addEventListener("click", () => {
      _studyKnown.add(card.jp);
      _studyShuffled.splice(_studyIndex, 1);
      if (_studyShuffled.length === 0) { renderStudyDone(body); return; }
      _studyIndex = _studyIndex % _studyShuffled.length;
      _studyFlipped = false;
      _studyReadingRevealed = false;
      renderFlashcardMode(body);
    });

    document.getElementById("fcWrong").addEventListener("click", () => {
      _studyWrong.add(card.jp);
      _studyShuffled.splice(_studyIndex, 1);
      _studyShuffled.push(card);
      if (_studyIndex >= _studyShuffled.length) _studyIndex = 0;
      _studyFlipped = false;
      _studyReadingRevealed = false;
      renderFlashcardMode(body);
    });
  }

  body.setAttribute("tabindex", "0");
  body.focus();
  body.onkeydown = e => {
    if (e.key === " " || e.key === "Enter") {
      if (!_studyFlipped) { _studyFlipped = true; renderFlashcardMode(body); }
    } else if ((e.key === "h" || e.key === "H") && _studyFlipped && _studyHideReading && isViMode && !_studyReadingRevealed) {
      _studyReadingRevealed = true;
      renderFlashcardMode(body);
    } else if (e.key === "ArrowRight" && _studyFlipped) {
      document.getElementById("fcKnown")?.click();
    } else if (e.key === "ArrowLeft" && _studyFlipped) {
      document.getElementById("fcWrong")?.click();
    }
  };
}

/* ============================================================
   QUIZ MODE (2 chiều cho Từ vựng; 3 chiều ẩn Reading cho Kanji)
   ============================================================ */
function renderQuizMode(body) {
  if (_studyIndex >= _studyShuffled.length) { renderStudyDone(body); return; }

  const card = _studyShuffled[_studyIndex];
  const total = _studyShuffled.length;

  if (!card.quizState) {
    let qKind = Math.random() > 0.5 ? "jp2vi" : "vi2jp";
    if (_studyHideReading && card.reading) {
      const r = Math.random();
      qKind = r < 0.4 ? "jp2reading" : (r < 0.72 ? "jp2vi" : "vi2jp");
    }
    let pool, correct;
    if (qKind === "jp2reading") {
      correct = card.reading;
      pool = _studyVocab.map(v => v.reading).filter(Boolean);
    } else if (qKind === "jp2vi") {
      correct = card.vi;
      pool = _studyVocab.map(v => v.vi).filter(Boolean);
    } else {
      correct = card.jp;
      pool = _studyVocab.map(v => v.jp).filter(Boolean);
    }
    const choices = uniqueChoices(correct, pool, 4);
    card.quizState = { qKind, correct, choices, answered: null };
  }

  const { qKind, correct, choices, answered } = card.quizState;

  const speakSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const speakBtnHtml = `<button type="button" class="speak-btn flashcard-speak" data-jp="${escAttr(card.jp)}" data-reading="${escAttr(card.reading)}" title="Nghe phát âm">${speakSvg}</button>`;

  let promptHtml = "";
  if (qKind === "jp2reading") {
    promptHtml = `<div class="fc-word jp">${card.jp}</div><div class="fill-label">Cách đọc Hiragana của từ Kanji này là gì?</div>`;
  } else if (qKind === "jp2vi") {
    promptHtml = `<div class="fc-word jp">${card.jp} ${_studyHideReading ? "" : speakBtnHtml}</div>${!_studyHideReading && card.reading ? `<div class="fc-reading jp">${card.reading}</div>` : ""}<div class="fill-label">Nghĩa tiếng Việt là gì?</div>`;
  } else {
    promptHtml = `<div class="fc-meaning" style="font-size:24px; font-weight:700;">${card.vi}</div><div class="fill-label">Từ tiếng Nhật tương ứng là gì?</div>`;
  }

  const choiceIsJp = qKind !== "jp2vi";

  body.innerHTML = `
    ${progressHtml(_studyIndex, total)}

    <div class="fill-card" style="padding-bottom: 24px;">
      ${promptHtml}
      <div class="quiz-choices" style="margin-top:24px; display:flex; flex-direction:column; gap:10px;">
        ${choices.map((c, i) => {
          let cls = "choice";
          if (answered) {
            if (c === correct) cls += " correct";
            else if (c === answered) cls += " wrong";
            else cls += " disabled";
          }
          const choiceId = `q_choice_${i}`;
          return `
            <label class="${cls}" style="justify-content: flex-start; margin:0;" for="${choiceId}">
              <input type="radio" name="quiz_choice" id="${choiceId}" value="${escAttr(c)}" ${answered ? "disabled" : ""}>
              <span class="${choiceIsJp ? "jp" : ""}" style="font-size: 15px;">${c}</span>
            </label>
          `;
        }).join("")}
      </div>
      <div id="fillFeedback" style="margin-top:16px;"></div>
    </div>

    <div class="fill-nav">
      <span class="fill-pos">${_studyIndex + 1} / ${total}</span>
      <button class="btn btn-secondary btn-sm" id="fillSkip" style="${answered ? "display:none" : ""}">Bỏ qua</button>
      <button class="btn btn-primary btn-sm" id="quizNext" style="${answered ? "" : "display:none"}">Tiếp tục →</button>
    </div>
  `;

  if (!answered) {
    document.querySelectorAll("input[name='quiz_choice']").forEach(radio => {
      radio.addEventListener("change", () => {
        const userChoice = radio.value;
        card.quizState.answered = userChoice;
        const extraNote = _studyHideReading && card.reading ? ` <span class="text-muted">(${card.jp}: ${card.reading} — ${card.vi})</span>` : "";
        if (userChoice === correct) {
          _studyKnown.add(card.jp);
          card.quizState.feedback = `<div class="fill-result fill-correct">${svgIcon("check", 14)} Đúng rồi!${extraNote}</div>`;
        } else {
          _studyWrong.add(card.jp);
          card.quizState.feedback = `<div class="fill-result fill-wrong">${svgIcon("close", 14)} Sai rồi! Đáp án đúng: <b class="${choiceIsJp ? "jp" : ""}">${correct}</b>${extraNote}</div>`;
        }
        renderQuizMode(body);
      });
    });

    document.getElementById("fillSkip").onclick = () => {
      _studyWrong.add(card.jp);
      card.quizState.answered = "SKIP";
      const extraNote = _studyHideReading && card.reading ? ` <span class="text-muted">(${card.jp}: ${card.reading} — ${card.vi})</span>` : "";
      card.quizState.feedback = `<div class="fill-result fill-wrong">${svgIcon("close", 14)} Đã bỏ qua! Đáp án đúng: <b class="${choiceIsJp ? "jp" : ""}">${correct}</b>${extraNote}</div>`;
      renderQuizMode(body);
    };
  } else {
    const feedback = document.getElementById("fillFeedback");
    if (feedback && card.quizState.feedback) feedback.innerHTML = card.quizState.feedback;

    document.getElementById("quizNext").onclick = () => {
      _studyIndex++;
      renderQuizMode(body);
    };
  }

  document.querySelectorAll(".flashcard-speak").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (typeof playVocabularyAudio === "function") {
        playVocabularyAudio(btn.dataset.jp, btn.dataset.reading, btn);
      }
    });
  });
}

/* ============================================================
   DONE SCREEN
   ============================================================ */
function renderStudyDone(body) {
  const total = _studyVocab.length;
  const known = _studyKnown.size;
  const wrong = _studyWrong.size;
  const pct = total ? Math.round((known / total) * 100) : 0;
  const cls = pct >= 80 ? "result-good" : pct >= 60 ? "result-warn" : "result-bad";

  body.innerHTML = `
    <div class="study-done">
      <div class="study-done-icon">${svgIcon("check", 26)}</div>
      <div class="study-done-title">Hoàn thành!</div>
      <div class="quiz-result ${cls}" style="margin-top:12px;text-align:center">
        <strong>${known}/${total} từ (${pct}%)</strong>
        <div class="result-msg">
          ${pct >= 80 ? "Rất tốt! Tiếp tục duy trì." : pct >= 60 ? "Ổn — ôn thêm các từ chưa nhớ." : "Luyện lại thêm vài lần nữa."}
        </div>
      </div>
      <div class="study-done-stats">
        <div class="done-stat done-known"><span>${known}</span> đã nhớ</div>
        <div class="done-stat done-wrong"><span>${wrong}</span> chưa nhớ</div>
      </div>
      <div class="btn-row" style="justify-content:center;margin-top:16px;gap:10px">
        <button class="btn btn-primary" id="studyAgainBtn">Học lại</button>
        ${wrong > 0 ? `<button class="btn btn-secondary" id="studyWrongBtn">Ôn từ chưa nhớ (${wrong})</button>` : ""}
        <button class="btn btn-secondary" id="closeStudyDoneBtn">Đóng</button>
      </div>
    </div>
  `;

  document.getElementById("studyAgainBtn").onclick = () => {
    _studyIndex = 0;
    _studyFlipped = false;
    _studyReadingRevealed = false;
    _studyKnown = new Set();
    _studyWrong = new Set();
    _studyShuffled = shuffle([..._studyVocab]).map(c => ({ jp: c.jp, reading: c.reading, vi: c.vi }));
    renderStudyBody();
  };

  document.getElementById("closeStudyDoneBtn").onclick = closeStudyModal;

  const wrongBtn = document.getElementById("studyWrongBtn");
  if (wrongBtn) {
    wrongBtn.onclick = () => {
      const wrongVocab = _studyVocab.filter(v => _studyWrong.has(v.jp));
      _studyIndex = 0;
      _studyFlipped = false;
      _studyReadingRevealed = false;
      _studyKnown = new Set();
      _studyWrong = new Set();
      _studyShuffled = shuffle([...wrongVocab]).map(c => ({ jp: c.jp, reading: c.reading, vi: c.vi }));
      _studyVocab = wrongVocab;
      const title = document.querySelector(".study-modal-title");
      if (title) title.textContent = `${_studyModalTitle} — ${wrongVocab.length} từ`;
      renderStudyBody();
    };
  }
}
