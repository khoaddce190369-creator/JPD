/* ============================================================
   practice.js — Practice Hub, Small Test 1 (Bài 4–5) & Small Test 2 (Bài 6–7)
   Chuẩn Syllabus FPT JPD123 (ID 14470)
   ============================================================ */

let currentSmallTest = null;
let currentSmallTestType = 1;
let currentSmallTestSetNo = null;
let smallTestTimer = null;
let smallTestTimeLeft = 0;

function renderPracticeCardHtml(l) {
  const isDone = isPracticeLessonDone(l.id);
  return `
    <div class="practice-card ${isDone ? 'practice-done' : ''}">
      <div class="practice-card-head">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="practice-num">Bài ${l.id} ${l.isFoundation ? '<span class="badge-foundation">JPD113</span>' : '<span class="badge-core">JPD123</span>'}</span>
          <button class="status-toggle-btn ${isDone ? 'status-done' : 'status-undone'} toggle-practice-lesson" data-id="${l.id}" title="Bấm để đổi trạng thái">
            ${statusBtnHtml(isDone, "Hoàn thành", "Chưa xong")}
          </button>
        </div>
        <span class="practice-title">${l.title}</span>
      </div>
      <div class="practice-scores">
        <div class="score-row"><span>Từ vựng & Điền câu</span>${scoreLabel(`practice-vocab-${l.id}`)}</div>
        <div class="score-row"><span>Ngữ pháp thực chiến</span>${scoreLabel(`practice-grammar-${l.id}`)}</div>
        <div class="score-row"><span>Hán tự đề thi</span>${scoreLabel(`practice-kanji-${l.id}`)}</div>
        <div class="score-row"><span>Kiểm tra tổng hợp bài</span>${scoreLabel(`practice-core-${l.id}`)}</div>
      </div>
      <button class="btn btn-primary btn-block open-practice-lesson" data-id="${l.id}">Luyện tập</button>
    </div>`;
}

