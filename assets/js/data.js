/* ============================================================
   data.js — JPD123 Study Hub (Chuẩn Syllabus FPT University ID 14470)
   - Bài 4–7: Giáo trình Dekiru Nihongo Sơ cấp 1 (Từ vựng, Ngữ pháp, 43 Kanji)
   - Bài 1–3: Nền tảng JPD113 (Phân loại 🟢 Quan trọng -> 🟡 Nên học -> 🔴 Không cần học)
   - Lộ trình 20 Sessions (60 Tiết) chuẩn FPT + Lộ trình ôn thi 10 ngày
   - Hướng dẫn Speaking FPT (45/45/10), Đề Demo A-0/B-0 & Ngân hàng Speaking
   ============================================================ */

const SYLLABUS_INFO = {
  "id": 14470,
  "code": "JPD123",
  "name": "Elementary Japanese 1-A1.2 (Tiếng Nhật sơ cấp 1-A1.2)",
  "credits": 3,
  "prerequisite": "JPD113",
  "timeAllocation": "150 giờ (45 giờ trên lớp = 20 sessions × 135 phút + 1 giờ thi + 104 giờ tự học)",
  "decision": "1028/QĐ-ĐHFPT (21/08/2026)",
  "passCondition": "Điểm quá trình > 0 • Thi cuối kỳ >= 4/10 • Tổng điểm >= 5/10 • Không kỹ năng FE nào bị 0 • Tham dự >= 80% số giờ học",
  "materials": [
    {
      "name": "できる日本語 初級 本冊 (Giáo trình chính Dekiru quyển đỏ)",
      "author": "嶋田和子",
      "year": "2011",
      "isMain": true
    },
    {
      "name": "わたしのことばノート 初級 (Sổ từ vựng)",
      "author": "嶋田和子",
      "year": "2012",
      "isMain": false
    },
    {
      "name": "わたしの文法ノート 初級 (Sổ ngữ pháp)",
      "author": "嶋田和子",
      "year": "2011",
      "isMain": false
    },
    {
      "name": "漢字たまご 初級 (Giáo trình Kanji)",
      "author": "有山優樹 & 嶋田和子",
      "year": "2012",
      "isMain": false
    }
  ],
  "clos": [
    {
      "code": "CLO1",
      "desc": "Ghi nhớ gần 300 từ vựng, hơn 40 chữ Hán (43 chữ chính thức Bài 4–7), gần 30 cấu trúc ngữ pháp cơ bản."
    },
    {
      "code": "CLO2",
      "desc": "Vận dụng để: (1) giới thiệu quê hương; (2) nói về dự định/việc làm ngày nghỉ; (3) rủ bạn & hẹn lịch; (4) mô tả vị trí xung quanh & nhờ vả/đề xuất."
    },
    {
      "code": "CLO3",
      "desc": "Đọc hiểu được đoạn văn ngắn trình độ sơ cấp bằng tiếng Nhật."
    },
    {
      "code": "CLO4",
      "desc": "Rèn luyện kỹ năng làm việc nhóm thông qua các hoạt động role-play trên lớp."
    }
  ],
  "assessments": [
    {
      "name": "Tham gia giờ học tại giảng đường",
      "weight": "15%",
      "type": "On-going",
      "detail": "Chuyên cần (5%) + Thái độ, tích cực trên lớp (10%). Bắt buộc >= 80% số giờ."
    },
    {
      "name": "Small Test 1 (Bài 4 & 5)",
      "weight": "20%",
      "type": "On-going (Tiết 31)",
      "detail": "Trắc nghiệm 30–35 câu trong 35 phút (Từ vựng, Kanji, Ngữ pháp, Đọc hiểu Bài 4–5)."
    },
    {
      "name": "Small Test 2 (Bài 6 & 7)",
      "weight": "20%",
      "type": "On-going (Tiết 58)",
      "detail": "Trắc nghiệm 30–35 câu trong 35 phút (Từ vựng, Kanji, Ngữ pháp, Đọc hiểu Bài 6–7)."
    },
    {
      "name": "Final Exam: Phần Nói (Speaking)",
      "weight": "30%",
      "type": "Final Exam (10'/SV)",
      "detail": "Đọc 1 đoạn văn (~150 chữ, 5–7 Hán tự, 2–4 Katakana) + Trả lời 3 câu hỏi Q&A."
    },
    {
      "name": "Final Exam: Trắc nghiệm tổng hợp",
      "weight": "15%",
      "type": "Final Exam (30')",
      "detail": "30 câu trong 30 phút (Từ vựng, Ngữ pháp, Chữ Hán, Đọc hiểu Bài 4–7)."
    }
  ]
};

const FPT_SPEAKING_GUIDE = {
  "rubric": [
    {
      "part": "1. READING",
      "points": "45 / 100 điểm",
      "desc": "Đọc trôi chảy 1 đoạn văn khoảng 150 chữ (gồm Hiragana, tối thiểu 5–7 chữ Hán, 2–4 chữ Katakana). Chuẩn bị 20 giây trước khi đọc."
    },
    {
      "part": "2. Q&A (3 câu hỏi)",
      "points": "45 / 100 điểm",
      "desc": "Trả lời 3 câu hỏi ngẫu nhiên từ mã đề B: gồm 1 câu hỏi dựa vào tranh & 2 câu hỏi không có tranh. Mỗi câu hỏi tối đa 3 lần, mỗi lần suy nghĩ không quá 10 giây."
    },
    {
      "part": "3. TÁC PHONG & PHÁT ÂM",
      "points": "10 / 100 điểm",
      "desc": "Chào hỏi đầu & cuối giờ, tác phong tự tin, độ trôi chảy, phát âm chuẩn trường âm (ー) và âm ngắt (っ)."
    }
  ],
  "rules": [
    "BẮT BUỘC mang theo giấy tờ tùy thân có ảnh (CCCD, thẻ SV...) khi vào phòng thi.",
    "Vào phòng theo thứ tự gọi tên, xuất trình giấy tờ để giám thị kiểm tra.",
    "Bốc thăm ngẫu nhiên mã đề đọc (A-1, A-2...) và mã đề Q&A (B-1, B-2...). Số thứ tự đề A và B có thể KHÔNG giống nhau (ví dụ A3 và B9).",
    "Sinh viên KHÔNG được đổi đề thi. Mỗi câu hỏi được nghe tối đa 3 lần, mỗi lần không suy nghĩ quá 10 giây."
  ],
  "demo": {
    "readingCode": "Đề A – 0",
    "readingText": "わたしは 今年の8月（がつ）に ベトナムへ 行きました。ハノイで ともだちに 会いました。それから、いっしょに ゆうめいな きょうかいへ 行きました。とても きれいでした。おいしい 食べ物も たくさん 食べました。時間が ありませんでしたから、ホーチミン市へ 行きませんでした。また ホーチミン市へ 行きたいです。",
    "readingRomaji": "Watashi wa kotoshi no hachigatsu ni Betonamu e ikimashita. Hanoi de tomodachi ni aimashita. Sorekara, issho ni yuumei na kyoukai e ikimashita. Totemo kirei deshita. Oishii tabemono mo takusan tabemashita. Jikan ga arimasen deshita kara, Hoochimin-shi e ikimasen deshita. Mata Hoochimin-shi e ikitai desu.",
    "readingTranslation": "Tháng 8 năm nay tôi đã đi Việt Nam. Ở Hà Nội tôi đã gặp bạn. Sau đó, chúng tôi đã cùng nhau đi đến nhà thờ nổi tiếng. Nó rất đẹp. Tôi cũng đã ăn nhiều món ăn ngon. Vì không có thời gian nên tôi đã không đi TP. Hồ Chí Minh. Tôi muốn đi TP. Hồ Chí Minh một lần nữa.",
    "qaCode": "Q&A B – 0",
    "qaPictureHint": "Tranh gợi ý câu 1: Hà Nội ➔ Máy bay (2時間はん) ➔ Hồ Chí Minh",
    "qaQuestions": [
      {
        "q": "ハノイからホーチミンまでどのくらいですか。",
        "hint": "Nhìn tranh: Hà Nội -> Hồ Chí Minh bằng máy bay (2 tiếng rưỡi)",
        "sample": "ハノイから ホーチミンまで ひこうきで 2時間半（にじかんはん）くらいです。"
      },
      {
        "q": "今、何が欲しいですか。",
        "hint": "Bây giờ bạn muốn có cái gì nhất?",
        "sample": "今、新しいパソコンが ほしいです。勉強に とても 便利（べんり）ですから。"
      },
      {
        "q": "春と夏とどちらが好きですか。",
        "hint": "Giữa mùa xuân và mùa hè bạn thích mùa nào hơn?",
        "sample": "春のほうが 好きです。春は 暖かいですから。"
      }
    ]
  },
  "referenceQuestions": {
    "4": [
      {
        "q": "〜から〜までどのくらいですか。",
        "sample": "ハノイから ホーチミンまで 2時間くらいです。"
      },
      {
        "q": "〜から〜まで〜でどのくらいですか。",
        "sample": "うちから 学校まで バイクで 20分くらいです。"
      },
      {
        "q": "〜はどんなところ／まち／大学／国／人ですか。",
        "sample": "FPT大学は 新しくて、きれいな 大学です。"
      },
      {
        "q": "〜さんのまちはどんなところですか。",
        "sample": "私のまちは にぎやかな ところです。そして、食べ物が おいしいです。"
      },
      {
        "q": "〜はどうですか。",
        "sample": "とても いいですよ。人が 親切です。"
      },
      {
        "q": "〜さんのまちはにぎやかですか。",
        "sample": "はい、とても にぎやかです。人が 多いです。"
      },
      {
        "q": "〜さんのまちは大きいですか。",
        "sample": "いいえ、あまり 大きくないですが、きれいです。"
      },
      {
        "q": "〜さんのまちにきょうかい／おてら／やまがありますか。",
        "sample": "はい、大きい おてらが あります。"
      },
      {
        "q": "〜は〜月／はる、どうですか／あついですか。",
        "sample": "8月は とても 暑いです。そして、雨が 多いです。"
      }
    ],
    "5": [
      {
        "q": "きのう／せんしゅう、〜さんは何をしましたか。",
        "sample": "きのう、うちで 日本語を 勉強しました。それから、ゲームを しました。"
      },
      {
        "q": "きのうどこかへ行きましたか。",
        "sample": "はい、ともだちと スーパーへ 行きました。／いいえ、どこへも 行きませんでした。"
      },
      {
        "q": "せんしゅう、〜さんはだれと〜Vましたか。",
        "sample": "せんしゅう、かぞくと レストランで 食事を しました。"
      },
      {
        "q": "〜さんはきのうどうして学校へ行きませんでしたか。",
        "sample": "きのう、風邪（かぜ）でしたから、学校へ 行きませんでした。"
      },
      {
        "q": "今、〜さんは何がいちばんほしいですか。",
        "sample": "今、新しい カメラが いちばん ほしいです。旅行が 好きですから。"
      },
      {
        "q": "今、〜さんは何がいちばんすきですか。",
        "sample": "今、日本の アニメが いちばん 好きです。"
      },
      {
        "q": "今、〜さんはお金がたくさんあります。何をしたいですか。",
        "sample": "日本へ 旅行に 行きたいです。そして、おすしを 食べたいです。"
      },
      {
        "q": "〜さんはあした何をしに行きますか。",
        "sample": "あした、デパートへ 友達の プレゼントを 買いに 行きます。"
      }
    ],
    "6": [
      {
        "q": "こんばん、いっしょに〜Vませんか。",
        "sample": "いいですね。いっしょに 行きましょう！／すみません、今晩は ちょっと…。用事が ありますから。"
      },
      {
        "q": "〜で何がありますか。",
        "sample": "今度の 日曜日、お台場で 花火（はなび）が あります。"
      },
      {
        "q": "〜で何がいちばん A ですか。",
        "sample": "ベトナム料理で フォーが いちばん おいしいです。"
      },
      {
        "q": "〜でだれがいちばん A ですか。",
        "sample": "クラスで ミンさんが いちばん 日本語が 上手（じょうず）です。"
      },
      {
        "q": "〜でどこがいちばん A ですか。",
        "sample": "日本で 東京が いちばん にぎやかです。"
      },
      {
        "q": "〜で何月がいちばん A ですか。",
        "sample": "1年で 1月が いちばん 寒いです。"
      },
      {
        "q": "〜と〜とどちらが A ですか。",
        "sample": "コーヒーと お茶と どちらが 好きですか。— お茶のほうが 好きです。"
      },
      {
        "q": "もう〜Vましたか。",
        "sample": "はい、もう しました。／いいえ、まだです。"
      }
    ],
    "7": [
      {
        "q": "〜さんのうち／FPT大学はどこにありますか。",
        "sample": "FPT大学は ホアラックに あります。私のうちは ハノイに あります。"
      },
      {
        "q": "〜さん／ねこ／いぬはどこにいますか。",
        "sample": "ねこは テーブルの 下に います。／友達は 教室の 中に います。"
      },
      {
        "q": "〜の近く（ちかく）に何がありますか。",
        "sample": "駅の 近くに コンビニや 喫茶店が あります。"
      },
      {
        "q": "〜さんのうちの近くに何がありますか。",
        "sample": "私のうちの 近くに 大きい 公園と スーパーが あります。"
      },
      {
        "q": "何でパン／やさい／りんごをきりますか。",
        "sample": "ナイフで パンを きります。"
      },
      {
        "q": "ベトナム人はフォークとナイフでご飯を食べますか。",
        "sample": "いいえ、はしと スプーンで 食べます。"
      },
      {
        "q": "日本人／ベトナム人／アメリカ人／インド人は何でご飯を食べますか。",
        "sample": "日本人と ベトナム人は はしで 食べます。アメリカ人は フォークと ナイフで 食べます。"
      },
      {
        "q": "〜さんは何をしていますか。",
        "sample": "（Tranh）ワンさんは 電話を かけています。／アンナさんは お皿を 洗っています。"
      },
      {
        "q": "だれが〜Vていますか。",
        "sample": "（Tranh）パクさんが ギターを 弾いて（ひいて）います。"
      }
    ]
  }
};

const LESSONS = [
  {
    "id": 1,
    "title": "Bài 1 - はじめまして",
    "vnTitle": "Tự giới thiệu: tên, quốc tịch, tuổi, sinh nhật, sở thích (Nền tảng JPD113)",
    "days": "Ngày 1-4",
    "objective": "[Nền tảng JPD113] Dùng được các mẫu tự giới thiệu cơ bản, trả lời được câu hỏi về tên, quốc gia, ngày sinh, tuổi và sở thích. Đã phân loại ưu tiên phục vụ JPD123: 🟢 Quan trọng • 🟡 Nên học • 🔴 Không cần học.",
    "katakana": [
      {
        "word": "スポーツ",
        "note": "trường âm ー"
      },
      {
        "word": "サッカー",
        "note": "âm ngắt ッ"
      },
      {
        "word": "テニス",
        "note": "katakana cơ bản"
      },
      {
        "word": "ブラジル",
        "note": "âm ngoại lai"
      }
    ],
    "vocab": [
      {
        "jp": "私",
        "vi": "tôi",
        "reading": "わたし",
        "priority": "green"
      },
      {
        "jp": "名前",
        "vi": "tên",
        "reading": "なまえ",
        "priority": "green"
      },
      {
        "jp": "国",
        "vi": "nước",
        "reading": "くに",
        "priority": "green"
      },
      {
        "jp": "日本",
        "vi": "Nhật Bản",
        "reading": "にほん",
        "priority": "green"
      },
      {
        "jp": "大学",
        "vi": "đại học",
        "reading": "だいがく",
        "priority": "green"
      },
      {
        "jp": "しごと",
        "vi": "công việc",
        "reading": "しごと",
        "priority": "green"
      },
      {
        "jp": "学生",
        "vi": "học sinh / sinh viên",
        "reading": "がくせい",
        "priority": "green"
      },
      {
        "jp": "先生",
        "vi": "giáo viên",
        "reading": "せんせい",
        "priority": "green"
      },
      {
        "jp": "〜さん",
        "vi": "anh/chị ~",
        "reading": "さん",
        "priority": "green"
      },
      {
        "jp": "〜人",
        "vi": "người ~",
        "reading": "じん",
        "priority": "green"
      },
      {
        "jp": "はじめまして",
        "vi": "rất hân hạnh gặp lần đầu",
        "reading": "はじめまして",
        "priority": "green"
      },
      {
        "jp": "どうぞよろしくおねがいします",
        "vi": "rất mong được giúp đỡ",
        "reading": "どうぞよろしくおねがいします",
        "priority": "green"
      },
      {
        "jp": "すみません",
        "vi": "xin lỗi",
        "reading": "すみません",
        "priority": "green"
      },
      {
        "jp": "はい",
        "vi": "vâng",
        "reading": "はい",
        "priority": "green"
      },
      {
        "jp": "いいえ",
        "vi": "không",
        "reading": "いいえ",
        "priority": "green"
      },
      {
        "jp": "たんじょうび",
        "vi": "sinh nhật",
        "reading": "たんじょうび",
        "priority": "green"
      },
      {
        "jp": "〜月",
        "vi": "tháng ~",
        "reading": "がつ",
        "priority": "green"
      },
      {
        "jp": "〜日",
        "vi": "ngày ~",
        "reading": "にち",
        "priority": "green"
      },
      {
        "jp": "〜さい",
        "vi": "~ tuổi",
        "reading": "さい",
        "priority": "green"
      },
      {
        "jp": "いつ",
        "vi": "khi nào",
        "reading": "いつ",
        "priority": "green"
      },
      {
        "jp": "しゅみ",
        "vi": "sở thích",
        "reading": "しゅみ",
        "priority": "green"
      },
      {
        "jp": "スポーツ",
        "vi": "thể thao",
        "reading": "スポーツ",
        "priority": "green"
      },
      {
        "jp": "サッカー",
        "vi": "bóng đá",
        "reading": "サッカー",
        "priority": "green"
      },
      {
        "jp": "テニス",
        "vi": "quần vợt",
        "reading": "テニス",
        "priority": "green"
      },
      {
        "jp": "えいが",
        "vi": "điện ảnh / phim",
        "reading": "えいが",
        "priority": "green"
      },
      {
        "jp": "おんがく",
        "vi": "âm nhạc",
        "reading": "おんがく",
        "priority": "green"
      },
      {
        "jp": "読書",
        "vi": "đọc sách",
        "reading": "どくしょ",
        "priority": "green"
      },
      {
        "jp": "旅行",
        "vi": "du lịch",
        "reading": "りょこう",
        "priority": "green"
      },
      {
        "jp": "料理",
        "vi": "nấu ăn",
        "reading": "りょうり",
        "priority": "green"
      },
      {
        "jp": "何",
        "vi": "gì / cái gì",
        "reading": "なに / なん",
        "priority": "green"
      },
      {
        "jp": "大学生",
        "vi": "Sinh viên đại học",
        "reading": "だいがくせい",
        "priority": "green"
      },
      {
        "jp": "日本人",
        "vi": "Người Nhật",
        "reading": "にほんじん",
        "priority": "green"
      },
      {
        "jp": "お名前",
        "vi": "Tên (lịch sự)",
        "reading": "おなまえ",
        "priority": "green"
      },
      {
        "jp": "アメリカ",
        "vi": "Mỹ",
        "reading": "アメリカ",
        "priority": "green"
      },
      {
        "jp": "イタリア",
        "vi": "Ý",
        "reading": "イタリア",
        "priority": "green"
      },
      {
        "jp": "かんこく",
        "vi": "Hàn Quốc",
        "reading": "かんこく",
        "priority": "green"
      },
      {
        "jp": "タイ",
        "vi": "Thái Lan",
        "reading": "タイ",
        "priority": "green"
      },
      {
        "jp": "ちゅうごく",
        "vi": "Trung Quốc",
        "reading": "ちゅうごく",
        "priority": "green"
      },
      {
        "jp": "どちら",
        "vi": "nào / ở đâu",
        "reading": "どちら",
        "priority": "green"
      },
      {
        "jp": "すいえい",
        "vi": "bơi",
        "reading": "すいえい",
        "priority": "green"
      },
      {
        "jp": "オーストラリア",
        "vi": "Úc",
        "reading": "オーストラリア",
        "priority": "green"
      },
      {
        "jp": "ロシア",
        "vi": "Nga",
        "reading": "ロシア",
        "priority": "green"
      },
      {
        "jp": "こうこう",
        "vi": "trung học phổ thông",
        "reading": "こうこう",
        "priority": "yellow"
      },
      {
        "jp": "かいしゃいん",
        "vi": "nhân viên công ty",
        "reading": "かいしゃいん",
        "priority": "yellow"
      },
      {
        "jp": "お国",
        "vi": "Đất nước (lịch sự)",
        "reading": "おくに",
        "priority": "yellow"
      },
      {
        "jp": "日本語学校",
        "vi": "trường tiếng Nhật",
        "reading": "にほんごがっこう",
        "priority": "yellow"
      },
      {
        "jp": "こちらこそ",
        "vi": "chính tôi cũng vậy",
        "reading": "こちらこそ",
        "priority": "yellow"
      },
      {
        "jp": "そうですか",
        "vi": "thế à",
        "reading": "そうですか",
        "priority": "yellow"
      },
      {
        "jp": "ブラジル",
        "vi": "Brazil",
        "reading": "ブラジル",
        "priority": "yellow"
      },
      {
        "jp": "おなじですね",
        "vi": "giống nhau nhỉ",
        "reading": "おなじですね",
        "priority": "yellow"
      },
      {
        "jp": "どうぞよろしく",
        "vi": "Mong được giúp đỡ",
        "reading": "どうぞよろしく",
        "priority": "yellow"
      },
      {
        "jp": "きょうし",
        "vi": "giáo viên",
        "reading": "きょうし",
        "priority": "red"
      },
      {
        "jp": "しゃいん",
        "vi": "nhân viên công ty",
        "reading": "しゃいん",
        "priority": "red"
      },
      {
        "jp": "あのう",
        "vi": "à... / ừm...",
        "reading": "あのう",
        "priority": "red"
      },
      {
        "jp": "あ（っ）",
        "vi": "a / à",
        "reading": "あっ",
        "priority": "red"
      },
      {
        "jp": "わあ",
        "vi": "ôi",
        "reading": "わあ",
        "priority": "red"
      },
      {
        "jp": "ねんれい",
        "vi": "Tuổi",
        "reading": "ねんれい",
        "priority": "red"
      }
    ],
    "grammar": [
      {
        "pattern": "N1 は N2 です",
        "use": "Giới thiệu / khẳng định",
        "example": "わたしはベトナム人です。",
        "vocabLink": "Gắn với 国, 学生, 大学生.",
        "priority": "green"
      },
      {
        "pattern": "N1 は N2 ですか",
        "use": "Hỏi xác nhận & trả lời (はい、N2 です / いいえ、N2 じゃありません)",
        "example": "ミンさんは学生ですか。― はい、学生です。/ いいえ、学生じゃありません。",
        "vocabLink": "Gắn với 学生, 日本人.",
        "priority": "green"
      },
      {
        "pattern": "N1 の N2",
        "use": "Sở hữu / bổ nghĩa",
        "example": "わたしの誕生日は五月四日です。",
        "vocabLink": "Gắn với 名前, 趣味.",
        "priority": "green"
      },
      {
        "pattern": "N も",
        "use": "Cũng",
        "example": "わたしの趣味も料理です。",
        "vocabLink": "Làm câu tự nhiên hơn.",
        "priority": "green"
      },
      {
        "pattern": "N は どちら / いつ / 何ですか",
        "use": "Hỏi quốc gia, sinh nhật, sở thích",
        "example": "お国はどちらですか。誕生日はいつですか。趣味は何ですか。",
        "vocabLink": "Gắn với 国, 誕生日, 趣味.",
        "priority": "green"
      },
      {
        "pattern": "N1 と N2",
        "use": "Liệt kê 2 danh từ",
        "example": "趣味は音楽と旅行です。",
        "vocabLink": "Gắn với sở thích.",
        "priority": "green"
      }
    ],
    "kanji": [
      {
        "word": "私",
        "hanviet": "TƯ",
        "kun": "わたし",
        "on": "し",
        "reading": "わたし",
        "meaning": "Tôi",
        "priority": "green",
        "compounds": [
          {
            "word": "私",
            "reading": "わたし",
            "meaning": "tôi"
          }
        ]
      },
      {
        "word": "人",
        "hanviet": "NHÂN",
        "kun": "ひと",
        "on": "じん / にん",
        "reading": "ひと / じん / にん",
        "meaning": "Người",
        "priority": "green",
        "compounds": [
          {
            "word": "人",
            "reading": "ひと",
            "meaning": "người"
          },
          {
            "word": "日本人",
            "reading": "にほんじん",
            "meaning": "người Nhật"
          },
          {
            "word": "〜人",
            "reading": "〜じん",
            "meaning": "người nước ~"
          }
        ]
      },
      {
        "word": "才",
        "hanviet": "TÀI",
        "kun": "—",
        "on": "さい",
        "reading": "さい",
        "meaning": "Tuổi (viết tắt của 歳)",
        "priority": "green",
        "compounds": [
          {
            "word": "〜才",
            "reading": "〜さい",
            "meaning": "~ tuổi (xuất hiện trong Speaking)"
          }
        ]
      },
      {
        "word": "学",
        "hanviet": "HỌC",
        "kun": "—",
        "on": "がく / がっ",
        "reading": "がく / がっ",
        "meaning": "Học tập, trường học",
        "priority": "green",
        "compounds": [
          {
            "word": "大学",
            "reading": "だいがく",
            "meaning": "đại học"
          },
          {
            "word": "学校",
            "reading": "がっこう",
            "meaning": "trường học"
          },
          {
            "word": "学生",
            "reading": "がくせい",
            "meaning": "học sinh, sinh viên"
          },
          {
            "word": "大学生",
            "reading": "だいがくせい",
            "meaning": "sinh viên đại học"
          }
        ]
      },
      {
        "word": "生",
        "hanviet": "SINH",
        "kun": "—",
        "on": "せい",
        "reading": "せい",
        "meaning": "Sinh viên, học sinh",
        "priority": "green",
        "compounds": [
          {
            "word": "学生",
            "reading": "がくせい",
            "meaning": "học sinh, sinh viên"
          },
          {
            "word": "大学生",
            "reading": "だいがくせい",
            "meaning": "sinh viên đại học"
          }
        ]
      },
      {
        "word": "校",
        "hanviet": "HIỆU",
        "kun": "—",
        "on": "こう",
        "reading": "こう",
        "meaning": "Trường học",
        "priority": "green",
        "compounds": [
          {
            "word": "学校",
            "reading": "がっこう",
            "meaning": "trường học"
          },
          {
            "word": "日本語学校",
            "reading": "にほんごがっこう",
            "meaning": "trường tiếng Nhật"
          }
        ]
      },
      {
        "word": "日",
        "hanviet": "NHẬT",
        "kun": "ひ / か",
        "on": "にち / じつ / に",
        "reading": "にほん / にち / ひ",
        "meaning": "Ngày, Nhật Bản",
        "priority": "green",
        "compounds": [
          {
            "word": "日本",
            "reading": "にほん",
            "meaning": "Nhật Bản"
          },
          {
            "word": "日本語",
            "reading": "にほんご",
            "meaning": "tiếng Nhật"
          },
          {
            "word": "日本人",
            "reading": "にほんじん",
            "meaning": "người Nhật"
          }
        ]
      },
      {
        "word": "本",
        "hanviet": "BẢN",
        "kun": "ほん / もと",
        "on": "ほん",
        "reading": "ほん / にほん",
        "meaning": "Sách, gốc, Nhật Bản",
        "priority": "green",
        "compounds": [
          {
            "word": "本",
            "reading": "ほん",
            "meaning": "sách"
          },
          {
            "word": "日本",
            "reading": "にほん",
            "meaning": "Nhật Bản"
          },
          {
            "word": "日本語",
            "reading": "にほんご",
            "meaning": "tiếng Nhật"
          }
        ]
      },
      {
        "word": "語",
        "hanviet": "NGỮ",
        "kun": "—",
        "on": "ご",
        "reading": "ご",
        "meaning": "Ngôn ngữ, tiếng",
        "priority": "green",
        "compounds": [
          {
            "word": "日本語",
            "reading": "にほんご",
            "meaning": "tiếng Nhật"
          },
          {
            "word": "〜語",
            "reading": "〜ご",
            "meaning": "tiếng ~ (nước)"
          },
          {
            "word": "日本語学校",
            "reading": "にほんごがっこう",
            "meaning": "trường tiếng Nhật"
          }
        ]
      }
    ],
    "reading": "はじめまして。わたしはミンです。ベトナム人です。大学生です。誕生日は五月四日です。趣味は音楽と旅行です。スポーツも好きです。サッカーが好きです。どうぞよろしくお願いします。",
    "speaking": [
      {
        "q": "お名前は何ですか。",
        "a": "わたしの名前は ___ です。"
      },
      {
        "q": "お国はどちらですか。",
        "a": "ベトナムです。"
      },
      {
        "q": "趣味は何ですか。",
        "a": "趣味は 音楽 と 読書 です。"
      }
    ],
    "isFoundation": true
  },
  {
    "id": 2,
    "title": "Bài 2 - 買い物・食事",
    "vnTitle": "Mua sắm, hỏi chỗ, hỏi giá, gọi món (Nền tảng JPD113)",
    "days": "Ngày 5-8",
    "objective": "[Nền tảng JPD113] Xử lý được các mẫu hỏi địa điểm, hỏi giá, gọi món. Đã phân loại ưu tiên phục vụ JPD123: 🟢 Quan trọng • 🟡 Nên học • 🔴 Không cần học.",
    "katakana": [
      {
        "word": "スーパー",
        "note": "trường âm ー"
      },
      {
        "word": "レストラン",
        "note": "katakana dài"
      },
      {
        "word": "エレベーター",
        "note": "trường âm ー"
      },
      {
        "word": "Tシャツ",
        "note": "chữ cái Latin + katakana"
      }
    ],
    "vocab": [
      {
        "jp": "おいしい",
        "vi": "ngon",
        "reading": "おいしい",
        "priority": "green"
      },
      {
        "jp": "ここ／こちら",
        "vi": "chỗ này",
        "reading": "ここ",
        "priority": "green"
      },
      {
        "jp": "そこ／そちら",
        "vi": "chỗ đấy",
        "reading": "そこ",
        "priority": "green"
      },
      {
        "jp": "あそこ／あちら",
        "vi": "chỗ kia",
        "reading": "あそこ",
        "priority": "green"
      },
      {
        "jp": "きっさてん",
        "vi": "quán trà / cà phê",
        "reading": "きっさてん",
        "priority": "green"
      },
      {
        "jp": "スーパー",
        "vi": "siêu thị",
        "reading": "スーパー",
        "priority": "green"
      },
      {
        "jp": "レストラン",
        "vi": "nhà hàng",
        "reading": "レストラン",
        "priority": "green"
      },
      {
        "jp": "カメラ",
        "vi": "máy ảnh",
        "reading": "カメラ",
        "priority": "green"
      },
      {
        "jp": "けいたいでんわ",
        "vi": "điện thoại cầm tay",
        "reading": "けいたいでんわ",
        "priority": "green"
      },
      {
        "jp": "パソコン",
        "vi": "máy vi tính",
        "reading": "パソコン",
        "priority": "green"
      },
      {
        "jp": "くつ",
        "vi": "giày",
        "reading": "くつ",
        "priority": "green"
      },
      {
        "jp": "本",
        "vi": "sách",
        "reading": "ほん",
        "priority": "green"
      },
      {
        "jp": "たまご",
        "vi": "trứng",
        "reading": "たまご",
        "priority": "green"
      },
      {
        "jp": "パン",
        "vi": "bánh mì",
        "reading": "パン",
        "priority": "green"
      },
      {
        "jp": "水",
        "vi": "nước",
        "reading": "みず",
        "priority": "green"
      },
      {
        "jp": "〜かい",
        "vi": "tầng ~",
        "reading": "かい",
        "priority": "green"
      },
      {
        "jp": "〜や",
        "vi": "cửa hàng ~",
        "reading": "や",
        "priority": "green"
      },
      {
        "jp": "どこ",
        "vi": "ở đâu",
        "reading": "どこ",
        "priority": "green"
      },
      {
        "jp": "これ",
        "vi": "cái này",
        "reading": "これ",
        "priority": "green"
      },
      {
        "jp": "それ",
        "vi": "cái đó",
        "reading": "それ",
        "priority": "green"
      },
      {
        "jp": "あれ",
        "vi": "cái kia",
        "reading": "あれ",
        "priority": "green"
      },
      {
        "jp": "この",
        "vi": "này",
        "reading": "この",
        "priority": "green"
      },
      {
        "jp": "その",
        "vi": "đó",
        "reading": "その",
        "priority": "green"
      },
      {
        "jp": "あの",
        "vi": "kia",
        "reading": "あの",
        "priority": "green"
      },
      {
        "jp": "かばん",
        "vi": "túi / cặp",
        "reading": "かばん",
        "priority": "green"
      },
      {
        "jp": "とけい",
        "vi": "đồng hồ",
        "reading": "とけい",
        "priority": "green"
      },
      {
        "jp": "〜円",
        "vi": "~ yên",
        "reading": "えん",
        "priority": "green"
      },
      {
        "jp": "いくら",
        "vi": "bao nhiêu tiền",
        "reading": "いくら",
        "priority": "green"
      },
      {
        "jp": "じゃ",
        "vi": "thế thì",
        "reading": "じゃ",
        "priority": "green"
      },
      {
        "jp": "さかな",
        "vi": "cá",
        "reading": "さかな",
        "priority": "green"
      },
      {
        "jp": "肉",
        "vi": "thịt",
        "reading": "にく",
        "priority": "green"
      },
      {
        "jp": "牛肉",
        "vi": "thịt bò",
        "reading": "ぎゅうにく",
        "priority": "green"
      },
      {
        "jp": "鶏肉",
        "vi": "thịt gà",
        "reading": "とりにく",
        "priority": "green"
      },
      {
        "jp": "豚肉",
        "vi": "thịt lợn",
        "reading": "ぶたにく",
        "priority": "green"
      },
      {
        "jp": "野菜",
        "vi": "rau",
        "reading": "やさい",
        "priority": "green"
      },
      {
        "jp": "ご飯",
        "vi": "cơm",
        "reading": "ごはん",
        "priority": "green"
      },
      {
        "jp": "ジュース",
        "vi": "nước hoa quả",
        "reading": "ジュース",
        "priority": "green"
      },
      {
        "jp": "コーヒー",
        "vi": "cà phê",
        "reading": "コーヒー",
        "priority": "green"
      },
      {
        "jp": "こうちゃ",
        "vi": "trà đen",
        "reading": "こうちゃ",
        "priority": "green"
      },
      {
        "jp": "おちゃ",
        "vi": "trà xanh",
        "reading": "おちゃ",
        "priority": "green"
      },
      {
        "jp": "ビール",
        "vi": "bia",
        "reading": "ビール",
        "priority": "green"
      },
      {
        "jp": "さいふ",
        "vi": "ví",
        "reading": "さいふ",
        "priority": "green"
      },
      {
        "jp": "えいご",
        "vi": "tiếng Anh",
        "reading": "えいご",
        "priority": "green"
      },
      {
        "jp": "〜語",
        "vi": "tiếng ~",
        "reading": "ご",
        "priority": "green"
      },
      {
        "jp": "〜つ",
        "vi": "~ cái",
        "reading": "つ",
        "priority": "green"
      },
      {
        "jp": "だれ",
        "vi": "ai",
        "reading": "だれ",
        "priority": "green"
      },
      {
        "jp": "ばしょ",
        "vi": "Địa điểm",
        "reading": "ばしょ",
        "priority": "green"
      },
      {
        "jp": "ねだん",
        "vi": "Giá cả",
        "reading": "ねだん",
        "priority": "green"
      },
      {
        "jp": "みせ",
        "vi": "Cửa hàng",
        "reading": "みせ",
        "priority": "green"
      },
      {
        "jp": "だれの",
        "vi": "Của ai",
        "reading": "だれの",
        "priority": "green"
      },
      {
        "jp": "何の",
        "vi": "Loại gì, của gì",
        "reading": "なんの",
        "priority": "green"
      },
      {
        "jp": "お金",
        "vi": "Tiền",
        "reading": "おかね",
        "priority": "green"
      },
      {
        "jp": "ちか",
        "vi": "dưới lòng đất",
        "reading": "ちか",
        "priority": "green"
      },
      {
        "jp": "けしゴム",
        "vi": "tẩy",
        "reading": "けしゴム",
        "priority": "green"
      },
      {
        "jp": "ペン",
        "vi": "bút",
        "reading": "ペン",
        "priority": "green"
      },
      {
        "jp": "ケーキ",
        "vi": "bánh ngọt",
        "reading": "ケーキ",
        "priority": "green"
      },
      {
        "jp": "イチゴ",
        "vi": "dâu tây",
        "reading": "イチゴ",
        "priority": "green"
      },
      {
        "jp": "リンゴ",
        "vi": "táo",
        "reading": "リンゴ",
        "priority": "green"
      },
      {
        "jp": "料理",
        "vi": "món ăn",
        "reading": "りょうり",
        "priority": "green"
      },
      {
        "jp": "カレー",
        "vi": "cà ri",
        "reading": "カレー",
        "priority": "green"
      },
      {
        "jp": "スープ",
        "vi": "súp",
        "reading": "スープ",
        "priority": "green"
      },
      {
        "jp": "インド",
        "vi": "Ấn Độ",
        "reading": "インド",
        "priority": "green"
      },
      {
        "jp": "フランス",
        "vi": "Pháp",
        "reading": "フランス",
        "priority": "green"
      },
      {
        "jp": "ワイン",
        "vi": "rượu vang",
        "reading": "ワイン",
        "priority": "green"
      },
      {
        "jp": "とんかつ",
        "vi": "thịt heo chiên xù",
        "reading": "とんかつ",
        "priority": "green"
      },
      {
        "jp": "ショッピングビル",
        "vi": "Tòa nhà mua sắm",
        "reading": "ショッピングビル",
        "priority": "green"
      },
      {
        "jp": "ハンバーグ",
        "vi": "thịt băm rán",
        "reading": "ハンバーグ",
        "priority": "green"
      },
      {
        "jp": "どうもありがとうございます",
        "vi": "xin cảm ơn",
        "reading": "どうもありがとうございます",
        "priority": "yellow"
      },
      {
        "jp": "どこの",
        "vi": "Của nước nào, ở đâu",
        "reading": "どこの",
        "priority": "yellow"
      },
      {
        "jp": "エスカレーター",
        "vi": "cầu thang cuốn",
        "reading": "エスカレーター",
        "priority": "yellow"
      },
      {
        "jp": "エレベーター",
        "vi": "thang máy",
        "reading": "エレベーター",
        "priority": "yellow"
      },
      {
        "jp": "トイレ",
        "vi": "toilet",
        "reading": "トイレ",
        "priority": "yellow"
      },
      {
        "jp": "レジ",
        "vi": "quầy tính tiền",
        "reading": "レジ",
        "priority": "yellow"
      },
      {
        "jp": "100円ショップ",
        "vi": "cửa hàng 100 yên",
        "reading": "ひゃくえんショップ",
        "priority": "yellow"
      },
      {
        "jp": "てんいん",
        "vi": "người bán hàng",
        "reading": "てんいん",
        "priority": "yellow"
      },
      {
        "jp": "いらっしゃいませ",
        "vi": "xin chào quý khách",
        "reading": "いらっしゃいませ",
        "priority": "yellow"
      },
      {
        "jp": "ドイツ",
        "vi": "Đức",
        "reading": "ドイツ",
        "priority": "yellow"
      },
      {
        "jp": "ちゅうもんをおねがいします",
        "vi": "cho tôi gọi món",
        "reading": "ちゅうもんをおねがいします",
        "priority": "yellow"
      },
      {
        "jp": "どうぞ",
        "vi": "xin mời",
        "reading": "どうぞ",
        "priority": "yellow"
      },
      {
        "jp": "こちらへどうぞ",
        "vi": "xin mời đến đây",
        "reading": "こちらへどうぞ",
        "priority": "yellow"
      },
      {
        "jp": "メニュー",
        "vi": "thực đơn",
        "reading": "メニュー",
        "priority": "yellow"
      },
      {
        "jp": "しょうしょうおまちください",
        "vi": "xin đợi một chút",
        "reading": "しょうしょうおまちください",
        "priority": "yellow"
      },
      {
        "jp": "インフォメーション",
        "vi": "thông tin",
        "reading": "インフォメーション",
        "priority": "red"
      },
      {
        "jp": "ATM",
        "vi": "máy rút tiền",
        "reading": "ＡＴＭ",
        "priority": "red"
      },
      {
        "jp": "きつえんじょ",
        "vi": "chỗ hút thuốc",
        "reading": "きつえんじょ",
        "priority": "red"
      },
      {
        "jp": "でんしじしょ",
        "vi": "từ điển điện tử",
        "reading": "でんしじしょ",
        "priority": "red"
      },
      {
        "jp": "トイレットペーパー",
        "vi": "giấy vệ sinh",
        "reading": "トイレットペーパー",
        "priority": "red"
      },
      {
        "jp": "あぶら",
        "vi": "dầu",
        "reading": "あぶら",
        "priority": "red"
      },
      {
        "jp": "こめ",
        "vi": "gạo",
        "reading": "こめ",
        "priority": "red"
      },
      {
        "jp": "ズボン",
        "vi": "quần",
        "reading": "ズボン",
        "priority": "red"
      },
      {
        "jp": "Tシャツ",
        "vi": "áo phông",
        "reading": "Ｔシャツ",
        "priority": "red"
      },
      {
        "jp": "ライス",
        "vi": "cơm / rice",
        "reading": "ライス",
        "priority": "red"
      },
      {
        "jp": "あんないじょ",
        "vi": "Quầy hướng dẫn",
        "reading": "あんないじょ",
        "priority": "red"
      },
      {
        "jp": "うりば",
        "vi": "Quầy bán hàng",
        "reading": "うりば",
        "priority": "red"
      }
    ],
    "grammar": [
      {
        "pattern": "これ / それ / あれ",
        "use": "Chỉ đồ vật",
        "example": "これは10,000円です。",
        "vocabLink": "Gắn với かばん, 時計.",
        "priority": "green"
      },
      {
        "pattern": "この / その / あの + N",
        "use": "Chỉ danh từ cụ thể",
        "example": "あのTシャツは3,000円です。",
        "vocabLink": "Gắn với đồ mua sắm.",
        "priority": "green"
      },
      {
        "pattern": "ここ / そこ / あそこ / どこ（こちら / そちら / あちら / どちら）",
        "use": "Hỏi chỉ địa điểm & dạng lịch sự",
        "example": "トイレはどこですか。― あそこです。（こちらへどうぞ）",
        "vocabLink": "Cực hay ra Speaking & Q&A.",
        "priority": "green"
      },
      {
        "pattern": "N を（〜つ）ください",
        "use": "Gọi món / mua đồ (dùng với 〜つ & 〜ください)",
        "example": "カレーを一つください。ケーキをください。",
        "vocabLink": "Dùng trong Speaking & Slide Bài 6 (二つ・三つ・五つ).",
        "priority": "green"
      },
      {
        "pattern": "これは いくらですか",
        "use": "Hỏi giá tiền",
        "example": "このかばんはいくらですか。― 3,000円です。",
        "vocabLink": "Gắn với かばん, とけい, 〜円.",
        "priority": "green"
      },
      {
        "pattern": "何の N / どこの N / 誰の N",
        "use": "Hỏi loại / xuất xứ / chủ sở hữu (tham khảo JPD113)",
        "example": "これは何のカレーですか。― 豚肉のカレーです。",
        "vocabLink": "Gắn với カレー, 料理, ビール.",
        "priority": "yellow"
      },
      {
        "pattern": "N(〜語) で 何ですか",
        "use": "Hỏi cách gọi bằng một ngôn ngữ (tham khảo JPD113)",
        "example": "「ぶたにく」は英語で何ですか。―「pork」です。",
        "vocabLink": "Gắn với 英語 / 日本語.",
        "priority": "yellow"
      }
    ],
    "kanji": [
      {
        "word": "一",
        "hanviet": "NHẤT",
        "kun": "ひと・つ",
        "on": "いち / いっ",
        "reading": "いち / ひとつ / ひとり",
        "meaning": "Số 1, một",
        "priority": "green",
        "compounds": [
          {
            "word": "一つ",
            "reading": "ひとつ",
            "meaning": "1 cái"
          },
          {
            "word": "一人",
            "reading": "ひとり",
            "meaning": "1 người"
          },
          {
            "word": "一人で",
            "reading": "ひとりで",
            "meaning": "một mình (Speaking)"
          },
          {
            "word": "一日",
            "reading": "いちにち",
            "meaning": "1 ngày (Speaking)"
          },
          {
            "word": "一円",
            "reading": "いちえん",
            "meaning": "1 yên"
          }
        ]
      },
      {
        "word": "二",
        "hanviet": "NHỊ",
        "kun": "ふた・つ",
        "on": "に",
        "reading": "に / ふたつ / ふたり",
        "meaning": "Số 2, hai",
        "priority": "green",
        "compounds": [
          {
            "word": "二つ",
            "reading": "ふたつ",
            "meaning": "2 cái (Slide thầy)"
          },
          {
            "word": "二人",
            "reading": "ふたり",
            "meaning": "2 người"
          }
        ]
      },
      {
        "word": "三",
        "hanviet": "TAM",
        "kun": "みっ・つ",
        "on": "さん",
        "reading": "さん / みっつ",
        "meaning": "Số 3, ba",
        "priority": "green",
        "compounds": [
          {
            "word": "三つ",
            "reading": "みっつ",
            "meaning": "3 cái (Slide thầy)"
          },
          {
            "word": "三人",
            "reading": "さんにん",
            "meaning": "3 người"
          }
        ]
      },
      {
        "word": "五",
        "hanviet": "NGŨ",
        "kun": "いつ・つ",
        "on": "ご",
        "reading": "ご / いつつ",
        "meaning": "Số 5, năm",
        "priority": "green",
        "compounds": [
          {
            "word": "五つ",
            "reading": "いつつ",
            "meaning": "5 cái (Slide thầy)"
          },
          {
            "word": "五人",
            "reading": "ごにん",
            "meaning": "5 người"
          }
        ]
      },
      {
        "word": "七",
        "hanviet": "THẤT",
        "kun": "なな・つ",
        "on": "しち",
        "reading": "しち / ななつ",
        "meaning": "Số 7, bảy",
        "priority": "green",
        "compounds": [
          {
            "word": "七つ",
            "reading": "ななつ",
            "meaning": "7 cái"
          },
          {
            "word": "七人",
            "reading": "しちにん / ななにん",
            "meaning": "7 người"
          }
        ]
      },
      {
        "word": "十",
        "hanviet": "THẬP",
        "kun": "とお",
        "on": "じゅう / じっ",
        "reading": "じゅう / とお",
        "meaning": "Số 10, mười",
        "priority": "green",
        "compounds": [
          {
            "word": "十",
            "reading": "じゅう",
            "meaning": "số 10"
          },
          {
            "word": "十円",
            "reading": "じゅうえん",
            "meaning": "10 yên"
          },
          {
            "word": "十人",
            "reading": "じゅうにん",
            "meaning": "10 người"
          }
        ]
      },
      {
        "word": "円",
        "hanviet": "VIÊN",
        "kun": "—",
        "on": "えん",
        "reading": "えん",
        "meaning": "Đơn vị tiền Yên Nhật",
        "priority": "green",
        "compounds": [
          {
            "word": "〜円",
            "reading": "〜えん",
            "meaning": "~ yên (Tài liệu thầy)"
          },
          {
            "word": "一円",
            "reading": "いちえん",
            "meaning": "1 yên"
          },
          {
            "word": "十円",
            "reading": "じゅうえん",
            "meaning": "10 yên"
          }
        ]
      },
      {
        "word": "四",
        "hanviet": "TỨ",
        "kun": "よっ・つ / よん / よ",
        "on": "し",
        "reading": "よん / し",
        "meaning": "Số 4, bốn",
        "priority": "yellow",
        "compounds": [
          {
            "word": "四つ",
            "reading": "よっつ",
            "meaning": "4 cái"
          },
          {
            "word": "四人",
            "reading": "よにん",
            "meaning": "4 người"
          }
        ]
      },
      {
        "word": "六",
        "hanviet": "LỤC",
        "kun": "むっ・つ",
        "on": "ろく / ろっ",
        "reading": "ろく / むっつ",
        "meaning": "Số 6, sáu",
        "priority": "yellow",
        "compounds": [
          {
            "word": "六つ",
            "reading": "むっつ",
            "meaning": "6 cái"
          },
          {
            "word": "六人",
            "reading": "ろくにん",
            "meaning": "6 người"
          }
        ]
      },
      {
        "word": "八",
        "hanviet": "BÁT",
        "kun": "やっ・つ",
        "on": "はち / はっ",
        "reading": "はち / やっつ",
        "meaning": "Số 8, tám",
        "priority": "yellow",
        "compounds": [
          {
            "word": "八つ",
            "reading": "やっつ",
            "meaning": "8 cái"
          },
          {
            "word": "八人",
            "reading": "はちにん",
            "meaning": "8 người"
          }
        ]
      },
      {
        "word": "九",
        "hanviet": "CỬU",
        "kun": "ここの・つ",
        "on": "きゅう / く",
        "reading": "きゅう / く",
        "meaning": "Số 9, chín",
        "priority": "yellow",
        "compounds": [
          {
            "word": "九つ",
            "reading": "ここのつ",
            "meaning": "9 cái"
          },
          {
            "word": "九人",
            "reading": "きゅうにん",
            "meaning": "9 người"
          }
        ]
      },
      {
        "word": "百",
        "hanviet": "BÁCH",
        "kun": "—",
        "on": "ひゃく / びゃく / ぴゃく",
        "reading": "ひゃく",
        "meaning": "Một trăm (100)",
        "priority": "yellow",
        "compounds": [
          {
            "word": "百円",
            "reading": "ひゃくえん",
            "meaning": "100 yên"
          }
        ]
      },
      {
        "word": "千",
        "hanviet": "THIÊN",
        "kun": "—",
        "on": "せん",
        "reading": "せん",
        "meaning": "Một nghìn (1.000)",
        "priority": "yellow",
        "compounds": [
          {
            "word": "千円",
            "reading": "せんえん",
            "meaning": "1.000 yên"
          }
        ]
      },
      {
        "word": "万",
        "hanviet": "VẠN",
        "kun": "—",
        "on": "まん",
        "reading": "まん",
        "meaning": "Một vạn (10.000)",
        "priority": "yellow",
        "compounds": [
          {
            "word": "一万円",
            "reading": "いちまんえん",
            "meaning": "10.000 yên"
          }
        ]
      }
    ],
    "reading": "いらっしゃいませ。すみません、このTシャツはいくらですか。それは三千円です。じゃ、これをください。それから、カレーをひとつとスープをひとつください。コーヒーもお願いします。",
    "speaking": [
      {
        "q": "トイレはどこですか。",
        "a": "あそこです。/ こちらです。"
      },
      {
        "q": "このTシャツはいくらですか。",
        "a": "三千円です。"
      },
      {
        "q": "これは何の料理ですか。",
        "a": "豚肉の料理です。"
      }
    ],
    "isFoundation": true
  },
  {
    "id": 3,
    "title": "Bài 3 - スケジュール",
    "vnTitle": "Giờ giấc, lịch trình, sinh hoạt hằng ngày (Nền tảng JPD113)",
    "days": "Ngày 9-12",
    "objective": "[Nền tảng JPD113] Nắm vững giờ, ngày trong tuần, lịch hàng ngày và mẫu từ ... đến .... Đã phân loại ưu tiên phục vụ JPD123: 🟢 Quan trọng • 🟡 Nên học • 🔴 Không cần học.",
    "katakana": [
      {
        "word": "スケジュール",
        "note": "ngoại lai dài"
      },
      {
        "word": "アルバイト",
        "note": "katakana dài"
      },
      {
        "word": "バーベキュー",
        "note": "âm ghép + trường âm"
      },
      {
        "word": "ホームステイ",
        "note": "trường âm"
      }
    ],
    "vocab": [
      {
        "jp": "しゅうまつ",
        "vi": "cuối tuần",
        "reading": "しゅうまつ",
        "priority": "green"
      },
      {
        "jp": "今",
        "vi": "bây giờ",
        "reading": "いま",
        "priority": "green"
      },
      {
        "jp": "午前",
        "vi": "buổi sáng",
        "reading": "ごぜん",
        "priority": "green"
      },
      {
        "jp": "午後",
        "vi": "buổi chiều",
        "reading": "ごご",
        "priority": "green"
      },
      {
        "jp": "ひる",
        "vi": "buổi trưa",
        "reading": "ひる",
        "priority": "green"
      },
      {
        "jp": "ぎんこう",
        "vi": "ngân hàng",
        "reading": "ぎんこう",
        "priority": "green"
      },
      {
        "jp": "としょかん",
        "vi": "thư viện",
        "reading": "としょかん",
        "priority": "green"
      },
      {
        "jp": "びょういん",
        "vi": "bệnh viện",
        "reading": "びょういん",
        "priority": "green"
      },
      {
        "jp": "ゆうびんきょく",
        "vi": "bưu điện",
        "reading": "ゆうびんきょく",
        "priority": "green"
      },
      {
        "jp": "テスト",
        "vi": "bài kiểm tra",
        "reading": "テスト",
        "priority": "green"
      },
      {
        "jp": "休み",
        "vi": "giờ nghỉ / nghỉ",
        "reading": "やすみ",
        "priority": "green"
      },
      {
        "jp": "時間",
        "vi": "thời gian",
        "reading": "じかん",
        "priority": "green"
      },
      {
        "jp": "〜時",
        "vi": "~ giờ",
        "reading": "じ",
        "priority": "green"
      },
      {
        "jp": "〜分",
        "vi": "~ phút",
        "reading": "ふん / ぷん",
        "priority": "green"
      },
      {
        "jp": "〜時半",
        "vi": "~ giờ rưỡi",
        "reading": "じはん",
        "priority": "green"
      },
      {
        "jp": "〜曜日",
        "vi": "thứ ~",
        "reading": "ようび",
        "priority": "green"
      },
      {
        "jp": "アルバイト",
        "vi": "việc làm thêm",
        "reading": "アルバイト",
        "priority": "green"
      },
      {
        "jp": "パーティー",
        "vi": "bữa tiệc",
        "reading": "パーティー",
        "priority": "green"
      },
      {
        "jp": "花火",
        "vi": "pháo hoa",
        "reading": "はなび",
        "priority": "green"
      },
      {
        "jp": "おまつり",
        "vi": "lễ hội",
        "reading": "おまつり",
        "priority": "green"
      },
      {
        "jp": "うみ",
        "vi": "biển",
        "reading": "うみ",
        "priority": "green"
      },
      {
        "jp": "公園",
        "vi": "công viên",
        "reading": "こうえん",
        "priority": "green"
      },
      {
        "jp": "おさけ",
        "vi": "rượu",
        "reading": "おさけ",
        "priority": "green"
      },
      {
        "jp": "おすし",
        "vi": "sushi",
        "reading": "おすし",
        "priority": "green"
      },
      {
        "jp": "バス",
        "vi": "xe buýt",
        "reading": "バス",
        "priority": "green"
      },
      {
        "jp": "おべんとう",
        "vi": "cơm hộp",
        "reading": "おべんとう",
        "priority": "green"
      },
      {
        "jp": "春",
        "vi": "mùa xuân",
        "reading": "はる",
        "priority": "green"
      },
      {
        "jp": "夏",
        "vi": "mùa hè",
        "reading": "なつ",
        "priority": "green"
      },
      {
        "jp": "あき",
        "vi": "mùa thu",
        "reading": "あき",
        "priority": "green"
      },
      {
        "jp": "ふゆ",
        "vi": "mùa đông",
        "reading": "ふゆ",
        "priority": "green"
      },
      {
        "jp": "何",
        "vi": "gì",
        "reading": "なに / なん",
        "priority": "green"
      },
      {
        "jp": "行きます",
        "vi": "đi",
        "reading": "いきます",
        "priority": "green"
      },
      {
        "jp": "帰ります",
        "vi": "về",
        "reading": "かえります",
        "priority": "green"
      },
      {
        "jp": "飲みます",
        "vi": "uống",
        "reading": "のみます",
        "priority": "green"
      },
      {
        "jp": "食べます",
        "vi": "ăn",
        "reading": "たべます",
        "priority": "green"
      },
      {
        "jp": "見ます",
        "vi": "xem",
        "reading": "みます",
        "priority": "green"
      },
      {
        "jp": "します",
        "vi": "làm",
        "reading": "します",
        "priority": "green"
      },
      {
        "jp": "いいですね",
        "vi": "hay nhỉ / thích nhỉ",
        "reading": "いいですね",
        "priority": "green"
      },
      {
        "jp": "聞きます",
        "vi": "nghe / hỏi",
        "reading": "ききます",
        "priority": "green"
      },
      {
        "jp": "はたらきます",
        "vi": "làm việc",
        "reading": "はたらきます",
        "priority": "green"
      },
      {
        "jp": "読みます",
        "vi": "đọc",
        "reading": "よみます",
        "priority": "green"
      },
      {
        "jp": "おきます",
        "vi": "thức dậy",
        "reading": "おきます",
        "priority": "green"
      },
      {
        "jp": "ねます",
        "vi": "ngủ",
        "reading": "ねます",
        "priority": "green"
      },
      {
        "jp": "勉強します",
        "vi": "học",
        "reading": "べんきょうします",
        "priority": "green"
      },
      {
        "jp": "来ます",
        "vi": "đến",
        "reading": "きます",
        "priority": "green"
      },
      {
        "jp": "あさ",
        "vi": "Buổi sáng",
        "reading": "あさ",
        "priority": "green"
      },
      {
        "jp": "よる",
        "vi": "Buổi tối",
        "reading": "よる",
        "priority": "green"
      },
      {
        "jp": "毎日",
        "vi": "Hằng ngày",
        "reading": "まいにち",
        "priority": "green"
      },
      {
        "jp": "まいあさ",
        "vi": "Mỗi sáng",
        "reading": "まいあさ",
        "priority": "green"
      },
      {
        "jp": "まいばん",
        "vi": "Mỗi tối",
        "reading": "まいばん",
        "priority": "green"
      },
      {
        "jp": "あさごはん",
        "vi": "Bữa sáng",
        "reading": "あさごはん",
        "priority": "green"
      },
      {
        "jp": "ひるごはん",
        "vi": "Bữa trưa",
        "reading": "ひるごはん",
        "priority": "green"
      },
      {
        "jp": "学校",
        "vi": "Trường học",
        "reading": "がっこう",
        "priority": "green"
      },
      {
        "jp": "会社",
        "vi": "Công ty",
        "reading": "かいしゃ",
        "priority": "green"
      },
      {
        "jp": "コンビニ",
        "vi": "Cửa hàng tiện lợi",
        "reading": "コンビニ",
        "priority": "green"
      },
      {
        "jp": "買います",
        "vi": "Mua",
        "reading": "かいます",
        "priority": "green"
      },
      {
        "jp": "１ねん",
        "vi": "năm thứ nhất",
        "reading": "いちねん",
        "priority": "green"
      },
      {
        "jp": "スキー",
        "vi": "trượt tuyết",
        "reading": "スキー",
        "priority": "green"
      },
      {
        "jp": "おはなみ",
        "vi": "ngắm hoa",
        "reading": "おはなみ",
        "priority": "green"
      },
      {
        "jp": "さくら",
        "vi": "hoa anh đào",
        "reading": "さくら",
        "priority": "green"
      },
      {
        "jp": "バーベキュー",
        "vi": "tiệc thịt nướng",
        "reading": "バーベキュー",
        "priority": "green"
      },
      {
        "jp": "じゅぎょう",
        "vi": "giờ học",
        "reading": "じゅぎょう",
        "priority": "green"
      },
      {
        "jp": "たいいくかん",
        "vi": "nhà thi đấu",
        "reading": "たいいくかん",
        "priority": "yellow"
      },
      {
        "jp": "スケジュール",
        "vi": "lịch trình",
        "reading": "スケジュール",
        "priority": "yellow"
      },
      {
        "jp": "りゅうがくせい",
        "vi": "lưu học sinh",
        "reading": "りゅうがくせい",
        "priority": "yellow"
      },
      {
        "jp": "ホームステイ",
        "vi": "ở homestay",
        "reading": "ホームステイ",
        "priority": "red"
      },
      {
        "jp": "ゴールデンウィーク",
        "vi": "Tuần lễ vàng",
        "reading": "ゴールデンウィーク",
        "priority": "red"
      }
    ],
    "grammar": [
      {
        "pattern": "Vます / Vません",
        "use": "Hoạt động hiện tại / thói quen",
        "example": "毎日、朝ご飯を食べます。",
        "vocabLink": "Gắn với 起きます, 寝ます.",
        "priority": "green"
      },
      {
        "pattern": "N へ Vます",
        "use": "Đi đâu",
        "example": "日曜日、図書館へ行きます。",
        "vocabLink": "Gắn với 図書館, 公園.",
        "priority": "green"
      },
      {
        "pattern": "N を Vます",
        "use": "Tân ngữ trực tiếp",
        "example": "日本語を勉強します。",
        "vocabLink": "Gắn với 朝ご飯, 日本語.",
        "priority": "green"
      },
      {
        "pattern": "N(時間) に Vます",
        "use": "Mốc thời gian cụ thể (Lưu ý: 日曜日(に)/夏休み(に) bỏ được に; 毎日 tuyệt đối không đi với に)",
        "example": "六時に起きます。毎日、朝ご飯を食べます。",
        "vocabLink": "Cực quan trọng, hay bẫy thi Speaking/FE.",
        "priority": "green"
      },
      {
        "pattern": "N で Vます",
        "use": "Nơi diễn ra hành động / phương tiện",
        "example": "北海道でスキーをします。",
        "vocabLink": "Hay tái dùng về sau.",
        "priority": "green"
      },
      {
        "pattern": "〜から 〜まで",
        "use": "Từ ... đến ... (giờ / thứ)",
        "example": "郵便局は午前9時から午後5時までです。",
        "vocabLink": "Câu điểm cao.",
        "priority": "green"
      },
      {
        "pattern": "N1 や N2 など",
        "use": "Liệt kê mở (..., ..., v.v.)",
        "example": "朝、パンやサラダなどを食べます。",
        "vocabLink": "Câu tự nhiên hơn.",
        "priority": "green"
      },
      {
        "pattern": "何も / どこ(へ)も Vません",
        "use": "Phủ định hoàn toàn (không ... gì cả / không đi đâu cả)",
        "example": "朝、何も食べません。日曜日、どこへも行きません。",
        "vocabLink": "Chuẩn #23 JPD113 & Speaking Bài 5.",
        "priority": "green"
      }
    ],
    "kanji": [
      {
        "word": "月",
        "hanviet": "NGUYỆT",
        "kun": "つき",
        "on": "げつ / がつ",
        "reading": "げつ / がつ",
        "meaning": "Tháng, Mặt Trăng, Thứ Hai",
        "priority": "green",
        "compounds": [
          {
            "word": "月曜日",
            "reading": "げつようび",
            "meaning": "thứ Hai"
          },
          {
            "word": "一月",
            "reading": "いちがつ",
            "meaning": "tháng 1"
          },
          {
            "word": "五月",
            "reading": "ごがつ",
            "meaning": "tháng 5"
          },
          {
            "word": "七月",
            "reading": "しちがつ",
            "meaning": "tháng 7"
          }
        ]
      },
      {
        "word": "火",
        "hanviet": "HỎA",
        "kun": "ひ",
        "on": "か",
        "reading": "か / ひ",
        "meaning": "Lửa, Thứ Ba",
        "priority": "green",
        "compounds": [
          {
            "word": "火曜日",
            "reading": "かようび",
            "meaning": "thứ Ba"
          },
          {
            "word": "火",
            "reading": "ひ",
            "meaning": "lửa"
          }
        ]
      },
      {
        "word": "水",
        "hanviet": "THỦY",
        "kun": "みず",
        "on": "すい",
        "reading": "みず / すい",
        "meaning": "Nước, Thứ Tư",
        "priority": "green",
        "compounds": [
          {
            "word": "水",
            "reading": "みず",
            "meaning": "nước"
          },
          {
            "word": "水曜日",
            "reading": "すいようび",
            "meaning": "thứ Tư"
          }
        ]
      },
      {
        "word": "金",
        "hanviet": "KIM",
        "kun": "かね",
        "on": "きん",
        "reading": "きん / かね",
        "meaning": "Tiền, vàng, Thứ Sáu",
        "priority": "green",
        "compounds": [
          {
            "word": "金曜日",
            "reading": "きんようび",
            "meaning": "thứ Sáu"
          },
          {
            "word": "お金",
            "reading": "おかね",
            "meaning": "tiền (Speaking)"
          }
        ]
      },
      {
        "word": "土",
        "hanviet": "THỔ",
        "kun": "つち",
        "on": "ど",
        "reading": "ど",
        "meaning": "Đất, Thứ Bảy",
        "priority": "green",
        "compounds": [
          {
            "word": "土曜日",
            "reading": "どようび",
            "meaning": "thứ Bảy (Speaking)"
          }
        ]
      },
      {
        "word": "曜",
        "hanviet": "DIỆU",
        "kun": "—",
        "on": "よう",
        "reading": "よう",
        "meaning": "Ngày trong tuần (thứ)",
        "priority": "green",
        "compounds": [
          {
            "word": "曜日",
            "reading": "ようび",
            "meaning": "thứ (ngày trong tuần)"
          },
          {
            "word": "日曜日",
            "reading": "にちようび",
            "meaning": "Chủ Nhật (Speaking)"
          },
          {
            "word": "何曜日",
            "reading": "なんようび",
            "meaning": "thứ mấy"
          }
        ]
      },
      {
        "word": "何",
        "hanviet": "HÀ",
        "kun": "なに / なん",
        "on": "—",
        "reading": "なに / なん",
        "meaning": "Cái gì, mấy",
        "priority": "green",
        "compounds": [
          {
            "word": "何",
            "reading": "なに / なん",
            "meaning": "cái gì / mấy"
          },
          {
            "word": "何時",
            "reading": "なんじ",
            "meaning": "mấy giờ"
          },
          {
            "word": "何曜日",
            "reading": "なんようび",
            "meaning": "thứ mấy"
          },
          {
            "word": "何月",
            "reading": "なんがつ",
            "meaning": "tháng mấy (Speaking)"
          }
        ]
      },
      {
        "word": "年",
        "hanviet": "NIÊN",
        "kun": "とし",
        "on": "ねん",
        "reading": "ねん / とし",
        "meaning": "Năm",
        "priority": "green",
        "compounds": [
          {
            "word": "〜年",
            "reading": "〜ねん",
            "meaning": "năm ~ / ~ năm"
          },
          {
            "word": "一年",
            "reading": "いちねん",
            "meaning": "1 năm"
          },
          {
            "word": "〜年生",
            "reading": "〜ねんせい",
            "meaning": "sinh viên năm ~ (Speaking)"
          },
          {
            "word": "何年",
            "reading": "なんねん",
            "meaning": "năm mấy / mấy năm"
          }
        ]
      },
      {
        "word": "時",
        "hanviet": "THỜI",
        "kun": "とき",
        "on": "じ",
        "reading": "じ / とき",
        "meaning": "Giờ, thời gian, lúc",
        "priority": "green",
        "compounds": [
          {
            "word": "時間",
            "reading": "じかん",
            "meaning": "thời gian / ~ tiếng (Speaking)"
          },
          {
            "word": "一時",
            "reading": "いちじ",
            "meaning": "1 giờ"
          },
          {
            "word": "二時",
            "reading": "にじ",
            "meaning": "2 giờ"
          },
          {
            "word": "五時",
            "reading": "ごじ",
            "meaning": "5 giờ (Speaking)"
          },
          {
            "word": "七時",
            "reading": "しちじ",
            "meaning": "7 giờ"
          },
          {
            "word": "何時",
            "reading": "なんじ",
            "meaning": "mấy giờ"
          }
        ]
      },
      {
        "word": "間",
        "hanviet": "GIAN",
        "kun": "あいだ / ま",
        "on": "かん",
        "reading": "かん / あいだ",
        "meaning": "Khoảng thời gian, ở giữa",
        "priority": "green",
        "compounds": [
          {
            "word": "時間",
            "reading": "じかん",
            "meaning": "thời gian / ~ tiếng (Speaking)"
          },
          {
            "word": "一時間",
            "reading": "いちじかん",
            "meaning": "1 tiếng"
          },
          {
            "word": "二時間",
            "reading": "にじかん",
            "meaning": "2 tiếng (Speaking)"
          }
        ]
      },
      {
        "word": "分",
        "hanviet": "PHÂN",
        "kun": "わ・かります",
        "on": "ふん / ぷん / ぶん",
        "reading": "ふん / ぷん",
        "meaning": "Phút, phần, hiểu",
        "priority": "green",
        "compounds": [
          {
            "word": "十分",
            "reading": "じゅっぷん / じっぷん",
            "meaning": "10 phút (Speaking)"
          },
          {
            "word": "五分",
            "reading": "ごふん",
            "meaning": "5 phút"
          },
          {
            "word": "何分",
            "reading": "なんぷん",
            "meaning": "mấy phút"
          }
        ]
      },
      {
        "word": "木",
        "hanviet": "MỘC",
        "kun": "き",
        "on": "もく",
        "reading": "もく / き",
        "meaning": "Cây, Thứ Năm",
        "priority": "green",
        "compounds": [
          {
            "word": "木曜日",
            "reading": "もくようび",
            "meaning": "thứ Năm (Speaking)"
          },
          {
            "word": "木",
            "reading": "き",
            "meaning": "cây (gỗ)"
          }
        ]
      }
    ],
    "reading": "わたしは毎日六時に起きます。午前七時に朝ご飯を食べます。八時から授業があります。午後、図書館で日本語を勉強します。日曜日は公園へ行きます。友だちとスポーツをします。",
    "speaking": [
      {
        "q": "図書館は何時から何時までですか。",
        "a": "午前九時から午後五時までです。"
      },
      {
        "q": "毎日、何時に起きますか。",
        "a": "毎日、六時に起きます。"
      },
      {
        "q": "日曜日にどこへ行きますか。",
        "a": "公園へ行きます。"
      }
    ],
    "isFoundation": true
  },
  {
    "id": 4,
    "title": "Bài 4 - 私の国・町",
    "vnTitle": "Đất nước & Thành phố của tôi (ST1: どこ？ • ST2: どんなところ？ • ST3: 季節・料理)",
    "days": "Sessions 1–5 (Tiết 1–13)",
    "isFoundation": false,
    "objective": "Giới thiệu nơi xuất thân: vị trí địa lý, thời gian & phương tiện di chuyển, đặc điểm thành phố, danh lam thắng cảnh, thời tiết các mùa và món ăn nổi tiếng.",
    "katakana": [
      {
        "word": "チョコレート",
        "note": "katakana dài"
      },
      {
        "word": "ビル",
        "note": "katakana đơn"
      },
      {
        "word": "メロン",
        "note": "katakana đơn"
      },
      {
        "word": "ツアー",
        "note": "trường âm"
      }
    ],
    "vocab": [
      {
        "jp": "チョコレート",
        "reading": "チョコレート",
        "vi": "sô-cô-la",
        "topic": "話読聞書"
      },
      {
        "jp": "びじゅつかん",
        "reading": "びじゅつかん",
        "vi": "bảo tàng mỹ thuật",
        "topic": "話読聞書"
      },
      {
        "jp": "皆さん",
        "reading": "みなさん",
        "vi": "các bạn, quý vị",
        "topic": "話読聞書"
      },
      {
        "jp": "いろいろ（な）",
        "reading": "いろいろ",
        "vi": "nhiều, đa dạng",
        "topic": "話読聞書"
      },
      {
        "jp": "〜から来ました",
        "reading": "からきました",
        "vi": "đến từ ~",
        "topic": "話読聞書"
      },
      {
        "jp": "ぜひ来てください",
        "reading": "ぜひきてください",
        "vi": "rất mong anh/chị đến",
        "topic": "話読聞書"
      },
      {
        "jp": "きた",
        "reading": "きた",
        "vi": "bắc",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "みなみ",
        "reading": "みなみ",
        "vi": "nam",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "東",
        "reading": "ひがし",
        "vi": "đông",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "にし",
        "reading": "にし",
        "vi": "tây",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "まんなか",
        "reading": "まんなか",
        "vi": "giữa",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "くるま",
        "reading": "くるま",
        "vi": "xe ô tô",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "しんかんせん",
        "reading": "しんかんせん",
        "vi": "tàu điện cao tốc Shinkansen",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "でんしゃ",
        "reading": "でんしゃ",
        "vi": "tàu điện",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "ひこうき",
        "reading": "ひこうき",
        "vi": "máy bay",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "バス",
        "reading": "バス",
        "vi": "xe buýt",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "タクシー",
        "reading": "タクシー",
        "vi": "xe taxi",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "駅",
        "reading": "えき",
        "vi": "nhà ga",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "町",
        "reading": "まち",
        "vi": "khu phố, thành phố",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "〜時間",
        "reading": "じかん",
        "vi": "~ tiếng",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "〜時間半",
        "reading": "じかんはん",
        "vi": "~ tiếng rưỡi",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "〜分",
        "reading": "ふん / ぷん",
        "vi": "~ phút",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "あるいて",
        "reading": "あるいて",
        "vi": "đi bộ",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "〜くらい / ぐらい",
        "reading": "くらい",
        "vi": "khoảng ~",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "どのくらい",
        "reading": "どのくらい",
        "vi": "khoảng bao nhiêu",
        "topic": "ST1: どこ？"
      },
      {
        "jp": "おんせん",
        "reading": "おんせん",
        "vi": "suối nước nóng",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "かわ",
        "reading": "かわ",
        "vi": "sông",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "山",
        "reading": "やま",
        "vi": "núi",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "きょうかい",
        "reading": "きょうかい",
        "vi": "nhà thờ",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "（お）しろ",
        "reading": "おしろ",
        "vi": "lâu đài, thành",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "じんじゃ",
        "reading": "じんじゃ",
        "vi": "đền thờ đạo Thần",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "（お）寺",
        "reading": "おてら",
        "vi": "chùa",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "ビル",
        "reading": "ビル",
        "vi": "tòa nhà nhiều tầng",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "ところ",
        "reading": "ところ",
        "vi": "chỗ, nơi",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "人",
        "reading": "ひと",
        "vi": "người",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "みどり",
        "reading": "みどり",
        "vi": "màu xanh lá cây",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "あります［ある］",
        "reading": "あります",
        "vi": "có (tồn tại / sở hữu)",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "新しい",
        "reading": "あたらしい",
        "vi": "mới",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "古い",
        "reading": "ふるい",
        "vi": "cũ",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "いい",
        "reading": "いい",
        "vi": "tốt, được",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "（〜が）おおい",
        "reading": "おおい",
        "vi": "nhiều",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "（〜が）すくない",
        "reading": "すくない",
        "vi": "ít",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "大きい",
        "reading": "おおきい",
        "vi": "to, lớn",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "小さい",
        "reading": "ちいさい",
        "vi": "nhỏ",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "たかい",
        "reading": "たかい",
        "vi": "cao",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "ひくい",
        "reading": "ひくい",
        "vi": "thấp",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "きれい（な）",
        "reading": "きれい",
        "vi": "đẹp, sạch",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "しずか（な）",
        "reading": "しずか",
        "vi": "yên tĩnh",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "にぎやか（な）",
        "reading": "にぎやか",
        "vi": "náo nhiệt",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "ゆうめい（な）",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "しんせつ（な）",
        "reading": "しんせつ",
        "vi": "tốt bụng, thân thiện",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "どんな",
        "reading": "どんな",
        "vi": "thế nào (+ danh từ)",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "そして",
        "reading": "そして",
        "vi": "và (nối câu)",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "〜が、〜",
        "reading": "が",
        "vi": "nhưng ~",
        "topic": "ST2: どんなところ？"
      },
      {
        "jp": "雨",
        "reading": "あめ",
        "vi": "mưa",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "ゆき",
        "reading": "ゆき",
        "vi": "tuyết",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "日",
        "reading": "ひ",
        "vi": "ngày",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "メロン",
        "reading": "メロン",
        "vi": "dưa lê / dưa lưới",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "あたたかい（てんき）",
        "reading": "あたたかい",
        "vi": "ấm (thời tiết)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "すずしい",
        "reading": "すずしい",
        "vi": "mát",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "あつい（てんき）",
        "reading": "あつい",
        "vi": "nóng (thời tiết)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "さむい",
        "reading": "さむい",
        "vi": "lạnh (thời tiết)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "てんきがいい",
        "reading": "てんきがいい",
        "vi": "trời đẹp",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "てんきがわるい",
        "reading": "てんきがわるい",
        "vi": "trời xấu",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "あたたかい（たべもの）",
        "reading": "あたたかい",
        "vi": "ấm (đồ ăn/uống)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "あつい（たべもの）",
        "reading": "あつい",
        "vi": "nóng (đồ ăn/chạm vào)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "つめたい",
        "reading": "つめたい",
        "vi": "lạnh (đồ ăn/uống)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "おいしい",
        "reading": "おいしい",
        "vi": "ngon",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "あまい",
        "reading": "あまい",
        "vi": "ngọt",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "からい",
        "reading": "からい",
        "vi": "cay",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "にがい",
        "reading": "にがい",
        "vi": "đắng",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "すっぱい",
        "reading": "すっぱい",
        "vi": "chua",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "いちねんじゅう",
        "reading": "いちねんじゅう",
        "vi": "cả năm",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "あまり",
        "reading": "あまり",
        "vi": "(không ~) lắm (+ phủ định)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "ぜんぜん",
        "reading": "ぜんぜん",
        "vi": "hoàn toàn không (+ phủ định)",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "すこし",
        "reading": "すこし",
        "vi": "ít, hơi",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "とても",
        "reading": "とても",
        "vi": "rất",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "たいへん",
        "reading": "たいへん",
        "vi": "cực kỳ, vô cùng",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "どう",
        "reading": "どう",
        "vi": "thế nào",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "そうですね",
        "reading": "そうですね",
        "vi": "vâng, đúng thế",
        "topic": "ST3: 季節・料理"
      },
      {
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "nhiều",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "かかります",
        "reading": "かかります",
        "vi": "mất (thời gian / chi phí)",
        "topic": "Slide / Bài tập"
      },
      {
        "jp": "〜週間 / 〜か月 / 〜年間",
        "reading": "しゅうかん / かげつ / ねんかん",
        "vi": "~ tuần / ~ tháng / ~ năm",
        "topic": "Slide Bài 4"
      },
      {
        "jp": "〜区 / 〜市",
        "reading": "く / し",
        "vi": "quận ~ / thành phố ~",
        "topic": "Kanji 4 • Speaking & Đề thi"
      },
      {
        "jp": "外国",
        "reading": "がいこく",
        "vi": "nước ngoài",
        "topic": "Từ ghép Kanji 4 • Đề thi"
      },
      {
        "jp": "男の人 / 女の人",
        "reading": "おとこのひと / おんなのひと",
        "vi": "người đàn ông / phụ nữ",
        "topic": "Từ ghép Kanji 4 • Đề thi"
      }
    ],
    "grammar": [
      {
        "pattern": "[Nơi] は [Quốc gia/Nơi] の [Phương hướng/Vị trí] です",
        "use": "Nói vị trí địa lý: 北 (bắc), 南 (nam), 東 (đông), 西 (tây), 真ん中 (giữa), 中心 (trung tâm).",
        "example": "ハノイは ベトナムの 北です。／シドニーは オーストラリアの 東です。"
      },
      {
        "pattern": "[Địa điểm 1] から [Địa điểm 2] まで（[Phương tiện] で）どのくらいですか",
        "use": "Hỏi và trả lời thời gian/phương tiện di chuyển. Chú ý: 歩いて (đi bộ) KHÔNG dùng で.",
        "example": "ハノイから ホーチミンまで 飛行機で 2時間くらいです。／うちから 駅まで 歩いて 10分です。"
      },
      {
        "pattern": "N は イAです／イAくないです ・ ナAです／ナAじゃありません",
        "use": "Miêu tả tính chất ở hiện tại. Bất quy tắc: いい ➔ よくないです. Tính từ な không dùng な trước です.",
        "example": "私の町は 大きくないです。／ハノイは 静かじゃありません。"
      },
      {
        "pattern": "N1 は イA＋N2 ／ ナA＋な＋N2 です ・ どんな N ですか",
        "use": "Ghép tính từ bổ nghĩa cho danh từ & hỏi đặc điểm bằng どんな.",
        "example": "A: ハノイは どんな 町ですか。 B: にぎやかな 町です。／おいしい 料理が 多いです。"
      },
      {
        "pattern": "[Địa điểm] に N があります (Tồn tại) vs N1 は N2 があります (Sở hữu)",
        "use": "Nơi tồn tại dùng trợ từ に + N + があります.",
        "example": "私の町に きれいな 川が あります。／私は パソコンが あります。"
      },
      {
        "pattern": "そして (Và) ・ 〜が、〜 (Nhưng)",
        "use": "そして nối 2 câu cùng chiều; が nối 2 vế đối lập.",
        "example": "このビルは 新しいです。そして、きれいです。／私の町は 小さいですが、人が 多いです。"
      },
      {
        "pattern": "〜は [Mùa/Tháng/一年中]、A です & Phó từ (とても/あまり〜ない)",
        "use": "Nói thời tiết theo mùa/tháng. Chú ý: あまり／ぜんぜん đi với thể phủ định.",
        "example": "私の国は 8月、とても 暑いです。／夏は あまり 暑くないです。"
      },
      {
        "pattern": "〜はどうですか ・ 〜ね (Đồng cảm) / 〜よ (Thông báo)",
        "use": "Hỏi cảm nhận bằng どうですか; 〜ね thể hiện đồng cảm.",
        "example": "A: 今日は 涼しいですね。 B: そうですね。／Aさんの国は どうですか。"
      }
    ],
    "kanji": [
      {
        "word": "東",
        "hanviet": "ĐÔNG",
        "kun": "ひがし",
        "on": "とう",
        "reading": "ひがし / とう",
        "meaning": "Hướng đông",
        "compounds": [
          {
            "word": "東",
            "reading": "ひがし",
            "meaning": "phía đông"
          },
          {
            "word": "東京",
            "reading": "とうきょう",
            "meaning": "Tokyo"
          }
        ]
      },
      {
        "word": "京",
        "hanviet": "KINH",
        "kun": "—",
        "on": "きょう",
        "reading": "きょう",
        "meaning": "Kinh đô, kinh thành",
        "compounds": [
          {
            "word": "東京",
            "reading": "とうきょう",
            "meaning": "Tokyo"
          }
        ]
      },
      {
        "word": "名",
        "hanviet": "DANH",
        "kun": "な",
        "on": "めい",
        "reading": "な / めい",
        "meaning": "Tên, nổi tiếng, danh dự",
        "compounds": [
          {
            "word": "名前",
            "reading": "なまえ",
            "meaning": "tên"
          }
        ]
      },
      {
        "word": "前",
        "hanviet": "TIỀN",
        "kun": "まえ",
        "on": "ぜん",
        "reading": "まえ / ぜん",
        "meaning": "Trước, phía trước",
        "compounds": [
          {
            "word": "前",
            "reading": "まえ",
            "meaning": "phía trước"
          },
          {
            "word": "名前",
            "reading": "なまえ",
            "meaning": "tên"
          },
          {
            "word": "前日",
            "reading": "ぜんじつ",
            "meaning": "ngày trước (đó)"
          }
        ]
      },
      {
        "word": "国",
        "hanviet": "QUỐC",
        "kun": "くに",
        "on": "こく",
        "reading": "くに / こく",
        "meaning": "Đất nước, quốc gia",
        "compounds": [
          {
            "word": "国",
            "reading": "くに",
            "meaning": "nước, quốc gia"
          },
          {
            "word": "国語",
            "reading": "こくご",
            "meaning": "quốc ngữ"
          }
        ]
      },
      {
        "word": "男",
        "hanviet": "NAM",
        "kun": "おとこ",
        "on": "だん",
        "reading": "おとこ / だん",
        "meaning": "Đàn ông, con trai",
        "compounds": [
          {
            "word": "男の人",
            "reading": "おとこのひと",
            "meaning": "người đàn ông, nam"
          },
          {
            "word": "男女",
            "reading": "だんじょ",
            "meaning": "nam nữ"
          }
        ]
      },
      {
        "word": "女",
        "hanviet": "NỮ",
        "kun": "おんな",
        "on": "じょ",
        "reading": "おんな / じょ",
        "meaning": "Phụ nữ, con gái",
        "compounds": [
          {
            "word": "女の人",
            "reading": "おんなのひと",
            "meaning": "người phụ nữ, nữ"
          },
          {
            "word": "男女",
            "reading": "だんじょ",
            "meaning": "nam nữ"
          }
        ]
      },
      {
        "word": "区",
        "hanviet": "KHU",
        "kun": "—",
        "on": "く",
        "reading": "く",
        "meaning": "Vùng, quận",
        "compounds": [
          {
            "word": "〜区",
            "reading": "〜く",
            "meaning": "quận ~"
          }
        ]
      },
      {
        "word": "市",
        "hanviet": "THỊ",
        "kun": "いち",
        "on": "し",
        "reading": "し",
        "meaning": "Chợ, thành phố",
        "compounds": [
          {
            "word": "〜市",
            "reading": "〜し",
            "meaning": "thành phố ~"
          }
        ]
      }
    ],
    "reading": "わたしの町はベトナムの北です。にぎやかで、きれいなところです。町の近くに山と川があります。駅まで十分くらいです。ハノイからホーチミンまで飛行機で二時間くらいです。チョコレートやメロンもおいしいです。",
    "speaking": [
      {
        "q": "ハノイからホーチミンまでどのくらいですか。",
        "a": "飛行機で二時間くらいです。"
      },
      {
        "q": "あなたの町はどんなところですか。",
        "a": "きれいで、にぎやかなところです。"
      },
      {
        "q": "あなたの国に何がありますか。",
        "a": "きれいな山や川があります。"
      }
    ],
    "sessions": "Sessions 1–5 (Tiết 1–13): ST1 (Tiết 1–3), Kanji Bài 4 (Tiết 4), ST2 (Tiết 5–8), ST3 (Tiết 9–12), Ôn tập Bài 4 (Tiết 13).",
    "cqs": [
      "CQ1.1–1.3: Giới thiệu tên, vị trí thành phố và thời gian di chuyển từ thành phố lớn đến quê hương.",
      "CQ2.1–2.3: Hỏi đáp đặc điểm thành phố, dùng そして / が nối câu, nhớ 9 Kanji Bài 4.",
      "CQ3.1–3.3: Nói về địa danh nổi tiếng (～に～があります), thời tiết theo mùa & món ăn đặc sản."
    ],
    "speakingCurated": {
      "readingNos": [
        4,
        5,
        6,
        8,
        11,
        12,
        13,
        14,
        34
      ],
      "talkingNos": [
        1,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        28,
        64,
        65,
        66,
        67,
        68
      ],
      "pictureNos": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        40,
        41,
        42,
        43,
        63,
        64,
        65,
        66,
        67,
        68,
        69,
        70,
        71,
        72
      ]
    }
  },
  {
    "id": 5,
    "title": "Bài 5 - 休みの日",
    "vnTitle": "Ngày nghỉ (ST1: 週末 • ST2: 休みの後で • ST3: 今度の休みに)",
    "days": "Sessions 5–10 (Tiết 14–27)",
    "isFoundation": false,
    "objective": "Kể về hoạt động đã làm trong quá khứ, nêu cảm tưởng về ngày nghỉ (quá khứ tính từ), giải thích lý do, nói về sở thích/mong muốn và dự định đi đâu để làm gì.",
    "katakana": [
      {
        "word": "アニメ",
        "note": "katakana ngắn"
      },
      {
        "word": "パソコン",
        "note": "ngoại lai cơ bản"
      },
      {
        "word": "インターネット",
        "note": "katakana dài"
      },
      {
        "word": "テスト",
        "note": "katakana cơ bản"
      }
    ],
    "vocab": [
      {
        "jp": "近く",
        "reading": "ちかく",
        "vi": "gần",
        "topic": "話読聞書"
      },
      {
        "jp": "１日",
        "reading": "いちにち",
        "vi": "một ngày",
        "topic": "話読聞書"
      },
      {
        "jp": "また",
        "reading": "また",
        "vi": "lại",
        "topic": "話読聞書"
      },
      {
        "jp": "今日",
        "reading": "きょう",
        "vi": "hôm nay",
        "topic": "ST1: 週末"
      },
      {
        "jp": "あした",
        "reading": "あした",
        "vi": "ngày mai",
        "topic": "ST1: 週末"
      },
      {
        "jp": "あさって",
        "reading": "あさって",
        "vi": "ngày kia",
        "topic": "ST1: 週末"
      },
      {
        "jp": "きのう",
        "reading": "きのう",
        "vi": "hôm qua",
        "topic": "ST1: 週末"
      },
      {
        "jp": "おととい",
        "reading": "おととい",
        "vi": "hôm kia",
        "topic": "ST1: 週末"
      },
      {
        "jp": "先週",
        "reading": "せんしゅう",
        "vi": "tuần trước",
        "topic": "ST1: 週末"
      },
      {
        "jp": "しゅうまつ",
        "reading": "しゅうまつ",
        "vi": "cuối tuần",
        "topic": "ST1: 週末"
      },
      {
        "jp": "いえ / うち",
        "reading": "いえ / うち",
        "vi": "nhà",
        "topic": "ST1: 週末"
      },
      {
        "jp": "へや",
        "reading": "へや",
        "vi": "phòng",
        "topic": "ST1: 週末"
      },
      {
        "jp": "デパート",
        "reading": "デパート",
        "vi": "bách hóa, trung tâm thương mại",
        "topic": "ST1: 週末"
      },
      {
        "jp": "びじゅつかん",
        "reading": "びじゅつかん",
        "vi": "bảo tàng mỹ thuật",
        "topic": "ST1: 週末"
      },
      {
        "jp": "ゲーム",
        "reading": "ゲーム",
        "vi": "trò chơi",
        "topic": "ST1: 週末"
      },
      {
        "jp": "かぞく",
        "reading": "かぞく",
        "vi": "gia đình",
        "topic": "ST1: 週末"
      },
      {
        "jp": "こいびと",
        "reading": "こいびと",
        "vi": "người yêu",
        "topic": "ST1: 週末"
      },
      {
        "jp": "友達",
        "reading": "ともだち",
        "vi": "bạn",
        "topic": "ST1: 週末"
      },
      {
        "jp": "ルームメイト",
        "reading": "ルームメイト",
        "vi": "bạn cùng phòng",
        "topic": "ST1: 週末"
      },
      {
        "jp": "どこか（へ）",
        "reading": "どこか",
        "vi": "(đi) đâu đó",
        "topic": "ST1: 週末"
      },
      {
        "jp": "会います［会う］",
        "reading": "あいます",
        "vi": "gặp",
        "topic": "ST1: 週末"
      },
      {
        "jp": "つくります［つくる］",
        "reading": "つくります",
        "vi": "làm, chế biến",
        "topic": "ST1: 週末"
      },
      {
        "jp": "買い物・します",
        "reading": "かいものします",
        "vi": "mua hàng, mua sắm",
        "topic": "ST1: 週末"
      },
      {
        "jp": "食事・します",
        "reading": "しょくじします",
        "vi": "ăn uống, dùng bữa",
        "topic": "ST1: 週末"
      },
      {
        "jp": "せんたく・します",
        "reading": "せんたくします",
        "vi": "giặt giũ",
        "topic": "ST1: 週末"
      },
      {
        "jp": "そうじ・します",
        "reading": "そうじします",
        "vi": "dọn vệ sinh",
        "topic": "ST1: 週末"
      },
      {
        "jp": "それから",
        "reading": "それから",
        "vi": "sau đó",
        "topic": "ST1: 週末"
      },
      {
        "jp": "１人で",
        "reading": "ひとりで",
        "vi": "một mình",
        "topic": "ST1: 週末"
      },
      {
        "jp": "けさ",
        "reading": "けさ",
        "vi": "sáng nay",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "先月",
        "reading": "せんげつ",
        "vi": "tháng trước",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "きょねん",
        "reading": "きょねん",
        "vi": "năm ngoái",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "風邪",
        "reading": "かぜ",
        "vi": "bệnh cúm, cảm",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "天気",
        "reading": "てんき",
        "vi": "thời tiết",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "ばんごはん",
        "reading": "ばんごはん",
        "vi": "cơm tối",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "ふく",
        "reading": "ふく",
        "vi": "quần áo",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "のぼります［のぼる］",
        "reading": "のぼります",
        "vi": "leo (núi)",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "はいります［はいる］",
        "reading": "はいります",
        "vi": "vào (suối nước nóng...)",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "いそがしい",
        "reading": "いそがしい",
        "vi": "bận",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "おもしろい",
        "reading": "おもしろい",
        "vi": "thú vị",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "きもちがいい",
        "reading": "きもちがいい",
        "vi": "dễ chịu",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "たかい",
        "reading": "たかい",
        "vi": "đắt",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "やすい",
        "reading": "やすい",
        "vi": "rẻ",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "たのしい",
        "reading": "たのしい",
        "vi": "vui",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "むずかしい",
        "reading": "むずかしい",
        "vi": "khó",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "かんたん（な）",
        "reading": "かんたん",
        "vi": "đơn giản",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "たいへん（な）",
        "reading": "たいへん",
        "vi": "vất vả",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "ひま（な）",
        "reading": "ひま",
        "vi": "nhàn rỗi",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "どうして",
        "reading": "どうして",
        "vi": "tại sao",
        "topic": "ST2: 休みの後で"
      },
      {
        "jp": "今度",
        "reading": "こんど",
        "vi": "lần tới",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "今晩",
        "reading": "こんばん",
        "vi": "tối nay",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "今年",
        "reading": "ことし",
        "vi": "năm nay",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "来年",
        "reading": "らいねん",
        "vi": "sang năm",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "アニメ",
        "reading": "アニメ",
        "vi": "phim hoạt hình",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "え",
        "reading": "え",
        "vi": "bức tranh",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "けしき",
        "reading": "けしき",
        "vi": "phong cảnh",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "じてんしゃ",
        "reading": "じてんしゃ",
        "vi": "xe đạp",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "しゃしん",
        "reading": "しゃしん",
        "vi": "bức ảnh",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "とります［とる］",
        "reading": "とります",
        "vi": "chụp (ảnh)",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "かります［かりる］",
        "reading": "かります",
        "vi": "mượn",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "ほしい",
        "reading": "ほしい",
        "vi": "muốn (có vật)",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "好き（な）",
        "reading": "すき",
        "vi": "thích",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "きらい（な）",
        "reading": "きらい",
        "vi": "ghét",
        "topic": "ST3: 今度の休みに"
      },
      {
        "jp": "りょう",
        "reading": "りょう",
        "vi": "ký túc xá",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "いろいろ（な）",
        "reading": "いろいろ",
        "vi": "nhiều",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "それはよかったですね",
        "reading": "それはよかったですね",
        "vi": "thế thì tốt nhỉ",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "ねむい",
        "reading": "ねむい",
        "vi": "buồn ngủ",
        "topic": "Slide Bài 5"
      },
      {
        "jp": "わすれます［わすれる］",
        "reading": "わすれます",
        "vi": "quên",
        "topic": "Slide Bài 5"
      },
      {
        "jp": "けっこん・します",
        "reading": "けっこんします",
        "vi": "kết hôn",
        "topic": "Bài tập Ngữ pháp 5"
      },
      {
        "jp": "でんきや",
        "reading": "でんきや",
        "vi": "cửa hàng đồ điện",
        "topic": "Slide Bài 5"
      },
      {
        "jp": "ゆうえんち",
        "reading": "ゆうえんち",
        "vi": "công viên giải trí",
        "topic": "Bài tập Từ vựng 5"
      },
      {
        "jp": "びよういん",
        "reading": "びよういん",
        "vi": "tiệm làm tóc",
        "topic": "Bài tập Từ vựng 5"
      },
      {
        "jp": "見学",
        "reading": "けんがく",
        "vi": "tham quan học tập",
        "topic": "Từ ghép Kanji 5 • Speaking"
      },
      {
        "jp": "休日",
        "reading": "きゅうじつ",
        "vi": "ngày nghỉ",
        "topic": "Từ ghép Kanji 5 • Đề thi"
      },
      {
        "jp": "先日",
        "reading": "せんじつ",
        "vi": "hôm trước",
        "topic": "Từ ghép Kanji 5 • Đề thi"
      }
    ],
    "grammar": [
      {
        "pattern": "Vました / Vませんでした",
        "use": "Diễn tả hành động đã làm hoặc đã không làm trong quá khứ.",
        "example": "昨日、友達に 会いました。／うちで 料理を 作りませんでした。"
      },
      {
        "pattern": "どこか（へ）行きましたか ・ 何か（を）〜ましたか",
        "use": "Hỏi bất định: có đi đâu / làm gì không. Phủ định toàn phần dùng どこへも〜ません / 何も〜ません.",
        "example": "A: 昨日、どこかへ 行きましたか。 B: いいえ、どこへも 行きませんでした。"
      },
      {
        "pattern": "[Người] と Vました ・ 1人で ・ それから",
        "use": "Trợ từ と chỉ người cùng làm; 1人で là một mình; それから là 'sau đó'.",
        "example": "友達と 映画を 見ました。それから、レストランで 食事しました。"
      },
      {
        "pattern": "イAかったです / イAくなかったです",
        "use": "Quá khứ tính từ đuôi い. Chú ý đặc biệt: いい ➔ よかったです / よくなかったです.",
        "example": "先週の 旅行は とても 楽しかったです。／天気は あまり よくなかったです。"
      },
      {
        "pattern": "ナA・N でした / じゃありませんでした ・ どうでしたか",
        "use": "Quá khứ tính từ đuôi な & danh từ; hỏi cảm nhận quá khứ dùng どうでしたか.",
        "example": "A: テストは どうでしたか。 B: 簡単でした。／暇じゃありませんでした。"
      },
      {
        "pattern": "どうして 〜ですか — 〜から（です）",
        "use": "Hỏi và trả lời nguyên nhân, lý do.",
        "example": "A: どうして 学校へ 行きませんでしたか。 B: 風邪でしたから。"
      },
      {
        "pattern": "N が 好きです / 嫌いです",
        "use": "Diễn đạt sở thích hay không thích, luôn dùng trợ từ が.",
        "example": "私は 日本料理が 好きです。／肉が あまり 好きではありません。"
      },
      {
        "pattern": "N が ほしいです / ほしくないです",
        "use": "Mong muốn có vật gì (chỉ dùng cho ngôi 1 & hỏi ngôi 2), trợ từ が.",
        "example": "A: 今、何が ほしいですか。 B: 新しい パソコンが ほしいです。"
      },
      {
        "pattern": "V（bỏ ます）たいです / たくないです",
        "use": "Diễn đạt mong muốn làm gì ở hiện tại/tương lai.",
        "example": "春休みに 北海道へ 行きたいです。／勉強したくないです。"
      },
      {
        "pattern": "[Địa điểm] へ [V bỏ ます / Danh động từ] に 行きます / 来ます / 帰ります",
        "use": "Đi đến đâu để làm gì. Danh động từ (食事, 買い物, 勉強...) bỏ します ghép trực tiếp với に.",
        "example": "新宿へ 映画を 見に 行きます。／デパートへ 買い物に 行きます。"
      }
    ],
    "kanji": [
      {
        "word": "先",
        "hanviet": "TIÊN",
        "kun": "さき",
        "on": "せん",
        "reading": "せん / さき",
        "meaning": "Trước",
        "compounds": [
          {
            "word": "先生",
            "reading": "せんせい",
            "meaning": "giáo viên"
          },
          {
            "word": "先月",
            "reading": "せんげつ",
            "meaning": "tháng trước"
          },
          {
            "word": "先週",
            "reading": "せんしゅう",
            "meaning": "tuần trước"
          },
          {
            "word": "先日",
            "reading": "せんじつ",
            "meaning": "hôm trước"
          }
        ]
      },
      {
        "word": "週",
        "hanviet": "CHU",
        "kun": "—",
        "on": "しゅう",
        "reading": "しゅう",
        "meaning": "Tuần",
        "compounds": [
          {
            "word": "先週",
            "reading": "せんしゅう",
            "meaning": "tuần trước"
          },
          {
            "word": "毎週",
            "reading": "まいしゅう",
            "meaning": "mỗi tuần"
          },
          {
            "word": "〜週間",
            "reading": "〜しゅうかん",
            "meaning": "～tuần (số lượng)"
          }
        ]
      },
      {
        "word": "毎",
        "hanviet": "MỖI",
        "kun": "—",
        "on": "まい",
        "reading": "まい",
        "meaning": "Các, mỗi",
        "compounds": [
          {
            "word": "毎日",
            "reading": "まいにち",
            "meaning": "mỗi ngày"
          },
          {
            "word": "毎週",
            "reading": "まいしゅう",
            "meaning": "mỗi tuần"
          },
          {
            "word": "毎月",
            "reading": "まいげつ / まいつき",
            "meaning": "mỗi tháng"
          },
          {
            "word": "毎年",
            "reading": "まいとし",
            "meaning": "mỗi năm"
          }
        ]
      },
      {
        "word": "午",
        "hanviet": "NGỌ",
        "kun": "—",
        "on": "ご",
        "reading": "ご",
        "meaning": "Buổi trưa",
        "compounds": [
          {
            "word": "午前",
            "reading": "ごぜん",
            "meaning": "buổi sáng (AM)"
          },
          {
            "word": "午後",
            "reading": "ごご",
            "meaning": "buổi chiều (PM)"
          }
        ]
      },
      {
        "word": "後",
        "hanviet": "HẬU",
        "kun": "うし・ろ / あと",
        "on": "ご",
        "reading": "ご / うしろ / あと",
        "meaning": "Sau, phía sau",
        "compounds": [
          {
            "word": "午後",
            "reading": "ごご",
            "meaning": "buổi chiều (PM)"
          },
          {
            "word": "後ろ",
            "reading": "うしろ",
            "meaning": "phía sau"
          },
          {
            "word": "後",
            "reading": "あと",
            "meaning": "sau đó"
          },
          {
            "word": "前後",
            "reading": "ぜんご",
            "meaning": "trước sau"
          }
        ]
      },
      {
        "word": "見",
        "hanviet": "KIẾN",
        "kun": "み・ます",
        "on": "けん",
        "reading": "み・ます / けん",
        "meaning": "Xem, ngắm",
        "compounds": [
          {
            "word": "見ます",
            "reading": "みます",
            "meaning": "xem"
          },
          {
            "word": "見学",
            "reading": "けんがく",
            "meaning": "kiến tập"
          },
          {
            "word": "見物",
            "reading": "けんぶつ",
            "meaning": "ngắm cảnh"
          }
        ]
      },
      {
        "word": "食",
        "hanviet": "THỰC",
        "kun": "た・べます",
        "on": "しょく",
        "reading": "た・べます / しょく",
        "meaning": "Ăn",
        "compounds": [
          {
            "word": "食べます",
            "reading": "たべます",
            "meaning": "ăn"
          },
          {
            "word": "食事します",
            "reading": "しょくじします",
            "meaning": "dùng bữa"
          },
          {
            "word": "飲食",
            "reading": "いんしょく",
            "meaning": "ẩm thực"
          },
          {
            "word": "食べ物",
            "reading": "たべもの",
            "meaning": "đồ ăn"
          }
        ]
      },
      {
        "word": "飲",
        "hanviet": "ẨM",
        "kun": "の・みます",
        "on": "いん",
        "reading": "の・みます / いん",
        "meaning": "Uống",
        "compounds": [
          {
            "word": "飲みます",
            "reading": "のみます",
            "meaning": "uống"
          },
          {
            "word": "飲食",
            "reading": "いんしょく",
            "meaning": "ẩm thực"
          },
          {
            "word": "飲み物",
            "reading": "のみもの",
            "meaning": "đồ uống"
          },
          {
            "word": "飲み水",
            "reading": "のみみず",
            "meaning": "nước uống"
          }
        ]
      },
      {
        "word": "買",
        "hanviet": "MÃI",
        "kun": "か・います",
        "on": "ばい",
        "reading": "か・います / ばい",
        "meaning": "Mua sắm",
        "compounds": [
          {
            "word": "買います",
            "reading": "かいます",
            "meaning": "mua"
          },
          {
            "word": "買い物します",
            "reading": "かいものします",
            "meaning": "shopping, mua sắm"
          }
        ]
      },
      {
        "word": "物",
        "hanviet": "VẬT",
        "kun": "もの",
        "on": "ぶつ / もつ",
        "reading": "もの / ぶつ",
        "meaning": "Đồ vật, động vật",
        "compounds": [
          {
            "word": "買い物します",
            "reading": "かいものします",
            "meaning": "shopping, mua sắm"
          },
          {
            "word": "食べ物",
            "reading": "たべもの",
            "meaning": "đồ ăn"
          },
          {
            "word": "飲み物",
            "reading": "のみもの",
            "meaning": "đồ uống"
          },
          {
            "word": "人物",
            "reading": "じんぶつ",
            "meaning": "nhân vật"
          },
          {
            "word": "見物",
            "reading": "けんぶつ",
            "meaning": "ngắm cảnh"
          }
        ]
      },
      {
        "word": "行",
        "hanviet": "HÀNH",
        "kun": "い・きます",
        "on": "こう",
        "reading": "い・きます / こう",
        "meaning": "Đi",
        "compounds": [
          {
            "word": "行きます",
            "reading": "いきます",
            "meaning": "đi"
          }
        ]
      },
      {
        "word": "休",
        "hanviet": "HƯU",
        "kun": "やす・み / やす・みます",
        "on": "きゅう",
        "reading": "やす・みます / きゅう",
        "meaning": "Nghỉ ngơi",
        "compounds": [
          {
            "word": "休みます",
            "reading": "やすみます",
            "meaning": "nghỉ ngơi"
          },
          {
            "word": "休日",
            "reading": "きゅうじつ",
            "meaning": "ngày nghỉ"
          },
          {
            "word": "休みの日",
            "reading": "やすみのひ",
            "meaning": "ngày nghỉ"
          }
        ]
      }
    ],
    "reading": "先週の土曜日、友だちと公園へ行きました。天気がよかったですから、写真をたくさん撮りました。それから、レストランで食事をしました。食べ物はおいしかったです。夜はアニメを見ました。とても楽しかったです。",
    "speaking": [
      {
        "q": "きのう、どこかへ行きましたか。",
        "a": "はい、公園へ行きました。/ いいえ、どこへも行きませんでした。"
      },
      {
        "q": "旅行はどうでしたか。",
        "a": "とても楽しかったです。"
      },
      {
        "q": "何がほしいですか。",
        "a": "新しいパソコンがほしいです。"
      }
    ],
    "sessions": "Sessions 5–10 (Tiết 14–27): ST1 (Tiết 14–17), ST2 (Tiết 18–21), ST3 (Tiết 22–25), Ôn tập & Kanji Bài 5 (Tiết 26–27). Small Test 1 (Bài 4–5) ở Tiết 31.",
    "cqs": [
      "CQ6.1–6.4: Phân biệt どこか/何か với どこへ/何を, kể các hoạt động cuối tuần đã làm trong quá khứ.",
      "CQ7.1–7.4: Chia quá khứ tính từ い/な/N, hỏi thăm trải nghiệm どうでしたか, giải thích lý do どうして～から.",
      "CQ8.1–8.4: Diễn tả thích/ghét, muốn có Nがほしい, muốn làm Vたい và đi đâu để làm gì Vに行く."
    ],
    "speakingCurated": {
      "readingNos": [
        3,
        7,
        10,
        15,
        16,
        17,
        18,
        19,
        20,
        27,
        29,
        30,
        32,
        33
      ],
      "talkingNos": [
        2,
        6,
        9,
        12,
        13,
        23,
        24,
        25,
        26,
        27,
        29,
        30,
        31,
        32,
        33,
        35,
        36,
        38
      ],
      "pictureNos": [
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33
      ]
    }
  },
  {
    "id": 6,
    "title": "Bài 6 - 一緒に！",
    "vnTitle": "Cùng nhau nhé! (ST1: 一緒に行きませんか • ST2: どちらがいいですか • ST3: 約束)",
    "days": "Sessions 10–14 (Tiết 29–42)",
    "isFoundation": false,
    "objective": "Mời rủ bạn tham gia hoạt động, nhận lời hoặc từ chối lịch sự, sử dụng trợ số từ, so sánh hơn/so sánh nhất để thảo luận và thống nhất địa điểm, lịch hẹn.",
    "katakana": [
      {
        "word": "カラオケ",
        "note": "katakana cơ bản"
      },
      {
        "word": "コンサート",
        "note": "trường âm ー"
      },
      {
        "word": "チケット",
        "note": "âm ngắt nhỏ"
      },
      {
        "word": "ジャズ",
        "note": "âm ngoại lai"
      }
    ],
    "vocab": [
      {
        "jp": "ソース",
        "reading": "ソース",
        "vi": "nước sốt",
        "topic": "話読聞書"
      },
      {
        "jp": "ピザ",
        "reading": "ピザ",
        "vi": "bánh pizza",
        "topic": "話読聞書"
      },
      {
        "jp": "皆さん",
        "reading": "みなさん",
        "vi": "các bạn, quý vị",
        "topic": "話読聞書"
      },
      {
        "jp": "今週",
        "reading": "こんしゅう",
        "vi": "tuần này",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "来週",
        "reading": "らいしゅう",
        "vi": "tuần sau",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "今月",
        "reading": "こんげつ",
        "vi": "tháng này",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "来月",
        "reading": "らいげつ",
        "vi": "tháng sau",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "カラオケ",
        "reading": "カラオケ",
        "vi": "karaoke",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "コンサート",
        "reading": "コンサート",
        "vi": "buổi hòa nhạc",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "しあい",
        "reading": "しあい",
        "vi": "trận đấu",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "セール",
        "reading": "セール",
        "vi": "bán hạ giá",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "チケット",
        "reading": "チケット",
        "vi": "vé",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "ちず",
        "reading": "ちず",
        "vi": "bản đồ",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "ドライブ",
        "reading": "ドライブ",
        "vi": "lái ô tô đi chơi",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "みずぎ",
        "reading": "みずぎ",
        "vi": "quần áo tắm",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "やきゅう",
        "reading": "やきゅう",
        "vi": "bóng chày",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "やくそく",
        "reading": "やくそく",
        "vi": "hẹn, lời hẹn",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "ようじ",
        "reading": "ようじ",
        "vi": "công chuyện, việc bận",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "〜まい",
        "reading": "まい",
        "vi": "~ tờ / cái (đếm vật mỏng)",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "あります［ある］",
        "reading": "あります",
        "vi": "có (sự kiện, vé, việc)",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "ざんねん（な）",
        "reading": "ざんねん",
        "vi": "tiếc, đáng tiếc",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "いっしょに",
        "reading": "いっしょに",
        "vi": "cùng nhau",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "いいですね",
        "reading": "いいですね",
        "vi": "thích nhỉ, được đấy",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "ああ",
        "reading": "ああ",
        "vi": "ôi",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "すみません",
        "reading": "すみません",
        "vi": "xin lỗi",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "またこんど",
        "reading": "またこんど",
        "vi": "hẹn lần tới",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "わあ",
        "reading": "わあ",
        "vi": "ôi, chà",
        "topic": "ST1: 一緒に行きませんか"
      },
      {
        "jp": "食べ物",
        "reading": "たべもの",
        "vi": "đồ ăn",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "飲み物",
        "reading": "のみもの",
        "vi": "đồ uống",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "やきにく",
        "reading": "やきにく",
        "vi": "thịt nướng",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "ラーメン",
        "reading": "ラーメン",
        "vi": "mì ramen",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "たべほうだい",
        "reading": "たべほうだい",
        "vi": "ăn buffet thỏa thích",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "コース",
        "reading": "コース",
        "vi": "set / bộ món ăn",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "いざかや",
        "reading": "いざかや",
        "vi": "quán nhậu Nhật",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "えいがかん",
        "reading": "えいがかん",
        "vi": "rạp chiếu phim",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "ちかてつ",
        "reading": "ちかてつ",
        "vi": "tàu điện ngầm",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "かしゅ",
        "reading": "かしゅ",
        "vi": "ca sĩ",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "きせつ",
        "reading": "きせつ",
        "vi": "mùa",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "コメディー",
        "reading": "コメディー",
        "vi": "hài kịch, phim hài",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "ジャズ",
        "reading": "ジャズ",
        "vi": "nhạc jazz",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "ツアー",
        "reading": "ツアー",
        "vi": "tour du lịch",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "どちら",
        "reading": "どちら",
        "vi": "cái nào, bên nào",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "どちらも",
        "reading": "どちらも",
        "vi": "cái nào cũng được / cả hai",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "近い",
        "reading": "ちかい",
        "vi": "gần",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "とおい",
        "reading": "とおい",
        "vi": "xa",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "はやい",
        "reading": "はやい",
        "vi": "sớm, nhanh",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "ひろい",
        "reading": "ひろい",
        "vi": "rộng",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "いちばん",
        "reading": "いちばん",
        "vi": "nhất, số một",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "ぜんぶ",
        "reading": "ぜんぶ",
        "vi": "toàn bộ",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "そうですねえ",
        "reading": "そうですねえ",
        "vi": "à, vâng...",
        "topic": "ST2: どちらがいいですか"
      },
      {
        "jp": "おこのみやき",
        "reading": "おこのみやき",
        "vi": "bánh xèo Nhật",
        "topic": "ST3: 約束"
      },
      {
        "jp": "すきやき",
        "reading": "すきやき",
        "vi": "lẩu thịt bò Nhật sukiyaki",
        "topic": "ST3: 約束"
      },
      {
        "jp": "あそびます［あそぶ］",
        "reading": "あそびます",
        "vi": "chơi",
        "topic": "ST3: 約束"
      },
      {
        "jp": "ぜひ",
        "reading": "ぜひ",
        "vi": "nhất định",
        "topic": "ST3: 約束"
      },
      {
        "jp": "まだ",
        "reading": "まだ",
        "vi": "chưa",
        "topic": "ST3: 約束"
      },
      {
        "jp": "もう",
        "reading": "もう",
        "vi": "rồi",
        "topic": "ST3: 約束"
      },
      {
        "jp": "そうしましょう",
        "reading": "そうしましょう",
        "vi": "chúng ta làm thế nhé",
        "topic": "ST3: 約束"
      },
      {
        "jp": "わかりました",
        "reading": "わかりました",
        "vi": "hiểu rồi",
        "topic": "ST3: 約束"
      },
      {
        "jp": "（お）みせ",
        "reading": "おみせ",
        "vi": "cửa hàng",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "たのしみです",
        "reading": "たのしみです",
        "vi": "tôi rất mong đợi điều đó",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "よかった",
        "reading": "よかった",
        "vi": "tốt quá",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "プレゼント",
        "reading": "プレゼント",
        "vi": "quà tặng",
        "topic": "Slide / Bài tập"
      },
      {
        "jp": "〜さつ",
        "reading": "さつ",
        "vi": "~ quyển (sách, tạp chí, từ điển)",
        "topic": "Slide Bài 6"
      },
      {
        "jp": "〜本",
        "reading": "ほん / ぼん / ぽん",
        "vi": "~ cây, chai (vật thon dài)",
        "topic": "Slide Bài 6 • Speaking"
      },
      {
        "jp": "きって",
        "reading": "きって",
        "vi": "tem thư",
        "topic": "Slide Bài 6"
      },
      {
        "jp": "はがき",
        "reading": "はがき",
        "vi": "bưu thiếp",
        "topic": "Slide Bài 6"
      },
      {
        "jp": "くすり",
        "reading": "くすり",
        "vi": "thuốc",
        "topic": "Slide Bài 6"
      },
      {
        "jp": "おそい",
        "reading": "おそい",
        "vi": "muộn",
        "topic": "Slide & Bài tập 6"
      },
      {
        "jp": "しゅくだい",
        "reading": "しゅくだい",
        "vi": "bài tập về nhà",
        "topic": "Slide & PT Bài 6"
      },
      {
        "jp": "辞書",
        "reading": "じしょ",
        "vi": "từ điển",
        "topic": "Slide & Kanji 6"
      },
      {
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "báo chí",
        "topic": "Từ ghép Kanji 6 • Đề thi"
      },
      {
        "jp": "会話",
        "reading": "かいわ",
        "vi": "hội thoại",
        "topic": "Từ ghép Kanji 6 • Đề thi"
      },
      {
        "jp": "帰国",
        "reading": "きこく",
        "vi": "về nước",
        "topic": "Từ ghép Kanji 6 • Đề thi"
      },
      {
        "jp": "言葉",
        "reading": "ことば",
        "vi": "từ vựng, lời nói",
        "topic": "Từ ghép Kanji 6 • Bài tập"
      },
      {
        "jp": "言語",
        "reading": "げんご",
        "vi": "ngôn ngữ",
        "topic": "Từ ghép Kanji 6–7 • Đề thi"
      },
      {
        "jp": "読書",
        "reading": "どくしょ",
        "vi": "đọc sách",
        "topic": "Từ ghép Kanji 6 • Ôn Bài 1 & Đề thi"
      }
    ],
    "grammar": [
      {
        "pattern": "Vませんか ・ Vましょう ・ 〜はちょっと…",
        "use": "Rủ rê lịch sự (Vませんか), đồng ý cùng làm (いいですね。Vましょう), từ chối khéo (すみません、〜はちょっと…).",
        "example": "A: 一緒に 映画を 見に行きませんか。 B: いいですね。行きましょう。／すみません、今晩は ちょっと…。"
      },
      {
        "pattern": "[Địa điểm] で [Sự kiện] が あります",
        "use": "Sự kiện/lễ hội/trận đấu diễn ra ở đâu dùng trợ từ で (khác với vật tồn tại dùng に).",
        "example": "明日、横浜で 野球の 試合が あります。"
      },
      {
        "pattern": "N が [Số lượng + Trợ số từ: 〜枚/本/冊/つ] あります",
        "use": "Nêu số lượng đồ vật hiện có với trợ số từ (助数詞) tương ứng.",
        "example": "コンサートの チケットが 2枚 あります。／辞書が 2冊 あります。"
      },
      {
        "pattern": "[Phạm vi] で [N/Ai/Ở đâu/Khi nào] が いちばん A です",
        "use": "So sánh nhất trong một phạm vi (何/誰/どこ/いつ).",
        "example": "スポーツで サッカーが いちばん 好きです。／1年で 8月が いちばん 暑いです。"
      },
      {
        "pattern": "N1 と N2 と どちらが A ですか — N のほうが A です / どちらも A です",
        "use": "So sánh chọn lựa giữa 2 đối tượng.",
        "example": "A: バスと 地下鉄と どちらが 速いですか。 B: 地下鉄のほうが 速いです。"
      },
      {
        "pattern": "N1 は N2 より（ちょっと／ずっと）A です",
        "use": "So sánh hơn: N1 hơn N2. Thêm ちょっと (một chút) hoặc ずっと (hơn hẳn).",
        "example": "東京は 大阪より ずっと 人が多いです。"
      },
      {
        "pattern": "もう Vましたか — はい、もう Vました / いいえ、まだです",
        "use": "Hỏi đã từng làm hay hoàn thành việc gì chưa.",
        "example": "A: もう お好み焼きを 食べましたか。 B: いいえ、まだです。"
      },
      {
        "pattern": "〜はどうですか ・ 〜ね (Xác nhận) vs 〜よ (Báo mới)",
        "use": "〜はどうですか để gợi ý phương án; 〜ね xác nhận lại lịch hẹn; 〜よ cung cấp thông tin mới.",
        "example": "ラーメンは どうですか。／5時に 新宿駅ですね。／ベトナムは とても きれいですよ。"
      }
    ],
    "kanji": [
      {
        "word": "今",
        "hanviet": "KIM",
        "kun": "いま",
        "on": "こん",
        "reading": "いま / こん",
        "meaning": "Bây giờ, hiện tại",
        "compounds": [
          {
            "word": "今",
            "reading": "いま",
            "meaning": "bây giờ"
          },
          {
            "word": "今日",
            "reading": "きょう",
            "meaning": "hôm nay"
          },
          {
            "word": "今年",
            "reading": "ことし",
            "meaning": "năm nay"
          },
          {
            "word": "今月",
            "reading": "こんげつ",
            "meaning": "tháng này"
          },
          {
            "word": "今週",
            "reading": "こんしゅう",
            "meaning": "tuần này"
          }
        ]
      },
      {
        "word": "来",
        "hanviet": "LAI",
        "kun": "き・ます",
        "on": "らい",
        "reading": "き・ます / らい",
        "meaning": "Đến, tương lai",
        "compounds": [
          {
            "word": "来ます",
            "reading": "きます",
            "meaning": "đến"
          },
          {
            "word": "来週",
            "reading": "らいしゅう",
            "meaning": "tuần tới"
          },
          {
            "word": "来月",
            "reading": "らいげつ",
            "meaning": "tháng tới"
          },
          {
            "word": "来年",
            "reading": "らいねん",
            "meaning": "năm tới"
          },
          {
            "word": "来日",
            "reading": "らいにち",
            "meaning": "đến Nhật Bản"
          }
        ]
      },
      {
        "word": "帰",
        "hanviet": "QUY",
        "kun": "かえ・ります",
        "on": "き",
        "reading": "かえ・ります / き",
        "meaning": "Trở về",
        "compounds": [
          {
            "word": "帰ります",
            "reading": "かえります",
            "meaning": "trở về"
          },
          {
            "word": "帰国",
            "reading": "きこく",
            "meaning": "về nước"
          },
          {
            "word": "日帰り",
            "reading": "ひがえり",
            "meaning": "đi về trong ngày"
          }
        ]
      },
      {
        "word": "会",
        "hanviet": "HỘI",
        "kun": "あ・います",
        "on": "かい",
        "reading": "あ・います / かい",
        "meaning": "Gặp gỡ, hội họp",
        "compounds": [
          {
            "word": "会います",
            "reading": "あいます",
            "meaning": "gặp"
          },
          {
            "word": "会社",
            "reading": "かいしゃ",
            "meaning": "công ty"
          },
          {
            "word": "会話",
            "reading": "かいわ",
            "meaning": "hội thoại"
          },
          {
            "word": "会見",
            "reading": "かいけん",
            "meaning": "hội kiến"
          },
          {
            "word": "国会",
            "reading": "こっかい",
            "meaning": "quốc hội"
          },
          {
            "word": "飲み会",
            "reading": "のみかい",
            "meaning": "tiệc giao lưu, tiệc uống"
          }
        ]
      },
      {
        "word": "社",
        "hanviet": "XÃ",
        "kun": "やしろ",
        "on": "しゃ",
        "reading": "しゃ",
        "meaning": "Công ty, xã hội",
        "compounds": [
          {
            "word": "会社",
            "reading": "かいしゃ",
            "meaning": "công ty"
          },
          {
            "word": "社会",
            "reading": "しゃかい",
            "meaning": "xã hội"
          }
        ]
      },
      {
        "word": "聞",
        "hanviet": "VĂN",
        "kun": "き・きます",
        "on": "ぶん",
        "reading": "き・きます / ぶん",
        "meaning": "Nghe, hỏi",
        "compounds": [
          {
            "word": "聞きます",
            "reading": "ききます",
            "meaning": "nghe / hỏi"
          },
          {
            "word": "新聞",
            "reading": "しんぶん",
            "meaning": "báo chí"
          }
        ]
      },
      {
        "word": "読",
        "hanviet": "ĐỘC",
        "kun": "よ・みます",
        "on": "どく",
        "reading": "よ・みます / どく",
        "meaning": "Đọc",
        "compounds": [
          {
            "word": "読みます",
            "reading": "よみます",
            "meaning": "đọc"
          },
          {
            "word": "読書",
            "reading": "どくしょ",
            "meaning": "đọc sách"
          },
          {
            "word": "読み物",
            "reading": "よみもの",
            "meaning": "sách báo đọc"
          }
        ]
      },
      {
        "word": "書",
        "hanviet": "THƯ",
        "kun": "か・きます",
        "on": "しょ",
        "reading": "か・きます / しょ",
        "meaning": "Viết",
        "compounds": [
          {
            "word": "書きます",
            "reading": "かきます",
            "meaning": "viết"
          },
          {
            "word": "辞書",
            "reading": "じしょ",
            "meaning": "từ điển"
          },
          {
            "word": "読書",
            "reading": "どくしょ",
            "meaning": "đọc sách"
          },
          {
            "word": "書き物",
            "reading": "かきもの",
            "meaning": "đồ viết"
          }
        ]
      },
      {
        "word": "話",
        "hanviet": "THOẠI",
        "kun": "はなし / はな・します",
        "on": "わ",
        "reading": "はなし / わ",
        "meaning": "Nói chuyện, câu chuyện",
        "compounds": [
          {
            "word": "話します",
            "reading": "はなします",
            "meaning": "nói chuyện"
          },
          {
            "word": "話",
            "reading": "はなし",
            "meaning": "câu chuyện"
          },
          {
            "word": "会話",
            "reading": "かいわ",
            "meaning": "hội thoại"
          },
          {
            "word": "電話",
            "reading": "でんわ",
            "meaning": "điện thoại"
          }
        ]
      },
      {
        "word": "寺",
        "hanviet": "TỰ",
        "kun": "てら",
        "on": "じ",
        "reading": "てら / じ",
        "meaning": "Chùa (bộ thủ / chữ)",
        "compounds": [
          {
            "word": "お寺",
            "reading": "おてら",
            "meaning": "chùa"
          }
        ]
      },
      {
        "word": "言",
        "hanviet": "NGÔN",
        "kun": "い・います",
        "on": "げん / ごん",
        "reading": "い・います / げん",
        "meaning": "Nói (bộ thủ / chữ)",
        "compounds": [
          {
            "word": "言います",
            "reading": "いいます",
            "meaning": "nói"
          },
          {
            "word": "言葉",
            "reading": "ことば",
            "meaning": "từ vựng"
          },
          {
            "word": "言語",
            "reading": "げんご",
            "meaning": "ngôn ngữ"
          }
        ]
      },
      {
        "word": "貝",
        "hanviet": "BỐI",
        "kun": "かい",
        "on": "—",
        "reading": "かい",
        "meaning": "Con sò, vỏ ốc (bộ thủ / chữ)",
        "compounds": [
          {
            "word": "貝",
            "reading": "かい",
            "meaning": "sò, ốc"
          }
        ]
      },
      {
        "word": "田",
        "hanviet": "ĐIỀN",
        "kun": "た",
        "on": "でん",
        "reading": "た / でん",
        "meaning": "Ruộng (bộ thủ / chữ)",
        "compounds": [
          {
            "word": "水田",
            "reading": "すいでん",
            "meaning": "ruộng lúa nước"
          },
          {
            "word": "田中さん",
            "reading": "たなかさん",
            "meaning": "anh Tanaka"
          },
          {
            "word": "田んぼ",
            "reading": "たんぼ",
            "meaning": "cánh đồng"
          }
        ]
      },
      {
        "word": "力",
        "hanviet": "LỰC",
        "kun": "ちから",
        "on": "りょく / りき",
        "reading": "ちから / りょく",
        "meaning": "Sức lực (bộ thủ / chữ)",
        "compounds": [
          {
            "word": "力",
            "reading": "ちから",
            "meaning": "sức lực"
          },
          {
            "word": "水力",
            "reading": "すいりょく",
            "meaning": "thủy lực"
          },
          {
            "word": "火力",
            "reading": "かりょく",
            "meaning": "hỏa lực"
          }
        ]
      },
      {
        "word": "門",
        "hanviet": "MÔN",
        "kun": "—",
        "on": "もん",
        "reading": "もん",
        "meaning": "Cánh cổng (bộ thủ / chữ)",
        "compounds": [
          {
            "word": "大学の門",
            "reading": "だいがくのもん",
            "meaning": "cổng trường đại học"
          },
          {
            "word": "学校の門",
            "reading": "がっこうのもん",
            "meaning": "cổng trường học"
          }
        ]
      }
    ],
    "reading": "来週、友だちとコンサートへ行きます。チケットが二枚あります。今月は忙しいですが、土曜日の夜は大丈夫です。映画館もいいですが、わたしはジャズのコンサートのほうが好きです。五時に駅で会いましょう。楽しみですね。",
    "speaking": [
      {
        "q": "今晩、一緒にご飯を食べに行きませんか。",
        "a": "いいですね。行きましょう。/ すみません、今日はちょっと……。"
      },
      {
        "q": "夏と冬とどちらが好きですか。",
        "a": "夏のほうが好きです。"
      },
      {
        "q": "もうその映画を見ましたか。",
        "a": "はい、見ました。/ いいえ、まだです。"
      }
    ],
    "sessions": "Sessions 10–14 (Tiết 29–42): ST1 (Tiết 29–33, có Small Test 1 ở Tiết 31), ST2 (Tiết 34–37), ST3 (Tiết 38–40), Kanji & Ôn tập Bài 6 (Tiết 41–42).",
    "cqs": [
      "CQ11.1–11.5: Phân biệt Vませんか vs Vましょう, từ chối bằng すみません、ちょっと… và nêu lý do, nói sự kiện tại [Địa điểm]で.",
      "CQ12.1–12.4 & 13.1–13.3: Dùng trợ số từ (〜枚), so sánh nhất (〜で〜がいちばん), so sánh chọn 2 (どちらが), so sánh hơn (〜より).",
      "CQ13.4–14.3: Hỏi đáp もう〜ましたか/まだです, gợi ý Nはどうですか, phân biệt ね vs よ và 15 Kanji Bài 6."
    ],
    "speakingCurated": {
      "readingNos": [
        21,
        22,
        23
      ],
      "talkingNos": [
        3,
        4,
        7,
        10,
        11,
        34,
        37,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54
      ],
      "pictureNos": [
        34,
        35,
        36,
        37,
        38,
        39
      ]
    }
  },
  {
    "id": 7,
    "title": "Bài 7 - 友達の家で",
    "vnTitle": "Ở nhà bạn bè (ST1: 道がわかりません • ST2: パーティーの準備 • ST3: みんなで楽しいパーティー)",
    "days": "Sessions 15–19 (Tiết 43–56)",
    "isFoundation": false,
    "objective": "Hỏi và chỉ vị trí người/vật khi lạc đường, chia động từ thể て, nhờ vả lịch sự (Vてください), hỏi cách làm (V方), mô tả hành động đang diễn ra (Vています) và đề nghị giúp đỡ (Vましょうか).",
    "katakana": [
      {
        "word": "アパート",
        "note": "trường âm ー"
      },
      {
        "word": "ポスト",
        "note": "katakana cơ bản"
      },
      {
        "word": "スプーン",
        "note": "trường âm ー"
      },
      {
        "word": "ギター",
        "note": "trường âm ー"
      }
    ],
    "vocab": [
      {
        "jp": "アパート",
        "reading": "アパート",
        "vi": "nhà chung cư",
        "topic": "話読聞書"
      },
      {
        "jp": "かいさつ",
        "reading": "かいさつ",
        "vi": "cổng soát vé",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "木",
        "reading": "き",
        "vi": "cây",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "こうばん",
        "reading": "こうばん",
        "vi": "đồn cảnh sát",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "じどうはんばいき",
        "reading": "じどうはんばいき",
        "vi": "máy bán hàng tự động",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "バスてい",
        "reading": "バスてい",
        "vi": "điểm đỗ xe buýt",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "ポスト",
        "reading": "ポスト",
        "vi": "hòm thư bưu điện",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "花",
        "reading": "はな",
        "vi": "hoa",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "いぬ",
        "reading": "いぬ",
        "vi": "chó",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "間",
        "reading": "あいだ",
        "vi": "giữa (2 vật/địa điểm)",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "上",
        "reading": "うえ",
        "vi": "trên",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "した",
        "reading": "した",
        "vi": "dưới",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "近く",
        "reading": "ちかく",
        "vi": "gần",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "となり",
        "reading": "となり",
        "vi": "bên cạnh (cùng loại)",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "中",
        "reading": "なか",
        "vi": "trong",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "外",
        "reading": "そと",
        "vi": "ngoài",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "前",
        "reading": "まえ",
        "vi": "trước",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "後ろ",
        "reading": "うしろ",
        "vi": "sau",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "よこ",
        "reading": "よこ",
        "vi": "bên cạnh",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "むかえにいきます",
        "reading": "むかえにいきます",
        "vi": "đi đón",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "います",
        "reading": "います",
        "vi": "ở, có (người & động vật)",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "もしもし",
        "reading": "もしもし",
        "vi": "alô",
        "topic": "ST1: 道がわかりません"
      },
      {
        "jp": "いす",
        "reading": "いす",
        "vi": "ghế",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "テーブル",
        "reading": "テーブル",
        "vi": "bàn",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "でんしレンジ",
        "reading": "でんしレンジ",
        "vi": "lò vi sóng",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "れいぞうこ",
        "reading": "れいぞうこ",
        "vi": "tủ lạnh",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "さとう",
        "reading": "さとう",
        "vi": "đường",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "しお",
        "reading": "しお",
        "vi": "muối",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "しょうゆ",
        "reading": "しょうゆ",
        "vi": "nước tương",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "コップ",
        "reading": "コップ",
        "vi": "cốc",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "（お）皿",
        "reading": "おさら",
        "vi": "đĩa",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "スプーン",
        "reading": "スプーン",
        "vi": "thìa",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "ナイフ",
        "reading": "ナイフ",
        "vi": "dao",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "フォーク",
        "reading": "フォーク",
        "vi": "nĩa",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "はし",
        "reading": "はし",
        "vi": "đũa",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "漢字",
        "reading": "かんじ",
        "vi": "chữ Hán",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "どれ",
        "reading": "どれ",
        "vi": "cái nào",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "どの",
        "reading": "どの",
        "vi": "nào (+ danh từ)",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "あらいます",
        "reading": "あらいます",
        "vi": "rửa",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "おきます",
        "reading": "おきます",
        "vi": "đặt, để",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "書きます",
        "reading": "かきます",
        "vi": "viết",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "かします",
        "reading": "かします",
        "vi": "cho mượn",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "聞きます",
        "reading": "ききます",
        "vi": "hỏi / nghe",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "きります",
        "reading": "きります",
        "vi": "cắt",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "つかいます",
        "reading": "つかいます",
        "vi": "dùng, sử dụng",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "てつだいます",
        "reading": "てつだいます",
        "vi": "giúp đỡ",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "とります",
        "reading": "とります",
        "vi": "lấy",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "もっていきます",
        "reading": "もっていきます",
        "vi": "mang đi",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "わかります",
        "reading": "わかります",
        "vi": "hiểu, biết",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "だします",
        "reading": "だします",
        "vi": "lấy ra",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "いれます",
        "reading": "いれます",
        "vi": "cho vào",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "おしえます",
        "reading": "おしえます",
        "vi": "dạy, chỉ",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "nhiều",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "すみませんが",
        "reading": "すみませんが",
        "vi": "xin lỗi nhưng mà...",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "ああ、これですね",
        "reading": "ああ、これですね",
        "vi": "à, cái này phải không",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "いいですよ",
        "reading": "いいですよ",
        "vi": "được chứ",
        "topic": "ST2: パーティーの準備"
      },
      {
        "jp": "うた",
        "reading": "うた",
        "vi": "bài hát",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "ギター",
        "reading": "ギター",
        "vi": "đàn ghi-ta",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "だいどころ",
        "reading": "だいどころ",
        "vi": "bếp",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "たばこ",
        "reading": "たばこ",
        "vi": "thuốc lá",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "電話",
        "reading": "でんわ",
        "vi": "điện thoại",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "ピザ",
        "reading": "ピザ",
        "vi": "bánh pizza",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "まど",
        "reading": "まど",
        "vi": "cửa sổ",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "うたいます",
        "reading": "うたいます",
        "vi": "hát",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "すいます",
        "reading": "すいます",
        "vi": "hút (thuốc)",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "話します",
        "reading": "はなします",
        "vi": "nói chuyện",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "ひきます",
        "reading": "ひきます",
        "vi": "chơi (nhạc cụ dây)",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "もちます",
        "reading": "もちます",
        "vi": "cầm, mang",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "あけます",
        "reading": "あけます",
        "vi": "mở",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "しめます",
        "reading": "しめます",
        "vi": "đóng",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "かけます",
        "reading": "かけます",
        "vi": "gọi (điện thoại)",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "もってきます",
        "reading": "もってきます",
        "vi": "mang đến",
        "topic": "ST3: みんなで楽しいパーティー"
      },
      {
        "jp": "おねがいします",
        "reading": "おねがいします",
        "vi": "nhờ anh/chị",
        "topic": "もう一度聞こう"
      },
      {
        "jp": "ほんや",
        "reading": "ほんや",
        "vi": "hiệu sách",
        "topic": "Slide / Bài tập"
      },
      {
        "jp": "はなや",
        "reading": "はなや",
        "vi": "cửa hàng hoa",
        "topic": "Bài tập Ngữ pháp 7"
      },
      {
        "jp": "たちます",
        "reading": "たちます",
        "vi": "đứng",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "すわります",
        "reading": "すわります",
        "vi": "ngồi",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "いそぎます",
        "reading": "いそぎます",
        "vi": "vội, khẩn trương",
        "topic": "Bài tập Ngữ pháp 7"
      },
      {
        "jp": "よびます",
        "reading": "よびます",
        "vi": "gọi (người)",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "まちます",
        "reading": "まちます",
        "vi": "đợi, chờ",
        "topic": "Slot 30 • Speaking"
      },
      {
        "jp": "おくります",
        "reading": "おくります",
        "vi": "gửi",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "はこびます",
        "reading": "はこびます",
        "vi": "mang vác, vận chuyển",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "にもつ",
        "reading": "にもつ",
        "vi": "hành lý, đồ đạc",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "じむしょ",
        "reading": "じむしょ",
        "vi": "văn phòng",
        "topic": "Slide Bài 7"
      },
      {
        "jp": "料金",
        "reading": "りょうきん",
        "vi": "tiền phí, cước phí",
        "topic": "Từ ghép Kanji 7 • Đề thi"
      },
      {
        "jp": "牛肉",
        "reading": "ぎゅうにく",
        "vi": "thịt bò",
        "topic": "Từ ghép Kanji 7 • Ôn Bài 2 & Đề thi"
      },
      {
        "jp": "豚肉",
        "reading": "ぶたにく",
        "vi": "thịt heo",
        "topic": "Từ ghép Kanji 7 • Ôn Bài 2 & Speaking"
      },
      {
        "jp": "鶏肉",
        "reading": "とりにく",
        "vi": "thịt gà",
        "topic": "Từ ghép Kanji 7 • Ôn Bài 2 & Đề thi"
      },
      {
        "jp": "野菜",
        "reading": "やさい",
        "vi": "rau củ",
        "topic": "Từ ghép Kanji 7 • Ôn Bài 2 & Đề thi"
      },
      {
        "jp": "料理",
        "reading": "りょうり",
        "vi": "món ăn / nấu ăn",
        "topic": "Từ ghép Kanji 7 • Ôn Bài 1 & Speaking"
      }
    ],
    "grammar": [
      {
        "pattern": "N は [Địa điểm] に あります / います",
        "use": "Nói vị trí của 1 vật (あります) hoặc người/động vật (います). Kết hợp [Danh từ] の [Vị trí: 上/下/前/後ろ/中/外/隣/横/間/近く].",
        "example": "本は 机の 上に あります。／私は 本屋の 中に います。"
      },
      {
        "pattern": "[Địa điểm] に N が あります / います",
        "use": "Trình bày ở một vị trí có vật gì / ai đó.",
        "example": "公園の 前に バス停が あります。／教室に 学生が います。"
      },
      {
        "pattern": "Phân loại 3 nhóm động từ & Cách chia thể て（て形）",
        "use": "Nhóm 1: い/ち/り➔って, み/に/び➔んで, き➔いて (行きます➔行って!), ぎ➔いで, し➔して. Nhóm 2: bỏ ます+て. Nhóm 3: します➔して, 来ます➔きて.",
        "example": "買います➔買って ／ 読みます➔読んで ／ 書きます➔書いて ／ 食べます➔食べて"
      },
      {
        "pattern": "Vてください ・ [Công cụ] で V",
        "use": "Nhờ vả, yêu cầu lịch sự. Trợ từ で chỉ công cụ/phương tiện làm hành động.",
        "example": "塩を 取って ください。／ナイフで パンを 切って ください。"
      },
      {
        "pattern": "（N の）V（bỏ ます）方（かた） ・ 〜が わかります",
        "use": "Cách làm việc gì đó; động từ わかります (hiểu/biết) luôn đi với trợ từ が.",
        "example": "この 漢字の 読み方を 教えてください。／私は 英語が わかります。"
      },
      {
        "pattern": "どの N vs どれ",
        "use": "どの đứng trước danh từ; どれ đứng độc lập làm đại từ nghi vấn.",
        "example": "どの 皿ですか。／どれですか。— それです。"
      },
      {
        "pattern": "Vています (Hành động đang diễn ra)",
        "use": "Diễn tả hành động đang tiếp diễn ở hiện tại.",
        "example": "アンナさんは お皿を 洗っています。／今、電話を かけています。"
      },
      {
        "pattern": "Vましょうか (Đề nghị giúp đỡ)",
        "use": "Chủ động đề nghị làm gì cho đối phương ('Để tôi ~ nhé?').",
        "example": "A: 手伝いましょうか。 B: はい、ありがとうございます。"
      },
      {
        "pattern": "誰が / 何が ・ まだ（〜ています） vs もう（〜ありません）",
        "use": "Hỏi chủ thể dùng が; まだ là 'vẫn còn / vẫn chưa', もう là 'không còn nữa / đã rồi'.",
        "example": "誰が 撮りましたか。／ビールは まだ ありますか。— いいえ、もう ありません。"
      }
    ],
    "kanji": [
      {
        "word": "肉",
        "hanviet": "NHỤC",
        "kun": "—",
        "on": "にく",
        "reading": "にく",
        "meaning": "Thịt",
        "compounds": [
          {
            "word": "肉",
            "reading": "にく",
            "meaning": "thịt"
          },
          {
            "word": "牛肉",
            "reading": "ぎゅうにく",
            "meaning": "thịt bò"
          },
          {
            "word": "豚肉",
            "reading": "ぶたにく",
            "meaning": "thịt heo"
          },
          {
            "word": "鶏肉",
            "reading": "とりにく",
            "meaning": "thịt gà"
          }
        ]
      },
      {
        "word": "料",
        "hanviet": "LIỆU",
        "kun": "—",
        "on": "りょう",
        "reading": "りょう",
        "meaning": "Tài liệu, chi phí, nguyên liệu",
        "compounds": [
          {
            "word": "料金",
            "reading": "りょうきん",
            "meaning": "tiền phí"
          },
          {
            "word": "料理",
            "reading": "りょうり",
            "meaning": "món ăn / nấu ăn"
          }
        ]
      },
      {
        "word": "理",
        "hanviet": "LÝ",
        "kun": "—",
        "on": "り",
        "reading": "り",
        "meaning": "Lý luận, nguyên lý, lý do",
        "compounds": [
          {
            "word": "料理",
            "reading": "りょうり",
            "meaning": "món ăn / nấu ăn"
          }
        ]
      },
      {
        "word": "野",
        "hanviet": "DÃ",
        "kun": "の",
        "on": "や",
        "reading": "の / や",
        "meaning": "Đồng bằng, hoang dã",
        "compounds": [
          {
            "word": "野菜",
            "reading": "やさい",
            "meaning": "rau"
          },
          {
            "word": "野",
            "reading": "の",
            "meaning": "cánh đồng"
          },
          {
            "word": "長野",
            "reading": "ながの",
            "meaning": "Nagano"
          }
        ]
      },
      {
        "word": "半",
        "hanviet": "BÁN",
        "kun": "なか・ば",
        "on": "はん",
        "reading": "はん / なかば",
        "meaning": "Nửa, một nửa",
        "compounds": [
          {
            "word": "一時半",
            "reading": "いちじはん",
            "meaning": "1 giờ rưỡi"
          },
          {
            "word": "七時半",
            "reading": "しちじはん",
            "meaning": "7 giờ rưỡi"
          },
          {
            "word": "半分",
            "reading": "はんぶん",
            "meaning": "một nửa"
          },
          {
            "word": "半年",
            "reading": "はんとし",
            "meaning": "nửa năm"
          },
          {
            "word": "半日",
            "reading": "はんにち",
            "meaning": "nửa ngày"
          },
          {
            "word": "半月",
            "reading": "はんつき",
            "meaning": "nửa tháng"
          },
          {
            "word": "半ば",
            "reading": "なかば",
            "meaning": "giữa, nửa chừng"
          }
        ]
      },
      {
        "word": "大",
        "hanviet": "ĐẠI",
        "kun": "おお・きい",
        "on": "だい / たい",
        "reading": "おお・きい / だい / たい",
        "meaning": "To lớn",
        "compounds": [
          {
            "word": "大きい",
            "reading": "おおきい",
            "meaning": "to, lớn"
          },
          {
            "word": "大学",
            "reading": "だいがく",
            "meaning": "đại học"
          },
          {
            "word": "大学生",
            "reading": "だいがくせい",
            "meaning": "sinh viên đại học"
          },
          {
            "word": "大人",
            "reading": "おとな",
            "meaning": "người lớn"
          },
          {
            "word": "大会",
            "reading": "たいかい",
            "meaning": "đại hội"
          },
          {
            "word": "大半",
            "reading": "たいはん",
            "meaning": "phần lớn"
          }
        ]
      },
      {
        "word": "小",
        "hanviet": "TIỂU",
        "kun": "ちい・さい",
        "on": "しょう",
        "reading": "ちい・さい / しょう",
        "meaning": "Nhỏ bé",
        "compounds": [
          {
            "word": "小さい",
            "reading": "ちいさい",
            "meaning": "nhỏ bé"
          },
          {
            "word": "小学校",
            "reading": "しょうがっこう",
            "meaning": "trường tiểu học"
          },
          {
            "word": "小学生",
            "reading": "しょうがくせい",
            "meaning": "học sinh tiểu học"
          },
          {
            "word": "小人",
            "reading": "こびと",
            "meaning": "người nhỏ con"
          }
        ]
      }
    ],
    "reading": "きょう、友だちのアパートへ行きました。でも、道がわかりませんでした。駅で電話をかけて、『いま、交番の前にいます』と言いました。友だちは『そこからまっすぐ来てください。ポストの横にわたしがいます』と言いました。家でピザを食べて、ギターを聞きました。",
    "speaking": [
      {
        "q": "あなたは今どこにいますか。",
        "a": "わたしは本屋の前にいます。"
      },
      {
        "q": "バス停はどこにありますか。",
        "a": "コンビニの前にあります。"
      },
      {
        "q": "手伝いましょうか。",
        "a": "はい、お願いします。/ ありがとうございます。"
      }
    ],
    "sessions": "Sessions 15–19 (Tiết 43–56): ST1 (Tiết 43–46), ST2 (Tiết 47–50), ST3 (Tiết 51–53), Kanji & Ôn tập Bài 7 (Tiết 54–56). Small Test 2 ở Tiết 58, Ôn tập FE ở Tiết 59–60.",
    "cqs": [
      "CQ15.1–16.5: Phân biệt ～は～にあります/います vs ～に～があります/います, phân biệt となり vs よこ.",
      "CQ17.1–17.5: Chia thể て 3 nhóm, nhờ vả Vてください, công cụ で, cách làm V方, phân biệt どの vs どれ.",
      "CQ18.1–19.3: Đang làm Vています, đề nghị Vましょうか, nhấn mạnh chủ thể 誰が, まだ/もう và 7 Kanji Bài 7."
    ],
    "speakingCurated": {
      "readingNos": [
        1,
        2,
        9,
        24,
        25,
        26,
        28,
        31,
        35
      ],
      "talkingNos": [
        5,
        8,
        55,
        56,
        57,
        58,
        59,
        60,
        61,
        62,
        63
      ],
      "pictureNos": [
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        60,
        61,
        62
      ]
    }
  }
];

const MIDTERM_POOLS = {
  "vocab": [
    {
      "q": "ハノイは ベトナムの（　　）に あります。",
      "choices": [
        "東",
        "北",
        "西",
        "南"
      ],
      "answer": 1,
      "explain": "Hà Nội nằm ở phía Bắc (北 - きた) của Việt Nam."
    },
    {
      "q": "私の町には 古い（　　）が あります。多くの人が お参りに行きます。",
      "choices": [
        "メロン",
        "電車",
        "お寺",
        "飛行機"
      ],
      "answer": 2,
      "explain": "お寺 (おてら): Chùa. Người ta thường đến chùa cầu nguyện."
    },
    {
      "q": "ホーチミン市は とても（　　）町です。",
      "choices": [
        "にぎやかな",
        "苦い",
        "甘い",
        "静かな"
      ],
      "answer": 0,
      "explain": "にぎやかな町: Thành phố náo nhiệt, sầm uất."
    },
    {
      "q": "駅まで 歩いて（　　）くらいですか。",
      "choices": [
        "どこ",
        "どのくらい",
        "どの",
        "だれ"
      ],
      "answer": 1,
      "explain": "どのくらい: Mất khoảng bao lâu / bao xa."
    },
    {
      "q": "沖縄（おきなわ）は 日本の（　　）です。",
      "choices": [
        "南",
        "北",
        "真ん中",
        "東"
      ],
      "answer": 0,
      "explain": "Okinawa nằm ở phía Nam (南 - みなみ) của Nhật Bản."
    },
    {
      "q": "東京から 京都まで（　　）で 行きました。とても 速かったです。",
      "choices": [
        "歩いて",
        "川",
        "自転車",
        "新幹線"
      ],
      "answer": 3,
      "explain": "新幹線 (しんかんせん): Tàu cao tốc Shinkansen."
    },
    {
      "q": "箱根（はこね）に 有名な（　　）が あります。",
      "choices": [
        "雪",
        "雨",
        "温泉",
        "デパート"
      ],
      "answer": 2,
      "explain": "温泉 (おんせん): Suối nước nóng nổi tiếng ở Hakone."
    },
    {
      "q": "この町は 緑が（　　）、空気が きれいです。",
      "choices": [
        "高くて",
        "低くて",
        "多くて",
        "熱くて"
      ],
      "answer": 2,
      "explain": "緑が多い (みどりがおおい): Nhiều cây xanh."
    },
    {
      "q": "日本の冬は とても（　　）です。",
      "choices": [
        "暑い",
        "甘い",
        "寒い",
        "辛い"
      ],
      "answer": 2,
      "explain": "冬 (mùa đông) thì 寒い (lạnh)."
    },
    {
      "q": "この メロンは とても（　　）です。",
      "choices": [
        "すっぱい",
        "狭い",
        "甘い",
        "苦い"
      ],
      "answer": 2,
      "explain": "甘い (あまい): Ngọt (dưa lê ngọt)."
    },
    {
      "q": "アユタヤは（　　）ところですか。― 古くて きれいなところです。",
      "choices": [
        "どこ",
        "どうして",
        "だれ",
        "どんな"
      ],
      "answer": 3,
      "explain": "どんなところ: Nơi như thế nào?"
    },
    {
      "q": "昨日、デパートへ（　　）に 行きました。",
      "choices": [
        "掃除",
        "洗濯",
        "食事",
        "買い物"
      ],
      "answer": 3,
      "explain": "買い物に行きます: Đi mua sắm."
    },
    {
      "q": "ダナンは ベトナムの（　　）に あります。",
      "choices": [
        "外",
        "北",
        "真ん中",
        "西"
      ],
      "answer": 2,
      "explain": "真ん中 (まんなか): Ở chính giữa, miền Trung."
    },
    {
      "q": "富士山は とても（　　）山です。",
      "choices": [
        "苦い",
        "甘い",
        "低い",
        "高い"
      ],
      "answer": 3,
      "explain": "高い山: Núi cao."
    },
    {
      "q": "この料理は 少し（　　）ですが、おいしいです。",
      "choices": [
        "辛い",
        "静か",
        "にぎやか",
        "親切"
      ],
      "answer": 0,
      "explain": "辛い (からい): Cay."
    },
    {
      "q": "週末、部屋で（　　）を しました。",
      "choices": [
        "駅",
        "掃除",
        "川",
        "山"
      ],
      "answer": 1,
      "explain": "掃除をします (そうじをします): Dọn dẹp phòng."
    },
    {
      "q": "町に 高い（　　）が たくさん あります。",
      "choices": [
        "雪",
        "風邪",
        "雨",
        "ビル"
      ],
      "answer": 3,
      "explain": "ビル: Tòa nhà cao tầng."
    },
    {
      "q": "夏休みに 家族と（　　）へ 行って、絵を 見ました。",
      "choices": [
        "駅",
        "新幹線",
        "美術館",
        "温泉"
      ],
      "answer": 2,
      "explain": "美術館 (びじゅつかん): Bảo tàng mỹ thuật để xem tranh."
    },
    {
      "q": "今日は 天気が（　　）、散歩に 行きましょう。",
      "choices": [
        "あつくて",
        "さむくて",
        "わるくて",
        "よくて"
      ],
      "answer": 3,
      "explain": "天気がいい (てんきがいい): Thời tiết đẹp."
    },
    {
      "q": "週末、友だちと（　　）を します。レストランに 行きます。",
      "choices": [
        "食事",
        "洗濯",
        "掃除",
        "勉強"
      ],
      "answer": 0,
      "explain": "食事をします (しょくじをします): Dùng bữa, ăn uống."
    },
    {
      "q": "ここから 空港まで（　　）で 1時間くらいです。",
      "choices": [
        "車",
        "川",
        "城",
        "山"
      ],
      "answer": 0,
      "explain": "車 (くるま): Xe ô tô (đi bằng ô tô mất khoảng 1 tiếng)."
    },
    {
      "q": "秋の 京都は（　　）て、とても 過ごしやすいです。",
      "choices": [
        "涼しく",
        "苦く",
        "辛く",
        "暑く"
      ],
      "answer": 0,
      "explain": "涼しい (すずしい): Mát mẻ (mùa thu mát mẻ)."
    },
    {
      "q": "昨日、服を たくさん（　　）しました。",
      "choices": [
        "食事",
        "買い物",
        "旅行",
        "洗濯"
      ],
      "answer": 3,
      "explain": "洗濯をします (せんたくをします): Giặt giũ quần áo."
    },
    {
      "q": "（　　）は 忙しかったですが、今日は 暇です。",
      "choices": [
        "あさって",
        "来週",
        "昨日",
        "明日"
      ],
      "answer": 2,
      "explain": "昨日 (きのう): Hôm qua (hợp ngữ cảnh quá khứ でした)."
    },
    {
      "q": "日本の 古い（　　）を 見学しました。",
      "choices": [
        "電車",
        "お城",
        "飛行機",
        "メロン"
      ],
      "answer": 1,
      "explain": "お城 (おしろ): Lâu đài cổ Nhật Bản."
    },
    {
      "q": "この お茶は とても（　　）です。",
      "choices": [
        "暑い",
        "にぎやか",
        "苦い",
        "涼しい"
      ],
      "answer": 2,
      "explain": "苦い (にがい): Đắng (trà đắng)."
    },
    {
      "q": "週末は どこへも 行かないで、（　　）で テレビを 見ました。",
      "choices": [
        "川",
        "空港",
        "駅",
        "家"
      ],
      "answer": 3,
      "explain": "家 (いえ): Nhà (ở nhà xem tivi)."
    },
    {
      "q": "（　　）は 雨が 降りましたが、今朝は 晴れています。",
      "choices": [
        "明日",
        "来年",
        "昨日",
        "あさって"
      ],
      "answer": 2,
      "explain": "昨日 (きのう): Hôm qua."
    },
    {
      "q": "私の町には きれいな（　　）が 流れています。",
      "choices": [
        "電車",
        "駅",
        "川",
        "ビル"
      ],
      "answer": 2,
      "explain": "川 (かわ): Con sông."
    },
    {
      "q": "レモンは（　　）です。",
      "choices": [
        "すっぱい",
        "甘い",
        "苦い",
        "暑い"
      ],
      "answer": 0,
      "explain": "すっぱい: Chua (chanh chua)."
    },
    {
      "q": "（　　）映画を 見ました。それから、買い物を しました。",
      "choices": [
        "すこし",
        "まず",
        "とても",
        "あまり"
      ],
      "answer": 1,
      "explain": "まず: Trước tiên / đầu tiên."
    },
    {
      "q": "風邪を 引きましたから、今日（　　）へ 行きません。",
      "choices": [
        "どこ",
        "どこでも",
        "どこへも",
        "どこも"
      ],
      "answer": 2,
      "explain": "どこへも + Phủ định: Không đi bất kỳ đâu."
    },
    {
      "q": "東京は（　　）が 多いですから、とても にぎやかです。",
      "choices": [
        "人",
        "川",
        "山",
        "城"
      ],
      "answer": 0,
      "explain": "人 (ひと): Người (nhiều người nên náo nhiệt)."
    },
    {
      "q": "スープが（　　）ですから、気をつけて 飲んでください。",
      "choices": [
        "冷たい",
        "苦い",
        "熱い",
        "甘い"
      ],
      "answer": 2,
      "explain": "熱い (あつい): Nóng (dùng cho đồ ăn, thức uống nóng)."
    },
    {
      "q": "休みの日、友だちと オンライン（　　）を しました。",
      "choices": [
        "新幹線",
        "温泉",
        "ゲーム",
        "飛行機"
      ],
      "answer": 2,
      "explain": "ゲーム: Trò chơi điện tử."
    },
    {
      "q": "（　　）は 熱が ありましたが、今は 大丈夫です。",
      "choices": [
        "明日",
        "あさって",
        "来週",
        "今朝"
      ],
      "answer": 3,
      "explain": "今朝 (けさ): Sáng nay."
    },
    {
      "q": "ハノイから フエまで（　　）で 1時間くらいです。",
      "choices": [
        "歩いて",
        "飛行機",
        "自転車",
        "温泉"
      ],
      "answer": 1,
      "explain": "飛行機 (ひこうき): Máy bay (đi bằng máy bay mất khoảng 1 tiếng)."
    },
    {
      "q": "この町は（　　）で、住みやすいです。",
      "choices": [
        "静か",
        "辛い",
        "甘い",
        "苦い"
      ],
      "answer": 0,
      "explain": "静か (しずか): Yên tĩnh (yên tĩnh và dễ sống)."
    },
    {
      "q": "休みの日、だれとも 会わないで（　　）で 過ごしました。",
      "choices": [
        "二人",
        "一人",
        "家族",
        "みんな"
      ],
      "answer": 1,
      "explain": "一人で (ひとりで): Một mình."
    },
    {
      "q": "（　　）日本へ 行きました。とても 楽しかったです。",
      "choices": [
        "あさって",
        "来年",
        "明日",
        "去年"
      ],
      "answer": 3,
      "explain": "去年 (きょねん): Năm ngoái (đi với quá khứ 行きました)."
    }
  ],
  "kanji": [
    {
      "q": "「東京」の 読み方は どれですか。",
      "choices": [
        "とうこう",
        "とうけい",
        "とうきょう",
        "ひがしきょう"
      ],
      "answer": 2,
      "explain": "東京: とうきょう (Tokyo)."
    },
    {
      "q": "「外国」の 読み方は どれですか。",
      "choices": [
        "げんこく",
        "がいごく",
        "がいこく",
        "そとくに"
      ],
      "answer": 2,
      "explain": "外国: がいこく (Nước ngoài)."
    },
    {
      "q": "「せんせい」の 漢字は どれですか。",
      "choices": [
        "先月",
        "先週",
        "学生",
        "先生"
      ],
      "answer": 3,
      "explain": "先生: せんせい (Giáo viên)."
    },
    {
      "q": "「かいもの」の 漢字は どれですか。",
      "choices": [
        "見物",
        "買い物",
        "飲み物",
        "食べ物"
      ],
      "answer": 1,
      "explain": "買い物: かいもの (Mua sắm)."
    },
    {
      "q": "「午前」の 読み方は どれですか。",
      "choices": [
        "ごご",
        "ごぜん",
        "ごまえ",
        "うまぜん"
      ],
      "answer": 1,
      "explain": "午前: ごぜん (Buổi sáng, AM)."
    },
    {
      "q": "「午後」の 読み方は どれですか。",
      "choices": [
        "ごうしろ",
        "ごご",
        "ごあと",
        "ごぜん"
      ],
      "answer": 1,
      "explain": "午後: ごご (Buổi chiều, PM)."
    },
    {
      "q": "「なまえ」の 漢字は どれですか。",
      "choices": [
        "前日",
        "午前",
        "有名",
        "名前"
      ],
      "answer": 3,
      "explain": "名前: なまえ (Tên)."
    },
    {
      "q": "「せんしゅう」の 漢字は どれですか。",
      "choices": [
        "毎週",
        "今週",
        "先週",
        "来週"
      ],
      "answer": 2,
      "explain": "先週: せんしゅう (Tuần trước)."
    },
    {
      "q": "「男の人」の 読み方は どれですか。",
      "choices": [
        "おとこじん",
        "おとこのひと",
        "おんなのひと",
        "だんのひと"
      ],
      "answer": 1,
      "explain": "男の人: おとこのひと (Người đàn ông)."
    },
    {
      "q": "「女の人」の 読み方は どれですか。",
      "choices": [
        "おとこのひと",
        "じょのひと",
        "おんなじん",
        "おんなのひと"
      ],
      "answer": 3,
      "explain": "女の人: おんなのひと (Người phụ nữ)."
    },
    {
      "q": "「まいあさ」の 漢字は どれですか。",
      "choices": [
        "毎月",
        "毎週",
        "毎日",
        "毎朝"
      ],
      "answer": 3,
      "explain": "毎朝: まいあさ (Mỗi sáng)."
    },
    {
      "q": "「たべもの」の 漢字は どれですか。",
      "choices": [
        "飲み物",
        "人物",
        "買い物",
        "食べ物"
      ],
      "answer": 3,
      "explain": "食べ物: たべもの (Thức ăn)."
    },
    {
      "q": "「東」の 読み方は どれですか。",
      "choices": [
        "ひがし",
        "きた",
        "みなみ",
        "にし"
      ],
      "answer": 0,
      "explain": "東: ひがし (Phía Đông)."
    },
    {
      "q": "「食事」の 読み方は どれですか。",
      "choices": [
        "しょくじ",
        "じきじ",
        "しょくし",
        "たべごと"
      ],
      "answer": 0,
      "explain": "食事: しょくじ (Bữa ăn, dùng bữa)."
    },
    {
      "q": "「のみもの」の 漢字は どれですか。",
      "choices": [
        "動物",
        "飲み物",
        "買い物",
        "食べ物"
      ],
      "answer": 1,
      "explain": "飲み物: のみもの (Đồ uống)."
    },
    {
      "q": "「やすみのひ」の 漢字は どれですか。",
      "choices": [
        "休みの日",
        "本の日",
        "休日の日",
        "体みの日"
      ],
      "answer": 0,
      "explain": "休みの日: やすみのひ (Ngày nghỉ)."
    },
    {
      "q": "「見学」の 読み方は どれですか。",
      "choices": [
        "けんがく",
        "みかく",
        "みまなぶ",
        "けんまなぶ"
      ],
      "answer": 0,
      "explain": "見学: けんがく (Tham quan học tập)."
    },
    {
      "q": "「休日」の 読み方は どれですか。",
      "choices": [
        "やすみひ",
        "やすじつ",
        "くじつ",
        "きゅうじつ"
      ],
      "answer": 3,
      "explain": "休日: きゅうじつ (Ngày nghỉ lễ)."
    },
    {
      "q": "「とうきょう」の 「東」は どれですか。",
      "choices": [
        "車",
        "南",
        "京",
        "東"
      ],
      "answer": 3,
      "explain": "東京 (とうきょう) chữ Đông là 東."
    },
    {
      "q": "「まいにち」の 漢字は どれですか。",
      "choices": [
        "毎年",
        "毎日",
        "毎月",
        "毎週"
      ],
      "answer": 1,
      "explain": "毎日: まいにち (Mỗi ngày)."
    },
    {
      "q": "「男女」の 読み方は どれですか。",
      "choices": [
        "おとこおんな",
        "なんにょ",
        "おとこじょ",
        "だんじょ"
      ],
      "answer": 3,
      "explain": "男女: だんじょ (Nam nữ)."
    },
    {
      "q": "「飲食」の 読み方は どれですか。",
      "choices": [
        "いんじき",
        "おんしょく",
        "いんしょく",
        "のみたべ"
      ],
      "answer": 2,
      "explain": "飲食: いんしょく (Ăn uống)."
    },
    {
      "q": "「せんげつ」の 漢字は どれですか。",
      "choices": [
        "今月",
        "毎月",
        "先月",
        "来月"
      ],
      "answer": 2,
      "explain": "先月: せんげつ (Tháng trước)."
    },
    {
      "q": "「いっしゅうかん」の 漢字は どれですか。",
      "choices": [
        "一週間",
        "毎週間",
        "日週間",
        "先週間"
      ],
      "answer": 0,
      "explain": "一週間: いっしゅうかん (Một tuần lễ)."
    },
    {
      "q": "「前日」の 読み方は どれですか。",
      "choices": [
        "ぜんひ",
        "ぜんじつ",
        "まえじつ",
        "まえひ"
      ],
      "answer": 1,
      "explain": "前日: ぜんじつ (Ngày hôm trước)."
    },
    {
      "q": "「前後」の 読み方は どれですか。",
      "choices": [
        "ぜんこう",
        "まえうしろ",
        "ぜんご",
        "まえあと"
      ],
      "answer": 2,
      "explain": "前後: ぜんご (Trước sau)."
    },
    {
      "q": "「まいしゅう」の 漢字は どれですか。",
      "choices": [
        "先週",
        "今週",
        "毎週",
        "来週"
      ],
      "answer": 2,
      "explain": "毎週: まいしゅう (Mỗi tuần)."
    },
    {
      "q": "「かいもの」の 「買」は どれですか。",
      "choices": [
        "休",
        "貝",
        "見",
        "買"
      ],
      "answer": 3,
      "explain": "買い物 (かいもの) chữ Mãi là 買."
    },
    {
      "q": "「飲み水」の 読み方は どれですか。",
      "choices": [
        "のみみず",
        "いんみず",
        "いんすい",
        "のみすい"
      ],
      "answer": 0,
      "explain": "飲み水: のみみず (Nước uống)."
    },
    {
      "q": "「人物」の 読み方は どれですか。",
      "choices": [
        "ひともの",
        "じんぶつ",
        "にんぶつ",
        "じんもの"
      ],
      "answer": 1,
      "explain": "人物: じんぶつ (Nhân vật)."
    },
    {
      "q": "「まいとし」の 漢字は どれですか。",
      "choices": [
        "毎日",
        "毎月",
        "毎週",
        "毎年"
      ],
      "answer": 3,
      "explain": "毎年: まいとし (Mỗi năm)."
    },
    {
      "q": "「いっしょ」の 「行」を使った動詞「いきます」の 漢字は どれですか。",
      "choices": [
        "来ます",
        "見ます",
        "行きます",
        "帰ります"
      ],
      "answer": 2,
      "explain": "行きます: いきます (Đi)."
    },
    {
      "q": "「見物」の 読み方は どれですか。",
      "choices": [
        "けんもの",
        "みぶつ",
        "けんぶつ",
        "みもの"
      ],
      "answer": 2,
      "explain": "見物: けんぶつ (Tham quan, ngắm cảnh)."
    },
    {
      "q": "「～市」の 読み方は どれですか。",
      "choices": [
        "～まち",
        "～し",
        "～く",
        "～いち"
      ],
      "answer": 1,
      "explain": "～市: ～し (Thành phố, ví dụ: ハノイ市)."
    },
    {
      "q": "「～く」の 漢字は どれですか。",
      "choices": [
        "国",
        "区",
        "市",
        "町"
      ],
      "answer": 1,
      "explain": "～区: ～く (Quận)."
    },
    {
      "q": "「がいこく」の 「国」は どれですか。",
      "choices": [
        "区",
        "市",
        "町",
        "国"
      ],
      "answer": 3,
      "explain": "外国 (がいこく) chữ Quốc là 国."
    },
    {
      "q": "「先日」の 読み方は どれですか。",
      "choices": [
        "さきひ",
        "さきにち",
        "まえじつ",
        "せんじつ"
      ],
      "answer": 3,
      "explain": "先日: せんじつ (Hôm nọ, mấy hôm trước)."
    },
    {
      "q": "「くに」の 漢字は どれですか。",
      "choices": [
        "町",
        "市",
        "区",
        "国"
      ],
      "answer": 3,
      "explain": "国: くに (Đất nước, quốc gia)."
    },
    {
      "q": "「みせます」の 漢字は どれですか。",
      "choices": [
        "見せます",
        "飲みます",
        "行きます",
        "食べます"
      ],
      "answer": 0,
      "explain": "見せます: みせます (Cho xem, chữ Kiến 見)."
    },
    {
      "q": "「やすみます」の 漢字は どれですか。",
      "choices": [
        "本みます",
        "休みます",
        "行きます",
        "体みます"
      ],
      "answer": 1,
      "explain": "休みます: やすみます (Nghỉ ngơi, chữ Hưu 休)."
    }
  ],
  "grammar": [
    {
      "q": "私の町は とても（　　）。",
      "choices": [
        "きれいでしたくない",
        "きれいです",
        "きれいく",
        "きれいくないです"
      ],
      "answer": 1,
      "explain": "Tính từ đuôi な khẳng định ở hiện tại: ナA + です (きれい → きれいです)."
    },
    {
      "q": "この町は あまり（　　）。",
      "choices": [
        "にぎやかじゃありません",
        "にぎやかでした",
        "にぎやかです",
        "にぎやか"
      ],
      "answer": 0,
      "explain": "あまり đi với phủ định: あまり にぎやかじゃありません (Không náo nhiệt lắm)."
    },
    {
      "q": "町の近くに きれいな山（　　）あります。",
      "choices": [
        "が",
        "へ",
        "を",
        "で"
      ],
      "answer": 0,
      "explain": "Cấu trúc tồn tại: 場所に Nがあります (ở đâu có cái gì)."
    },
    {
      "q": "ハノイから ダナンまで 飛行機（　　）1時間くらいです。",
      "choices": [
        "を",
        "へ",
        "で",
        "に"
      ],
      "answer": 2,
      "explain": "Trợ từ で chỉ phương tiện di chuyển (bằng máy bay: 飛行機で)."
    },
    {
      "q": "昨日のパーティーは とても（　　）です。",
      "choices": [
        "たのしかったです",
        "たのしくない",
        "たのしかった",
        "たのしい"
      ],
      "answer": 2,
      "explain": "Quá khứ tính từ đuôi い: bỏ い + かったです (たのしかった + です)."
    },
    {
      "q": "新しい パソコン（　　）ほしいです。",
      "choices": [
        "を",
        "で",
        "が",
        "に"
      ],
      "answer": 2,
      "explain": "Mẫu câu mong muốn vật thể: Nが ほしいです (Muốn có máy tính mới)."
    },
    {
      "q": "秋葉原へ アニメのグッズを（　　）に 行きます。",
      "choices": [
        "買う",
        "買い",
        "買います",
        "買った"
      ],
      "answer": 1,
      "explain": "Mục đích di chuyển: N（địa điểm）へ V(bỏ ます) + に行きます (買いに行きます)."
    },
    {
      "q": "このカメラは（　　）ないです。",
      "choices": [
        "たかい",
        "たかかった",
        "たか",
        "たかく"
      ],
      "answer": 3,
      "explain": "Phủ định tính từ đuôi い: bỏ い + くないです (たかい → たかくないです)."
    },
    {
      "q": "アユタヤは（　　）ところですか。― 古い町です。",
      "choices": [
        "どう",
        "だれ",
        "どんな",
        "どれ"
      ],
      "answer": 2,
      "explain": "Hỏi tính chất của danh từ: どんな + N (nơi như thế nào?)."
    },
    {
      "q": "東京から 京都まで 新幹線で（　　）ですか。― 2時間半です。",
      "choices": [
        "どこ",
        "どのくらい",
        "どちら",
        "なんじ"
      ],
      "answer": 1,
      "explain": "Hỏi thời gian mất bao lâu: どのくらいですか。"
    },
    {
      "q": "昨日は 雨（　　）から、どこへも 行きませんでした。",
      "choices": [
        "ます",
        "でした",
        "です",
        "だった"
      ],
      "answer": 1,
      "explain": "Danh từ ở quá khứ: 雨でした。から biểu thị lý do (Vì hôm qua mưa)."
    },
    {
      "q": "私は 日本の映画が（　　）です。",
      "choices": [
        "高い",
        "寒い",
        "暑い",
        "好き"
      ],
      "answer": 3,
      "explain": "Nが 好きです: Thích danh từ N (Thích phim Nhật)."
    },
    {
      "q": "のどが かわきましたから、水を（　　）たいです。",
      "choices": [
        "飲みます",
        "飲む",
        "飲み",
        "飲んだ"
      ],
      "answer": 2,
      "explain": "Muốn làm gì: V(bỏ ます) + たいです (飲みます → 飲みたいです)."
    },
    {
      "q": "週末、友だち（　　）サッカーを しました。",
      "choices": [
        "と",
        "で",
        "を",
        "に"
      ],
      "answer": 0,
      "explain": "Làm gì cùng với ai: N + と (cùng với bạn)."
    },
    {
      "q": "ここは（　　）町です。",
      "choices": [
        "静かな",
        "静かだ",
        "静かに",
        "静か"
      ],
      "answer": 0,
      "explain": "Tính từ đuôi な bổ nghĩa cho danh từ: ナA + な + N (静かな町)."
    },
    {
      "q": "昨日は 寒かったですが、今日は（　　）ないです。",
      "choices": [
        "さむかった",
        "さむく",
        "さむい",
        "さむ"
      ],
      "answer": 1,
      "explain": "Phủ định tính từ đuôi い hiện tại: 寒くないです."
    },
    {
      "q": "北海道は 日本の（　　）です。",
      "choices": [
        "西",
        "南",
        "東",
        "北"
      ],
      "answer": 3,
      "explain": "Mô tả vị trí địa lý: N1 は N2 の [Phương hướng] です (Hokkaido ở phía Bắc Nhật Bản)."
    },
    {
      "q": "昨日のテストは あまり（　　）でした。",
      "choices": [
        "かんたんです",
        "かんたん",
        "かんたんでした",
        "かんたんじゃありません"
      ],
      "answer": 3,
      "explain": "Quá khứ phủ định tính từ な: ナA + じゃありませんでした."
    },
    {
      "q": "週末は どこかへ 行きましたか。― いいえ、（　　）行きませんでした。",
      "choices": [
        "どこに",
        "どこも",
        "どこへも",
        "どこへ"
      ],
      "answer": 2,
      "explain": "Phủ định hoàn toàn phương hướng: どこへも + Phủ định (Không đi đâu cả)."
    },
    {
      "q": "日本へ 日本語を（　　）に 来ました。",
      "choices": [
        "勉強して",
        "勉強する",
        "勉強",
        "勉強し"
      ],
      "answer": 3,
      "explain": "Động từ nhóm 3 勉強します bỏ ます + に来ました (Đến để học)."
    },
    {
      "q": "どうして 昨日 学校を 休みましたか。― 熱が（　　）から。",
      "choices": [
        "あって",
        "あります",
        "ありました",
        "ある"
      ],
      "answer": 2,
      "explain": "Hỏi どうして (tại sao) trả lời bằng câu kết thúc bằng ～から (vì...)."
    },
    {
      "q": "この料理は（　　）おいしいです。",
      "choices": [
        "あまり",
        "とても",
        "少しも",
        "全然"
      ],
      "answer": 1,
      "explain": "とても đi với câu khẳng định (rất ngon). あまり đi với phủ định."
    },
    {
      "q": "公園に きれいな花が（　　）。",
      "choices": [
        "います",
        "あります",
        "いきます",
        "します"
      ],
      "answer": 1,
      "explain": "Đồ vật/hoa cỏ dùng あります (Ở công viên có hoa đẹp)."
    },
    {
      "q": "大阪から 京都まで 電車（　　）30分です。",
      "choices": [
        "を",
        "で",
        "へ",
        "に"
      ],
      "answer": 1,
      "explain": "Đi bằng phương tiện gì dùng trợ từ で."
    },
    {
      "q": "旅行は どう（　　）か。― とても 楽しかったです。",
      "choices": [
        "です",
        "でしたら",
        "ます",
        "でした"
      ],
      "answer": 3,
      "explain": "Hỏi cảm tưởng về sự việc đã qua: どうでしたか (Chuyến đi thế nào?)."
    },
    {
      "q": "今は お金が（　　）ですから、旅行に 行きません。",
      "choices": [
        "ありませんでした",
        "ありません",
        "あります",
        "ないでした"
      ],
      "answer": 1,
      "explain": "Vì hiện tại không có tiền: ありませんから."
    },
    {
      "q": "デパートへ 服を（　　）に 行きました。",
      "choices": [
        "買います",
        "買う",
        "買い",
        "買って"
      ],
      "answer": 2,
      "explain": "買いに行きます: Đi để mua đồ."
    },
    {
      "q": "昨日、映画を 見ました。（　　）、食事を しました。",
      "choices": [
        "しかし",
        "それから",
        "そして",
        "ですから"
      ],
      "answer": 1,
      "explain": "Nối hai hành động theo trình tự thời gian: Hành động 1. それから, Hành động 2."
    },
    {
      "q": "富士山は（　　）山です。",
      "choices": [
        "高に",
        "高な",
        "高くて",
        "高い"
      ],
      "answer": 3,
      "explain": "Tính từ đuôi い bổ nghĩa danh từ giữ nguyên い: 高い山."
    },
    {
      "q": "私の部屋は あまり（　　）ないです。",
      "choices": [
        "ひろい",
        "ひろかった",
        "ひろく",
        "ひろ"
      ],
      "answer": 2,
      "explain": "あまり 広くないです (Phòng tôi không rộng lắm)."
    },
    {
      "q": "東京（　　）箱根（　　）どのくらいですか。",
      "choices": [
        "で／と",
        "まで／から",
        "から／まで",
        "へ／に"
      ],
      "answer": 2,
      "explain": "Từ đâu đến đâu: ～から ～まで どのくらいですか。"
    },
    {
      "q": "昨日は どこへも（　　）。家で 本を 読みました。",
      "choices": [
        "行きませんでした",
        "行かない",
        "行きます",
        "行きました"
      ],
      "answer": 0,
      "explain": "Hôm qua không đi đâu: 行きませんでした."
    },
    {
      "q": "新しい スマホが（　　）です。今のは 古いです。",
      "choices": [
        "ほしく",
        "ほしい",
        "ほし",
        "ほしいな"
      ],
      "answer": 1,
      "explain": "Nが ほしいです (Muốn có điện thoại mới)."
    },
    {
      "q": "疲れませんでしたか。― ええ、（　　）疲れませんでした。",
      "choices": [
        "とても",
        "少し",
        "たくさん",
        "あまり"
      ],
      "answer": 3,
      "explain": "あまり + Phủ định: Không mệt lắm."
    },
    {
      "q": "日曜日は 部屋の 掃除を（　　）。",
      "choices": [
        "して",
        "した",
        "します",
        "しました"
      ],
      "answer": 3,
      "explain": "Hành động đã hoàn thành: 掃除をしました."
    },
    {
      "q": "京都は（　　）町です。",
      "choices": [
        "有名",
        "有名に",
        "有名な",
        "有名の"
      ],
      "answer": 2,
      "explain": "Tính từ đuôi な bổ nghĩa danh từ: 有名な町 (Thành phố nổi tiếng)."
    },
    {
      "q": "昨日は 天気が（　　）です。",
      "choices": [
        "よかった",
        "よかったです",
        "いいでした",
        "よくでした"
      ],
      "answer": 1,
      "explain": "Quá khứ của いい là よかったです (Hôm qua thời tiết đã rất đẹp)."
    },
    {
      "q": "駅の前に 大きい ビル（　　）あります。",
      "choices": [
        "を",
        "へ",
        "が",
        "に"
      ],
      "answer": 2,
      "explain": "Cấu trúc tồn tại: 場所に Nがあります."
    },
    {
      "q": "昨日、友だちに（　　）。",
      "choices": [
        "会う",
        "会って",
        "会います",
        "会いました"
      ],
      "answer": 3,
      "explain": "Hành động quá khứ: 友だちに会いました (Đã gặp bạn)."
    },
    {
      "q": "将来、日本へ（　　）たいです。",
      "choices": [
        "行って",
        "行きます",
        "行き",
        "行く"
      ],
      "answer": 2,
      "explain": "V(bỏ ます) + たいです: 行きたいです (Muốn đi Nhật)."
    },
    {
      "q": "暑いですから、冷たい ジュースを（　　）たいです。",
      "choices": [
        "飲んで",
        "飲み",
        "飲んだ",
        "飲む"
      ],
      "answer": 1,
      "explain": "飲みたいです: Muốn uống nước mát."
    },
    {
      "q": "今朝、何も（　　）。お腹が すきました。",
      "choices": [
        "食べませんでした",
        "食べる",
        "食べます",
        "食べました"
      ],
      "answer": 0,
      "explain": "Sáng nay không ăn gì: 何も食べませんでした."
    },
    {
      "q": "この川は（　　）ないです。",
      "choices": [
        "ふかい",
        "ふかく",
        "ふかかった",
        "ふか"
      ],
      "answer": 1,
      "explain": "Phủ định tính từ い: 深くないです (Sông không sâu)."
    },
    {
      "q": "昨日の映画は どうでしたか。― あまり（　　）です。",
      "choices": [
        "おもしろかった",
        "おもしろくない",
        "おもしろくなかった",
        "おもしろい"
      ],
      "answer": 2,
      "explain": "Quá khứ phủ định tính từ い: おもしろくなかったです (Không hay lắm)."
    },
    {
      "q": "駅まで（　　）10分くらいです。",
      "choices": [
        "歩きます",
        "歩く",
        "歩いて",
        "歩いた"
      ],
      "answer": 2,
      "explain": "Đi bộ mất khoảng 10 phút: 歩いて10分くらい (Đi bộ không dùng trợ từ で)."
    },
    {
      "q": "昨日は 暇（　　）から、ずっと ゲームを しました。",
      "choices": [
        "です",
        "ます",
        "でした",
        "だった"
      ],
      "answer": 2,
      "explain": "Tính từ な ở quá khứ: 暇でした + から (Vì hôm qua rảnh rỗi)."
    },
    {
      "q": "レストランへ 昼ごはんを（　　）に 行きます。",
      "choices": [
        "食べた",
        "食べ",
        "食べる",
        "食べて"
      ],
      "answer": 1,
      "explain": "Mục đích di chuyển: 食べに行きます (Đi để ăn cơm trưa)."
    },
    {
      "q": "週末、だれ（　　）買い物を しましたか。― 母と しました。",
      "choices": [
        "を",
        "で",
        "と",
        "に"
      ],
      "answer": 2,
      "explain": "Hỏi làm cùng ai: だれと (cùng với ai?)."
    },
    {
      "q": "昨日は 寒かったです（　　）、風邪を 引きました。",
      "choices": [
        "から",
        "そして",
        "でも",
        "それに"
      ],
      "answer": 0,
      "explain": "Chỉ nguyên nhân: ～から (Vì hôm qua lạnh nên bị cảm)."
    },
    {
      "q": "あのレストランは 安くて（　　）です。",
      "choices": [
        "おいしいな",
        "おいし",
        "おいしく",
        "おいしい"
      ],
      "answer": 3,
      "explain": "Liên kết tính từ: 安くておいしいです (Vừa rẻ vừa ngon)."
    },
    {
      "q": "先週の旅行は とても（　　）です。",
      "choices": [
        "にぎやかでした",
        "にぎやかかったです",
        "にぎやかです",
        "にぎやか"
      ],
      "answer": 0,
      "explain": "Quá khứ tính từ な: ナA + でした (にぎやかでした)."
    },
    {
      "q": "図書館（　　）本を 借りに 行きました。",
      "choices": [
        "を",
        "で",
        "が",
        "へ"
      ],
      "answer": 3,
      "explain": "Nơi chốn đến: N（địa điểm）へ Vに行きます."
    },
    {
      "q": "昨日の晩、どこかへ 出かけましたか。― いいえ、（　　）出かけませんでした。",
      "choices": [
        "どこへも",
        "どこで",
        "どこか",
        "どこも"
      ],
      "answer": 0,
      "explain": "Phủ định hoàn toàn: どこへも + Phủ định."
    },
    {
      "q": "日本で 何を（　　）たいですか。― 富士山に 登りたいです。",
      "choices": [
        "して",
        "する",
        "した",
        "し"
      ],
      "answer": 3,
      "explain": "何をし + たいですか (Muốn làm gì?)."
    },
    {
      "q": "昨日は 頭が（　　）ですから、早く 寝ました。",
      "choices": [
        "痛かったです",
        "痛いです",
        "痛かった",
        "痛いでした"
      ],
      "answer": 0,
      "explain": "Quá khứ tính từ い: 痛かったですから (Vì hôm qua bị đau đầu)."
    },
    {
      "q": "公園で 写真を 撮りました。（　　）、散歩を しました。",
      "choices": [
        "だから",
        "それから",
        "しかし",
        "でも"
      ],
      "answer": 1,
      "explain": "Sau đó: それから."
    },
    {
      "q": "この町は あまり（　　）ないです。",
      "choices": [
        "あたらしい",
        "あたらしく",
        "あたらし",
        "あたらしかった"
      ],
      "answer": 1,
      "explain": "あまり 新しくないです (Không mới lắm)."
    },
    {
      "q": "おとといは 雨（　　）。とても 寒かったです。",
      "choices": [
        "でしたら",
        "です",
        "でした",
        "ます"
      ],
      "answer": 2,
      "explain": "Hôm kia trời mưa (danh từ quá khứ): 雨でした."
    },
    {
      "q": "町に お寺（　　）神社が あります。",
      "choices": [
        "を",
        "へ",
        "で",
        "や"
      ],
      "answer": 3,
      "explain": "Liệt kê danh từ tiêu biểu: N1 や N2 (Chùa và đền thần...)."
    },
    {
      "q": "昨日は 一人で 家に（　　）。",
      "choices": [
        "ありました",
        "いました",
        "います",
        "ある"
      ],
      "answer": 1,
      "explain": "Người ở đâu quá khứ: いました (Đã ở nhà)."
    },
    {
      "q": "のどが かわきました。何か 冷たい物を（　　）たいです。",
      "choices": [
        "飲み",
        "飲む",
        "飲んで",
        "飲んだ"
      ],
      "answer": 0,
      "explain": "飲みたいです: Muốn uống."
    },
    {
      "q": "郵便局へ 切手を（　　）に 行きます。",
      "choices": [
        "買います",
        "買う",
        "買って",
        "買い"
      ],
      "answer": 3,
      "explain": "買いに行きます: Đi để mua tem."
    },
    {
      "q": "どうして 食べませんか。― お腹が（　　）ですから。",
      "choices": [
        "いっぱいです",
        "いっぱいでした",
        "いっぱいな",
        "いっぱい"
      ],
      "answer": 0,
      "explain": "Vì no bụng: お腹がいっぱいですから."
    },
    {
      "q": "この部屋は（　　）きれいです。",
      "choices": [
        "広くて",
        "広くてな",
        "広い",
        "広な"
      ],
      "answer": 0,
      "explain": "Nối hai tính từ: 広くてきれいです (Rộng và đẹp)."
    },
    {
      "q": "テストは 簡単（　　）でした。難しかったです。",
      "choices": [
        "くない",
        "くなかった",
        "じゃありません",
        "でした"
      ],
      "answer": 2,
      "explain": "Quá khứ phủ định tính từ な: 簡単じゃありませんでした (Đã không dễ chút nào)."
    },
    {
      "q": "家から 会社まで 車（　　）40分くらいです。",
      "choices": [
        "に",
        "で",
        "を",
        "へ"
      ],
      "answer": 1,
      "explain": "Phương tiện di chuyển: 車で (Bằng ô tô)."
    },
    {
      "q": "先週の土曜日、何を（　　）か。― 友だちと 映画を 見ました。",
      "choices": [
        "する",
        "しました",
        "します",
        "して"
      ],
      "answer": 1,
      "explain": "Hỏi hành động quá khứ: 何をしましたか."
    },
    {
      "q": "私は 辛い 料理が（　　）です。食べられません。",
      "choices": [
        "甘い",
        "嫌い",
        "好き",
        "ほしい"
      ],
      "answer": 1,
      "explain": "Không thích / ghét: 嫌いです (きらいです)."
    },
    {
      "q": "どこへ 遊びに（　　）たいですか。― 海へ 行きたいです。",
      "choices": [
        "行き",
        "行く",
        "行って",
        "行きます"
      ],
      "answer": 0,
      "explain": "遊びに行きたいです: Muốn đi chơi."
    },
    {
      "q": "昨日は 忙しかったです（　　）、どこへも 行きませんでした。",
      "choices": [
        "から",
        "そして",
        "でも",
        "それに"
      ],
      "answer": 0,
      "explain": "Chỉ nguyên nhân lý do: ～から (Vì hôm qua bận nên...)."
    }
  ]
};

const GRAMMAR_BANK = {
      1: [
        ["わたし___学生です。", ["は","を","で","に"], 0, "Chủ đề dùng は."],
        ["ミンさん___ベトナム人ですか。", ["は","を","で","に"], 0, "Câu hỏi xác nhận dùng は."],
        ["お名前___何ですか。", ["は","が","を","に"], 0, "Hỏi tên dùng は."],
        ["わたし___誕生日は五月四日です。", ["の","は","を","と"], 0, "Sở hữu dùng の."],
        ["趣味は音楽___旅行です。", ["も","と","の","が"], 1, "Liệt kê danh từ dùng と."],
        ["田中さんは日本人です。わたし___日本人です。", ["は","が","も","の"], 2, "Cũng dùng も."],
        ["お国は___ですか。", ["いつ","だれ","どちら","なに"], 2, "Hỏi nước dùng どちら."],
        ["誕生日は___ですか。", ["なに","いつ","どこ","どう"], 1, "Hỏi sinh nhật dùng いつ."],
        ["趣味は___ですか。", ["なに","だれ","どこ","どちら"], 0, "Hỏi sở thích dùng 何."],
        ["あの人___先生です。", ["は","を","に","で"], 0, "Chủ đề dùng は."],
        ["わたしは大学生___。", ["です","ます","でした","ません"], 0, "Khẳng định cơ bản dùng です."],
        ["わたし___名前はミンです。", ["の","は","が","を"], 0, "わたしの名前."],
        ["兄は大学生___。", ["です","ます","ですか","でしたか"], 0, "Khẳng định dùng です."],
        ["わたしの趣味___料理です。", ["を","が","も","へ"], 2, "Danh từ trước も."],
        ["はじめまして。どうぞよろしくお___します。", ["名前","国","願い","学生"], 2, "Cụm cố định là お願いします."]
      ],
      2: [
        ["___は三千円です。", ["これ","どこ","だれ","なに"], 0, "Chỉ đồ vật gần người nói dùng これ."],
        ["___Tシャツはいくらですか。", ["この","その","あの","どの"], 0, "Đồ gần người nói dùng この + N."],
        ["トイレは___ですか。", ["いくら","どこ","だれ","なんの"], 1, "Hỏi chỗ dùng どこ."],
        ["カレーを一つ___。", ["ください","です","ます","でした"], 0, "Gọi món dùng ください."],
        ["これは___カレーですか。", ["どこ","だれ","なんの","いくら"], 2, "Hỏi loại dùng 何の."],
        ["これは___の財布ですか。", ["どこ","だれ","なん","いつ"], 1, "Hỏi chủ sở hữu dùng 誰の."],
        ["これは___ビールですか。", ["だれの","どこの","いつの","なんの"], 1, "Hỏi xuất xứ dùng どこの."],
        ["レジは___です。", ["あちら","いくら","それ","なに"], 0, "Chỉ hướng lịch sự dùng あちら."],
        ["そのかばん___三千円です。", ["は","を","で","に"], 0, "Chủ đề dùng は."],
        ["メニューを___。", ["お願いします","どこですか","あります","いきます"], 0, "Xin thực đơn."],
        ["これは___ですか。", ["どこ","だれ","いくら","なんの"], 2, "Hỏi giá dùng いくら."],
        ["スーパーは___です。", ["そこ","だれ","なに","いくら"], 0, "Chỉ vị trí dùng そこ."],
        ["あの時計___ください。", ["を","に","で","が"], 0, "N をください."],
        ["それ___何ですか。", ["が","を","は","で"], 2, "Câu hỏi mẫu."],
        ["魚の料理___一つください。", ["を","に","が","へ"], 0, "Tân ngữ trực tiếp dùng を."]
      ],
      3: [
        ["六時___起きます。", ["へ","を","に","で"], 2, "Mốc thời gian dùng に."],
        ["図書館___行きます。", ["へ","を","に","が"], 0, "Đi đến đâu dùng へ."],
        ["日本語___勉強します。", ["へ","を","に","で"], 1, "Tân ngữ trực tiếp dùng を."],
        ["北海道___スキーをします。", ["が","へ","で","を"], 2, "Nơi diễn ra hành động dùng で."],
        ["九時___五時までです。", ["から","を","で","に"], 0, "Từ...đến... dùng から ... まで."],
        ["郵便局は五時___です。", ["へ","まで","に","から"], 1, "Kết thúc mốc dùng まで."],
        ["朝ご飯___食べます。", ["を","へ","で","に"], 0, "Tân ngữ dùng を."],
        ["日曜日___公園へ行きます。", ["へ","に","を","で"], 1, "Ngày/giờ thường dùng に."],
        ["学校___勉強します。", ["で","を","へ","が"], 0, "Nơi làm hành động dùng で."],
        ["毎日、十一時に___。", ["寝ます","ください","います","どこ"], 0, "Mẫu sinh hoạt hằng ngày."],
        ["八時___授業があります。", ["まで","から","を","で"], 1, "Bắt đầu dùng から."],
        ["公園で写真___撮ります。", ["が","に","を","へ"], 2, "Tân ngữ dùng を."],
        ["朝、パン___サラダなどを食べます。", ["と","や","も","の"], 1, "Liệt kê mở dùng や."],
        ["バス___学校へ行きます。", ["を","に","で","が"], 2, "Phương tiện dùng で."],
        ["午前九時___授業です。", ["まで","から","へ","が"], 1, "Bắt đầu từ 9 giờ dùng から."]
      ],
      4: [
        ["わたしの町は___です。", ["きれい","きれいな","きれいで","きれいに"], 0, "ナA trước です không cần な."],
        ["にぎやか___ところです。", ["の","な","に","で"], 1, "ナA + な + N."],
        ["町___川があります。", ["へ","を","に","で"], 2, "Nơi tồn tại dùng に."],
        ["沖縄は日本___南です。", ["と","の","で","に"], 1, "Vị trí tương đối dùng Nの南."],
        ["ハノイから駅まで___ですか。", ["どこ","どのくらい","いくら","なに"], 1, "Hỏi khoảng cách/thời gian."],
        ["飛行機___二時間くらいです。", ["に","で","を","が"], 1, "Phương tiện dùng で."],
        ["この町はきれいです。___、にぎやかです。", ["でも","そして","から","まで"], 1, "Nối ý thêm dùng そして."],
        ["この町は大きくない___、いいところです。", ["と","が","に","を"], 1, "Đối lập nhẹ dùng が."],
        ["町に温泉___あります。", ["が","を","に","で"], 0, "Sự vật tồn tại dùng が + あります."],
        ["富士山は___です。", ["高い","高く","高くない","高くて"], 0, "Tính từ đuôi い."],
        ["静か___町です。", ["な","の","に","が"], 0, "ナA + な + N."],
        ["きれい___川があります。", ["に","な","の","と"], 1, "きれいな川."],
        ["わたしの国は日本___南です。", ["に","を","の","で"], 2, "Nの南."],
        ["駅まで十分___です。", ["ぐらい","だけ","しか","など"], 0, "Khoảng chừng."],
        ["アユタヤは___ところですか。", ["どこ","どんな","だれの","どうして"], 1, "Hỏi nơi chốn."]
      ],
      5: [
        ["きのう、勉強___。", ["します","しました","したいです","です"], 1, "Quá khứ động từ dùng ました."],
        ["おととい、公園へ___。", ["行きました","行きます","行きたい","行くです"], 0, "Quá khứ đi đâu."],
        ["旅行はとても___です。", ["楽しい","楽しかった","楽しく","楽し"], 1, "Quá khứ tính từ い."],
        ["テストは簡単___。", ["です","でした","なです","いです"], 1, "Quá khứ ナA."],
        ["日本のアニメ___好きです。", ["を","に","が","へ"], 2, "好き đi với が."],
        ["新しいパソコン___ほしいです。", ["を","で","が","へ"], 2, "ほしい đi với が."],
        ["コーヒーを飲み___です。", ["たい","ます","です","ません"], 0, "Muốn làm gì dùng Vたい."],
        ["渋谷へ買い物___行きます。", ["で","を","に","が"], 2, "Đi đâu để làm gì."],
        ["きのう、___行きましたか。", ["どこかへ","どこを","どこで","どこにです"], 0, "Có đi đâu không."],
        ["いいえ、どこへ___行きませんでした。", ["が","も","を","に"], 1, "Phủ định toàn phần."],
        ["忙しかったです___、朝ご飯を食べませんでした。", ["から","そして","でも","まで"], 0, "Nêu lý do dùng から."],
        ["映画を見ました。___、食事をしました。", ["まだ","それから","どうして","ぜひ"], 1, "Nối việc tiếp theo."],
        ["友だち___遊びました。", ["へ","を","と","に"], 2, "Chơi với ai dùng と."],
        ["雨___嫌いです。", ["が","を","に","で"], 0, "嫌い đi với が."],
        ["旅行はおもしろ___です。", ["い","かった","く","な"], 1, "Quá khứ おもしろい."]
      ],
      6: [
        ["一緒にご飯を食べに行き___か。", ["ます","ません","でした","たいです"], 1, "Rủ rê dùng Vませんか."],
        ["いいですね。行き___。", ["ましょう","ません","ました","たいです"], 0, "Cùng làm dùng ましょう."],
        ["明日、約束___あります。", ["を","に","が","へ"], 2, "Có lịch hẹn."],
        ["チケットが二枚___。", ["います","あります","ですか","ください"], 1, "Vật vô tri dùng あります."],
        ["スポーツで野球がいちばん___です。", ["おもしろい","おもしろかった","おもしろく","おもしろ"], 0, "So sánh nhất."],
        ["夏は冬___暑いです。", ["のほうが","より","まで","しか"], 1, "So sánh hơn."],
        ["夏と冬と___が好きですか。", ["どこ","どちら","だれ","なに"], 1, "So sánh 2 lựa chọn."],
        ["夏___ほうが好きです。", ["の","に","を","で"], 0, "Nのほうが."],
        ["もう見___か。", ["ました","ます","たい","ません"], 0, "Đã làm chưa."],
        ["いいえ、まだ___。", ["あります","です","いました","ください"], 1, "Trả lời ngắn."],
        ["五時___駅で会いましょう。", ["を","に","で","へ"], 1, "Mốc giờ dùng に."],
        ["おすし___どうですか。", ["が","を","は","に"], 2, "Gợi ý dùng Nはどうですか."],
        ["この映画はおもしろい___。", ["ね","よ","か","を"], 1, "Nhấn thông tin dùng よ."],
        ["五時です___。", ["か","ね","を","まで"], 1, "Xác nhận nhẹ."],
        ["横浜___試合があります。", ["に","へ","で","を"], 2, "Sự kiện diễn ra ở đâu dùng で."]
      ],
      7: [
        ["わたしは本屋___います。", ["に","を","へ","で"], 0, "Người ở đâu dùng にいます."],
        ["バス停はコンビニの前___あります。", ["に","を","へ","で"], 0, "Vật ở đâu dùng にあります."],
        ["あそこ___パクさんがいます。", ["を","に","で","へ"], 1, "Ở đó có người dùng にいます."],
        ["かばんを取っ___ください。", ["て","た","ます","ない"], 0, "Nhờ làm gì dùng Vてください."],
        ["パクさんは電話をかけ___います。", ["て","た","に","を"], 0, "Đang làm gì dùng Vています."],
        ["手伝い___しょうか。", ["ま","て","に","が"], 0, "Đề nghị giúp dùng ましょうか."],
        ["作り方___教えてください。", ["を","が","に","へ"], 0, "Xin chỉ cách làm."],
        ["サラダはまだ___か。", ["あります","います","ですか","しました"], 0, "Vật còn không."],
        ["いいえ、もう___。", ["あります","です","ありません","いました"], 2, "Đã hết."],
        ["___が作りましたか。", ["何","誰","どれ","どの"], 1, "Hỏi ai dùng 誰が."],
        ["塩は___ですか。", ["どれ","だれ","どこ","なんの"], 0, "Chọn cái nào."],
        ["はし___ご飯を食べます。", ["へ","を","で","が"], 2, "Công cụ dùng で."],
        ["窓を開け___ください。", ["て","た","に","を"], 0, "Yêu cầu lịch sự."],
        ["友だち___電話をかけます。", ["に","へ","で","を"], 0, "Gọi cho ai dùng に."],
        ["冷蔵庫___ジュースを出します。", ["まで","へ","から","を"], 2, "Lấy ra từ đâu dùng から."]
      ]
    };

const ROADMAP = [
  {
    "day": 1,
    "session": "Session 1 (Tiết 1–3)",
    "title": "Bài 4 ST1: Giới thiệu & Vị trí, Phương tiện",
    "tasks": [
      "Giới thiệu môn JPD123 (Syllabus 14470).",
      "Bài 4 ST1: 話してみよう (P67), 聞いてみよう (P67), チャレンジ1–3 (P68–69).",
      "Ngữ pháp: ［国］の［方角・位置］ và ［場所］から［場所］までどのくらいですか ～時間［交通手段］で.",
      "Thực hành やってみよう (P71) + CQ1.1–1.3."
    ]
  },
  {
    "day": 2,
    "session": "Session 2 (Tiết 4–6)",
    "title": "Kanji Bài 4 & Bài 4 ST2: Tính từ mô tả nơi chốn",
    "tasks": [
      "Tiết 4: Học 9 chữ Hán Bài 4 (東, 京, 名, 前, 国, 男, 女, 区, 市) + CQ2.3.",
      "Tiết 5–6: ST2 チャレンジ1–4 (P72), 言ってみよう1–4 (P74–75).",
      "Ngữ pháp: ～はAです / イAくないです / ナAじゃありません / A＋N / どんなN."
    ]
  },
  {
    "day": 3,
    "session": "Session 3 (Tiết 7–9)",
    "title": "Bài 4 ST2 (tiếp) & ST3: Thời tiết, Món ăn",
    "tasks": [
      "Tiết 7–8: ST2 チャレンジ5–7 (P73), ［場所］に～があります, そして & ～が、～, やってみよう (P75).",
      "Tiết 9: ST3 チャレンジ1–3 (P76), ～ね (đồng cảm), ～は [Mùa/Tháng], Aです, とても / あまり～ない."
    ]
  },
  {
    "day": 4,
    "session": "Session 4 (Tiết 10–12)",
    "title": "Bài 4 ST3 (tiếp) & Đọc hiểu Bài 4",
    "tasks": [
      "Tiết 10: ST3 チャレンジ4–5 (P77), mẫu câu ～はどうですか.",
      "Tiết 11: やってみよう (P79) & もう一度聞こう.",
      "Tiết 12: Kiểm tra BTVN + Đọc hiểu Bài 4 (P80) + CQ3.1–3.3."
    ]
  },
  {
    "day": 5,
    "session": "Session 5 (Tiết 13–15)",
    "title": "Ôn tập Bài 4 & Khởi động Bài 5 ST1",
    "tasks": [
      "Tiết 13: Tổng ôn tập từ vựng, ngữ pháp, Kanji Bài 4.",
      "Tiết 14–15: Bài 5 ST1 話してみよう (P83), チャレンジ1–3 (P84–85), Vました/Vませんでした, どこかへ行きましたか, ［人］と."
    ]
  },
  {
    "day": 6,
    "session": "Session 6 (Tiết 16–18)",
    "title": "Bài 5 ST1 (tiếp) & ST2: Quá khứ Tính từ",
    "tasks": [
      "Tiết 16–17: ST1 チャレンジ4 (P85), それから, やってみよう (P87).",
      "Tiết 18: ST2 チャレンジ1.1 (P88), Quá khứ tính từ イAかったです / くなかったです, ナA・Nでした / じゃありませんでした."
    ]
  },
  {
    "day": 7,
    "session": "Session 7 (Tiết 19–21)",
    "title": "Bài 5 ST2 (tiếp): Cảm tưởng & Lý do",
    "tasks": [
      "Tiết 19: チャレンジ1.2–1.3 (P89), mẫu câu どうでしたか.",
      "Tiết 20: チャレンジ2 (P89), mẫu câu hỏi đáp lý do どうして ～から.",
      "Tiết 21: Luyện hội thoại & Nghe hiểu やってみよう (P93)."
    ]
  },
  {
    "day": 8,
    "session": "Session 8 (Tiết 22–24)",
    "title": "Bài 5 ST3: Sở thích, Mong muốn & Mục đích",
    "tasks": [
      "Tiết 22: ST3 チャレンジ1 (P94), Nがほしいです.",
      "Tiết 23: チャレンジ2–3 (P95), Nが好きです / 嫌いです, Vたいです.",
      "Tiết 24: チャレンジ4 (P95), ～へ～に行きます (CQ8.1–8.4)."
    ]
  },
  {
    "day": 9,
    "session": "Session 9 (Tiết 25–27)",
    "title": "Tổng kết Bài 5 & 12 Kanji Bài 5",
    "tasks": [
      "Tiết 25: Hội thoại ứng dụng & やってみよう (P97).",
      "Tiết 26: Ôn tập Bài 5 + もう一度聞こう A68.",
      "Tiết 27: Đọc hiểu (P98) + Học 12 Kanji Bài 5 (先, 週, 毎, 午, 後, 見, 食, 飲, 買, 物, 行, 休)."
    ]
  },
  {
    "day": 10,
    "session": "Session 10 (Tiết 28–30)",
    "title": "Ôn tập Small Test 1 & Khởi động Bài 6 ST1",
    "tasks": [
      "Tiết 28: Ôn tập tổng hợp cho Small Test 1 (từ vựng, Kanji, ngữ pháp Bài 4 & 5).",
      "Tiết 29–30: Bài 6 ST1 話してみよう (P101), チャレンジ1–2 (P103), Vませんか / Vましょう / ～はちょっと…, ～があります."
    ]
  },
  {
    "day": 11,
    "session": "Session 11 (Tiết 31–33)",
    "title": "SMALL TEST 1 (Bài 4–5) & Bài 6 ST1 (tiếp)",
    "tasks": [
      "Tiết 31: Thi Small Test 1 — Trắc nghiệm Bài 4 & 5 (30–35 câu, 35 phút, 20% điểm).",
      "Tiết 32–33: Bài 6 ST1 ［場所］で～があります, ～が（～枚）あります, やってみよう (P105)."
    ]
  },
  {
    "day": 12,
    "session": "Session 12 (Tiết 34–36)",
    "title": "Bài 6 ST2: So sánh nhất, lựa chọn & so sánh hơn",
    "tasks": [
      "Tiết 34: ～で～がいちばんAです (P106).",
      "Tiết 35: ～と～とどちらがAですか / ～のほうがAです (P107).",
      "Tiết 36: ～は～よりAです (P107) + CQ12.2–13.3."
    ]
  },
  {
    "day": 13,
    "session": "Session 13 (Tiết 37–39)",
    "title": "Bài 6 ST2 (tiếp) & ST3: Kinh nghiệm & Hẹn gặp",
    "tasks": [
      "Tiết 37: Hội thoại & やってみよう (P109).",
      "Tiết 38: ST3 もうVましたか / まだです / ～よ (P110).",
      "Tiết 39: ～はどうですか / ～ね (xác nhận) (P111)."
    ]
  },
  {
    "day": 14,
    "session": "Session 14 (Tiết 40–42)",
    "title": "Đọc hiểu, 15 Kanji & Ôn tập Bài 6",
    "tasks": [
      "Tiết 40: やってみよう (P113) + Đọc hiểu Bài 6 (P114).",
      "Tiết 41: Học 15 chữ Hán Bài 6 (今, 来, 帰, 会, 社, 聞, 読, 書, 話, 寺, 言, 貝, 田, 力, 門).",
      "Tiết 42: Ôn tập tổng hợp Bài 6."
    ]
  },
  {
    "day": 15,
    "session": "Session 15 (Tiết 43–45)",
    "title": "Bài 7 ST1: Vị trí của vật và người",
    "tasks": [
      "Tiết 43: ～は～にあります (P117–118).",
      "Tiết 44: ～は～にいます (P119).",
      "Tiết 45: ～が（～枚）あります & Từ chỉ vị trí 上/下/前/後ろ/中/外/隣/横/間/近く (CQ15.1–16.5)."
    ]
  },
  {
    "day": 16,
    "session": "Session 16 (Tiết 46–48)",
    "title": "Bài 7 ST1 (tiếp) & ST2: Thể て & Vてください",
    "tasks": [
      "Tiết 46: やってみよう (P121).",
      "Tiết 47: Phân loại 3 nhóm động từ & cách chia thể て (P122).",
      "Tiết 48: Vてください & ［道具］で (P122, 124)."
    ]
  },
  {
    "day": 17,
    "session": "Session 17 (Tiết 49–51)",
    "title": "Bài 7 ST2 (tiếp) & ST3: V方, どの/どれ, Vています",
    "tasks": [
      "Tiết 49–50: （Nの）V方, どの vs どれ, やってみよう (P127).",
      "Tiết 51: ST3 Vています (đang diễn ra) (P128, 130)."
    ]
  },
  {
    "day": 18,
    "session": "Session 18 (Tiết 52–54)",
    "title": "Bài 7 ST3 (tiếp) & 7 Kanji Bài 7",
    "tasks": [
      "Tiết 52–53: Vましょうか, 誰が, まだあります/もうありません, やってみよう (P133).",
      "Tiết 54: Học 7 chữ Hán Bài 7 (肉, 料, 理, 野, 半, 大, 小) (CQ19.1–19.2)."
    ]
  },
  {
    "day": 19,
    "session": "Session 19 (Tiết 55–57)",
    "title": "Tổng kết Bài 7 & Ôn tập Small Test 2",
    "tasks": [
      "Tiết 55–56: Đọc hiểu (P134) + Ôn tập Bài 7.",
      "Tiết 57: Ôn tập tổng hợp cho Small Test 2 (từ vựng, chữ Hán, ngữ pháp Bài 6 & 7)."
    ]
  },
  {
    "day": 20,
    "session": "Session 20 (Tiết 58–60)",
    "title": "SMALL TEST 2 (Bài 6–7) & Tổng ôn Final Exam",
    "tasks": [
      "Tiết 58: Thi Small Test 2 — Trắc nghiệm Bài 6 & 7 (30–35 câu, 35 phút, 20% điểm).",
      "Tiết 59–60: Ôn tập tổng hợp Final Exam (Bài 4–7): Trắc nghiệm 30 câu/30p + Speaking Reading & Q&A."
    ]
  }
];

const ROADMAP_SPRINT = [
  {
    "day": 1,
    "phase": "Chặng 1: Ôn nền tảng & Small Test 1 (Bài 4 & 5)",
    "date": "Ngày 1",
    "title": "Quét nhanh nền tảng JPD113 (Mục chấm 🟢 Bài 1–3) & Học đếm",
    "tag": "Nền tảng",
    "tasks": [
      "Mở Bài 1, 2, 3: Chỉ học các mục chấm 🟢 Xanh lá (trợ từ は/が/を/に/で/へ, động từ gốc).",
      "Vào tab Học đếm: Nắm vững giờ/phút bẫy (4時 よじ, 7時 しちじ, 9時 くじ) & ngày trong tháng.",
      "Làm Quiz luyện đếm đạt 80%+."
    ]
  },
  {
    "day": 2,
    "phase": "Chặng 1: Ôn nền tảng & Small Test 1 (Bài 4 & 5)",
    "date": "Ngày 2",
    "title": "Bài 4 ST1–ST3: Vị trí, Phương tiện, Tính từ & Thời tiết",
    "tag": "Small Test 1",
    "tasks": [
      "Học trọn bộ từ vựng Bài 4 theo từng ST1–ST3.",
      "Nắm ngữ pháp: Nの[Phương hướng], ～から～までどのくらい, Tính từ い/な, NにNがあります, そして/が.",
      "Thuộc 9 chữ Hán Bài 4: 東, 京, 名, 前, 国, 男, 女, 区, 市."
    ]
  },
  {
    "day": 3,
    "phase": "Chặng 1: Ôn nền tảng & Small Test 1 (Bài 4 & 5)",
    "date": "Ngày 3",
    "title": "Bài 5 ST1–ST3: Quá khứ, Mong muốn & Mục đích",
    "tag": "Small Test 1",
    "tasks": [
      "Học từ vựng Bài 5 (mốc thời gian, hoạt động cuối tuần).",
      "Nắm ngữ pháp: Vました/ませんでした, Quá khứ tính từ い/な, どうして～から, 好き/ほしい/Vたい, へ～に行きます.",
      "Thuộc 12 chữ Hán Bài 5: 先, 週, 毎, 午, 後, 見, 食, 飲, 買, 物, 行, 休."
    ]
  },
  {
    "day": 4,
    "phase": "Chặng 1: Ôn nền tảng & Small Test 1 (Bài 4 & 5)",
    "date": "Ngày 4",
    "title": "Chốt Small Test 1 (Bài 4–5) — Mục tiêu 8.5+",
    "tag": "Small Test 1",
    "tasks": [
      "Vào Hub luyện tập -> Làm Đề Small Test 1 (Đề 1–5, 30 câu/35 phút).",
      "Đọc kỹ giải thích những câu sai ở trợ từ に/で và chia quá khứ tính từ.",
      "Làm tiếp Đề 6–10 để phủ kín 100% bẫy Bài 4–5."
    ]
  },
  {
    "day": 5,
    "phase": "Chặng 2: Bứt phá Small Test 2 (Bài 6 & 7)",
    "date": "Ngày 5",
    "title": "Bài 6 ST1–ST3: Rủ rê, Trợ số từ & So sánh",
    "tag": "Small Test 2",
    "tasks": [
      "Học từ vựng Bài 6 & vào tab Học đếm ôn kỹ trợ số từ (～つ, ～枚, ～本, ～冊).",
      "Nắm ngữ pháp: Vませんか/Vましょう/ちょっと…, [Địa điểm]で～があります, いちばん, どちらが/のほうが, ～より, もう/まだ.",
      "Thuộc 15 chữ Hán Bài 6: 今, 来, 帰, 会, 社, 聞, 読, 書, 話, 寺, 言, 貝, 田, 力, 門."
    ]
  },
  {
    "day": 6,
    "phase": "Chặng 2: Bứt phá Small Test 2 (Bài 6 & 7)",
    "date": "Ngày 6",
    "title": "Bài 7 ST1–ST3: Vị trí, Thể て, Vてください & Vています",
    "tag": "Small Test 2",
    "tasks": [
      "Nắm chắc あります vs います và 10 từ chỉ vị trí (上, 下, 前, 後ろ, 中, 外, 隣, 横, 間, 近く).",
      "Thuộc quy tắc chia thể て 3 nhóm (chú ý 行きます➔行って).",
      "Nắm Vてください, V方, どの/どれ, Vています, Vましょうか, まだ/もう.",
      "Thuộc 7 chữ Hán Bài 7: 肉, 料, 理, 野, 半, 大, 小 (đủ 43 Kanji JPD123)."
    ]
  },
  {
    "day": 7,
    "phase": "Chặng 2: Bứt phá Small Test 2 (Bài 6 & 7)",
    "date": "Ngày 7",
    "title": "Chốt Small Test 2 (Bài 6–7) — Mục tiêu 8.5+",
    "tag": "Small Test 2",
    "tasks": [
      "Vào Hub luyện tập -> Làm Đề Small Test 2 (Đề 1–10, 30 câu/35 phút).",
      "Rà soát lỗi sai chia thể て, trợ từ に/で và trợ số từ.",
      "Ôn lại trọn bộ 43 chữ Hán Bài 4–7."
    ]
  },
  {
    "day": 8,
    "phase": "Chặng 3: Về đích Speaking FE & Final Exam",
    "date": "Ngày 8",
    "title": "Speaking Hub: Đề Demo A-0/B-0 & Reading 45/100 điểm",
    "tag": "Speaking FE",
    "tasks": [
      "Xem kỹ Hướng dẫn thi nói FPT (Reading 45đ + Q&A 45đ + Tác phong 10đ).",
      "Luyện đọc Đề Demo A-0 và 15 bài Reading trong Speaking Hub (chú ý 20s chuẩn bị, ngắt nghỉ đúng dấu câu).",
      "Nhại audio người thật để chuẩn phát âm trường âm/âm ngắt."
    ]
  },
  {
    "day": 9,
    "phase": "Chặng 3: Về đích Speaking FE & Final Exam",
    "date": "Ngày 9",
    "title": "Speaking Hub: 34 Câu hỏi trường FPT & 62 Bộ tranh Q&A",
    "tag": "Speaking FE",
    "tasks": [
      "Trả lời trôi chảy 34 câu hỏi tham khảo Bài 4–7 trong tab Đề Demo & Câu hỏi FPT.",
      "Luyện phản xạ 62 bộ tranh (chú ý mỗi câu không suy nghĩ quá 10s, tối đa 3 lần hỏi).",
      "Áp dụng công thức 8.5+: Trả lời chính + そして/ですから + câu mở rộng."
    ]
  },
  {
    "day": 10,
    "phase": "Chặng 3: Về đích Speaking FE & Final Exam",
    "date": "Ngày 10",
    "title": "Mock Test Final Exam (30 câu / 30 phút) & Cán đích",
    "tag": "Final Exam",
    "tasks": [
      "Làm Mock Test FE (30 câu trộn Từ vựng, Kanji, Ngữ pháp, Đọc hiểu Bài 4–7 trong 30 phút).",
      "Đạt >= 80% (24/30 câu) liên tiếp 2 lần.",
      "Tự tin bước vào phòng thi Speaking FE (30%) và Trắc nghiệm FE (15%)!"
    ]
  }
];

const SPEAKING_BANK = [
      {
        title: "Set speaking bài 4",
        prompts: [
          { q: "～から～までどのくらいですか。", a: "ハノイからホーチミンまで飛行機で二時間くらいです。" },
          { q: "～はどんなところですか。", a: "きれいで、にぎやかなところです。" },
          { q: "あなたの町に何がありますか。", a: "きれいな川や大きい公園があります。" }
        ]
      },
      {
        title: "Set speaking bài 5",
        prompts: [
          { q: "きのう、どこかへ行きましたか。", a: "はい、友だちと公園へ行きました。" },
          { q: "休みはどうでしたか。", a: "とても楽しかったです。" },
          { q: "何がほしいですか。", a: "新しいパソコンがほしいです。" }
        ]
      },
      {
        title: "Set speaking bài 6",
        prompts: [
          { q: "今晩、一緒にご飯を食べに行きませんか。", a: "いいですね。行きましょう。" },
          { q: "夏と冬とどちらが好きですか。", a: "夏のほうが好きです。" },
          { q: "もうその映画を見ましたか。", a: "いいえ、まだです。" }
        ]
      },
      {
        title: "Set speaking bài 7",
        prompts: [
          { q: "今どこにいますか。", a: "わたしは本屋の前にいます。" },
          { q: "バス停はどこにありますか。", a: "コンビニの前にあります。" },
          { q: "手伝いましょうか。", a: "はい、お願いします。" }
        ]
      }
    ];

const SPEAKING_DATA = {
  "$comment": "Trích xuất tự động từ đối tượng courseData nội tuyến trong blog/Speaking.html (T13, 2026-07-26). Mọi chuỗi được sao chép nguyên văn, không gõ lại. Đường dẫn tài nguyên là tương đối so với blog/Speaking.html. Mọi tham chiếu tới tệp không tồn tại trên đĩa đã được loại bỏ sau khi kiểm tra bằng readdir phân biệt hoa thường.",
  "generated": "2026-07-26",
  "source": "blog/Speaking.html lines 101-3600 (const courseData)",
  "id": "jpd123",
  "code": "JPD123",
  "structure": [
    "- Đề thi gồm 02 phần:",
    "-- 1. READING: Đọc trôi chảy một đoạn văn (45/100 điểm)",
    "-- 2. Q&A: Trả lời 3 câu hỏi của giám thị (gồm câu hỏi có tranh & không tranh) (45/100 điểm)",
    "-- (*) PRESENTING: Chào hỏi, tác phong, độ trôi chảy, phát âm (10/100 điểm)",
    "",
    "- Các bước tiến hành:",
    "-- SV BẮT BUỘC mang theo giấy tờ tuỳ thân có ảnh (CCCD, thẻ SV…) khi đi thi",
    "-- SV vào phòng thi theo thứ tự gọi tên từ giám thị, đưa giấy tờ để giám thị kiểm tra",
    "-- SV bốc thăm ngẫu nhiên mã đề đọc (A-1, A-2…). Chuẩn bị 20s sau đó đọc bài",
    "-- Trả lời 3 câu hỏi ngẫu nhiên từ mã đề Q&A (B-1, B-2,…)"
  ],
  "tips": [
    "Dạng ra nhiều nhất là どこ (33/62 bộ tranh); trả lời bằng 〜に あります／います, không dùng で.",
    "20 bộ hỏi thể quá khứ 〜ましたか; tính từ -い là たのしかったです, không phải たのしいでした.",
    "12 bộ theo mẫu AからBまで〜で どのくらいですか; đáp án cần số + じかん／ふん + ぐらい かかります.",
    "16 bộ cuối đều là thể 〜ています, nên phải thuộc cách chia thể て trước khi thi.",
    "Hỏi なにを していますか thì đáp 〜さんは …ています; chỉ だれが していますか mới dùng が.",
    "Tên riêng nước ngoài (ナタポン, カルロス, フィレンツェ) phải đọc đúng độ dài âm katakana."
  ],
  "reading": [
    {
      "no": 1,
      "text": "こんにちは！私はさとうです。おおさか大学のせんせいです。私のたんじょうびは4がつ5日です。しゅみはサッカーです。まいにちサッカーをします。ときどきこうえんにいって、ともだちといっしょにサッカーをします。しごとはいそがしいですが、たのしいです。",
      "romaji": "Konnichiwa! Watashi wa Satou desu. Oosaka daigaku no sensei desu. Watashi no tanjoubi wa shigatsu itsuka desu. Shumi wa sakkaa desu. Mainichi sakkaa o shimasu. Tokidoki kouen ni itte, tomodachi to issho ni sakkaa o shimasu. Shigoto wa isogashii desu ga, tanoshii desu.",
      "hint": "Bài 1 (Cực kì dễ)",
      "translation": "Xin chào! Tôi là Sato. Tôi là giáo viên trường đại học Osaka. Sinh nhật của tôi là ngày 5 tháng 4. Vì sở thích của tôi là bóng đá nên tôi chơi bóng đá mỗi ngày. Thỉnh thoảng tôi đi công viên và cùng chơi bóng đá với bạn. Công việc bận rộn nhưng vui.",
      "audio": "assets/speaking/reading_1.mp3"
    },
    {
      "no": 2,
      "text": "おはようございます！こちらはリーさんです。リーさんはちゅうごく人です。かれのしゅみはおんがくです。 今、京都たんき大学の学生です。学校で日本語をべんきょうしています。ひまなときにはともだちとカラオケにいきます。",
      "romaji": "Ohayou gozaimasu! Kochira wa Rii-san desu. Rii-san wa Chuugoku-jin desu. Kare no shumi wa ongaku desu. Ima, Kyouto tanki daigaku no gakusei desu. Gakkou de Nihongo o benkyou shite imasu. Hima na toki ni wa tomodachi to karaoke ni ikimasu.",
      "hint": "Bài 2 (Cực kì dễ)",
      "translation": "Xin chào! Đây là anh Lý. Anh Lý là người Trung Quốc. Sở thích của anh ấy là âm nhạc. Hiện tại, anh ấy là sinh viên trường đại học ngắn hạn Kyoto. Anh ấy học tiếng Nhật ở trường, và khi rảnh rỗi thì đi karaoke với bạn.",
      "audio": "assets/speaking/reading_2.mp3"
    },
    {
      "no": 3,
      "text": "日曜日、ともだちとちかくの山にのぼりました。てんきがよかったですから、とてもきもちがよかったです。山でおべんとうを食べました。山からのけしきはとてもきれいでした。それから、古いお寺を見に行きました。とてもおもしろかったです。とてもたのしい1日でした。また行きたいです。",
      "romaji": "Nichiyoubi, tomodachi to chikaku no yama ni noborimashita. Tenki ga yokatta desu kara, totemo kimochi ga yokatta desu. Yama de obentou o tabemashita. Yama kara no keshiki wa totemo kirei deshita. Sorekara, furui otera o mi ni ikimashita. Totemo omoshirokatta desu. Totemo tanoshii ichinichi deshita. Mata ikitai desu.",
      "hint": "Bài 3 (Khó)",
      "translation": "Chủ nhật, tôi đã leo núi gần đây với bạn. Vì thời tiết đẹp nên cảm giác rất thoải mái. Tôi đã ăn cơm hộp trên núi. Phong cảnh từ trên núi rất đẹp. Sau đó, chúng tôi đã đi xem ngôi chùa cổ. Rất thú vị. Đó là một ngày rất vui. Tôi muốn đi lần nữa.",
      "audio": "assets/speaking/reading_3.mp3"
    },
    {
      "no": 4,
      "text": "わたしのまちはしずかです。ふるいおてらがおおいです。きれいなかわがあります。たかいやまもあります。しずかです。ここはちいさいですが、いいです。",
      "romaji": "Watashi no machi wa shizuka desu. Furui otera ga ooi desu. Kirei na kawa ga arimasu. Takai yama mo arimasu. Shizuka desu. Koko wa chiisai desu ga, ii desu.",
      "hint": "Bài 4 (Dễ)",
      "translation": "Thành phố của tôi yên tĩnh. Có nhiều ngôi chùa cổ. Có con sông đẹp. Cũng có núi cao. Rất yên tĩnh. Nơi đây tuy nhỏ nhưng rất tốt.",
      "audio": "assets/speaking/reading_4.mp3"
    },
    {
      "no": 5,
      "text": "私はベトナムのダナンからきました。ダナンはベトナムのまんなかです。ダナンはちいさいですが、とてもにぎやかなところです。ふるいお寺やびじゅつかんなどがあります。お寺はとてもきれいです。8月に花火のまつりがあります。いろいろな国の花火があります。とてもきれいです。ダナンはなつ、あついです。そして、あめがおおいです。ダナンはいいところです。みなさん、ぜひきてください。",
      "romaji": "Watashi wa Betonamu no Danang kara kimashita. Danang wa Betonamu no mannaka desu. Danang wa chiisai desu ga, totemo nigiyaka na tokoro desu. Furui otera ya bijutsukan nado ga arimasu. Otera wa totemo kirei desu. Hachigatsu ni hanabi no matsuri ga arimasu. Iroiro na kuni no hanabi ga arimasu. Totemo kirei desu. Danang wa natsu, atsui desu. Soshite, ame ga ooi desu. Danang wa ii tokoro desu. Minasan, zehi kite kudasai.",
      "hint": "Bài 5 (Trung bình)",
      "translation": "Tôi đến từ Đà Nẵng, Việt Nam. Đà Nẵng nằm ở giữa Việt Nam. Đà Nẵng tuy nhỏ nhưng là một nơi rất nhộn nhịp. Có những ngôi chùa cổ và bảo tàng. Chùa rất đẹp. Vào tháng 8 có lễ hội pháo hoa. Có pháo hoa từ nhiều quốc gia khác nhau. Rất đẹp. Đà Nẵng vào mùa hè rất nóng. Và có nhiều mưa. Đà Nẵng là một nơi tốt. Mọi người hãy đến nhé.",
      "audio": "assets/speaking/reading_5.mp3"
    },
    {
      "no": 6,
      "text": "パクさんは かんこくじんです。今年 は 21才です。さくら 日本語 学校の 学生です。うちは かんこくのソウルです。ソウルは かんこくの にしです。東京から ソウルまでひこうき で 2時間 ぐらいです。ソウルは にぎやかです。そして おおきいまちです。ソウルは 12月、さむいです。ゆきが おおいです。ふゆになったら トッポッキ をたべます。とてもおいしいですが、からいです。",
      "romaji": "Paku-san wa Kankoku-jin desu. Kotoshi wa nijuuissai desu. Sakura Nihongo gakkou no gakusei desu. Uchi wa Kankoku no Souru desu. Souru wa Kankoku no nishi desu. Toukyou kara Souru made hikouki de ni-jikan gurai desu. Souru wa nigiyaka desu. Soshite ookii machi desu. Souru wa juuni-gatsu, samui desu. Yuki ga ooi desu. Fuyu ni nattara toppokki o tabemasu. Totemo oishii desu ga, karai desu.",
      "hint": "Bài 6 (Trung bình)",
      "translation": "Park là người Hàn Quốc. Năm nay 21 tuổi. Là học sinh trường Nhật ngữ Sakura. Nhà ở Seoul, Hàn Quốc. Seoul nằm ở phía tây Hàn Quốc. Từ Tokyo đến Seoul mất khoảng 2 tiếng đi máy bay. Seoul rất nhộn nhịp. Và là một thành phố lớn. Seoul vào tháng 12 rất lạnh. Có nhiều tuyết. Khi mùa đông đến thì ăn tokbokki. Rất ngon nhưng cay.",
      "audio": "assets/speaking/reading_6.mp3"
    },
    {
      "no": 7,
      "text": "日曜日、ともだちと ちかくのやまにのぼりました。てんきがよかったですから、とてもきもちがよかったです。やまで、おべんとうをたべました。やまからの けしきがとてもきれいでした。それから、ふるいお寺を見に行きました。とてもおもしろかったです。とてもたのしい1日でした。また行きたいです。",
      "romaji": "Nichiyoubi, tomodachi to chikaku no yama ni noborimashita. Tenki ga yokatta desu kara, totemo kimochi ga yokatta desu. Yama de, obentou o tabemashita. Yama kara no keshiki ga totemo kirei deshita. Sorekara, furui otera o mi ni ikimashita. Totemo omoshirokatta desu. Totemo tanoshii ichinichi deshita. Mata ikitai desu.",
      "hint": "Bài 7 (Trung bình)",
      "translation": "Chủ nhật, tôi đã leo núi gần đây với bạn. Vì thời tiết đẹp nên cảm giác rất thoải mái. Tôi đã ăn cơm hộp trên núi. Phong cảnh từ trên núi rất đẹp. Sau đó, chúng tôi đã đi xem ngôi chùa cổ. Rất thú vị. Đó là một ngày rất vui. Tôi muốn đi lần nữa.",
      "audio": "assets/speaking/reading_7.mp3"
    },
    {
      "no": 8,
      "text": "私はメアリです。私は イタリアのフィレンツェから来ました。フィレンツェはイタリアのすこし きたです。フィレンツェは とても にぎやかなところです。ふるいきょうかいやびじゅつかんなどがあります。きょうかいはとてもきれいです。2月にチョコレートのまつりがあります。いろいろな チョコレートがあります。とてもおいしいです。フィレンツェははる、あたたかいです。そして、雨がすくないです。フィレンツェは いいところです。",
      "romaji": "Watashi wa Meari desu. Watashi wa Itaria no Firentse kara kimashita. Firentse wa Itaria no sukoshi kita desu. Firentse wa totemo nigiyaka na tokoro desu. Furui kyoukai ya bijutsukan nado ga arimasu. Kyoukai wa totemo kirei desu. Nigatsu ni chokoreeto no matsuri ga arimasu. Iroiro na chokoreeto ga arimasu. Totemo oishii desu. Firentse wa haru, atatakai desu. Soshite, ame ga sukunai desu. Firentse wa ii tokoro desu.",
      "hint": "Bài 8 (Trung bình)",
      "translation": "Tôi là Mary. Tôi đến từ Florence, Ý. Florence nằm hơi về phía bắc nước Ý. Florence là một nơi rất nhộn nhịp. Có những nhà thờ cổ và bảo tàng mỹ thuật. Nhà thờ rất đẹp. Tháng 2 có lễ hội chocolate. Có rất nhiều loại chocolate. Rất ngon. Florence vào mùa xuân thì ấm áp. Và ít mưa. Florence là một nơi tốt.",
      "audio": "assets/speaking/reading_8.mp3"
    },
    {
      "no": 9,
      "text": "すみません、ちょっときいてください。あそこにとけいがみえますか。ええ、みえます。あれは私のとけいです。でも、今は時間がわかりません。とけいがこわれています。新しいとけいを買いに行きます。",
      "romaji": "Sumimasen, chotto kiite kudasai. Asoko ni tokei ga miemasu ka. Ee, miemasu. Are wa watashi no tokei desu. Demo, ima jikan ga wakarimasen. Tokei ga kowarete imasu. Atarashii tokei o kai ni ikimasu.",
      "hint": "Bài 9 (Trung bình)",
      "translation": "Xin lỗi, cho tôi hỏi một chút. Bạn có nhìn thấy cái đồng hồ ở đằng kia không? Vâng, tôi thấy. Đó là đồng hồ của tôi. Nhưng mà, bây giờ tôi không biết mấy giờ rồi. Đồng hồ bị hỏng rồi. Tôi sẽ đi mua đồng hồ mới.",
      "audio": "assets/speaking/reading_9.mp3"
    },
    {
      "no": 10,
      "text": "今日は雨ですが、うちで本を読みます。きのうはいいてんきでした。きのうはこうえんでテニスをしました。テニスはとてもたのしかったです。あしたはともだちとえいがを見ます。おもしろいえいががいいです。来週は日本へ行きます。日本の食べ物はおいしいです。すしがだいすきです。すしはせかいでいちばんおいしいです。日本では、たくさんのすしをたべたいです。それから、京都にもいきたいです。京都は日本の古いまちです。きれいなまちだとおもいます。日本りょこうがたのしみです。",
      "romaji": "Kyou wa ame desu ga, uchi de hon o yomimasu. Kinou wa ii tenki deshita. Kinou wa kouen de tenisu o shimashita. Tenisu wa totemo tanoshikatta desu. Ashita wa tomodachi to eiga o mimasu. Omoshiroi eiga ga ii desu. Raishuu wa Nihon e ikimasu. Nihon no tabemono wa oishii desu. Sushi ga daisuki desu. Sushi wa sekai de ichiban oishii desu. Nihon de wa, takusan no sushi o tabetai desu. Sorekara, Kyouto ni mo ikitai desu. Kyouto wa Nihon no furui machi desu. Kirei na machi da to omoimasu. Nihon ryokou ga tanoshimi desu.",
      "hint": "Bài 10 (Siêu khó - Cảnh giới tu tiên)",
      "translation": "Hôm nay trời mưa, nhưng tôi đọc sách ở nhà. Hôm qua thời tiết đẹp. Hôm qua tôi đã chơi tennis ở công viên. Tennis rất vui. Ngày mai tôi sẽ xem phim với bạn. Phim hay thì tốt. Tuần sau tôi sẽ đi Nhật. Đồ ăn Nhật rất ngon. Tôi rất thích sushi. Sushi là món ngon nhất thế giới. Ở Nhật, tôi muốn ăn nhiều sushi. Sau đó, tôi cũng muốn đi Kyoto. Kyoto là thành phố cổ của Nhật. Tôi nghĩ đó là một thành phố đẹp. Tôi mong chờ chuyến đi Nhật.",
      "audio": "assets/speaking/reading_10.mp3"
    },
    {
      "no": 11,
      "text": "私はミンです。ベトナムのハノイから 来ました。ハノイはベトナムのきたです。とても しずかな ところです。ふるい お寺や びじゅつかん などが あります。お寺は とてもきれいです。ハノイは ふゆ、すこし さむいです。あめが あまり おおくないです。ハノイは いいところです。",
      "romaji": "Watashi wa Min desu. Betonamu no Hanoi kara kimashita. Hanoi wa Betonamu no kita desu. Totemo shizuka na tokoro desu. Furui otera ya bijutsukan nado ga arimasu. Otera wa totemo kirei desu. Hanoi wa fuyu, sukoshi samui desu. Ame ga amari ookunai desu. Hanoi wa ii tokoro desu.",
      "hint": "Bài 11 (Chưa có)",
      "translation": "Tôi là Minh. Tôi đến từ Hà Nội, Việt Nam. Hà Nội ở phía bắc Việt Nam. Là một nơi rất yên tĩnh. Có những ngôi chùa cổ và bảo tàng mỹ thuật. Chùa rất đẹp. Hà Nội vào mùa đông hơi lạnh. Mưa không nhiều lắm. Hà Nội là một nơi tốt."
    },
    {
      "no": 12,
      "text": "私は パクです。私の まちは かんこくのソウルです。ソウルは おおきい まちです。そして、いい ところです。ソウルに おおきい かわが あります。かわは とても きれいです。ソウルは ふゆ、とても さむいです。みなさん、かんこくへ来てください。",
      "romaji": "Watashi wa Paku desu. Watashi no machi wa Kankoku no Souru desu. Souru wa ookii machi desu. Soshite, ii tokoro desu. Souru ni ookii kawa ga arimasu. Kawa wa totemo kirei desu. Souru wa fuyu, totemo samui desu. Minasan, Kankoku e kite kudasai.",
      "hint": "Bài 12 (Chưa có)",
      "translation": "Tôi là Park. Thành phố của tôi là Seoul ở Hàn Quốc. Seoul là một thành phố lớn. Và là một nơi tốt. Ở Seoul có một con sông lớn. Con sông rất đẹp. Seoul vào mùa đông rất lạnh. Mọi người hãy đến Hàn Quốc nhé."
    },
    {
      "no": 13,
      "text": "メアリーさんは イタリア人です。38才です。さくら 学校の 先生です。うちは イタリアの ナポリです。ナポリは イタリアの みなみです。東京から ローマまで ひこうきで 12時間半くらいです。ローマから ナポリまで バスで 3時間です。ナポリは とても きれいです。そして しずかです。 てんきが いいです。",
      "romaji": "Mearii-san wa Itaria-jin desu. Sanjuuhassai desu. Sakura gakkou no sensei desu. Uchi wa Itaria no Napori desu. Napori wa Itaria no minami desu. Toukyou kara Rooma made hikouki de juuni-jikan han kurai desu. Rooma kara Napori made basu de san-jikan desu. Napori wa totemo kirei desu. Soshite shizuka desu. Tenki ga ii desu.",
      "hint": "Bài 13 (Chưa có)",
      "translation": "Cô Mary là người Ý. 38 tuổi. Là giáo viên trường Sakura. Nhà ở Napoli, Ý. Napoli ở phía nam nước Ý. Từ Tokyo đến Rome mất khoảng 12 tiếng rưỡi đi máy bay. Từ Rome đến Napoli mất 3 tiếng đi xe buýt. Napoli rất đẹp. Và yên tĩnh. Thời tiết tốt."
    },
    {
      "no": 14,
      "text": "私のまちは きれいです。ふるいお寺 や びじゅつかん などが あります。なつに メロンの ジュースを のみます。 すこし あまいですが、とても おいしいです。そして つめたいです。食べ物もおいしいです。皆さん、ぜひ、来てください。",
      "romaji": "Watashi no machi wa kirei desu. Furui otera ya bijutsukan nado ga arimasu. Natsu ni meron no juusu o nomimasu. Sukoshi amai desu ga, totemo oishii desu. Soshite tsumetai desu. Tabemono mo oishii desu. Minasan, zehi, kite kudasai.",
      "hint": "Bài 14 (Chưa có)",
      "translation": "Thành phố của tôi đẹp. Có những ngôi chùa cổ và bảo tàng mỹ thuật. Mùa hè tôi uống nước ép dưa lưới. Hơi ngọt nhưng rất ngon. Và mát lạnh. Đồ ăn cũng ngon. Mọi người nhất định hãy đến nhé."
    },
    {
      "no": 15,
      "text": "しゅうまつ、てんきが よかったです。私は こうえんへ いきました。ともだちに 会いました。さくらを 見ました。きれいでした。それから、インドの レストランで 食事しました。とても おいしかったです。よる、デパートへ 行きました。何も 買いませんでした。たかかったですから。たのしい 一日 でした。",
      "romaji": "Shuumatsu, tenki ga yokatta desu. Watashi wa kouen e ikimashita. Tomodachi ni aimashita. Sakura o mimashita. Kirei deshita. Sorekara, Indo no resutoran de shokuji shimashita. Totemo oishikatta desu. Yoru, depaato e ikimashita. Nani mo kaimasen deshita. Takakatta desu kara. Tanoshii ichinichi deshita.",
      "hint": "Bài 15 (Chưa có)",
      "translation": "Cuối tuần, thời tiết đẹp. Tôi đã đi công viên. Gặp bạn bè. Ngắm hoa anh đào. Rất đẹp. Sau đó, ăn tối ở nhà hàng Ấn Độ. Rất ngon. Buổi tối, đi đến trung tâm thương mại. Không mua gì cả. Vì đắt. Đó là một ngày vui vẻ."
    },
    {
      "no": 16,
      "text": "先週の日よう日、ともだちとやまにのぼりました。てんきがよかったですから、とてもきもちがよかったです。やまでおべんとうを食べました。 ここの けしきは とてもきれいでした。それから、ふるいきょうかいを見に行きました。とてもおもしろかったです。とてもたのしい一日でした。また行きたいです。",
      "romaji": "Senshuu no nichiyoubi, tomodachi to yama ni noborimashita. Tenki ga yokatta desu kara, totemo kimochi ga yokatta desu. Yama de obentou o tabemashita. Koko no keshiki wa totemo kirei deshita. Sorekara, furui kyoukai o mi ni ikimashita. Totemo omoshirokatta desu. Totemo tanoshii ichinichi deshita. Mata ikitai desu.",
      "hint": "Bài 16 (Chưa có)",
      "translation": "Chủ nhật tuần trước, tôi đã leo núi với bạn bè. Vì thời tiết đẹp nên cảm giác rất dễ chịu. Chúng tôi đã ăn cơm hộp trên núi. Phong cảnh ở đây rất đẹp. Sau đó, chúng tôi đi xem nhà thờ cổ. Rất thú vị. Đó là một ngày rất vui. Tôi muốn đi lần nữa."
    },
    {
      "no": 17,
      "text": "先週の土曜日、私はこうえんでバーベキューをしました。それから、たかいやまにのぼりました。ここのけしきはとてもきれいでした。とてもおもしろかったです。とてもたのしい一日でした。また 行きたいです。",
      "romaji": "Senshuu no doyoubi, watashi wa kouen de baabekyuu o shimashita. Sorekara, takai yama ni noborimashita. Koko no keshiki wa totemo kirei deshita. Totemo omoshirokatta desu. Totemo tanoshii ichinichi deshita. Mata ikitai desu.",
      "hint": "Bài 17 (Chưa có)",
      "translation": "Thứ bảy tuần trước, tôi đã tổ chức tiệc nướng ở công viên. Sau đó, tôi đã leo lên ngọn núi cao. Phong cảnh ở đây rất đẹp. Rất thú vị. Đó là một ngày rất vui. Tôi muốn đi lần nữa."
    },
    {
      "no": 18,
      "text": "土曜日、ともだちと うみへ 行きました。 てんきが よかったですから、とても きもちが よかったです。 うみで ビールを 飲みました。バーベキューを しました。けしきは とても きれいでした。 それから、ふるい きょうかいを見に 行きました。とても おもしろかったです。 たのしい 1日でした。 また 行きたいです。",
      "romaji": "Doyoubi, tomodachi to umi e ikimashita. Tenki ga yokatta desu kara, totemo kimochi ga yokatta desu. Umi de biiru o nomimashita. Baabekyuu o shimashita. Keshiki wa totemo kirei deshita. Sorekara, furui kyoukai o mi ni ikimashita. Totemo omoshirokatta desu. Tanoshii ichinichi deshita. Mata ikitai desu.",
      "hint": "Bài 18 (Chưa có)",
      "translation": "Thứ bảy, tôi đã đi biển với bạn bè. Vì thời tiết đẹp nên cảm giác rất dễ chịu. Chúng tôi đã uống bia ở biển. Tổ chức tiệc nướng. Phong cảnh rất đẹp. Sau đó, chúng tôi đi xem nhà thờ cổ. Rất thú vị. Đó là một ngày vui vẻ. Tôi muốn đi lần nữa."
    },
    {
      "no": 19,
      "text": "私は スポーツが すきです。テニスと すいえいを します。サッカーは しません。にちようび かぞくと テニスを します。とても たのしいです。それから、プールへ いきます。まいにち テニスと すいえいを したいです。",
      "romaji": "Watashi wa supootsu ga suki desu. Tenisu to suiei o shimasu. Sakkaa wa shimasen. Nichiyoubi kazoku to tenisu o shimasu. Totemo tanoshii desu. Sorekara, puuru e ikimasu. Mainichi tenisu to suiei o shitai desu.",
      "hint": "Bài 19 (Chưa có)",
      "translation": "Tôi thích thể thao. Tôi chơi tennis và bơi lội. Tôi không chơi bóng đá. Chủ nhật tôi chơi tennis với gia đình. Rất vui. Sau đó, tôi đi đến hồ bơi. Hàng ngày tôi muốn chơi tennis và bơi lội."
    },
    {
      "no": 20,
      "text": "日曜日 ともだち のうちへ 行きました。そこで ゲームを しました。コーヒーを 飲みました。とても たのしかったです。それから、日本の レストランで 食事しました。とても おいしかったですが、たかかったです。よる、デパートへ 買い物に 行きました。 デパートで ともだちと しゃしんを とりました。",
      "romaji": "Nichiyoubi tomodachi no uchi e ikimashita. Soko de geemu o shimashita. Koohii o nomimashita. Totemo tanoshikatta desu. Sorekara, Nihon no resutoran de shokuji shimashita. Totemo oishikatta desu ga, takakatta desu. Yoru, depaato e kaimono ni ikimashita. Depaato de tomodachi to shashin o torimashita.",
      "hint": "Bài 20 (Chưa có)",
      "translation": "Chủ nhật tôi đã đến nhà bạn. Ở đó chúng tôi đã chơi game. Uống cà phê. Rất vui. Sau đó, ăn tối tại nhà hàng Nhật Bản. Rất ngon nhưng đắt. Buổi tối, đi mua sắm ở trung tâm thương mại. Chụp ảnh với bạn bè ở trung tâm thương mại."
    },
    {
      "no": 21,
      "text": "私は スポーツが すきです。テニスと すいえいを します。サッカーは しません。 テニスは 土曜日に かぞくと します。そして ときどき プールに 行きます。かわで およぎます。私は 今 とても たのしいです。げんきです。 テニスと すいえいを したいです。",
      "romaji": "Watashi wa supootsu ga suki desu. Tenisu to suiei o shimasu. Sakkaa wa shimasen. Tenisu wa doyoubi ni kazoku to shimasu. Soshite tokidoki puuru ni ikimasu. Kawa de oyogimasu. Watashi wa ima totemo tanoshii desu. Genki desu. Tenisu to suiei o shitai desu.",
      "hint": "Bài 21 (Chưa có)",
      "translation": "Tôi thích thể thao. Tôi chơi tennis và bơi lội. Tôi không chơi bóng đá. Tôi chơi tennis với gia đình vào thứ bảy. Và thỉnh thoảng tôi đi đến hồ bơi. Bơi ở sông. Bây giờ tôi rất vui. Khỏe mạnh. Tôi muốn chơi tennis và bơi lội."
    },
    {
      "no": 22,
      "text": "今週の土曜日の午後はいそがしいですか。 わたしの国の たいしかんで パーティーがあります。 いっしょに行きませんか。 木曜日の あさまでに へんじをください。",
      "romaji": "Konshuu no doyoubi no gogo wa isogashii desu ka. Watashi no kuni no taishikan de paatii ga arimasu. Issho ni ikimasen ka? Mokuyoubi no asa made ni henji o kudasai.",
      "hint": "Bài 22 (Chưa có)",
      "translation": "Chiều thứ bảy tuần này bạn có bận không? Có một bữa tiệc tại đại sứ quán nước tôi. Bạn có muốn đi cùng không? Xin vui lòng trả lời trước sáng thứ năm."
    },
    {
      "no": 23,
      "text": "みなさんは 日本の 食べ物で 何が いちばん すきですか。 私は おこのみやきが いちばん すきです。 おこのみやきは 日本のピザです。 おこのみやきの なかに ぶたにく や たまご や やさいが あります。 おこのみやきの ソースは すこし あまいです。 とても おいしいですよ。 こんど いっしょに おこのみやきを 食べに 行きませんか。",
      "romaji": "Minasan wa Nihon no tabemono de nani ga ichiban suki desu ka. Watashi wa okonomiyaki ga ichiban suki desu. Okonomiyaki wa Nihon no piza desu. Okonomiyaki no naka ni butaniku ya tamago ya yasai ga arimasu. Okonomiyaki no soosu wa sukoshi amai desu. Totemo oishii desu yo. Kondo issho ni okonomiyaki o tabe ni ikimasen ka.",
      "hint": "Bài 23 (Chưa có)",
      "translation": "Mọi người thích món ăn Nhật nào nhất? Tôi thích nhất là okonomiyaki. Okonomiyaki là pizza của Nhật Bản. Bên trong okonomiyaki có thịt lợn, trứng và rau. Nước sốt của okonomiyaki hơi ngọt. Rất ngon đấy. Lần tới chúng ta cùng đi ăn okonomiyaki nhé?"
    },
    {
      "no": 24,
      "text": "私は あさ 時間が ありません。えきで パンを 買って 食べます。ひるごはんも しごとが いそがしいですから、 パンと ぎゅうにゅうです。ばんごはんは、うちのちかくの レストランで ゆっくり ごはんを 食べます。",
      "romaji": "Watashi wa asa jikan ga arimasen. Eki de pan o katte tabemasu. Hirugohan mo shigoto ga isogashii desu kara, pan to gyuunyuu desu. Bangohan wa, uchi no chikaku no resutoran de yukkuri gohan o tabemasu.",
      "hint": "Bài 24 (Chưa có)",
      "translation": "Buổi sáng tôi không có thời gian. Tôi mua bánh mì ở nhà ga và ăn. Bữa trưa cũng vì công việc bận rộn nên chỉ ăn bánh mì và uống sữa. Bữa tối, tôi ăn cơm thong thả tại một nhà hàng gần nhà."
    },
    {
      "no": 25,
      "text": "メアリーさんは 会社いんです。 東京に います。毎日、7時に おきます。8時に 会社へ 行きます。午後5時まで しごとを します。よる 9時ごろ うちへ 帰ります。ばんごはんを 食べます。テレビを 見ます。それから、インターネットをして、でんわで こいびとと 話します。11時ごろ ねます。",
      "romaji": "Mearii-san wa kaishain desu. Tokyo ni imasu. Mainichi, shichi-ji ni okimasu. Hachi-ji ni kaisha e ikimasu. Gogo go-ji made shigoto o shimasu. Yoru ku-ji goro uchi e kaerimasu. Bangohan o tabemasu. Terebi o mimasu. Sorekara, intaanetto o shite, denwa de koibito to hanashimasu. Juuichi-ji goro nemasu.",
      "hint": "Bài 25 (Chưa có)",
      "translation": "Cô Mary là nhân viên công ty. Hiện đang ở Tokyo. Mỗi ngày, thức dậy lúc 7 giờ. Đi làm lúc 8 giờ. Làm việc đến 5 giờ chiều. Về nhà khoảng 9 giờ tối. Ăn tối. Xem TV. Sau đó, lướt internet, nói chuyện điện thoại với người yêu. Đi ngủ khoảng 11 giờ."
    },
    {
      "no": 26,
      "text": "私は ダニエルです。かぞくは 4人です。あに は 会社いんです。ちちは 大学で おしえています。はは は びょういんで はたらいています。私は ひろしま 大学の1年生です。",
      "romaji": "Watashi wa Danieru desu. Kazoku wa yo-nin desu. Ani wa kaishain desu. Chichi wa daigaku de oshiete imasu. Haha wa byouin de hataraite imasu. Watashi wa Hiroshima daigaku no ichinensei desu.",
      "hint": "Bài 26 (Chưa có)",
      "translation": "Tôi là Daniel. Gia đình có 4 người. Anh trai là nhân viên công ty. Bố dạy học ở trường đại học. Mẹ làm việc ở bệnh viện. Tôi là sinh viên năm nhất đại học Hiroshima."
    },
    {
      "no": 27,
      "text": "きのうの あさ 私は 一人で としょかんへ 行きました。それから、スーパーで 買いものを しました。午後、ともだちの すずきさんに 会いました。ゆうがた、うちへ 帰りました。そして、えいごを べんきょうしました。",
      "romaji": "Kinou no asa watashi wa hitori de toshokan e ikimashita. Sorekara, suupaa de kaimono o shimashita. Gogo, tomodachi no Suzuki-san ni aimashita. Yuugata, uchi e kaerimashita. Soshite, eigo o benkyou shimashita.",
      "hint": "Bài 27 (Chưa có)",
      "translation": "Sáng hôm qua tôi một mình đi thư viện. Sau đó, mua đồ ở siêu thị. Buổi chiều, gặp bạn Suzuki. Chiều tối, về nhà. Rồi học tiếng Anh."
    },
    {
      "no": 28,
      "text": "みなさん、来週の日曜日、私のうちで パーティーをします。私は国の 料理を つくります。 いっしょに つくりませんか。 それから、みなさんの国の 料理を つくって、いっしょに 食べましょう。おいしい おさけも 飲みましょう。 私のアパートは えきの ちかくに あります。 コンビニの となりの あたらしい アパートです。 ぜひ、来てください。",
      "romaji": "Minasan, raishuu no nichiyoubi, watashi no uchi de paatii o shimasu. Watashi wa kuni no ryouri o tsukurimasu. Issho ni tsukurimasen ka. Sorekara, minasan no kuni no ryouri o tsukutte, issho ni tabemashou. Oishii osake mo nomimashou. Watashi no apaato wa eki no chikaku ni arimasu. Konbini no tonari no atarashii apaato desu. Zehi, kite kudasai.",
      "hint": "Bài 28 (Chưa có)",
      "translation": "Mọi người, chủ nhật tuần sau, tôi sẽ tổ chức tiệc ở nhà. Tôi sẽ nấu món ăn của nước tôi. Cùng nấu không? Sau đó, hãy nấu món ăn của nước các bạn và cùng ăn nhé. Cùng uống rượu ngon nữa. Căn hộ của tôi ở gần nhà ga. Là căn hộ mới bên cạnh cửa hàng tiện lợi. Nhất định hãy đến nhé."
    },
    {
      "no": 29,
      "text": "きのう、キムさんと デパートで 買いものを しました。 4かいへ 行きました。シャツを 見ました。ふくやに シャツが たくさん ありました。キムさんは 小さいシャツを 買いました。私は 大きいシャツを 買いました。それから、時間が ありましたから、1かいで えいがを 見ました。帰りました。",
      "romaji": "Kinou, Kimu-san to depaato de kaimono o shimashita. Yon-kai e ikimashita. Shatsu o mimashita. Fukuya ni shatsu ga takusan arimashita. Kimu-san wa chiisai shatsu o kaimashita. Watashi wa ookii shatsu o kaimashita. Sorekara, jikan ga arimashita kara, ikkai de eiga o mimashita. Kaerimashita.",
      "hint": "Bài 29 (Chưa có)",
      "translation": "Hôm qua, tôi đã đi mua sắm với Kim ở trung tâm thương mại. Đã đi lên tầng 4. Xem áo sơ mi. Có rất nhiều áo sơ mi ở cửa hàng quần áo. Kim đã mua một chiếc áo sơ mi nhỏ. Tôi đã mua một chiếc áo sơ mi lớn. Sau đó, vì có thời gian nên đã xem phim ở tầng 1. Rồi về nhà."
    },
    {
      "no": 30,
      "text": "田中さんの おとうさんは ごはんと みそしるが すきです。パンは あまり すきじゃありません。 田中さんの おかあさんも ごはんと みそしるが すきです。パンも よく 食べます。おかあさんは たまごは あまり 食べません。 田中さんは いつも ごはんと 肉を 食べます。貝も すきです。パンは あまり 食べません。 くだものも すきじゃありません。",
      "romaji": "Tanaka-san no otousan wa gohan to misoshiru ga suki desu. Pan wa amari suki ja arimasen. Tanaka-san no okaasan mo gohan to misoshiru ga suki desu. Pan mo yoku tabemasu. Okaasan wa tamago wa amari tabemasen. Tanaka-san wa itsumo gohan to niku o tabemasu. Kai mo suki desu. Pan wa amari tabemasen. Kudamono mo suki ja arimasen.",
      "hint": "Bài 30 (Chưa có)",
      "translation": "Bố của Tanaka thích cơm và súp miso. Không thích bánh mì lắm. Mẹ của Tanaka cũng thích cơm và súp miso. Cũng hay ăn bánh mì. Mẹ không ăn trứng lắm. Tanaka luôn ăn cơm và thịt. Cũng thích sò. Không ăn bánh mì lắm. Cũng không thích trái cây."
    },
    {
      "no": 31,
      "text": "私は 大学のとき、日本の えいがを フランス語で 見ました。とても、おもしろかったです。 日本の おもしろいことを たくさん 見たいですから、 日本へ来ました。今、日本語を べんきょうしています。",
      "romaji": "Watashi wa daigaku no toki, Nihon no eiga o Furansugo de mimashita. Totemo, omoshirokatta desu. Nihon no omoshiroi koto o takusan mitai desu kara, Nihon e kimashita. Ima, Nihongo o benkyou shite imasu.",
      "hint": "Bài 31 (Chưa có)",
      "translation": "Khi còn học đại học, tôi đã xem phim Nhật bằng tiếng Pháp. Rất thú vị. Vì muốn xem nhiều điều thú vị của Nhật Bản nên tôi đã đến Nhật. Bây giờ, tôi đang học tiếng Nhật."
    },
    {
      "no": 32,
      "text": "私は ベトナムのハノイから きました。ハノイは ベトナムのきたです。とても きれいです。ふるいお寺や びじゅつかんが あります。おいしい食べ物が おおいです。なつ、てんきが いいです。そして、あめが すくないです。こうえんで バーベキューをします。ハノイは いいところです。なつやすみ、ハノイへ帰りたいです。",
      "romaji": "Watashi wa Betonamu no Hanoi kara kimashita. Hanoi wa Betonamu no kita desu. Totemo kirei desu. Furui otera ya bijutsukan ga arimasu. Oishii tabemono ga ooi desu. Natsu, tenki ga ii desu. Soshite, ame ga sukunai desu. Kouen de baabekyuu o shimasu. Hanoi wa ii tokoro desu. Natsuyasumi, Hanoi e kaeritai desu.",
      "hint": "Bài 32 (Chưa có)",
      "translation": "Tôi đến từ Hà Nội, Việt Nam. Hà Nội ở phía bắc Việt Nam. Rất đẹp. Có những ngôi chùa cổ và bảo tàng mỹ thuật. Có nhiều đồ ăn ngon. Mùa hè, thời tiết đẹp. Và ít mưa. Tổ chức tiệc nướng ở công viên. Hà Nội là một nơi tốt. Nghỉ hè, tôi muốn về Hà Nội."
    },
    {
      "no": 33,
      "text": "しゅうまつ、ひまでした。私は ともだちと えいがを 見に行きました。おもしろいえいがでした。それから、ちゅうごくのレストランで ひるごはんを 食べました。おいしかったです。レストランで 大学の先生に 会いました。先生は かぞくと ごはんを 食べました。よる、へやを そうじしました。それから、せんたくしました。",
      "romaji": "Shuumatsu, hima deshita. Watashi wa tomodachi to eiga o mi ni ikimashita. Omoshiroi eiga deshita. Sorekara, Chuugoku no resutoran de hirugohan o tabemashita. Oishikatta desu. Resutoran de daigaku no sensei ni aimashita. Sensei wa kazoku to gohan o tabemashita. Yoru, heya o souji shimashita. Sorekara, sentaku shimashita.",
      "hint": "Bài 33 (Chưa có)",
      "translation": "Cuối tuần, tôi rảnh. Tôi đã đi xem phim với bạn bè. Là một bộ phim thú vị. Sau đó, ăn trưa tại nhà hàng Trung Quốc. Rất ngon. Gặp giáo viên đại học ở nhà hàng. Thầy ăn cơm cùng gia đình. Buổi tối, dọn dẹp phòng. Sau đó, giặt giũ."
    },
    {
      "no": 34,
      "text": "私のまちは にぎやかです。たかい ビルがおおいです。きょうかいも あります。とても きれいです。まちは はる、すずしいです。おはなみに行きます。あきにおまつりを見ます。とても おもしろいです。みなさん、ぜひ来てください。",
      "romaji": "Watashi no machi wa nigiyaka desu. Takai biru ga ooi desu. Kyoukai mo arimasu. Totemo kirei desu. Machi wa haru, suzushii desu. Ohanami ni ikimasu. Aki ni omatsuri o mimasu. Totemo omoshiroi desu. Minasan, zehi kite kudasai.",
      "hint": "Bài 34 (Chưa có)",
      "translation": "Thành phố của tôi nhộn nhịp. Có nhiều tòa nhà cao tầng. Cũng có nhà thờ. Rất đẹp. Thành phố vào mùa xuân mát mẻ. Đi ngắm hoa anh đào. Mùa thu xem lễ hội. Rất thú vị. Mọi người hãy đến nhé."
    },
    {
      "no": 35,
      "text": "今日 小学校の後ろで 田中先生に 会いました。本田さんも来ました。お寺の見学について たくさん話しました。それから、5時半に 帰りました。 野菜をきって、料理をつくって、一人で 食べました。",
      "romaji": "Kyou shougakkou no ushiro de Tanaka-sensei ni aimashita. Honda-san mo kimashita. Otera no kengaku ni tsuite takusan hanashimashita. Sorekara, go-ji han ni kaerimashita. Yasai o kitte, ryouri o tsukutte hitori de tabemashita.",
      "hint": "Bài 35 (Chưa có)",
      "translation": "Hôm nay tôi gặp thầy Tanaka ở sau trường tiểu học. Chị Honda cũng đến. Đã nói chuyện nhiều về việc tham quan chùa, sau đó về lúc 5 giờ rưỡi. Cắt rau, nấu ăn và ăn một mình."
    }
  ],
  "talking_without_pictures": [
    {
      "question": "あなたの まちは どんな ところですか。",
      "hint": "Thành phố của bạn là nơi như thế nào?",
      "example": "わたしの まちは にぎやかです。デパートや レストランが たくさん あります。そして、きれいな かわも あります。",
      "romaji": {
        "question": "Anata no machi wa donna tokoro desu ka.",
        "example": "Watashi no machi wa nigiyaka desu. Depaato ya resutoran ga takusan arimasu. Soshite, kirei na kawa mo arimasu."
      },
      "no": 1
    },
    {
      "question": "休みの日に なにを しますか。",
      "hint": "Ngày nghỉ bạn làm gì?",
      "example": "休みの日に ともだちと えいがを みます。それから、いっしょに レストランで ごはんを たべます。",
      "romaji": {
        "question": "Yasumi no hi ni nani o shimasu ka.",
        "example": "Yasumi no hi ni tomodachi to eiga o mimasu. Sorekara, issho ni resutoran de gohan o tabemasu."
      },
      "no": 2
    },
    {
      "question": "日本の たべもので なにが いちばん すきですか。どうしてですか。",
      "hint": "Trong các món ăn Nhật Bản bạn thích nhất món gì? Tại sao?",
      "example": "すしが いちばん すきです。とても おいしいですから。",
      "romaji": {
        "question": "Nihon no tabemono de nani ga ichiban suki desu ka. Doushite desu ka.",
        "example": "Sushi ga ichiban suki desu. Totemo oishii desu kara."
      },
      "no": 3
    },
    {
      "question": "あなたの まちと とうきょうと どちらが おおきいですか。",
      "hint": "Thành phố của bạn và Tokyo, nơi nào lớn hơn?",
      "example": "とうきょうの ほうが おおきいです。わたしの まちは ちいさいです。",
      "romaji": {
        "question": "Anata no machi to Toukyou to dochira ga ookii desu ka.",
        "example": "Toukyou no hou ga ookii desu. Watashi no machi wa chiisai desu."
      },
      "no": 4
    },
    {
      "question": "いま なにを べんきょうして いますか。",
      "hint": "Bây giờ bạn đang học gì?",
      "example": "いま にほんごを べんきょうして います。とても たのしいです。",
      "romaji": {
        "question": "Ima nani o benkyou shite imasu ka.",
        "example": "Ima nihongo o benkyou shite imasu. Totemo tanoshii desu."
      },
      "no": 5
    },
    {
      "question": "しゅうまつに なにを したいですか。",
      "hint": "Cuối tuần bạn muốn làm gì?",
      "example": "しゅうまつに ともだちと かいものに いきたいです。それから、カフェで コーヒーを のみたいです。",
      "romaji": {
        "question": "Shuumatsu ni nani o shitai desu ka.",
        "example": "Shuumatsu ni tomodachi to kaimono ni ikitai desu. Sorekara, kafe de koohii o nomitai desu."
      },
      "no": 6
    },
    {
      "question": "あなたの まちで どこが いちばん にぎやかですか。",
      "hint": "Ở thành phố của bạn, đâu là nơi nhộn nhịp nhất?",
      "example": "わたしの まちで えきの ちかくが いちばん にぎやかです。レストランや みせが たくさん あります。",
      "romaji": {
        "question": "Anata no machi de doko ga ichiban nigiyaka desu ka.",
        "example": "Watashi no machi de eki no chikaku ga ichiban nigiyaka desu. Resutoran ya mise ga takusan arimasu."
      },
      "no": 7
    },
    {
      "question": "あなたの へやに なにが ありますか。",
      "hint": "Trong phòng của bạn có gì?",
      "example": "わたしの へやに ベッドと つくえと テレビが あります。",
      "romaji": {
        "question": "Anata no heya ni nani ga arimasu ka.",
        "example": "Watashi no heya ni beddo to tsukue to terebi ga arimasu."
      },
      "no": 8
    },
    {
      "question": "なつやすみに どこへ いきたいですか。どうしてですか。",
      "hint": "Nghỉ hè bạn muốn đi đâu? Tại sao?",
      "example": "なつやすみに おきなわへ いきたいです。うみが きれいですから。",
      "romaji": {
        "question": "Natsuyasumi ni doko e ikitai desu ka. Doushite desu ka.",
        "example": "Natsuyasumi ni Okinawa e ikitai desu. Umi ga kirei desu kara."
      },
      "no": 9
    },
    {
      "question": "あなたの まちの きせつで いちばん すきな きせつは いつですか。",
      "hint": "Trong các mùa ở thành phố của bạn, bạn thích mùa nào nhất?",
      "example": "わたしの まちで はるが いちばん すきです。てんきが いいですから。",
      "romaji": {
        "question": "Anata no machi no kisetsu de ichiban suki na kisetsu wa itsu desu ka.",
        "example": "Watashi no machi de haru ga ichiban suki desu. Tenki ga ii desu kara."
      },
      "no": 10
    },
    {
      "question": "あなたの まちと おおさかと どちらが さむいですか。",
      "hint": "Thành phố của bạn và Osaka, nơi nào lạnh hơn?",
      "example": "わたしの まちの ほうが さむいです。ふゆは マイナス5どまで さがります。",
      "romaji": {
        "question": "Anata no machi to Oosaka to dochira ga samui desu ka.",
        "example": "Watashi no machi no hou ga samui desu. Fuyu wa mainasu go do made sagarimasu."
      },
      "no": 11
    },
    {
      "question": "しゅうまつに どんな スポーツを しますか。",
      "hint": "Cuối tuần bạn chơi môn thể thao gì?",
      "example": "しゅうまつに サッカーを します。ともだちと こうえんで れんしゅうします。",
      "romaji": {
        "question": "Shuumatsu ni donna supootsu o shimasu ka.",
        "example": "Shuumatsu ni sakkaa o shimasu. Tomodachi to kouen de renshuu shimasu."
      },
      "no": 12
    },
    {
      "question": "らいねん どこへ りょこうに いきたいですか。どうしてですか。",
      "hint": "Năm sau bạn muốn đi du lịch đâu? Tại sao?",
      "example": "らいねん きょうとへ いきたいです。でんとうてきな おてらを みたいですから。",
      "romaji": {
        "question": "Rainen doko e ryokou ni ikitai desu ka. Doushite desu ka.",
        "example": "Rainen Kyouto e ikitai desu. Dentouteki na otera o mitai desu kara."
      },
      "no": 13
    },
    {
      "question": "ハノイ／ホーチミン市／ あなたのまちは どうですか／どんなまち ですか？",
      "hint": "Hà Nội/TP.HCM/Thành phố của bạn thì thế nào/là thành phố như thế nào?",
      "example": "ハノイは にぎやかです。／ わたしのまちは しずかで きれいです。",
      "romaji": {
        "question": "Hanoi / Hoochimin-shi / Anata no machi wa dou desu ka / donna machi desu ka?",
        "example": "Hanoi wa nigiyaka desu. / Watashi no machi wa shizuka de kirei desu."
      },
      "no": 14
    },
    {
      "question": "あなたのまちは どこですか？",
      "hint": "Thành phố của bạn ở đâu?",
      "example": "ダナンです。ダナンは ベトナムの まんなかです。",
      "romaji": {
        "question": "Anata no machi wa doko desu ka?",
        "example": "Danang desu. Danang wa Betonamu no mannaka desu."
      },
      "no": 15
    },
    {
      "question": "あなたのまちは にぎやかですか？人が おおいですか？ みどりが おおいですか？",
      "hint": "Thành phố của bạn có nhộn nhịp không? Có đông người không? Có nhiều cây xanh không?",
      "example": "はい、にぎやかです。／ いいえ、あまり にぎやかじゃありません。ひとが すくないです。",
      "romaji": {
        "question": "Anata no machi wa nigiyaka desu ka? Hito ga ooi desu ka? Midori ga ooi desu ka?",
        "example": "Hai, nigiyaka desu. / Iie, amari nigiyaka ja arimasen. Hito ga sukunai desu."
      },
      "no": 16
    },
    {
      "question": "あなたのまちに やま／かわ／おてら／きょうかい／おんせんが ありますか？",
      "hint": "Ở thành phố của bạn có núi/sông/chùa/nhà thờ/suối nước nóng không?",
      "example": "はい、やまが あります。／ いいえ、かわは ありません。",
      "romaji": {
        "question": "Anata no machi ni yama / kawa / otera / kyoukai / onsen ga arimasu ka?",
        "example": "Hai, yama ga arimasu. / Iie, kawa wa arimasen."
      },
      "no": 17
    },
    {
      "question": "あなたのまちに 何がありますか？",
      "hint": "Ở thành phố của bạn có gì?",
      "example": "デパートや きれいな こうえんが あります。",
      "romaji": {
        "question": "Anata no machi ni nani ga arimasu ka?",
        "example": "Depaato ya kirei na kouen ga arimasu."
      },
      "no": 18
    },
    {
      "question": "あなたのまちから ハノイまで どのくらいですか？",
      "hint": "Từ thành phố của bạn đến Hà Nội mất bao lâu?",
      "example": "ひこうきで 1じかんくらいです。／ バスで 6じかん かかります。",
      "romaji": {
        "question": "Anata no machi kara Hanoi made dono kurai desu ka?",
        "example": "Hikouki de ichi-jikan kurai desu. / Basu de roku-jikan kakarimasu."
      },
      "no": 19
    },
    {
      "question": "あなたのくに／ベトナムは どんな国ですか？",
      "hint": "Đất nước của bạn/Việt Nam là đất nước như thế nào?",
      "example": "ベトナムは きれいな くにです。たべものが おいしいです。",
      "romaji": {
        "question": "Anata no kuni / Betonamu wa donna kuni desu ka",
        "example": "Betonamu wa kirei na kuni desu. Tabemono ga oishii desu."
      },
      "no": 20
    },
    {
      "question": "ベトナム人は どんな人ですか？",
      "hint": "Người Việt Nam là người như thế nào?",
      "example": "しんせつで あかるい ひとが おおいです。",
      "romaji": {
        "question": "Betonamu-jin wa donna hito desu ka?",
        "example": "Shinsetsu de akarui hito ga ooi desu."
      },
      "no": 21
    },
    {
      "question": "FPTだいがくは どんな大学ですか？",
      "hint": "Đại học FPT là trường đại học như thế nào?",
      "example": "あたらしい だいがくです。コンピュータが ゆうめいです。",
      "romaji": {
        "question": "FPT daigaku wa donna daigaku desu ka?",
        "example": "Atarashii daigaku desu. Konpyuuta ga yuumei desu."
      },
      "no": 22
    },
    {
      "question": "あなた は おかねが たくさん あります。なにをしますか？ なにを かいますか？",
      "hint": "Bạn có nhiều tiền. Bạn sẽ làm gì? Bạn sẽ mua gì?",
      "example": "あたらしい くるまを かいたいです。／ りょこうに いきたいです。",
      "romaji": {
        "question": "Anata wa okane ga takusan arimasu. Nani o shimasu ka? Nani o kaimasu ka?",
        "example": "Atarashii kuruma o kaitai desu. / Ryokou ni ikitai desu."
      },
      "no": 23
    },
    {
      "question": "きのう、どこへ行きましたか？",
      "hint": "Hôm qua bạn đã đi đâu?",
      "example": "きのう、デパートへ かいものに いきました。",
      "romaji": {
        "question": "Kinou, doko e ikimashita ka?",
        "example": "Kinou, depaato e kaimono ni ikimashita."
      },
      "no": 24
    },
    {
      "question": "きのう、どこかへ行きましたか？",
      "hint": "Hôm qua bạn có đi đâu không?",
      "example": "はい、いきました。／ いいえ、どこへも いきませんでした。",
      "romaji": {
        "question": "Kinou, dokoka e ikimashita ka?",
        "example": "Hai, ikimashita. / Iie, doko e mo ikimasen deshita."
      },
      "no": 25
    },
    {
      "question": "きのう／しゅうまつ、なにをしましたか。どうでしたか？",
      "hint": "Hôm qua/Cuối tuần bạn đã làm gì? Thấy thế nào?",
      "example": "きのう、ともだちと えいがを みました。とても おもしろかったです。",
      "romaji": {
        "question": "Kinou / Shuumatsu, nani o shimashita ka. Dou deshita ka?",
        "example": "Kinou, tomodachi to eiga o mimashita. Totemo omoshirokatta desu."
      },
      "no": 26
    },
    {
      "question": "あした、どこかへ行きますか？",
      "hint": "Ngày mai bạn có đi đâu không?",
      "example": "はい、いきます。／ いいえ、いきません。",
      "romaji": {
        "question": "Ashita, dokoka e ikimasu ka?",
        "example": "Hai, ikimasu. / Iie, ikimasen."
      },
      "no": 27
    },
    {
      "question": "あした、なにをしますか？",
      "hint": "Ngày mai bạn sẽ làm gì?",
      "example": "あした、にほんごを べんきょうします。",
      "romaji": {
        "question": "Ashita, nani o shimasu ka?",
        "example": "Ashita, nihongo o benkyou shimasu."
      },
      "no": 28
    },
    {
      "question": "まいにち、だれと／なんで だいがくへ行きますか？",
      "hint": "Hàng ngày, bạn đi đến trường đại học với ai/bằng gì?",
      "example": "まいにち、ひとりで バイクで だいがくへ いきます。",
      "romaji": {
        "question": "Mainichi, dare to / nande daigaku e ikimasu ka?",
        "example": "Mainichi, hitori de baiku de daigaku e ikimasu."
      },
      "no": 29
    },
    {
      "question": "きのうのよる、べんきょうしましたか？だれと／どこで／どのくらいべんきょうしましたか？",
      "hint": "Tối hôm qua bạn có học không? Với ai/Ở đâu/Trong bao lâu?",
      "example": "はい、べんきょうしました。うちで ひとりで 2じかん べんきょうしました。",
      "romaji": {
        "question": "Kinou no yoru, benkyou shimashita ka? Dare to / doko de / dono kurai benkyou shimashita ka?",
        "example": "Hai, benkyou shimashita. Uchi de hitori de ni-jikan benkyou shimashita."
      },
      "no": 30
    },
    {
      "question": "きのうのてんきは どうでしたか？",
      "hint": "Thời tiết hôm qua thế nào?",
      "example": "いい てんきでした。／ あめでした。",
      "romaji": {
        "question": "Kinou no tenki wa dou deshita ka?",
        "example": "Ii tenki deshita. / Ame deshita."
      },
      "no": 31
    },
    {
      "question": "しゅうまつ、何をしたいですか？",
      "hint": "Cuối tuần bạn muốn làm gì?",
      "example": "ともだちと カラオケに いきたいです。",
      "romaji": {
        "question": "Shuumatsu, nani o shitai desu ka?",
        "example": "Tomodachi to karaoke ni ikitai desu."
      },
      "no": 32
    },
    {
      "question": "おかねが あります。何をかいたいですか？どこへ いきたいですか？ 何をしたいですか？",
      "hint": "Bạn có tiền. Bạn muốn mua gì? Muốn đi đâu? Muốn làm gì?",
      "example": "あたらしい パソコンを かいたいです。／ にほんへ りょこうしたいです。",
      "romaji": {
        "question": "Okane ga arimasu. Nani o kaitai desu ka? Doko e ikitai desu ka? Nani o shitai desu ka?",
        "example": "Atarashii pasokon o kaitai desu. / Nihon e ryokou shitai desu."
      },
      "no": 33
    },
    {
      "question": "どんなスポーツ／りょうり／くだもの／ひとが（いちばん）すきですか？",
      "hint": "Bạn thích (nhất) môn thể thao/món ăn/trái cây/người nào?",
      "example": "サッカーが いちばん すきです。／ しんせつな ひとが すきです。",
      "romaji": {
        "question": "Donna supootsu / ryouri / kudamono / hito ga (ichiban) suki desu ka?",
        "example": "Sakkaa ga ichiban suki desu. / Shinsetsu na hito ga suki desu."
      },
      "no": 34
    },
    {
      "question": "あなたはビール／カラオケ／アニメ／マンガがすきですか？",
      "hint": "Bạn có thích bia/karaoke/anime/manga không?",
      "example": "はい、ビールが すきです。／ いいえ、アニメは あまり すきじゃありません。",
      "romaji": {
        "question": "Anata wa biiru / karaoke / anime / manga ga suki desu ka?",
        "example": "Hai, biiru ga suki desu. / Iie, anime wa amari suki ja arimasen."
      },
      "no": 35
    },
    {
      "question": "きのうは ひまでしたか？ いそがしかったですか？",
      "hint": "Hôm qua bạn rảnh không? Có bận không?",
      "example": "はい、ひまでした。／ いいえ、とても いそがしかったです。",
      "romaji": {
        "question": "Kinou wa hima deshita ka? Isogashikatta desu ka?",
        "example": "Hai, hima deshita. / Iie, totemo isogashikatta desu."
      },
      "no": 36
    },
    {
      "question": "今、だれに いちばん 会いたいですか？",
      "hint": "Bây giờ bạn muốn gặp ai nhất?",
      "example": "かぞくに いちばん あいたいです。",
      "romaji": {
        "question": "Ima, dare ni ichiban aitai desu ka?",
        "example": "Kazoku ni ichiban aitai desu."
      },
      "no": 37
    },
    {
      "question": "あした、大学へ 何をしに行きますか？",
      "hint": "Ngày mai bạn đến trường đại học để làm gì?",
      "example": "にほんごの じゅぎょうを うけに いきます。",
      "romaji": {
        "question": "Ashita, daigaku e nani o shi ni ikimasu ka?",
        "example": "Nihongo no jugyou o uke ni ikimasu."
      },
      "no": 38
    },
    {
      "question": "リンゴとイチゴとどちらがおいしいですか？",
      "hint": "Táo và dâu tây, cái nào ngon hơn?",
      "example": "イチゴのほうが おいしいです。／ どちらも おいしいです。",
      "romaji": {
        "question": "Ringo to ichigo to dochira ga oishii desu ka?",
        "example": "Ichigo no hou ga oishii desu. / Dochira mo oishii desu."
      },
      "no": 39
    },
    {
      "question": "日本語と英語とどちらがむずかしいですか？",
      "hint": "Tiếng Nhật và tiếng Anh, tiếng nào khó hơn?",
      "example": "にほんごのほうが むずかしいです。",
      "romaji": {
        "question": "Nihongo to eigo to dochira ga muzukashii desu ka?",
        "example": "Nihongo no hou ga muzukashii desu."
      },
      "no": 40
    },
    {
      "question": "肉と 魚と どちらが おいしいですか？",
      "hint": "Thịt và cá, cái nào ngon hơn?",
      "example": "にくのほうが おいしいです。",
      "romaji": {
        "question": "Niku to sakana to dochira ga oishii desu ka?",
        "example": "Niku no hou ga oishii desu."
      },
      "no": 41
    },
    {
      "question": "うちから ぎんこうと としょかんと どちらが ちかいですか？",
      "hint": "Từ nhà bạn, ngân hàng và thư viện, nơi nào gần hơn?",
      "example": "ぎんこうのほうが ちかいです。",
      "romaji": {
        "question": "Uchi kara ginkou to toshokan to dochira ga chikai desu ka?",
        "example": "Ginkou no hou ga chikai desu."
      },
      "no": 42
    },
    {
      "question": "うどんと ラーメンとどちらがおいしいですか？",
      "hint": "Udon và Ramen, món nào ngon hơn?",
      "example": "ラーメンのほうが おいしいです。",
      "romaji": {
        "question": "Udon to raamen to dochira ga oishii desu ka?",
        "example": "Raamen no hou ga oishii desu."
      },
      "no": 43
    },
    {
      "question": "くだものと やさいと どちらがいいですか？",
      "hint": "Trái cây và rau, cái nào tốt hơn (bạn thích hơn)?",
      "example": "くだもののほうが いいです。",
      "romaji": {
        "question": "Kudamono to yasai to dochira ga ii desu ka?",
        "example": "Kudamono no hou ga ii desu."
      },
      "no": 44
    },
    {
      "question": "お酒と ビールと どちらが おいしいですか？",
      "hint": "Rượu và bia, cái nào ngon hơn?",
      "example": "ビールのほうが おいしいです。／ どちらも おいしくないです。",
      "romaji": {
        "question": "Osake to biiru to dochira ga oishii desu ka?",
        "example": "Biiru no hou ga oishii desu. / Dochira mo oishikunai desu."
      },
      "no": 45
    },
    {
      "question": "くだもの／日本料理／ベトナムの食べ物／飲み物／スポーツ／えいが／おんがくで なにが いちばん すきですか？",
      "hint": "Trong các loại trái cây/món ăn Nhật/món ăn Việt Nam/đồ uống/thể thao/phim/âm nhạc, bạn thích nhất cái gì?",
      "example": "くだものでは リンゴが いちばん すきです。／ スポーツでは サッカーが いちばん すきです。",
      "romaji": {
        "question": "Kudamono / Nihon ryouri / Betonamu no tabemono / Nomimono / Supootsu / Eiga / Ongaku de nani ga ichiban suki desu ka?",
        "example": "Kudamono de wa ringo ga ichiban suki desu. / Supootsu de wa sakkaa ga ichiban suki desu."
      },
      "no": 46
    },
    {
      "question": "きせつで いつが いちばん いいですか？",
      "hint": "Trong các mùa, mùa nào là tốt nhất (bạn thích nhất)?",
      "example": "はるが いちばん いいです。",
      "romaji": {
        "question": "Kisetsu de itsu ga ichiban ii desu ka?",
        "example": "Haru ga ichiban ii desu."
      },
      "no": 47
    },
    {
      "question": "1ねんで 何月が いちばん あつい／さむいですか？",
      "hint": "Trong 1 năm, tháng mấy là nóng nhất/lạnh nhất?",
      "example": "7がつが いちばん あついです。／ 1がつが いちばん さむいです。",
      "romaji": {
        "question": "Ichi-nen de nangatsu ga ichiban atsui / samui desu ka?",
        "example": "Shichi-gatsu ga ichiban atsui desu. / Ichi-gatsu ga ichiban samui desu."
      },
      "no": 48
    },
    {
      "question": "ベトナムで どこが いちばん きれいですか？",
      "hint": "Ở Việt Nam, nơi nào đẹp nhất?",
      "example": "ダナンが いちばん きれいだと おもいます。",
      "romaji": {
        "question": "Betonamu de doko ga ichiban kirei desu ka?",
        "example": "Danang ga ichiban kirei da to omoimasu."
      },
      "no": 49
    },
    {
      "question": "かしゅで だれが いちばん すきですか？",
      "hint": "Trong các ca sĩ, bạn thích ai nhất?",
      "example": "BTSが いちばん すきです。",
      "romaji": {
        "question": "Kashu de dare ga ichiban suki desu ka?",
        "example": "BTS ga ichiban suki desu."
      },
      "no": 50
    },
    {
      "question": "国で どこが いちばん ひろいですか？",
      "hint": "Trong các quốc gia, nước nào rộng nhất?",
      "example": "ロシアが いちばん ひろいです。",
      "romaji": {
        "question": "Kuni de doko ga ichiban hiroi desu ka?",
        "example": "Roshia ga ichiban hiroi desu."
      },
      "no": 51
    },
    {
      "question": "おかねが あります。なにが いちばん ほしいですか？",
      "hint": "Bạn có tiền. Bạn muốn có cái gì nhất?",
      "example": "あたらしい コンピュータが いちばん ほしいです。",
      "romaji": {
        "question": "Okane ga arimasu. Nani ga ichiban hoshii desu ka?",
        "example": "Atarashii konpyuuta ga ichiban hoshii desu."
      },
      "no": 52
    },
    {
      "question": "もう アメリカ／かんこく／日本へ 行きましたか？",
      "hint": "Bạn đã đi Mỹ/Hàn Quốc/Nhật Bản chưa?",
      "example": "はい、もう いきました。／ いいえ、まだです。",
      "romaji": {
        "question": "Mou Amerika / Kankoku / Nihon e ikimashita ka?",
        "example": "Hai, mou ikimashita. / Iie, mada desu."
      },
      "no": 53
    },
    {
      "question": "もう すきやき／やきにくを 食べましたか。",
      "hint": "Bạn đã ăn Sukiyaki/Yakiniku chưa?",
      "example": "はい、もう たべました。／ いいえ、まだです。",
      "romaji": {
        "question": "Mou sukiyaki / yakiniku o tabemashita ka.",
        "example": "Hai, mou tabemashita. / Iie, mada desu."
      },
      "no": 54
    },
    {
      "question": "うちの ちかくに なにが ありますか？",
      "hint": "Gần nhà bạn có gì?",
      "example": "スーパーや コンビニが あります。",
      "romaji": {
        "question": "Uchi no chikaku ni nani ga arimasu ka?",
        "example": "Suupaa ya konbini ga arimasu."
      },
      "no": 55
    },
    {
      "question": "だいがくの ちかくに なにが ありますか？",
      "hint": "Gần trường đại học có gì?",
      "example": "カフェや ほんやが あります。",
      "romaji": {
        "question": "Daigaku no chikaku ni nani ga arimasu ka?",
        "example": "Kafe ya honya ga arimasu."
      },
      "no": 56
    },
    {
      "question": "あなたの かぞくは どこに いますか？",
      "hint": "Gia đình bạn ở đâu?",
      "example": "ベトナムに います。",
      "romaji": {
        "question": "Anata no kazoku wa doko ni imasu ka?",
        "example": "Betonamu ni imasu."
      },
      "no": 57
    },
    {
      "question": "あなたの けいたいでんわ／パソコンは どこに ありますか？",
      "hint": "Điện thoại di động/Máy tính của bạn ở đâu?",
      "example": "つくえの うえに あります。",
      "romaji": {
        "question": "Anata no keitai denwa / pasokon wa doko ni arimasu ka",
        "example": "Tsukue no ue ni arimasu."
      },
      "no": 58
    },
    {
      "question": "FPT 大学は どこに ありますか。",
      "hint": "Đại học FPT ở đâu?",
      "example": "ホアラックに あります。",
      "romaji": {
        "question": "FPT Daigaku wa doko ni arimasu ka.",
        "example": "Hoarakku ni arimasu."
      },
      "no": 59
    },
    {
      "question": "あなたのうちは どこに ありますか？",
      "hint": "Nhà bạn ở đâu?",
      "example": "ハノイに あります。",
      "romaji": {
        "question": "Anata no uchi wa doko ni arimasu ka?",
        "example": "Hanoi ni arimasu."
      },
      "no": 60
    },
    {
      "question": "日本人／ベトナム人／アメリカ人は何でごはんを食べますか？",
      "hint": "Người Nhật/Người Việt Nam/Người Mỹ ăn cơm bằng gì?",
      "example": "にほんじんは はしで ごはんを たべます。／ ベトナムじんは はしと スプーンで ごはんを たべます。",
      "romaji": {
        "question": "Nihonjin / Betonamujin / Amerikajin wa nande gohan o tabemasu ka?",
        "example": "Nihonjin wa hashi de gohan o tabemasu. / Betonamujin wa hashi to supuun de gohan o tabemasu."
      },
      "no": 61
    },
    {
      "question": "ベトナム人はナイフとフォークでごはんを食べますか？",
      "hint": "Người Việt Nam có ăn cơm bằng dao và nĩa không?",
      "example": "いいえ、あまり つかいません。",
      "romaji": {
        "question": "Betonamujin wa naifu to fooku de gohan o tabemasu ka?",
        "example": "Iie, amari tsukaimasen."
      },
      "no": 62
    },
    {
      "question": "なんでリンゴをきりますか？",
      "hint": "Bạn cắt táo bằng gì?",
      "example": "ナイフで きります。",
      "romaji": {
        "question": "Nande ringo o kirimasu ka?",
        "example": "Naifu de kirimasu."
      },
      "no": 63
    },
    {
      "no": 64,
      "question": "やまぐちさんの まちは しずかですか。",
      "hint": "Thành phố của Yamaguchi có yên tĩnh không? (Trả lời khẳng định: はい、…)",
      "example": "はい、しずかです。",
      "romaji": {
        "question": "Yamaguchi-san no machi wa shizuka desu ka.",
        "example": "Hai, shizuka desu."
      }
    },
    {
      "no": 65,
      "question": "すずきさんの まちは にぎやかですか。",
      "hint": "Thành phố của Suzuki có náo nhiệt không? (Trả lời phủ định: いいえ、…)",
      "example": "いいえ、にぎやかじゃありません。",
      "romaji": {
        "question": "Suzuki-san no machi wa nigiyaka desu ka.",
        "example": "Iie, nigiyaka ja arimasen."
      }
    },
    {
      "no": 66,
      "question": "この コーヒーは あまいですか。",
      "hint": "Cốc cà phê này có ngọt không? (Trả lời phủ định: いいえ、…)",
      "example": "いいえ、あまくないです。",
      "romaji": {
        "question": "Kono koohii wa amai desu ka.",
        "example": "Iie, amakunai desu."
      }
    },
    {
      "no": 67,
      "question": "この ビルは あたらしいですか。",
      "hint": "Tòa nhà này có mới không? (Trả lời khẳng định: はい、…)",
      "example": "はい、あたらしいです。",
      "romaji": {
        "question": "Kono biru wa atarashii desu ka.",
        "example": "Hai, atarashii desu."
      }
    },
    {
      "no": 68,
      "question": "その けいたいでんわは いいですか。",
      "hint": "Chiếc điện thoại đó có tốt không? (Trả lời phủ định của いい: いいえ、…)",
      "example": "いいえ、よくないです。",
      "romaji": {
        "question": "Sono keitaidenwa wa ii desu ka.",
        "example": "Iie, yokunai desu."
      }
    }
  ],
  "talking_with_pictures": [
    {
      "no": 1,
      "questions": [
        {
          "question": "ペキンはちゅうごくのどこですか",
          "hint": "Peking ở đâu của Trung Quốc?",
          "example": "ペキンは ちゅうごくの きたです。",
          "romaji": {
            "question": "Pekin wa chuugoku no doko desu ka",
            "example": "Pekin wa chuugoku no kita desu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_1.png",
        "webp": "assets/speaking/image_1_1.webp",
        "w": 524,
        "h": 302,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 1: Peking ở đâu của Trung Quốc?",
        "avif": "Speaking/jpd123/image_1_1.avif"
      }
    },
    {
      "no": 2,
      "questions": [
        {
          "question": "バンコクは タイのどこですか",
          "hint": "Bangkok ở đâu của Thái Lan?",
          "example": "バンコクは タイの まんなかです。",
          "romaji": {
            "question": "Bankoku wa Tai no doko desu ka",
            "example": "Bankoku wa Tai no mannaka desu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_2.png",
        "webp": "assets/speaking/image_1_2.webp",
        "w": 379,
        "h": 338,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 2: Bangkok ở đâu của Thái Lan?",
        "avif": "Speaking/jpd123/image_1_2.avif"
      }
    },
    {
      "no": 3,
      "questions": [
        {
          "question": "ハノイは ベトナムのどこですか",
          "hint": "Hà Nội ở đâu của Việt Nam?",
          "example": "ハノイは ベトナムの きたです。",
          "romaji": {
            "question": "Hanoi wa Betonamu no doko desu ka",
            "example": "Hanoi wa Betonamu no kita desu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_3.png",
        "webp": "assets/speaking/image_1_3.webp",
        "w": 569,
        "h": 439,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 3: Hà Nội ở đâu của Việt Nam?",
        "avif": "Speaking/jpd123/image_1_3.avif"
      }
    },
    {
      "no": 4,
      "questions": [
        {
          "question": "ホーチミン市は ベトナムのどこですか",
          "hint": "Thành phố Hồ Chí Minh ở đâu của Việt Nam?",
          "example": "ホーチミンしは ベトナムの みなみです。",
          "romaji": {
            "question": "Hoochimin-shi wa Betonamu no doko desu ka",
            "example": "Hoochimin-shi wa Betonamu no minami desu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_3.png",
        "webp": "assets/speaking/image_1_3.webp",
        "w": 569,
        "h": 439,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 4: Thành phố Hồ Chí Minh ở đâu của Việt Nam?",
        "avif": "Speaking/jpd123/image_1_3.avif"
      }
    },
    {
      "no": 5,
      "questions": [
        {
          "question": "ハノイから ホーチミン市までバスで どのくらいですか？",
          "hint": "Từ Hà Nội đến TP. Hồ Chí Minh bằng xe buýt mất bao lâu? (Gợi ý: 24 tiếng)",
          "example": "24じかん ぐらい かかります。",
          "romaji": {
            "question": "Hanoi kara Hoochimin-shi made basu de dono kurai desu ka?",
            "example": "Nijuuyo-jikan gurai kakarimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_5.png",
        "webp": "assets/speaking/image_1_5.webp",
        "w": 362,
        "h": 166,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 5: Từ Hà Nội đến TP. Hồ Chí Minh bằng xe buýt mất bao lâu? (Gợi ý: 24 tiếng)",
        "avif": "Speaking/jpd123/image_1_5.avif"
      }
    },
    {
      "no": 6,
      "questions": [
        {
          "question": "アメリカから日本まで ひこうきで どのくらいですか？",
          "hint": "Từ Mỹ đến Nhật Bản bằng máy bay mất bao lâu? (Gợi ý: 12h)",
          "example": "12じかん ぐらい かかります。",
          "romaji": {
            "question": "Amerika kara Nihon made hikouki de dono kurai desu ka?",
            "example": "Juuni-jikan gurai kakarimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_6.png",
        "webp": "assets/speaking/image_1_6.webp",
        "w": 346,
        "h": 162,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 6: Từ Mỹ đến Nhật Bản bằng máy bay mất bao lâu? (Gợi ý: 12h)",
        "avif": "Speaking/jpd123/image_1_6.avif"
      }
    },
    {
      "no": 7,
      "questions": [
        {
          "question": "ベトナムからかんこくまでひこうきで どのくらいですか？",
          "hint": "Từ Việt Nam đến Hàn Quốc bằng máy bay mất bao lâu? (Gợi ý: 6 tiếng rưỡi)",
          "example": "6じかんはん ぐらい かかります。",
          "romaji": {
            "question": "Betonamu kara Kankoku made hikouki de dono kurai desu ka?",
            "example": "Roku-jikan han gurai kakarimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_7.png",
        "webp": "assets/speaking/image_1_7.webp",
        "w": 380,
        "h": 187,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 7: Từ Việt Nam đến Hàn Quốc bằng máy bay mất bao lâu? (Gợi ý: 6 tiếng rưỡi)",
        "avif": "Speaking/jpd123/image_1_7.avif"
      }
    },
    {
      "no": 8,
      "questions": [
        {
          "question": "ハノイから バンコクまで ひこうきでどのくらいですか？",
          "hint": "Từ Hà Nội đến Bangkok bằng máy bay mất bao lâu? (Gợi ý: 2 tiếng)",
          "example": "2じかん ぐらい かかります。",
          "romaji": {
            "question": "Hanoi kara Bankoku made hikouki de dono kurai desu ka?",
            "example": "Ni-jikan gurai kakarimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_1_8.png",
        "webp": "assets/speaking/image_1_8.webp",
        "w": 511,
        "h": 231,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 8: Từ Hà Nội đến Bangkok bằng máy bay mất bao lâu? (Gợi ý: 2 tiếng)",
        "avif": "Speaking/jpd123/image_1_8.avif"
      }
    },
    {
      "no": 9,
      "questions": [
        {
          "question": "きのう、どこか／どこへいきましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "いいえ、どこへも いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, doko e mo ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "うちで何をしましたか？",
          "hint": "Bạn đã làm gì ở nhà?",
          "example": "おんがくを ききました。",
          "romaji": {
            "question": "Uchi de nani o shimashita ka?",
            "example": "Ongaku o kikimashita."
          },
          "no": 2
        },
        {
          "question": "どのくらい おんがくをききましたか？",
          "hint": "Bạn đã nghe nhạc bao lâu? (Gợi ý: Nghe nhạc 2 tiếng)",
          "example": "2じかん ききました。",
          "romaji": {
            "question": "Dono kurai ongaku o kikimashita ka?",
            "example": "Ni-jikan kikimashita."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_2.png",
        "webp": "assets/speaking/image_2.webp",
        "w": 513,
        "h": 246,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 9: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_2.avif"
      }
    },
    {
      "no": 10,
      "questions": [
        {
          "question": "きのう、どこか／どこへいきましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "いいえ、どこへも いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, doko e mo ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "うちで何をしましたか？",
          "hint": "Bạn đã làm gì ở nhà?",
          "example": "テレビを みました。",
          "romaji": {
            "question": "Uchi de nani o shimashita ka?",
            "example": "Terebi o mimashita."
          },
          "no": 2
        },
        {
          "question": "どのくらい テレビをみましたか？",
          "hint": "Bạn đã xem TV bao lâu? (Gợi ý: Xem tivi 3 tiếng)",
          "example": "3じかん みました。",
          "romaji": {
            "question": "Dono kurai terebi o mimashita ka?",
            "example": "San-jikan mimashita."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_3.png",
        "webp": "assets/speaking/image_3.webp",
        "w": 514,
        "h": 234,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 10: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_3.avif"
      }
    },
    {
      "no": 11,
      "questions": [
        {
          "question": "きのう、どこか／どこへいきましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "いいえ、どこへも いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, doko e mo ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "うちで何をしましたか？",
          "hint": "Bạn đã làm gì ở nhà?",
          "example": "はたらきました。",
          "romaji": {
            "question": "Uchi de nani o shimashita ka?",
            "example": "Hatarakimashita."
          },
          "no": 2
        },
        {
          "question": "どのくらいはたらきましたか？",
          "hint": "Bạn đã làm việc bao lâu? (Gợi ý: Làm việc 3 tiếng)",
          "example": "3じかん はたらきました。",
          "romaji": {
            "question": "Dono kurai hatarakimashita ka?",
            "example": "San-jikan hatarakimashita."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_3_1.png",
        "webp": "assets/speaking/image_3_1.webp",
        "w": 520,
        "h": 251,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 11: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_3_1.avif"
      }
    },
    {
      "no": 12,
      "questions": [
        {
          "question": "きのう、どこか／どこへいきましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "はい、デパートへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, depaato e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì?",
          "example": "かいものを しました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Kaimono o shimashita."
          },
          "no": 2
        },
        {
          "question": "だれとかいものしましたか？",
          "hint": "Bạn đã mua sắm với ai?",
          "example": "ともだちと かいものしました。",
          "romaji": {
            "question": "Dare to kaimono shimashita ka?",
            "example": "Tomodachi to kaimono shimashita."
          },
          "no": 3
        },
        {
          "question": "どのくらいかいものしましたか？",
          "hint": "Bạn đã mua sắm bao lâu? (Gợi ý: Mua sắm 3 tiếng)",
          "example": "3じかん かいものしました。",
          "romaji": {
            "question": "Dono kurai kaimono shimashita ka?",
            "example": "San-jikan kaimono shimashita."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_4.png",
        "webp": "assets/speaking/image_4.webp",
        "w": 514,
        "h": 209,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 12: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_4.avif"
      }
    },
    {
      "no": 13,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "いいえ、どこへも いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, doko e mo ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì?",
          "example": "ゲームを しました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Geemu o shimashita."
          },
          "no": 2
        },
        {
          "question": "だれとゲームをしましたか？",
          "hint": "Bạn đã chơi game với ai?",
          "example": "ともだちと ゲームを しました。",
          "romaji": {
            "question": "Dare to geemu o shimashita ka?",
            "example": "Tomodachi to geemu o shimashita."
          },
          "no": 3
        },
        {
          "question": "どのくらいしましたか？",
          "hint": "Bạn đã chơi bao lâu? (Gợi ý: Chơi game 2 tiếng)",
          "example": "2じかん しました。",
          "romaji": {
            "question": "Dono kurai shimashita ka?",
            "example": "Ni-jikan shimashita."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_6.png",
        "webp": "assets/speaking/image_6.webp",
        "w": 504,
        "h": 239,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 13: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_6.avif"
      }
    },
    {
      "no": 14,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không? (Gợi ý: Không đi đâu)",
          "example": "いいえ、どこへも いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, doko e mo ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì? (Gợi ý: Lau dọn)",
          "example": "そうじを しました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Souji o shimashita."
          },
          "no": 2
        },
        {
          "question": "だれとしましたか？",
          "hint": "Bạn đã làm với ai? (Gợi ý: với gia đình)",
          "example": "かぞくと しました。",
          "romaji": {
            "question": "Dare to shimashita ka?",
            "example": "Kazoku to shimashita."
          },
          "no": 3
        },
        {
          "question": "どのくらいしましたか？",
          "hint": "Bạn đã làm trong bao lâu? (Gợi ý: 2 tiếng)",
          "example": "2じかん しました。",
          "romaji": {
            "question": "Dono kurai shimashita ka?",
            "example": "Ni-jikan shimashita."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_8.png",
        "webp": "assets/speaking/image_8.webp",
        "w": 470,
        "h": 237,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 14: Hôm qua bạn có đi đâu không? (Gợi ý: Không đi đâu)",
        "avif": "Speaking/jpd123/image_8.avif"
      }
    },
    {
      "no": 15,
      "questions": [
        {
          "question": "きのう、何をしましたか？",
          "hint": "Hôm qua bạn đã làm gì?",
          "example": "しょくじを しました。",
          "romaji": {
            "question": "Kinou, nani o shimashita ka?",
            "example": "Shokuji o shimashita."
          },
          "no": 1
        },
        {
          "question": "だれとしょくじしましたか？",
          "hint": "Bạn đã dùng bữa với ai? (Gợi ý: với người yêu)",
          "example": "こいびとと しょくじしました。",
          "romaji": {
            "question": "Dare to shokuji shimashita ka?",
            "example": "Koibito to shokuji shimashita."
          },
          "no": 2
        },
        {
          "question": "どのくらいしょくじしましたか？",
          "hint": "Bạn đã dùng bữa bao lâu? (Gợi ý: 1 tiếng rưỡi)",
          "example": "1じかん はん しょくじしました。",
          "romaji": {
            "question": "Dono kurai shokuji shimashita ka?",
            "example": "Ichi-jikan han shokuji shimashita."
          },
          "no": 3
        },
        {
          "question": "どこでしょくじしましたか？",
          "hint": "Bạn đã dùng bữa ở đâu? (Gợi ý: tại nhà hàng)",
          "example": "レストランで しょくじしました。",
          "romaji": {
            "question": "Doko de shokuji shimashita ka?",
            "example": "Resutoran de shokuji shimashita."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_8_1.png",
        "webp": "assets/speaking/image_8_1.webp",
        "w": 408,
        "h": 226,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 15: Hôm qua bạn đã làm gì?",
        "avif": "Speaking/jpd123/image_8_1.avif"
      }
    },
    {
      "no": 16,
      "questions": [
        {
          "question": "きのう、何をしましたか？",
          "hint": "Hôm qua bạn đã làm gì?",
          "example": "せんたくを しました。",
          "romaji": {
            "question": "Kinou, nani o shimashita ka?",
            "example": "Sentaku o shimashita."
          },
          "no": 1
        },
        {
          "question": "だれとせんたくしましたか？",
          "hint": "Bạn đã giặt giũ với ai?",
          "example": "ひとりで しました。",
          "romaji": {
            "question": "Dare to sentaku shimashita ka?",
            "example": "Hitori de shimashita."
          },
          "no": 2
        },
        {
          "question": "どのくらいせんたくしましたか？",
          "hint": "Bạn đã giặt giũ bao lâu? (Gợi ý: 2 tiếng rưỡi)",
          "example": "2じかん はん しました。",
          "romaji": {
            "question": "Dono kurai sentaku shimashita ka?",
            "example": "Ni-jikan han shimashita."
          },
          "no": 3
        },
        {
          "question": "どこでせんたくしましたか？",
          "hint": "Bạn đã giặt giũ ở đâu?",
          "example": "うちで しました。",
          "romaji": {
            "question": "Doko de sentaku shimashita ka?",
            "example": "Uchi de shimashita."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_8_2.png",
        "webp": "assets/speaking/image_8_2.webp",
        "w": 452,
        "h": 248,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 16: Hôm qua bạn đã làm gì?",
        "avif": "Speaking/jpd123/image_8_2.avif"
      }
    },
    {
      "no": 17,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "はい、こうえんへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, kouen e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì?",
          "example": "さんぽを しました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Sanpo o shimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào?",
          "example": "たのしかったです。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Tanoshikatta desu."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_9.png",
        "webp": "assets/speaking/image_9.webp",
        "w": 357,
        "h": 258,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 17: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_9.avif"
      }
    },
    {
      "no": 18,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "いいえ、いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì? (Gợi ý: xem bóng đá)",
          "example": "サッカーを みました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Sakkaa o mimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào? (Gợi ý: không hay/ không vui)",
          "example": "あまり おもしろくなかったです。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Amari omoshirokunakatta desu."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_9_1.png",
        "webp": "assets/speaking/image_9_1.webp",
        "w": 339,
        "h": 239,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 18: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_9_1.avif"
      }
    },
    {
      "no": 19,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "はい、えいがかんへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, eigakan e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì?",
          "example": "えいがを みました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Eiga o mimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào?",
          "example": "おもしろかったです。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Omoshirokatta desu."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_10.png",
        "webp": "assets/speaking/image_10.webp",
        "w": 335,
        "h": 222,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 19: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_10.avif"
      }
    },
    {
      "no": 20,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "いいえ、いきませんでした。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Iie, ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì?",
          "example": "ほんを よみました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Hon o yomimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào?",
          "example": "よかったです。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Yokatta desu."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_10.png",
        "webp": "assets/speaking/image_10.webp",
        "w": 335,
        "h": 222,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 20: Hôm qua bạn có đi đâu không? (đọc sách ở nhà)",
        "avif": "Speaking/jpd123/image_10.avif"
      }
    },
    {
      "no": 21,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không?",
          "example": "はい、デパートへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, depaato e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì? (Gợi ý: mua quần áo)",
          "example": "ふくを かいました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Fuku o kaimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào? (Gợi ý: rẻ/ đẹp)",
          "example": "やすくて きれいでした。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Yasukute kirei deshita."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_p52.png",
        "webp": "assets/speaking/image_p52.webp",
        "w": 555,
        "h": 229,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 21: Hôm qua bạn có đi đâu không?",
        "avif": "Speaking/jpd123/image_p52.avif"
      }
    },
    {
      "no": 22,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không? (Gợi ý: よこはま)",
          "example": "はい、よこはまへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, Yokohama e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì? (Gợi ý: ngắm biển)",
          "example": "うみを みました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Umi o mimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào? (Gợi ý: đẹp/ yên tĩnh)",
          "example": "きれいで しずかでした。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Kirei de shizuka deshita."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_p53.png",
        "webp": "assets/speaking/image_p53.webp",
        "w": 581,
        "h": 248,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 22: Hôm qua bạn có đi đâu không? (Gợi ý: よこはま)",
        "avif": "Speaking/jpd123/image_p53.avif"
      }
    },
    {
      "no": 23,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không? (Gợi ý: はこね)",
          "example": "はい、はこねへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, Hakone e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì? (Gợi ý: Tắm onsen)",
          "example": "おんせんに はいりました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Onsen ni hairimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào? (Gợi ý: Sảng khoái)",
          "example": "きもちが よかったです。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Kimochi ga yokatta desu."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_p54.png",
        "webp": "assets/speaking/image_p54.webp",
        "w": 572,
        "h": 232,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 23: Hôm qua bạn có đi đâu không? (Gợi ý: はこね)",
        "avif": "Speaking/jpd123/image_p54.avif"
      }
    },
    {
      "no": 24,
      "questions": [
        {
          "question": "きのう、どこか／どこへ行きましたか？",
          "hint": "Hôm qua bạn có đi đâu không? (Gợi ý: ふじさん)",
          "example": "はい、ふじさんへ いきました。",
          "romaji": {
            "question": "Kinou, dokoka/doko e ikimashita ka?",
            "example": "Hai, Fujisan e ikimashita."
          },
          "no": 1
        },
        {
          "question": "何をしましたか？",
          "hint": "Bạn đã làm gì? (Gợi ý: leo núi)",
          "example": "やまに のぼりました。",
          "romaji": {
            "question": "Nani o shimashita ka?",
            "example": "Yama ni noborimashita."
          },
          "no": 2
        },
        {
          "question": "どうでしたか？",
          "hint": "Bạn thấy thế nào? (Gợi ý: Vất vả)",
          "example": "たいへんでした。",
          "romaji": {
            "question": "Dou deshita ka?",
            "example": "Taihen deshita."
          },
          "no": 3
        }
      ],
      "image": {
        "src": "assets/speaking/image_p55.png",
        "webp": "assets/speaking/image_p55.webp",
        "w": 536,
        "h": 257,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 24: Hôm qua bạn có đi đâu không? (Gợi ý: ふじさん)",
        "avif": "Speaking/jpd123/image_p55.avif"
      }
    },
    {
      "no": 25,
      "questions": [
        {
          "question": "きのう、サッカーをみましたか？",
          "hint": "Hôm qua bạn có xem bóng đá không?",
          "example": "いいえ、みませんでした。",
          "romaji": {
            "question": "Kinou, sakkaa o mimashita ka?",
            "example": "Iie, mimasen deshita."
          },
          "no": 1
        },
        {
          "question": "どうして みませんでしたか？",
          "hint": "Tại sao bạn không xem? (Gợi ý: Làm việc)",
          "example": "しごとを しましたから。",
          "romaji": {
            "question": "Doushite mimasen deshita ka?",
            "example": "Shigoto o shimashita kara."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p56.png",
        "webp": "assets/speaking/image_p56.webp",
        "w": 569,
        "h": 262,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 25: Hôm qua bạn có xem bóng đá không?",
        "avif": "Speaking/jpd123/image_p56.avif"
      }
    },
    {
      "no": 26,
      "questions": [
        {
          "question": "きのう、テニスをしましたか",
          "hint": "Hôm qua bạn có chơi tennis không?",
          "example": "いいえ、しませんでした。",
          "romaji": {
            "question": "Kinou, tenisu o shimashita ka",
            "example": "Iie, shimasen deshita."
          },
          "no": 1
        },
        {
          "question": "どうして しませんでしたか？",
          "hint": "Tại sao bạn không chơi? (Gợi ý: Cảm cúm)",
          "example": "かぜでしたから。",
          "romaji": {
            "question": "Doushite shimasen deshita ka?",
            "example": "Kaze deshita kara."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p57.png",
        "webp": "assets/speaking/image_p57.webp",
        "w": 565,
        "h": 275,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 26: Hôm qua bạn có chơi tennis không?",
        "avif": "Speaking/jpd123/image_p57.avif"
      }
    },
    {
      "no": 27,
      "questions": [
        {
          "question": "きのう、デパートへ いきましたか",
          "hint": "Hôm qua bạn có đi trung tâm thương mại không?",
          "example": "いいえ、いきませんでした。",
          "romaji": {
            "question": "Kinou, depaato e ikimashita ka",
            "example": "Iie, ikimasen deshita."
          },
          "no": 1
        },
        {
          "question": "どうして いきませんでしたか？",
          "hint": "Tại sao bạn không đi?",
          "example": "じかんが ありませんでしたから。",
          "romaji": {
            "question": "Doushite ikimasen deshita ka?",
            "example": "Jikan ga arimasen deshita kara."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p58.png",
        "webp": "assets/speaking/image_p58.webp",
        "w": 539,
        "h": 272,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 27: Hôm qua bạn có đi trung tâm thương mại không?",
        "avif": "Speaking/jpd123/image_p58.avif"
      }
    },
    {
      "no": 28,
      "questions": [
        {
          "question": "きのう、デパートで なにを かいましたか",
          "hint": "Hôm qua bạn đã mua gì ở trung tâm thương mại?",
          "example": "なにも かいませんでした。",
          "romaji": {
            "question": "Kinou, depaato de nani o kaimashita ka",
            "example": "Nani mo kaimasen deshita."
          },
          "no": 1
        },
        {
          "question": "どうして かいませんでしたか？",
          "hint": "Tại sao bạn không mua?",
          "example": "たかかったですから。",
          "romaji": {
            "question": "Doushite kaimasen deshita ka?",
            "example": "Takakatta desu kara."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p59.png",
        "webp": "assets/speaking/image_p59.webp",
        "w": 563,
        "h": 233,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 28: Hôm qua bạn đã mua gì ở trung tâm thương mại?",
        "avif": "Speaking/jpd123/image_p59.avif"
      }
    },
    {
      "no": 29,
      "questions": [
        {
          "question": "どこへ しゃしんを とりに いきますか？",
          "hint": "Bạn đi đâu để chụp ảnh?",
          "example": "やまへ しゃしんを とりに いきます。",
          "romaji": {
            "question": "Doko e shashin o tori ni ikimasu ka?",
            "example": "Yama e shashin o tori ni ikimasu."
          },
          "no": 1
        },
        {
          "question": "やまへ なにを しに いきますか？",
          "hint": "Bạn đến núi để làm gì?",
          "example": "しゃしんを とりに いきます。",
          "romaji": {
            "question": "Yama e nani o shi ni ikimasu ka?",
            "example": "Shashin o tori ni ikimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p60.png",
        "webp": "assets/speaking/image_p60.webp",
        "w": 500,
        "h": 212,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 29: Bạn đi đâu để chụp ảnh?",
        "avif": "Speaking/jpd123/image_p60.avif"
      }
    },
    {
      "no": 30,
      "questions": [
        {
          "question": "どこへ えを みに いきますか？",
          "hint": "Bạn đi đâu để xem tranh?",
          "example": "びじゅつかんへ えを みに いきます。",
          "romaji": {
            "question": "Doko e e o mi ni ikimasu ka?",
            "example": "Bijutsukan e e o mi ni ikimasu."
          },
          "no": 1
        },
        {
          "question": "うえのへ なにを しに いきますか？",
          "hint": "Bạn đến Ueno để làm gì?",
          "example": "えを みに いきます。",
          "romaji": {
            "question": "Ueno e nani o shi ni ikimasu ka?",
            "example": "E o mi ni ikimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p61.png",
        "webp": "assets/speaking/image_p61.webp",
        "w": 548,
        "h": 251,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 30: Bạn đi đâu để xem tranh?",
        "avif": "Speaking/jpd123/image_p61.avif"
      }
    },
    {
      "no": 31,
      "questions": [
        {
          "question": "どこへ しょくじに いきますか？",
          "hint": "Bạn đi đâu để dùng bữa?",
          "example": "レストランへ しょくじに いきます。",
          "romaji": {
            "question": "Doko e shokuji ni ikimasu ka?",
            "example": "Resutoran e shokuji ni ikimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p62.png",
        "webp": "assets/speaking/image_p62.webp",
        "w": 560,
        "h": 267,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 31: Bạn đi đâu để dùng bữa?",
        "avif": "Speaking/jpd123/image_p62.avif"
      }
    },
    {
      "no": 32,
      "questions": [
        {
          "question": "どこへ けしきを みに いきますか？",
          "hint": "Bạn đi đâu để ngắm cảnh?",
          "example": "はこねへ けしきを みに いきます。",
          "romaji": {
            "question": "Doko e keshiki o mi ni ikimasu ka?",
            "example": "Hakone e keshiki o mi ni ikimasu."
          },
          "no": 1
        },
        {
          "question": "はこねへ なにを しに いきますか",
          "hint": "Bạn đến Hakone để làm gì?",
          "example": "けしきを みに いきます。",
          "romaji": {
            "question": "Hakone e nani o shi ni ikimasu ka",
            "example": "Keshiki o mi ni ikimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p63.png",
        "webp": "assets/speaking/image_p63.webp",
        "w": 524,
        "h": 253,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 32: Bạn đi đâu để ngắm cảnh?",
        "avif": "Speaking/jpd123/image_p63.avif"
      }
    },
    {
      "no": 33,
      "questions": [
        {
          "question": "どこへ ほんを かりに いきますか？",
          "hint": "Bạn đi đâu để mượn sách? (Gợi ý: Thư viện)",
          "example": "としょかんへ ほんを かりに いきます。",
          "romaji": {
            "question": "Doko e hon o kari ni ikimasu ka?",
            "example": "Toshokan e hon o kari ni ikimasu."
          },
          "no": 1
        },
        {
          "question": "としょかんへ なにを しに いきますか？",
          "hint": "Bạn đến thư viện để làm gì?",
          "example": "ほんを かりに いきます。",
          "romaji": {
            "question": "Toshokan e nani o shi ni ikimasu ka?",
            "example": "Hon o kari ni ikimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p64.png",
        "webp": "assets/speaking/image_p64.webp",
        "w": 566,
        "h": 288,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 33: Bạn đi đâu để mượn sách? (Gợi ý: Thư viện)",
        "avif": "Speaking/jpd123/image_p64.avif"
      }
    },
    {
      "no": 34,
      "questions": [
        {
          "question": "コンサートのチケットが なんまい ありますか。",
          "hint": "Có bao nhiêu vé concert?",
          "example": "3まい あります。",
          "romaji": {
            "question": "Konsaato no chiketto ga nanmai arimasu ka.",
            "example": "San-mai arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p65.png",
        "webp": "assets/speaking/image_p65.webp",
        "w": 385,
        "h": 205,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 34: Có bao nhiêu vé concert?",
        "avif": "Speaking/jpd123/image_p65.avif"
      }
    },
    {
      "no": 35,
      "questions": [
        {
          "question": "えいがのチケットが なんまい ありますか。",
          "hint": "Có bao nhiêu vé xem phim?",
          "example": "2まい あります。",
          "romaji": {
            "question": "Eiga no chiketto ga nanmai arimasu ka.",
            "example": "Ni-mai arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p66.png",
        "webp": "assets/speaking/image_p66.webp",
        "w": 438,
        "h": 228,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 35: Có bao nhiêu vé xem phim?",
        "avif": "Speaking/jpd123/image_p66.avif"
      }
    },
    {
      "no": 36,
      "questions": [
        {
          "question": "やきゅうのチケットが なんまい ありますか。",
          "hint": "Có bao nhiêu vé bóng chày?",
          "example": "4まい あります。",
          "romaji": {
            "question": "Yakyuu no chiketto ga nanmai arimasu ka.",
            "example": "Yon-mai arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p67.png",
        "webp": "assets/speaking/image_p67.webp",
        "w": 385,
        "h": 280,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 36: Có bao nhiêu vé bóng chày?",
        "avif": "Speaking/jpd123/image_p67.avif"
      }
    },
    {
      "no": 37,
      "questions": [
        {
          "question": "ひこうきのチケットが なんまい ありますか。",
          "hint": "Có bao nhiêu vé máy bay?",
          "example": "1まい あります。",
          "romaji": {
            "question": "Hikouki no chiketto ga nanmai arimasu ka.",
            "example": "Ichi-mai arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p68.png",
        "webp": "assets/speaking/image_p68.webp",
        "w": 363,
        "h": 230,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 37: Có bao nhiêu vé máy bay?",
        "avif": "Speaking/jpd123/image_p68.avif"
      }
    },
    {
      "no": 38,
      "questions": [
        {
          "question": "ちずが なんまい ありますか。",
          "hint": "Có bao nhiêu bản đồ?",
          "example": "5まい あります。",
          "romaji": {
            "question": "Chizu ga nanmai arimasu ka.",
            "example": "Go-mai arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p69.png",
        "webp": "assets/speaking/image_p69.webp",
        "w": 478,
        "h": 310,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 38: Có bao nhiêu bản đồ?",
        "avif": "Speaking/jpd123/image_p69.avif"
      }
    },
    {
      "no": 39,
      "questions": [
        {
          "question": "みずぎが なんまい ありますか。",
          "hint": "Có bao nhiêu bộ đồ bơi?",
          "example": "2まい あります。",
          "romaji": {
            "question": "Mizugi ga nanmai arimasu ka.",
            "example": "Ni-mai arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p70.png",
        "webp": "assets/speaking/image_p70.webp",
        "w": 384,
        "h": 325,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 39: Có bao nhiêu bộ đồ bơi?",
        "avif": "Speaking/jpd123/image_p70.avif"
      }
    },
    {
      "no": 40,
      "questions": [
        {
          "question": "あさくさに なにが ありますか？",
          "hint": "Ở Asakusa có gì?",
          "example": "おてらが あります。",
          "romaji": {
            "question": "Asakusa ni nani ga arimasu ka?",
            "example": "Otera ga arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p71.png",
        "webp": "assets/speaking/image_p71.webp",
        "w": 227,
        "h": 349,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 40: Ở Asakusa có gì?",
        "avif": "Speaking/jpd123/image_p71.avif"
      }
    },
    {
      "no": 41,
      "questions": [
        {
          "question": "はこねに なにが ありますか？",
          "hint": "Ở Hakone có gì?",
          "example": "おんせんが あります。",
          "romaji": {
            "question": "Hakone ni nani ga arimasu ka?",
            "example": "Onsen ga arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p72.png",
        "webp": "assets/speaking/image_p72.webp",
        "w": 481,
        "h": 298,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 41: Ở Hakone có gì?",
        "avif": "Speaking/jpd123/image_p72.avif"
      }
    },
    {
      "no": 42,
      "questions": [
        {
          "question": "ニコニコショッピングビルに なにが ありますか？",
          "hint": "Ở tòa nhà mua sắm NicoNico có gì?",
          "example": "みせが たくさん あります。",
          "romaji": {
            "question": "Nikoniko shoppingu biru ni nani ga arimasu ka?",
            "example": "Mise ga takusan arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p73.png",
        "webp": "assets/speaking/image_p73.webp",
        "w": 417,
        "h": 291,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 42: Ở tòa nhà mua sắm Nicomico có gì?",
        "avif": "Speaking/jpd123/image_p73.avif"
      }
    },
    {
      "no": 43,
      "questions": [
        {
          "question": "よこはまに なにが ありますか？",
          "hint": "Ở Yokohama có gì?",
          "example": "うみが あります。",
          "romaji": {
            "question": "Yokohama ni nani ga arimasu ka?",
            "example": "Umi ga arimasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p74.png",
        "webp": "assets/speaking/image_p74.webp",
        "w": 297,
        "h": 435,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 43: Ở Yokohama có gì?",
        "avif": "Speaking/jpd123/image_p74.avif"
      }
    },
    {
      "no": 44,
      "questions": [
        {
          "question": "ねこは どこに いますか？",
          "hint": "Con mèo ở đâu?",
          "example": "じどうはんばいきの となりに います。",
          "romaji": {
            "question": "Neko wa doko ni imasu ka?",
            "example": "Jidouhanbaiki no tonari ni imasu."
          },
          "no": 1
        },
        {
          "question": "くるまは どこに ありますか？",
          "hint": "Xe ô tô ở đâu?",
          "example": "そとに あります。",
          "romaji": {
            "question": "Kuruma wa doko ni arimasu ka?",
            "example": "Soto ni arimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p80.png",
        "webp": "assets/speaking/image_p80.webp",
        "w": 588,
        "h": 342,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 44: Con mèo ở đâu?",
        "avif": "Speaking/jpd123/image_p80.avif"
      }
    },
    {
      "no": 45,
      "questions": [
        {
          "question": "たなかさんは どこに いますか？",
          "hint": "Anh/Chị Tanaka ở đâu?",
          "example": "きの した（いすの うえ）に います。",
          "romaji": {
            "question": "Tanaka-san wa doko ni imasu ka?",
            "example": "Ki no shita (isu no ue) ni imasu."
          },
          "no": 1
        },
        {
          "question": "じどうはんばいきは どこに ありますか？",
          "hint": "Máy bán hàng tự động ở đâu?",
          "example": "きの となりに あります。",
          "romaji": {
            "question": "Jidouhanbaiki wa doko ni arimasu ka?",
            "example": "Ki no tonari ni arimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p81.png",
        "webp": "assets/speaking/image_p81.webp",
        "w": 518,
        "h": 380,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 45: Anh/Chị Tanaka ở đâu?",
        "avif": "Speaking/jpd123/image_p81.avif"
      }
    },
    {
      "no": 46,
      "questions": [
        {
          "question": "ねこ／いぬは どこに いますか？",
          "hint": "Con mèo/con chó ở đâu?",
          "example": "ねこは ポストの うえに います。（いぬは ポストの となりに います。）",
          "romaji": {
            "question": "Neko/inu wa doko ni imasu ka?",
            "example": "Neko wa posuto no ue ni imasu. (Inu wa posuto no tonari ni imasu.)"
          },
          "no": 1
        },
        {
          "question": "かばんは どこに ありますか？",
          "hint": "Cái cặp ở đâu?",
          "example": "ポストの ひだり（となり）に あります。",
          "romaji": {
            "question": "Kaban wa doko ni arimasu ka?",
            "example": "Posuto no hidari (tonari) ni arimasu."
          },
          "no": 2
        }
      ],
      "image": {
        "src": "assets/speaking/image_p82.png",
        "webp": "assets/speaking/image_p82.webp",
        "w": 446,
        "h": 399,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 46: Con chó/mèo ở đâu?",
        "avif": "Speaking/jpd123/image_p82.avif"
      }
    },
    {
      "no": 47,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì?",
          "example": "べんきょうしています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Benkyou shite imasu."
          },
          "no": 1
        },
        {
          "question": "だれと べんきょうしていますか",
          "hint": "Đang học với ai? (Gợi ý: Học với bạn)",
          "example": "ともだちと べんきょうしています。",
          "romaji": {
            "question": "Dare to benkyou shite imasu ka",
            "example": "Tomodachi to benkyou shite imasu."
          },
          "no": 2
        },
        {
          "question": "どこで べんきょうしていますか",
          "hint": "Đang học ở đâu? (Gợi ý: tại thư viện)",
          "example": "としょかんで べんきょうしています。",
          "romaji": {
            "question": "Doko de benkyou shite imasu ka",
            "example": "Toshokan de benkyou shite imasu."
          },
          "no": 3
        },
        {
          "question": "だれが べんきょうしていますか",
          "hint": "Ai đang học? (Gợi ý: パクさん)",
          "example": "パクさんが べんきょうしています。",
          "romaji": {
            "question": "Dare ga benkyou shite imasu ka",
            "example": "Paku-san ga benkyou shite imasu."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_p83.png",
        "webp": "assets/speaking/image_p83.webp",
        "w": 592,
        "h": 350,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 47: Đang làm gì?",
        "avif": "Speaking/jpd123/image_p83.avif"
      }
    },
    {
      "no": 48,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Chơi game)",
          "example": "ゲームをしています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Geemu o shite imasu."
          },
          "no": 1
        },
        {
          "question": "だれと ゲームをしていますか",
          "hint": "Đang chơi game với ai? (Gợi ý: Chơi game với bạn)",
          "example": "ともだちと ゲームをしています。",
          "romaji": {
            "question": "Dare to geemu o shite imasu ka",
            "example": "Tomodachi to geemu o shite imasu."
          },
          "no": 2
        },
        {
          "question": "どこで ゲームをしていますか",
          "hint": "Đang chơi game ở đâu? (Gợi ý: tại nhà)",
          "example": "うちで ゲームをしています。",
          "romaji": {
            "question": "Doko de geemu o shite imasu ka",
            "example": "Uchi de geemu o shite imasu."
          },
          "no": 3
        },
        {
          "question": "だれが ゲームをしていますか",
          "hint": "Ai đang chơi game? (Gợi ý: 山田さん)",
          "example": "やまださんが ゲームをしています。",
          "romaji": {
            "question": "Dare ga geemu o shite imasu ka",
            "example": "Yamada-san ga geemu o shite imasu."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_p84.png",
        "webp": "assets/speaking/image_p84.webp",
        "w": 532,
        "h": 281,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 48: Đang làm gì? (Gợi ý: Chơi game)",
        "avif": "Speaking/jpd123/image_p84.avif"
      }
    },
    {
      "no": 49,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Ăn cá)",
          "example": "さかなを たべています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Sakana o tabete imasu."
          },
          "no": 1
        },
        {
          "question": "だれと たべていますか",
          "hint": "Đang ăn với ai? (Gợi ý: ăn 1 mình)",
          "example": "ひとりで たべています。",
          "romaji": {
            "question": "Dare to tabete imasu ka",
            "example": "Hitori de tabete imasu."
          },
          "no": 2
        },
        {
          "question": "どこで たべていますか",
          "hint": "Đang ăn ở đâu? (Gợi ý: tại nhà)",
          "example": "うちで たべています。",
          "romaji": {
            "question": "Doko de tabete imasu ka",
            "example": "Uchi de tabete imasu."
          },
          "no": 3
        },
        {
          "question": "だれが たべていますか",
          "hint": "Ai đang ăn? (Gợi ý: 田中さん)",
          "example": "たなかさんが たべています。",
          "romaji": {
            "question": "Dare ga tabete imasu ka",
            "example": "Tanaka-san ga tabete imasu."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_p85.png",
        "webp": "assets/speaking/image_p85.webp",
        "w": 539,
        "h": 302,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 49: Đang làm gì? (Gợi ý: Ăn cá)",
        "avif": "Speaking/jpd123/image_p85.avif"
      }
    },
    {
      "no": 50,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Xem tivi)",
          "example": "テレビを みています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Terebi o mite imasu."
          },
          "no": 1
        },
        {
          "question": "だれと みていますか",
          "hint": "Đang xem với ai? (Gợi ý: Xem tivi với gia đình)",
          "example": "かぞくと みています。",
          "romaji": {
            "question": "Dare to mite imasu ka",
            "example": "Kazoku to mite imasu."
          },
          "no": 2
        },
        {
          "question": "どこで みていますか",
          "hint": "Đang xem ở đâu? (Gợi ý: tại nhà)",
          "example": "うちで みています。",
          "romaji": {
            "question": "Doko de mite imasu ka",
            "example": "Uchi de mite imasu."
          },
          "no": 3
        },
        {
          "question": "だれが みていますか",
          "hint": "Ai đang xem? (Gợi ý: マリヤムさん)",
          "example": "マリヤムさんが みています。",
          "romaji": {
            "question": "Dare ga mite imasu ka",
            "example": "Mariyamu-san ga mite imasu."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_p86.png",
        "webp": "assets/speaking/image_p86.webp",
        "w": 593,
        "h": 300,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 50: Đang làm gì? (Gợi ý: Xem tivi)",
        "avif": "Speaking/jpd123/image_p86.avif"
      }
    },
    {
      "no": 51,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Uống cà phê)",
          "example": "コーヒーを のんでいます。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Koohii o nonde imasu."
          },
          "no": 1
        },
        {
          "question": "だれと のんでいますか",
          "hint": "Đang uống với ai? (Gợi ý: Uống cà phê với người yêu)",
          "example": "こいびとと のんでいます。",
          "romaji": {
            "question": "Dare to nonde imasu ka",
            "example": "Koibito to nonde imasu."
          },
          "no": 2
        },
        {
          "question": "どこで のんでいますか",
          "hint": "Đang uống ở đâu? (Gợi ý: tại quán cà phê)",
          "example": "カフェで のんでいます。",
          "romaji": {
            "question": "Doko de nonde imasu ka",
            "example": "Kafe de nonde imasu."
          },
          "no": 3
        },
        {
          "question": "だれが のんでいますか",
          "hint": "Ai đang uống? (Gợi ý: ダニエルさん)",
          "example": "ダニエルさんが のんでいます。",
          "romaji": {
            "question": "Dare ga nonde imasu ka",
            "example": "Danieru-san ga nonde imasu."
          },
          "no": 4
        }
      ],
      "image": {
        "src": "assets/speaking/image_p87.png",
        "webp": "assets/speaking/image_p87.webp",
        "w": 531,
        "h": 315,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 51: Đang làm gì? (Gợi ý: Uống cà phê)",
        "avif": "Speaking/jpd123/image_p87.avif"
      }
    },
    {
      "no": 52,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Nghe nhạc, 1 mình ở nhà, Mary)",
          "example": "メアリーさんは うちで ひとりで おんがくを きいています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Mearii-san wa uchi de hitori de ongaku o kiite imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p89.png",
        "webp": "assets/speaking/image_p89.webp",
        "w": 550,
        "h": 316,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 52: Đang làm gì? (Gợi ý: Nghe nhạc, 1 mình ở nhà, Mary)",
        "avif": "Speaking/jpd123/image_p89.avif"
      }
    },
    {
      "no": 53,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Đọc sách, với bạn tại thư viện, Natapon)",
          "example": "ナタポンさんは としょかんで ともだちと ほんを よんでいます。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Natapon-san wa toshokan de tomodachi to hon o yonde imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p90.png",
        "webp": "assets/speaking/image_p90.webp",
        "w": 543,
        "h": 300,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 53: Đang làm gì? (Gợi ý: Đọc sách, với bạn tại thư viện, Natapon)",
        "avif": "Speaking/jpd123/image_p90.avif"
      }
    },
    {
      "no": 54,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Làm việc, 1 mình tại công ty, Wang)",
          "example": "ワンさんは かいしゃで ひとりで はたらいています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Wan-san wa kaisha de hitori de hataraite imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p91.png",
        "webp": "assets/speaking/image_p91.webp",
        "w": 536,
        "h": 270,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 54: Đang làm gì? (Gợi ý: Làm việc, 1 mình tại công ty, Wang)",
        "avif": "Speaking/jpd123/image_p91.avif"
      }
    },
    {
      "no": 55,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Làm bánh, 1 mình tại nhà hàng, Anna)",
          "example": "アンナさんは レストランで ひとりで ケーキを つくっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Anna-san wa resutoran de hitori de keeki o tsukutte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p92.png",
        "webp": "assets/speaking/image_p92.webp",
        "w": 518,
        "h": 306,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 55: Đang làm gì? (Gợi ý: Làm bánh, 1 mình tại nhà hàng, Anna)",
        "avif": "Speaking/jpd123/image_p92.avif"
      }
    },
    {
      "no": 56,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Đi mua sắm, với bạn tại TTTM)",
          "example": "ともだちと デパートへ かいものに いっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Tomodachi to depaato e kaimono ni itte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p93.png",
        "webp": "assets/speaking/image_p93.webp",
        "w": 547,
        "h": 293,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 56: Đang làm gì? (Gợi ý: Đi mua sắm, với bạn tại TTTM)",
        "avif": "Speaking/jpd123/image_p93.avif"
      }
    },
    {
      "no": 57,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Hút thuốc, Natapon)",
          "example": "ナタポンさんは たばこを すっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Natapon-san wa tabako o sutte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p95.png",
        "webp": "assets/speaking/image_p95.webp",
        "w": 513,
        "h": 284,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 57: Đang làm gì? (Gợi ý: Hút thuốc, Natapon)",
        "avif": "Speaking/jpd123/image_p95.avif"
      }
    },
    {
      "no": 58,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Chơi guitar, Daniel)",
          "example": "ダニエルさんは ギターを ひいています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Danieru-san wa gitaa o hiite imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p96.png",
        "webp": "assets/speaking/image_p96.webp",
        "w": 520,
        "h": 260,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 58: Đang làm gì? (Gợi ý: Chơi guitar, Daniel)",
        "avif": "Speaking/jpd123/image_p96.avif"
      }
    },
    {
      "no": 59,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Hát, Mary)",
          "example": "メアリーさんは うたを うたっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Mearii-san wa uta o utatte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p97.png",
        "webp": "assets/speaking/image_p97.webp",
        "w": 526,
        "h": 337,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 59: Đang làm gì? (Gợi ý: Hát, Mary)",
        "avif": "Speaking/jpd123/image_p97.avif"
      }
    },
    {
      "no": 60,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Rửa bát, Carlos)",
          "example": "カルロスさんは おさらを あらっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Karurosu-san wa osara o aratte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p98.png",
        "webp": "assets/speaking/image_p98.webp",
        "w": 562,
        "h": 274,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 60: Đang làm gì? (Gợi ý: Rửa bát, Carlos)",
        "avif": "Speaking/jpd123/image_p98.avif"
      }
    },
    {
      "no": 61,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Nấu cơm, Wang)",
          "example": "ワンさんは ごはんを つくっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Wan-san wa gohan o tsukutte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p99.png",
        "webp": "assets/speaking/image_p99.webp",
        "w": 527,
        "h": 272,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 61: Đang làm gì? (Gợi ý: Nấu cơm, Wang)",
        "avif": "Speaking/jpd123/image_p99.avif"
      }
    },
    {
      "no": 62,
      "questions": [
        {
          "question": "なにをしていますか？",
          "hint": "Đang làm gì? (Gợi ý: Thái rau, Park)",
          "example": "パクさんは やさいを きっています。",
          "romaji": {
            "question": "Nani o shite imasu ka?",
            "example": "Paku-san wa yasai o kitte imasu."
          },
          "no": 1
        }
      ],
      "image": {
        "src": "assets/speaking/image_p100.png",
        "webp": "assets/speaking/image_p100.webp",
        "w": 545,
        "h": 278,
        "alt": "Tranh gợi ý JPD123 — bộ câu hỏi 62: Đang làm gì? (Gợi ý: Thái rau, Park)",
        "avif": "Speaking/jpd123/image_p100.avif"
      }
    },
    {
      "no": 63,
      "questions": [
        {
          "no": 1,
          "question": "〜さんの まちは どんな ところですか。",
          "hint": "Nhìn tranh (れんしゅう 3/1): Thành phố của bạn là nơi như thế nào? (yên tĩnh)",
          "example": "わたしの まちは しずかな ところです。",
          "romaji": {
            "question": "~-san no machi wa donna tokoro desu ka.",
            "example": "Watashi no machi wa shizuka na tokoro desu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_1.png",
        "alt": "Tranh Bài 4 (れんしゅう 3/1): Khu phố yên tĩnh"
      }
    },
    {
      "no": 64,
      "questions": [
        {
          "no": 1,
          "question": "この じんじゃは どうですか。",
          "hint": "Nhìn tranh (れんしゅう 3/2): Ngôi đền Thần này như thế nào? (cũ/cổ kính)",
          "example": "この じんじゃは ふるいです。",
          "romaji": {
            "question": "Kono jinja wa dou desu ka.",
            "example": "Kono jinja wa furui desu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_2.png",
        "alt": "Tranh Bài 4 (れんしゅう 3/2): Đền Thần cổ"
      }
    },
    {
      "no": 65,
      "questions": [
        {
          "no": 1,
          "question": "この こうえんは どうですか。",
          "hint": "Nhìn tranh (れんしゅう 3/3): Công viên này như thế nào? (nhiều cây xanh / 緑が多い)",
          "example": "この こうえんは みどりが おおいです。",
          "romaji": {
            "question": "Kono kouen wa dou desu ka.",
            "example": "Kono kouen wa midori ga ooi desu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_3.png",
        "alt": "Tranh Bài 4 (れんしゅう 3/3): Công viên nhiều cây xanh"
      }
    },
    {
      "no": 66,
      "questions": [
        {
          "no": 1,
          "question": "この カレーは どうですか。",
          "hint": "Nhìn tranh (れんしゅう 3/4): Món cà ri này thế nào? (cay)",
          "example": "この カレーは からいです。",
          "romaji": {
            "question": "Kono karee wa dou desu ka.",
            "example": "Kono karee wa karai desu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_4.png",
        "alt": "Tranh Bài 4 (れんしゅう 3/4): Cà ri cay"
      }
    },
    {
      "no": 67,
      "questions": [
        {
          "no": 1,
          "question": "この スープは どうですか。",
          "hint": "Nhìn tranh (れんしゅう 3/5): Món súp này thế nào? (nóng)",
          "example": "この スープは あついです。",
          "romaji": {
            "question": "Kono suupu wa dou desu ka.",
            "example": "Kono suupu wa atsui desu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_5.png",
        "alt": "Tranh Bài 4 (れんしゅう 3/5): Bát súp nóng"
      }
    },
    {
      "no": 68,
      "questions": [
        {
          "no": 1,
          "question": "〜さんの まちに 何が ありますか。",
          "hint": "Nhìn tranh (れんしゅう 6/1): Ở thành phố của bạn có gì? (đền Thần cổ)",
          "example": "わたしの まちに ふるい じんじゃが あります。",
          "romaji": {
            "question": "~-san no machi ni nani ga arimasu ka.",
            "example": "Watashi no machi ni furui jinja ga arimasu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_6.png",
        "alt": "Tranh Bài 4 (れんしゅう 6/1): Đền Thần cổ"
      }
    },
    {
      "no": 69,
      "questions": [
        {
          "no": 1,
          "question": "はこねに 何が ありますか。",
          "hint": "Nhìn tranh (れんしゅう 6/2): Ở Hakone có gì? (suối nước nóng nổi tiếng)",
          "example": "はこねに ゆうめいな おんせんが あります。",
          "romaji": {
            "question": "Hakone ni nani ga arimasu ka.",
            "example": "Hakone ni yuumei na onsen ga arimasu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_7.png",
        "alt": "Tranh Bài 4 (れんしゅう 6/2): Suối nước nóng Hakone"
      }
    },
    {
      "no": 70,
      "questions": [
        {
          "no": 1,
          "question": "ながさきに 何が ありますか。",
          "hint": "Nhìn tranh (れんしゅう 6/3): Ở Nagasaki có gì? (nhà thờ đẹp)",
          "example": "ながさきに きれいな きょうかいが あります。",
          "romaji": {
            "question": "Nagasaki ni nani ga arimasu ka.",
            "example": "Nagasaki ni kirei na kyoukai ga arimasu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_8.png",
        "alt": "Tranh Bài 4 (れんしゅう 6/3): Nhà thờ đẹp ở Nagasaki"
      }
    },
    {
      "no": 71,
      "questions": [
        {
          "no": 1,
          "question": "パースに 何が ありますか。",
          "hint": "Nhìn tranh (れんしゅう 6/4): Ở Perth có gì? (con sông lớn)",
          "example": "パースに おおきい かわが あります。",
          "romaji": {
            "question": "Paasu ni nani ga arimasu ka.",
            "example": "Paasu ni ookii kawa ga arimasu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_9.png",
        "alt": "Tranh Bài 4 (れんしゅう 6/4): Sông lớn ở Perth"
      }
    },
    {
      "no": 72,
      "questions": [
        {
          "no": 1,
          "question": "〜さんの まちに 何が ありますか。",
          "hint": "Nhìn tranh (れんしゅう 6/5): Ở thành phố của bạn có gì? (lâu đài lớn)",
          "example": "わたしの まちに おおきい おしろが あります。",
          "romaji": {
            "question": "~-san no machi ni nani ga arimasu ka.",
            "example": "Watashi no machi ni ookii oshiro ga arimasu."
          }
        }
      ],
      "image": {
        "src": "assets/speaking/l4_renshu_10.png",
        "alt": "Tranh Bài 4 (れんしゅう 6/5): Lâu đài lớn"
      }
    }
  ],
  "counts": {
    "structure": 10,
    "tips": 6,
    "reading": 35,
    "readingWithAudio": 10,
    "talkingWithoutPictures": 68,
    "pictureGroups": 72,
    "pictureGroupsWithImage": 71,
    "talkingWithPicturesQuestions": 135
  }
};
