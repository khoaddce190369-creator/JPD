/* ============================================================
   speaking-agent.js — AI Speaking Agent 3 Cấp độ x 2 Chế độ
   - Nguồn đề 100% từ kho hiện tại (không tự chế câu hỏi)
   - Grounding cắt lát theo Bài (chống ảo giác, tiết kiệm token)
   - Sổ ghi chú AI (localStorage) nhớ lỗi sai qua các phiên
   - Cấp 1: Hỏi chữ -> Trả lời chữ
   - Cấp 2: Hỏi Voice (TTS / Audio) -> Trả lời chữ
   - Cấp 3: Hỏi Voice -> Ghi âm Voice (Gemini Multimodal Audio)
   ============================================================ */

const GEMINI_KEY_STORAGE = "jpd123_gemini_key";
const GEMINI_MODEL_PREF_STORAGE = "jpd123_gemini_model";
const DEFAULT_GEMINI_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-flash-latest",
  "gemini-flash-lite-latest",
  "gemini-3.8-flash"
];

function saEscapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatSaChatHtml(str) {
  return saEscapeHtml(str)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\r?\n/g, "<br>");
}

function saIcon(name, size = 14) {
  if (typeof svgIcon === "function") return svgIcon(name, size);
  return "";
}

function stripCodecFromMime(mime) {
  const clean = String(mime || "audio/webm").split(";")[0].trim().toLowerCase();
  if (!clean) return "audio/webm";
  if (clean === "audio/x-wav") return "audio/wav";
  return clean;
}

function getGeminiApiKey() {
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) || "").trim();
  } catch (e) {
    return "";
  }
}

