/* ============================================================
   main.js — App init, navigation, routing
   ============================================================ */

const NAV_GROUPS_STORAGE_KEY = "jpd123_nav_groups_v1";

function loadNavGroupStates() {
  try {
    const raw = localStorage.getItem(NAV_GROUPS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveNavGroupStates() {
  try {
    const states = {};
    document.querySelectorAll(".nav-group[data-group]").forEach(g => {
      states[g.dataset.group] = g.classList.contains("is-open");
    });
    localStorage.setItem(NAV_GROUPS_STORAGE_KEY, JSON.stringify(states));
  } catch (e) {}
}

function setNavGroupOpen(groupEl, open) {
  if (!groupEl) return;
  groupEl.classList.toggle("is-open", !!open);
  const toggle = groupEl.querySelector(".nav-group-toggle");
  if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
}

function setActiveNav(view) {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    const isActive = btn.dataset.view === view;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      const parentGroup = btn.closest(".nav-group");
      if (parentGroup && !parentGroup.classList.contains("is-open")) {
        setNavGroupOpen(parentGroup, true);
      }
    }
  });
}

function renderView(view) {
  window.scrollTo({ top: 0, behavior: "instant" });
  if (view === "home") renderHome();
  else if (view === "counting") renderCounting();
  else if (view === "kata-kanji" && typeof renderKataKanjiHub === "function") renderKataKanjiHub();
  else if (view === "speaking") renderSpeaking();
  else if (view === "drill-agent" && typeof renderDrillAgent === "function") renderDrillAgent();
  else if (view === "curated-drill" && typeof renderCuratedDrill === "function") renderCuratedDrill();
  else if (view === "exam") renderExamHome();
  else if (view === "practice") renderPracticeHub();
  else if (view === "print-docs") renderPrintWorkbooks();
  else if (view.startsWith("lesson-")) renderLesson(Number(view.split("-")[1]));
}

function closeMobileSidebar() {
  const app = document.querySelector(".app");
  if (app && app.classList.contains("sidebar-mobile-open")) {
    app.classList.remove("sidebar-mobile-open");
    document.body.classList.remove("menu-open");
  }
}

function openMobileSidebar() {
  const app = document.querySelector(".app");
  if (app) {
    app.classList.add("sidebar-mobile-open");
    document.body.classList.add("menu-open");
  }
}

function toggleMobileSidebar() {
  const app = document.querySelector(".app");
  if (!app) return;
  if (app.classList.contains("sidebar-mobile-open")) {
    closeMobileSidebar();
  } else {
    openMobileSidebar();
  }
}

function updateSidebarLessonNav() {
  const lessonNav = document.getElementById("lessonNav");
  if (!lessonNav) return;
  lessonNav.querySelectorAll(".nav-btn").forEach(btn => {
    const view = btn.dataset.view;
    if (view && view.startsWith("lesson-")) {
      const id = Number(view.replace("lesson-", ""));
      const isDone = isLessonDone(id);
      btn.classList.toggle("nav-lesson-done", isDone);
      let badge = btn.querySelector(".nav-check-badge");
      if (isDone) {
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "nav-check-badge";
          badge.innerHTML = typeof svgIcon === "function" ? svgIcon("check", 12) : "OK";
          btn.appendChild(badge);
        }
      } else {
        if (badge) badge.remove();
      }
    }
  });
}

