/* ============================================================
   state.js — localStorage, SVG icons, progress, utility helpers
   ============================================================ */

const APP_ICONS = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
  circle: '<circle cx="12" cy="12" r="8"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  bot: '<rect width="18" height="12" x="3" y="8" rx="2"/><path d="M12 8V4H8"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M9 13v2"/><path d="M15 13v2"/>',
  notebook: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
  zoom: '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  starFilled: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
};

function svgIcon(name, size = 14, cls = "") {
  const body = APP_ICONS[name] || "";
  const extraClass = cls ? ` ${cls}` : "";
  return `<svg class="ui-svg${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

function statusBtnHtml(isDone, doneText, undoneText) {
  return `<span class="btn-icon-inline">${svgIcon(isDone ? "check" : "circle", 13)}<span>${isDone ? doneText : undoneText}</span></span>`;
}

function prioSvgDot(color) {
  const map = { green: "#16a34a", yellow: "#eab308", red: "#dc2626" };
  const fill = map[color] || "#94a3b8";
  return `<svg class="ui-svg" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="${fill}"/></svg>`;
}

function loadState() {
  try {
    const raw = localStorage.getItem("jpd123_local_full");
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      doneLessons: Array.isArray(parsed.doneLessons) ? parsed.doneLessons : [],
      scores: (parsed.scores && typeof parsed.scores === "object") ? parsed.scores : {},
      roadmapCheck: (parsed.roadmapCheck && typeof parsed.roadmapCheck === "object") ? parsed.roadmapCheck : {},
      lessonSections: (parsed.lessonSections && typeof parsed.lessonSections === "object") ? parsed.lessonSections : {},
      practiceDone: (parsed.practiceDone && typeof parsed.practiceDone === "object") ? parsed.practiceDone : {},
      customRoadmap: Array.isArray(parsed.customRoadmap) ? parsed.customRoadmap : null,
      speakingNotebook: Array.isArray(parsed.speakingNotebook) ? parsed.speakingNotebook : [],
      speakingMastered: (parsed.speakingMastered && typeof parsed.speakingMastered === "object") ? parsed.speakingMastered : {},
      printWorkbooks: (parsed.printWorkbooks && typeof parsed.printWorkbooks === "object") ? parsed.printWorkbooks : {}
    };
  } catch(e) {
    return {
      doneLessons: [],
      scores: {},
      roadmapCheck: {},
      lessonSections: {},
      practiceDone: {},
      customRoadmap: null,
      speakingNotebook: [],
      speakingMastered: {},
      printWorkbooks: {}
    };
  }
}

const state = loadState();

function saveState() {
  localStorage.setItem("jpd123_local_full", JSON.stringify(state));
  renderProgress();
  if (typeof updateSidebarLessonNav === "function") {
    updateSidebarLessonNav();
  }
}

/* ---- Completion Status Helpers ---- */
function toggleLessonDone(id) {
  const numId = Number(id);
  const idx = state.doneLessons.indexOf(numId);
  const willBeDone = idx === -1;
  if (willBeDone) {
    state.doneLessons.push(numId);
    showToast(`Bài ${numId}: Đã hoàn thành!`, "success");
  } else {
    state.doneLessons.splice(idx, 1);
    showToast(`Bài ${numId}: Đã chuyển sang Chưa hoàn thành`, "info");
  }
  saveState();
  return willBeDone;
}

function isLessonDone(id) {
  return state.doneLessons.includes(Number(id));
}

function toggleSectionDone(key) {
  state.lessonSections[key] = !state.lessonSections[key];
  const isDone = !!state.lessonSections[key];
  saveState();
  showToast(isDone ? "Đã đánh dấu hoàn thành mục này!" : "Đã hủy đánh dấu mục này.", isDone ? "success" : "info");
  return isDone;
}

function isSectionDone(key) {
  return !!state.lessonSections[key];
}

function toggleRoadmapDay(day) {
  const numDay = Number(day);
  state.roadmapCheck[numDay] = !state.roadmapCheck[numDay];
  const isDone = !!state.roadmapCheck[numDay];
  saveState();
  showToast(isDone ? `Ngày ${numDay}: Đã hoàn thành!` : `Ngày ${numDay}: Chưa hoàn thành.`, isDone ? "success" : "info");
  return isDone;
}

function isRoadmapDayDone(day) {
  return !!state.roadmapCheck[Number(day)];
}

function togglePracticeLesson(id) {
  const key = `lesson-${id}`;
  state.practiceDone[key] = !state.practiceDone[key];
  const isDone = !!state.practiceDone[key];
  saveState();
  showToast(isDone ? `Luyện tập Bài ${id}: Đã hoàn thành!` : `Luyện tập Bài ${id}: Chưa hoàn thành.`, isDone ? "success" : "info");
  return isDone;
}

function isPracticeLessonDone(id) {
  return !!state.practiceDone[`lesson-${id}`];
}

function toggleMidtermDone(setNo) {
  const key = `midterm-${setNo}`;
  state.practiceDone[key] = !state.practiceDone[key];
  const isDone = !!state.practiceDone[key];
  saveState();
  showToast(isDone ? `Đề Midterm ${setNo}: Đã hoàn thành!` : `Đề Midterm ${setNo}: Chưa hoàn thành.`, isDone ? "success" : "info");
  return isDone;
}

function isMidtermDone(setNo) {
  return !!state.practiceDone[`midterm-${setNo}`];
}

/* ---- Backup / Restore ---- */
function exportStateBackup() {
  try {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const a = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `JPD123_TienDo_${dateStr}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("Đã tải xuống file sao lưu tiến độ!", "success");
  } catch (e) {
    showToast("Lỗi tải file sao lưu: " + e.message, "error");
  }
}

