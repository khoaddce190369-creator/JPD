/* ============================================================
   curated-drill.js — Tab Ôn Dịch Tổng Hợp (120 câu A–Z Bài 4–7)
   - Bộ 120 câu biên soạn sẵn phủ 100% 326 từ vựng & 35 ngữ pháp Bài 4–7
   - Chấm Hybrid:
     1. Offline thông minh tức thì (Kanji <-> Hiragana, chống bẫy ngữ pháp JPD123,
        phân tích cụm từ khóa còn thiếu, chấp nhận mọi biến thể chuẩn)
     2. Tùy chọn 1 click "Chấm sâu bằng Gemini AI" khi viết cách diễn đạt khác
   - Chế độ Đánh dấu & Vòng lặp Ôn lại câu sai giống hệt Flashcard từ vựng:
     + Tự động đánh dấu câu làm sai + cho phép bấm sao (★) đánh dấu thủ công
     + Chế độ "Vòng lặp câu sai": đưa câu chưa thuộc xuống cuối hàng chờ để
       tự động quay lại cho đến khi làm đúng 100%
   ============================================================ */

const CD_STORAGE_KEY = "jpd123_curated_drill_v1";

const cdState = {
  filterLesson: "all",   // "all" | "4" | "5" | "6" | "7"
  filterGrammar: "all",  // "all" | "L4-g0" ...
  filterStatus: "all",   // "all" | "todo" | "wrong" | "done"
  orderMode: "seq",      // "seq" | "shuffle"
  shuffledIds: [],
  sessionQueue: [],      // live queue for requeueing missed cards in normal mode
  retryMode: false,      // true = Flashcard-style spaced retry loop on reviewIds
  retryQueue: [],        // ordered queue of IDs remaining in current retry round
  retryDoneCount: 0,
  retryTotalStart: 0,
  currentId: "L4-01",
  completedIds: new Set(),
  wrongIds: new Set(),   // review/flagged IDs (kept as wrongIds for backward compatibility)
  lastInput: "",
  lastResult: null,      // { mode: "offline"|"ai", passed, score, headline, details, missingTokens, model }
  revealAnswer: false,
  isGradingAi: false,
  showKeyBox: false
};

let _cdKanjiMapCache = null;

function cdEsc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cdLoadProgress() {
  try {
    // Auto-migrate legacy key from v1.0/v1.1 if user pasted into curated-drill before fix
    const legacyKey = (localStorage.getItem("jpd123_gemini_api_key") || "").trim();
    if (legacyKey) {
      const currentKey = typeof getGeminiApiKey === "function" ? getGeminiApiKey() : (localStorage.getItem("jpd123_gemini_key") || "").trim();
      if (!currentKey) {
        if (typeof setGeminiApiKey === "function") setGeminiApiKey(legacyKey);
        else localStorage.setItem("jpd123_gemini_key", legacyKey);
      }
      localStorage.removeItem("jpd123_gemini_api_key");
    }

    const raw = localStorage.getItem(CD_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.completedIds)) cdState.completedIds = new Set(saved.completedIds);
    if (Array.isArray(saved.wrongIds)) cdState.wrongIds = new Set(saved.wrongIds);
    if (saved.filterLesson) cdState.filterLesson = String(saved.filterLesson);
    if (saved.filterGrammar) cdState.filterGrammar = String(saved.filterGrammar);
    if (saved.filterStatus) cdState.filterStatus = String(saved.filterStatus);
    if (saved.orderMode === "shuffle" || saved.orderMode === "seq") cdState.orderMode = saved.orderMode;
    if (saved.currentId) cdState.currentId = String(saved.currentId);
  } catch (_) {}
}

function cdSaveProgress() {
  try {
    localStorage.setItem(CD_STORAGE_KEY, JSON.stringify({
      completedIds: [...cdState.completedIds],
      wrongIds: [...cdState.wrongIds],
      filterLesson: cdState.filterLesson,
      filterGrammar: cdState.filterGrammar,
      filterStatus: cdState.filterStatus,
      orderMode: cdState.orderMode,
      currentId: cdState.currentId
    }));
  } catch (_) {}
}

/* ============================================================
   1. SMART JAPANESE NORMALIZER, GRAMMAR ANTI-TRAP & OFFLINE GRADER
   ============================================================ */