function setGeminiApiKey(key) {
  try {
    const clean = String(key || "").trim();
    if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    else localStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch (e) {
    // ignore storage errors
  }
}

function consumeKeyFromUrlHash() {
  try {
    if (typeof window === "undefined" || !window.location || !window.location.hash) return;
    const h = window.location.hash;
    const match = h.match(/^#(?:key|gemini_key)=([^&]+)/i);
    if (match && match[1]) {
      const decoded = decodeURIComponent(match[1]).trim();
      if (decoded.length >= 20) {
        setGeminiApiKey(decoded);
      }
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
  } catch (e) {
    // ignore hash errors
  }
}

consumeKeyFromUrlHash();

function getPreferredGeminiModel() {
  try {
    const saved = (localStorage.getItem(GEMINI_MODEL_PREF_STORAGE) || "").trim();
    return DEFAULT_GEMINI_MODELS.includes(saved) ? saved : DEFAULT_GEMINI_MODELS[0];
  } catch (e) {
    return DEFAULT_GEMINI_MODELS[0];
  }
}

function setPreferredGeminiModel(model) {
  try {
    if (DEFAULT_GEMINI_MODELS.includes(model)) {
      localStorage.setItem(GEMINI_MODEL_PREF_STORAGE, model);
    }
  } catch (e) {
    // ignore storage errors
  }
}

/* ============================================================
   1. QUESTION POOL BUILDER (STRICTLY FROM EXISTING DATA)
   ============================================================ */
function normalizeQuestionText(str) {
  return String(str || "")
    .replace(/[\s　？?。．、,！!「」『』（）()]/g, "")
    .trim();
}

/**
 * Trả về danh sách câu hỏi có sẵn cho Bài (4-7) & chế độ ('reflex' | 'picture').
 */
function getSpeakingPool(lessonId, mode = "reflex") {
  const lid = Number(lessonId);
  const lessonsArr = typeof LESSONS !== "undefined" ? LESSONS : [];
  const lesson = lessonsArr.find(l => Number(l.id) === lid);
  if (!lesson) return [];

  const spk = typeof SPEAKING_DATA !== "undefined" ? SPEAKING_DATA : null;
  const curated = lesson.speakingCurated || {};

  if (mode === "picture") {
    if (!spk || !Array.isArray(spk.talking_with_pictures)) return [];
    const picNos = Array.isArray(curated.pictureNos) ? curated.pictureNos : [];
    const byNo = new Map(spk.talking_with_pictures.map(p => [Number(p.no), p]));
    const results = [];
    picNos.forEach(no => {
      const p = byNo.get(Number(no));
      if (!p) return;
      const imageSrc = p.image && p.image.src ? p.image.src : "";
      const subQs = Array.isArray(p.questions) && p.questions.length
        ? p.questions
        : (p.question ? [{ question: p.question, hint: p.hint, example: p.example, romaji: p.romaji }] : []);
      subQs.forEach((sq, qi) => {
        if (!sq || !sq.question) return;
        const label = subQs.length > 1 ? `Bộ tranh #${p.no} (Q${qi + 1})` : `Bộ tranh #${p.no}`;
        results.push({
          uid: `L${lid}-pic-${p.no}-q${qi + 1}`,
          lessonId: lid,
          mode: "picture",
          sourceLabel: label,
          question: sq.question,
          hint: sq.hint || "",
          sample: sq.example || "",
          romaji: sq.romaji || null,
          imageSrc,
          audio: sq.audio || p.audio || ""
        });
      });
    });
    return results;
  }

  // Mode 'reflex': gộp lesson.speaking + FPT_SPEAKING_GUIDE.referenceQuestions[lid] + speakingCurated.talkingNos
  const items = [];
  const seen = new Set();

  const pushUnique = (entry) => {
    const key = normalizeQuestionText(entry.question);
    if (!key || seen.has(key)) return;
    seen.add(key);
    items.push(entry);
  };

  const fptQs = (typeof FPT_SPEAKING_GUIDE !== "undefined" &&
    FPT_SPEAKING_GUIDE.referenceQuestions &&
    Array.isArray(FPT_SPEAKING_GUIDE.referenceQuestions[lid]))
    ? FPT_SPEAKING_GUIDE.referenceQuestions[lid]
    : [];

  fptQs.forEach((rq, idx) => {
    pushUnique({
      uid: `L${lid}-fpt-${idx + 1}`,
      lessonId: lid,
      mode: "reflex",
      sourceLabel: `HD Thi nói Bài ${lid}.${idx + 1}`,
      question: rq.q,
      hint: "Trả lời trực tiếp, có thể thêm lý do với 〜から",
      sample: rq.sample || "",
      romaji: null,
      imageSrc: "",
      audio: rq.audio || ""
    });
  });

  if (spk && Array.isArray(spk.talking_without_pictures)) {
    const tNos = Array.isArray(curated.talkingNos) ? curated.talkingNos : [];
    const byNo = new Map(spk.talking_without_pictures.map(t => [Number(t.no), t]));
    tNos.forEach(no => {
      const t = byNo.get(Number(no));
      if (!t || !t.question) return;
      pushUnique({
        uid: `L${lid}-talk-${t.no}`,
        lessonId: lid,
        mode: "reflex",
        sourceLabel: `Phản xạ #${t.no}`,
        question: t.question,
        hint: t.hint || "",
        sample: t.example || "",
        romaji: t.romaji || null,
        imageSrc: "",
        audio: t.audio || ""
      });
    });
  }

  if (Array.isArray(lesson.speaking)) {
    lesson.speaking.forEach((s, idx) => {
      pushUnique({
        uid: `L${lid}-drill-${idx + 1}`,
        lessonId: lid,
        mode: "reflex",
        sourceLabel: `Mẫu câu Bài ${lid} (Q${idx + 1})`,
        question: s.q,
        hint: "Mẫu đối thoại giáo trình Dekiru Nihongo",
        sample: s.a || "",
        romaji: null,
        imageSrc: "",
        audio: s.audio || ""
      });
    });
  }

  return items;
}

/* ============================================================
   2. GROUNDING SLICE & NOTEBOOK MEMORY (ANTI-HALLUCINATION)
   ============================================================ */
function buildLessonGroundingSlice(lessonId) {
  const lid = Number(lessonId);
  const lessonsArr = typeof LESSONS !== "undefined" ? LESSONS : [];
  const current = lessonsArr.find(l => Number(l.id) === lid);
  if (!current) {
    return {
      lessonId: lid,
      lessonTitle: `Bài ${lid}`,
      currentGrammar: [],
      currentVocabSample: [],
      foundationSummary: ""
    };
  }

  const currentGrammar = (current.grammar || []).map(g => `${g.pattern}: ${g.use}`);
  const currentVocabSample = (current.vocab || []).map(v =>
    v.reading ? `${v.jp}(${v.reading})=${v.vi}` : `${v.jp}=${v.vi}`
  );

  // Tóm tắt ngắn gọn mẫu câu nền tảng từ các bài trước (1..lid-1)
  const priorLessons = lessonsArr.filter(l => Number(l.id) < lid);
  const priorGrammar = priorLessons.map(pl => {
    const pats = (pl.grammar || [])
      .filter(g => !pl.isFoundation || g.priority === "green")
      .map(g => g.pattern)
      .slice(0, 6);
    return `Bài ${pl.id}: ${pats.join("; ")}`;
  }).filter(Boolean).join("\n");

  return {
    lessonId: lid,
    lessonTitle: current.title,
    currentGrammar,
    currentVocabSample,
    foundationSummary: priorGrammar
  };
}

function getNotebookLinesForPrompt() {
  if (typeof state === "undefined" || !Array.isArray(state.speakingNotebook)) return [];
  return state.speakingNotebook.slice(0, 8);
}

function buildSpeakingSystemInstruction(lessonId, level, mode) {
  const slice = buildLessonGroundingSlice(lessonId);
  const notes = getNotebookLinesForPrompt();

  const levelInstruction = level === 3
    ? [
        "CHẾ ĐỘ CHẤM VOICE (Cấp độ 3):",
        "- Người học gửi FILE ÂM THANH câu trả lời tiếng Nhật.",
        "- BƯỚC 1 BẮT BUỘC (CHỐNG ẢO GIÁC): Nghe kỹ xem file âm thanh có giọng người nói tiếng Nhật thật sự hay không.",
        "  + Nếu file IM LẶNG, chỉ có tiếng ồn/tiếng bíp/tạp âm, hoặc không nghe rõ từ tiếng Nhật nào: TUYỆT ĐỐI KHÔNG ĐƯỢC đoán mò hoặc chép lại 'Đáp án tham khảo hệ thống'! Phải trả về ngay score: 0, passed: false, status: 'off_topic', heardOrRead: '(Không nghe thấy giọng nói tiếng Nhật rõ ràng)', pronunciationNote: 'Không phát hiện giọng nói tiếng Nhật trong bản ghi âm.'",
        "- BƯỚC 2: Nếu nghe được giọng nói thật, ghi lại nguyên văn những gì nghe được vào `heardOrRead` (kể cả khi người học nói sai).",
        "- BƯỚC 3: Đánh giá phát âm thực tế: CHỈ cần rõ ràng, đúng âm vị (trường âm, xúc âm nhỏ っ, biến âm) và đúng từ để người Nhật nghe hiểu — KHÔNG đòi hỏi giọng hay như người bản xứ hay chuyên nghiệp.",
        "- PHẢI trừ điểm rõ nếu: phát âm sai từ làm đổi nghĩa, sai trợ từ (は/が/を/に/で/へ), chia sai động từ/tính từ, hoặc nội dung sai/lạc đề/sai tranh."
      ].join("\n")
    : "CHẾ ĐỘ CHẤM VĂN BẢN (Cấp 1/2): Người học nhập tiếng Nhật dạng chữ.";

  const modeInstruction = mode === "picture"
    ? "CHẾ ĐỘ HỎI THEO ẢNH: Đối chiếu chặt câu trả lời với hình ảnh đính kèm (đồ vật, vị trí, phương tiện, thời gian hoặc hành động trong tranh)."
    : "CHẾ ĐỘ PHẢN XẠ: Đánh giá sự tự nhiên, đúng câu hỏi và khuyến khích nói đủ 2 ý (trả lời + lý do nếu phù hợp).";

  return [
    `Bạn là gia sư AI luyện Speaking tiếng Nhật JPD123 (Đại học FPT), đang luyện Cấp độ ${level}, ${slice.lessonTitle}.`,
    "",
    "RÀNG BUỘC CHỐNG ẢO GIÁC (BẮT BUỘC TUÂN THỦ):",
    `1. Chỉ chấm theo ngữ pháp & từ vựng ĐÃ HỌC từ Bài 1 đến Bài ${slice.lessonId}. TUYỆT ĐỐI KHÔNG sửa bằng ngữ pháp N4/N3 vượt cấp (ví dụ chưa học ở Bài ${slice.lessonId} thì không yêu cầu dùng; với Bài 4 chưa chia động từ たい/て nếu không thuộc bài đó).`,
    "2. Chấp nhận CẢ Hiragana và Kanji trong câu trả lời (không trừ điểm chỉ vì viết Hiragana).",
    "3. Không tự bịa câu hỏi mới thay thế đề bài hiện tại.",
    levelInstruction,
    modeInstruction,
    "",
    `KIẾN THỨC TRỌNG TÂM BÀI ${slice.lessonId}:`,
    `Ngữ pháp: ${slice.currentGrammar.join(" | ")}`,
    `Từ vựng bài này: ${slice.currentVocabSample.slice(0, 65).join(" ; ")}`,
    slice.foundationSummary ? `Nền tảng các bài trước:\n${slice.foundationSummary}` : "",
    notes.length ? `SỔ GHI CHÚ LỖI THƯỜNG GẶP CỦA HỌC VIÊN:\n- ${notes.join("\n- ")}` : "",
    "",
    "Trả về DUY NHẤT JSON hợp lệ với schema:",
    "{",
    '  "score": number (0..10),',
    '  "status": "pass" | "needs_fix" | "off_topic",',
    '  "passed": boolean (true nếu score >= 7),',
    '  "heardOrRead": string (câu tiếng Nhật bạn nghe hoặc đọc được),',
    '  "pronunciationNote": string (nhận xét phát âm Cấp 3 hoặc viết "" nếu Cấp 1/2),',
    '  "grammarCheck": string (nhận xét ngắn gọn ngữ pháp & trợ từ trong phạm vi Bài 1..' + slice.lessonId + '),',
    '  "errors": string[] (tối đa 3 lỗi cụ thể bằng tiếng Việt),',
    '  "suggestedAnswer": string (1 câu trả lời gợi ý tiếng Nhật chuẩn JPD123, đúng tầm Bài ' + slice.lessonId + '),',
    '  "explanationVi": string (nhận xét động viên + hướng cải thiện 1-2 câu ngắn gọn bằng tiếng Việt),',
    '  "notebookNote": string (1 gạch đầu dòng <= 18 từ tóm tắt lỗi cần nhớ cho lần sau, hoặc "" nếu câu trả lời đã chuẩn)',
    "}"
  ].filter(Boolean).join("\n");
}

function buildSpeakingGraderPayload({ lessonId, level, mode, questionObj, userText, audioBase64, audioMime, imageBase64, imageMime }) {
  const systemText = buildSpeakingSystemInstruction(lessonId, level, mode);
  const parts = [];

  const promptLines = [
    `ĐỀ BÀI (${questionObj.sourceLabel || "Speaking"}): ${questionObj.question}`,
    questionObj.hint ? `Gợi ý nghĩa: ${questionObj.hint}` : "",
    questionObj.sample ? `Mẫu tham khảo của đề (chỉ dùng để đối chiếu rubric, KHÔNG phải lời người học): ${questionObj.sample}` : "",
    level === 3
      ? "NHIỆM VỤ: Nghe trực tiếp FILE ÂM THANH đính kèm. Nếu im lặng/tạp âm/không rõ tiếng Nhật phải cho 0 điểm; tuyệt đối không chép mẫu tham khảo vào heardOrRead."
      : `CÂU TRẢ LỜI CỦA HỌC VIÊN: ${userText}`
  ].filter(Boolean).join("\n");

  parts.push({ text: promptLines });

  if (mode === "picture" && imageBase64) {
    parts.push({
      inlineData: {
        mimeType: imageMime || "image/png",
        data: imageBase64
      }
    });
  }

  if (level === 3 && audioBase64) {
    parts.push({
      inlineData: {
        mimeType: stripCodecFromMime(audioMime || "audio/webm"),
        data: audioBase64
      }
    });
  }

  return {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: [{ role: "user", parts }],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json"
    }
  };
}

function buildSpeakingChatPayload({ lessonId, questionObj, lastFeedback, chatHistory, userMessage, imageBase64, imageMime }) {
  const slice = buildLessonGroundingSlice(lessonId);
  const notes = getNotebookLinesForPrompt();
  const sysText = [
    `Bạn là trợ lý Speaking tiếng Nhật JPD123 (Bài ${slice.lessonId}). Trả lời NGẮN GỌN (3-5 câu), tiếng Việt dễ hiểu + ví dụ Hiragana/Kanji.`,
    `Chỉ giải thích bằng ngữ pháp từ Bài 1 đến Bài ${slice.lessonId}: ${slice.currentGrammar.join(" | ")}`,
    notes.length ? `Lỗi học viên hay gặp (Sổ ghi chú): ${notes.join("; ")}` : "",
    `Đang trao đổi về câu: "${questionObj.question}" (Mẫu: "${questionObj.sample || ""}")`,
    lastFeedback && lastFeedback.explanationVi ? `Kết quả chấm vừa rồi: ${lastFeedback.explanationVi}` : ""
  ].filter(Boolean).join("\n");

  const contents = [];
  const recent = Array.isArray(chatHistory) ? chatHistory.slice(-4) : [];
  recent.forEach(turn => {
    contents.push({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }]
    });
  });

  const userParts = [{ text: userMessage }];
  if (imageBase64 && questionObj.mode === "picture") {
    userParts.push({
      inlineData: {
        mimeType: imageMime || "image/png",
        data: imageBase64
      }
    });
  }
  contents.push({ role: "user", parts: userParts });

  return {
    systemInstruction: { parts: [{ text: sysText }] },
    contents,
    generationConfig: {
      temperature: 0.3
    }
  };
}

