/* ============================================================
   counting.js — Tab Học đếm tiếng Nhật (Số đếm, Giờ/Phút, Ngày/Tháng,
   Khoảng thời gian & Trợ số từ 助数詞 + Audio + Bộ chuyển số + Quiz)
   ============================================================ */

const COUNTING_SECTIONS = [
  {
    id: "numbers",
    label: "Số đếm (0–10.000+)",
    desc: "Số đếm cơ bản và các mốc biến âm hàng trăm (300, 600, 800) & hàng nghìn (3000, 8000).",
    groups: [
      {
        title: "Số từ 0 – 10 & Chục",
        items: [
          { num: "0", jp: "〇 / ゼロ", reading: "れい / ゼロ", note: "số không" },
          { num: "1", jp: "一", reading: "いち", note: "" },
          { num: "2", jp: "二", reading: "に", note: "" },
          { num: "3", jp: "三", reading: "さん", note: "" },
          { num: "4", jp: "四", reading: "よん / し", note: "Thường dùng よん", trap: true },
          { num: "5", jp: "五", reading: "ご", note: "" },
          { num: "6", jp: "六", reading: "ろく", note: "" },
          { num: "7", jp: "七", reading: "なな / しち", note: "Thường dùng なな", trap: true },
          { num: "8", jp: "八", reading: "はち", note: "" },
          { num: "9", jp: "九", reading: "きゅう / く", note: "Thường dùng きゅう", trap: true },
          { num: "10", jp: "十", reading: "じゅう", note: "" },
          { num: "20", jp: "二十", reading: "にじゅう", note: "" },
          { num: "40", jp: "四十", reading: "よんじゅう", note: "Không đọc しじゅう" },
          { num: "70", jp: "七十", reading: "ななじゅう", note: "Không đọc しちじゅう" },
          { num: "90", jp: "九十", reading: "きゅうじゅう", note: "Không đọc くじゅう" }
        ]
      },
      {
        title: "Hàng trăm (百), Nghìn (千) & Vạn (万) — Chú ý biến âm!",
        items: [
          { num: "100", jp: "百", reading: "ひゃく", note: "" },
          { num: "200", jp: "二百", reading: "にひゃく", note: "" },
          { num: "300", jp: "三百", reading: "さんびゃく", note: "Biến âm: びゃく", trap: true },
          { num: "600", jp: "六百", reading: "ろっぴゃく", note: "Biến âm: っぴゃく", trap: true },
          { num: "800", jp: "八百", reading: "はっぴゃく", note: "Biến âm: っぴゃく", trap: true },
          { num: "1,000", jp: "千", reading: "せん", note: "" },
          { num: "3,000", jp: "三千", reading: "さんぜん", note: "Biến âm: ぜん", trap: true },
          { num: "8,000", jp: "八千", reading: "はっせん", note: "Biến âm: っせん", trap: true },
          { num: "10,000", jp: "一万", reading: "いちまん", note: "1 vạn = 10 nghìn" },
          { num: "100,000", jp: "十万", reading: "じゅうまん", note: "10 vạn" }
        ]
      }
    ]
  },
  {
    id: "time",
    label: "Giờ, Phút & Khoảng thời gian",
    desc: "Trọng tâm Bài 4 ST1 (～時, ～分, ～時間, ～週間, ～か月, ～年間). Giám thị hay hỏi bẫy 4h, 7h, 9h và 1/3/6/8/10 phút.",
    groups: [
      {
        title: "Giờ (〜時 - じ)",
        items: [
          { num: "1h", jp: "一時", reading: "いちじ", note: "" },
          { num: "2h", jp: "二時", reading: "にじ", note: "" },
          { num: "3h", jp: "三時", reading: "さんじ", note: "" },
          { num: "4h", jp: "四時", reading: "よじ", note: "BẪY: Cấm đọc よんじ / しじ", trap: true },
          { num: "5h", jp: "五時", reading: "ごじ", note: "" },
          { num: "6h", jp: "六時", reading: "ろくじ", note: "" },
          { num: "7h", jp: "七時", reading: "しちじ", note: "BẪY: Cấm đọc ななじ", trap: true },
          { num: "8h", jp: "八時", reading: "はちじ", note: "" },
          { num: "9h", jp: "九時", reading: "くじ", note: "BẪY: Cấm đọc きゅうじ", trap: true },
          { num: "10h", jp: "十時", reading: "じゅうじ", note: "" },
          { num: "11h", jp: "十一時", reading: "じゅういちじ", note: "" },
          { num: "12h", jp: "十二時", reading: "じゅうにじ", note: "" },
          { num: "rưỡi", jp: "〜時半", reading: "じはん", note: "Ví dụ: 1時半 (いちじはん)" },
          { num: "Mấy giờ?", jp: "何時", reading: "なんじ", note: "Câu hỏi giờ" }
        ]
      },
      {
        title: "Phút (〜分 - ふん / ぷん)",
        items: [
          { num: "1'", jp: "一分", reading: "いっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "2'", jp: "二分", reading: "にふん", note: "" },
          { num: "3'", jp: "三分", reading: "さんぷん", note: "Biến âm: ぷん", trap: true },
          { num: "4'", jp: "四分", reading: "よんぷん", note: "Biến âm: ぷん", trap: true },
          { num: "5'", jp: "五分", reading: "ごふん", note: "" },
          { num: "6'", jp: "六分", reading: "ろっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "7'", jp: "七分", reading: "ななふん", note: "" },
          { num: "8'", jp: "八分", reading: "はっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "9'", jp: "九分", reading: "きゅうふん", note: "" },
          { num: "10'", jp: "十分", reading: "じゅっぷん / じっぷん", note: "Biến âm: っぷん", trap: true },
          { num: "15'", jp: "十五分", reading: "じゅうごふん", note: "" },
          { num: "30'", jp: "三十分", reading: "さんじゅっぷん / はん", note: "Hoặc 半 (はん)", trap: true },
          { num: "Mấy phút?", jp: "何分", reading: "なんぷん", note: "Câu hỏi phút", trap: true }
        ]
      },
      {
        title: "Khoảng thời gian (Bài 4 ST1: ～時間 / ～週間 / ～か月 / ～年間)",
        items: [
          { num: "4 tiếng", jp: "四時間", reading: "よじかん", note: "Giờ + かん (よじかん)", trap: true },
          { num: "1 tiếng rưỡi", jp: "一時間半", reading: "いちじかんはん", note: "" },
          { num: "1 tuần", jp: "一週間", reading: "いっしゅうかん", note: "Biến âm: いっしゅうかん", trap: true },
          { num: "8 tuần", jp: "八週間", reading: "はっしゅうかん", note: "Biến âm: はっしゅうかん", trap: true },
          { num: "1 tháng", jp: "一か月", reading: "いっかげつ", note: "Biến âm: いっかげつ", trap: true },
          { num: "6 tháng", jp: "六か月", reading: "ろっかげつ", note: "Biến âm: ろっかげつ", trap: true },
          { num: "10 tháng", jp: "十か月", reading: "じゅっかげつ", note: "Biến âm: じゅっかげつ", trap: true },
          { num: "4 năm", jp: "四年間", reading: "よねんかん", note: "Dùng よ (よねんかん)", trap: true },
          { num: "Bao lâu?", jp: "どのくらい", reading: "どのくらい", note: "何時間 / 何週間 / 何か月" }
        ]
      }
    ]
  },
  {
    id: "dates",
    label: "Tháng & Ngày (〜月 / 〜日)",
    desc: "Tháng 4, 7, 9 và các ngày đặc biệt từ 1–10, 14, 20, 24 cực hay xuất hiện trong đề đọc & trắc nghiệm.",
    groups: [
      {
        title: "Tháng trong năm (〜月 - がつ)",
        items: [
          { num: "Tháng 1", jp: "一月", reading: "いちがつ", note: "" },
          { num: "Tháng 2", jp: "二月", reading: "にがつ", note: "" },
          { num: "Tháng 3", jp: "三月", reading: "さんがつ", note: "" },
          { num: "Tháng 4", jp: "四月", reading: "しがつ", note: "BẪY: Đọc しがつ (không よんがつ)", trap: true },
          { num: "Tháng 5", jp: "五月", reading: "ごがつ", note: "" },
          { num: "Tháng 6", jp: "六月", reading: "ろくがつ", note: "" },
          { num: "Tháng 7", jp: "七月", reading: "しちがつ", note: "BẪY: Đọc しちがつ", trap: true },
          { num: "Tháng 8", jp: "八月", reading: "はちがつ", note: "" },
          { num: "Tháng 9", jp: "九月", reading: "くがつ", note: "BẪY: Đọc くがつ (không きゅうがつ)", trap: true },
          { num: "Tháng 10", jp: "十月", reading: "じゅうがつ", note: "" },
          { num: "Tháng 11", jp: "十一月", reading: "じゅういちがつ", note: "" },
          { num: "Tháng 12", jp: "十二月", reading: "じゅうにがつ", note: "" },
          { num: "Tháng mấy?", jp: "何月", reading: "なんがつ", note: "" }
        ]
      },
      {
        title: "Ngày trong tháng (〜日 - にち / か) — Chú ý 1–10, 14, 20, 24",
        items: [
          { num: "Ngày 1", jp: "一日", reading: "ついたち", note: "Đặc biệt (khoảng thời gian là いちにち)", trap: true },
          { num: "Ngày 2", jp: "二日", reading: "ふつか", note: "Đặc biệt", trap: true },
          { num: "Ngày 3", jp: "三日", reading: "みっか", note: "Đặc biệt", trap: true },
          { num: "Ngày 4", jp: "四日", reading: "よっか", note: "BẪY: Âm ngắt よっか", trap: true },
          { num: "Ngày 5", jp: "五日", reading: "いつか", note: "Đặc biệt", trap: true },
          { num: "Ngày 6", jp: "六日", reading: "むいか", note: "Đặc biệt", trap: true },
          { num: "Ngày 7", jp: "七日", reading: "なのか", note: "Đặc biệt", trap: true },
          { num: "Ngày 8", jp: "八日", reading: "ようか", note: "BẪY: Trường âm ようか", trap: true },
          { num: "Ngày 9", jp: "九日", reading: "ここのか", note: "Đặc biệt", trap: true },
          { num: "Ngày 10", jp: "十日", reading: "とおか", note: "Đặc biệt", trap: true },
          { num: "Ngày 11", jp: "十一日", reading: "じゅういちにち", note: "Từ 11 theo quy tắc + にち" },
          { num: "Ngày 14", jp: "十四日", reading: "じゅうよっか", note: "BẪY: Có よっか", trap: true },
          { num: "Ngày 15", jp: "十五日", reading: "じゅうごにち", note: "" },
          { num: "Ngày 20", jp: "二十日", reading: "はつか", note: "BẪY CỰC MẠNH: はつか", trap: true },
          { num: "Ngày 24", jp: "二十四日", reading: "にじゅうよっか", note: "BẪY: Có よっか", trap: true },
          { num: "Ngày 30", jp: "三十日", reading: "さんじゅうにち", note: "" },
          { num: "Ngày 31", jp: "三十一日", reading: "さんじゅういちにち", note: "" },
          { num: "Ngày mấy?", jp: "何日", reading: "なんにち", note: "" }
        ]
      }
    ]
  },
  {
    id: "counters",
    label: "Trợ số từ (助数詞 - Bài 6)",
    desc: "Trọng tâm Bài 6 JPD123: ～つ (cái chung), ～人 (người), ～枚 (vé/tờ), ～本 (bút/ô/chai), ～冊 (sách), ～歳 (tuổi), ～階 (tầng), ～円 (tiền Yên).",
    groups: [
      {
        title: "1. Đếm cái chung (〜つ — Đồ vật, bánh, táo, gọi món 1–10)",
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
          { num: "Bao nhiêu?", jp: "いくつ", reading: "いくつ", note: "Từ 11 dùng số đếm thường" }
        ]
      },
      {
        title: "2. Đếm người (〜人 - にん)",
        items: [
          { num: "1 người", jp: "一人", reading: "ひとり", note: "Đặc biệt", trap: true },
          { num: "2 người", jp: "二人", reading: "ふたり", note: "Đặc biệt", trap: true },
          { num: "3 người", jp: "三人", reading: "さんにん", note: "" },
          { num: "4 người", jp: "四人", reading: "よにん", note: "BẪY: よにん (không よんにん)", trap: true },
          { num: "5 người", jp: "五人", reading: "ごにん", note: "" },
          { num: "6 người", jp: "六人", reading: "ろくにん", note: "" },
          { num: "7 người", jp: "七人", reading: "しちにん / ななにん", note: "" },
          { num: "8 người", jp: "八人", reading: "はちにん", note: "" },
          { num: "9 người", jp: "九人", reading: "きゅうにん / くにん", note: "" },
          { num: "10 người", jp: "十人", reading: "じゅうにん", note: "" },
          { num: "Mấy người?", jp: "何人", reading: "なんにん", note: "" }
        ]
      },
      {
        title: "3. Đếm vật mỏng, phẳng (〜枚 - まい: vé, giấy, tem, đĩa, áo)",
        items: [
          { num: "1 tờ/vé", jp: "一枚", reading: "いちまい", note: "Không biến âm" },
          { num: "2 tờ/vé", jp: "二枚", reading: "にまい", note: "" },
          { num: "3 tờ/vé", jp: "三枚", reading: "さんまい", note: "" },
          { num: "4 tờ/vé", jp: "四枚", reading: "よんまい", note: "" },
          { num: "10 tờ/vé", jp: "十枚", reading: "じゅうまい", note: "" },
          { num: "Mấy tờ/vé?", jp: "何枚", reading: "なんまい", note: "チケットが何枚ありますか" }
        ]
      },
      {
        title: "4. Đếm vật thon dài (〜本 - ほん/ぼん/ぽん: bút, ô, chai nước)",
        items: [
          { num: "1 cây/chai", jp: "一本", reading: "いっぽん", note: "Biến âm: っぽん", trap: true },
          { num: "2 cây/chai", jp: "二本", reading: "にほん", note: "" },
          { num: "3 cây/chai", jp: "三本", reading: "さんぼん", note: "Biến âm: ぼん", trap: true },
          { num: "4 cây/chai", jp: "四本", reading: "よんほん", note: "" },
          { num: "5 cây/chai", jp: "五本", reading: "ごほん", note: "" },
          { num: "6 cây/chai", jp: "六本", reading: "ろっぽん", note: "Biến âm: っぽん", trap: true },
          { num: "7 cây/chai", jp: "七本", reading: "ななほん", note: "" },
          { num: "8 cây/chai", jp: "八本", reading: "はっぽん", note: "Biến âm: っぽん", trap: true },
          { num: "9 cây/chai", jp: "九本", reading: "きゅうほん", note: "" },
          { num: "10 cây/chai", jp: "十本", reading: "じゅっぽん", note: "Biến âm: っぽん", trap: true },
          { num: "Mấy cây?", jp: "何本", reading: "なんぼん", note: "Biến âm: なんぼん", trap: true }
        ]
      },
      {
        title: "5. Đếm sách, vở, từ điển (〜冊 - さつ)",
        items: [
          { num: "1 quyển", jp: "一冊", reading: "いっさつ", note: "Biến âm: いっさつ", trap: true },
          { num: "2 quyển", jp: "二冊", reading: "にさつ", note: "" },
          { num: "3 quyển", jp: "三冊", reading: "さんさつ", note: "" },
          { num: "8 quyển", jp: "八冊", reading: "はっさつ", note: "Biến âm: はっさつ", trap: true },
          { num: "10 quyển", jp: "十冊", reading: "じゅっさつ", note: "Biến âm: じゅっさつ", trap: true },
          { num: "Mấy quyển?", jp: "何冊", reading: "なんさつ", note: "" }
        ]
      },
      {
        title: "6. Đếm tuổi (〜歳 - さい) & Tầng (〜階 - かい) & Tiền (〜円 - えん)",
        items: [
          { num: "1 tuổi", jp: "一歳", reading: "いっさい", note: "Biến âm: っさい", trap: true },
          { num: "8 tuổi", jp: "八歳", reading: "はっさい", note: "Biến âm: っさい", trap: true },
          { num: "10 tuổi", jp: "十歳", reading: "じゅっさい", note: "Biến âm: っさい", trap: true },
          { num: "20 tuổi", jp: "二十歳", reading: "はたち", note: "BẪY CỰC LỚN: はたち", trap: true },
          { num: "Mấy tuổi?", jp: "何歳 / おいくつ", reading: "なんさい / おいくつ", note: "おいくつ lịch sự" },
          { num: "Tầng 1", jp: "一階", reading: "いっかい", note: "Biến âm: っかい", trap: true },
          { num: "Tầng 3", jp: "三階", reading: "さんがい", note: "Biến âm: がい", trap: true },
          { num: "Tầng mấy?", jp: "何階", reading: "なんがい", note: "Biến âm: なんがい", trap: true },
          { num: "4 yên", jp: "四円", reading: "よえん", note: "BẪY: よえん (không よんえん)", trap: true },
          { num: "100 / 300円", jp: "百円 / 三百円", reading: "ひゃくえん / さんびゃくえん", note: "" },
          { num: "1000 / 3000円", jp: "千円 / 三千円", reading: "せんえん / さんぜんえん", note: "" }
        ]
      }
    ]
  }
];

const COUNTING_QUIZ_POOL = [
  { cat: "time", q: "「4 giờ」trong tiếng Nhật đọc là gì?", choices: ["よじ", "よんじ", "しじ", "しちじ"], answer: 0, explain: "4 giờ là trường hợp đặc biệt: 四時（よじ）." },
  { cat: "time", q: "「7 giờ」trong tiếng Nhật đọc là gì?", choices: ["ななじ", "しちじ", "しじ", "くじ"], answer: 1, explain: "7 giờ đọc chuẩn là 七時（しちじ）." },
  { cat: "time", q: "「9 giờ」trong tiếng Nhật đọc là gì?", choices: ["きゅうじ", "ここのじ", "くじ", "きゅじ"], answer: 2, explain: "9 giờ đọc chuẩn là 九時（くじ）." },
  { cat: "time", q: "「10 phút」trong tiếng Nhật đọc là gì?", choices: ["じゅうふん", "じゅっぷん", "じゅうぶん", "とおふん"], answer: 1, explain: "10 phút biến âm thành じゅっぷん (hoặc じっぷん)." },
  { cat: "time", q: "「3 phút」trong tiếng Nhật đọc là gì?", choices: ["さんふん", "さんぷん", "さんっぷん", "みっふん"], answer: 1, explain: "3 phút là さんぷん." },
  { cat: "time", q: "「1 tuần」trong tiếng Nhật đọc là gì?", choices: ["いちしゅうかん", "いっしゅうかん", "ひとつしゅうかん", "いっしゅかん"], answer: 1, explain: "1 tuần biến âm thành 一週間（いっしゅうかん）." },
  { cat: "time", q: "「1 tháng (khoảng thời gian)」đọc là gì?", choices: ["いちがつ", "いっかげつ", "いちかげつ", "ついたち"], answer: 1, explain: "Khoảng 1 tháng là 一か月（いっかげつ）. Phân biệt với tháng 1 là 一月（いちがつ）." },
  { cat: "dates", q: "「Ngày 4」trong tháng đọc là gì?", choices: ["よんにち", "しにち", "よっか", "ようか"], answer: 2, explain: "Ngày 4 là 四日（よっか）, khác với ngày 8 là 八日（ようか）." },
  { cat: "dates", q: "「Ngày 8」trong tháng đọc là gì?", choices: ["はちにち", "ようか", "よっか", "やっか"], answer: 1, explain: "Ngày 8 đọc có trường âm là 八日（ようか）." },
  { cat: "dates", q: "「Ngày 20」trong tháng đọc là gì?", choices: ["にじゅうにち", "はつか", "ふつか", "はたち"], answer: 1, explain: "Ngày 20 đọc là 二十日（はつか）. Đừng nhầm với 20 tuổi はたち!" },
  { cat: "dates", q: "「Ngày 14」trong tháng đọc là gì?", choices: ["じゅうよんにち", "じゅうしにち", "じゅうよっか", "じゅうようか"], answer: 2, explain: "Ngày 14 là 十四日（じゅうよっか）." },
  { cat: "dates", q: "「Tháng 4」đọc là gì?", choices: ["よんがつ", "しがつ", "よがつ", "しちがつ"], answer: 1, explain: "Tháng 4 đọc là 四月（しがつ）." },
  { cat: "dates", q: "「Tháng 9」đọc là gì?", choices: ["きゅうがつ", "くがつ", "ここのがつ", "きゅがつ"], answer: 1, explain: "Tháng 9 đọc là 九月（くがつ）." },
  { cat: "counters", q: "Đếm「2 người」trong tiếng Nhật là gì?", choices: ["ににん", "ふたつ", "ふたり", "ひとり"], answer: 2, explain: "1 người là ひとり, 2 người là ふたり." },
  { cat: "counters", q: "Đếm「4 người」trong tiếng Nhật là gì?", choices: ["よんにん", "しにん", "よにん", "よっつ"], answer: 2, explain: "4 người đọc là 四人（よにん）." },
  { cat: "counters", q: "Đếm「3 cây bút / chai nước（三本）」đọc là gì?", choices: ["さんほん", "さんぽん", "さんぼん", "みっほん"], answer: 2, explain: "3 bản biến âm ほん ➔ ぼん: 三本（さんぼん）." },
  { cat: "counters", q: "「Mấy cây?（何本）」đọc là gì?", choices: ["なんほん", "なんぼん", "なんぽん", "なにほん"], answer: 1, explain: "何本 đọc là なんぼん." },
  { cat: "counters", q: "Đếm「1 quyển sách（一冊）」đọc là gì?", choices: ["いちさつ", "いっさつ", "ひとつさつ", "いっさい"], answer: 1, explain: "一冊 đọc là いっさつ." },
  { cat: "counters", q: "Đếm「20 tuổi（二十歳）」đọc là gì?", choices: ["にじゅっさい", "はつか", "はたち", "ふたつさい"], answer: 2, explain: "20 tuổi có cách đọc đặc biệt là はたち." },
  { cat: "counters", q: "「Tầng 3（三階）」và「Tầng mấy（何階）」đọc là gì?", choices: ["さんかい / なんかい", "さんがい / なんがい", "さんっかい / なんっかい", "みが / なにがい"], answer: 1, explain: "3 tầng là さんがい, tầng mấy là なんがい." },
  { cat: "numbers", q: "Số「300」trong tiếng Nhật đọc là gì?", choices: ["さんひゃく", "さんびゃく", "さんぴゃく", "みひゃく"], answer: 1, explain: "300 biến âm thành 三百（さんびゃく）." },
  { cat: "numbers", q: "Số「600」và「800」đọc là gì?", choices: ["ろくひゃく / はちひゃく", "ろっびゃく / はっびゃく", "ろっぴゃく / はっぴゃく", "ろくぴゃく / はちぴゃく"], answer: 2, explain: "600 là ろっぴゃく, 800 là はっぴゃく." },
  { cat: "numbers", q: "Số「3.000」và「8.000」đọc là gì?", choices: ["さんせん / はちせん", "さんぜん / はっせん", "さんっせん / はちぜん", "さんぜん / はちぜん"], answer: 1, explain: "3000 là さんぜん, 8000 là はっせん." },
  { cat: "counters", q: "Vé xem phim「2枚」đọc là gì?", choices: ["にまい", "ふたま", "にぼん", "にさつ"], answer: 0, explain: "Đếm vật mỏng dùng 〜枚（まい）, không biến âm: 2枚 = にまい." }
];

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

let activeCountingTab = "numbers";
let activeCountingQuizCat = "all";

function renderCounting() {
  window.scrollTo({ top: 0, behavior: "instant" });
  setActiveNav("counting");
  const main = document.getElementById("main");
  const sec = COUNTING_SECTIONS.find(s => s.id === activeCountingTab) || COUNTING_SECTIONS[0];

  main.innerHTML = `
    <div class="page">
      <div class="page-header" style="flex-wrap:wrap; gap:12px;">
        <div>
          <h2>Học đếm tiếng Nhật — Số đếm & Trợ số từ</h2>
          <span class="text-muted">Nắm chắc quy tắc đếm, giờ phút, ngày tháng, khoảng thời gian (Bài 4) & Trợ số từ (Bài 6) • Bấm loa để nghe chuẩn Tokyo</span>
        </div>
        ${typeof scoreLabel === "function" ? scoreLabel("counting-quiz") : ""}
      </div>

      <!-- Interactive Number Converter -->
      <section class="card num-converter-card">
        <div class="section-head" style="margin-bottom:10px;">
          <h3>Tra cứu nhanh cách đọc số (0 – 99.999)</h3>
          <span class="badge badge-info">Tự động xử lý biến âm 300/600/800/3000/8000</span>
        </div>
        <div class="num-converter-row">
          <input type="number" id="numConvInput" class="num-conv-input" min="0" max="99999" value="2026" placeholder="Nhập số bất kỳ (0 - 99999)..." />
          <div class="num-conv-output" id="numConvOutput"></div>
          <button type="button" class="btn btn-primary btn-sm" id="numConvSpeakBtn">Nghe đọc</button>
        </div>
        <div class="num-quick-chips">
          ${[4, 7, 9, 10, 300, 600, 800, 3000, 8000, 10000].map(v => `<button type="button" class="btn btn-xs btn-secondary num-quick-btn" data-val="${v}">${v.toLocaleString()}</button>`).join("")}
        </div>
      </section>

      <!-- Category Tabs -->
      <div class="spk-tabs" style="margin-bottom:16px;">
        ${COUNTING_SECTIONS.map(s => `
          <button type="button" class="spk-tab-btn counting-tab-btn ${activeCountingTab === s.id ? "active" : ""}" data-tab="${s.id}">
            ${s.label}
          </button>
        `).join("")}
        <button type="button" class="spk-tab-btn counting-tab-btn ${activeCountingTab === "quiz" ? "active" : ""}" data-tab="quiz">
          Quiz luyện đếm
        </button>
      </div>

      ${activeCountingTab === "quiz" ? renderCountingQuizSection() : `
        <section class="card">
          <div class="section-head">
            <div>
              <h3>${sec.label}</h3>
              <span class="text-muted">${sec.desc}</span>
            </div>
            <span class="trap-legend"><span class="trap-dot"></span> Mốc biến âm / Bẫy hay thi</span>
          </div>
          ${sec.groups.map(g => `
            <div class="counting-group">
              <h4 class="counting-group-title">${g.title}</h4>
              <div class="counting-grid">
                ${g.items.map(it => `
                  <div class="counting-card ${it.trap ? "is-trap" : ""}">
                    <div class="counting-top">
                      <span class="counting-num">${it.num}</span>
                      ${typeof renderSpeakerBtnHtml === "function" ? renderSpeakerBtnHtml(it.reading, it.reading) : ""}
                    </div>
                    <div class="counting-jp jp">${it.jp}</div>
                    <div class="counting-reading jp">${it.reading}</div>
                    ${it.note ? `<div class="counting-note">${it.note}</div>` : ""}
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </section>
      `}
    </div>
  `;

  // Number converter logic
  const inp = document.getElementById("numConvInput");
  const out = document.getElementById("numConvOutput");
  const speakBtn = document.getElementById("numConvSpeakBtn");
  function updateConverter() {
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
  }
  if (inp) {
    updateConverter();
    inp.addEventListener("input", updateConverter);
  }
  document.querySelectorAll(".num-quick-btn").forEach(b => {
    b.onclick = () => {
      inp.value = b.dataset.val;
      updateConverter();
      speakBtn.click();
    };
  });

  // Tab switching
  document.querySelectorAll(".counting-tab-btn").forEach(btn => {
    btn.onclick = () => {
      activeCountingTab = btn.dataset.tab;
      renderCounting();
    };
  });

  // Quiz init if quiz tab active
  if (activeCountingTab === "quiz") {
    initCountingQuiz();
  }
}

function renderCountingQuizSection() {
  return `
    <section class="card">
      <div class="section-head" style="flex-wrap:wrap; gap:8px;">
        <div>
          <h3>Quiz luyện phản xạ số đếm & trợ số từ</h3>
          <span class="text-muted">Kiểm tra các bẫy biến âm thường gặp trong bài thi Speaking & Trắc nghiệm JPD123</span>
        </div>
        <div class="btn-row" style="gap:6px;">
          ${[
            ["all", "Tất cả (15 câu)"],
            ["time", "Giờ & Phút"],
            ["dates", "Ngày & Tháng"],
            ["counters", "Trợ số từ"],
            ["numbers", "Số lớn"]
          ].map(([cat, lbl]) => `
            <button type="button" class="btn btn-xs ${activeCountingQuizCat === cat ? "btn-primary" : "btn-secondary"} counting-qcat-btn" data-cat="${cat}">${lbl}</button>
          `).join("")}
        </div>
      </div>
      <div class="quiz-wrap" id="countingQuizWrap"></div>
    </section>
  `;
}

function initCountingQuiz() {
  function loadQuiz() {
    const pool = activeCountingQuizCat === "all"
      ? COUNTING_QUIZ_POOL
      : COUNTING_QUIZ_POOL.filter(q => q.cat === activeCountingQuizCat);
    const qs = shuffle([...pool]).slice(0, Math.min(15, pool.length));
    buildMCQ("countingQuizWrap", qs, "counting-quiz", loadQuiz);
  }
  loadQuiz();
  document.querySelectorAll(".counting-qcat-btn").forEach(btn => {
    btn.onclick = () => {
      activeCountingQuizCat = btn.dataset.cat;
      document.querySelectorAll(".counting-qcat-btn").forEach(b => {
        b.classList.toggle("btn-primary", b.dataset.cat === activeCountingQuizCat);
        b.classList.toggle("btn-secondary", b.dataset.cat !== activeCountingQuizCat);
      });
      loadQuiz();
    };
  });
}