function cdBuildKanjiMap() {
  if (_cdKanjiMapCache) return _cdKanjiMapCache;
  const pairs = new Map();

  const builtins = [
    ["自動販売機", "じどうはんばいき"], ["お好み焼き", "おこのみやき"], ["電子レンジ", "でんしレンジ"],
    ["携帯電話", "けいたいでんわ"], ["食べ放題", "たべほうだい"], ["一年中", "いちねんじゅう"],
    ["時間半", "じかんはん"], ["男の人", "おとこのひと"], ["女の人", "おんなのひと"],
    ["郵便局", "ゆうびんきょく"], ["美術館", "びじゅつかん"], ["図書館", "としょかん"],
    ["映画館", "えいがかん"], ["新幹線", "しんかんせん"], ["飛行機", "ひこうき"],
    ["自転車", "じてんしゃ"], ["地下鉄", "ちかてつ"], ["冷蔵庫", "れいぞうこ"],
    ["喫茶店", "きっさてん"], ["美容院", "びよういん"], ["遊園地", "ゆうえんち"],
    ["電気屋", "でんきや"], ["居酒屋", "いざかや"], ["食べ物", "たべもの"],
    ["飲み物", "のみもの"], ["晩ご飯", "ばんごはん"], ["昼ご飯", "ひるごはん"],
    ["朝ご飯", "あさごはん"], ["すき焼き", "すきやき"], ["買い物", "かいもの"],
    ["事務所", "じむしょ"], ["台所", "だいどころ"], ["真ん中", "まんなか"],
    ["バス停", "バスてい"], ["日本語", "にほんご"], ["日本人", "にほんじん"],
    ["ベトナム人", "ベトナムじん"], ["アメリカ人", "アメリカじん"], ["韓国人", "かんこくじん"], ["中国人", "ちゅうごくじん"],
    ["大学生", "だいがくせい"], ["小学校", "しょうがっこう"],
    ["日曜日", "にちようび"], ["日よう日", "にちようび"],
    ["月曜日", "げつようび"], ["月よう日", "げつようび"],
    ["火曜日", "かようび"], ["火よう日", "かようび"],
    ["水曜日", "すいようび"], ["水よう日", "すいようび"],
    ["木曜日", "もくようび"], ["木よう日", "もくようび"],
    ["金曜日", "きんようび"], ["金よう日", "きんようび"],
    ["土曜日", "どようび"], ["土よう日", "どようび"],
    ["夏休み", "なつやすみ"], ["春休み", "はるやすみ"], ["気持ち", "きもち"],
    ["皆さん", "みなさん"], ["お寺", "おてら"],
    ["神社", "じんじゃ"], ["教会", "きょうかい"], ["お城", "おしろ"],
    ["温泉", "おんせん"], ["公園", "こうえん"], ["映画", "えいが"],
    ["音楽", "おんがく"], ["電車", "でんしゃ"], ["写真", "しゃしん"],
    ["景色", "けしき"], ["辞書", "じしょ"], ["新聞", "しんぶん"],
    ["会話", "かいわ"], ["言葉", "ことば"], ["言語", "げんご"],
    ["読書", "どくしょ"], ["宿題", "しゅくだい"], ["漢字", "かんじ"],
    ["電話", "でんわ"], ["お皿", "おさら"], ["砂糖", "さとう"],
    ["醤油", "しょうゆ"], ["荷物", "にもつ"], ["改札", "かいさつ"],
    ["交番", "こうばん"], ["本屋", "ほんや"], ["花屋", "はなや"],
    ["お店", "おみせ"], ["銀行", "ぎんこう"], ["病院", "びょういん"],
    ["焼肉", "やきにく"], ["牛肉", "ぎゅうにく"], ["豚肉", "ぶたにく"],
    ["鶏肉", "とりにく"], ["野菜", "やさい"], ["料理", "りょうり"],
    ["料金", "りょうきん"], ["お茶", "おちゃ"], ["ご飯", "ごはん"],
    ["切手", "きって"], ["地図", "ちず"], ["水着", "みずぎ"],
    ["野球", "やきゅう"], ["試合", "しあい"], ["約束", "やくそく"],
    ["用事", "ようじ"], ["歌手", "かしゅ"], ["季節", "きせつ"],
    ["一番", "いちばん"], ["全部", "ぜんぶ"], ["少し", "すこし"],
    ["全然", "ぜんぜん"], ["一緒", "いっしょ"], ["家族", "かぞく"],
    ["恋人", "こいびと"], ["仕事", "しごと"], ["旅行", "りょこう"],
    ["外国", "がいこく"], ["勉強", "べんきょう"], ["食事", "しょくじ"],
    ["洗濯", "せんたく"], ["掃除", "そうじ"], ["結婚", "けっこん"],
    ["帰国", "きこく"], ["見学", "けんがく"], ["休日", "きゅうじつ"],
    ["先日", "せんじつ"], ["東京", "とうきょう"], ["大阪", "おおさか"],
    ["京都", "きょうと"], ["新宿", "しんじゅく"], ["横浜", "よこはま"],
    ["箱根", "はこね"], ["日本", "にほん"], ["友達", "ともだち"],
    ["先生", "せんせい"], ["学生", "がくせい"], ["大学", "だいがく"],
    ["学校", "がっこう"], ["部屋", "へや"], ["天気", "てんき"],
    ["風邪", "かぜ"], ["今日", "きょう"], ["昨日", "きのう"],
    ["明日", "あした"], ["明後日", "あさって"], ["今朝", "けさ"],
    ["今晩", "こんばん"], ["先週", "せんしゅう"], ["今週", "こんしゅう"],
    ["来週", "らいしゅう"], ["先月", "せんげつ"], ["今月", "こんげつ"],
    ["来月", "らいげつ"], ["去年", "きょねん"], ["今年", "ことし"],
    ["来年", "らいねん"], ["今度", "こんど"], ["週末", "しゅうまつ"],
    ["時間", "じかん"], ["年間", "ねんかん"], ["週間", "しゅうかん"],
    ["か月", "かげつ"], ["一日", "いちにち"], ["一人", "ひとり"],
    ["二人", "ふたり"], ["時計", "とけい"], ["会社", "かいしゃ"],
    ["後ろ", "うしろ"], ["近く", "ちかく"], ["近い", "ちかい"],
    ["遠い", "とおい"], ["広い", "ひろい"], ["速い", "はやい"],
    ["早い", "はやい"], ["遅い", "おそい"], ["新しい", "あたらしい"],
    ["古い", "ふるい"], ["大きい", "おおきい"], ["小さい", "ちいさい"],
    ["高い", "たかい"], ["低い", "ひくい"], ["安い", "やすい"],
    ["多い", "おおい"], ["少ない", "すくない"], ["暑い", "あつい"],
    ["熱い", "あつい"], ["寒い", "さむい"], ["暖かい", "あたたかい"],
    ["温かい", "あたたかい"], ["涼しい", "すずしい"], ["冷たい", "つめたい"],
    ["甘い", "あまい"], ["辛い", "からい"], ["苦い", "にがい"],
    ["酸っぱい", "すっぱい"], ["忙しい", "いそがしい"], ["楽しい", "たのしい"],
    ["面白い", "おもしろい"], ["難しい", "むずかしい"], ["眠い", "ねむい"],
    ["悪い", "わるい"], ["静か", "しずか"], ["有名", "ゆうめい"],
    ["親切", "しんせつ"], ["簡単", "かんたん"], ["大変", "たいへん"],
    ["好き", "すき"], ["嫌い", "きらい"], ["残念", "ざんねん"],
    ["手伝い", "てつだい"], ["手伝っ", "てつだっ"], ["迎え", "むかえ"],
    ["持って", "もって"], ["持ち", "もち"], ["来ます", "きます"],
    ["来ません", "きません"], ["来ました", "きました"], ["来ませんでした", "きませんでした"],
    ["来て", "きて"], ["来ましょう", "きましょう"], ["行きます", "いきます"],
    ["行きません", "いきません"], ["行きました", "いきました"], ["行きませんでした", "いきませんでした"],
    ["行って", "いって"], ["行きたい", "いきたい"], ["行きましょう", "いきましょう"],
    ["見ます", "みます"], ["見ません", "みません"], ["見ました", "みました"],
    ["見ませんでした", "みませんでした"], ["見て", "みて"], ["見たい", "みたい"],
    ["見に", "みに"], ["食べ", "たべ"], ["飲み", "のみ"], ["飲ん", "のん"],
    ["買い", "かい"], ["買っ", "かっ"], ["書き", "かき"], ["書い", "かい"],
    ["聞き", "きき"], ["聞い", "きい"], ["読み", "よみ"], ["読ん", "よん"],
    ["話し", "はなし"], ["会い", "あい"], ["会っ", "あっ"], ["作り", "つくり"],
    ["作っ", "つくっ"], ["登り", "のぼり"], ["登っ", "のぼっ"], ["入り", "はいり"],
    ["入っ", "はいっ"], ["撮り", "とり"], ["撮っ", "とっ"], ["借り", "かり"],
    ["忘れ", "わすれ"], ["遊び", "あそび"], ["遊ん", "あそん"], ["洗い", "あらい"],
    ["洗っ", "あらっ"], ["置き", "おき"], ["置い", "おい"], ["貸し", "かし"],
    ["切り", "きり"], ["切っ", "きっ"], ["使い", "つかい"], ["使っ", "つかっ"],
    ["取り", "とり"], ["取っ", "とっ"], ["出し", "だし"], ["入れ", "いれ"],
    ["教え", "おしえ"], ["歌い", "うたい"], ["歌っ", "うたっ"], ["吸い", "すい"],
    ["吸っ", "すっ"], ["弾き", "ひき"], ["弾い", "ひい"], ["開け", "あけ"],
    ["閉め", "しめ"], ["掛け", "かけ"], ["立ち", "たち"], ["立っ", "たっ"],
    ["座り", "すわり"], ["座っ", "すわっ"], ["急ぎ", "いそぎ"], ["急い", "いそい"],
    ["呼び", "よび"], ["呼ん", "よん"], ["待ち", "まち"], ["待っ", "まっ"],
    ["送り", "おくり"], ["送っ", "おくっ"], ["運び", "はこび"], ["運ん", "はこん"],
    ["歩いて", "あるいて"], ["働き", "はたらき"], ["休み", "やすみ"], ["休ん", "やすん"],
    ["何月", "なんがつ"], ["何枚", "なんまい"], ["何時", "なんじ"],
    ["何も", "なにも"], ["何か", "なにか"], ["何", "なに"],
    ["私", "わたし"], ["母", "はは"], ["父", "ちち"], ["兄", "あに"],
    ["駅", "えき"], ["町", "まち"], ["山", "やま"], ["川", "かわ"], ["海", "うみ"],
    ["花", "はな"], ["木", "き"], ["犬", "いぬ"], ["雨", "あめ"], ["雪", "ゆき"],
    ["北", "きた"], ["南", "みなみ"], ["東", "ひがし"], ["西", "にし"],
    ["上", "うえ"], ["下", "した"], ["前", "まえ"], ["中", "なか"], ["外", "そと"],
    ["隣", "となり"], ["横", "よこ"], ["間", "あいだ"], ["服", "ふく"], ["本", "ほん"],
    ["皿", "さら"], ["箸", "はし"], ["塩", "しお"], ["椅子", "いす"], ["窓", "まど"],
    ["歌", "うた"], ["店", "みせ"], ["水", "みず"], ["朝", "あさ"], ["夜", "よる"],
    ["薬", "くすり"], ["誰", "だれ"], ["今", "いま"], ["国", "くに"], ["人", "ひと"],
    ["日", "ひ"], ["暇", "ひま"], ["絵", "え"], ["春", "はる"], ["夏", "なつ"],
    ["秋", "あき"], ["冬", "ふゆ"], ["市", "し"], ["区", "く"], ["方", "ほう"],
    ["枚", "まい"], ["冊", "さつ"], ["分", "ふん"], ["時", "じ"], ["月", "がつ"],
    ["年", "ねん"], ["緑", "みどり"], ["車", "くるま"], ["家", "うち"], ["所", "ところ"],
    ["楽", "たの"], ["高", "たか"], ["安", "やす"], ["古", "ふる"], ["新", "あたら"],
    ["大", "おお"], ["小", "ちい"], ["低", "ひく"], ["多", "おお"], ["少", "すく"],
    ["暑", "あつ"], ["熱", "あつ"], ["寒", "さむ"], ["暖", "あたた"], ["温", "あたた"],
    ["涼", "すず"], ["冷", "つめ"], ["甘", "あま"], ["辛", "から"], ["苦", "にが"],
    ["酸", "す"], ["忙", "いそが"], ["難", "むずか"], ["眠", "ねむ"], ["悪", "わる"],
    ["近", "ちか"], ["遠", "とお"], ["広", "ひろ"], ["速", "はや"], ["早", "はや"],
    ["遅", "おそ"], ["面白", "おもしろ"]
  ];
  builtins.forEach(([k, v]) => pairs.set(k, v));

  if (typeof LESSONS !== "undefined") {
    LESSONS.forEach(L => {
      (L.vocab || []).forEach(v => {
        const cleanJ = String(v.jp || "").replace(/\[[^\]]*\]|［[^］]*］|\([^)]*\)|（[^）]*）|[〜～・]/g, "").split("/")[0].trim();
        const cleanR = String(v.reading || "").replace(/\([^)]*\)|（[^）]*）|[〜～・]/g, "").split("/")[0].trim();
        if (cleanJ && cleanR && /[\u4E00-\u9FAF]/.test(cleanJ) && cleanJ.length >= 2 && !pairs.has(cleanJ)) {
          pairs.set(cleanJ, cleanR);
        }
      });
    });
  }

  _cdKanjiMapCache = [...pairs.entries()].sort((a, b) => b[0].length - a[0].length);
  return _cdKanjiMapCache;
}