function renderPracticeHub() {
  window.scrollTo({ top: 0, behavior: "instant" });
  setActiveNav("practice");
  const main = document.getElementById("main");
  const coreLessons = LESSONS.filter(l => !l.isFoundation);
  const foundLessons = LESSONS.filter(l => l.isFoundation);

  main.innerHTML = `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>Hub luyện tập JPD123 (FPT University)</h2>
          <span class="text-muted">Small Test 1 (Bài 4–5 • 20%) • Small Test 2 (Bài 6–7 • 20%) • Luyện tập từng bài</span>
        </div>
      </div>

      <!-- Small Test 1 (Bài 4-5) -->
      <section class="card" style="margin-bottom:20px;">
        <div class="section-head" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <h3>Small Test 1 — 10 đề luyện tập (Bài 4 &amp; 5 • 20% điểm)</h3>
            <span class="text-muted">30 câu/đề • 35 phút • 10 Từ vựng + 8 Chữ Hán + 12 Ngữ pháp (Chuẩn Tiết 31 Syllabus 14470)</span>
          </div>
          <button class="btn btn-secondary btn-sm" id="toggleSt1GuideBtn" type="button">
            Cẩm nang Small Test 1 (Bài 4–5)
          </button>
        </div>

        <div id="st1GuideBox" class="guide-box-dark" style="display:none;">
          <div style="font-weight:700; color:#38bdf8; font-size:1.05rem; margin-bottom:8px;">Trọng tâm Small Test 1 (Bài 4 &amp; 5 Dekiru Nihongo)</div>
          <div style="margin-bottom:10px;">
            <strong>1. Từ vựng cốt lõi:</strong> Phương hướng (北, 南, 東, 西, 真ん中, 中心), Phương tiện (車, 新幹線, 電車, 飛行機, 歩いて), Tính từ &amp; thời tiết/món ăn Bài 4; Mốc thời gian &amp; hoạt động cuối tuần Bài 5.
          </div>
          <div style="margin-bottom:10px;">
            <strong>2. 21 chữ Hán tự chính thức (43 Kanji FPT):</strong>
            <ul style="margin:4px 0 0 20px;">
              <li><strong>Bài 4 (9 chữ):</strong> 東 (東京), 京 (東京), 名 (名前・有名), 前 (名前・前日・午前), 国 (外国・国語), 男 (男の人・男女), 女 (女の人・男女), 区 (〜区), 市 (〜市).</li>
              <li><strong>Bài 5 (12 chữ):</strong> 先 (先生・先月・先週・先日), 週 (先週・一週間), 毎 (毎日・毎週・毎月・毎年), 午 (午前・午後), 後 (午後・後ろ・前後), 見 (見ます・見学・見物), 食 (食べます・食事・食べ物), 飲 (飲みます・飲食・飲み物), 買 (買います・買い物), 物 (食べ物・飲み物・買い物・人物), 行 (行きます), 休 (休みます・休日・休みの日).</li>
            </ul>
          </div>
          <div>
            <strong>3. Ngữ pháp trọng điểm:</strong> Chia tính từ い/な (hiện tại &amp; quá khứ), tồn tại あります (に), quá khứ động từ Vました/ませんでした, どこか/何か, どうして～から, 好き/ほしい/Vたい, mục đích di chuyển へ～に行きます.
          </div>
        </div>

        <div class="midterm-grid">
          ${Array.from({ length: 10 }, (_, i) => {
            const setNo = i + 1;
            const key = `st1-${setNo}`;
            const isDone = !!state.practiceDone[key] || isMidtermDone(setNo);
            const lbl = state.scores[key] ? scoreLabel(key) : scoreLabel(`midterm-${setNo}`);
            return `
            <div class="midterm-item ${isDone ? 'midterm-done' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div class="midterm-num">ST1 • Đề ${setNo}</div>
                <button class="status-toggle-btn ${isDone ? 'status-done' : 'status-undone'} toggle-st-done" data-type="1" data-set="${setNo}">
                  ${statusBtnHtml(isDone, "Xong", "Chưa")}
                </button>
              </div>
              <div class="midterm-score">${lbl}</div>
              <button class="btn btn-sm btn-primary open-st-practice" data-type="1" data-set="${setNo}">Làm đề</button>
            </div>`;
          }).join("")}
        </div>
      </section>

      <!-- Small Test 2 (Bài 6-7) -->
      <section class="card" style="margin-bottom:24px;">
        <div class="section-head" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <h3>Small Test 2 — 10 đề luyện tập (Bài 6 &amp; 7 • 20% điểm)</h3>
            <span class="text-muted">30 câu/đề • 35 phút • 10 Từ vựng + 8 Chữ Hán + 12 Ngữ pháp (Chuẩn Tiết 58 Syllabus 14470)</span>
          </div>
          <button class="btn btn-secondary btn-sm" id="toggleSt2GuideBtn" type="button">
            Cẩm nang Small Test 2 (Bài 6–7)
          </button>
        </div>

        <div id="st2GuideBox" class="guide-box-dark" style="display:none;">
          <div style="font-weight:700; color:#38bdf8; font-size:1.05rem; margin-bottom:8px;">Trọng tâm Small Test 2 (Bài 6 &amp; 7 Dekiru Nihongo)</div>
          <div style="margin-bottom:10px;">
            <strong>1. Ngữ pháp Bài 6:</strong> Rủ rê Vませんか / Vましょう / 〜はちょっと…, sự kiện tại [Địa điểm]で, trợ số từ (〜枚/本/冊/つ), so sánh nhất (〜で〜がいちばん), chọn lựa (どちらが / のほうが), so sánh hơn (〜より), もうVましたか / まだです, ね vs よ.
          </div>
          <div style="margin-bottom:10px;">
            <strong>2. Ngữ pháp Bài 7:</strong> Vị trí ～は～にあります/います &amp; ～に～があります/います (上・下・前・後ろ・中・外・隣・横・間・近く), chia thể て 3 nhóm, nhờ vả Vてください, cách làm NのV方, どの vs どれ, Vています, đề nghị Vましょうか, 誰が, まだ/もう.
          </div>
          <div>
            <strong>3. 22 chữ Hán tự chính thức (Bài 6 &amp; 7):</strong>
            <ul style="margin:4px 0 0 20px;">
              <li><strong>Bài 6 (15 chữ):</strong> 今, 来, 帰, 会, 社, 聞, 読, 書, 話 + 6 bộ thủ (寺, 言, 貝, 田, 力, 門).</li>
              <li><strong>Bài 7 (7 chữ):</strong> 肉 (牛肉, 豚肉, 鶏肉), 料 (料金, 料理), 理 (料理), 野 (野菜, 長野), 半 (一時半, 半分, 半年), 大 (大きい, 大学, 大学生, 大人, 大会, 大半), 小 (小さい, 小学校, 小学生, 小人).</li>
            </ul>
          </div>
        </div>

        <div class="midterm-grid">
          ${Array.from({ length: 10 }, (_, i) => {
            const setNo = i + 1;
            const key = `st2-${setNo}`;
            const isDone = !!state.practiceDone[key];
            return `
            <div class="midterm-item ${isDone ? 'midterm-done' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div class="midterm-num">ST2 • Đề ${setNo}</div>
                <button class="status-toggle-btn ${isDone ? 'status-done' : 'status-undone'} toggle-st-done" data-type="2" data-set="${setNo}">
                  ${statusBtnHtml(isDone, "Xong", "Chưa")}
                </button>
              </div>
              <div class="midterm-score">${scoreLabel(key)}</div>
              <button class="btn btn-sm btn-primary open-st-practice" data-type="2" data-set="${setNo}">Làm đề</button>
            </div>`;
          }).join("")}
        </div>
      </section>

      <!-- Lesson practice grid: Core JPD123 -->
      <div class="section-head" style="margin-bottom:12px;">
        <h3>Luyện tập theo từng bài — Chính khóa JPD123 (Bài 4–7)</h3>
        <span class="text-muted">Từ vựng ngữ cảnh • Ngữ pháp thực chiến • Kanji chuẩn FPT</span>
      </div>
      <div class="practice-grid" style="margin-bottom:24px;">
        ${coreLessons.map(renderPracticeCardHtml).join("")}
      </div>

      <!-- Lesson practice grid: Foundation JPD113 -->
      <div class="section-head" style="margin-bottom:12px;">
        <h3>Luyện tập nền tảng JPD113 (Bài 1–3)</h3>
        <span class="text-muted">Ôn lại kiến thức gốc phục vụ JPD123</span>
      </div>
      <div class="practice-grid">
        ${foundLessons.map(renderPracticeCardHtml).join("")}
      </div>
    </div>
  `;

  document.querySelectorAll(".open-practice-lesson").forEach(btn =>
    btn.onclick = () => renderPracticeLesson(Number(btn.dataset.id))
  );

  const setupGuideToggle = (btnId, boxId, closedLabel) => {
    const btn = document.getElementById(btnId);
    const box = document.getElementById(boxId);
    if (btn && box) {
      btn.onclick = () => {
        const isHidden = box.style.display === "none";
        box.style.display = isHidden ? "block" : "none";
        btn.innerHTML = isHidden ? `${svgIcon("close", 13)} Đóng cẩm nang` : closedLabel;
      };
    }
  };
  setupGuideToggle("toggleSt1GuideBtn", "st1GuideBox", "Cẩm nang Small Test 1 (Bài 4–5)");
  setupGuideToggle("toggleSt2GuideBtn", "st2GuideBox", "Cẩm nang Small Test 2 (Bài 6–7)");

  document.querySelectorAll(".open-st-practice").forEach(btn =>
    btn.onclick = () => startPracticeSmallTest(Number(btn.dataset.type), Number(btn.dataset.set))
  );

  document.querySelectorAll(".toggle-practice-lesson").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const id = Number(btn.dataset.id);
      togglePracticeLesson(id);
      const isDone = isPracticeLessonDone(id);
      const card = btn.closest(".practice-card");
      if (card) card.classList.toggle("practice-done", isDone);
      btn.className = `status-toggle-btn ${isDone ? 'status-done' : 'status-undone'} toggle-practice-lesson`;
      btn.innerHTML = statusBtnHtml(isDone, "Hoàn thành", "Chưa xong");
    };
  });

  document.querySelectorAll(".toggle-st-done").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const type = Number(btn.dataset.type);
      const setNo = Number(btn.dataset.set);
      const key = `st${type}-${setNo}`;
      state.practiceDone[key] = !state.practiceDone[key];
      const isDone = !!state.practiceDone[key];
      saveState();
      showToast(isDone ? `Small Test ${type} Đề ${setNo}: Đã hoàn thành!` : `Small Test ${type} Đề ${setNo}: Chưa hoàn thành.`, isDone ? "success" : "info");
      const item = btn.closest(".midterm-item");
      if (item) item.classList.toggle("midterm-done", isDone);
      btn.className = `status-toggle-btn ${isDone ? 'status-done' : 'status-undone'} toggle-st-done`;
      btn.innerHTML = statusBtnHtml(isDone, "Xong", "Chưa");
    };
  });
}

