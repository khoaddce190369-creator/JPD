/* ============================================================
   kata-kanji.js — Tổng hợp Từ vựng Katakana & Kanji (Bài 1–7)
   - Bảng 1: Toàn bộ từ vựng Katakana (Bài 1–7)
   - Bảng 2: Toàn bộ từ vựng Kanji (Bài 1–7)
   - Tích hợp chọn nhiều dòng, lọc theo bài, tìm kiếm nhanh,
     nghe phát âm và học Flashcard / Trắc nghiệm.
   - Flashcard Kanji: phát âm Hiragana nằm ở mặt đối diện với
     từ Kanji, lật qua là thấy liền (không cần bấm hiện âm).
   ============================================================ */

const _kkState = {
  activeTab: "katakana", // "katakana" | "kanji"
  lessonFilter: "all",   // "all" | "core" | "found" | "1".."7"
  search: "",
  hideKanjiReadingCol: false
};

const _KK_KATA_RE = /[\u30A1-\u30FAー]/;
const _KK_KANJI_RE = /[\u4E00-\u9FAF]/;

function _kkEscHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function _kkStripBrackets(str) {
  return String(str || "")
    .replace(/［[^］]*］/g, "")
    .replace(/\[[^\]]*\]/g, "")
    .trim();
}

function _kkNormKanjiKey(str) {
  return _kkStripBrackets(str)
    .replace(/（([^）]*)）/g, "$1")
    .replace(/\(([^)]*)\)/g, "$1")
    .replace(/・/g, "")
    .replace(/^[〜～]+/, "")
    .replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
    .replace(/1日/g, "一日")
    .replace(/1人で/g, "一人で")
    .trim();
}

function getAllKatakanaVocab() {
  if (typeof LESSONS === "undefined" || !Array.isArray(LESSONS)) return [];
  const sorted = [...LESSONS].sort((a, b) => a.id - b.id);
  const byKey = new Map();

  const upsert = (jp, reading, vi, lessonId) => {
    const cleanJp = _kkStripBrackets(jp);
    if (!cleanJp || !_KK_KATA_RE.test(cleanJp)) return;
    const key = cleanJp;
    const cleanReading = String(reading || cleanJp).trim();
    const cleanVi = String(vi || "").trim();

    if (!byKey.has(key)) {
      byKey.set(key, {
        jp: cleanJp,
        reading: cleanReading,
        vi: cleanVi,
        lessons: [lessonId]
      });
    } else {
      const existing = byKey.get(key);
      if (!existing.lessons.includes(lessonId)) existing.lessons.push(lessonId);
      if (!existing.reading && cleanReading) existing.reading = cleanReading;
      if (!existing.vi && cleanVi) existing.vi = cleanVi;
    }
  };

  sorted.forEach(lesson => {
    (lesson.vocab || []).forEach(v => {
      if (_KK_KATA_RE.test(v.jp || "")) {
        upsert(v.jp, v.reading || v.jp, v.vi, lesson.id);
      }
    });
    // Bổ sung từ Katakana nằm riêng ở mục 3. Katakana của bài (nếu chưa có trong bảng từ vựng)
    (lesson.katakana || []).forEach(k => {
      const w = String(k.word || "").trim();
      if (w && _KK_KATA_RE.test(w) && !byKey.has(w)) {
        const viFallback = w === "インターネット" ? "mạng internet / Internet" : (k.note || w);
        upsert(w, w, viFallback, lesson.id);
      }
    });
  });

  return [...byKey.values()];
}