function cdNormalizeJp(raw) {
  let s = String(raw || "").trim();
  s = s.replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
  s = s.replace(/(?:^|\s)[AB][:：]/g, " ");
  s = s.replace(/[\s\u3000。、．，,.?!？！・「」『』()（）\[\]［］〜~—–\-―…：:]/g, "");

  // Normalize 方 in 〜方 (way of doing) vs 〜のほう (comparison) before Kanji map
  s = s.replace(/の方/g, "のほう");
  s = s.replace(/([ぁ-んァ-ヶ一-龯])方/g, "$1かた");
  // Katakana country + 人 -> じん (e.g. ベトナム人 -> ベトナムじん)
  s = s.replace(/([ァ-ヶー]+)人/g, "$1じん");

  const map = cdBuildKanjiMap();
  for (const [k, r] of map) {
    if (s.includes(k)) s = s.split(k).join(r);
  }

  const numMap = [
    ["じゅうごふん", "15ふん"], ["じゅうごぷん", "15ふん"], ["15ぷん", "15ふん"],
    ["じゅっぷん", "10ふん"], ["じっぷん", "10ふん"], ["10ぷん", "10ふん"],
    ["ごふん", "5ふん"], ["にじかんはん", "2じかんはん"], ["さんじかん", "3じかん"],
    ["にじかん", "2じかん"], ["いちじかん", "1じかん"], ["じゅうにじ", "12じ"],
    ["しちがつ", "7がつ"], ["ろくがつ", "6がつ"], ["いちねん", "1ねん"],
    ["にしゅうかん", "2しゅうかん"], ["さんかげつ", "3かげつ"],
    ["いちまい", "1まい"], ["にまい", "2まい"], ["さんまい", "3まい"], ["よんまい", "4まい"],
    ["いっさつ", "1さつ"], ["にさつ", "2さつ"],
    ["3ぼん", "3ほん"], ["さんぼん", "3ほん"], ["2ぼん", "2ほん"],
    ["1にん", "ひとり"], ["1ひと", "ひとり"],
    ["1ひ", "いちにち"], ["1にち", "いちにち"],
    ["いえ", "うち"],
    ["ではありません", "じゃありません"],
    ["じゃないです", "じゃありません"],
    ["ではないです", "じゃありません"],
    ["ぐらい", "くらい"]
  ];
  for (const [a, b] of numMap) {
    if (s.includes(a)) s = s.split(a).join(b);
  }
  s = s.replace(/([はなペン])をにほん/g, "$1を2ほん");
  // Normalize direction particle へ -> に ONLY before motion verbs (never mutates に -> へ!)
  s = s.replace(/へ(いき|き|かえり|いっ|きっ|かえっ)/g, "に$1");
  return s;
}

function cdCheckGrammarTraps(rawUser, normUser) {
  if (/あるいてで|歩いてで/.test(rawUser) || normUser.includes("あるいてで")) {
    return "Lỗi ngữ pháp Bài 4: 「歩いて」 (đi bộ) KHÔNG dùng trợ từ 「で」!";
  }
  if (/いいくない|いくない|いいかった/.test(rawUser) || /いいくない|いくない|いいかった/.test(normUser)) {
    return "Lỗi bất quy tắc tính từ 「いい」: phủ định là 「よくない」, quá khứ là 「よかった」!";
  }
  if (/をすき|を好き|をきらい|を嫌い|をほしい|をわかり/.test(rawUser) || /を(すき|きらい|ほしい|わかり)/.test(normUser)) {
    return "Lỗi trợ từ: 「好き / 嫌い / ほしい / わかります」 phải đi với trợ từ 「が」 (không dùng 「を」)!";
  }
  if (/まだ[^。]*ませんでした/.test(rawUser)) {
    return "Lỗi ngữ pháp Bài 6: phủ định cho 「もう〜ましたか」 dùng 「いいえ、まだです」 (không dùng 「まだ〜ませんでした」)!";
  }
  if (/(いいてください|あらいて|おって|はこって|おくんで|書って|聞って|読って|飲って|遊って|呼って|運って|急って|立いて|待いて|洗いて|買いて|ひって|うたいて|すわいて|いそって|よって|きってくださ)/.test(rawUser) &&
      !/(きってください|切ってください)/.test(rawUser)) {
    return "Lỗi chia thể て động từ nhóm 1 — hãy kiểm tra lại bảng quy tắc thể て (い・ち・り➔って, み・に・び➔んで, き➔いて, ぎ➔いで, 行きます➔行って)!";
  }
  return null;
}

function cdDiceSimilarity(a, b) {
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return a === b ? 1 : 0;
  const bigrams = (str) => {
    const m = new Map();
    for (let i = 0; i < str.length - 1; i++) {
      const bg = str.slice(i, i + 2);
      m.set(bg, (m.get(bg) || 0) + 1);
    }
    return m;
  };
  const mA = bigrams(a);
  const mB = bigrams(b);
  let overlap = 0;
  for (const [k, c] of mA.entries()) {
    if (mB.has(k)) overlap += Math.min(c, mB.get(k));
  }
  return (2 * overlap) / ((a.length - 1) + (b.length - 1));
}