function initNav() {
  const lessonNav = document.getElementById("lessonNav");
  const coreLessons = LESSONS.filter(l => !l.isFoundation);
  const foundLessons = LESSONS.filter(l => l.isFoundation);

  const renderBtn = (l) => {
    const isDone = isLessonDone(l.id);
    const checkHtml = typeof svgIcon === "function" ? svgIcon("check", 11) : "OK";
    const bookHtml = typeof svgIcon === "function" ? svgIcon("book", 13) : "";
    return `
      <button class="nav-btn ${isDone ? 'nav-lesson-done' : ''}" data-view="lesson-${l.id}">
        ${bookHtml}
        <span class="nav-btn-text">${l.title}</span>
        ${isDone ? `<span class="nav-check-badge">${checkHtml}</span>` : ''}
      </button>
    `;
  };

  const chevronHtml = typeof svgIcon === "function" ? svgIcon("chevron", 13, "nav-group-chevron") : "";
  const bookIcon = typeof svgIcon === "function" ? svgIcon("book", 14) : "";

  lessonNav.innerHTML = `
    <div class="nav-group is-open" data-group="core">
      <button type="button" class="nav-group-toggle" aria-expanded="true">
        <span class="nav-group-left">
          ${bookIcon}
          <span>Chính khóa (Bài 4–7)</span>
        </span>
        <span class="nav-group-meta">
          <span>${coreLessons.length}</span>
          ${chevronHtml}
        </span>
      </button>
      <div class="nav-group-items">
        ${coreLessons.map(renderBtn).join("")}
      </div>
    </div>
    <div class="nav-group" data-group="foundation">
      <button type="button" class="nav-group-toggle" aria-expanded="false">
        <span class="nav-group-left">
          ${bookIcon}
          <span>Nền tảng (Bài 1–3)</span>
        </span>
        <span class="nav-group-meta">
          <span>${foundLessons.length}</span>
          ${chevronHtml}
        </span>
      </button>
      <div class="nav-group-items">
        ${foundLessons.map(renderBtn).join("")}
      </div>
    </div>
  `;

  // Restore saved accordion open/closed states
  const savedGroups = loadNavGroupStates();
  if (savedGroups && typeof savedGroups === "object") {
    document.querySelectorAll(".nav-group[data-group]").forEach(g => {
      const key = g.dataset.group;
      if (typeof savedGroups[key] === "boolean") {
        setNavGroupOpen(g, savedGroups[key]);
      }
    });
  }

  // Bind accordion toggle handlers
  document.querySelectorAll(".nav-group-toggle").forEach(toggle => {
    toggle.addEventListener("click", () => {
      const group = toggle.closest(".nav-group");
      if (!group) return;
      const nextOpen = !group.classList.contains("is-open");
      setNavGroupOpen(group, nextOpen);
      saveNavGroupStates();
    });
  });

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      renderView(btn.dataset.view);
      if (window.innerWidth <= 1024) {
        closeMobileSidebar();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

/* ---- Reset progress ---- */
document.getElementById("resetProgressBtn").onclick = () => {
  // Use a modal-style confirm instead of native confirm
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-content">
      <h3 class="modal-title">Reset tiến độ?</h3>
      <p class="text-muted">Toàn bộ tiến độ và điểm quiz sẽ bị xóa. Thao tác này không thể hoàn tác.</p>
      <div class="btn-row" style="justify-content:flex-end;margin-top:20px">
        <button class="btn btn-secondary" id="cancelReset">Hủy</button>
        <button class="btn btn-danger" id="confirmReset">Reset</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => overlay.classList.add("modal-visible"));

  const closeResetModal = () => {
    overlay.classList.remove("modal-visible");
    document.body.classList.remove("modal-open");
    setTimeout(() => overlay.remove(), 300);
  };

  overlay.querySelector("#cancelReset").onclick = closeResetModal;
  overlay.querySelector("#confirmReset").onclick = () => {
    document.body.classList.remove("modal-open");
    localStorage.removeItem("jpd123_local_full");
    location.reload();
  };
  overlay.addEventListener("click", e => {
    if (e.target === overlay) {
      closeResetModal();
    }
  });
};

/* ---- Back to Top Floating Button ---- */
function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---- Sidebar toggle ---- */
function initSidebarToggle() {
  const app      = document.querySelector(".app");
  const btnHead  = document.getElementById("sidebarToggle");
  const btnEdge  = document.getElementById("sidebarEdgeToggle");
  const btnClose = document.getElementById("sidebarMobileClose");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (!app) return;

  const isMobile = () => window.innerWidth <= 1024;

  // Restore last state on desktop
  const saved = localStorage.getItem("jpd123_sidebar");
  if (!isMobile() && saved === "collapsed") {
    app.classList.add("sidebar-collapsed");
  }

  function handleToggle() {
    if (isMobile()) {
      toggleMobileSidebar();
    } else {
      app.classList.toggle("sidebar-collapsed");
      localStorage.setItem(
        "jpd123_sidebar",
        app.classList.contains("sidebar-collapsed") ? "collapsed" : "open"
      );
    }
  }

  if (btnHead) btnHead.addEventListener("click", handleToggle);
  if (btnEdge) btnEdge.addEventListener("click", handleToggle);
  if (btnClose) btnClose.addEventListener("click", closeMobileSidebar);
  if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);

  window.addEventListener("resize", () => {
    if (!isMobile()) {
      closeMobileSidebar();
    }
  });
}

/* ---- Backup & Restore (Frontend only) ---- */
function initBackupRestore() {
  const expBtn = document.getElementById("exportProgressBtn");
  const impBtn = document.getElementById("importProgressBtn");
  const fileInput = document.getElementById("importFileInput");

  if (expBtn) {
    expBtn.onclick = () => exportStateBackup();
  }

  if (impBtn && fileInput) {
    impBtn.onclick = () => fileInput.click();
    fileInput.onchange = e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const success = importStateBackup(ev.target.result);
        if (success) {
          setTimeout(() => location.reload(), 600);
        }
      };
      reader.readAsText(file);
      fileInput.value = "";
    };
  }
}

/* ---- Boot ---- */
primeJapaneseVoices();
initNav();
initSidebarToggle();
initBackToTop();
initBackupRestore();
renderProgress();
renderHome();