function renderPracticeLesson(id) {
  window.scrollTo({ top: 0, behavior: "instant" });
  const lesson = LESSONS.find(x => x.id === id);
  if (!lesson) return renderPracticeHub();

  setActiveNav("practice");
  const main = document.getElementById("main");

  main.innerHTML = `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>${lesson.title}</h2>
          <span class="text-muted">${lesson.vnTitle}</span>
        </div>
        <div class="btn-row">
          <button class="btn btn-secondary" id="backPracticeHubBtn">← Hub</button>
          <button class="btn btn-secondary" id="openOriginalLessonBtn">Bài học gốc</button>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-head">
            <h3>1. Từ vựng &amp; Ngữ cảnh (20 câu)</h3>
            ${scoreLabel(`practice-vocab-${id}`)}
          </div>
          <div class="quiz-wrap" id="practiceVocabWrap"></div>
        </div>

        <div class="card">
          <div class="section-head">
            <h3>2. Ngữ pháp thực chiến (20 câu)</h3>
            ${scoreLabel(`practice-grammar-${id}`)}
          </div>
          <div class="quiz-wrap" id="practiceGrammarWrap"></div>
        </div>

        <div class="card">
          <div class="section-head" style="flex-wrap:wrap; gap:8px;">
            <h3>3. Hán tự Kanji đề thi FE (On/Kun • Cụm từ • Reading)</h3>
            ${scoreLabel(`practice-kanji-${id}`)}
          </div>
          <div class="btn-row" style="gap:6px; margin-bottom:10px; flex-wrap:wrap;">
            <button class="btn btn-xs btn-primary p-kanji-cat" data-cat="all">Tổng hợp (20 câu)</button>
            <button class="btn btn-xs btn-secondary p-kanji-cat" data-cat="onkun">Âm On / Kun</button>
            <button class="btn btn-xs btn-secondary p-kanji-cat" data-cat="compound">Cụm &amp; Ghép câu</button>
            <button class="btn btn-xs btn-secondary p-kanji-cat" data-cat="reading">Đọc Reading FE</button>
          </div>
          <div class="quiz-wrap" id="practiceKanjiWrap"></div>
        </div>

        <div class="card">
          <div class="section-head">
            <h3>4. Tổng hợp kiến thức bài (15 câu)</h3>
            ${scoreLabel(`practice-core-${id}`)}
          </div>
          <div class="quiz-wrap" id="practiceCoreWrap"></div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("backPracticeHubBtn").onclick = renderPracticeHub;
  document.getElementById("openOriginalLessonBtn").onclick = () => renderLesson(id);

  let currentPKCategory = "all";
  function loadPVocab() { buildMCQ("practiceVocabWrap", makePracticeVocab20(lesson), `practice-vocab-${id}`, loadPVocab); }
  function loadPGrammar() { buildMCQ("practiceGrammarWrap", makePracticeGrammar20(lesson), `practice-grammar-${id}`, loadPGrammar); }
  function loadPKanji() { buildMCQ("practiceKanjiWrap", makeKanjiQuestions(lesson, 20, currentPKCategory), `practice-kanji-${id}`, loadPKanji); }
  function loadPSmallTest() { buildMCQ("practiceCoreWrap", makePracticeCore20(lesson), `practice-core-${id}`, loadPSmallTest); }

  document.querySelectorAll(".p-kanji-cat").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".p-kanji-cat").forEach(b => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-secondary");
      });
      btn.classList.remove("btn-secondary");
      btn.classList.add("btn-primary");
      currentPKCategory = btn.dataset.cat || "all";
      loadPKanji();
    };
  });

  loadPVocab();
  loadPGrammar();
  loadPKanji();
  loadPSmallTest();
}

function startPracticeSmallTest(type, setNo) {
  window.scrollTo({ top: 0, behavior: "instant" });
  currentSmallTestType = type;
  currentSmallTestSetNo = setNo;
  currentSmallTest = type === 1 ? makeSmallTest1Set(setNo) : makeSmallTest2Set(setNo);
  smallTestTimeLeft = 35 * 60;
  clearInterval(smallTestTimer);

  const scopeLabel = type === 1 ? "Bài 4–5" : "Bài 6–7";
  const main = document.getElementById("main");
  main.innerHTML = `
    <div class="page">
      <div class="exam-bar">
        <span class="exam-title">Small Test ${type} — Đề ${setNo} (${scopeLabel}) • 30 câu (10 Vocab · 8 Kanji · 12 Ngữ pháp)</span>
        <div class="timer" id="smallTestTimer">35:00</div>
      </div>

      <section class="card">
        <div id="smallTestWrap">
          ${currentSmallTest.map((q, qi) => `
            <div class="q-block" id="st-qblock-${qi}">
              <div class="q-group-tag">${q.group}</div>
              <div class="q-text"><strong>${qi + 1}.</strong> <span class="jp">${q.q}</span></div>
              ${q.choices.map((choice, ci) => `
                <label class="choice">
                  <input type="radio" name="smalltest-q${qi}" value="${ci}">
                  <span class="jp">${choice}</span>
                </label>
              `).join("")}
            </div>
          `).join("")}
        </div>
        <div class="btn-row" style="margin-top:16px" id="stActionRow">
          <button class="btn btn-primary" id="submitSmallTestBtn">Nộp đề</button>
          <button class="btn btn-secondary" id="cancelSmallTestBtn">Hủy</button>
        </div>
        <div id="smallTestResult"></div>
      </section>
    </div>
  `;

  smallTestTimer = setInterval(() => {
    smallTestTimeLeft--;
    const el = document.getElementById("smallTestTimer");
    if (el) {
      const m = String(Math.floor(smallTestTimeLeft / 60)).padStart(2, "0");
      const s = String(smallTestTimeLeft % 60).padStart(2, "0");
      el.textContent = `${m}:${s}`;
      if (smallTestTimeLeft <= 120) el.classList.add("timer-urgent");
    }
    if (smallTestTimeLeft <= 0) { clearInterval(smallTestTimer); submitPracticeSmallTest(); }
  }, 1000);

  document.getElementById("submitSmallTestBtn").onclick = submitPracticeSmallTest;
  document.getElementById("cancelSmallTestBtn").onclick = () => { clearInterval(smallTestTimer); renderPracticeHub(); };
}

function submitPracticeSmallTest() {
  clearInterval(smallTestTimer);
  if (!currentSmallTest || !currentSmallTest.length) return;

  let score = 0;
  const review = [];

  currentSmallTest.forEach((q, qi) => {
    const chosen = document.querySelector(`input[name="smalltest-q${qi}"]:checked`);
    const val = chosen ? Number(chosen.value) : -1;
    const isCorrect = val === q.answer;
    if (isCorrect) score++;

    const block = document.getElementById(`st-qblock-${qi}`);
    if (block) block.classList.add(isCorrect ? "q-correct" : "q-incorrect");

    review.push(`
      <div class="q-review">
        <span class="q-group-tag">${q.group}</span>
        <span>${qi + 1}.</span>
        ${isCorrect
          ? `<span class="badge badge-done">Đúng</span>`
          : `<span class="badge badge-danger">Sai — <span class="jp">${q.choices[q.answer]}</span></span>`}
        ${q.explain ? `<span class="review-explain">${q.explain}</span>` : ""}
      </div>
    `);
  });

  const key = `st${currentSmallTestType}-${currentSmallTestSetNo}`;
  saveScore(key, score, currentSmallTest.length);
  const pct = Math.round((score / currentSmallTest.length) * 100);
  if (pct >= 60) {
    state.practiceDone[key] = true;
    saveState();
  }
  const cls = pct >= 80 ? "result-good" : pct >= 60 ? "result-warn" : "result-bad";
  const scopeLabel = currentSmallTestType === 1 ? "Bài 4–5" : "Bài 6–7";

  document.getElementById("smallTestResult").innerHTML = `
    <div class="quiz-result ${cls}" style="margin-top:16px">
      <strong>Small Test ${currentSmallTestType} — Đề ${currentSmallTestSetNo}: ${score}/${currentSmallTest.length} (${pct}%)</strong>
      <div class="result-msg">
        ${pct >= 80 ? "Xuất sắc! Bạn đã nắm chắc trọng tâm " + scopeLabel + "." :
          pct >= 60 ? "Đạt yêu cầu cơ bản — đọc kỹ giải thích các câu sai để lên 8+." :
          "Cần ôn lại " + scopeLabel + " rồi làm lại đề này."}
      </div>
    </div>
    <div class="btn-row" style="margin-top:12px">
      <button class="btn btn-primary" id="retryThisStBtn">Làm lại</button>
      <button class="btn btn-secondary" id="backToPracticeHubBtn">Về Hub luyện tập</button>
    </div>
    <div class="review-list" style="margin-top:12px">${review.join("")}</div>
  `;

  const actionRow = document.getElementById("stActionRow");
  if (actionRow) actionRow.style.display = "none";

  document.getElementById("retryThisStBtn").onclick = () => startPracticeSmallTest(currentSmallTestType, currentSmallTestSetNo);
  document.getElementById("backToPracticeHubBtn").onclick = renderPracticeHub;
}