function gradeCuratedOffline(q, userRaw) {
  const trimmed = String(userRaw || "").trim();
  if (!trimmed) {
    return { mode: "offline", passed: false, score: 0, headline: "Bạn chưa nhập câu tiếng Nhật.", details: "Hãy gõ bản dịch tiếng Nhật rồi bấm Chấm ngay.", missingTokens: [] };
  }
  if (!/[\u3040-\u30FF\u4E00-\u9FAF]/.test(trimmed)) {
    return { mode: "offline", passed: false, score: 0, headline: "Hãy gõ bằng tiếng Nhật (Hiragana / Katakana / Kanji).", details: "Câu trả lời cần dùng ký tự tiếng Nhật thay vì chữ Latin/Romaji.", missingTokens: [] };
  }

  const normUser = cdNormalizeJp(trimmed);
  const trapMsg = cdCheckGrammarTraps(trimmed, normUser);
  if (trapMsg) {
    return { mode: "offline", passed: false, score: 4, headline: "Phát hiện lỗi ngữ pháp trọng tâm!", details: trapMsg, missingTokens: [] };
  }

  const stripLeadWatashi = (s) => s.replace(/^わたしは/, "");
  const refList = [q.jp, q.kana, ...(q.accepts || [])].filter(Boolean);
  const normRefs = [...new Set(refList.map(cdNormalizeJp))];

  // 1. Exact normalized match
  for (const nr of normRefs) {
    if (normUser === nr || stripLeadWatashi(normUser) === stripLeadWatashi(nr)) {
      return {
        mode: "offline",
        passed: true,
        score: 10,
        headline: "Chính xác hoàn hảo! (10/10)",
        details: q.note || "Bạn đã dùng đúng từ vựng và cấu trúc ngữ pháp của bài.",
        missingTokens: []
      };
    }
  }

  // 2. Key tokens & similarity check
  const missingTokens = [];
  const keyGroups = Array.isArray(q.keyTokens) ? q.keyTokens : [];
  keyGroups.forEach(group => {
    const ok = group.some(tok => {
      const nt = cdNormalizeJp(tok);
      return nt && (normUser.includes(nt) || trimmed.includes(tok));
    });
    if (!ok) missingTokens.push(group[0]);
  });

  let bestSim = 0;
  for (const nr of normRefs) {
    const s1 = cdDiceSimilarity(normUser, nr);
    const s2 = cdDiceSimilarity(stripLeadWatashi(normUser), stripLeadWatashi(nr));
    bestSim = Math.max(bestSim, s1, s2);
  }

  if (missingTokens.length === 0 && bestSim >= 0.90) {
    return {
      mode: "offline",
      passed: true,
      score: 9,
      headline: "Đúng ý & đủ ngữ pháp trọng tâm! (9/10)",
      details: "Câu của bạn hơi khác câu mẫu một chút nhưng đã đủ toàn bộ từ khóa và cấu trúc bài. Hãy đối chiếu thêm đáp án chuẩn bên dưới.",
      missingTokens: []
    };
  }

  const pct = Math.round(bestSim * 100);
  const score = Math.max(1, Math.min(7, Math.round(bestSim * 8) - (missingTokens.length > 0 ? 1 : 0)));
  let details = "";
  if (missingTokens.length > 0) {
    details = `Chưa thấy hoặc sai cụm trọng tâm: ${missingTokens.map(t => `「${t}」`).join(", ")}. `;
  }
  details += `Độ khớp với đáp án mẫu: ${pct}%. Bạn có thể sửa lại, bấm "Chấm sâu bằng AI" nếu diễn đạt cách khác, hoặc đưa xuống cuối hàng chờ để quay lại ôn sau.`;

  return {
    mode: "offline",
    passed: false,
    score,
    headline: missingTokens.length === 0 ? "Gần đúng rồi — hãy kiểm tra lại trợ từ / chia đuôi!" : "Chưa khớp đủ từ vựng / ngữ pháp mục tiêu",
    details,
    missingTokens
  };
}

async function gradeCuratedWithAI(q, userRaw) {
  const apiKey = typeof getGeminiApiKey === "function" ? getGeminiApiKey() : "";
  if (!apiKey) {
    cdState.showKeyBox = true;
    renderCuratedDrill();
    if (typeof showToast === "function") showToast("Hãy dán Gemini API Key ở thanh trên để dùng Chấm sâu bằng AI.", "warning");
    return;
  }
  if (typeof callGeminiWithFallback !== "function" || typeof buildDrillGraderPayload !== "function") {
    if (typeof showToast === "function") showToast("Module AI chưa sẵn sàng.", "error");
    return;
  }

  cdState.isGradingAi = true;
  renderCuratedDrill();

  try {
    const scopeData = typeof getDrillScopeItems === "function"
      ? getDrillScopeItems(String(q.lessonId), false)
      : { grammars: [], vocabs: [] };
    const selectedG = new Set(q.grammarUids || []);
    const selectedV = new Set(q.vocabUids || []);
    const challenge = {
      taskType: "vi_to_jp",
      vi: q.vi,
      targetGrammarUid: (q.grammarUids && q.grammarUids[0]) || "",
      targetGrammarLabel: q.grammarLabel || "",
      targetVocabWords: (q.keyTokens || []).map(g => g[0]),
      referenceJp: q.jp
    };
    const payload = buildDrillGraderPayload({
      scopeData,
      selectedGrammarUids: selectedG,
      selectedVocabUids: selectedV,
      challenge,
      userJpText: userRaw
    });
    const res = await callGeminiWithFallback(payload, apiKey);
    const fb = typeof parseGeminiJsonSafe === "function" ? parseGeminiJsonSafe(res.text) : null;
    if (!fb || typeof fb.score === "undefined") {
      throw new Error("Phản hồi AI không đúng định dạng chấm điểm.");
    }
    const errs = Array.isArray(fb.errors) ? fb.errors.filter(Boolean) : [];
    const passed = (typeof fb.passed === "boolean" ? fb.passed : Number(fb.score) >= 7) && Number(fb.score) >= 7 && errs.length === 0;
    const detailParts = [];
    if (fb.grammarCheck) detailParts.push(fb.grammarCheck);
    if (errs.length) detailParts.push("Lỗi cần sửa: " + errs.join("; "));
    if (fb.explanationVi) detailParts.push(fb.explanationVi);
    const detailsText = detailParts.join(" — ") || fb.feedback || fb.comment || fb.explanation || "Đã chấm xong bằng Gemini AI.";

    cdState.lastResult = {
      mode: "ai",
      passed,
      score: Number(fb.score) || (passed ? 8 : 5),
      headline: passed ? `AI xác nhận ĐẠT (${fb.score}/10)` : `AI chấm chưa đạt (${fb.score}/10)`,
      details: detailsText,
      aiCorrected: fb.suggestedAnswer || fb.correctedJp || fb.sampleJp || "",
      missingTokens: [],
      model: res.model || "Gemini"
    };
    if (passed) {
      cdMarkQuestionPassed(q.id);
    } else {
      cdState.wrongIds.add(q.id);
    }
    cdSaveProgress();
  } catch (err) {
    if (typeof showToast === "function") showToast(`Lỗi chấm AI: ${err.message || err}`, "error");
  } finally {
    cdState.isGradingAi = false;
    renderCuratedDrill();
  }
}

/* ============================================================
   2. FLASHCARD-STYLE RETRY QUEUE, FILTERING & NAVIGATION
   ============================================================ */
function cdMarkQuestionPassed(qid) {
  cdState.completedIds.add(qid);
  cdState.wrongIds.delete(qid);
  cdState.revealAnswer = true;
  if (cdState.retryMode) {
    // Keep qid at head until user clicks "Câu tiếp theo" or removes it on advance
    cdState.retryDoneCount = Math.max(cdState.retryDoneCount, cdState.retryTotalStart - cdState.retryQueue.filter(id => cdState.wrongIds.has(id)).length);
  }
  cdSaveProgress();
}

