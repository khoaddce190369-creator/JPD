/* ============================================================
   flashcard.js — Vocab & Kanji Vocab selection + Flashcard/Quiz
   - Hỗ trợ 2 bảng: Từ vựng chuẩn & Từ vựng Kanji (ghép / Kanji+Kana)
   - Chế độ Kanji "Che Hiragana 2 chiều":
     + Nhật -> Việt: giấu phát âm Hiragana ở mặt trước, hiện bên thẻ Việt
     + Việt -> Nhật: che phát âm Hiragana ở mặt sau (phía Nhật) cho tới khi bấm hiện
   ============================================================ */

/* ---- State ---- */
let _studyVocab = [];
let _studyFullPool = [];
let _studyCardFormat = "standard"; // "standard" | "raw_kanji"
let _studyIndex = 0;
let _studyFlipped = false;
let _studyMode = "flashcard-jp"; // "flashcard-jp" | "flashcard-vi" | "quiz"
let _studyHideReading = false;
let _studyRevealOnFlip = false;
let _studyReadingRevealed = false;
let _studyModalTitle = "Học từ vựng";
let _studyKnown = new Set();
let _studyWrong = new Set();
let _studyShuffled = [];
let _rawKanjiMap = new Map();

function cloneStudyCard(c) {
  return { ...c, quizState: null };
}

function rawHvLabel(c) {
  return c.hanviet ? `${c.hanviet} — ${c.vi}` : (c.vi || "");
}

function rawOnKunLabel(c) {
  const parts = [];
  if (c.kun && c.kun !== "—") parts.push(`Kun: ${c.kun}`);
  if (c.on && c.on !== "—") parts.push(`On: ${c.on}`);
  return parts.length ? parts.join(" / ") : (c.reading || "");
}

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

  // Chỉ lấy từ ghép & từ vựng xuất phát trực tiếp từ các chữ Kanji thuộc đúng bài này
  // (không quét lesson.vocab vì chứa nhiều chữ Kanji của bài khác như Bài 5/6/7 hoặc nền tảng)
  (lesson.kanji || []).forEach(k => {
    if (isFound && k.priority !== "green") return;
    if (Array.isArray(k.compounds) && k.compounds.length) {
      k.compounds.forEach(c => upsertItem(c.word, c.reading, c.meaning, k.priority, k.hanviet));
    } else if (/[\u4e00-\u9faf]/.test(k.word || "")) {
      upsertItem(k.word, k.reading, k.meaning, k.priority, k.hanviet);
    }
  });

  return [...byWord.values()];
}

