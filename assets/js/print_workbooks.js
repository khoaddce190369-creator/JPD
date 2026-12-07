/* ============================================================
   print_workbooks.js
   Tab Tài liệu in (Ngữ pháp & Từ vựng Bài 4–7) — Dekiru Nihongo
   ============================================================ */

let pwActiveBook = "grammar"; // "grammar" | "vocab"
let pwActiveLesson = 4;       // 4 | 5 | 6 | 7
let pwSelectedChip = null;    // { secId, chipId } for group_sort click-to-assign

function ensurePwState() {
  if (!state.printWorkbooks || typeof state.printWorkbooks !== "object") {
    state.printWorkbooks = {};
  }
  if (!state.printWorkbooks.answers || typeof state.printWorkbooks.answers !== "object") {
    state.printWorkbooks.answers = {};
  }
  if (!state.printWorkbooks.checked || typeof state.printWorkbooks.checked !== "object") {
    state.printWorkbooks.checked = {};
  }
  if (!state.printWorkbooks.revealed || typeof state.printWorkbooks.revealed !== "object") {
    state.printWorkbooks.revealed = {};
  }
  return state.printWorkbooks;
}

function pwEscapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Convert {漢字|ふりがな} -> <ruby>漢字<rt>ふりがな</rt></ruby>, preserving safe <u>, <s>, and <strong> tags
function pwRenderJp(str) {
  let s = String(str || "");
  // Protect allowed formatting tags
  const placeholders = [];
  s = s.replace(/<\/?(?:u|s|strong)>/g, m => {
    const idx = placeholders.length;
    placeholders.push(m);
    return `@@TAG${idx}@@`;
  });
  s = pwEscapeHtml(s);
  s = s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>");
  s = s.replace(/@@TAG(\d+)@@/g, (_, idx) => placeholders[Number(idx)] || "");
  s = s.replace(/\n/g, "<br>");
  return s;
}

function pwStripRuby(str) {
  return String(str || "").replace(/\{([^|{}]+)\|[^|{}]+\}/g, "$1").replace(/<\/?(?:u|s|strong)>/g, "");
}