function cdStartRetryLoop(lessonOnly = false) {
  const bank = typeof CURATED_DRILL_BANK !== "undefined" ? CURATED_DRILL_BANK : [];
  let ids = bank
    .filter(q => cdState.wrongIds.has(q.id) && (!lessonOnly || cdState.filterLesson === "all" || String(q.lessonId) === String(cdState.filterLesson)))
    .map(q => q.id);
  if (!ids.length && lessonOnly) {
    ids = bank.filter(q => cdState.wrongIds.has(q.id)).map(q => q.id);
  }
  if (!ids.length) {
    if (typeof showToast === "function") showToast("Tuyệt vời! Bạn hiện không có câu nào bị đánh dấu sai/cần ôn lại.", "success");
    return;
  }
  cdState.retryMode = true;
  cdState.retryQueue = [...ids];
  cdState.retryTotalStart = ids.length;
  cdState.retryDoneCount = 0;
  cdState.currentId = ids[0];
  cdState.lastInput = "";
  cdState.lastResult = null;
  cdState.revealAnswer = false;
  renderCuratedDrill();
}

function cdExitRetryLoop() {
  cdState.retryMode = false;
  cdState.retryQueue = [];
  cdState.lastInput = "";
  cdState.lastResult = null;
  cdState.revealAnswer = false;
  renderCuratedDrill();
}

function cdRequeueCurrentAndNext(q) {
  if (!q) return;
  cdState.wrongIds.add(q.id);
  cdState.completedIds.delete(q.id);

  if (cdState.retryMode) {
    // Move current question to the back of retryQueue (just like Flashcard!)
    const rest = cdState.retryQueue.filter(id => id !== q.id);
    rest.push(q.id);
    cdState.retryQueue = rest;
    cdState.currentId = cdState.retryQueue[0];
    cdState.lastInput = "";
    cdState.lastResult = null;
    cdState.revealAnswer = false;
    cdSaveProgress();
    if (typeof showToast === "function") showToast(`Đã đưa câu ${q.id} xuống cuối hàng chờ ôn lại (còn ${cdState.retryQueue.length} câu).`, "info");
    renderCuratedDrill();
    const inp = document.getElementById("cdAnswerInput");
    if (inp) inp.focus();
    return;
  }

  // Normal mode: also push to end of active sessionQueue so it loops back automatically later!
  const filtered = cdGetFilteredQuestions();
  const baseIds = filtered.map(x => x.id);
  const idx = baseIds.indexOf(q.id);
  if (baseIds.length > 1 && idx >= 0) {
    const nextOrder = [...baseIds.slice(0, idx), ...baseIds.slice(idx + 1), q.id];
    cdState.sessionQueue = nextOrder;
    cdState.currentId = nextOrder[Math.min(idx, nextOrder.length - 1)];
  }
  cdState.lastInput = "";
  cdState.lastResult = null;
  cdState.revealAnswer = false;
  cdSaveProgress();
  if (typeof showToast === "function") showToast(`Đã đánh dấu ★ ${q.id} & đưa về cuối danh sách để tự quay lại sau!`, "info");
  renderCuratedDrill();
  const inp = document.getElementById("cdAnswerInput");
  if (inp) inp.focus();
}

function cdAdvanceRetryAfterPass(qid) {
  cdState.retryQueue = cdState.retryQueue.filter(id => id !== qid);
  cdState.lastInput = "";
  cdState.lastResult = null;
  cdState.revealAnswer = false;
  if (cdState.retryQueue.length > 0) {
    cdState.currentId = cdState.retryQueue[0];
  }
  cdSaveProgress();
  renderCuratedDrill();
  const inp = document.getElementById("cdAnswerInput");
  if (inp) inp.focus();
}

function cdGetFilteredQuestions() {
  const bank = typeof CURATED_DRILL_BANK !== "undefined" ? CURATED_DRILL_BANK : [];
  if (cdState.retryMode) {
    const byId = new Map(bank.map(q => [q.id, q]));
    return cdState.retryQueue.map(id => byId.get(id)).filter(Boolean);
  }

  let list = bank.filter(q => {
    if (cdState.filterLesson !== "all" && String(q.lessonId) !== String(cdState.filterLesson)) return false;
    if (cdState.filterGrammar !== "all" && !(q.grammarUids || []).includes(cdState.filterGrammar)) return false;
    if (cdState.filterStatus === "todo" && cdState.completedIds.has(q.id)) return false;
    if (cdState.filterStatus === "done" && !cdState.completedIds.has(q.id)) return false;
    if (cdState.filterStatus === "wrong" && !cdState.wrongIds.has(q.id)) return false;
    return true;
  });

  if (cdState.orderMode === "shuffle") {
    const idSet = new Set(list.map(x => x.id));
    const kept = cdState.shuffledIds.filter(id => idSet.has(id));
    const missing = list.map(x => x.id).filter(id => !kept.includes(id));
    if (missing.length) {
      for (let i = missing.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [missing[i], missing[j]] = [missing[j], missing[i]];
      }
      cdState.shuffledIds = [...kept, ...missing];
    }
    const orderIdx = new Map(cdState.shuffledIds.map((id, i) => [id, i]));
    list = [...list].sort((a, b) => (orderIdx.get(a.id) ?? 9999) - (orderIdx.get(b.id) ?? 9999));
  } else if (cdState.sessionQueue.length > 0) {
    // Apply requeue ordering within current filtered set
    const idSet = new Set(list.map(x => x.id));
    const ordered = cdState.sessionQueue.filter(id => idSet.has(id));
    if (ordered.length === list.length) {
      const idxMap = new Map(ordered.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (idxMap.get(a.id) ?? 9999) - (idxMap.get(b.id) ?? 9999));
    }
  }
  return list;
}

function cdGetGrammarOptionsForLesson(lessonFilter) {
  if (typeof LESSONS === "undefined") return [];
  const lids = lessonFilter === "all" ? [4, 5, 6, 7] : [Number(lessonFilter)];
  const opts = [];
  lids.forEach(lid => {
    const L = LESSONS.find(x => x.id === lid);
    if (!L) return;
    (L.grammar || []).forEach((g, idx) => {
      const uid = `L${lid}-g${idx}`;
      const count = (CURATED_DRILL_BANK || []).filter(q => (q.grammarUids || []).includes(uid)).length;
      opts.push({ uid, lid, label: `Bài ${lid}: ${g.pattern} (${count} câu)` });
    });
  });
  return opts;
}

function cdResolveVocabHints(q) {
  if (typeof LESSONS === "undefined") return [];
  const L = LESSONS.find(x => x.id === q.lessonId);
  if (!L) return [];
  return (q.vocabUids || []).map(uid => {
    const m = uid.match(/^L\d+-v(\d+)$/);
    if (!m) return null;
    const v = L.vocab[Number(m[1])];
    return v ? { jp: v.jp, reading: v.reading, vi: v.vi } : null;
  }).filter(Boolean);
}

/* ============================================================
   3. MAIN TAB RENDERER
   ============================================================ */
