/* ============================================================
   counting.js — Tab Ôn đếm tiếng Nhật chuyên biệt (6 chặng cốt lõi + Mở rộng)
   1. Số cơ bản (0–10.000+)
   2. Đếm ngày (1–31 ngày • 〜日)
   3. Đếm giờ (1–12h • 〜時 & Khoảng thời gian 〜時間)
   4. Đếm phút (1–50 phút • 〜分)
   5. Đếm tháng (Tháng 1–12 • 〜月 & Khoảng tháng 〜か月)
   6. Đếm まい・さつ・ほん (Đầy đủ 1–10 + 何〜 cho cả 3 lượng từ)
   + Mở rộng (つ・人・歳・階・円)
   Tích hợp 4 chế độ: Bảng học & Loa | Flashcard phản xạ | Luyện gõ Hiragana | Trắc nghiệm
   ============================================================ */

const COUNTING_SECTIONS = [
  {
    id: "numbers",
    shortLabel: "1. Số cơ bản",
    label: "1. Số cơ bản (0 – 10.000+)",
    desc: "Nền tảng ghép mọi loại đếm. Nhớ 3 số có 2 cách đọc (4, 7, 9) và 5 mốc biến âm hàng trăm/nghìn (300, 600, 800, 3.000, 8.000).",
    ruleTip: "Mẹo nhanh: 300 = さんびゃく • 600 = ろっぴゃく • 800 = はっぴゃく • 3.000 = さんぜん • 8.000 = はっせん.",
    groups: [
      {
        title: "Số từ 0 – 10",
        items: [
          { num: "0", jp: "〇 / ゼロ", reading: "れい / ゼロ", note: "Số không" },
          { num: "1", jp: "一", reading: "いち", note: "" },
          { num: "2", jp: "二", reading: "に", note: "" },
          { num: "3", jp: "三", reading: "さん", note: "" },
          { num: "4", jp: "四", reading: "よん / し", note: "Đếm riêng dùng よん", trap: true },
          { num: "5", jp: "五", reading: "ご", note: "" },
          { num: "6", jp: "六", reading: "ろく", note: "" },
          { num: "7", jp: "七", reading: "なな / しち", note: "Đếm riêng dùng なな", trap: true },
          { num: "8", jp: "八", reading: "はち", note: "" },
          { num: "9", jp: "九", reading: "きゅう / く", note: "Đếm riêng dùng きゅう", trap: true },
          { num: "10", jp: "十", reading: "じゅう", note: "" }
        ]
      },
      {
        title: "Số 11 – 19 & Hàng chục (20 – 90)",
        items: [
          { num: "11", jp: "十一", reading: "じゅういち", note: "10 + 1" },
          { num: "12", jp: "十二", reading: "じゅうに", note: "10 + 2" },
          { num: "14", jp: "十四", reading: "じゅうよん", note: "Ưu tiên よん" },
          { num: "17", jp: "十七", reading: "じゅうなな", note: "Ưu tiên なな" },
          { num: "19", jp: "十九", reading: "じゅうきゅう", note: "Ưu tiên きゅう" },
          { num: "20", jp: "二十", reading: "にじゅう", note: "" },
          { num: "30", jp: "三十", reading: "さんじゅう", note: "" },
          { num: "40", jp: "四十", reading: "よんじゅう", note: "Không đọc しじゅう", trap: true },
          { num: "50", jp: "五十", reading: "ごじゅう", note: "" },
          { num: "60", jp: "六十", reading: "ろくじゅう", note: "" },
          { num: "70", jp: "七十", reading: "ななじゅう", note: "Không đọc しちじゅう", trap: true },
          { num: "80", jp: "八十", reading: "はちじゅう", note: "" },
          { num: "90", jp: "九十", reading: "きゅうじゅう", note: "Không đọc くじゅう", trap: true }
        ]
      },
      {
        title: "Hàng trăm (百: 100 – 900) — Bẫy 300, 600, 800",
        items: [
          { num: "100", jp: "百", reading: "ひゃく", note: "Không đọc いちひゃく" },
          { num: "200", jp: "二百", reading: "にひゃく", note: "" },
          { num: "300", jp: "三百", reading: "さんびゃく", note: "Biến âm: びゃく", trap: true },
          { num: "400", jp: "四百", reading: "よんひゃく", note: "" },
          { num: "500", jp: "五百", reading: "ごひゃく", note: "" },
          { num: "600", jp: "六百", reading: "ろっぴゃく", note: "Biến âm: っぴゃく", trap: true },
          { num: "700", jp: "七百", reading: "ななひゃく", note: "" },
          { num: "800", jp: "八百", reading: "はっぴゃく", note: "Biến âm: っぴゃく", trap: true },
          { num: "900", jp: "九百", reading: "きゅうひゃく", note: "" }
        ]
      },
      {
        title: "Hàng nghìn (千: 1.000 – 9.000) & Vạn (万) — Bẫy 3.000, 8.000",
        items: [
          { num: "1.000", jp: "千", reading: "せん", note: "Đứng riêng không đọc いっせん" },
          { num: "2.000", jp: "二千", reading: "にせん", note: "" },
          { num: "3.000", jp: "三千", reading: "さんぜん", note: "Biến âm: ぜん", trap: true },
          { num: "4.000", jp: "四千", reading: "よんせん", note: "" },
          { num: "5.000", jp: "五千", reading: "ごせん", note: "" },
          { num: "6.000", jp: "六千", reading: "ろくせん", note: "" },
          { num: "7.000", jp: "七千", reading: "ななせん", note: "" },
          { num: "8.000", jp: "八千", reading: "はっせん", note: "Biến âm: っせん", trap: true },
          { num: "9.000", jp: "九千", reading: "きゅうせん", note: "" },
          { num: "10.000", jp: "一万", reading: "いちまん", note: "1 vạn = 10 nghìn" },
          { num: "100.000", jp: "十万", reading: "じゅうまん", note: "10 vạn" }
        ]
      }
    ]
  },
  {
    id: "days",
    shortLabel: "2. Đếm ngày",
    label: "2. Đếm ngày trong tháng (1 – 31 ngày • 〜日)",
    desc: "Bắt buộc thuộc lòng mùng 1–10 và 3 mốc bẫy cực hay thi: ngày 14 (じゅうよっか), ngày 20 (はつか), ngày 24 (にじゅうよっか).",
    ruleTip: "Phân biệt: 一日 = ついたち (ngày mùng 1) ≠ いちにち (khoảng 1 ngày). Chú ý ngày 4 よっか (âm ngắt) ≠ ngày 8 ようか (trường âm).",
    groups: [
      {
        title: "Ngày 1 – 10 (Đọc đặc biệt — bắt buộc thuộc 100%)",
        items: [
          { num: "Ngày 1", jp: "一日", reading: "ついたち", note: "Khoảng 1 ngày là いちにち", trap: true },
          { num: "Ngày 2", jp: "二日", reading: "ふつか", note: "2 ngày cũng là ふつか", trap: true },
          { num: "Ngày 3", jp: "三日", reading: "みっか", note: "Âm ngắt っ", trap: true },
          { num: "Ngày 4", jp: "四日", reading: "よっか", note: "BẪY: Âm ngắt よっか", trap: true },
          { num: "Ngày 5", jp: "五日", reading: "いつか", note: "Ra trong Reading #1 (4月5日)", trap: true },
          { num: "Ngày 6", jp: "六日", reading: "むいか", note: "", trap: true },
          { num: "Ngày 7", jp: "七日", reading: "なのか", note: "", trap: true },
          { num: "Ngày 8", jp: "八日", reading: "ようか", note: "BẪY: Trường âm ようか", trap: true },
          { num: "Ngày 9", jp: "九日", reading: "ここのか", note: "", trap: true },
          { num: "Ngày 10", jp: "十日", reading: "とおか", note: "Trường âm とお", trap: true }
        ]
      },
      {
        title: "Ngày 11 – 20 (Chú ý bẫy ngày 14, 17, 19 và đặc biệt ngày 20)",
        items: [
          { num: "Ngày 11", jp: "十一日", reading: "じゅういちにち", note: "Từ 11 theo quy tắc + にち" },
          { num: "Ngày 12", jp: "十二日", reading: "じゅうににち", note: "" },
          { num: "Ngày 13", jp: "十三日", reading: "じゅうさんにち", note: "" },
          { num: "Ngày 14", jp: "十四日", reading: "じゅうよっか", note: "BẪY: Đuôi よっか", trap: true },
          { num: "Ngày 15", jp: "十五日", reading: "じゅうごにち", note: "" },
          { num: "Ngày 16", jp: "十六日", reading: "じゅうろくにち", note: "" },
          { num: "Ngày 17", jp: "十七日", reading: "じゅうしちにち / じゅうななにち", note: "Thường đọc しちにち" },
          { num: "Ngày 18", jp: "十八日", reading: "じゅうはちにち", note: "" },
          { num: "Ngày 19", jp: "十九日", reading: "じゅうくにち", note: "Đọc くにち", trap: true },
          { num: "Ngày 20", jp: "二十日", reading: "はつか", note: "BẪY CỰC MẠNH: はつか (≠ はたち 20 tuổi)", trap: true }
        ]
      },
      {
        title: "Ngày 21 – 31 & Câu hỏi (Chú ý bẫy ngày 24, 29)",
        items: [
          { num: "Ngày 21", jp: "二十一日", reading: "にじゅういちにち", note: "" },
          { num: "Ngày 22", jp: "二十二日", reading: "にじゅうににち", note: "" },
          { num: "Ngày 23", jp: "二十三日", reading: "にじゅうさんにち", note: "" },
          { num: "Ngày 24", jp: "二十四日", reading: "にじゅうよっか", note: "BẪY: Đuôi よっか", trap: true },
          { num: "Ngày 25", jp: "二十五日", reading: "にじゅうごにち", note: "" },
          { num: "Ngày 26", jp: "二十六日", reading: "にじゅうろくにち", note: "" },
          { num: "Ngày 27", jp: "二十七日", reading: "にじゅうしちにち / にじゅうななにち", note: "" },
          { num: "Ngày 28", jp: "二十八日", reading: "にじゅうはちにち", note: "" },
          { num: "Ngày 29", jp: "二十九日", reading: "にじゅうくにち", note: "Đọc くにち", trap: true },
          { num: "Ngày 30", jp: "三十日", reading: "さんじゅうにち", note: "" },
          { num: "Ngày 31", jp: "三十一日", reading: "さんじゅういちにち", note: "" },
          { num: "Ngày mấy?", jp: "何日", reading: "なんにち", note: "Hỏi ngày hoặc bao nhiêu ngày" }
        ]
      }
    ]
  },
  {
    id: "hours",
    shortLabel: "3. Đếm giờ",
    label: "3. Đếm giờ (〜時) & Khoảng tiếng (〜時間)",
    desc: "Ra cực dày trong đề Speaking Q&A (AからBまで〜どのくらいですか) và Reading. Nhớ 3 số bẫy: 4 = よ, 7 = しち, 9 = く.",
    ruleTip: "Mẹo nhanh: Giờ (時) và Khoảng tiếng (時間) dùng chung 3 bẫy 4=よ (よじ/よじかん), 7=しち (しちじ/しちじかん), 9=く (くじ/くじかん).",
    groups: [
      {
        title: "Mốc giờ (1h – 12h • 〜時 - じ)",
        items: [
          { num: "1 giờ", jp: "一時", reading: "いちじ", note: "" },
          { num: "2 giờ", jp: "二時", reading: "にじ", note: "" },
          { num: "3 giờ", jp: "三時", reading: "さんじ", note: "" },
          { num: "4 giờ", jp: "四時", reading: "よじ", note: "BẪY: Cấm đọc よんじ / しじ", trap: true },
          { num: "5 giờ", jp: "五時", reading: "ごじ", note: "" },
          { num: "6 giờ", jp: "六時", reading: "ろくじ", note: "" },
          { num: "7 giờ", jp: "七時", reading: "しちじ", note: "BẪY: Đọc chuẩn しちじ", trap: true },
          { num: "8 giờ", jp: "八時", reading: "はちじ", note: "" },
          { num: "9 giờ", jp: "九時", reading: "くじ", note: "BẪY: Cấm đọc きゅうじ", trap: true },
          { num: "10 giờ", jp: "十時", reading: "じゅうじ", note: "" },
          { num: "11 giờ", jp: "十一時", reading: "じゅういちじ", note: "" },
          { num: "12 giờ", jp: "十二時", reading: "じゅうにじ", note: "" },
          { num: "Rưỡi", jp: "〜時半", reading: "じはん", note: "Vd: 5時半 = ごじはん" },
          { num: "Mấy giờ?", jp: "何時", reading: "なんじ", note: "" }
        ]
      },
      {
        title: "Khoảng thời gian theo tiếng (〜時間 - じかん • Bài 4 Speaking)",
        items: [
          { num: "1 tiếng", jp: "一時間", reading: "いちじかん", note: "" },
          { num: "1 tiếng rưỡi", jp: "一時間半", reading: "いちじかんはん", note: "" },
          { num: "2 tiếng", jp: "二時間", reading: "にじかん", note: "" },
          { num: "2 tiếng rưỡi", jp: "二時間半", reading: "にじかんはん", note: "" },
          { num: "3 tiếng", jp: "三時間", reading: "さんじかん", note: "" },
          { num: "4 tiếng", jp: "四時間", reading: "よじかん", note: "BẪY: よじかん (không よんじかん)", trap: true },
          { num: "6 tiếng rưỡi", jp: "六時間半", reading: "ろくじかんはん", note: "Ra trong Tranh Speaking P#7" },
          { num: "7 tiếng", jp: "七時間", reading: "しちじかん / ななじかん", note: "", trap: true },
          { num: "9 tiếng", jp: "九時間", reading: "くじかん", note: "BẪY: くじかん", trap: true },
          { num: "12 tiếng", jp: "十二時間", reading: "じゅうにじかん", note: "Ra trong Reading #13" },
          { num: "24 tiếng", jp: "二十四時間", reading: "にじゅうよじかん", note: "Ra trong Tranh Speaking P#5", trap: true },
          { num: "Mấy tiếng?", jp: "何時間", reading: "なんじかん", note: "Hoặc どのくらい (Bao lâu)" }
        ]
      }
    ]
  },
  {
    id: "minutes",
    shortLabel: "4. Đếm phút",
    label: "4. Đếm phút (〜分 - ふん / ぷん)",
    desc: "Chia đúng 2 nhóm ふん và ぷん theo chữ số hàng đơn vị. Nắm 1 quy tắc là đọc chuẩn từ 1 đến 59 phút.",
    ruleTip: "Quy tắc vàng: Số kết thúc 1, 3, 4, 6, 8, 10 → ぷん (1=いっ, 6=ろっ, 8=はっ, 10=じゅっ) • Số kết thúc 2, 5, 7, 9 → ふん.",
    groups: [
      {
        title: "Từ 1 – 10 phút (Nền tảng — chú ý 6 mốc biến âm ぷん)",
        items: [
          { num: "1 phút", jp: "一分", reading: "いっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "2 phút", jp: "二分", reading: "にふん", note: "Đuôi ふん" },
          { num: "3 phút", jp: "三分", reading: "さんぷん", note: "Biến âm: ぷん", trap: true },
          { num: "4 phút", jp: "四分", reading: "よんぷん", note: "Biến âm: ぷん", trap: true },
          { num: "5 phút", jp: "五分", reading: "ごふん", note: "Đuôi ふん" },
          { num: "6 phút", jp: "六分", reading: "ろっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "7 phút", jp: "七分", reading: "ななふん", note: "Đuôi ふん" },
          { num: "8 phút", jp: "八分", reading: "はっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "9 phút", jp: "九分", reading: "きゅうふん", note: "Đuôi ふん" },
          { num: "10 phút", jp: "十分", reading: "じゅっぷん / じっぷん", note: "Biến âm: っぷん", trap: true }
        ]
      },
      {
        title: "Các mốc phút hay dùng (15 – 50 phút) & Câu hỏi",
        items: [
          { num: "11 phút", jp: "十一分", reading: "じゅういっぷん", note: "Đuôi 1 → いっぷん", trap: true },
          { num: "15 phút", jp: "十五分", reading: "じゅうごふん", note: "Đuôi 5 → ごふん" },
          { num: "20 phút", jp: "二十分", reading: "にじゅっぷん / にじっぷん", note: "Đuôi 0 → じゅっぷん", trap: true },
          { num: "25 phút", jp: "二十五分", reading: "にじゅうごふん", note: "" },
          { num: "30 phút", jp: "三十分", reading: "さんじゅっぷん / はん", note: "Hoặc 半 (はん)", trap: true },
          { num: "40 phút", jp: "四十分", reading: "よんじゅっぷん", note: "Đuôi 0 → じゅっぷん", trap: true },
          { num: "45 phút", jp: "四十五分", reading: "よんじゅうごふん", note: "" },
          { num: "50 phút", jp: "五十分", reading: "ごじゅっぷん", note: "Đuôi 0 → じゅっぷん", trap: true },
          { num: "Mấy phút?", jp: "何分", reading: "なんぷん", note: "BẪY: なんぷん (không なんふん)", trap: true }
        ]
      }
    ]
  },
  {
    id: "months",
    shortLabel: "5. Đếm tháng",
    label: "5. Đếm tháng trong năm (〜月) & Khoảng tháng (〜か月)",
    desc: "Phân biệt rõ Tháng thứ mấy trong năm (〜月: がつ) và Khoảng bao nhiêu tháng (〜か月: かげつ — Bài 4).",
    ruleTip: "Tháng trong năm nhớ 3 bẫy: Tháng 4 = しがつ • Tháng 7 = しちがつ • Tháng 9 = くがつ. Khoảng tháng nhớ bẫy 1=いっかげつ, 6=ろっかげつ, 10=じゅっかげつ.",
    groups: [
      {
        title: "12 Tháng trong năm (〜月 - がつ)",
        items: [
          { num: "Tháng 1", jp: "一月", reading: "いちがつ", note: "" },
          { num: "Tháng 2", jp: "二月", reading: "にがつ", note: "" },
          { num: "Tháng 3", jp: "三月", reading: "さんがつ", note: "" },
          { num: "Tháng 4", jp: "四月", reading: "しがつ", note: "BẪY: Cấm đọc よんがつ", trap: true },
          { num: "Tháng 5", jp: "五月", reading: "ごがつ", note: "" },
          { num: "Tháng 6", jp: "六月", reading: "ろくがつ", note: "" },
          { num: "Tháng 7", jp: "七月", reading: "しちがつ", note: "BẪY: Cấm đọc なながつ", trap: true },
          { num: "Tháng 8", jp: "八月", reading: "はちがつ", note: "" },
          { num: "Tháng 9", jp: "九月", reading: "くがつ", note: "BẪY: Cấm đọc きゅうがつ", trap: true },
          { num: "Tháng 10", jp: "十月", reading: "じゅうがつ", note: "" },
          { num: "Tháng 11", jp: "十一月", reading: "じゅういちがつ", note: "" },
          { num: "Tháng 12", jp: "十二月", reading: "じゅうにがつ", note: "" },
          { num: "Tháng mấy?", jp: "何月", reading: "なんがつ", note: "何月がいちばんあついですか" }
        ]
      },
      {
        title: "Khoảng thời gian theo tháng (〜か月 - かげつ • Bài 4)",
        items: [
          { num: "1 tháng", jp: "一か月", reading: "いっかげつ", note: "Biến âm: いっかげつ", trap: true },
          { num: "2 tháng", jp: "二か月", reading: "にかげつ", note: "" },
          { num: "3 tháng", jp: "三か月", reading: "さんかげつ", note: "" },
          { num: "4 tháng", jp: "四か月", reading: "よんかげつ", note: "" },
          { num: "5 tháng", jp: "五か月", reading: "ごかげつ", note: "" },
          { num: "6 tháng", jp: "六か月", reading: "ろっかげつ", note: "Biến âm: ろっかげつ", trap: true },
          { num: "7 tháng", jp: "七か月", reading: "ななかげつ", note: "" },
          { num: "8 tháng", jp: "八か月", reading: "はちかげつ / はっかげつ", note: "Cả 2 đều dùng được" },
          { num: "9 tháng", jp: "九か月", reading: "きゅうかげつ", note: "" },
          { num: "10 tháng", jp: "十か月", reading: "じゅっかげつ / じっかげつ", note: "Biến âm: じゅっかげつ", trap: true },
          { num: "Mấy tháng?", jp: "何か月", reading: "なんかげつ", note: "Phân biệt với 何月 (なんがつ)" }
        ]
      }
    ]
  },
  {
    id: "mai_satsu_hon",
    shortLabel: "6. まい・さつ・ほん",
    label: "6. Trợ số từ cốt lõi Bài 6: まい • さつ • ほん",
    desc: "3 lượng từ ra dày nhất trong Speaking tranh (P#34–39) và đề FE Bài 6: 枚 (vật mỏng), 冊 (sách/vở), 本 (vật thon dài).",
    ruleTip: "まい: KHÔNG biến âm • さつ: biến âm ở 1 (いっ), 8 (はっ), 10 (じゅっ) • ほん: 1/6/8/10 → っぽん, 3 & 何 → ぼん (さんぼん / なんぼん).",
    groups: [
      {
        title: "① 〜枚 (まい) — Vật mỏng, phẳng: vé, tem, bản đồ, bưu thiếp, báo, áo",
        items: [
          { num: "1 tờ/vé", jp: "一枚", reading: "いちまい", note: "Không biến âm" },
          { num: "2 tờ/vé", jp: "二枚", reading: "にまい", note: "" },
          { num: "3 tờ/vé", jp: "三枚", reading: "さんまい", note: "" },
          { num: "4 tờ/vé", jp: "四枚", reading: "よんまい", note: "Dùng よん" },
          { num: "5 tờ/vé", jp: "五枚", reading: "ごまい", note: "" },
          { num: "6 tờ/vé", jp: "六枚", reading: "ろくまい", note: "" },
          { num: "7 tờ/vé", jp: "七枚", reading: "ななまい", note: "Dùng なな" },
          { num: "8 tờ/vé", jp: "八枚", reading: "はちまい", note: "" },
          { num: "9 tờ/vé", jp: "九枚", reading: "きゅうまい", note: "Dùng きゅう" },
          { num: "10 tờ/vé", jp: "十枚", reading: "じゅうまい", note: "" },
          { num: "Mấy tờ/vé?", jp: "何枚", reading: "なんまい", note: "チケットが何枚ありますか" }
        ]
      },
      {
        title: "② 〜冊 (さつ) — Sách, vở, từ điển, tạp chí (Bẫy 1, 8, 10)",
        items: [
          { num: "1 quyển", jp: "一冊", reading: "いっさつ", note: "BẪY: いっさつ (âm ngắt っ)", trap: true },
          { num: "2 quyển", jp: "二冊", reading: "にさつ", note: "" },
          { num: "3 quyển", jp: "三冊", reading: "さんさつ", note: "" },
          { num: "4 quyển", jp: "四冊", reading: "よんさつ", note: "" },
          { num: "5 quyển", jp: "五冊", reading: "ごさつ", note: "" },
          { num: "6 quyển", jp: "六冊", reading: "ろくさつ", note: "" },
          { num: "7 quyển", jp: "七冊", reading: "ななさつ", note: "" },
          { num: "8 quyển", jp: "八冊", reading: "はっさつ", note: "BẪY: はっさつ (âm ngắt っ)", trap: true },
          { num: "9 quyển", jp: "九冊", reading: "きゅうさつ", note: "" },
          { num: "10 quyển", jp: "十冊", reading: "じゅっさつ / じっさつ", note: "BẪY: じゅっさつ", trap: true },
          { num: "Mấy quyển?", jp: "何冊", reading: "なんさつ", note: "本が何冊ありますか" }
        ]
      },
      {
        title: "③ 〜本 (ほん/ぼん/ぽん) — Vật thon dài: bút, ô, chai nước, cây (Bẫy 1, 3, 6, 8, 10, 何)",
        items: [
          { num: "1 cây/chai", jp: "一本", reading: "いっぽん", note: "BẪY: っぽん", trap: true },
          { num: "2 cây/chai", jp: "二本", reading: "にほん", note: "" },
          { num: "3 cây/chai", jp: "三本", reading: "さんぼん", note: "BẪY: ぼん (âm đục)", trap: true },
          { num: "4 cây/chai", jp: "四本", reading: "よんほん", note: "" },
          { num: "5 cây/chai", jp: "五本", reading: "ごほん", note: "" },
          { num: "6 cây/chai", jp: "六本", reading: "ろっぽん", note: "BẪY: っぽん", trap: true },
          { num: "7 cây/chai", jp: "七本", reading: "ななほん", note: "" },
          { num: "8 cây/chai", jp: "八本", reading: "はっぽん", note: "BẪY: っぽん", trap: true },
          { num: "9 cây/chai", jp: "九本", reading: "きゅうほん", note: "" },
          { num: "10 cây/chai", jp: "十本", reading: "じゅっぽん / じっぽん", note: "BẪY: っぽん", trap: true },
          { num: "Mấy cây?", jp: "何本", reading: "なんぼん", note: "BẪY: なんぼん (âm đục)", trap: true }
        ]
      }
    ]
  },
  {
    id: "extra",
    shortLabel: "Mở rộng",
    label: "Mở rộng (つ • 人 • 週間 • 歳 • 階 • 円)",
    desc: "Các cách đếm bổ sung xuất hiện rải rác trong Reading và đề thi FE (đồ vật chung 〜つ, người 〜人, tuần, tuổi, tầng, tiền Yên).",
    ruleTip: "Nhớ nhanh: 1 người = ひとり • 2 người = ふたり • 4 người = よにん • 20 tuổi = はたち • Tầng 3 = さんがい.",
    groups: [
      {
        title: "Đếm đồ vật chung (〜つ: 1–10)",
        items: [
          { num: "1 cái", jp: "一つ", reading: "ひとつ", note: "", trap: true },
          { num: "2 cái", jp: "二つ", reading: "ふたつ", note: "", trap: true },
          { num: "3 cái", jp: "三つ", reading: "みっつ", note: "", trap: true },
          { num: "4 cái", jp: "四つ", reading: "よっつ", note: "", trap: true },
          { num: "5 cái", jp: "五つ", reading: "いつつ", note: "" },
          { num: "6 cái", jp: "六つ", reading: "むっつ", note: "", trap: true },
          { num: "7 cái", jp: "七つ", reading: "ななつ", note: "" },
          { num: "8 cái", jp: "八つ", reading: "やっつ", note: "", trap: true },
          { num: "9 cái", jp: "九つ", reading: "ここのつ", note: "" },
          { num: "10 cái", jp: "十", reading: "とお", note: "Không có つ", trap: true },
          { num: "Mấy cái?", jp: "いくつ", reading: "いくつ", note: "" }
        ]
      },
      {
        title: "Đếm người (〜人) & Tuần (〜週間)",
        items: [
          { num: "1 người", jp: "一人", reading: "ひとり", note: "Đặc biệt", trap: true },
          { num: "2 người", jp: "二人", reading: "ふたり", note: "Đặc biệt", trap: true },
          { num: "3 người", jp: "三人", reading: "さんにん", note: "" },
          { num: "4 người", jp: "四人", reading: "よにん", note: "BẪY: よにん", trap: true },
          { num: "5 người", jp: "五人", reading: "ごにん", note: "" },
          { num: "Mấy người?", jp: "何人", reading: "なんにん", note: "" },
          { num: "1 tuần", jp: "一週間", reading: "いっしゅうかん", note: "Biến âm: いっしゅうかん", trap: true },
          { num: "2 tuần", jp: "二週間", reading: "にしゅうかん", note: "" },
          { num: "8 tuần", jp: "八週間", reading: "はっしゅうかん", note: "Biến âm: はっしゅうかん", trap: true }
        ]
      },
      {
        title: "Tuổi (〜歳), Tầng (〜階) & Tiền (〜円)",
        items: [
          { num: "1 tuổi", jp: "一歳", reading: "いっさい", note: "Biến âm: っさい", trap: true },
          { num: "8 tuổi", jp: "八歳", reading: "はっさい", note: "Biến âm: っさい", trap: true },
          { num: "10 tuổi", jp: "十歳", reading: "じゅっさい", note: "Biến âm: っさい", trap: true },
          { num: "20 tuổi", jp: "二十歳", reading: "はたち", note: "BẪY CỰC LỚN: はたち", trap: true },
          { num: "Tầng 1", jp: "一階", reading: "いっかい", note: "Biến âm: っかい", trap: true },
          { num: "Tầng 3", jp: "三階", reading: "さんがい", note: "Biến âm: がい", trap: true },
          { num: "Tầng mấy?", jp: "何階", reading: "なんがい", note: "Biến âm: なんがい", trap: true },
          { num: "4 yên", jp: "四円", reading: "よえん", note: "BẪY: よえん", trap: true }
        ]
      }
    ]
  }
];

const COUNTING_QUIZ_POOL = [
  // 1. Số cơ bản
  { cat: "numbers", q: "Số 「300」 trong tiếng Nhật đọc là gì?", choices: ["さんひゃく", "さんびゃく", "さんぴゃく", "みひゃく"], answer: 1, explain: "300 biến âm thành 三百（さんびゃく）." },
  { cat: "numbers", q: "Số 「600」 và 「800」 đọc là gì?", choices: ["ろくひゃく / はちひゃく", "ろっびゃく / はっびゃく", "ろっぴゃく / はっぴゃく", "ろくぴゃく / はちぴゃく"], answer: 2, explain: "600 là ろっぴゃく, 800 là はっぴゃく." },
  { cat: "numbers", q: "Số 「3.000」 và 「8.000」 đọc là gì?", choices: ["さんせん / はちせん", "さんぜん / はっせん", "さんっせん / はちぜん", "さんぜん / はちぜん"], answer: 1, explain: "3.000 là さんぜん, 8.000 là はっせん." },
  { cat: "numbers", q: "Số 「40」 và 「70」 đọc chuẩn là gì?", choices: ["しじゅう / しちじゅう", "よんじゅう / ななじゅう", "よじゅう / ななじゅう", "よんじゅう / しちじゅう"], answer: 1, explain: "Hàng chục dùng よんじゅう (40), ななじゅう (70), きゅうじゅう (90)." },
  { cat: "numbers", q: "Số 「10.000」 trong tiếng Nhật đọc là gì?", choices: ["じゅうせん", "いちまん", "まん", "いっまん"], answer: 1, explain: "10.000 = 一万（いちまん）— luôn đọc kèm いち phía trước 万." },
  { cat: "numbers", q: "Số 「1.000」 đứng riêng đọc là gì?", choices: ["いちせん", "いっせん", "せん", "ぜん"], answer: 2, explain: "1.000 đứng riêng chỉ đọc là 千（せん）." },

  // 2. Đếm ngày
  { cat: "days", q: "「Ngày mùng 1（一日）」 trong tháng đọc là gì?", choices: ["いちにち", "ついたち", "ひとひ", "いっか"], answer: 1, explain: "Ngày mùng 1 là ついたち (phân biệt với khoảng 1 ngày là いちにち)." },
  { cat: "days", q: "「Ngày 3（三日）」 đọc là gì?", choices: ["さんにち", "みか", "みっか", "ふつか"], answer: 2, explain: "Ngày 3 có âm ngắt: 三日（みっか）." },
  { cat: "days", q: "「Ngày 4（四日）」 đọc là gì?", choices: ["よんにち", "しにち", "よっか", "ようか"], answer: 2, explain: "Ngày 4 là 四日（よっか — âm ngắt っ）, đừng nhầm với ngày 8 ようか." },
  { cat: "days", q: "「Ngày 5（五日）」 đọc là gì?", choices: ["ごにち", "いつか", "いっか", "いつつ"], answer: 1, explain: "Ngày 5 là 五日（いつか）." },
  { cat: "days", q: "「Ngày 6（六日）」 và 「Ngày 7（七日）」 đọc là gì?", choices: ["むっか / なのか", "むいか / なのか", "ろっか / しちか", "むいか / なぬか"], answer: 1, explain: "Ngày 6 là むいか, ngày 7 là なのか." },
  { cat: "days", q: "「Ngày 8（八日）」 đọc là gì?", choices: ["はちにち", "ようか", "よっか", "やっか"], answer: 1, explain: "Ngày 8 đọc có trường âm là 八日（ようか）." },
  { cat: "days", q: "「Ngày 9（九日）」 và 「Ngày 10（十日）」 đọc là gì?", choices: ["ここのか / とおか", "くにち / じゅうにち", "ここのか / じゅうか", "ここのつ / とお"], answer: 0, explain: "Ngày 9 là ここのか, ngày 10 là とおか." },
  { cat: "days", q: "「Ngày 14（十四日）」 đọc là gì?", choices: ["じゅうよんにち", "じゅうしにち", "じゅうよっか", "じゅうようか"], answer: 2, explain: "Ngày 14 là 十四日（じゅうよっか）." },
  { cat: "days", q: "「Ngày 20（二十日）」 đọc là gì?", choices: ["にじゅうにち", "はつか", "ふつか", "はたち"], answer: 1, explain: "Ngày 20 đọc là 二十日（はつか）. Đừng nhầm với 20 tuổi はたち!" },
  { cat: "days", q: "「Ngày 24（二十四日）」 đọc là gì?", choices: ["にじゅうよんにち", "にじゅうよっか", "にじゅうようか", "にじゅうしにち"], answer: 1, explain: "Ngày 24 giữ đuôi よっか: 二十四日（にじゅうよっか）." },

  // 3. Đếm giờ
  { cat: "hours", q: "「4 giờ（四時）」 đọc là gì?", choices: ["よじ", "よんじ", "しじ", "しちじ"], answer: 0, explain: "4 giờ là trường hợp đặc biệt: 四時（よじ）." },
  { cat: "hours", q: "「7 giờ（七時）」 đọc chuẩn là gì?", choices: ["ななじ", "しちじ", "しじ", "くじ"], answer: 1, explain: "7 giờ đọc chuẩn là 七時（しちじ）." },
  { cat: "hours", q: "「9 giờ（九時）」 đọc là gì?", choices: ["きゅうじ", "ここのじ", "くじ", "きゅじ"], answer: 2, explain: "9 giờ đọc chuẩn là 九時（くじ）." },
  { cat: "hours", q: "「4 tiếng（四時間）」 đọc là gì?", choices: ["よんじかん", "よじかん", "しじかん", "よっじかん"], answer: 1, explain: "Khoảng 4 tiếng đọc là 四時間（よじかん）." },
  { cat: "hours", q: "「9 tiếng（九時間）」 đọc là gì?", choices: ["きゅうじかん", "くじかん", "ここのじかん", "くうじかん"], answer: 1, explain: "Khoảng 9 tiếng đọc là 九時間（くじかん）." },
  { cat: "hours", q: "「24 tiếng（二十四時間）」 trong tranh Speaking đọc là gì?", choices: ["にじゅうよんじかん", "にじゅうよじかん", "にじゅうしじかん", "はつかじかん"], answer: 1, explain: "Số 24 kết thúc bằng 4 giờ → にじゅうよじかん." },
  { cat: "hours", q: "「2 tiếng rưỡi（二時間半）」 đọc là gì?", choices: ["にじはん", "にじかんはん", "にじゅうはん", "ふたじかんはん"], answer: 1, explain: "にじはん là '2 giờ rưỡi' (mốc giờ), còn '2 tiếng rưỡi' (khoảng thời gian) là にじかんはん." },

  // 4. Đếm phút
  { cat: "minutes", q: "「1 phút（一分）」 đọc là gì?", choices: ["いちふん", "いっぷん", "いちぷん", "ひとふん"], answer: 1, explain: "1 phút biến âm thành 一分（いっぷん）." },
  { cat: "minutes", q: "「3 phút（三分）」 đọc là gì?", choices: ["さんふん", "さんぷん", "さんっぷん", "さんぶん"], answer: 1, explain: "3 phút là 三分（さんぷん）." },
  { cat: "minutes", q: "「4 phút（四分）」 đọc là gì?", choices: ["よんふん", "よふん", "よんぷん", "しぷん"], answer: 2, explain: "4 phút là 四分（よんぷん）." },
  { cat: "minutes", q: "「6 phút（六分）」 và 「8 phút（八分）」 đọc là gì?", choices: ["ろくふん / はちふん", "ろっぷん / はっぷん", "ろくぷん / はちぷん", "ろっふん / はっふん"], answer: 1, explain: "6 phút là ろっぷん, 8 phút là はっぷん." },
  { cat: "minutes", q: "「10 phút（十分）」 đọc là gì?", choices: ["じゅうふん", "じゅっぷん", "じゅうぶん", "とおふん"], answer: 1, explain: "10 phút biến âm thành じゅっぷん (hoặc じっぷん)." },
  { cat: "minutes", q: "「15 phút（十五分）」 đọc là gì?", choices: ["じゅうごぷん", "じゅうごふん", "じゅっごふん", "じゅうごっぷん"], answer: 1, explain: "Số đuôi 5 dùng ふん: じゅうごふん." },
  { cat: "minutes", q: "「Mấy phút?（何分）」 đọc là gì?", choices: ["なんふん", "なんぷん", "なにふん", "なにぷん"], answer: 1, explain: "何分 đọc chuẩn là なんぷん." },

  // 5. Đếm tháng
  { cat: "months", q: "「Tháng 4（四月）」 đọc là gì?", choices: ["よんがつ", "しがつ", "よがつ", "しちがつ"], answer: 1, explain: "Tháng 4 đọc là 四月（しがつ）." },
  { cat: "months", q: "「Tháng 7（七月）」 đọc là gì?", choices: ["なながつ", "しちがつ", "しがつ", "ななげつ"], answer: 1, explain: "Tháng 7 đọc là 七月（しちがつ）." },
  { cat: "months", q: "「Tháng 9（九月）」 đọc là gì?", choices: ["きゅうがつ", "くがつ", "ここのがつ", "きゅがつ"], answer: 1, explain: "Tháng 9 đọc là 九月（くがつ）." },
  { cat: "months", q: "「Khoảng 1 tháng（一か月）」 đọc là gì?", choices: ["いちがつ", "いっかげつ", "いちかげつ", "ついたち"], answer: 1, explain: "Khoảng 1 tháng là 一か月（いっかげつ）, khác với tháng 1 là 一月（いちがつ）." },
  { cat: "months", q: "「Khoảng 6 tháng（六か月）」 và 「10 tháng（十か月）」 đọc là gì?", choices: ["ろくかげつ / じゅうかげつ", "ろっかげつ / じゅっかげつ", "ろっがつ / じゅっがつ", "むいかげつ / とおかげつ"], answer: 1, explain: "6 tháng là ろっかげつ, 10 tháng là じゅっかげつ." },
  { cat: "months", q: "「Tháng mấy?（何月）」 đọc là gì?", choices: ["なんげつ", "なんがつ", "なんかげつ", "なにがつ"], answer: 1, explain: "Tháng mấy trong năm là 何月（なんがつ）; còn なんかげつ là 'mấy tháng'." },

  // 6. まい・さつ・ほん
  { cat: "mai_satsu_hon", q: "Vé xem phim 「2枚」 và 「4枚」 đọc là gì?", choices: ["にまい / よんまい", "ふたまい / よまい", "にまい / しまい", "にぼん / よんぼん"], answer: 0, explain: "〜枚（まい） không biến âm: にまい, よんまい." },
  { cat: "mai_satsu_hon", q: "「Mấy tờ/vé?（何枚）」 đọc là gì?", choices: ["なにまい", "なんまい", "なんばい", "なんぱい"], answer: 1, explain: "何枚 đọc là なんまい (チケットが何枚ありますか)." },
  { cat: "mai_satsu_hon", q: "Đếm 「1 quyển sách（一冊）」 đọc là gì?", choices: ["いちさつ", "いっさつ", "ひとつさつ", "いっさい"], answer: 1, explain: "一冊 biến âm thành いっさつ." },
  { cat: "mai_satsu_hon", q: "Đếm 「8 quyển（八冊）」 và 「10 quyển（十冊）」 đọc là gì?", choices: ["はちさつ / じゅうさつ", "はっさつ / じゅっさつ", "はっざつ / じゅっざつ", "はちざつ / じゅうざつ"], answer: 1, explain: "〜冊 biến âm ở 1, 8, 10: いっさつ, はっさつ, じゅっさつ." },
  { cat: "mai_satsu_hon", q: "Đếm 「3 quyển sách（三冊）」 đọc là gì?", choices: ["さんざつ", "さんさつ", "さんっさつ", "みっさつ"], answer: 1, explain: "三冊 KHÔNG biến âm: さんさつ (đừng nhầm với 三本 さんぼん!)." },
  { cat: "mai_satsu_hon", q: "Đếm 「1 cây bút（一本）」 đọc là gì?", choices: ["いちほん", "いっほん", "いっぽん", "いちぼん"], answer: 2, explain: "一本 đọc là いっぽん." },
  { cat: "mai_satsu_hon", q: "Đếm 「3 cây bút / chai nước（三本）」 đọc là gì?", choices: ["さんほん", "さんぽん", "さんぼん", "みっほん"], answer: 2, explain: "三本 biến âm ほん → ぼん: さんぼん." },
  { cat: "mai_satsu_hon", q: "Đếm 「6 chai（六本）」 và 「8 chai（八本）」 đọc là gì?", choices: ["ろくほん / はちほん", "ろっぽん / はっぽん", "ろっぼん / はっぼん", "ろっほん / はっほん"], answer: 1, explain: "6 và 8 với 本 biến âm thành っぽん: ろっぽん, はっぽん." },
  { cat: "mai_satsu_hon", q: "Đếm 「10 cây（十本）」 đọc là gì?", choices: ["じゅうほん", "じゅっぽん", "じゅっぼん", "とおほん"], answer: 1, explain: "十本 biến âm thành じゅっぽん (hoặc じっぽん)." },
  { cat: "mai_satsu_hon", q: "「Mấy cây / mấy chai?（何本）」 đọc là gì?", choices: ["なんほん", "なんぼん", "なんぽん", "なにほん"], answer: 1, explain: "何本 biến âm thành なんぼん." },

  // Mở rộng
  { cat: "extra", q: "Đếm 「2 người（二人）」 và 「4 người（四人）」 là gì?", choices: ["ににん / よんにん", "ふたり / よにん", "ふたり / よんにん", "ふたつ / よっつ"], answer: 1, explain: "2 người = ふたり, 4 người = よにん." },
  { cat: "extra", q: "Đếm 「20 tuổi（二十歳）」 và 「Tầng 3（三階）」 đọc là gì?", choices: ["はつか / さんかい", "はたち / さんがい", "にじゅっさい / さんかい", "はたち / さんかい"], answer: 1, explain: "20 tuổi là はたち, tầng 3 là さんがい." }
];

/* ---- Persistent State for Counting Practice ---- */
const COUNTING_PROGRESS_KEY = "jpd123_counting_progress_v1";

const countingState = {
  stage: "numbers",      // "numbers" | "days" | "hours" | "minutes" | "months" | "mai_satsu_hon" | "extra"
  mode: "learn",         // "learn" | "flashcard" | "typing" | "quiz"
  onlyTraps: false,
  allSixStages: false,   // mix all 6 core stages in Flashcard / Typing
  retryWrongOnly: false,
  fcQueue: [],
  fcIdx: 0,
  fcFlipped: false,
  typQueue: [],
  typIdx: 0,
  typInput: "",
  typFeedback: null,     // { ok: boolean, user: string, expected: string, item }
  typStreak: 0,
  quizCat: "all",
  knownKeys: new Set(),
  wrongKeys: new Set()
};

function countingLoadProgress() {
  try {
    const raw = localStorage.getItem(COUNTING_PROGRESS_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.knownKeys)) countingState.knownKeys = new Set(saved.knownKeys);
    if (Array.isArray(saved.wrongKeys)) countingState.wrongKeys = new Set(saved.wrongKeys);
  } catch (_) {}
}

function countingSaveProgress() {
  try {
    localStorage.setItem(COUNTING_PROGRESS_KEY, JSON.stringify({
      knownKeys: [...countingState.knownKeys],
      wrongKeys: [...countingState.wrongKeys]
    }));
  } catch (_) {}
}

countingLoadProgress();

function countingIcon(name, size = 14) {
  return typeof svgIcon === "function" ? svgIcon(name, size) : "";
}

function countingEsc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function countingGetDeck(stageId, { onlyTraps = false, allSix = false, retryWrongOnly = false } = {}) {
  const coreIds = ["numbers", "days", "hours", "minutes", "months", "mai_satsu_hon"];
  const targetSecs = allSix
    ? COUNTING_SECTIONS.filter(s => coreIds.includes(s.id))
    : COUNTING_SECTIONS.filter(s => s.id === stageId);
  const deck = [];
  targetSecs.forEach(sec => {
    sec.groups.forEach((g, gi) => {
      g.items.forEach((it, ii) => {
        const key = `${sec.id}:${gi}:${ii}`;
        deck.push({
          key,
          stageId: sec.id,
          stageLabel: sec.shortLabel,
          groupTitle: g.title,
          ...it
        });
      });
    });
  });
  let filtered = deck;
  if (retryWrongOnly) {
    filtered = filtered.filter(c => countingState.wrongKeys.has(c.key));
  } else if (onlyTraps) {
    filtered = filtered.filter(c => !!c.trap);
  }
  return filtered;
}

function countingNormalizeReading(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/[\s　・、。.,!！?？\-ー~〜()（）]/g, ch => (ch === "ー" ? "ー" : ""))
    .replace(/[\u30A1-\u30F6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

function countingCheckTypingAnswer(userInput, item) {
  const normUser = countingNormalizeReading(userInput);
  if (!normUser) return false;
  const accepted = String(item.reading || "")
    .split(/\s*\/\s*/)
    .map(r => countingNormalizeReading(r))
    .filter(Boolean);
  // Also allow katakana-free exact match or jp kanji match for ゼロ / れい
  if (item.jp) {
    String(item.jp).split(/\s*\/\s*/).forEach(p => {
      const np = countingNormalizeReading(p);
      if (np) accepted.push(np);
    });
  }
  return accepted.includes(normUser);
}

function countingShuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function countingResetFlashcardQueue() {
  const deck = countingGetDeck(countingState.stage, {
    onlyTraps: countingState.onlyTraps,
    allSix: countingState.allSixStages,
    retryWrongOnly: countingState.retryWrongOnly
  });
  countingState.fcQueue = countingShuffleArr(deck);
  countingState.fcIdx = 0;
  countingState.fcFlipped = false;
}

function countingResetTypingQueue() {
  const deck = countingGetDeck(countingState.stage, {
    onlyTraps: countingState.onlyTraps,
    allSix: countingState.allSixStages,
    retryWrongOnly: countingState.retryWrongOnly
  });
  countingState.typQueue = countingShuffleArr(deck);
  countingState.typIdx = 0;
  countingState.typInput = "";
  countingState.typFeedback = null;
}

/* ---- Number to Japanese Converter (0 - 99,999) ---- */
function numberToJapanese(n) {
  n = Math.floor(Number(n));
  if (isNaN(n) || n < 0 || n > 99999) return null;
  if (n === 0) return { kanji: "〇", hiragana: "れい / ゼロ" };

  const digits = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
  const kDigits = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  let h = "";
  let k = "";

  const man = Math.floor(n / 10000);
  if (man > 0) {
    h += digits[man] + "まん";
    k += kDigits[man] + "万";
  }
  const sen = Math.floor((n % 10000) / 1000);
  if (sen > 0) {
    if (sen === 1) h += "せん";
    else if (sen === 3) h += "さんぜん";
    else if (sen === 8) h += "はっせん";
    else h += digits[sen] + "せん";
    k += (sen === 1 ? "" : kDigits[sen]) + "千";
  }
  const hyaku = Math.floor((n % 1000) / 100);
  if (hyaku > 0) {
    if (hyaku === 1) h += "ひゃく";
    else if (hyaku === 3) h += "さんびゃく";
    else if (hyaku === 6) h += "ろっぴゃく";
    else if (hyaku === 8) h += "はっぴゃく";
    else h += digits[hyaku] + "ひゃく";
    k += (hyaku === 1 ? "" : kDigits[hyaku]) + "百";
  }
  const ju = Math.floor((n % 100) / 10);
  if (ju > 0) {
    h += (ju === 1 ? "" : digits[ju]) + "じゅう";
    k += (ju === 1 ? "" : kDigits[ju]) + "十";
  }
  const one = n % 10;
  if (one > 0) {
    h += digits[one];
    k += kDigits[one];
  }
  return { kanji: k, hiragana: h };
}

function renderCounting() {
  window.scrollTo({ top: 0, behavior: "instant" });
  if (typeof setActiveNav === "function") setActiveNav("counting");
  const main = document.getElementById("main");
  if (!main) return;

  const sec = COUNTING_SECTIONS.find(s => s.id === countingState.stage) || COUNTING_SECTIONS[0];
  const fullCoreDeck = countingGetDeck(countingState.stage, { allSix: true });
  const knownCoreCount = fullCoreDeck.filter(c => countingState.knownKeys.has(c.key)).length;
  const wrongTotalCount = countingState.wrongKeys.size;
  const pctDone = fullCoreDeck.length ? Math.round((knownCoreCount / fullCoreDeck.length) * 100) : 0;

  if (countingState.mode === "flashcard" && !countingState.fcQueue.length) {
    countingResetFlashcardQueue();
  }
  if (countingState.mode === "typing" && !countingState.typQueue.length) {
    countingResetTypingQueue();
  }

  main.innerHTML = `
    <div class="page">
      <div class="page-header" style="flex-wrap:wrap; gap:12px;">
        <div>
          <h2>Ôn đếm tiếng Nhật — 6 Chặng Cốt Lõi</h2>
          <span class="text-muted">Số cơ bản → Ngày → Giờ → Phút → Tháng → まい・さつ・ほん • Có Flashcard, Luyện gõ Hiragana &amp; Trắc nghiệm</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="badge badge-info">Đã thuộc 6 chặng: ${knownCoreCount}/${fullCoreDeck.length} (${pctDone}%)</span>
          ${wrongTotalCount > 0 ? `<span class="badge badge-warn">Cần ôn lại: ${wrongTotalCount}</span>` : ""}
        </div>
      </div>

      <!-- 6 Core Stages + Extra -->
      <div class="cnt-stage-bar">
        ${COUNTING_SECTIONS.map(s => {
          const sDeck = countingGetDeck(s.id);
          const sKnown = sDeck.filter(c => countingState.knownKeys.has(c.key)).length;
          const isAct = countingState.stage === s.id;
          return `
            <button type="button" class="cnt-stage-btn ${isAct ? "active" : ""}" data-stage="${s.id}">
              <span>${s.shortLabel}</span>
              <span class="cnt-stage-mini">${sKnown}/${sDeck.length}</span>
            </button>
          `;
        }).join("")}
      </div>

      <!-- 4 Study Modes -->
      <div class="cnt-mode-bar">
        <div class="cnt-mode-tabs">
          ${[
            ["learn", "book", "Bảng học & Loa"],
            ["flashcard", "layers", "Flashcard phản xạ"],
            ["typing", "pencil", "Luyện gõ Hiragana"],
            ["quiz", "clipboard", "Trắc nghiệm (48 câu)"]
          ].map(([mId, ic, lbl]) => `
            <button type="button" class="cnt-mode-btn ${countingState.mode === mId ? "active" : ""}" data-mode="${mId}">
              ${countingIcon(ic, 14)}<span>${lbl}</span>
            </button>
          `).join("")}
        </div>
        <div class="cnt-mode-filters">
          ${countingState.mode !== "quiz" ? `
            <label class="cnt-toggle-chip ${countingState.onlyTraps ? "is-on" : ""}">
              <input type="checkbox" id="cntTrapOnlyChk" ${countingState.onlyTraps ? "checked" : ""} />
              <span>Chỉ mốc bẫy</span>
            </label>
          ` : ""}
          ${countingState.mode === "flashcard" || countingState.mode === "typing" ? `
            <label class="cnt-toggle-chip ${countingState.allSixStages ? "is-on" : ""}">
              <input type="checkbox" id="cntAllSixChk" ${countingState.allSixStages ? "checked" : ""} />
              <span>Trộn cả 6 chặng</span>
            </label>
            <button type="button" class="btn btn-xs ${countingState.retryWrongOnly ? "btn-warn" : "btn-secondary"}" id="cntRetryWrongBtn" ${wrongTotalCount === 0 && !countingState.retryWrongOnly ? "disabled" : ""}>
              ${countingIcon("star", 12)}<span>Ôn thẻ sai (${wrongTotalCount})</span>
            </button>
          ` : ""}
        </div>
      </div>

      ${countingState.mode === "learn" ? renderCountingLearnSection(sec) : ""}
      ${countingState.mode === "flashcard" ? renderCountingFlashcardSection(sec) : ""}
      ${countingState.mode === "typing" ? renderCountingTypingSection(sec) : ""}
      ${countingState.mode === "quiz" ? renderCountingQuizSection() : ""}
    </div>
  `;

  bindCountingEvents(sec);
}

function renderCountingLearnSection(sec) {
  return `
    ${sec.id === "numbers" ? `
      <section class="card num-converter-card" style="margin-bottom:14px;">
        <div class="section-head" style="margin-bottom:10px;">
          <h3>Tra cứu nhanh cách đọc số bất kỳ (0 – 99.999)</h3>
          <span class="badge badge-info">Tự xử lý biến âm 300/600/800/3000/8000</span>
        </div>
        <div class="num-converter-row">
          <input type="number" id="numConvInput" class="num-conv-input" min="0" max="99999" value="3680" placeholder="Nhập số bất kỳ (0 - 99999)..." />
          <div class="num-conv-output" id="numConvOutput"></div>
          <button type="button" class="btn btn-primary btn-sm" id="numConvSpeakBtn">${countingIcon("speaker", 14)}<span>Nghe đọc</span></button>
        </div>
        <div class="num-quick-chips">
          ${[4, 7, 9, 14, 40, 70, 300, 600, 800, 3000, 8000, 10000].map(v => `<button type="button" class="btn btn-xs btn-secondary num-quick-btn" data-val="${v}">${v.toLocaleString()}</button>`).join("")}
        </div>
      </section>
    ` : ""}

    <section class="card">
      <div class="section-head">
        <div>
          <h3>${sec.label}</h3>
          <span class="text-muted">${sec.desc}</span>
        </div>
        <span class="trap-legend"><span class="trap-dot"></span> Mốc biến âm / Bẫy hay thi</span>
      </div>
      ${sec.ruleTip ? `<div class="cnt-rule-banner">${countingIcon("sparkles", 14)}<span>${countingEsc(sec.ruleTip)}</span></div>` : ""}
      ${sec.groups.map((g, gi) => {
        const items = countingState.onlyTraps ? g.items.filter(it => !!it.trap) : g.items;
        if (!items.length) return "";
        return `
          <div class="counting-group">
            <h4 class="counting-group-title">${g.title}</h4>
            <div class="counting-grid">
              ${items.map(it => {
                const origIdx = g.items.indexOf(it);
                const key = `${sec.id}:${gi}:${origIdx}`;
                const isKnown = countingState.knownKeys.has(key);
                const isWrong = countingState.wrongKeys.has(key);
                return `
                  <div class="counting-card ${it.trap ? "is-trap" : ""} ${isKnown ? "is-known" : ""} ${isWrong ? "is-wrong-card" : ""}">
                    <div class="counting-top">
                      <span class="counting-num">${countingEsc(it.num)}</span>
                      <div style="display:flex; align-items:center; gap:4px;">
                        ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(it.reading.split(" / ")[0], it.reading.split(" / ")[0]) : ""}
                        <button type="button" class="cnt-known-mini ${isKnown ? "is-on" : ""}" data-key="${key}" title="${isKnown ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}">
                          ${countingIcon("check", 12)}
                        </button>
                      </div>
                    </div>
                    <div class="counting-jp jp">${countingEsc(it.jp)}</div>
                    <div class="counting-reading jp">${countingEsc(it.reading)}</div>
                    ${it.note ? `<div class="counting-note">${countingEsc(it.note)}</div>` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
      <div class="cnt-learn-footer">
        <button type="button" class="btn btn-primary btn-sm" id="cntGoFlashcardBtn">${countingIcon("layers", 14)}<span>Luyện Flashcard chặng này</span></button>
        <button type="button" class="btn btn-secondary btn-sm" id="cntGoTypingBtn">${countingIcon("pencil", 14)}<span>Luyện gõ Hiragana chặng này</span></button>
      </div>
    </section>
  `;
}

function renderCountingFlashcardSection(sec) {
  const q = countingState.fcQueue;
  if (!q.length) {
    return `
      <section class="card cnt-empty-box">
        <h3>Không có thẻ nào trong bộ lọc hiện tại</h3>
        <p class="text-muted">${countingState.retryWrongOnly ? "Bạn đã xử lý xong toàn bộ thẻ sai!" : "Hãy bỏ chọn bộ lọc 'Chỉ mốc bẫy' để ôn đầy đủ."}</p>
        <button type="button" class="btn btn-primary btn-sm" id="cntFcResetAllBtn">${countingIcon("refresh", 14)}<span>Ôn lại từ đầu</span></button>
      </section>
    `;
  }
  const card = q[Math.min(countingState.fcIdx, q.length - 1)];
  const isKnown = countingState.knownKeys.has(card.key);
  const isWrong = countingState.wrongKeys.has(card.key);

  return `
    <section class="card cnt-fc-shell">
      <div class="cnt-fc-head">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="badge badge-info">Thẻ ${countingState.fcIdx + 1}/${q.length}</span>
          <span class="badge" style="background:#f1f5f9; color:#334155;">${countingEsc(card.stageLabel)}</span>
          ${card.trap ? `<span class="badge badge-warn">Mốc bẫy</span>` : ""}
          ${isKnown ? `<span class="badge badge-ok">Đã thuộc</span>` : ""}
          ${isWrong ? `<span class="badge badge-warn">Cần ôn lại</span>` : ""}
        </div>
        <button type="button" class="btn btn-xs btn-secondary" id="cntFcShuffleBtn">${countingIcon("shuffle", 13)}<span>Trộn lại</span></button>
      </div>

      <div class="cnt-fc-card ${countingState.fcFlipped ? "is-flipped" : ""}" id="cntFcCard" role="button" tabindex="0">
        <div class="cnt-fc-group">${countingEsc(card.groupTitle)}</div>
        <div class="cnt-fc-prompt-num">${countingEsc(card.num)}</div>
        <div class="cnt-fc-prompt-jp jp">${countingEsc(card.jp)}</div>

        ${countingState.fcFlipped ? `
          <div class="cnt-fc-answer">
            <div class="cnt-fc-reading jp">${countingEsc(card.reading)}</div>
            ${card.note ? `<div class="cnt-fc-note">${countingEsc(card.note)}</div>` : ""}
            <div style="margin-top:10px;" onclick="event.stopPropagation()">
              ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(card.reading.split(" / ")[0], card.reading.split(" / ")[0]) : ""}
            </div>
          </div>
        ` : `
          <div class="cnt-fc-tap-hint">Nhẩm cách đọc Hiragana rồi bấm vào thẻ (hoặc phím Space) để kiểm tra</div>
        `}
      </div>

      <div class="cnt-fc-actions">
        <button type="button" class="btn btn-sm btn-secondary" id="cntFcPrevBtn" ${countingState.fcIdx <= 0 ? "disabled" : ""}>${countingIcon("arrowLeft", 13)}<span>Trước</span></button>
        ${!countingState.fcFlipped ? `
          <button type="button" class="btn btn-sm btn-primary" id="cntFcFlipBtn">${countingIcon("eye", 13)}<span>Lật đáp án</span></button>
        ` : `
          <button type="button" class="btn btn-sm btn-warn" id="cntFcWrongBtn">${countingIcon("rotateCcw", 13)}<span>Chưa nhớ • Ôn lại</span></button>
          <button type="button" class="btn btn-sm btn-done" id="cntFcKnownBtn">${countingIcon("check", 13)}<span>Đã thuộc • Tiếp</span></button>
        `}
        <button type="button" class="btn btn-sm btn-secondary" id="cntFcNextBtn">${countingIcon("arrowRight", 13)}<span>Bỏ qua</span></button>
      </div>
    </section>
  `;
}

function renderCountingTypingSection(sec) {
  const q = countingState.typQueue;
  if (!q.length) {
    return `
      <section class="card cnt-empty-box">
        <h3>Không có câu nào trong bộ lọc hiện tại</h3>
        <p class="text-muted">${countingState.retryWrongOnly ? "Bạn đã sửa sạch toàn bộ câu sai!" : "Hãy điều chỉnh bộ lọc ở thanh trên."}</p>
        <button type="button" class="btn btn-primary btn-sm" id="cntTypResetAllBtn">${countingIcon("refresh", 14)}<span>Luyện lại từ đầu</span></button>
      </section>
    `;
  }
  const item = q[Math.min(countingState.typIdx, q.length - 1)];
  const fb = countingState.typFeedback;

  return `
    <section class="card cnt-typ-shell">
      <div class="cnt-fc-head">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="badge badge-info">Câu ${countingState.typIdx + 1}/${q.length}</span>
          <span class="badge" style="background:#f1f5f9; color:#334155;">${countingEsc(item.stageLabel)}</span>
          ${item.trap ? `<span class="badge badge-warn">Mốc bẫy</span>` : ""}
          ${countingState.typStreak > 0 ? `<span class="badge badge-ok">Chuỗi đúng: ${countingState.typStreak}</span>` : ""}
        </div>
        <button type="button" class="btn btn-xs btn-secondary" id="cntTypShuffleBtn">${countingIcon("shuffle", 13)}<span>Đổi bộ ngẫu nhiên</span></button>
      </div>

      <div class="cnt-typ-prompt">
        <div class="cnt-fc-group">${countingEsc(item.groupTitle)}</div>
        <div class="cnt-typ-num">${countingEsc(item.num)}</div>
        <div class="cnt-typ-kanji jp">${countingEsc(item.jp)}</div>
      </div>

      <div class="cnt-typ-form">
        <input type="text" id="cntTypInput" class="cnt-typ-input jp" value="${countingEsc(countingState.typInput)}" placeholder="Gõ cách đọc Hiragana (vd: よっか, さんぼん, じゅっぷん) rồi bấm Enter..." autocomplete="off" />
        <button type="button" class="btn btn-primary" id="cntTypSubmitBtn">${fb && fb.ok ? "Câu tiếp" : "Kiểm tra"}</button>
      </div>

      ${fb ? `
        <div class="cnt-typ-fb ${fb.ok ? "is-ok" : "is-wrong"}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong>${fb.ok ? "Chính xác!" : "Chưa đúng — hãy gõ lại đúng để nhớ chắc nhé"}</strong>
            ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(item.reading.split(" / ")[0], item.reading.split(" / ")[0]) : ""}
          </div>
          <div style="margin-top:4px;">
            Đáp án chuẩn: <strong class="jp" style="font-size:1.05rem;">${countingEsc(item.reading)}</strong>
            ${item.note ? `<span class="text-muted"> — ${countingEsc(item.note)}</span>` : ""}
          </div>
        </div>
      ` : ""}

      <div class="cnt-fc-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-xs btn-secondary" id="cntTypSkipBtn"><span>Xem đáp án &amp; qua câu sau</span>${countingIcon("arrowRight", 12)}</button>
      </div>
    </section>
  `;
}

function renderCountingQuizSection() {
  return `
    <section class="card">
      <div class="section-head" style="flex-wrap:wrap; gap:8px;">
        <div>
          <h3>Trắc nghiệm phản xạ 6 chặng đếm (48 câu)</h3>
          <span class="text-muted">Chọn từng chặng hoặc làm đề tổng hợp 15 câu ngẫu nhiên</span>
        </div>
        <div class="btn-row" style="gap:5px; flex-wrap:wrap;">
          ${[
            ["all", "Tất cả (15 câu)"],
            ["numbers", "1. Số cơ bản"],
            ["days", "2. Ngày"],
            ["hours", "3. Giờ"],
            ["minutes", "4. Phút"],
            ["months", "5. Tháng"],
            ["mai_satsu_hon", "6. まい・さつ・ほん"],
            ["extra", "Mở rộng"]
          ].map(([cat, lbl]) => `
            <button type="button" class="btn btn-xs ${countingState.quizCat === cat ? "btn-primary" : "btn-secondary"} counting-qcat-btn" data-cat="${cat}">${lbl}</button>
          `).join("")}
        </div>
      </div>
      <div class="quiz-wrap" id="countingQuizWrap"></div>
    </section>
  `;
}

function initCountingQuiz() {
  function loadQuiz() {
    const pool = countingState.quizCat === "all"
      ? COUNTING_QUIZ_POOL
      : COUNTING_QUIZ_POOL.filter(q => q.cat === countingState.quizCat);
    const qs = countingShuffleArr(pool).slice(0, Math.min(15, pool.length));
    if (typeof buildMCQ === "function") {
      buildMCQ("countingQuizWrap", qs, "counting-quiz", loadQuiz);
    }
  }
  loadQuiz();
  document.querySelectorAll(".counting-qcat-btn").forEach(btn => {
    btn.onclick = () => {
      countingState.quizCat = btn.dataset.cat;
      document.querySelectorAll(".counting-qcat-btn").forEach(b => {
        b.classList.toggle("btn-primary", b.dataset.cat === countingState.quizCat);
        b.classList.toggle("btn-secondary", b.dataset.cat !== countingState.quizCat);
      });
      loadQuiz();
    };
  });
}

function bindCountingEvents(sec) {
  // Stage tabs
  document.querySelectorAll(".cnt-stage-btn").forEach(btn => {
    btn.onclick = () => {
      countingState.stage = btn.dataset.stage;
      countingState.allSixStages = false;
      countingState.retryWrongOnly = false;
      if (countingState.mode === "quiz") countingState.quizCat = countingState.stage;
      countingResetFlashcardQueue();
      countingResetTypingQueue();
      renderCounting();
    };
  });

  // Mode tabs
  document.querySelectorAll(".cnt-mode-btn").forEach(btn => {
    btn.onclick = () => {
      countingState.mode = btn.dataset.mode;
      if (countingState.mode === "flashcard") countingResetFlashcardQueue();
      if (countingState.mode === "typing") countingResetTypingQueue();
      if (countingState.mode === "quiz" && countingState.quizCat === "all") {
        // keep "all" or user choice
      }
      renderCounting();
    };
  });

  // Filters
  const trapChk = document.getElementById("cntTrapOnlyChk");
  if (trapChk) {
    trapChk.onchange = () => {
      countingState.onlyTraps = trapChk.checked;
      countingState.retryWrongOnly = false;
      countingResetFlashcardQueue();
      countingResetTypingQueue();
      renderCounting();
    };
  }
  const allSixChk = document.getElementById("cntAllSixChk");
  if (allSixChk) {
    allSixChk.onchange = () => {
      countingState.allSixStages = allSixChk.checked;
      countingState.retryWrongOnly = false;
      countingResetFlashcardQueue();
      countingResetTypingQueue();
      renderCounting();
    };
  }
  const retryBtn = document.getElementById("cntRetryWrongBtn");
  if (retryBtn) {
    retryBtn.onclick = () => {
      countingState.retryWrongOnly = !countingState.retryWrongOnly;
      if (countingState.retryWrongOnly) countingState.allSixStages = true;
      countingResetFlashcardQueue();
      countingResetTypingQueue();
      renderCounting();
    };
  }

  // Learn mode bindings
  if (countingState.mode === "learn") {
    const inp = document.getElementById("numConvInput");
    const out = document.getElementById("numConvOutput");
    const speakBtn = document.getElementById("numConvSpeakBtn");
    const updateConverter = () => {
      if (!inp || !out || !speakBtn) return;
      const res = numberToJapanese(inp.value);
      if (!res) {
        out.innerHTML = `<span class="text-muted">Nhập số từ 0 đến 99.999</span>`;
        speakBtn.disabled = true;
        return;
      }
      speakBtn.disabled = false;
      out.innerHTML = `<strong class="jp" style="font-size:18px; color:var(--accent);">${res.hiragana}</strong> <span class="jp text-muted">(${res.kanji})</span>`;
      speakBtn.onclick = () => {
        if (typeof playVocabularyAudio === "function") playVocabularyAudio(res.hiragana.split(" / ")[0], res.hiragana.split(" / ")[0], speakBtn);
      };
    };
    if (inp) {
      updateConverter();
      inp.addEventListener("input", updateConverter);
    }
    document.querySelectorAll(".num-quick-btn").forEach(b => {
      b.onclick = () => {
        if (!inp) return;
        inp.value = b.dataset.val;
        updateConverter();
        if (speakBtn) speakBtn.click();
      };
    });
    document.querySelectorAll(".cnt-known-mini").forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.key;
        if (countingState.knownKeys.has(k)) countingState.knownKeys.delete(k);
        else {
          countingState.knownKeys.add(k);
          countingState.wrongKeys.delete(k);
        }
        countingSaveProgress();
        renderCounting();
      };
    });
    const goFc = document.getElementById("cntGoFlashcardBtn");
    if (goFc) goFc.onclick = () => { countingState.mode = "flashcard"; countingState.allSixStages = false; countingResetFlashcardQueue(); renderCounting(); };
    const goTyp = document.getElementById("cntGoTypingBtn");
    if (goTyp) goTyp.onclick = () => { countingState.mode = "typing"; countingState.allSixStages = false; countingResetTypingQueue(); renderCounting(); };
  }

  // Flashcard mode bindings
  if (countingState.mode === "flashcard") {
    const resetAll = document.getElementById("cntFcResetAllBtn");
    if (resetAll) {
      resetAll.onclick = () => {
        countingState.retryWrongOnly = false;
        countingState.onlyTraps = false;
        countingResetFlashcardQueue();
        renderCounting();
      };
    }
    const shuf = document.getElementById("cntFcShuffleBtn");
    if (shuf) shuf.onclick = () => { countingResetFlashcardQueue(); renderCounting(); };

    const flipNow = () => {
      countingState.fcFlipped = !countingState.fcFlipped;
      renderCounting();
    };
    const cardEl = document.getElementById("cntFcCard");
    if (cardEl) {
      cardEl.onclick = flipNow;
      cardEl.onkeydown = (e) => {
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); flipNow(); }
      };
    }
    const flipBtn = document.getElementById("cntFcFlipBtn");
    if (flipBtn) flipBtn.onclick = flipNow;

    const advanceFc = (delta) => {
      const q = countingState.fcQueue;
      if (!q.length) return;
      countingState.fcIdx = (countingState.fcIdx + delta + q.length) % q.length;
      countingState.fcFlipped = false;
      renderCounting();
    };
    const prevBtn = document.getElementById("cntFcPrevBtn");
    if (prevBtn) prevBtn.onclick = () => advanceFc(-1);
    const nextBtn = document.getElementById("cntFcNextBtn");
    if (nextBtn) nextBtn.onclick = () => advanceFc(1);

    const knownBtn = document.getElementById("cntFcKnownBtn");
    if (knownBtn) {
      knownBtn.onclick = () => {
        const card = countingState.fcQueue[countingState.fcIdx];
        if (card) {
          countingState.knownKeys.add(card.key);
          countingState.wrongKeys.delete(card.key);
          countingSaveProgress();
          if (countingState.retryWrongOnly) {
            countingState.fcQueue.splice(countingState.fcIdx, 1);
            if (countingState.fcIdx >= countingState.fcQueue.length) countingState.fcIdx = 0;
            countingState.fcFlipped = false;
            renderCounting();
            return;
          }
        }
        advanceFc(1);
      };
    }
    const wrongBtn = document.getElementById("cntFcWrongBtn");
    if (wrongBtn) {
      wrongBtn.onclick = () => {
        const card = countingState.fcQueue[countingState.fcIdx];
        if (card) {
          countingState.wrongKeys.add(card.key);
          countingState.knownKeys.delete(card.key);
          countingSaveProgress();
          // Re-insert near end of queue for immediate spaced repetition
          countingState.fcQueue.push(card);
        }
        advanceFc(1);
      };
    }
  }

  // Typing drill bindings
  if (countingState.mode === "typing") {
    const resetAll = document.getElementById("cntTypResetAllBtn");
    if (resetAll) {
      resetAll.onclick = () => {
        countingState.retryWrongOnly = false;
        countingState.onlyTraps = false;
        countingResetTypingQueue();
        renderCounting();
      };
    }
    const shuf = document.getElementById("cntTypShuffleBtn");
    if (shuf) shuf.onclick = () => { countingResetTypingQueue(); renderCounting(); };

    const inp = document.getElementById("cntTypInput");
    const submitBtn = document.getElementById("cntTypSubmitBtn");
    const skipBtn = document.getElementById("cntTypSkipBtn");

    const advanceTyp = () => {
      const q = countingState.typQueue;
      if (!q.length) return;
      countingState.typIdx = (countingState.typIdx + 1) % q.length;
      countingState.typInput = "";
      countingState.typFeedback = null;
      renderCounting();
      const nextInp = document.getElementById("cntTypInput");
      if (nextInp) nextInp.focus();
    };

    const submitTyp = () => {
      const item = countingState.typQueue[countingState.typIdx];
      if (!item) return;
      if (countingState.typFeedback && countingState.typFeedback.ok) {
        advanceTyp();
        return;
      }
      const val = inp ? inp.value.trim() : countingState.typInput.trim();
      countingState.typInput = val;
      if (!val) return;
      const ok = countingCheckTypingAnswer(val, item);
      if (ok) {
        countingState.typStreak++;
        countingState.knownKeys.add(item.key);
        countingState.wrongKeys.delete(item.key);
        countingSaveProgress();
        countingState.typFeedback = { ok: true, user: val, expected: item.reading, item };
      } else {
        countingState.typStreak = 0;
        countingState.wrongKeys.add(item.key);
        countingState.knownKeys.delete(item.key);
        countingSaveProgress();
        countingState.typFeedback = { ok: false, user: val, expected: item.reading, item };
      }
      renderCounting();
      const focusInp = document.getElementById("cntTypInput");
      if (focusInp) {
        focusInp.focus();
        if (!ok && typeof focusInp.select === "function") focusInp.select();
      }
    };

    if (inp) {
      inp.focus();
      inp.oninput = () => { countingState.typInput = inp.value; };
      inp.onkeydown = (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter") {
          e.preventDefault();
          submitTyp();
        }
      };
    }
    if (submitBtn) submitBtn.onclick = submitTyp;
    if (skipBtn) {
      skipBtn.onclick = () => {
        const item = countingState.typQueue[countingState.typIdx];
        if (item) {
          countingState.wrongKeys.add(item.key);
          countingSaveProgress();
        }
        advanceTyp();
      };
    }
  }

  // Quiz mode bindings
  if (countingState.mode === "quiz") {
    initCountingQuiz();
  }
}