/* ============================================================
   3. JSON PARSER & OFFLINE HEURISTIC FALLBACK
   ============================================================ */
function parseGeminiJsonSafe(rawText) {
  let s = String(rawText || "").trim();
  if (!s) throw new Error("Empty response from Gemini");
  const fenceMatch = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) s = fenceMatch[1].trim();
  const firstBrace = s.indexOf("{");
  const lastBrace = s.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    s = s.slice(firstBrace, lastBrace + 1);
  }
  const obj = JSON.parse(s);
  const score = Math.max(0, Math.min(10, Number(obj.score || 0)));
  const status = ["pass", "needs_fix", "off_topic"].includes(obj.status)
    ? obj.status
    : (score >= 7 ? "pass" : score >= 4 ? "needs_fix" : "off_topic");
  return {
    score,
    status,
    passed: typeof obj.passed === "boolean" ? obj.passed : score >= 7,
    heardOrRead: String(obj.heardOrRead || ""),
    pronunciationNote: String(obj.pronunciationNote || ""),
    grammarCheck: String(obj.grammarCheck || ""),
    errors: Array.isArray(obj.errors) ? obj.errors.map(String).filter(Boolean).slice(0, 4) : [],
    suggestedAnswer: String(obj.suggestedAnswer || ""),
    explanationVi: String(obj.explanationVi || ""),
    notebookNote: String(obj.notebookNote || "").slice(0, 180)
  };
}

function extractJapaneseTokens(str) {
  return (String(str || "").match(/[\u3040-\u30ff\u4e00-\u9faf]{2,}/g) || []);
}