function renderCuratedDrill() {
  if (typeof setActiveNav === "function") setActiveNav("curated-drill");
  const main = document.getElementById("main");
  if (!main) return;

  const bank = typeof CURATED_DRILL_BANK !== "undefined" ? CURATED_DRILL_BANK : [];
  const filtered = cdGetFilteredQuestions();

  let activeIdx = filtered.findIndex(q => q.id === cdState.currentId);
  if (activeIdx === -1 && filtered.length > 0) {
    const firstTodo = cdState.retryMode ? 0 : filtered.findIndex(q => !cdState.completedIds.has(q.id));
    activeIdx = firstTodo >= 0 ? firstTodo : 0;
    cdState.currentId = filtered[activeIdx].id;
    cdState.lastInput = "";
    cdState.lastResult = null;
    cdState.revealAnswer = false;
  }
  const activeQ = activeIdx >= 0 ? filtered[activeIdx] : null;

  const totalDone = bank.filter(q => cdState.completedIds.has(q.id)).length;
  const totalWrong = bank.filter(q => cdState.wrongIds.has(q.id)).length;
  const totalPct = bank.length ? Math.round((totalDone / bank.length) * 100) : 0;
  const lessonCounts = [4, 5, 6, 7].map(lid => {
    const all = bank.filter(q => q.lessonId === lid);
    const done = all.filter(q => cdState.completedIds.has(q.id)).length;
    return { lid, total: all.length, done };
  });

  const grammarOpts = cdGetGrammarOptionsForLesson(cdState.filterLesson);
  const hasApiKey = !!(typeof getGeminiApiKey === "function" && getGeminiApiKey());
  const vocabHints = activeQ ? cdResolveVocabHints(activeQ) : [];
  const isFlagged = activeQ ? cdState.wrongIds.has(activeQ.id) : false;

  main.innerHTML = `
    <div class="page">
      <div class="card cd-hero-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="badge badge-info">Bộ đề chuẩn A–Z • 120 câu</span>
              <span class="badge badge-ok">Phủ 100% 326 Từ vựng &amp; 35 Ngữ pháp (Bài 4–7)</span>
            </div>
            <h2 style="margin:4px 0 6px;">Ôn Dịch Tổng Hợp (Việt → Nhật)</h2>
            <p class="text-muted" style="margin:0; font-size:0.9rem;">
              Bộ 120 câu biên soạn sẵn bám sát giáo trình JPD123 Bài 4–7. Chấm <strong>offline tức thì</strong> + nút <strong>Chấm sâu bằng AI</strong> + <strong>Vòng lặp ôn lại câu sai</strong> giống Flashcard.
            </p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn btn-xs ${totalWrong > 0 ? "btn-warn" : "btn-secondary"} cd-retry-launch-btn" id="cdRetryLoopBtn" title="Mở vòng lặp ôn lại các câu sai / đã đánh dấu giống Flashcard">
              ★ Ôn lại câu sai (${totalWrong})
            </button>
            <button type="button" class="btn btn-xs ${hasApiKey ? "btn-secondary" : "btn-primary"}" id="cdToggleKeyBtn">
              ${hasApiKey ? "Gemini AI: Đã kết nối" : "Gắn Gemini Key (tùy chọn)"}
            </button>
            <button type="button" class="btn btn-xs btn-secondary" id="cdResetBtn" title="Xóa tiến độ bộ 120 câu">Reset tiến độ</button>
          </div>
        </div>

        ${cdState.showKeyBox ? `
          <div class="cd-key-box">
            <div style="font-size:0.85rem; font-weight:600; margin-bottom:6px;">Gemini API Key (dùng chung với Speaking AI &amp; AI Ôn tập — không bắt buộc cho chấm offline)</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <input type="password" id="cdKeyInput" class="cd-input" style="flex:1; min-width:220px;" placeholder="Dán khóa AIza... của bạn" value="${cdEsc(typeof getGeminiApiKey === "function" ? getGeminiApiKey() : "")}" />
              <button type="button" class="btn btn-sm btn-primary" id="cdSaveKeyBtn">Lưu Key</button>
              <button type="button" class="btn btn-sm btn-secondary" id="cdCloseKeyBtn">Đóng</button>
            </div>
          </div>
        ` : ""}

        <div class="cd-progress-wrap">
          <div style="display:flex; justify-content:space-between; font-size:0.86rem; margin-bottom:6px; flex-wrap:wrap; gap:6px;">
            <span>Tiến độ hoàn thành: <strong>${totalDone}/${bank.length} câu (${totalPct}%)</strong>${totalWrong > 0 ? ` • <strong style="color:#b45309;">${totalWrong} câu cần ôn lại</strong>` : ""}</span>
            <span class="text-muted">${lessonCounts.map(c => `Bài ${c.lid}: ${c.done}/${c.total}`).join(" • ")}</span>
          </div>
          <div class="progress-bar" style="height:10px;"><div style="width:${totalPct}%; height:100%; background:linear-gradient(90deg,#0284c7,#16a34a); border-radius:999px; transition:width 0.25s;"></div></div>
        </div>
      </div>

      ${cdState.retryMode ? `
        <div class="card cd-retry-banner">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <strong style="color:#92400e; font-size:0.96rem;">Chế độ Vòng lặp Ôn lại câu sai (Kiểu Flashcard)</strong>
              <div style="font-size:0.85rem; color:#78350f; margin-top:2px;">
                Còn lại <strong>${cdState.retryQueue.length} câu</strong> trong hàng chờ. Làm đúng để xóa khỏi hàng chờ; làm sai hoặc bấm <em>"Chưa thuộc"</em> câu sẽ tự động quay lại sau!
              </div>
            </div>
            <button type="button" class="btn btn-xs btn-secondary" id="cdExitRetryBtn">← Thoát chế độ ôn lại</button>
          </div>
        </div>
      ` : `
        <!-- Filter Bar -->
        <div class="card cd-filter-card">
          <div class="cd-filter-row">
            <div class="cd-pill-group">
              ${[["all", `Tất cả (${bank.length})`], ...lessonCounts.map(c => [String(c.lid), `Bài ${c.lid} (${c.done}/${c.total})`])].map(([val, lbl]) => `
                <button type="button" class="btn btn-xs ${cdState.filterLesson === val ? "btn-primary" : "btn-secondary"} cd-lesson-btn" data-lesson="${val}">${lbl}</button>
              `).join("")}
            </div>

            <div class="cd-filter-controls">
              <select id="cdGrammarSelect" class="cd-select" title="Lọc theo mẫu ngữ pháp">
                <option value="all">Tất cả mẫu ngữ pháp (${grammarOpts.length})</option>
                ${grammarOpts.map(o => `<option value="${o.uid}" ${cdState.filterGrammar === o.uid ? "selected" : ""}>${cdEsc(o.label)}</option>`).join("")}
              </select>

              <select id="cdStatusSelect" class="cd-select" title="Lọc theo trạng thái">
                <option value="all" ${cdState.filterStatus === "all" ? "selected" : ""}>Mọi trạng thái</option>
                <option value="todo" ${cdState.filterStatus === "todo" ? "selected" : ""}>Chưa hoàn thành</option>
                <option value="wrong" ${cdState.filterStatus === "wrong" ? "selected" : ""}>★ Đánh dấu / Sai (${totalWrong})</option>
                <option value="done" ${cdState.filterStatus === "done" ? "selected" : ""}>Đã xong (${totalDone})</option>
              </select>

              <button type="button" class="btn btn-xs ${cdState.orderMode === "shuffle" ? "btn-primary" : "btn-secondary"}" id="cdOrderBtn" title="Đổi thứ tự câu hỏi">
                ${cdState.orderMode === "shuffle" ? "Đang xáo trộn" : "Tuần tự A–Z"}
              </button>
            </div>
          </div>

          <details class="cd-nav-details">
            <summary>Mở bản đồ chọn nhanh câu hỏi (${filtered.length} câu đang lọc)</summary>
            <div class="cd-q-grid">
              ${filtered.map((q, idx) => {
                const isDone = cdState.completedIds.has(q.id);
                const isWrong = cdState.wrongIds.has(q.id);
                const isCur = activeQ && q.id === activeQ.id;
                const cls = isCur ? "is-active" : (isWrong ? "is-wrong" : (isDone ? "is-done" : ""));
                return `<button type="button" class="cd-q-pill ${cls}" data-qid="${q.id}" title="${q.id}: ${cdEsc(q.vi)}">${idx + 1}</button>`;
              }).join("")}
            </div>
          </details>
        </div>
      `}

      <!-- Active Drill Card -->
      ${activeQ ? `
        <div class="card cd-question-card ${isFlagged ? "cd-card-flagged" : ""}">
          <div class="cd-q-meta">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="badge badge-info" style="font-size:0.82rem;">${cdState.retryMode ? `Hàng chờ: Còn ${filtered.length} câu` : `Câu ${activeIdx + 1} / ${filtered.length}`}</span>
              <span class="badge" style="background:#f1f5f9; color:#334155;">${activeQ.id} • Bài ${activeQ.lessonId}</span>
              ${cdState.completedIds.has(activeQ.id) ? `<span class="badge badge-ok">Đã hoàn thành</span>` : ""}
              ${isFlagged ? `<span class="badge badge-warn">★ Cần ôn lại</span>` : ""}
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-xs ${isFlagged ? "btn-warn" : "btn-secondary"} cd-flag-btn" id="cdFlagBtn" title="Đánh dấu để quay lại ôn sau">
                ${isFlagged ? "★ Đã đánh dấu ôn lại" : "☆ Đánh dấu ôn lại"}
              </button>
              ${!cdState.retryMode ? `
                <button type="button" class="btn btn-xs btn-secondary" id="cdPrevBtn" ${activeIdx <= 0 ? "disabled" : ""}>← Câu trước</button>
                <button type="button" class="btn btn-xs btn-secondary" id="cdNextBtn" ${activeIdx >= filtered.length - 1 ? "disabled" : ""}>Câu sau →</button>
              ` : ""}
            </div>
          </div>

          <div class="cd-grammar-tag">${cdEsc(activeQ.grammarLabel)}</div>

          <div class="cd-vi-prompt">${cdEsc(activeQ.vi)}</div>

          <details class="cd-hint-box">
            <summary>Gợi ý từ vựng mục tiêu (${vocabHints.length} từ)</summary>
            <div class="cd-hint-chips">
              ${vocabHints.map(v => `<span class="cd-vocab-chip"><strong class="jp">${cdEsc(v.jp)}</strong>${v.reading && v.reading !== v.jp ? ` <span class="jp text-muted">(${cdEsc(v.reading)})</span>` : ""}: ${cdEsc(v.vi)}</span>`).join("")}
            </div>
          </details>

          <div class="cd-input-area">
            <textarea id="cdAnswerInput" class="cd-textarea jp" rows="3" placeholder="Gõ câu tiếng Nhật của bạn tại đây (chấp nhận Kanji, Hiragana hoặc pha trộn)... Bấm Enter để chấm ngay.">${cdEsc(cdState.lastInput)}</textarea>
            <div class="cd-action-bar">
              <button type="button" class="btn btn-primary" id="cdGradeOfflineBtn" ${cdState.isGradingAi ? "disabled" : ""}>Chấm ngay (Offline)</button>
              <button type="button" class="btn btn-secondary" id="cdGradeAiBtn" ${cdState.isGradingAi ? "disabled" : ""}>
                ${cdState.isGradingAi ? "Đang chấm bằng AI..." : "Chấm sâu bằng Gemini AI"}
              </button>
              <button type="button" class="btn btn-secondary" id="cdRevealBtn">
                ${cdState.revealAnswer ? "Ẩn đáp án" : "Xem đáp án chuẩn"}
              </button>
              <button type="button" class="btn btn-secondary cd-requeue-btn" id="cdRequeueBtn" title="Lưu vào danh sách sai và đưa xuống cuối hàng chờ giống Flashcard">
                ↻ Chưa thuộc (Quay lại sau)
              </button>
              ${cdState.lastResult && cdState.lastResult.passed && (cdState.retryMode || activeIdx < filtered.length - 1) ? `
                <button type="button" class="btn btn-done" id="cdContinueBtn" style="margin-left:auto;">
                  ${cdState.retryMode ? (cdState.retryQueue.length <= 1 ? "Hoàn thành vòng lặp ✓" : "Câu ôn lại tiếp theo →") : "Câu tiếp theo →"}
                </button>
              ` : ""}
            </div>
          </div>

          ${cdState.lastResult ? `
            <div class="cd-feedback ${cdState.lastResult.passed ? "is-pass" : "is-fail"}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <strong>${cdEsc(cdState.lastResult.headline)}</strong>
                <span class="badge ${cdState.lastResult.passed ? "badge-ok" : "badge-warn"}">
                  ${cdState.lastResult.mode === "ai" ? `Gemini AI (${cdEsc(cdState.lastResult.model || "")})` : "Chấm Offline tức thì"}
                </span>
              </div>
              <div style="font-size:0.92rem; line-height:1.55;">${cdEsc(cdState.lastResult.details)}</div>
              ${cdState.lastResult.aiCorrected ? `
                <div style="margin-top:8px; padding:8px 10px; background:rgba(255,255,255,0.7); border-radius:6px;">
                  <span style="font-size:0.82rem; font-weight:600; color:#0369a1;">Gợi ý sửa từ AI:</span>
                  <div class="jp" style="font-size:1rem; font-weight:600; margin-top:2px;">${cdEsc(cdState.lastResult.aiCorrected)}</div>
                </div>
              ` : ""}
              ${!cdState.lastResult.passed ? `
                <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-xs btn-warn" id="cdRequeueFailBtn">↻ Lưu câu sai &amp; Quay lại sau (Flashcard)</button>
                  <button type="button" class="btn btn-xs btn-secondary" id="cdMarkUnderstoodBtn">Đánh dấu đã hiểu &amp; Qua câu</button>
                </div>
              ` : ""}
            </div>
          ` : ""}

          ${cdState.revealAnswer ? `
            <div class="cd-reference-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <span style="font-size:0.82rem; font-weight:700; color:#15803d; text-transform:uppercase;">Đáp án chuẩn giáo trình</span>
                ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(activeQ.jp, activeQ.kana) : ""}
              </div>
              <div class="jp" style="font-size:1.12rem; font-weight:600; color:#0f172a; line-height:1.65;">${cdEsc(activeQ.jp)}</div>
              ${activeQ.kana && activeQ.kana !== activeQ.jp ? `
                <div class="jp text-muted" style="font-size:0.95rem; margin-top:4px; line-height:1.55;">${cdEsc(activeQ.kana)}</div>
              ` : ""}
              ${activeQ.note ? `
                <div style="margin-top:8px; font-size:0.86rem; color:#334155; border-top:1px dashed #cbd5e1; padding-top:8px;">
                  <strong>Ghi chú ngữ pháp:</strong> ${cdEsc(activeQ.note)}
                </div>
              ` : ""}
            </div>
          ` : ""}
        </div>
      ` : `
        <div class="card" style="text-align:center; padding:32px;">
          <h3 style="margin-bottom:8px;">${cdState.retryMode ? "Xuất sắc! Bạn đã chinh phục sạch toàn bộ câu sai!" : "Không có câu hỏi nào trong bộ lọc này!"}</h3>
          <p class="text-muted">${cdState.retryMode ? "Tất cả các câu đánh dấu trước đó đều đã được bạn trả lời đúng và gỡ khỏi danh sách ôn lại." : "Bạn đã hoàn thành hết hoặc chưa có câu nào ở trạng thái đã chọn."}</p>
          <button type="button" class="btn btn-primary" id="cdClearFilterBtn" style="margin-top:12px;">Quay về danh sách 120 câu</button>
        </div>
      `}
    </div>
  `;

  cdBindEvents(filtered, activeIdx, activeQ);
}