function getAllKanjiVocab() {
  if (typeof LESSONS === "undefined" || !Array.isArray(LESSONS)) return [];
  const sorted = [...LESSONS].sort((a, b) => a.id - b.id);
  const byKey = new Map();

  const upsert = (jp, reading, vi, lessonId) => {
    let cleanJp = _kkStripBrackets(jp).replace(/・/g, "");
    if (!cleanJp || !_KK_KANJI_RE.test(cleanJp)) return;
    const key = _kkNormKanjiKey(cleanJp);
    if (!key) return;
    const cleanReading = String(reading || "").trim();
    const cleanVi = String(vi || "").trim();

    if (!byKey.has(key)) {
      byKey.set(key, {
        jp: cleanJp,
        reading: cleanReading,
        vi: cleanVi,
        lessons: [lessonId]
      });
    } else {
      const existing = byKey.get(key);
      if (!existing.lessons.includes(lessonId)) existing.lessons.push(lessonId);
      // Ưu tiên dạng Kanji sạch hơn (ví dụ 一日 thay vì １日)
      if (/[０-９]/.test(existing.jp) && !/[０-９]/.test(cleanJp)) {
        existing.jp = cleanJp;
      }
      if (!existing.reading && cleanReading) existing.reading = cleanReading;
      if (!existing.vi && cleanVi) existing.vi = cleanVi;
    }
  };

  sorted.forEach(lesson => {
    (lesson.vocab || []).forEach(v => {
      if (_KK_KANJI_RE.test(v.jp || "")) {
        upsert(v.jp, v.reading, v.vi, lesson.id);
      }
    });
    (lesson.kanji || []).forEach(k => {
      if (Array.isArray(k.compounds) && k.compounds.length) {
        k.compounds.forEach(c => {
          if (_KK_KANJI_RE.test(c.word || "")) {
            upsert(c.word, c.reading, c.meaning, lesson.id);
          }
        });
      } else if (_KK_KANJI_RE.test(k.word || "")) {
        upsert(k.word, k.reading, k.meaning, lesson.id);
      }
    });
  });

  return [...byKey.values()];
}

function _kkMatchesLesson(item, filter) {
  if (filter === "all") return true;
  if (filter === "core") return item.lessons.some(id => id >= 4);
  if (filter === "found") return item.lessons.some(id => id <= 3);
  const num = Number(filter);
  return Number.isFinite(num) ? item.lessons.includes(num) : true;
}

function _kkFilterList(list, lessonFilter, query) {
  const q = String(query || "").trim().toLowerCase();
  return list.filter(item => {
    if (!_kkMatchesLesson(item, lessonFilter)) return false;
    if (!q) return true;
    return (
      String(item.jp || "").toLowerCase().includes(q) ||
      String(item.reading || "").toLowerCase().includes(q) ||
      String(item.vi || "").toLowerCase().includes(q)
    );
  });
}

function _kkLessonBadgesHtml(lessons) {
  return (lessons || []).map(id => {
    const cls = id >= 4 ? "kk-lesson-pill is-core" : "kk-lesson-pill is-found";
    return `<span class="${cls}">B${id}</span>`;
  }).join("");
}

function _kkOpenDeck(list, fullPool, isKanji) {
  if (!list || !list.length) {
    if (typeof showToast === "function") showToast("Không có từ nào để học.", "error");
    return;
  }
  if (typeof openVocabStudy !== "function") return;

  if (isKanji) {
    openVocabStudy(list, {
      hideReading: true,
      revealOnFlip: true,
      cardFormat: "standard",
      title: "Flashcard Kanji (Bài 1–7)",
      fullPool: fullPool || list
    });
  } else {
    openVocabStudy(list, {
      hideReading: false,
      revealOnFlip: false,
      cardFormat: "standard",
      title: "Flashcard Katakana (Bài 1–7)",
      fullPool: fullPool || list
    });
  }
}