function evaluateOfflineSpeaking(questionObj, userText, level) {
  const input = String(userText || "").trim();
  if (!input || input.length < 2) {
    return {
      score: 0,
      status: "off_topic",
      passed: false,
      heardOrRead: input,
      pronunciationNote: "",
      grammarCheck: "Chưa nhận được câu trả lời tiếng Nhật.",
      errors: ["Bạn chưa nhập câu trả lời."],
      suggestedAnswer: questionObj.sample || "",
      explanationVi: "Hãy nhập hoặc ghi âm câu trả lời tiếng Nhật để hệ thống kiểm tra.",
      notebookNote: "",
      isOffline: true
    };
  }

  const errors = [];
  let score = 8;

  // Common Bài 4-7 JPD123 traps
  if (/きれくない|ゆうめくない|しずかくない|にぎやかくない|すきくない/.test(input)) {
    errors.push("Tính từ đuôi な (きれい, ゆうめい, しずか, にぎやか, すき) phủ định dùng じゃありません, không bỏ い + くないです.");
    score -= 3;
  }
  if (/いいじゃない|よくじゃない|いいかったです/.test(input)) {
    errors.push("Tính từ đặc biệt いい chia là よくないです / よかったです / よくなかったです.");
    score -= 3;
  }
  if (!/(です|ます|ました|ません|でした|か|ね|よ)[。．.！!？?]?$/.test(input)) {
    errors.push("Nhớ kết thúc câu lịch sự bằng です hoặc ます / ました / ません.");
    score -= 1.5;
  }

  const sampleTokens = extractJapaneseTokens(questionObj.sample || "");
  const normIn = normalizeQuestionText(input);
  let matched = 0;
  sampleTokens.forEach(tok => {
    if (normIn.includes(normalizeQuestionText(tok))) matched++;
  });
  if (sampleTokens.length > 0 && matched === 0 && input.length < 8) {
    errors.push("Câu trả lời còn quá ngắn hoặc chưa khớp từ khóa chính của câu hỏi.");
    score -= 2;
  }

  score = Math.max(2, Math.min(9.5, Math.round(score * 10) / 10));
  const passed = score >= 7 && errors.length === 0;
  return {
    score,
    status: passed ? "pass" : "needs_fix",
    passed,
    heardOrRead: input,
    pronunciationNote: level === 3 ? "Chế độ offline chưa nghe trực tiếp file ghi âm — nhập Gemini Key để AI chấm phát âm." : "",
    grammarCheck: errors.length ? "Có lỗi ngữ pháp cơ bản cần chỉnh." : "Cấu trúc lịch sự đúng dạng (kiểm tra nhanh offline).",
    errors,
    suggestedAnswer: questionObj.sample || "",
    explanationVi: errors.length
      ? "Đã kiểm tra nhanh theo bộ quy tắc Bài 4–7 (chế độ offline). Nhập Gemini Key để AI chấm ngữ nghĩa & phát âm chi tiết."
      : "Câu đúng dạng lịch sự cơ bản. Nhập Gemini API Key để AI chấm sâu ngữ cảnh và phát âm.",
    notebookNote: errors.length ? errors[0].slice(0, 120) : "",
    isOffline: true
  };
}

/* ============================================================
   4. MEDIA HELPERS (IMAGE & AUDIO -> BASE64) & GEMINI FETCH
   ============================================================ */
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = String(reader.result || "");
      const idx = res.indexOf(",");
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function fetchImageAsBase64(imgSrc) {
  if (!imgSrc) return null;
  try {
    const res = await fetch(imgSrc);
    if (!res.ok) return null;
    const blob = await res.blob();
    const base64 = await blobToBase64(blob);
    return {
      data: base64,
      mimeType: blob.type || (imgSrc.endsWith(".jpg") ? "image/jpeg" : "image/png")
    };
  } catch (e) {
    return null;
  }
}

async function callGeminiWithFallback(payload, apiKey) {
  const preferred = getPreferredGeminiModel();
  const order = [preferred, ...DEFAULT_GEMINI_MODELS.filter(m => m !== preferred)];
  let lastError = null;

  for (const model of order) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 30000) : null;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        const text = json.candidates &&
          json.candidates[0] &&
          json.candidates[0].content &&
          Array.isArray(json.candidates[0].content.parts)
          ? json.candidates[0].content.parts.map(p => p.text || "").join("")
          : "";
        if (!text) throw new Error(`Model ${model} không trả về nội dung.`);
        return { model, text };
      }
      const msg = (json.error && json.error.message) || `HTTP ${res.status}`;
      lastError = new Error(`[${model}] ${msg}`);
      // Retry next model on 404 / 429 / 503; stop immediately on invalid API key (400/403 API_KEY_INVALID)
      if (res.status === 400 && /API key|API_KEY_INVALID/i.test(msg)) break;
      if (res.status === 403 && /API key/i.test(msg)) break;
      if (res.status === 503 || res.status === 429) {
        await new Promise(r => setTimeout(r, 350));
      }
    } catch (err) {
      if (timer) clearTimeout(timer);
      lastError = err && err.name === "AbortError"
        ? new Error(`[${model}] Hết thời gian chờ phản hồi (30s).`)
        : err;
    }
  }
  throw lastError || new Error("Không gọi được Gemini API.");
}

/* ============================================================
   5. INTERACTIVE SPEAKING AGENT UI CONTROLLER
   ============================================================ */
const saRuntimeMap = new Map();

function getSaRuntime(containerId, defaultLessonId) {
  if (!saRuntimeMap.has(containerId)) {
    const initialLesson = Number(defaultLessonId) >= 4 && Number(defaultLessonId) <= 7
      ? Number(defaultLessonId)
      : 4;
    saRuntimeMap.set(containerId, {
      fixedLesson: defaultLessonId ? Number(defaultLessonId) : null,
      lessonId: initialLesson,
      level: 1,       // 1 | 2 | 3
      mode: "reflex", // "reflex" | "picture"
      index: 0,
      revealText: false,
      showKeyBox: !getGeminiApiKey(),
      showNotebook: false,
      isGrading: false,
      isChatting: false,
      isRecording: false,
      mediaRecorder: null,
      recChunks: [],
      audioBlob: null,
      audioUrl: "",
      audioMime: "",
      countdownSec: 0,
      countdownTimer: null,
      lastFeedback: null,
      chatHistory: []
    });
  } else if (defaultLessonId && saRuntimeMap.get(containerId).fixedLesson !== Number(defaultLessonId)) {
    const rt = saRuntimeMap.get(containerId);
    rt.fixedLesson = Number(defaultLessonId);
    rt.lessonId = Number(defaultLessonId);
    rt.index = 0;
    rt.lastFeedback = null;
    rt.chatHistory = [];
    rt.revealText = false;
  }
  return saRuntimeMap.get(containerId);
}

function stopSaRecordingStream(rt) {
  if (rt.countdownTimer) {
    clearInterval(rt.countdownTimer);
    rt.countdownTimer = null;
  }
  if (rt.mediaRecorder) {
    try {
      if (rt.mediaRecorder.state !== "inactive") rt.mediaRecorder.stop();
      if (rt.mediaRecorder.stream) {
        rt.mediaRecorder.stream.getTracks().forEach(t => t.stop());
      }
    } catch (e) {
      // ignore
    }
    rt.mediaRecorder = null;
  }
  rt.isRecording = false;
}