function cdGoToQuestion(qid) {
  cdState.currentId = qid;
  cdState.lastInput = "";
  cdState.lastResult = null;
  cdState.revealAnswer = false;
  cdSaveProgress();
  renderCuratedDrill();
  const inp = document.getElementById("cdAnswerInput");
  if (inp) inp.focus();
}

function cdBindEvents(filtered, activeIdx, activeQ) {
  const retryLaunchBtn = document.getElementById("cdRetryLoopBtn");
  if (retryLaunchBtn) retryLaunchBtn.onclick = () => cdStartRetryLoop(false);

  const exitRetryBtn = document.getElementById("cdExitRetryBtn");
  if (exitRetryBtn) exitRetryBtn.onclick = cdExitRetryLoop;

  const toggleKeyBtn = document.getElementById("cdToggleKeyBtn");
  if (toggleKeyBtn) toggleKeyBtn.onclick = () => { cdState.showKeyBox = !cdState.showKeyBox; renderCuratedDrill(); };

  const closeKeyBtn = document.getElementById("cdCloseKeyBtn");
  if (closeKeyBtn) closeKeyBtn.onclick = () => { cdState.showKeyBox = false; renderCuratedDrill(); };

  const saveKeyBtn = document.getElementById("cdSaveKeyBtn");
  if (saveKeyBtn) {
    saveKeyBtn.onclick = () => {
      const val = (document.getElementById("cdKeyInput")?.value || "").trim();
      if (typeof setGeminiApiKey === "function") setGeminiApiKey(val);
      else if (val) localStorage.setItem("jpd123_gemini_key", val);
      else localStorage.removeItem("jpd123_gemini_key");
      try { localStorage.removeItem("jpd123_gemini_api_key"); } catch (_) {}
      cdState.showKeyBox = false;
      if (typeof showToast === "function") showToast(val ? "Đã lưu Gemini API Key!" : "Đã xóa API Key.", "success");
      renderCuratedDrill();
    };
  }

  const resetBtn = document.getElementById("cdResetBtn");
  if (resetBtn) {
    resetBtn.onclick = () => {
      cdState.completedIds.clear();
      cdState.wrongIds.clear();
      cdState.retryMode = false;
      cdState.retryQueue = [];
      cdState.sessionQueue = [];
      cdState.lastInput = "";
      cdState.lastResult = null;
      cdState.revealAnswer = false;
      cdState.currentId = "L4-01";
      cdSaveProgress();
      if (typeof showToast === "function") showToast("Đã reset tiến độ bộ 120 câu.", "info");
      renderCuratedDrill();
    };
  }

  document.querySelectorAll(".cd-lesson-btn").forEach(btn => {
    btn.onclick = () => {
      cdState.filterLesson = btn.dataset.lesson;
      cdState.filterGrammar = "all";
      cdState.sessionQueue = [];
      cdState.lastInput = "";
      cdState.lastResult = null;
      cdState.revealAnswer = false;
      cdSaveProgress();
      renderCuratedDrill();
    };
  });

  const gSel = document.getElementById("cdGrammarSelect");
  if (gSel) {
    gSel.onchange = () => {
      cdState.filterGrammar = gSel.value;
      cdState.sessionQueue = [];
      cdState.lastInput = "";
      cdState.lastResult = null;
      cdState.revealAnswer = false;
      cdSaveProgress();
      renderCuratedDrill();
    };
  }

  const sSel = document.getElementById("cdStatusSelect");
  if (sSel) {
    sSel.onchange = () => {
      cdState.filterStatus = sSel.value;
      cdState.sessionQueue = [];
      cdState.lastInput = "";
      cdState.lastResult = null;
      cdState.revealAnswer = false;
      cdSaveProgress();
      renderCuratedDrill();
    };
  }

  const orderBtn = document.getElementById("cdOrderBtn");
  if (orderBtn) {
    orderBtn.onclick = () => {
      if (cdState.orderMode === "seq") {
        cdState.orderMode = "shuffle";
        cdState.shuffledIds = [];
      } else {
        cdState.orderMode = "seq";
      }
      cdState.sessionQueue = [];
      cdSaveProgress();
      renderCuratedDrill();
    };
  }

  document.querySelectorAll(".cd-q-pill").forEach(btn => {
    btn.onclick = () => cdGoToQuestion(btn.dataset.qid);
  });

  const clearBtn = document.getElementById("cdClearFilterBtn");
  if (clearBtn) {
    clearBtn.onclick = () => {
      cdState.retryMode = false;
      cdState.retryQueue = [];
      cdState.filterLesson = "all";
      cdState.filterGrammar = "all";
      cdState.filterStatus = "all";
      cdState.sessionQueue = [];
      cdSaveProgress();
      renderCuratedDrill();
    };
  }

  if (!activeQ) return;

  const flagBtn = document.getElementById("cdFlagBtn");
  if (flagBtn) {
    flagBtn.onclick = () => {
      if (cdState.wrongIds.has(activeQ.id)) {
        cdState.wrongIds.delete(activeQ.id);
        if (typeof showToast === "function") showToast(`Đã bỏ đánh dấu câu ${activeQ.id}.`, "info");
      } else {
        cdState.wrongIds.add(activeQ.id);
        if (typeof showToast === "function") showToast(`Đã đánh dấu ★ câu ${activeQ.id} vào danh sách ôn lại!`, "info");
      }
      cdSaveProgress();
      renderCuratedDrill();
    };
  }

  const prevBtn = document.getElementById("cdPrevBtn");
  if (prevBtn && activeIdx > 0) prevBtn.onclick = () => cdGoToQuestion(filtered[activeIdx - 1].id);

  const nextBtn = document.getElementById("cdNextBtn");
  if (nextBtn && activeIdx < filtered.length - 1) nextBtn.onclick = () => cdGoToQuestion(filtered[activeIdx + 1].id);

  const contBtn = document.getElementById("cdContinueBtn");
  if (contBtn) {
    contBtn.onclick = () => {
      if (cdState.retryMode) {
        cdAdvanceRetryAfterPass(activeQ.id);
      } else if (activeIdx < filtered.length - 1) {
        cdGoToQuestion(filtered[activeIdx + 1].id);
      }
    };
  }

  const requeueBtn = document.getElementById("cdRequeueBtn");
  if (requeueBtn) requeueBtn.onclick = () => cdRequeueCurrentAndNext(activeQ);

  const requeueFailBtn = document.getElementById("cdRequeueFailBtn");
  if (requeueFailBtn) requeueFailBtn.onclick = () => cdRequeueCurrentAndNext(activeQ);

  const inputEl = document.getElementById("cdAnswerInput");
  const runOfflineGrade = () => {
    const val = (inputEl ? inputEl.value : cdState.lastInput).trim();
    cdState.lastInput = val;
    const res = gradeCuratedOffline(activeQ, val);
    cdState.lastResult = res;
    if (res.passed) {
      cdMarkQuestionPassed(activeQ.id);
    } else if (val) {
      cdState.wrongIds.add(activeQ.id);
      cdSaveProgress();
    }
    renderCuratedDrill();
  };

  if (inputEl) {
    inputEl.oninput = () => { cdState.lastInput = inputEl.value; };
    inputEl.onkeydown = (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (cdState.lastResult && cdState.lastResult.passed) {
          if (cdState.retryMode) cdAdvanceRetryAfterPass(activeQ.id);
          else if (activeIdx < filtered.length - 1) cdGoToQuestion(filtered[activeIdx + 1].id);
        } else {
          runOfflineGrade();
        }
      }
    };
  }

  const offlineBtn = document.getElementById("cdGradeOfflineBtn");
  if (offlineBtn) offlineBtn.onclick = runOfflineGrade;

  const aiBtn = document.getElementById("cdGradeAiBtn");
  if (aiBtn) {
    aiBtn.onclick = () => {
      const val = (inputEl ? inputEl.value : cdState.lastInput).trim();
      cdState.lastInput = val;
      if (!val) {
        if (typeof showToast === "function") showToast("Hãy gõ câu tiếng Nhật trước khi bấm Chấm AI.", "warning");
        return;
      }
      gradeCuratedWithAI(activeQ, val);
    };
  }

  const revealBtn = document.getElementById("cdRevealBtn");
  if (revealBtn) {
    revealBtn.onclick = () => {
      cdState.revealAnswer = !cdState.revealAnswer;
      renderCuratedDrill();
    };
  }

  const understoodBtn = document.getElementById("cdMarkUnderstoodBtn");
  if (understoodBtn) {
    understoodBtn.onclick = () => {
      cdMarkQuestionPassed(activeQ.id);
      if (cdState.retryMode) {
        cdAdvanceRetryAfterPass(activeQ.id);
      } else if (activeIdx < filtered.length - 1) {
        cdGoToQuestion(filtered[activeIdx + 1].id);
      } else {
        renderCuratedDrill();
      }
    };
  }
}

if (typeof localStorage !== "undefined") {
  cdLoadProgress();
}