function getRawKanjiList(lesson) {
  if (!lesson) return [];
  const isFound = !!lesson.isFoundation;
  return (lesson.kanji || [])
    .filter(k => !isFound || k.priority === "green")
    .map(k => ({
      jp: String(k.word || "").trim(),
      hanviet: String(k.hanviet || "").trim(),
      kun: String(k.kun || "").trim(),
      on: String(k.on || "").trim(),
      reading: String(k.reading || "").trim(),
      vi: String(k.meaning || "").trim(),
      compounds: Array.isArray(k.compounds) ? k.compounds : [],
      priority: k.priority || "core"
    }))
    .filter(k => k.jp);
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

function updateRawKanjiSelectionBar() {
  updateSelectionBarFor({ checkClass: "raw-kanji-check", barId: "rawKanjiSelectionBar", unitLabel: "chữ Kanji" });
}

function initRawKanjiSelection(lesson, rawRows = null) {
  const list = Array.isArray(rawRows) ? rawRows : getRawKanjiList(lesson);
  _rawKanjiMap = new Map(list.map(k => [k.jp, k]));
  const grid = document.getElementById("rawKanjiGrid");
  if (!grid) return;

  grid.addEventListener("change", e => {
    if (!e.target.classList.contains("raw-kanji-check")) return;
    updateRawKanjiSelectionBar();
  });
  updateRawKanjiSelectionBar();
}

function getSelectedRawKanji(lesson = null) {
  const map = lesson ? new Map(getRawKanjiList(lesson).map(k => [k.jp, k])) : _rawKanjiMap;
  return [...document.querySelectorAll(".raw-kanji-check:checked")]
    .map(cb => map.get(cb.dataset.jp) || { jp: cb.dataset.jp, hanviet: "", kun: "", on: "", reading: "", vi: "", compounds: [] })
    .filter(k => k && k.jp);
}

/* ============================================================
   STUDY MODAL ENTRY POINTS
   ============================================================ */
function openVocabStudy(vocabList, opts = {}) {
  if (!vocabList || !vocabList.length) {
    if (typeof showToast === "function") showToast("Chọn ít nhất 1 từ để học.", "error");
    return;
  }
  _studyVocab = vocabList.map(cloneStudyCard);
  _studyFullPool = Array.isArray(opts.fullPool) && opts.fullPool.length
    ? opts.fullPool.map(cloneStudyCard)
    : _studyVocab;
  _studyCardFormat = opts.cardFormat || "standard";
  _studyMode = "flashcard-jp";
  _studyHideReading = !!opts.hideReading;
  _studyRevealOnFlip = !!opts.revealOnFlip;
  _studyReadingRevealed = false;
  _studyModalTitle = opts.title || (_studyHideReading ? "Flashcard Từ vựng Kanji" : "Học từ vựng");
  _studyIndex = 0;
  _studyFlipped = false;
  _studyKnown = new Set();
  _studyWrong = new Set();
  _studyShuffled = shuffle([..._studyVocab]);

  renderStudyModal();
}

function openKanjiStudy(kanjiList, opts = {}) {
  openVocabStudy(kanjiList, {
    hideReading: true,
    revealOnFlip: opts.revealOnFlip !== undefined ? !!opts.revealOnFlip : true,
    cardFormat: "standard",
    title: opts.title || "Flashcard Từ vựng Kanji",
    fullPool: opts.fullPool || kanjiList
  });
}

function openRawKanjiStudy(rawList, opts = {}) {
  openVocabStudy(rawList, {
    hideReading: true,
    cardFormat: "raw_kanji",
    title: opts.title || "Flashcard Kanji lẻ (Hán Việt & On/Kun)",
    fullPool: opts.fullPool || rawList
  });
}

/* ============================================================
   MODAL SHELL
   ============================================================ */
function studyUnitLabel() {
  return _studyCardFormat === "raw_kanji" ? "chữ Kanji" : "từ";
}

function studyHidePillText() {
  if (_studyCardFormat === "raw_kanji") {
    return _studyHideReading ? "Che On/Kun 2 chiều: BẬT" : "Che On/Kun: TẮT";
  }
  if (_studyRevealOnFlip) {
    return _studyHideReading ? "Hiragana ở mặt sau: BẬT" : "Hiragana ở mặt sau: TẮT";
  }
  return _studyHideReading ? "Che Hiragana 2 chiều: BẬT" : "Che Hiragana: TẮT";
}

function renderStudyModal() {
  let modal = document.getElementById("studyModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "studyModal";
    modal.className = "study-modal-overlay";
    document.body.appendChild(modal);
  }

  const isRaw = _studyCardFormat === "raw_kanji";
  const tabJpLabel = isRaw ? "Thẻ (Kanji → Nghĩa/Âm)" : "Thẻ (Nhật → Việt)";
  const tabViLabel = isRaw ? "Thẻ (Nghĩa → Kanji/Âm)" : "Thẻ (Việt → Nhật)";
  const pillTitle = isRaw
    ? "Bắt buộc đoán âm Hán Việt & phát âm Kun/On ở cả 2 chiều"
    : (_studyRevealOnFlip
      ? "Ẩn Hiragana ở mặt có Kanji — lật thẻ để thấy cách đọc ngay lập tức"
      : "Bắt buộc đoán cách đọc Hiragana ở cả 2 chiều");

  modal.innerHTML = `
    <div class="study-modal">
      <div class="study-modal-header">
        <div class="study-modal-top">
          <span class="study-modal-title">${_studyModalTitle} — ${_studyVocab.length} ${studyUnitLabel()}</span>
          <button class="study-close" id="closeStudyModal" aria-label="Đóng">${typeof svgIcon === "function" ? svgIcon("close", 16) : "X"}</button>
        </div>
        <div class="study-tabs">
          <button class="study-tab ${_studyMode === "flashcard-jp" ? "active" : ""}" data-mode="flashcard-jp">${tabJpLabel}</button>
          <button class="study-tab ${_studyMode === "flashcard-vi" ? "active" : ""}" data-mode="flashcard-vi">${tabViLabel}</button>
          <button class="study-tab ${_studyMode === "quiz" ? "active" : ""}" data-mode="quiz">Trắc nghiệm</button>
          <button type="button" class="fc-hide-pill ${_studyHideReading ? "active" : ""}" id="toggleHideReadingBtn" title="${pillTitle}">
            ${studyHidePillText()}
          </button>
        </div>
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
      _studyShuffled = shuffle([..._studyVocab]).map(cloneStudyCard);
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
      hideBtn.textContent = studyHidePillText();
      if (_studyMode === "quiz") {
        _studyShuffled = shuffle([..._studyVocab]).map(cloneStudyCard);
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
  const isRaw = _studyCardFormat === "raw_kanji";

  let frontHtml = "";
  let backHtml = "";

  if (isRaw) {
    const hvBadgeHtml = card.hanviet ? `<span class="fc-hv-badge">Hán Việt: ${card.hanviet}</span>` : "";
    const onKunChips = [];
    if (card.kun && card.kun !== "—") onKunChips.push(`<span class="fc-onkun-chip"><b>Kun:</b> <span class="jp">${card.kun}</span></span>`);
    if (card.on && card.on !== "—") onKunChips.push(`<span class="fc-onkun-chip"><b>On:</b> <span class="jp">${card.on}</span></span>`);
    if (!onKunChips.length && card.reading) onKunChips.push(`<span class="fc-onkun-chip"><b>Đọc:</b> <span class="jp">${card.reading}</span></span>`);

    const comps = Array.isArray(card.compounds) ? card.compounds.slice(0, 3) : [];
    const compListHtml = comps.length ? `
      <div class="fc-comp-list">
        ${comps.map(c => `<button type="button" class="fc-onkun-chip flashcard-speak" data-jp="${escAttr(c.word)}" data-reading="${escAttr(c.reading)}" title="Nghe từ ghép ${escAttr(c.word)}"><span class="jp">${c.word}</span> (${c.reading}): ${c.meaning}</button>`).join("")}
      </div>
    ` : "";

    if (isViMode) {
      frontHtml = `
        ${hvBadgeHtml}
        <div class="fc-word" style="font-size:24px; font-weight:700; margin-top:6px;">
          <span>${card.vi}</span>
          <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${copyBtnHtml(card.vi)}</span>
        </div>
        <div class="fc-hint">${_studyHideReading ? "Nhớ chữ Kanji &amp; phát âm Kun / On rồi nhấn để lật" : "Nhớ chữ Kanji rồi nhấn để lật"}</div>
      `;
    } else {
      const frontOnKun = (!_studyHideReading && onKunChips.length) ? `<div class="fc-onkun-box">${onKunChips.join("")}</div>` : "";
      frontHtml = `
        <div class="fc-word jp">
          <span>${card.jp}</span>
          <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${_studyHideReading ? "" : speakBtnHtml}${copyBtnHtml(card.jp)}</span>
        </div>
        ${frontOnKun}
        <div class="fc-hint">${_studyHideReading ? "Đoán Âm Hán Việt, Nghĩa Việt &amp; Kun / On rồi nhấn để lật" : "Đoán Âm Hán Việt &amp; Nghĩa rồi nhấn để lật"}</div>
      `;
    }

    const hideBackOnKun = _studyHideReading && isViMode && !_studyReadingRevealed;
    const backSpeakHtml = hideBackOnKun ? "" : speakBtnHtml;
    const backDetailsHtml = hideBackOnKun
      ? `<div class="fc-reading-masked">
           <button type="button" class="fc-reveal-reading-btn" id="fcRevealReadingBtn">Hiện âm Kun / On &amp; từ ghép (Phím H)</button>
         </div>`
      : `${onKunChips.length ? `<div class="fc-onkun-box">${onKunChips.join("")}</div>` : ""}${compListHtml}`;

    backHtml = `
      <div class="fc-word jp">
        <span>${card.jp}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${backSpeakHtml}${copyBtnHtml(card.jp)}</span>
      </div>
      ${hvBadgeHtml}
      <div class="fc-meaning">
        <span>${card.vi}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${copyBtnHtml(card.vi)}</span>
      </div>
      ${backDetailsHtml}
    `;
  } else {
    // Mặt trước & sau cho Từ vựng chuẩn / Từ vựng Katakana / Từ vựng Kanji
    const hasDistinctReading = !!(card.reading && card.reading.trim() && card.reading.trim() !== String(card.jp || "").trim());
    const needsBackRevealBtn = _studyHideReading && !_studyRevealOnFlip && isViMode && !_studyReadingRevealed && hasDistinctReading;

    frontHtml = isViMode ? `
      <div class="fc-word" style="font-size:24px; font-weight:700;">
        <span>${card.vi}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${copyBtnHtml(card.vi)}</span>
      </div>
      <div class="fc-hint">${_studyHideReading ? "Nhớ từ Kanji & cách đọc Hiragana rồi nhấn để lật" : "Nhấn để lật"}</div>
    ` : `
      <div class="fc-word jp">
        <span>${card.jp}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${_studyHideReading ? "" : speakBtnHtml}${copyBtnHtml(card.jp)}</span>
      </div>
      ${!_studyHideReading && hasDistinctReading ? `<div class="fc-reading jp">${card.reading}</div>` : ""}
      <div class="fc-hint">${_studyHideReading ? "Đoán cách đọc Hiragana & nghĩa rồi nhấn để lật" : "Nhấn để lật"}</div>
    `;

    const backReadingHtml = hasDistinctReading ? (
      needsBackRevealBtn
        ? `<div class="fc-reading-masked">
             <button type="button" class="fc-reveal-reading-btn" id="fcRevealReadingBtn">Hiện cách đọc Hiragana (Phím H)</button>
           </div>`
        : `<div class="fc-reading jp${_studyRevealOnFlip && _studyHideReading ? " fc-reading-prominent" : ""}">${card.reading}</div>`
    ) : "";

    const backSpeakHtml = needsBackRevealBtn ? "" : speakBtnHtml;

    backHtml = (_studyRevealOnFlip && _studyHideReading && !isViMode) ? `
      ${backReadingHtml}
      <div class="fc-meaning">
        <span>${card.vi}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${backSpeakHtml}${copyBtnHtml(card.vi)}</span>
      </div>
      <div class="fc-word-ref jp">
        <span>${card.jp}</span>
        ${copyBtnHtml(card.jp)}
      </div>
    ` : `
      <div class="fc-word jp">
        <span>${card.jp}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${backSpeakHtml}${copyBtnHtml(card.jp)}</span>
      </div>
      ${backReadingHtml}
      <div class="fc-meaning">
        <span>${card.vi}</span>
        <span style="display:inline-flex; gap:6px; margin-left:6px; vertical-align:middle;">${copyBtnHtml(card.vi)}</span>
      </div>
    `;
  }

  body.innerHTML = `
    ${progressHtml(done, total)}

    <div class="study-info-row">
      <span class="study-remaining">${remaining} thẻ còn lại</span>
      <span class="study-legend">
        <span class="leg-known">${svgIcon("check", 12)} ${_studyKnown.size} nhớ</span>
        <span class="leg-wrong">${svgIcon("close", 12)} ${_studyWrong.size} chưa nhớ</span>
      </span>
    </div>

    <div class="flashcard ${isRaw ? "fc-rich " : ""}${_studyFlipped ? "flipped" : ""}" id="theFlashcard">
      <div class="fc-front">
        ${frontHtml}
      </div>
      <div class="fc-back">
        ${backHtml}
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
  const isRaw = _studyCardFormat === "raw_kanji";
  const distractorSrc = (_studyFullPool && _studyFullPool.length >= 4) ? _studyFullPool : _studyVocab;

  if (!card.quizState) {
    let qKind, pool, correct;

    if (isRaw) {
      const hasOnKun = !!rawOnKunLabel(card);
      const rawKinds = hasOnKun
        ? ["kanji2hv", "kanji2onkun", "hv2kanji", "reading2kanji"]
        : ["kanji2hv", "hv2kanji"];
      qKind = rawKinds[Math.floor(Math.random() * rawKinds.length)];

      if (qKind === "kanji2hv") {
        correct = rawHvLabel(card);
        pool = distractorSrc.map(rawHvLabel).filter(Boolean);
      } else if (qKind === "kanji2onkun") {
        correct = rawOnKunLabel(card);
        pool = distractorSrc.map(rawOnKunLabel).filter(Boolean);
      } else {
        correct = card.jp;
        pool = distractorSrc.map(v => v.jp).filter(Boolean);
      }
    } else {
      qKind = Math.random() > 0.5 ? "jp2vi" : "vi2jp";
      const hasDistinctReading = !!(card.reading && card.reading.trim() && card.reading.trim() !== String(card.jp || "").trim());
      if (_studyHideReading && hasDistinctReading) {
        const r = Math.random();
        qKind = r < 0.4 ? "jp2reading" : (r < 0.72 ? "jp2vi" : "vi2jp");
      }
      if (qKind === "jp2reading") {
        correct = card.reading;
        pool = distractorSrc.map(v => v.reading).filter(Boolean);
      } else if (qKind === "jp2vi") {
        correct = card.vi;
        pool = distractorSrc.map(v => v.vi).filter(Boolean);
      } else {
        correct = card.jp;
        pool = distractorSrc.map(v => v.jp).filter(Boolean);
      }
    }

    const choices = uniqueChoices(correct, pool, 4);
    card.quizState = { qKind, correct, choices, answered: null };
  }

  const { qKind, correct, choices, answered } = card.quizState;

  const speakSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const speakBtnHtml = `<button type="button" class="speak-btn flashcard-speak" data-jp="${escAttr(card.jp)}" data-reading="${escAttr(card.reading)}" title="Nghe phát âm">${speakSvg}</button>`;

  let promptHtml = "";
  if (qKind === "kanji2hv") {
    promptHtml = `<div class="fc-word jp">${card.jp}</div><div class="fill-label">Âm Hán Việt &amp; nghĩa của chữ Kanji này là gì?</div>`;
  } else if (qKind === "kanji2onkun") {
    promptHtml = `<div class="fc-word jp">${card.jp}</div><div class="fill-label">Phát âm Kun / On của chữ Kanji này là gì?</div>`;
  } else if (qKind === "hv2kanji") {
    promptHtml = `${card.hanviet ? `<div class="fc-hv-badge" style="margin-bottom:8px;">Hán Việt: ${card.hanviet}</div>` : ""}<div class="fc-meaning" style="font-size:24px; font-weight:700;">${card.vi}</div><div class="fill-label">Chữ Kanji nào tương ứng?</div>`;
  } else if (qKind === "reading2kanji") {
    promptHtml = `<div class="fc-word jp" style="font-size:24px;">${rawOnKunLabel(card)}</div><div class="fill-label">Chữ Kanji nào có cách đọc này?</div>`;
  } else if (qKind === "jp2reading") {
    promptHtml = `<div class="fc-word jp">${card.jp}</div><div class="fill-label">Cách đọc Hiragana của từ Kanji này là gì?</div>`;
  } else if (qKind === "jp2vi") {
    const showQuizReading = !_studyHideReading && card.reading && card.reading.trim() !== String(card.jp || "").trim();
    promptHtml = `<div class="fc-word jp">${card.jp} ${_studyHideReading ? "" : speakBtnHtml}</div>${showQuizReading ? `<div class="fc-reading jp">${card.reading}</div>` : ""}<div class="fill-label">Nghĩa tiếng Việt là gì?</div>`;
  } else {
    promptHtml = `<div class="fc-meaning" style="font-size:24px; font-weight:700;">${card.vi}</div><div class="fill-label">Từ tiếng Nhật tương ứng là gì?</div>`;
  }

  const choiceIsJp = qKind !== "jp2vi" && qKind !== "kanji2hv";

  const quizNoteHtml = () => {
    if (isRaw) {
      return ` <span class="text-muted">(${card.jp}: ${rawHvLabel(card)}${rawOnKunLabel(card) ? " — " + rawOnKunLabel(card) : ""})</span>`;
    }
    return _studyHideReading && card.reading ? ` <span class="text-muted">(${card.jp}: ${card.reading} — ${card.vi})</span>` : "";
  };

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
        const extraNote = quizNoteHtml();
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
      const extraNote = quizNoteHtml();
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
    _studyShuffled = shuffle([..._studyVocab]).map(cloneStudyCard);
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
      _studyShuffled = shuffle([...wrongVocab]).map(cloneStudyCard);
      _studyVocab = wrongVocab;
      const title = document.querySelector(".study-modal-title");
      if (title) title.textContent = `${_studyModalTitle} — ${wrongVocab.length} ${studyUnitLabel()}`;
      renderStudyBody();
    };
  }
}