function playQuestionAudioForAgent(qObj, rate = 0.92, btn = null) {
  if (!qObj) return;
  if (qObj.audio && typeof Audio !== "undefined") {
    try {
      const a = new Audio(qObj.audio);
      a.playbackRate = rate;
      a.play().catch(() => {
        if (typeof playVocabularyAudio === "function") playVocabularyAudio(qObj.question, null, btn);
      });
      return;
    } catch (e) {
      // fallback to TTS
    }
  }
  if (typeof playVocabularyAudio === "function") {
    playVocabularyAudio(qObj.question, null, btn);
  }
}

function renderSpeakingAgentMount(containerId, defaultLessonId = null) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const rt = getSaRuntime(containerId, defaultLessonId);
  const pool = getSpeakingPool(rt.lessonId, rt.mode);
  if (rt.index >= pool.length) rt.index = 0;
  const qObj = pool[rt.index] || null;
  const apiKey = getGeminiApiKey();
  const notebook = (typeof state !== "undefined" && Array.isArray(state.speakingNotebook))
    ? state.speakingNotebook
    : [];
  const masteredList = (typeof state !== "undefined" && state.speakingMastered && Array.isArray(state.speakingMastered[String(rt.lessonId)]))
    ? state.speakingMastered[String(rt.lessonId)]
    : [];
  const isMastered = qObj ? masteredList.includes(qObj.uid) : false;

  const feedbackClass = rt.lastFeedback
    ? (rt.lastFeedback.status === "pass" ? "sa-pass" : rt.lastFeedback.status === "off_topic" ? "sa-off" : "sa-fix")
    : "";

  el.innerHTML = `
    <div class="sa-shell">
      <div class="sa-topbar">
        <div class="sa-title-row">
          ${saIcon("bot", 18)}
          <span>Speaking AI Agent • Bài ${rt.lessonId}</span>
          <span class="badge badge-info">${apiKey ? "Gemini AI" : "Offline"}</span>
        </div>
        <div class="btn-row" style="gap:6px;">
          <button type="button" class="btn btn-xs btn-secondary sa-toggle-notebook" data-cid="${containerId}">
            ${saIcon("notebook", 13)} Sổ lỗi AI (${notebook.length})
          </button>
          <button type="button" class="btn btn-xs ${apiKey ? "btn-secondary" : "btn-primary"} sa-toggle-key" data-cid="${containerId}">
            ${saIcon("key", 13)} ${apiKey ? "API Key" : "Nhập API Key"}
          </button>
        </div>
      </div>

      ${rt.showKeyBox ? `
        <div class="sa-key-bar">
          <input type="password" class="sa-key-input" id="saKeyInput-${containerId}" value="${saEscapeHtml(apiKey)}" placeholder="Dán Gemini API Key (lưu tại trình duyệt)..." />
          <select class="sa-select" id="saModelSelect-${containerId}">
            ${DEFAULT_GEMINI_MODELS.map(m => `<option value="${m}" ${getPreferredGeminiModel() === m ? "selected" : ""}>${m}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-xs btn-primary sa-save-key" data-cid="${containerId}">Lưu Key</button>
          <button type="button" class="btn btn-xs btn-secondary sa-test-key" data-cid="${containerId}">Kiểm tra</button>
        </div>
      ` : ""}

      <div class="sa-controls">
        ${!rt.fixedLesson ? `
          <select class="sa-select sa-lesson-select" data-cid="${containerId}">
            ${[4, 5, 6, 7].map(lid => `<option value="${lid}" ${rt.lessonId === lid ? "selected" : ""}>Bài ${lid}</option>`).join("")}
          </select>
        ` : ""}

        <div class="sa-seg-group" role="group" aria-label="Cấp độ Speaking">
          <button type="button" class="sa-seg-btn ${rt.level === 1 ? "active" : ""} sa-level-btn" data-cid="${containerId}" data-level="1">
            Cấp 1: Chữ → Chữ
          </button>
          <button type="button" class="sa-seg-btn ${rt.level === 2 ? "active" : ""} sa-level-btn" data-cid="${containerId}" data-level="2">
            Cấp 2: Voice → Chữ
          </button>
          <button type="button" class="sa-seg-btn ${rt.level === 3 ? "active" : ""} sa-level-btn" data-cid="${containerId}" data-level="3">
            Cấp 3: Voice → Voice
          </button>
        </div>

        <div class="sa-seg-group" role="group" aria-label="Chế độ câu hỏi">
          <button type="button" class="sa-seg-btn ${rt.mode === "reflex" ? "active" : ""} sa-mode-btn" data-cid="${containerId}" data-mode="reflex">
            Phản xạ
          </button>
          <button type="button" class="sa-seg-btn ${rt.mode === "picture" ? "active" : ""} sa-mode-btn" data-cid="${containerId}" data-mode="picture">
            ${saIcon("image", 13)} Hỏi theo ảnh
          </button>
        </div>
      </div>

      ${qObj ? `
        <div class="sa-question-card">
          <div class="sa-q-meta">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="spk-badge">${rt.index + 1}/${pool.length} • ${saEscapeHtml(qObj.sourceLabel)}</span>
              ${isMastered ? `<span class="badge badge-info">${saIcon("check", 12)} Đạt</span>` : ""}
            </div>
            <div class="btn-row" style="gap:6px;">
              <button type="button" class="btn btn-xs btn-secondary sa-prev-q" data-cid="${containerId}">Câu trước</button>
              <button type="button" class="btn btn-xs btn-secondary sa-rand-q" data-cid="${containerId}">${saIcon("refresh", 12)} Ngẫu nhiên</button>
              <button type="button" class="btn btn-xs btn-primary sa-next-q" data-cid="${containerId}">Câu tiếp</button>
            </div>
          </div>

          ${rt.mode === "picture" && qObj.imageSrc ? `
            <div class="sa-picture-box">
              <img src="${saEscapeHtml(qObj.imageSrc)}" alt="Tranh Speaking ${saEscapeHtml(qObj.sourceLabel)}" />
            </div>
          ` : ""}

          ${rt.level === 1 || rt.revealText ? `
            <div class="sa-prompt-text jp">${saEscapeHtml(qObj.question)}</div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:6px;">
              <button type="button" class="btn btn-xs btn-secondary sa-play-q" data-cid="${containerId}">
                ${saIcon("speaker", 13)} Nghe câu hỏi
              </button>
              ${rt.level > 1 ? `
                <button type="button" class="btn btn-xs btn-secondary sa-toggle-reveal" data-cid="${containerId}">Ẩn chữ</button>
              ` : ""}
              ${qObj.hint ? `<span class="text-muted" style="font-size:12.5px;">${saEscapeHtml(qObj.hint)}</span>` : ""}
            </div>
          ` : `
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin:8px 0;">
              <button type="button" class="btn btn-sm btn-primary sa-play-q" data-cid="${containerId}">
                ${saIcon("speaker", 15)} Nghe câu hỏi (Voice)
              </button>
              <button type="button" class="btn btn-xs btn-secondary sa-toggle-reveal" data-cid="${containerId}">
                Hiện chữ gợi ý
              </button>
            </div>
          `}
        </div>

        <div class="sa-answer-box">
          ${rt.level < 3 ? `
            <textarea class="sa-textarea" id="saTextInput-${containerId}" placeholder="Nhập câu trả lời tiếng Nhật (Hiragana hoặc Kanji đều được)..."></textarea>
            <div class="btn-row" style="justify-content:space-between; align-items:center;">
              <details class="spk-details" style="margin:0;">
                <summary style="font-size:12.5px;">Xem gợi ý tham khảo</summary>
                <div class="spk-details-content jp" style="font-size:13.5px; margin-top:6px;">${saEscapeHtml(qObj.sample)}</div>
              </details>
              <button type="button" class="btn btn-sm btn-primary sa-submit-text" data-cid="${containerId}" ${rt.isGrading ? "disabled" : ""}>
                ${saIcon("send", 13)} ${rt.isGrading ? "Đang chấm..." : "Kiểm tra câu trả lời"}
              </button>
            </div>
          ` : `
            <div class="sa-voice-panel">
              <div class="sa-rec-controls">
                ${!rt.isRecording ? `
                  <button type="button" class="btn btn-sm btn-primary sa-start-rec" data-cid="${containerId}">
                    ${saIcon("mic", 14)} Bắt đầu ghi âm
                  </button>
                ` : `
                  <button type="button" class="btn btn-sm btn-danger sa-stop-rec" data-cid="${containerId}">
                    ${saIcon("stop", 14)} <span class="sa-countdown-label">Dừng ghi âm (${rt.countdownSec}s)</span>
                  </button>
                  <span class="sa-rec-status">Đang thu âm... nói rõ từng từ</span>
                `}
                ${rt.audioUrl ? `
                  <audio controls src="${rt.audioUrl}" style="height:32px; max-width:250px;"></audio>
                ` : ""}
                ${rt.audioBlob ? `
                  <button type="button" class="btn btn-sm btn-primary sa-submit-voice" data-cid="${containerId}" ${rt.isGrading ? "disabled" : ""}>
                    ${saIcon("send", 13)} ${rt.isGrading ? "AI đang nghe & chấm..." : "Gửi Voice chấm điểm"}
                  </button>
                ` : ""}
              </div>
              <details class="spk-details" style="margin:0;">
                <summary style="font-size:12.5px;">Không có micro / xem mẫu câu</summary>
                <div class="spk-details-content" style="margin-top:6px;">
                  <div class="jp" style="font-size:13.5px; margin-bottom:6px;">Mẫu: ${saEscapeHtml(qObj.sample)}</div>
                  <div style="display:flex; gap:8px;">
                    <input type="text" class="sa-chat-input" id="saFallbackText-${containerId}" placeholder="Hoặc gõ câu trả lời nếu không dùng mic..." />
                    <button type="button" class="btn btn-xs btn-secondary sa-submit-fallback" data-cid="${containerId}">Chấm chữ</button>
                  </div>
                </div>
              </details>
            </div>
          `}
        </div>
      ` : `
        <div class="text-muted">Chưa có câu hỏi ở chế độ này cho Bài ${rt.lessonId}.</div>
      `}

      ${rt.lastFeedback ? `
        <div class="sa-feedback-card ${feedbackClass}">
          <div class="sa-score-row">
            <div class="sa-score-pill">
              ${saIcon(rt.lastFeedback.passed ? "check" : "bot", 13)}
              <span>${rt.lastFeedback.score}/10 — ${rt.lastFeedback.passed ? "Đạt" : "Cần sửa"}</span>
            </div>
            <span class="text-muted" style="font-size:12px;">
              ${rt.lastFeedback.isOffline ? "Chấm offline" : (rt.lastFeedback.modelUsed || "Gemini AI")}
            </span>
          </div>

          ${rt.lastFeedback.heardOrRead ? `
            <div style="font-size:13px; margin-bottom:4px;"><strong>Ghi nhận:</strong> <span class="jp">${saEscapeHtml(rt.lastFeedback.heardOrRead)}</span></div>
          ` : ""}
          ${rt.lastFeedback.pronunciationNote ? `
            <div style="font-size:13px; margin-bottom:4px;"><strong>Phát âm:</strong> ${saEscapeHtml(rt.lastFeedback.pronunciationNote)}</div>
          ` : ""}
          ${rt.lastFeedback.grammarCheck ? `
            <div style="font-size:13px; margin-bottom:4px;"><strong>Ngữ pháp &amp; Từ vựng:</strong> ${saEscapeHtml(rt.lastFeedback.grammarCheck)}</div>
          ` : ""}
          ${rt.lastFeedback.errors && rt.lastFeedback.errors.length ? `
            <ul class="sa-fb-list">
              ${rt.lastFeedback.errors.map(err => `<li>${saEscapeHtml(err)}</li>`).join("")}
            </ul>
          ` : ""}
          ${rt.lastFeedback.explanationVi ? `
            <div style="font-size:13px; color:var(--text); margin-top:4px;">${saEscapeHtml(rt.lastFeedback.explanationVi)}</div>
          ` : ""}
          ${rt.lastFeedback.suggestedAnswer ? `
            <div style="margin-top:8px; display:flex; align-items:center; gap:8px; flex-wrap:wrap; background:#ffffff; padding:8px 10px; border-radius:6px; border:1px solid var(--line);">
              <strong style="font-size:12.5px;">Gợi ý 8.5+:</strong>
              <span class="jp" style="font-size:14px; font-weight:600; color:#15803d;">${saEscapeHtml(rt.lastFeedback.suggestedAnswer)}</span>
              <button type="button" class="btn btn-xs btn-secondary play-tts-btn" data-text="${saEscapeHtml(rt.lastFeedback.suggestedAnswer)}">Nghe mẫu</button>
            </div>
          ` : ""}

          <div class="sa-chat-thread">
            ${rt.chatHistory.map(m => `
              <div class="sa-chat-msg ${m.role === "assistant" ? "assistant" : "user"}">
                ${m.role === "assistant" ? formatSaChatHtml(m.text) : saEscapeHtml(m.text)}
              </div>
            `).join("")}
            <div class="sa-chat-form">
              <input type="text" class="sa-chat-input" id="saChatInput-${containerId}" placeholder="Hỏi thêm AI về câu này (vd: tại sao dùng に?)..." />
              <button type="button" class="btn btn-xs btn-primary sa-send-chat" data-cid="${containerId}" ${rt.isChatting ? "disabled" : ""}>
                ${rt.isChatting ? "..." : "Hỏi"}
              </button>
            </div>
          </div>
        </div>
      ` : ""}

      ${rt.showNotebook ? `
        <div class="sa-notebook-box">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong style="font-size:13.5px;">${saIcon("notebook", 14)} Sổ ghi chú AI (Nhớ lỗi sai xuyên suốt các bài)</strong>
            <span class="text-muted" style="font-size:12px;">Tối đa 8 ghi chú gần nhất</span>
          </div>
          ${notebook.length ? notebook.map((n, idx) => `
            <div class="sa-note-item">
              <span>${saEscapeHtml(n)}</span>
              <button type="button" class="sa-note-del" data-cid="${containerId}" data-idx="${idx}" title="Xóa ghi chú">${saIcon("close", 13)}</button>
            </div>
          `).join("") : `<div class="text-muted" style="font-size:12.5px; margin-top:6px;">Chưa có ghi chú lỗi nào. Khi AI phát hiện lỗi lặp lại sẽ tự lưu vào đây.</div>`}
        </div>
      ` : ""}
    </div>
  `;

  bindSpeakingAgentEvents(el, containerId);
}

function bindSpeakingAgentEvents(el, containerId) {
  const rt = saRuntimeMap.get(containerId);
  if (!rt) return;

  const rerender = () => renderSpeakingAgentMount(containerId, rt.fixedLesson);

  el.querySelectorAll(".sa-toggle-key").forEach(btn => {
    btn.onclick = () => {
      rt.showKeyBox = !rt.showKeyBox;
      rerender();
    };
  });

  el.querySelectorAll(".sa-toggle-notebook").forEach(btn => {
    btn.onclick = () => {
      rt.showNotebook = !rt.showNotebook;
      rerender();
    };
  });

  el.querySelectorAll(".sa-note-del").forEach(btn => {
    btn.onclick = () => {
      if (typeof removeSpeakingNotebookNote === "function") {
        removeSpeakingNotebookNote(Number(btn.dataset.idx));
      }
      rerender();
    };
  });

  el.querySelectorAll(".sa-save-key").forEach(btn => {
    btn.onclick = () => {
      const inp = document.getElementById(`saKeyInput-${containerId}`);
      const sel = document.getElementById(`saModelSelect-${containerId}`);
      if (inp) setGeminiApiKey(inp.value);
      if (sel) setPreferredGeminiModel(sel.value);
      rt.showKeyBox = false;
      if (typeof showToast === "function") {
        showToast(getGeminiApiKey() ? "Đã lưu Gemini API Key tại trình duyệt!" : "Đã xóa Gemini API Key.", "success");
      }
      rerender();
    };
  });

  el.querySelectorAll(".sa-test-key").forEach(btn => {
    btn.onclick = async () => {
      const inp = document.getElementById(`saKeyInput-${containerId}`);
      const sel = document.getElementById(`saModelSelect-${containerId}`);
      if (inp) setGeminiApiKey(inp.value);
      if (sel) setPreferredGeminiModel(sel.value);
      const key = getGeminiApiKey();
      if (!key) {
        if (typeof showToast === "function") showToast("Vui lòng nhập API Key trước.", "info");
        return;
      }
      btn.disabled = true;
      btn.textContent = "Đang thử...";
      try {
        const res = await callGeminiWithFallback({
          contents: [{ role: "user", parts: [{ text: "Reply strictly: OK" }] }],
          generationConfig: { temperature: 0 }
        }, key);
        if (typeof showToast === "function") showToast(`Kết nối thành công (${res.model})!`, "success");
      } catch (err) {
        if (typeof showToast === "function") showToast(`Lỗi Key/Kết nối: ${err.message}`, "info");
      } finally {
        btn.disabled = false;
        btn.textContent = "Kiểm tra";
      }
    };
  });

  el.querySelectorAll(".sa-lesson-select").forEach(sel => {
    sel.onchange = () => {
      stopSaRecordingStream(rt);
      rt.lessonId = Number(sel.value);
      rt.index = 0;
      rt.revealText = false;
      rt.lastFeedback = null;
      rt.chatHistory = [];
      rt.audioBlob = null;
      rt.audioUrl = "";
      rerender();
    };
  });

  el.querySelectorAll(".sa-level-btn").forEach(btn => {
    btn.onclick = () => {
      stopSaRecordingStream(rt);
      rt.level = Number(btn.dataset.level);
      rt.revealText = false;
      rt.lastFeedback = null;
      rt.chatHistory = [];
      rerender();
    };
  });

  el.querySelectorAll(".sa-mode-btn").forEach(btn => {
    btn.onclick = () => {
      stopSaRecordingStream(rt);
      rt.mode = btn.dataset.mode;
      rt.index = 0;
      rt.revealText = false;
      rt.lastFeedback = null;
      rt.chatHistory = [];
      rt.audioBlob = null;
      rt.audioUrl = "";
      rerender();
    };
  });

  el.querySelectorAll(".sa-toggle-reveal").forEach(btn => {
    btn.onclick = () => {
      rt.revealText = !rt.revealText;
      rerender();
    };
  });

  const moveQ = (delta, random = false) => {
    stopSaRecordingStream(rt);
    const pool = getSpeakingPool(rt.lessonId, rt.mode);
    if (!pool.length) return;
    if (random) {
      rt.index = Math.floor(Math.random() * pool.length);
    } else {
      rt.index = (rt.index + delta + pool.length) % pool.length;
    }
    rt.revealText = false;
    rt.lastFeedback = null;
    rt.chatHistory = [];
    rt.audioBlob = null;
    rt.audioUrl = "";
    rerender();
  };

  el.querySelectorAll(".sa-prev-q").forEach(b => b.onclick = () => moveQ(-1, false));
  el.querySelectorAll(".sa-next-q").forEach(b => b.onclick = () => moveQ(1, false));
  el.querySelectorAll(".sa-rand-q").forEach(b => b.onclick = () => moveQ(0, true));

  el.querySelectorAll(".sa-play-q").forEach(btn => {
    btn.onclick = () => {
      const pool = getSpeakingPool(rt.lessonId, rt.mode);
      const qObj = pool[rt.index];
      playQuestionAudioForAgent(qObj, 0.92, btn);
    };
  });

  const runGrade = async ({ userText = "", isVoice = false }) => {
    const pool = getSpeakingPool(rt.lessonId, rt.mode);
    const qObj = pool[rt.index];
    if (!qObj) return;

    rt.isGrading = true;
    rerender();

    try {
      const key = getGeminiApiKey();
      if (!key) {
        rt.lastFeedback = evaluateOfflineSpeaking(qObj, userText, rt.level);
      } else {
        let imgObj = null;
        if (rt.mode === "picture" && qObj.imageSrc) {
          imgObj = await fetchImageAsBase64(qObj.imageSrc);
        }
        let audioBase64 = "";
        if (isVoice && rt.audioBlob) {
          audioBase64 = await blobToBase64(rt.audioBlob);
        }
        const payload = buildSpeakingGraderPayload({
          lessonId: rt.lessonId,
          level: isVoice ? 3 : rt.level,
          mode: rt.mode,
          questionObj: qObj,
          userText,
          audioBase64,
          audioMime: rt.audioMime,
          imageBase64: imgObj ? imgObj.data : "",
          imageMime: imgObj ? imgObj.mimeType : ""
        });
        const res = await callGeminiWithFallback(payload, key);
        const parsed = parseGeminiJsonSafe(res.text);
        parsed.modelUsed = res.model;
        rt.lastFeedback = parsed;
      }

      if (rt.lastFeedback && rt.lastFeedback.notebookNote && typeof addSpeakingNotebookNote === "function") {
        addSpeakingNotebookNote(rt.lastFeedback.notebookNote);
      }
      if (rt.lastFeedback && rt.lastFeedback.passed && typeof markSpeakingMastered === "function") {
        markSpeakingMastered(rt.lessonId, qObj.uid);
      }
    } catch (err) {
      const fallback = evaluateOfflineSpeaking(qObj, userText, rt.level);
      fallback.explanationVi = `Không gọi được Gemini API (${err.message}). Đã chuyển sang kiểm tra offline.`;
      rt.lastFeedback = fallback;
    } finally {
      rt.isGrading = false;
      rerender();
    }
  };

  el.querySelectorAll(".sa-submit-text").forEach(btn => {
    btn.onclick = () => {
      const box = document.getElementById(`saTextInput-${containerId}`);
      runGrade({ userText: box ? box.value : "", isVoice: false });
    };
  });

  const textInputBox = document.getElementById(`saTextInput-${containerId}`);
  if (textInputBox) {
    textInputBox.addEventListener("keydown", (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
        ev.preventDefault();
        runGrade({ userText: textInputBox.value, isVoice: false });
      }
    });
  }

  const chatInputBox = document.getElementById(`saChatInput-${containerId}`);
  if (chatInputBox) {
    chatInputBox.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && !ev.shiftKey) {
        ev.preventDefault();
        const sendBtn = el.querySelector(".sa-send-chat");
        if (sendBtn && !sendBtn.disabled) sendBtn.click();
      }
    });
  }

  el.querySelectorAll(".sa-submit-fallback").forEach(btn => {
    btn.onclick = () => {
      const box = document.getElementById(`saFallbackText-${containerId}`);
      runGrade({ userText: box ? box.value : "", isVoice: false });
    };
  });

  el.querySelectorAll(".sa-submit-voice").forEach(btn => {
    btn.onclick = () => {
      if (!rt.audioBlob) return;
      if (rt.audioBlob.size < 1200) {
        if (typeof showToast === "function") {
          showToast("Bản ghi âm quá ngắn hoặc không có tiếng — hãy ghi âm lại rõ hơn.", "info");
        }
        return;
      }
      runGrade({ userText: "", isVoice: true });
    };
  });

  el.querySelectorAll(".sa-start-rec").forEach(btn => {
    btn.onclick = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        if (typeof showToast === "function") showToast("Trình duyệt không hỗ trợ ghi âm trực tiếp — hãy dùng khung gõ thay thế.", "info");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mimePref = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]
          .find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || "";
        const rec = mimePref ? new MediaRecorder(stream, { mimeType: mimePref }) : new MediaRecorder(stream);
        rt.recChunks = [];
        rt.audioBlob = null;
        rt.audioUrl = "";
        rt.audioMime = stripCodecFromMime(rec.mimeType || mimePref || "audio/webm");
        rt.mediaRecorder = rec;
        rt.isRecording = true;
        rt.countdownSec = 20;

        rec.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) rt.recChunks.push(ev.data);
        };
        rec.onstop = () => {
          const blob = new Blob(rt.recChunks, { type: rt.audioMime });
          rt.audioBlob = blob;
          rt.audioUrl = URL.createObjectURL(blob);
          stream.getTracks().forEach(t => t.stop());
          rt.isRecording = false;
          if (rt.countdownTimer) {
            clearInterval(rt.countdownTimer);
            rt.countdownTimer = null;
          }
          rerender();
        };

        rec.start();
        rt.countdownTimer = setInterval(() => {
          rt.countdownSec--;
          const lbl = el.querySelector(".sa-countdown-label");
          if (lbl) lbl.textContent = `Dừng ghi âm (${Math.max(0, rt.countdownSec)}s)`;
          if (rt.countdownSec <= 0) {
            stopSaRecordingStream(rt);
          }
        }, 1000);
        rerender();
      } catch (err) {
        if (typeof showToast === "function") showToast(`Không truy cập được micro: ${err.message}`, "info");
      }
    };
  });

  el.querySelectorAll(".sa-stop-rec").forEach(btn => {
    btn.onclick = () => stopSaRecordingStream(rt);
  });

  el.querySelectorAll(".sa-send-chat").forEach(btn => {
    btn.onclick = async () => {
      const inp = document.getElementById(`saChatInput-${containerId}`);
      const msg = inp ? inp.value.trim() : "";
      if (!msg) return;
      const key = getGeminiApiKey();
      if (!key) {
        rt.chatHistory.push({ role: "user", text: msg });
        rt.chatHistory.push({ role: "assistant", text: "Hãy nhập Gemini API Key ở góc trên để AI giải đáp trực tiếp câu hỏi này." });
        rerender();
        return;
      }

      const pool = getSpeakingPool(rt.lessonId, rt.mode);
      const qObj = pool[rt.index];
      rt.isChatting = true;
      rt.chatHistory.push({ role: "user", text: msg });
      rerender();

      try {
        let imgObj = null;
        if (qObj && qObj.mode === "picture" && qObj.imageSrc) {
          imgObj = await fetchImageAsBase64(qObj.imageSrc);
        }
        const payload = buildSpeakingChatPayload({
          lessonId: rt.lessonId,
          questionObj: qObj,
          lastFeedback: rt.lastFeedback,
          chatHistory: rt.chatHistory.slice(0, -1),
          userMessage: msg,
          imageBase64: imgObj ? imgObj.data : "",
          imageMime: imgObj ? imgObj.mimeType : ""
        });
        const res = await callGeminiWithFallback(payload, key);
        rt.chatHistory.push({ role: "assistant", text: res.text.trim() });
      } catch (err) {
        rt.chatHistory.push({ role: "assistant", text: `Lỗi API: ${err.message}` });
      } finally {
        rt.isChatting = false;
        rerender();
      }
    };
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    getSpeakingPool,
    buildLessonGroundingSlice,
    buildSpeakingSystemInstruction,
    buildSpeakingGraderPayload,
    buildSpeakingChatPayload,
    parseGeminiJsonSafe,
    evaluateOfflineSpeaking,
    stripCodecFromMime,
    DEFAULT_GEMINI_MODELS
  };
}