function renderKataKanjiHub() {
  window.scrollTo({ top: 0, behavior: "instant" });
  if (typeof setActiveNav === "function") setActiveNav("kata-kanji");
  const main = document.getElementById("main");
  if (!main) return;

  const allKata = getAllKatakanaVocab();
  const allKanji = getAllKanjiVocab();

  const isKanji = _kkState.activeTab === "kanji";
  const activePool = isKanji ? allKanji : allKata;
  const filtered = _kkFilterList(activePool, _kkState.lessonFilter, _kkState.search);

  const countFor = (filter) => activePool.filter(item => _kkMatchesLesson(item, filter)).length;
  const filterDefs = [
    { key: "all", label: "Tất cả" },
    { key: "core", label: "Bài 4–7" },
    { key: "found", label: "Bài 1–3" },
    { key: "1", label: "Bài 1" },
    { key: "2", label: "Bài 2" },
    { key: "3", label: "Bài 3" },
    { key: "4", label: "Bài 4" },
    { key: "5", label: "Bài 5" },
    { key: "6", label: "Bài 6" },
    { key: "7", label: "Bài 7" }
  ];

  const layersIcon = typeof svgIcon === "function" ? svgIcon("layers", 15) : "";
  const searchIcon = typeof svgIcon === "function" ? svgIcon("search", 15) : "";
  const eyeIcon = typeof svgIcon === "function" ? svgIcon(_kkState.hideKanjiReadingCol ? "eye" : "eyeOff", 14) : "";
  const closeIcon = typeof svgIcon === "function" ? svgIcon("close", 13) : "x";
  const unitLabel = isKanji ? "từ Kanji" : "từ Katakana";

  main.innerHTML = `
    <div class="page kk-page">
      <div class="kk-header">
        <div>
          <h2 class="kk-title">Tổng hợp Từ vựng Katakana &amp; Kanji (Bài 1–7)</h2>
          <p class="kk-sub">
            2 bảng từ vựng đầy đủ Bài 1–7 tích hợp Flashcard &amp; Trắc nghiệm.
            Thẻ Kanji đặt Hiragana ở mặt đối diện — lật thẻ là thấy ngay.
          </p>
        </div>
        <div class="kk-kpis">
          <span class="badge">${allKata.length} Katakana</span>
          <span class="badge">${allKanji.length} Kanji</span>
        </div>
      </div>

      <!-- 2-Table Switcher -->
      <div class="kk-tab-bar" role="tablist" aria-label="Chọn bảng từ vựng">
        <button type="button" role="tab" aria-selected="${!isKanji}" class="kk-tab-btn ${!isKanji ? "is-active" : ""}" data-kk-tab="katakana">
          <span>Bảng 1: Từ vựng Katakana</span>
          <span class="kk-tab-count">${allKata.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${isKanji}" class="kk-tab-btn ${isKanji ? "is-active" : ""}" data-kk-tab="kanji">
          <span>Bảng 2: Từ vựng Kanji</span>
          <span class="kk-tab-count">${allKanji.length}</span>
        </button>
      </div>

      <!-- Active Table Card -->
      <section class="card kk-table-card" id="kkTableSection">
        <div class="kk-card-head">
          <div class="kk-card-title-wrap">
            <h3>${isKanji ? "Bảng Từ vựng Kanji (Bài 1–7)" : "Bảng Từ vựng Katakana (Bài 1–7)"}</h3>
            <span class="count-badge" id="kkVisibleCount">${filtered.length} / ${activePool.length}</span>
          </div>
          <div class="kk-card-actions">
            ${isKanji ? `
              <button type="button" class="btn btn-secondary btn-sm" id="kkToggleReadingColBtn" title="Ẩn hoặc hiện cột cách đọc Hiragana trong bảng">
                ${eyeIcon}
                <span>${_kkState.hideKanjiReadingCol ? "Hiện cột đọc" : "Ẩn cột đọc"}</span>
              </button>
            ` : ""}
            <button type="button" class="btn btn-primary btn-sm" id="kkStudyFilteredBtn">
              ${layersIcon}
              <span>Học Flashcard (${filtered.length} từ)</span>
            </button>
          </div>
        </div>

        <!-- Filter Pills + Search -->
        <div class="kk-controls">
          <div class="kk-filter-pills" role="group" aria-label="Lọc theo bài">
            ${filterDefs.map(f => {
              const cnt = countFor(f.key);
              const active = _kkState.lessonFilter === f.key;
              return `<button type="button" class="kk-pill ${active ? "is-active" : ""}" data-kk-filter="${f.key}">${f.label} <span class="kk-pill-num">${cnt}</span></button>`;
            }).join("")}
          </div>

          <div class="kk-search-wrap">
            <span class="kk-search-icon">${searchIcon}</span>
            <input type="text" id="kkSearchInput" class="kk-search-input"
              placeholder="${isKanji ? "Tìm Kanji, Hiragana hoặc nghĩa..." : "Tìm Katakana hoặc nghĩa..."}"
              value="${_kkEscHtml(_kkState.search)}" autocomplete="off" />
            ${_kkState.search ? `<button type="button" class="kk-search-clear" id="kkClearSearchBtn" aria-label="Xóa tìm kiếm">${closeIcon}</button>` : ""}
          </div>
        </div>

        <!-- Selection Action Bar -->
        <div class="vocab-selection-bar" id="kkSelectionBar">
          <span class="sel-count">0 ${unitLabel} đã chọn</span>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="kkStudySelectedBtn">Học từ đã chọn</button>
            <button type="button" class="btn btn-secondary btn-sm" id="kkClearSelectionBtn">Bỏ chọn</button>
          </div>
        </div>

        <!-- Table -->
        ${filtered.length ? `
          <div class="table-responsive">
            <table class="kk-table ${isKanji && _kkState.hideKanjiReadingCol ? "kk-hide-reading" : ""}">
              <thead>
                <tr>
                  <th class="col-check"><input type="checkbox" id="kkSelectAll" title="Chọn tất cả từ đang hiển thị"></th>
                  <th>Từ</th>
                  <th>${isKanji ? "Đọc (Hiragana)" : "Đọc"}</th>
                  <th>Nghĩa</th>
                  <th class="kk-col-lesson">Bài</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(item => `
                  <tr>
                    <td class="col-check">
                      <input type="checkbox" class="kk-row-check"
                        data-jp="${escAttr(item.jp)}"
                        data-reading="${escAttr(item.reading || "")}"
                        data-vi="${escAttr(item.vi || "")}">
                    </td>
                    <td class="jp">
                      <div class="vocab-cell">
                        <strong>${_kkEscHtml(item.jp)}</strong>
                        ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(item.jp, item.reading) : ""}
                      </div>
                    </td>
                    <td class="jp kk-reading-cell">${_kkEscHtml(item.reading || "—")}</td>
                    <td>${_kkEscHtml(item.vi)}</td>
                    <td class="kk-col-lesson">${_kkLessonBadgesHtml(item.lessons)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="kk-empty">
            Không tìm thấy từ phù hợp với bộ lọc hiện tại.
          </div>
        `}
      </section>
    </div>
  `;

  // Bind tab switches
  main.querySelectorAll("[data-kk-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextTab = btn.dataset.kkTab;
      if (nextTab === _kkState.activeTab) return;
      _kkState.activeTab = nextTab;
      _kkState.lessonFilter = "all";
      _kkState.search = "";
      renderKataKanjiHub();
    });
  });

  // Bind lesson filter pills
  main.querySelectorAll("[data-kk-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      _kkState.lessonFilter = btn.dataset.kkFilter;
      renderKataKanjiHub();
    });
  });

  // Bind search input (keep focus & caret cleanly on re-render)
  const searchInput = document.getElementById("kkSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const pos = searchInput.selectionStart || searchInput.value.length;
      _kkState.search = searchInput.value;
      renderKataKanjiHub();
      const nextInput = document.getElementById("kkSearchInput");
      if (nextInput) {
        nextInput.focus();
        try { nextInput.setSelectionRange(pos, pos); } catch (_) {}
      }
    });
  }

  const clearSearchBtn = document.getElementById("kkClearSearchBtn");
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      _kkState.search = "";
      renderKataKanjiHub();
    });
  }

  // Toggle hide reading column on Kanji table
  const toggleColBtn = document.getElementById("kkToggleReadingColBtn");
  if (toggleColBtn) {
    toggleColBtn.addEventListener("click", () => {
      _kkState.hideKanjiReadingCol = !_kkState.hideKanjiReadingCol;
      renderKataKanjiHub();
    });
  }

  // Launch Flashcard for all filtered items
  const studyFilteredBtn = document.getElementById("kkStudyFilteredBtn");
  if (studyFilteredBtn) {
    studyFilteredBtn.addEventListener("click", () => {
      _kkOpenDeck(filtered, activePool, isKanji);
    });
  }

  // Selection logic
  const updateBar = () => {
    if (typeof updateSelectionBarFor === "function") {
      updateSelectionBarFor({ checkClass: "kk-row-check", barId: "kkSelectionBar", unitLabel });
    }
  };

  const selectAll = document.getElementById("kkSelectAll");
  if (selectAll) {
    selectAll.addEventListener("change", () => {
      main.querySelectorAll(".kk-row-check").forEach(cb => {
        cb.checked = selectAll.checked;
      });
      updateBar();
    });
  }

  const tableEl = main.querySelector(".kk-table");
  if (tableEl) {
    tableEl.addEventListener("change", e => {
      if (!e.target.classList.contains("kk-row-check")) return;
      updateBar();
      const allCbs = [...tableEl.querySelectorAll(".kk-row-check")];
      const checkedCount = allCbs.filter(cb => cb.checked).length;
      if (selectAll) {
        selectAll.checked = checkedCount === allCbs.length && allCbs.length > 0;
        selectAll.indeterminate = checkedCount > 0 && checkedCount < allCbs.length;
      }
    });
  }

  const studySelectedBtn = document.getElementById("kkStudySelectedBtn");
  if (studySelectedBtn) {
    studySelectedBtn.addEventListener("click", () => {
      const sel = typeof getSelectedByClass === "function" ? getSelectedByClass("kk-row-check") : [];
      _kkOpenDeck(sel, activePool, isKanji);
    });
  }

  const clearSelBtn = document.getElementById("kkClearSelectionBtn");
  if (clearSelBtn) {
    clearSelBtn.addEventListener("click", () => {
      main.querySelectorAll(".kk-row-check").forEach(cb => { cb.checked = false; });
      if (selectAll) {
        selectAll.checked = false;
        selectAll.indeterminate = false;
      }
      updateBar();
    });
  }

  updateBar();
}