function importStateBackup(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== "object") throw new Error("Dữ liệu JSON không hợp lệ");
    state.doneLessons = Array.isArray(parsed.doneLessons) ? parsed.doneLessons : [];
    state.scores = (parsed.scores && typeof parsed.scores === "object") ? parsed.scores : {};
    state.roadmapCheck = (parsed.roadmapCheck && typeof parsed.roadmapCheck === "object") ? parsed.roadmapCheck : {};
    state.lessonSections = (parsed.lessonSections && typeof parsed.lessonSections === "object") ? parsed.lessonSections : {};
    state.practiceDone = (parsed.practiceDone && typeof parsed.practiceDone === "object") ? parsed.practiceDone : {};
    state.customRoadmap = Array.isArray(parsed.customRoadmap) ? parsed.customRoadmap : null;
    state.speakingNotebook = Array.isArray(parsed.speakingNotebook) ? parsed.speakingNotebook : [];
    state.speakingMastered = (parsed.speakingMastered && typeof parsed.speakingMastered === "object") ? parsed.speakingMastered : {};
    state.printWorkbooks = (parsed.printWorkbooks && typeof parsed.printWorkbooks === "object") ? parsed.printWorkbooks : {};
    saveState();
    showToast("Khôi phục tiến độ thành công!", "success");
    return true;
  } catch (e) {
    showToast("Lỗi nhập dữ liệu: " + e.message, "error");
    return false;
  }
}

function getLessonProgressPercent(lessonId) {
  const lid = Number(lessonId);
  if (isLessonDone(lid)) return 100;
  const lessonObj = (typeof LESSONS !== "undefined") ? LESSONS.find(x => Number(x.id) === lid) : null;
  const isFound = lessonObj ? !!lessonObj.isFoundation : (lid <= 3);
  const sectionKeys = isFound
    ? ["vocab", "grammar", "kata", "reading", "kanji", "smalltest"]
    : ["vocab", "grammar", "kata", "reading", "kanji", "speaking", "smalltest"];
  let doneCount = 0;
  sectionKeys.forEach(s => {
    if (isSectionDone(`l${lid}-${s}`)) doneCount++;
  });
  return Math.round((doneCount / sectionKeys.length) * 100);
}

function getOverallProgressPercent() {
  const list = (typeof LESSONS !== "undefined" && Array.isArray(LESSONS) && LESSONS.length)
    ? LESSONS
    : [1, 2, 3, 4, 5, 6, 7].map(id => ({ id }));
  let sum = 0;
  list.forEach(l => {
    sum += getLessonProgressPercent(l.id);
  });
  return Math.round(sum / list.length);
}

function addSpeakingNotebookNote(note) {
  const clean = String(note || "").trim().replace(/\s+/g, " ").slice(0, 180);
  if (!clean) return;
  if (!Array.isArray(state.speakingNotebook)) state.speakingNotebook = [];
  const exists = state.speakingNotebook.some(n => n.toLowerCase() === clean.toLowerCase());
  if (exists) return;
  state.speakingNotebook.unshift(clean);
  if (state.speakingNotebook.length > 8) {
    state.speakingNotebook = state.speakingNotebook.slice(0, 8);
  }
  saveState();
}

function removeSpeakingNotebookNote(idx) {
  if (!Array.isArray(state.speakingNotebook)) return;
  state.speakingNotebook.splice(Number(idx), 1);
  saveState();
}

function markSpeakingMastered(lessonId, qKey) {
  const lid = String(lessonId);
  if (!state.speakingMastered || typeof state.speakingMastered !== "object") {
    state.speakingMastered = {};
  }
  if (!Array.isArray(state.speakingMastered[lid])) {
    state.speakingMastered[lid] = [];
  }
  if (!state.speakingMastered[lid].includes(qKey)) {
    state.speakingMastered[lid].push(qKey);
    saveState();
  }
}

function renderProgress() {
  const percent = getOverallProgressPercent();
  const lessonDone = state.doneLessons.length;

  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");
  if (fill) {
    fill.style.width = percent + "%";
    fill.style.background = "#2563eb";
  }
  if (text) {
    text.textContent = `${percent}%`;
  }

  document.querySelectorAll(".lesson-progress-fill[data-lesson]").forEach(el => {
    const pct = getLessonProgressPercent(el.dataset.lesson);
    el.style.width = pct + "%";
    el.style.background = "#2563eb";
  });
  document.querySelectorAll(".lesson-progress-pct[data-lesson]").forEach(el => {
    el.textContent = getLessonProgressPercent(el.dataset.lesson) + "%";
  });

  // Update header stats
  const hLessonDone = document.getElementById("hdr-lesson-done");
  const hPercent = document.getElementById("hdr-percent");
  const totalLessons = typeof LESSONS !== "undefined" ? LESSONS.length : 7;
  if (hLessonDone) hLessonDone.textContent = `${lessonDone}/${totalLessons}`;
  if (hPercent) hPercent.textContent = percent + "%";
}

/* ---- Utility helpers ---- */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample(arr, n) {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

function uniqueChoices(correct, pool, count = 4) {
  const filtered = [...new Set(pool.filter(x => x && x !== correct))];
  return shuffle([correct, ...sample(filtered, count - 1)]);
}

/* ---- Toast notifications ---- */
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-msg">${message}</span>
      <button class="toast-close" aria-label="Đóng" onclick="this.closest('.toast').remove()">${svgIcon("close", 13)}</button>
    </div>
  `;
  container.appendChild(toast);

  // Auto dismiss after 3s
  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