function pwNormalize(str) {
  let s = pwStripRuby(str).trim();
  // Full-width digits/letters to half-width
  s = s.replace(/[０-９Ａ-Ｚａ-ｚ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
  // Remove spaces (normal + full-width) and Japanese/ASCII trailing periods or punctuation variations
  s = s.replace(/[\s\u3000、,。．.!！?？「」『』・…]+/g, m => {
    // Keep internal middle dot? Remove punctuation/whitespace for flexible comparison
    return "";
  });
  // Normalize wavy dash and x/×
  s = s.replace(/[～〜~]/g, "～");
  if (/^[xX×]$/.test(s)) return "×";
  return s;
}

function pwIsMatch(userVal, acceptedList) {
  const u = pwNormalize(userVal);
  if (!u) return false;
  const list = Array.isArray(acceptedList) ? acceptedList : [acceptedList];
  return list.some(ans => pwNormalize(ans) === u);
}

function pwGuessWidthPx(acceptedList, isFullLine = false) {
  if (isFullLine) return "100%";
  const list = Array.isArray(acceptedList) ? acceptedList : [acceptedList];
  const first = pwStripRuby(list[0] || "");
  const len = first.length;
  if (len <= 1) return "44px";
  if (len <= 2) return "58px";
  if (len <= 5) return "110px";
  if (len <= 10) return "175px";
  if (len <= 16) return "240px";
  return "300px";
}

function pwGetAnswer(key) {
  const pw = ensurePwState();
  return pw.answers[key] !== undefined ? pw.answers[key] : "";
}

function pwSetAnswer(key, val) {
  const pw = ensurePwState();
  pw.answers[key] = val;
  saveState();
}

function pwGetCurrentBookData() {
  if (pwActiveBook === "vocab") {
    return typeof PRINT_VOCAB_DATA !== "undefined" ? PRINT_VOCAB_DATA : [];
  }
  return typeof PRINT_GRAMMAR_DATA !== "undefined" ? PRINT_GRAMMAR_DATA : [];
}

function pwGetCurrentLessonObj() {
  const list = pwGetCurrentBookData();
  return list.find(l => Number(l.lesson) === Number(pwActiveLesson)) || list[0] || null;
}

/* ---- Count checkable items in a section ---- */
function pwGetSectionKeys(sec) {
  const keys = [];
  const prefix = sec.id;
  if (sec.type === "choice_inline") {
    sec.items.forEach((it, idx) => {
      it.answers.forEach((ans, bIdx) => {
        keys.push({ key: `${prefix}_i${idx}_b${bIdx}`, answers: [ans], openEnded: false });
      });
    });
  } else if (sec.type === "fill_inline") {
    sec.items.forEach((it, idx) => {
      Object.entries(it.blanks || {}).forEach(([bid, ans]) => {
        keys.push({ key: `${prefix}_i${idx}_${bid}`, answers: ans, openEnded: !!it.openEnded });
      });
    });
    if (sec.table) {
      sec.table.rows.forEach(row => {
        row.forEach(cell => {
          if (cell && cell.blankId) {
            keys.push({ key: `${prefix}_${cell.blankId}`, answers: cell.answers, openEnded: false });
          }
        });
      });
    }
  } else if (sec.type === "multi_passage_fill") {
    sec.passages.forEach((p, idx) => {
      Object.entries(p.blanks || {}).forEach(([bid, ans]) => {
        keys.push({ key: `${prefix}_p${idx}_${bid}`, answers: ans, openEnded: false });
      });
    });
  } else if (sec.type === "table_fill") {
    sec.rows.forEach(row => {
      row.forEach(cell => {
        if (cell && cell.blankId) {
          keys.push({ key: `${prefix}_${cell.blankId}`, answers: cell.answers, openEnded: false });
        }
      });
    });
  } else if (sec.type === "lines_fill") {
    sec.items.forEach((it, idx) => {
      keys.push({ key: `${prefix}_l${idx}`, answers: it.answers, openEnded: !!it.openEnded });
    });
  } else if (sec.type === "dialogue_write") {
    sec.items.forEach((it, idx) => {
      keys.push({ key: `${prefix}_d${idx}_a`, answers: it.aAnswers, openEnded: !!it.openEnded });
      keys.push({ key: `${prefix}_d${idx}_b`, answers: it.bAnswers, openEnded: !!it.openEnded });
    });
  } else if (sec.type === "match_pairs") {
    sec.leftItems.forEach(lt => {
      keys.push({ key: `${prefix}_m_${lt.num}`, answers: [sec.answers[lt.num]], openEnded: false });
    });
  } else if (sec.type === "single_choice") {
    keys.push({ key: `${prefix}_sc`, answers: [sec.answer], openEnded: false });
  } else if (sec.type === "pic_cards_fill") {
    sec.cards.forEach((c, idx) => {
      if (!c.fixed) {
        keys.push({ key: `${prefix}_c${idx}`, answers: c.answers, openEnded: false });
      }
    });
  } else if (sec.type === "group_sort") {
    sec.chips.forEach(ch => {
      const validGroups = sec.groups.filter(g => (g.answers || []).includes(ch.id)).map(g => g.id);
      keys.push({ key: `${prefix}_g_${ch.id}`, answers: validGroups, openEnded: false, isGroup: true });
    });
  }
  return keys;
}

function pwCalcLessonStats(lessonObj) {
  if (!lessonObj) return { total: 0, filled: 0, correct: 0 };
  const pw = ensurePwState();
  let total = 0, filled = 0, correct = 0;
  lessonObj.sections.forEach(sec => {
    const entries = pwGetSectionKeys(sec);
    entries.forEach(e => {
      total++;
      const val = pw.answers[e.key];
      if (val !== undefined && String(val).trim() !== "") {
        filled++;
        if (e.isGroup) {
          if (e.answers.includes(val)) correct++;
        } else if (pwIsMatch(val, e.answers)) {
          correct++;
        }
      }
    });
  });
  return { total, filled, correct };
}

/* ---- Render Helpers per Section Type ---- */
function pwRenderWordBankHtml(wordBank) {
  if (!wordBank || !wordBank.length) return "";
  return `<div class="pw-word-bank">${wordBank.map(w => `<span class="pw-word-chip">${pwRenderJp(w)}</span>`).join("")}</div>`;
}

function pwRenderImagesHtml(sec) {
  if (sec.layout === "side-comic") return "";
  const imgs = sec.images || (sec.image ? [sec.image] : []);
  if (!imgs.length) return "";
  return `
    <div class="pw-img-wrap">
      ${imgs.map((src, idx) => {
        const sz = (sec.imgSizes && sec.imgSizes[idx]) || sec.imgSize || "";
        const szCls = sz ? ` pw-img-${sz}` : "";
        const labels = sec.imageLabels && sec.imageLabels[idx];
        return `
          <div class="pw-img-block${szCls}">
            <button type="button" class="pw-img-btn${szCls}" data-zoom-src="${pwEscapeHtml(src)}" title="Bấm để phóng to">
              <img src="${pwEscapeHtml(src)}" alt="Hình minh họa" loading="eager" />
              <span class="pw-img-bar">${svgIcon("zoom", 12)}<span>Phóng to</span></span>
            </button>
            ${labels && labels.length ? `
              <div class="pw-img-labels ${labels.length > 1 ? "is-grid" : ""}" style="${labels.length > 1 ? `grid-template-columns:repeat(${labels.length},1fr)` : ""}">
                ${labels.map(lb => `<span>${pwEscapeHtml(lb)}</span>`).join("")}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function pwRenderChoiceInline(sec, isChecked, isRevealed) {
  return `
    <div class="pw-items-list">
      ${sec.items.map((it, idx) => {
        let bIdx = 0;
        const bracketHtmls = [];
        const raw = String(it.text || "");
        const tokenized = raw.replace(/\[([^\[\]]+)\]/g, (_, inner) => {
          const curIdx = bIdx++;
          const key = `${sec.id}_i${idx}_b${curIdx}`;
          const saved = pwGetAnswer(key);
          const expected = (it.answers && it.answers[curIdx]) || "";
          const opts = inner.split("・").map(o => o.trim());
          const optHtml = opts.map(opt => {
            const plain = pwStripRuby(opt);
            const selected = saved && pwNormalize(saved) === pwNormalize(plain);
            const isAns = pwNormalize(plain) === pwNormalize(expected);
            let cls = "pw-inline-opt";
            if (selected) cls += " is-selected";
            if (isChecked && selected) {
              cls += isAns ? " is-correct" : " is-wrong";
            }
            if (isRevealed && isAns) {
              cls += " is-revealed-ans";
            }
            return `<button type="button" class="${cls}" data-pw-choice="${pwEscapeHtml(key)}" data-pw-val="${pwEscapeHtml(plain)}">${pwRenderJp(opt)}</button>`;
          }).join(`<span class="pw-dot-sep">・</span>`);
          const ph = `@@BRACKET_${bracketHtmls.length}@@`;
          bracketHtmls.push(`<span class="pw-bracket-group">[ ${optHtml} ]</span>`);
          return ph;
        });

        const finalHtml = pwRenderJp(tokenized).replace(/@@BRACKET_(\d+)@@/g, (_, i) => bracketHtmls[Number(i)] || "");

        return `
          <div class="pw-item-row ${it.image ? 'has-side-img' : ''}">
            <div class="pw-item-main">
              ${it.num ? `<span class="pw-num">${pwEscapeHtml(it.num)}</span>` : ""}
              <div class="pw-item-text jp">${finalHtml}</div>
            </div>
            ${it.image ? `
              <button type="button" class="pw-img-btn pw-side-img" data-zoom-src="${pwEscapeHtml(it.image)}" title="Phóng to hình">
                <img src="${pwEscapeHtml(it.image)}" alt="Hình minh họa" loading="eager" />
              </button>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function pwRenderBlankInput(key, answers, isChecked, isRevealed, openEnded = false, isFullLine = false) {
  const val = pwGetAnswer(key);
  const firstAns = Array.isArray(answers) ? pwStripRuby(answers[0] || "") : pwStripRuby(answers || "");
  const matched = val && pwIsMatch(val, answers);
  let cls = "pw-input jp";
  if (isFullLine) cls += " pw-input-line";
  if (isChecked) {
    if (matched) cls += " is-correct";
    else if (String(val).trim() !== "" && !openEnded) cls += " is-wrong";
    else if (String(val).trim() === "" && !openEnded) cls += " is-empty-wrong";
    else if (openEnded && String(val).trim() !== "") cls += " is-open-note";
  }
  const w = pwGuessWidthPx(answers, isFullLine);
  const styleAttr = isFullLine ? "" : `style="width:${w}"`;
  const showAns = isRevealed || (isChecked && !matched);
  const ansHtml = showAns && firstAns
    ? `<span class="pw-ans-tag jp">${openEnded ? "Mẫu: " : ""}${pwEscapeHtml(firstAns)}</span>`
    : "";
  return `<span class="pw-blank-wrap ${isFullLine ? 'is-full' : ''}"><input type="text" class="${cls}" data-pw-input="${pwEscapeHtml(key)}" value="${pwEscapeHtml(val)}" ${styleAttr} autocomplete="off" spellcheck="false" />${ansHtml}</span>`;
}

function pwRenderFillInlineText(text, keyPrefix, blanks, isChecked, isRevealed, openEnded = false) {
  const parts = String(text || "").split(/(\[\[[a-zA-Z0-9_]+\]\])/g);
  return parts.map(part => {
    const m = part.match(/^\[\[([a-zA-Z0-9_]+)\]\]$/);
    if (!m) return pwRenderJp(part);
    const bid = m[1];
    const ans = blanks[bid] || [];
    return pwRenderBlankInput(`${keyPrefix}_${bid}`, ans, isChecked, isRevealed, openEnded, false);
  }).join("");
}

function pwRenderTableHtml(secId, tableObj, isChecked, isRevealed) {
  if (!tableObj) return "";
  return `
    <div class="pw-table-wrap">
      <table class="pw-table jp">
        ${tableObj.headers ? `<thead><tr>${tableObj.headers.map(h => `<th>${pwRenderJp(h)}</th>`).join("")}</tr></thead>` : ""}
        <tbody>
          ${tableObj.rows.map(row => `
            <tr>
              ${row.map(cell => {
                if (cell.blankId) {
                  const lbl = cell.label ? `<span class="pw-cell-num">${pwEscapeHtml(cell.label)}</span> ` : "";
                  return `<td>${lbl}${pwRenderBlankInput(`${secId}_${cell.blankId}`, cell.answers, isChecked, isRevealed, false, false)}</td>`;
                }
                return `<td>${pwRenderJp(cell.text || "")}</td>`;
              }).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function pwRenderFillInline(sec, isChecked, isRevealed) {
  const itemsHtml = (sec.items || []).map((it, idx) => {
    const body = pwRenderFillInlineText(it.text, `${sec.id}_i${idx}`, it.blanks || {}, isChecked, isRevealed, !!it.openEnded)
      .replace(/\[\[IMG:([^\]]+)\]\]/g, (_, src) => `
        <button type="button" class="pw-img-btn pw-inline-compass" data-zoom-src="${pwEscapeHtml(src)}" title="Bấm để phóng to">
          <img src="${pwEscapeHtml(src)}" alt="Hình minh họa" loading="eager" />
        </button>
      `);
    return `
      <div class="pw-item-row ${it.image ? "has-side-img" : ""}">
        <div class="pw-item-main">
          ${it.num ? `<span class="pw-num">${pwEscapeHtml(it.num)}</span>` : ""}
          <div class="pw-item-text jp">${body}</div>
        </div>
        ${it.image ? `
          <button type="button" class="pw-img-btn pw-side-img" data-zoom-src="${pwEscapeHtml(it.image)}" title="Bấm để phóng to">
            <img src="${pwEscapeHtml(it.image)}" alt="Hình minh họa" loading="eager" />
          </button>
        ` : ""}
        ${it.note ? `<div class="pw-item-note jp">${pwRenderJp(it.note)}</div>` : ""}
      </div>
    `;
  }).join("");
  const tblHtml = sec.table ? pwRenderTableHtml(sec.id, sec.table, isChecked, isRevealed) : "";
  return `<div class="pw-items-list">${itemsHtml}${tblHtml}</div>`;
}

function pwRenderMultiPassageFill(sec, isChecked, isRevealed) {
  return `
    <div class="pw-passages-list">
      ${sec.passages.map((p, idx) => `
        <div class="pw-passage-box">
          <div class="pw-passage-head"><span class="pw-num">${pwEscapeHtml(p.num)}</span></div>
          ${pwRenderWordBankHtml(p.wordBank)}
          <div class="pw-item-text jp">${pwRenderFillInlineText(p.text, `${sec.id}_p${idx}`, p.blanks || {}, isChecked, isRevealed, false)}</div>
          ${p.footnote ? `<div class="pw-footnote jp">${pwRenderJp(p.footnote)}</div>` : ""}
        </div>
      `).join("")}
    </div>
  `;
}

function pwRenderLinesFill(sec, isChecked, isRevealed) {
  return `
    <div class="pw-items-list">
      ${sec.items.map((it, idx) => {
        const key = `${sec.id}_l${idx}`;
        const val = pwGetAnswer(key);
        const matched = val && pwIsMatch(val, it.answers);
        let cls = "pw-input pw-input-line jp";
        if (isChecked) {
          if (matched) cls += " is-correct";
          else if (String(val).trim() !== "" && !it.openEnded) cls += " is-wrong";
          else if (String(val).trim() === "" && !it.openEnded) cls += " is-empty-wrong";
          else if (it.openEnded && String(val).trim() !== "") cls += " is-open-note";
        }
        const showAns = isRevealed || (isChecked && !matched);
        const ansText = it.sample || (Array.isArray(it.answers) ? it.answers[0] : "");
        return `
          <div class="pw-line-row">
            ${it.image ? `
              <div class="pw-sub-img-wrap">
                <button type="button" class="pw-img-btn" data-zoom-src="${pwEscapeHtml(it.image)}" title="Phóng to hình">
                  <img src="${pwEscapeHtml(it.image)}" alt="Hình minh họa" loading="eager" />
                </button>
              </div>
            ` : ""}
            <div class="pw-line-content">
              <div class="pw-line-top">
                ${it.num ? `<span class="pw-num">${pwEscapeHtml(it.num)}</span>` : ""}
                ${it.prompt ? `<span class="pw-prompt jp">${pwRenderJp(it.prompt)}</span>` : ""}
              </div>
              <div class="pw-line-input-row jp">
                ${it.prefix ? `<span class="pw-affix">${pwRenderJp(it.prefix)}</span>` : ""}
                <input type="text" class="${cls}" data-pw-input="${pwEscapeHtml(key)}" value="${pwEscapeHtml(val)}" autocomplete="off" spellcheck="false" placeholder="Nhập câu tiếng Nhật..." />
                ${it.suffix ? `<span class="pw-affix">${pwRenderJp(String(it.suffix).split("\n")[0])}</span>` : ""}
              </div>
              ${it.suffix && String(it.suffix).includes("\n") ? `<div class="pw-line-follow jp">${pwRenderJp(String(it.suffix).slice(String(it.suffix).indexOf("\n") + 1))}</div>` : ""}
              ${showAns && ansText ? `<div class="pw-ans-block jp"><span class="pw-ans-lbl">${it.openEnded ? "Đáp án mẫu:" : "Đáp án:"}</span> ${pwEscapeHtml(ansText)}</div>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function pwRenderDialogueWrite(sec, isChecked, isRevealed) {
  return `
    <div class="pw-items-list">
      ${sec.items.map((it, idx) => {
        const keyA = `${sec.id}_d${idx}_a`;
        const keyB = `${sec.id}_d${idx}_b`;
        const valA = pwGetAnswer(keyA);
        const valB = pwGetAnswer(keyB);
        const mA = valA && pwIsMatch(valA, it.aAnswers);
        const mB = valB && pwIsMatch(valB, it.bAnswers);
        const clsA = `pw-input pw-input-line jp ${isChecked ? (mA ? "is-correct" : (it.openEnded && valA.trim() ? "is-open-note" : (!it.openEnded ? "is-wrong" : ""))) : ""}`;
        const clsB = `pw-input pw-input-line jp ${isChecked ? (mB ? "is-correct" : (it.openEnded && valB.trim() ? "is-open-note" : (!it.openEnded ? "is-wrong" : ""))) : ""}`;
        const showA = isRevealed || (isChecked && !mA);
        const showB = isRevealed || (isChecked && !mB);
        return `
          <div class="pw-line-row">
            <div class="pw-line-content">
              <div class="pw-line-top">
                <span class="pw-num">${pwEscapeHtml(it.num)}</span>
                ${it.image ? `
                  <button type="button" class="pw-img-btn pw-inline-thumb" data-zoom-src="${pwEscapeHtml(it.image)}" title="Phóng to hình">
                    <img src="${pwEscapeHtml(it.image)}" alt="Hình minh họa" loading="eager" />
                  </button>
                ` : ""}
              </div>
              <div class="pw-dialogue-pair">
                <div class="pw-line-input-row jp">
                  <span class="pw-speaker">A：</span>
                  <input type="text" class="${clsA}" data-pw-input="${pwEscapeHtml(keyA)}" value="${pwEscapeHtml(valA)}" autocomplete="off" spellcheck="false" />
                  ${it.aSuffix ? `<span class="pw-affix">${pwRenderJp(it.aSuffix)}</span>` : ""}
                </div>
                ${showA ? `<div class="pw-ans-block jp"><span class="pw-ans-lbl">${it.openEnded ? "Mẫu A:" : "Đáp án A:"}</span> ${pwEscapeHtml(it.aAnswers[0])}</div>` : ""}
                <div class="pw-line-input-row jp">
                  <span class="pw-speaker">B：</span>
                  <input type="text" class="${clsB}" data-pw-input="${pwEscapeHtml(keyB)}" value="${pwEscapeHtml(valB)}" autocomplete="off" spellcheck="false" />
                  ${it.bSuffix ? `<span class="pw-affix">${pwRenderJp(it.bSuffix)}</span>` : ""}
                </div>
                ${showB ? `<div class="pw-ans-block jp"><span class="pw-ans-lbl">${it.openEnded ? "Mẫu B:" : "Đáp án B:"}</span> ${pwEscapeHtml(it.bAnswers[0])}</div>` : ""}
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function pwRenderMatchPairs(sec, isChecked, isRevealed) {
  return `
    <div class="pw-match-grid">
      <div class="pw-match-left">
        ${sec.leftItems.map(lt => {
          const key = `${sec.id}_m_${lt.num}`;
          const saved = pwGetAnswer(key);
          const expected = sec.answers[lt.num];
          const isOk = saved === expected;
          let cls = "pw-match-select jp";
          if (isChecked) cls += isOk ? " is-correct" : " is-wrong";
          const rightObj = sec.rightItems.find(r => r.id === expected);
          return `
            <div class="pw-match-row">
              <div class="pw-match-prompt jp"><span class="pw-num">${pwEscapeHtml(lt.num)}</span> ${pwRenderJp(lt.text)}</div>
              <div class="pw-match-ctrl">
                <select class="${cls}" data-pw-select="${pwEscapeHtml(key)}">
                  <option value="">-- Chọn --</option>
                  ${sec.rightItems.map(r => `<option value="${pwEscapeHtml(r.id)}" ${saved === r.id ? "selected" : ""}>${pwEscapeHtml(r.id)}. ${pwEscapeHtml(pwStripRuby(r.text))}</option>`).join("")}
                </select>
                ${(isRevealed || (isChecked && !isOk)) && rightObj ? `<span class="pw-ans-tag jp">${pwEscapeHtml(expected)}. ${pwEscapeHtml(pwStripRuby(rightObj.text))}</span>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <div class="pw-match-right">
        <div class="pw-match-right-title">Vế nối</div>
        ${sec.rightItems.map(r => `
          <div class="pw-match-opt jp"><span class="pw-match-id">${pwEscapeHtml(r.id)}.</span> ${pwRenderJp(r.text)}</div>
        `).join("")}
      </div>
    </div>
  `;
}

function pwRenderGroupSort(sec, isChecked, isRevealed) {
  const assigned = {};
  sec.chips.forEach(ch => {
    const gId = pwGetAnswer(`${sec.id}_g_${ch.id}`);
    if (gId) assigned[ch.id] = gId;
  });
  const unassigned = sec.chips.filter(ch => !assigned[ch.id]);
  const isSelectingThisSec = pwSelectedChip && pwSelectedChip.secId === sec.id;

  return `
    <div class="pw-sort-wrap">
      <div class="pw-sort-pool">
        <div class="pw-sort-hint">Chọn từ rồi bấm vào nhóm bên dưới (bấm lại từ trong nhóm để bỏ chọn):</div>
        <div class="pw-chip-list">
          ${unassigned.length ? unassigned.map(ch => {
            const active = isSelectingThisSec && pwSelectedChip.chipId === ch.id;
            return `<button type="button" class="pw-sort-chip jp ${active ? "is-active" : ""}" data-pw-chip-sec="${pwEscapeHtml(sec.id)}" data-pw-chip-id="${pwEscapeHtml(ch.id)}">${pwRenderJp(ch.label)}</button>`;
          }).join("") : `<span class="text-muted">Đã xếp hết các từ.</span>`}
        </div>
      </div>

      <div class="pw-group-grid">
        ${sec.groups.map(g => {
          const inGroup = sec.chips.filter(ch => assigned[ch.id] === g.id);
          return `
            <div class="pw-group-box ${isSelectingThisSec ? "is-drop-ready" : ""}" data-pw-group-sec="${pwEscapeHtml(sec.id)}" data-pw-group-id="${pwEscapeHtml(g.id)}">
              <div class="pw-group-title jp">${pwRenderJp(g.title)}</div>
              <div class="pw-group-body">
                ${(g.fixedExamples || []).map(ex => `<span class="pw-sort-chip is-fixed jp">${pwRenderJp(ex)}</span>`).join("")}
                ${inGroup.map(ch => {
                  const ok = (g.answers || []).includes(ch.id);
                  let cls = "pw-sort-chip is-placed jp";
                  if (isChecked) cls += ok ? " is-correct" : " is-wrong";
                  return `<button type="button" class="${cls}" data-pw-unplace-sec="${pwEscapeHtml(sec.id)}" data-pw-unplace-id="${pwEscapeHtml(ch.id)}" title="Bấm để đưa về kho">${pwRenderJp(ch.label)}</button>`;
                }).join("")}
              </div>
              ${isRevealed ? `
                <div class="pw-group-ans jp">
                  <span>Đáp án:</span> ${(g.answers || []).length ? g.answers.join("・") : "（例のみ）"}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
      ${sec.note ? `<div class="pw-item-note">${pwEscapeHtml(sec.note)}</div>` : ""}
    </div>
  `;
}

function pwRenderSingleChoice(sec, isChecked, isRevealed) {
  const key = `${sec.id}_sc`;
  const saved = pwGetAnswer(key);
  return `
    <div class="pw-sc-list">
      ${sec.options.map(opt => {
        const selected = saved === opt.id;
        const isAns = opt.id === sec.answer;
        let cls = "pw-sc-btn jp";
        if (selected) cls += " is-selected";
        if (isChecked && selected) cls += isAns ? " is-correct" : " is-wrong";
        if (isRevealed && isAns) cls += " is-revealed-ans";
        return `<button type="button" class="${cls}" data-pw-choice="${pwEscapeHtml(key)}" data-pw-val="${pwEscapeHtml(opt.id)}">${pwRenderJp(opt.text)}</button>`;
      }).join("")}
    </div>
  `;
}

function pwRenderPicCardsFill(sec, isChecked, isRevealed) {
  return `
    <div class="pw-pic-grid">
      ${sec.cards.map((c, idx) => {
        const bMatch = c.text.match(/\[\[([a-zA-Z0-9_]+)\]\]/);
        const renderedText = (!c.fixed && bMatch)
          ? pwRenderJp(c.text.split(bMatch[0])[0]) + pwRenderBlankInput(`${sec.id}_c${idx}`, c.answers, isChecked, isRevealed, false, false) + pwRenderJp(c.text.split(bMatch[0])[1] || "")
          : pwRenderJp(c.text);
        return `
          <div class="pw-pic-card ${c.fixed ? "is-example" : ""}">
            <div class="pw-pic-card-head"><span class="pw-num">${pwRenderJp(c.label)}</span></div>
            <button type="button" class="pw-img-btn pw-pic-card-img" data-zoom-src="${pwEscapeHtml(c.image)}" title="Phóng to hình">
              <img src="${pwEscapeHtml(c.image)}" alt="Minh họa" loading="eager" />
            </button>
            <div class="pw-pic-card-body jp">${renderedText}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function pwRefreshStatsPill(root, lessonObj) {
  const pill = root.querySelector(".pw-stats-pill");
  if (!pill || !lessonObj) return;
  const stats = pwCalcLessonStats(lessonObj);
  pill.innerHTML = `
    <span>Đã điền: <strong>${stats.filled}/${stats.total}</strong></span>
    <span>Đúng: <strong>${stats.correct}/${stats.total}</strong></span>
  `;
}

function pwRenderFreeWrite(sec, isRevealed) {
  return `
    <div class="pw-free-list">
      ${sec.items.map((it, idx) => {
        const key = `${sec.id}_fw${idx}`;
        const val = pwGetAnswer(key);
        return `
          <div class="pw-free-item ${it.image ? "has-free-pic" : ""}">
            ${it.image ? `
              <div class="pw-free-pic">
                <button type="button" class="pw-img-btn pw-img-free" data-zoom-src="${pwEscapeHtml(it.image)}" title="Bấm để phóng to">
                  <img src="${pwEscapeHtml(it.image)}" alt="Hình minh họa" loading="eager" />
                </button>
              </div>
            ` : ""}
            <div class="pw-free-body">
              ${it.num || it.prompt ? `
                <div class="pw-free-prompt jp">
                  ${it.num ? `<span class="pw-num">${pwRenderJp(it.num)}</span>` : ""}
                  ${it.prompt ? `<span>${pwRenderJp(it.prompt)}</span>` : ""}
                </div>
              ` : ""}
              <textarea class="pw-textarea jp" rows="${it.rows || 4}" data-pw-input="${pwEscapeHtml(key)}" placeholder="Viết bài làm tiếng Nhật của bạn tại đây...">${pwEscapeHtml(val)}</textarea>
              ${isRevealed && it.sample ? `
                <div class="pw-ans-block jp"><span class="pw-ans-lbl">Đáp án mẫu:</span><div class="pw-sample-pre">${pwEscapeHtml(it.sample)}</div></div>
              ` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function pwRenderSectionBody(sec, isChecked, isRevealed) {
  if (sec.type === "choice_inline") return pwRenderChoiceInline(sec, isChecked, isRevealed);
  if (sec.type === "fill_inline") return pwRenderFillInline(sec, isChecked, isRevealed);
  if (sec.type === "multi_passage_fill") return pwRenderMultiPassageFill(sec, isChecked, isRevealed);
  if (sec.type === "table_fill") return pwRenderTableHtml(sec.id, sec, isChecked, isRevealed);
  if (sec.type === "lines_fill") return pwRenderLinesFill(sec, isChecked, isRevealed);
  if (sec.type === "dialogue_write") return pwRenderDialogueWrite(sec, isChecked, isRevealed);
  if (sec.type === "match_pairs") return pwRenderMatchPairs(sec, isChecked, isRevealed);
  if (sec.type === "group_sort") return pwRenderGroupSort(sec, isChecked, isRevealed);
  if (sec.type === "single_choice") return pwRenderSingleChoice(sec, isChecked, isRevealed);
  if (sec.type === "pic_cards_fill") return pwRenderPicCardsFill(sec, isChecked, isRevealed);
  if (sec.type === "free_write") return pwRenderFreeWrite(sec, isRevealed);
  return "";
}

function pwOpenZoomModal(src) {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay pw-zoom-overlay";
  overlay.innerHTML = `
    <div class="modal-content pw-zoom-modal">
      <div class="pw-zoom-head">
        <span>Xem ảnh đề bài</span>
        <button type="button" class="btn btn-secondary btn-sm" id="pwZoomClose">${svgIcon("close", 14)} Đóng</button>
      </div>
      <div class="pw-zoom-body">
        <img src="${pwEscapeHtml(src)}" alt="Ảnh phóng to" />
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => overlay.classList.add("modal-visible"));
  const close = () => {
    overlay.classList.remove("modal-visible");
    document.body.classList.remove("modal-open");
    setTimeout(() => overlay.remove(), 220);
  };
  overlay.querySelector("#pwZoomClose").onclick = close;
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
}

/* ---- Main View Renderer ---- */
function renderPrintWorkbooks() {
  setActiveNav("print-docs");
  const main = document.getElementById("main");
  if (!main) return;
  const pw = ensurePwState();
  const lessonObj = pwGetCurrentLessonObj();
  const stats = pwCalcLessonStats(lessonObj);

  const allSections = lessonObj ? lessonObj.sections : [];
  const allRevealed = allSections.length > 0 && allSections.every(s => !!pw.revealed[s.id]);

  main.innerHTML = `
    <div class="page pw-page">
      <section class="pw-toolbar-card">
        <div class="pw-toolbar-top">
          <div class="pw-book-switch" role="tablist">
            <button type="button" class="pw-switch-btn ${pwActiveBook === "grammar" ? "is-active" : ""}" data-pw-book="grammar">
              ${svgIcon("book", 15)}
              <span>Bài tập Ngữ pháp (4–7)</span>
            </button>
            <button type="button" class="pw-switch-btn ${pwActiveBook === "vocab" ? "is-active" : ""}" data-pw-book="vocab">
              ${svgIcon("notebook", 15)}
              <span>Bài tập Từ vựng (4–7)</span>
            </button>
          </div>
          <div class="pw-stats-pill">
            <span>Đã điền: <strong>${stats.filled}/${stats.total}</strong></span>
            <span>Đúng: <strong>${stats.correct}/${stats.total}</strong></span>
          </div>
        </div>

        <div class="pw-toolbar-bottom">
          <div class="pw-lesson-tabs">
            ${[4, 5, 6, 7].map(num => `
              <button type="button" class="pw-lesson-tab ${pwActiveLesson === num ? "is-active" : ""}" data-pw-lesson="${num}">Bài ${num}</button>
            `).join("")}
          </div>
          <div class="pw-global-actions">
            <button type="button" class="btn btn-primary btn-sm" id="pwCheckAllBtn">${svgIcon("check", 14)} Kiểm tra cả bài</button>
            <button type="button" class="btn btn-secondary btn-sm" id="pwRevealAllBtn">${svgIcon(allRevealed ? "eyeOff" : "eye", 14)} ${allRevealed ? "Ẩn đáp án" : "Xem đáp án"}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="pwClearAllBtn">${svgIcon("refresh", 14)} Làm lại</button>
          </div>
        </div>
      </section>

      ${lessonObj ? `
        <div class="pw-lesson-banner">
          <h2 class="jp">${pwEscapeHtml(lessonObj.title)}</h2>
          <span class="text-muted">${pwEscapeHtml(lessonObj.pageRange)}</span>
        </div>

        <div class="pw-sections-stack">
          ${allSections.map(sec => {
            const isChecked = !!pw.checked[sec.id];
            const isRevealed = !!pw.revealed[sec.id];
            const secKeys = pwGetSectionKeys(sec);
            let secOk = 0;
            if (isChecked && secKeys.length) {
              secKeys.forEach(e => {
                const v = pw.answers[e.key];
                if (v !== undefined && String(v).trim() !== "") {
                  if (e.isGroup ? e.answers.includes(v) : pwIsMatch(v, e.answers)) secOk++;
                }
              });
            }
            return `
              <article class="card pw-section-card" id="sec-${pwEscapeHtml(sec.id)}">
                <header class="pw-sec-head">
                  <div class="pw-sec-meta">
                    <span class="pw-page-tag">${pwEscapeHtml(sec.pageLabel)}</span>
                    <span class="pw-badge jp">${pwRenderJp(sec.badge)}</span>
                    ${isChecked && secKeys.length ? `<span class="pw-score-tag ${secOk === secKeys.length ? "is-all-ok" : ""}">${secOk}/${secKeys.length}</span>` : ""}
                  </div>
                  <div class="pw-sec-actions">
                    ${sec.type !== "free_write" ? `
                      <button type="button" class="btn btn-primary btn-xs" data-pw-check-sec="${pwEscapeHtml(sec.id)}">${svgIcon("check", 13)} Kiểm tra</button>
                    ` : ""}
                    <button type="button" class="btn btn-secondary btn-xs" data-pw-reveal-sec="${pwEscapeHtml(sec.id)}">${svgIcon(isRevealed ? "eyeOff" : "eye", 13)} ${isRevealed ? "Ẩn đáp án" : "Đáp án"}</button>
                    <button type="button" class="btn btn-secondary btn-xs" data-pw-clear-sec="${pwEscapeHtml(sec.id)}" title="Xóa bài làm mục này">${svgIcon("refresh", 13)}</button>
                  </div>
                </header>

                <h3 class="pw-sec-title jp">${pwRenderJp(sec.title)}</h3>
                ${sec.subtitle ? `<p class="pw-sec-subtitle jp">${pwRenderJp(sec.subtitle)}</p>` : ""}
                ${sec.example ? `<div class="pw-example-box jp">${pwRenderJp(sec.example)}</div>` : ""}
                ${pwRenderImagesHtml(sec)}
                ${pwRenderWordBankHtml(sec.wordBank)}

                ${sec.layout === "side-comic" && sec.image ? `
                  <div class="pw-side-comic-grid">
                    <div class="pw-side-comic-pic">
                      <button type="button" class="pw-img-btn pw-img-comic" data-zoom-src="${pwEscapeHtml(sec.image)}" title="Bấm để phóng to">
                        <img src="${pwEscapeHtml(sec.image)}" alt="Tranh hội thoại" loading="eager" />
                        <span class="pw-img-bar">${svgIcon("zoom", 12)}<span>Phóng to</span></span>
                      </button>
                    </div>
                    <div class="pw-sec-body">
                      ${pwRenderSectionBody(sec, isChecked, isRevealed)}
                    </div>
                  </div>
                ` : `
                  <div class="pw-sec-body">
                    ${pwRenderSectionBody(sec, isChecked, isRevealed)}
                  </div>
                `}

                ${sec.footnote ? `<div class="pw-footnote jp">${pwRenderJp(sec.footnote)}</div>` : ""}

                ${sec.extraPrompt ? `
                  <div class="pw-extra-prompt">
                    <div class="pw-extra-title jp">${pwRenderJp(sec.extraPrompt.title)}</div>
                    <input type="text" class="pw-input pw-input-line jp" data-pw-input="${pwEscapeHtml(sec.id)}_extra" value="${pwEscapeHtml(pwGetAnswer(`${sec.id}_extra`))}" placeholder="Viết câu trả lời của bạn..." autocomplete="off" />
                    ${isRevealed && sec.extraPrompt.sample ? `<div class="pw-ans-block jp"><span class="pw-ans-lbl">Mẫu:</span> ${pwEscapeHtml(sec.extraPrompt.sample)}</div>` : ""}
                  </div>
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>
      ` : ""}
    </div>
  `;

  pwBindEvents(main, lessonObj);
}

function pwBindEvents(root, lessonObj) {
  // Book switcher
  root.querySelectorAll("[data-pw-book]").forEach(btn => {
    btn.onclick = () => {
      pwActiveBook = btn.dataset.pwBook;
      pwSelectedChip = null;
      renderPrintWorkbooks();
    };
  });

  // Lesson switcher
  root.querySelectorAll("[data-pw-lesson]").forEach(btn => {
    btn.onclick = () => {
      pwActiveLesson = Number(btn.dataset.pwLesson);
      pwSelectedChip = null;
      renderPrintWorkbooks();
    };
  });

  // Text inputs & textareas (save without re-rendering so cursor never jumps)
  root.querySelectorAll("[data-pw-input]").forEach(el => {
    el.addEventListener("input", () => {
      pwSetAnswer(el.dataset.pwInput, el.value);
      el.classList.remove("is-correct", "is-wrong", "is-empty-wrong", "is-open-note");
      pwRefreshStatsPill(root, lessonObj);
    });
  });

  // Select dropdowns (match_pairs)
  root.querySelectorAll("[data-pw-select]").forEach(sel => {
    sel.addEventListener("change", () => {
      pwSetAnswer(sel.dataset.pwSelect, sel.value);
      sel.classList.remove("is-correct", "is-wrong");
      pwRefreshStatsPill(root, lessonObj);
    });
  });

  // Inline / Single choice buttons
  root.querySelectorAll("[data-pw-choice]").forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.pwChoice;
      const val = btn.dataset.pwVal;
      pwSetAnswer(key, val);
      const secEl = btn.closest(".pw-section-card");
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  // Group sort: select chip
  root.querySelectorAll("[data-pw-chip-id]").forEach(btn => {
    btn.onclick = () => {
      const secId = btn.dataset.pwChipSec;
      const chipId = btn.dataset.pwChipId;
      if (pwSelectedChip && pwSelectedChip.secId === secId && pwSelectedChip.chipId === chipId) {
        pwSelectedChip = null;
      } else {
        pwSelectedChip = { secId, chipId };
      }
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  // Group sort: click group box to assign selected chip
  root.querySelectorAll("[data-pw-group-id]").forEach(box => {
    box.onclick = e => {
      if (e.target.closest("[data-pw-unplace-id]")) return;
      if (!pwSelectedChip || pwSelectedChip.secId !== box.dataset.pwGroupSec) return;
      pwSetAnswer(`${pwSelectedChip.secId}_g_${pwSelectedChip.chipId}`, box.dataset.pwGroupId);
      pwSelectedChip = null;
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  // Group sort: unplace chip back to pool
  root.querySelectorAll("[data-pw-unplace-id]").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const secId = btn.dataset.pwUnplaceSec;
      const chipId = btn.dataset.pwUnplaceId;
      pwSetAnswer(`${secId}_g_${chipId}`, "");
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  // Section Check / Reveal / Clear
  root.querySelectorAll("[data-pw-check-sec]").forEach(btn => {
    btn.onclick = () => {
      const pw = ensurePwState();
      pw.checked[btn.dataset.pwCheckSec] = true;
      saveState();
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  root.querySelectorAll("[data-pw-reveal-sec]").forEach(btn => {
    btn.onclick = () => {
      const pw = ensurePwState();
      const sid = btn.dataset.pwRevealSec;
      pw.revealed[sid] = !pw.revealed[sid];
      saveState();
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  root.querySelectorAll("[data-pw-clear-sec]").forEach(btn => {
    btn.onclick = () => {
      if (!lessonObj) return;
      const sid = btn.dataset.pwClearSec;
      const sec = lessonObj.sections.find(s => s.id === sid);
      if (!sec) return;
      const pw = ensurePwState();
      Object.keys(pw.answers).forEach(k => {
        if (k.startsWith(`${sid}_`)) delete pw.answers[k];
      });
      delete pw.checked[sid];
      delete pw.revealed[sid];
      saveState();
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  });

  // Global Check / Reveal / Clear
  const checkAllBtn = root.querySelector("#pwCheckAllBtn");
  if (checkAllBtn && lessonObj) {
    checkAllBtn.onclick = () => {
      const pw = ensurePwState();
      lessonObj.sections.forEach(s => { pw.checked[s.id] = true; });
      saveState();
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }

  const revealAllBtn = root.querySelector("#pwRevealAllBtn");
  if (revealAllBtn && lessonObj) {
    revealAllBtn.onclick = () => {
      const pw = ensurePwState();
      const allRev = lessonObj.sections.every(s => !!pw.revealed[s.id]);
      lessonObj.sections.forEach(s => { pw.revealed[s.id] = !allRev; });
      saveState();
      const scrollY = window.scrollY;
      renderPrintWorkbooks();
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }

  const clearAllBtn = root.querySelector("#pwClearAllBtn");
  if (clearAllBtn && lessonObj) {
    clearAllBtn.onclick = () => {
      const pw = ensurePwState();
      lessonObj.sections.forEach(s => {
        Object.keys(pw.answers).forEach(k => {
          if (k.startsWith(`${s.id}_`)) delete pw.answers[k];
        });
        delete pw.checked[s.id];
        delete pw.revealed[s.id];
      });
      saveState();
      renderPrintWorkbooks();
      showToast("Đã xóa bài làm bài hiện tại", "info");
    };
  }

  // Image zoom
  root.querySelectorAll("[data-zoom-src]").forEach(btn => {
    btn.onclick = () => pwOpenZoomModal(btn.dataset.zoomSrc);
  });
}
