/* ============================================================
   banks.js — Ngân hàng câu hỏi JPD123 chuẩn trường FPT
   - Bài 1–3: CHỈ xuất hiện câu hỏi thuộc các mục ưu tiên
   - Bài 4–7: Ngữ pháp ưu tiên toàn bộ trang đầu ポイントチェック (tr.1, 9, 17, 23) + bài tập PDF Ngữ Pháp (4-7);
              Từ vựng trích 20/20 từ PDF Bài tập từ vựng (4-7) 2; Kanji chuẩn Kanji Sheet (4-7)
   - READING_EXAM_BANK (Đọc hiểu ngắn Bài 4–7 cho Final Exam)
   ============================================================ */

const VOCAB_CONTEXT_BANK = {
  "1": [
    {
      "q": "はじめまして。わたしは FPTだいがくの（　　）です。",
      "choices": [
        "がくせい",
        "せんせい",
        "なまえ",
        "しごと"
      ],
      "answer": 0,
      "explain": "がくせい (学生): Học sinh, sinh viên."
    },
    {
      "q": "あの 人は 日本語の（　　）です。",
      "choices": [
        "がくせい",
        "せんせい",
        "くに",
        "しゅみ"
      ],
      "answer": 1,
      "explain": "せんせい: Giáo viên."
    },
    {
      "q": "A: ナムさんの（　　）は ベトナムですか。　B: はい、ベトナムです。",
      "choices": [
        "くに",
        "なまえ",
        "しごと",
        "しゅみ"
      ],
      "answer": 0,
      "explain": "くに: Đất nước."
    },
    {
      "q": "A: お（　　）は なんですか。　B: ナムです。",
      "choices": [
        "くに",
        "なまえ",
        "しごと",
        "せんせい"
      ],
      "answer": 1,
      "explain": "おなまえは なんですか: Tên bạn là gì?"
    },
    {
      "q": "A: ナムさんの しゅみは（　　）ですか。　B: おんがくです。",
      "choices": [
        "なん",
        "はい",
        "いいえ",
        "いつ"
      ],
      "answer": 0,
      "explain": "なん (何): Gì, cái gì."
    },
    {
      "q": "ナムさんは 20（　　）です。",
      "choices": [
        "才",
        "人",
        "語",
        "本"
      ],
      "answer": 0,
      "explain": "〜才 (〜さい): ~ tuổi."
    },
    {
      "q": "A: たんじょうびは（　　）ですか。　B: 5がつ よっかです。",
      "choices": [
        "いつ",
        "なん",
        "どちら",
        "わたし"
      ],
      "answer": 0,
      "explain": "いつ: Khi nào / bao giờ."
    },
    {
      "q": "わたしの（　　）は サッカーです。",
      "choices": [
        "しゅみ",
        "しごと",
        "なまえ",
        "くに"
      ],
      "answer": 0,
      "explain": "しゅみ (趣味): Sở thích."
    },
    {
      "q": "わたしの しゅみは（　　）です。よく クラシックを ききます。",
      "choices": [
        "おんがく",
        "えいが",
        "りょうり",
        "りょこう"
      ],
      "answer": 0,
      "explain": "おんがく (音楽): Âm nhạc."
    },
    {
      "q": "ナムさんの しゅみは（　　）です。日本の 本を よみます。",
      "choices": [
        "おんがく",
        "りょうり",
        "どくしょ",
        "すいえい"
      ],
      "answer": 2,
      "explain": "どくしょ (読書): Đọc sách."
    },
    {
      "q": "A: お（　　）は なんですか。　B: せんせいです。",
      "choices": [
        "しごと",
        "しゅみ",
        "なまえ",
        "くに"
      ],
      "answer": 0,
      "explain": "おしごと (お仕事): Công việc / nghề nghiệp."
    },
    {
      "q": "スミスさんは アメリカ（　　）です。",
      "choices": [
        "じん",
        "さい",
        "ご",
        "ほん"
      ],
      "answer": 0,
      "explain": "〜人 (〜じん): Người nước ~ (例: アメリカじん)."
    },
    {
      "q": "リンさんの たんじょうびは 7（　　）とおかです。",
      "choices": [
        "がつ",
        "にち",
        "さい",
        "ご"
      ],
      "answer": 0,
      "explain": "〜がつ (〜月): Tháng ~."
    },
    {
      "q": "わたしの しゅみは（　　）です。タイへ いきたいです。",
      "choices": [
        "りょこう",
        "りょうり",
        "どくしょ",
        "えいが"
      ],
      "answer": 0,
      "explain": "りょこう (旅行): Du lịch."
    },
    {
      "q": "A: しゅみは（　　）ですか。　B: えいがです。",
      "choices": [
        "なん",
        "いつ",
        "どちら",
        "はい"
      ],
      "answer": 0,
      "explain": "なん (何): Cái gì."
    },
    {
      "q": "わたしの しゅみは（　　）です。ボールの スポーツです。",
      "choices": [
        "サッカー",
        "テニス",
        "すいえい",
        "おんがく"
      ],
      "answer": 0,
      "explain": "サッカー: Bóng đá."
    },
    {
      "q": "しゅみは（　　）です。ラケットの スポーツです。",
      "choices": [
        "サッカー",
        "テニス",
        "どくしょ",
        "りょうり"
      ],
      "answer": 1,
      "explain": "テニス: Quần vợt."
    },
    {
      "q": "A: あなたは（　　）ですか。　B: はい、FPTだいがくの がくせいです。",
      "choices": [
        "だいがくせい",
        "せんせい",
        "日本語",
        "日本人"
      ],
      "answer": 0,
      "explain": "だいがくせい: Sinh viên đại học."
    },
    {
      "q": "A: あなたは がくせいですか。　B: （　　）、がくせいです。",
      "choices": [
        "はい",
        "いいえ",
        "どちら",
        "いつ"
      ],
      "answer": 0,
      "explain": "はい: Vâng (trả lời đồng ý)."
    },
    {
      "q": "A: たなかさんは アメリカ人ですか。　B: （　　）、日本人です。",
      "choices": [
        "はい",
        "いいえ",
        "どちら",
        "いつ"
      ],
      "answer": 1,
      "explain": "いいえ: Không (phủ nhận)."
    }
  ],
  "2": [
    {
      "q": "A: ほんやは（　　）ですか。　B: あそこです。",
      "choices": [
        "どこ",
        "いくら",
        "だれの",
        "なんの"
      ],
      "answer": 0,
      "explain": "どこ: Ở đâu."
    },
    {
      "q": "この とけいは（　　）ですか。　B: 5,000円です。",
      "choices": [
        "どこ",
        "いくら",
        "なん",
        "いつ"
      ],
      "answer": 1,
      "explain": "いくら: Bao nhiêu tiền."
    },
    {
      "q": "レストランで（　　）を たべます。",
      "choices": [
        "カレー",
        "コーヒー",
        "ビール",
        "ジュース"
      ],
      "answer": 0,
      "explain": "カレー: Món cà ri."
    },
    {
      "q": "すみません、つめたい（　　）を ください。",
      "choices": [
        "みず",
        "さかな",
        "にく",
        "たまご"
      ],
      "answer": 0,
      "explain": "みず (水): Nước."
    },
    {
      "q": "（　　）で コーヒーを のみます。",
      "choices": [
        "きっさてん",
        "ほんや",
        "カメラ",
        "かばん"
      ],
      "answer": 0,
      "explain": "きっさてん: Quán trà / cà phê."
    },
    {
      "q": "あたらしい（　　）が ほしいです。だいがくで つかいます。",
      "choices": [
        "パソコン",
        "ケーキ",
        "ぎゅうにく",
        "たまご"
      ],
      "answer": 0,
      "explain": "パソコン: Máy vi tính cá nhân."
    },
    {
      "q": "スーパーで ぎゅうにくや（　　）を かいます。",
      "choices": [
        "やさい",
        "ジュース",
        "さいふ",
        "とけい"
      ],
      "answer": 0,
      "explain": "やさい: Rau củ."
    },
    {
      "q": "この りょうりは とても（　　）です。",
      "choices": [
        "おいしい",
        "いくら",
        "どこ",
        "これ"
      ],
      "answer": 0,
      "explain": "おいしい: Ngon."
    },
    {
      "q": "レストランで あたたかい（　　）を おねがいします。",
      "choices": [
        "おちゃ",
        "かばん",
        "くつ",
        "とけい"
      ],
      "answer": 0,
      "explain": "おちゃ: Trà xanh."
    },
    {
      "q": "デパートの（　　）で かばんを かいました。",
      "choices": [
        "3かい",
        "3円",
        "3つ",
        "3人"
      ],
      "answer": 0,
      "explain": "〜かい: Tầng ~ (đếm tầng tòa nhà)."
    },
    {
      "q": "この かばんの（　　）は 3,000円です。",
      "choices": [
        "ねだん",
        "ばしょ",
        "りょうり",
        "ぎゅうにく"
      ],
      "answer": 0,
      "explain": "ねだん: Giá cả."
    },
    {
      "q": "あの（　　）で さかなと ぶたにくを かいました。",
      "choices": [
        "スーパー",
        "ペン",
        "カメラ",
        "ケーキ"
      ],
      "answer": 0,
      "explain": "スーパー: Siêu thị."
    },
    {
      "q": "（　　）は わたしの けいたいでんわです。",
      "choices": [
        "これ",
        "この",
        "ここ",
        "どこ"
      ],
      "answer": 0,
      "explain": "これ: Cái này (đứng độc lập làm chủ ngữ)."
    },
    {
      "q": "わたしの（　　）の なかに 本と ペンが あります。",
      "choices": [
        "かばん",
        "くつ",
        "スープ",
        "ワイン"
      ],
      "answer": 0,
      "explain": "かばん: Cái cặp / túi xách."
    },
    {
      "q": "日本語と（　　）が わかります。",
      "choices": [
        "えいご",
        "りんご",
        "いちご",
        "とんかつ"
      ],
      "answer": 0,
      "explain": "えいご (英語): Tiếng Anh."
    },
    {
      "q": "たんじょうびに おいしい（　　）を たべました。",
      "choices": [
        "ケーキ",
        "ペン",
        "くつ",
        "さいふ"
      ],
      "answer": 0,
      "explain": "ケーキ: Bánh ngọt."
    },
    {
      "q": "くだものの なかで（　　）が いちばん すきです。",
      "choices": [
        "リンゴ",
        "ぎゅうにく",
        "とりにく",
        "とんかつ"
      ],
      "answer": 0,
      "explain": "リンゴ: Quả táo."
    },
    {
      "q": "あさごはんに（　　）と たまごを たべます。",
      "choices": [
        "パン",
        "ペン",
        "くつ",
        "かばん"
      ],
      "answer": 0,
      "explain": "パン: Bánh mì."
    },
    {
      "q": "A: あの かばんは（　　）ですか。　B: わたしのです。",
      "choices": [
        "だれの",
        "いくら",
        "なん",
        "どこ"
      ],
      "answer": 0,
      "explain": "だれの: Của ai."
    },
    {
      "q": "（　　）で しゃしんを とります。",
      "choices": [
        "カメラ",
        "ケーキ",
        "スープ",
        "ビール"
      ],
      "answer": 0,
      "explain": "カメラ: Máy ảnh."
    }
  ],
  "3": [
    {
      "q": "まいあさ 7時に（　　）。それから あさごはんを たべます。",
      "choices": [
        "おきます",
        "ねます",
        "いきます",
        "かえります"
      ],
      "answer": 0,
      "explain": "おきます: Thức dậy."
    },
    {
      "q": "よる 11時に（　　）。あしたも だいがくへ いきます。",
      "choices": [
        "ねます",
        "おきます",
        "たべます",
        "のみます"
      ],
      "answer": 0,
      "explain": "ねます: Đi ngủ."
    },
    {
      "q": "まいにち 9時から 5時まで かいしゃで（　　）。",
      "choices": [
        "はたらきます",
        "ねます",
        "おきます",
        "きます"
      ],
      "answer": 0,
      "explain": "はたらきます: Làm việc."
    },
    {
      "q": "よる としょかんで 日本語を（　　）。",
      "choices": [
        "べんきょうします",
        "おきます",
        "ねます",
        "かえります"
      ],
      "answer": 0,
      "explain": "べんきょうします: Học tập."
    },
    {
      "q": "土曜日、学校は（　　）です。アルバイトを します。",
      "choices": [
        "やすみ",
        "じゅぎょう",
        "あさ",
        "ひる"
      ],
      "answer": 0,
      "explain": "やすみ: Nghỉ / ngày nghỉ."
    },
    {
      "q": "まいあさ 7時に（　　）で だいがくへ いきます。",
      "choices": [
        "バス",
        "じゅぎょう",
        "テスト",
        "こうえん"
      ],
      "answer": 0,
      "explain": "バス: Xe buýt."
    },
    {
      "q": "としょかんで 日本の 本を（　　）。",
      "choices": [
        "よみます",
        "のみます",
        "ねます",
        "おきます"
      ],
      "answer": 0,
      "explain": "よみます: Đọc."
    },
    {
      "q": "12時に（　　）を たべます。",
      "choices": [
        "ひるごはん",
        "あさ",
        "よる",
        "テスト"
      ],
      "answer": 0,
      "explain": "ひるごはん: Cơm trưa."
    },
    {
      "q": "あしたの（　　）、ともだちと こうえんへ いきます。",
      "choices": [
        "あさ",
        "さくら",
        "テスト",
        "バス"
      ],
      "answer": 0,
      "explain": "あさ: Buổi sáng."
    },
    {
      "q": "きってを かいますから、（　　）へ いきます。",
      "choices": [
        "ゆうびんきょく",
        "こうえん",
        "うみ",
        "レストラン"
      ],
      "answer": 0,
      "explain": "ゆうびんきょく: Bưu điện."
    },
    {
      "q": "お金を おろしますから、（　　）へ いきます。",
      "choices": [
        "ぎんこう",
        "びょういん",
        "うみ",
        "こうえん"
      ],
      "answer": 0,
      "explain": "ぎんこう: Ngân hàng."
    },
    {
      "q": "びょうきですから、（　　）へ いきます。",
      "choices": [
        "びょういん",
        "ぎんこう",
        "こうえん",
        "うみ"
      ],
      "answer": 0,
      "explain": "びょういん: Bệnh viện."
    },
    {
      "q": "月曜日に 日本語の（　　）が あります。",
      "choices": [
        "テスト",
        "うみ",
        "さくら",
        "ぎゅうにゅう"
      ],
      "answer": 0,
      "explain": "テスト: Bài kiểm tra."
    },
    {
      "q": "（　　）に うみへ いきます。とても あついです。",
      "choices": [
        "なつ",
        "ふゆ",
        "あさ",
        "よる"
      ],
      "answer": 0,
      "explain": "なつ: Mùa hè."
    },
    {
      "q": "（　　）に スキーを します。とても さむいです。",
      "choices": [
        "ふゆ",
        "なつ",
        "あき",
        "はる"
      ],
      "answer": 0,
      "explain": "ふゆ: Mùa đông."
    },
    {
      "q": "こうえんで きれいな（　　）を みます。はるです。",
      "choices": [
        "さくら",
        "うみ",
        "ぎんこう",
        "としょかん"
      ],
      "answer": 0,
      "explain": "さくら: Hoa anh đào."
    },
    {
      "q": "なつ、ともだちと（　　）を みます。よる、とても きれいです。",
      "choices": [
        "はなび",
        "スキー",
        "テスト",
        "じゅぎょう"
      ],
      "answer": 0,
      "explain": "はなび: Pháo hoa."
    },
    {
      "q": "（　　）で パンと コーヒーを かいます。",
      "choices": [
        "コンビニ",
        "うみ",
        "さくら",
        "テスト"
      ],
      "answer": 0,
      "explain": "コンビニ: Cửa hàng tiện lợi."
    },
    {
      "q": "しゅうまつ、ともだちと こうえんで（　　）を します。",
      "choices": [
        "バーベキュー",
        "テスト",
        "ぎんこう",
        "びょういん"
      ],
      "answer": 0,
      "explain": "バーベキュー: Tiệc nướng BBQ."
    },
    {
      "q": "8時から 11時まで だいがくの（　　）が あります。",
      "choices": [
        "じゅぎょう",
        "さくら",
        "はなび",
        "うみ"
      ],
      "answer": 0,
      "explain": "じゅぎょう (授業): Giờ học / tiết học (có trong Speaking)."
    }
  ],
  "4": [
    {
      "q": "【Bài tập TV 4 (1.2)】Nhóm 「飲み物」(đồ uống) gồm từ nào dưới đây?",
      "choices": [
        "メロン",
        "こうちゃ",
        "おてら",
        "ひこうき"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 4 tr.13: みず / こうちゃ thuộc nhóm 飲み物; メロン thuộc 食べ物; おてら thuộc 建物; ひこうき thuộc 乗り物."
    },
    {
      "q": "【Bài tập TV 4 (1.2)】Nhóm 「乗り物」(phương tiện đi lại) gồm các từ nào?",
      "choices": [
        "メロン・みず",
        "ビル・おてら",
        "ひこうき・バス・くるま",
        "こうちゃ・ビル"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.13: ひこうき (máy bay), バス (xe buýt), くるま (ô tô) là phương tiện (乗り物)."
    },
    {
      "q": "【Bài tập TV 4 (2.1)】Mức độ cay nhất trong thang đo [辛い <---> 辛くない] là:",
      "choices": [
        "（とても）辛いです",
        "（すこし）辛いです",
        "（あまり）辛くないです",
        "辛くないです"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 4 tr.14: とても = rất (mức cao nhất)."
    },
    {
      "q": "【Bài tập TV 4 (2.3)】Phó từ nào đi với thể phủ định để chỉ mức độ 'không cay lắm'?",
      "choices": [
        "とても",
        "すこし",
        "あまり",
        "たくさん"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.14: あまり ＋ 辛くないです (không cay lắm)."
    },
    {
      "q": "【Bài tập TV 4 (3.1)】ケーキは（　　）。",
      "choices": [
        "あまいです",
        "からいです",
        "にがいです",
        "すっぱいです"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (3. 線): ケーキは あまいです (Bánh ngọt)."
    },
    {
      "q": "【Bài tập TV 4 (3.2)】コーヒーは（　　）。",
      "choices": [
        "あまいです",
        "からいです",
        "にがいです",
        "あついです"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (3. 線): コーヒーは にがいです (Cà phê đắng)."
    },
    {
      "q": "【Bài tập TV 4 (3.3)】カレーは（　　）。",
      "choices": [
        "あまいです",
        "にがいです",
        "からいです",
        "つめたいです"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (3. 線): カレーは からいです (Cà ri cay)."
    },
    {
      "q": "【Bài tập TV 4 (4.1)】Chọn từ KHÁC LOẠI với 「ふるい」 (cũ): [ ビル ・ 教会 ・ 人 ・ 車 ]",
      "choices": [
        "ビル",
        "教会",
        "人",
        "車"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (4.1): ふるい không dùng để mô tả 人 (người)."
    },
    {
      "q": "【Bài tập TV 4 (4.2)】Chọn từ KHÁC LOẠI với 「おいしい」 (ngon): [ ケーキ ・ 温泉 ・ イチゴ ・ ワイン ]",
      "choices": [
        "ケーキ",
        "温泉",
        "イチゴ",
        "ワイン"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (4.2): 温泉 (suối nước nóng) không phải đồ ăn/uống nên không đi với おいしい."
    },
    {
      "q": "【Bài tập TV 4 (4.3)】Chọn từ KHÁC LOẠI với 「ちいさい」 (nhỏ): [ 日 ・ リンゴ ・ 国 ・ ビル ]",
      "choices": [
        "日",
        "リンゴ",
        "国",
        "ビル"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (4.3): 日 (ngày) không đi với kích thước ちいさい."
    },
    {
      "q": "【Bài tập TV 4 (4.4)】Chọn từ KHÁC LOẠI với 「にぎやか」 (náo nhiệt): [ 町 ・ お祭り ・ 川 ・ パーティー ]",
      "choices": [
        "町",
        "お祭り",
        "川",
        "パーティー"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (4.4): 川 (sông) không mang tính chất náo nhiệt (にぎやか)."
    },
    {
      "q": "【Bài tập TV 4 (5.1)】この ビールは［ さむい ・ つめたい ］です。",
      "choices": [
        "さむい",
        "つめたい",
        "すずしい",
        "すくない"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (5.1): Đồ uống lạnh dùng つめたい (lạnh chạm vào/đồ ăn uống)."
    },
    {
      "q": "【Bài tập TV 4 (5.2)】ロシアの 冬は［ さむい ・ つめたい ］です。",
      "choices": [
        "さむい",
        "つめたい",
        "あたたかい",
        "すこし"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (5.2): Thời tiết lạnh dùng さむい."
    },
    {
      "q": "【Bài tập TV 4 (5.3)】タイは 雨が［ おおきい ・ おおい ］です。",
      "choices": [
        "おおきい",
        "おおい",
        "すこし",
        "ちいさい"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (5.3): Lượng mưa nhiều dùng おおい (多い)."
    },
    {
      "q": "【Bài tập TV 4 (5.5)】この 町は 緑が［ すくない ・ すこし ］です。",
      "choices": [
        "すくない",
        "すこし",
        "おおい",
        "つめたい"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (5.5): Ít về số lượng (ít cây xanh) dùng tính từ すくない."
    },
    {
      "q": "【Bài tập TV 4 (5.6)】［ すくない ・ すこし ］寒いです。",
      "choices": [
        "すくない",
        "すこし",
        "おおい",
        "おおきい"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (5.6): Bổ nghĩa mức độ cho tính từ 寒い dùng phó từ すこし (hơi lạnh)."
    },
    {
      "q": "【Bài tập TV 4 (6.2)】Tìm từ TRÁI NGHĨA với 「あたらしい」 (mới):",
      "choices": [
        "ちいさい",
        "ふるい",
        "しずか",
        "ひくい"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (6.2): あたらしい ⇔ ふるい (mới ⇔ cũ)."
    },
    {
      "q": "【Bài tập TV 4 (6.3)】Tìm từ TRÁI NGHĨA với 「にぎやか」 (náo nhiệt):",
      "choices": [
        "ゆうめい",
        "ふるい",
        "しずか",
        "すくない"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (6.3): にぎやか ⇔ しずか (náo nhiệt ⇔ yên tĩnh)."
    },
    {
      "q": "【Bài tập TV 4 (6.4)】Tìm từ TRÁI NGHĨA với 「ひくい」 (thấp):",
      "choices": [
        "たかい",
        "おおきい",
        "あつい",
        "おおい"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (6.4): ひくい ⇔ たかい (thấp ⇔ cao)."
    },
    {
      "q": "【Bài tập TV 4 (6.5)】「ひとが おおい」 ⇔ ひとが（　　）。",
      "choices": [
        "ちいさい",
        "すこし",
        "すくない",
        "ゆうめい"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 4 tr.15 (6.5): ひとがおおい ⇔ ひとがすくない (đông người ⇔ ít người)."
    }
  ],
  "5": [
    {
      "q": "【Bài tập TV 5 (1.Ví dụ)】（Quần áo phơi trên dây）→ 洗濯（　　）。",
      "choices": [
        "します",
        "作ります",
        "会います",
        "登ります"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (例): 洗濯します (giặt giũ)."
    },
    {
      "q": "【Bài tập TV 5 (1.1)】（Dùng máy hút bụi dọn phòng）→ （　　）。",
      "choices": [
        "洗濯します",
        "掃除します",
        "食事します",
        "買い物します"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (1.1): 掃除します (dọn dẹp vệ sinh)."
    },
    {
      "q": "【Bài tập TV 5 (1.2)】料理を（　　）。",
      "choices": [
        "作ります",
        "撮ります",
        "登ります",
        "会います"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (1.2): 料理を 作ります (nấu món ăn)."
    },
    {
      "q": "【Bài tập TV 5 (1.3)】レストランで（　　）。",
      "choices": [
        "洗濯します",
        "食事します",
        "掃除します",
        "登ります"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (1.3): レストランで 食事します (dùng bữa ở nhà hàng)."
    },
    {
      "q": "【Bài tập TV 5 (1.5)】恋人に（　　）。",
      "choices": [
        "会います",
        "作ります",
        "撮ります",
        "借ります"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (1.5): 恋人に 会います (gặp người yêu)."
    },
    {
      "q": "【Bài tập TV 5 (1.6)】山に（　　）。",
      "choices": [
        "入ります",
        "登ります",
        "撮ります",
        "借ります"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (1.6): 山に 登ります (leo núi)."
    },
    {
      "q": "【Bài tập TV 5 (1.7)】写真を（　　）。",
      "choices": [
        "作ります",
        "会います",
        "撮ります",
        "登ります"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (1.7): 写真を 撮ります (chụp ảnh)."
    },
    {
      "q": "【Bài tập TV 5 (2.1)】Thứ tự đúng trong ngày: ①（　　） → こんばんは (buổi tối hôm nay).",
      "choices": [
        "けさ",
        "きょう",
        "きのう",
        "あした"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (2.1): けさ (sáng nay) đối với こんばん (tối nay)."
    },
    {
      "q": "【Bài tập TV 5 (2.2-3)】Thứ tự thời gian: おととい →（ ② ）→ きょう →（ ③ ）→ あさって",
      "choices": [
        "② きのう ・ ③ あした",
        "② あした ・ ③ きのう",
        "② きょねん ・ ③ らいねん",
        "② せんしゅう ・ ③ こんしゅう"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (2.2-3): hôm kia (おととい) → hôm qua (きのう) → hôm nay (きょう) → ngày mai (あした) → ngày kia (あさって)."
    },
    {
      "q": "【Bài tập TV 5 (2.4-5)】Thứ tự năm:（ ④ năm ngoái ）→（ ⑤ năm nay ）→ らいねん",
      "choices": [
        "④ きょねん ・ ⑤ ことし",
        "④ せんげつ ・ ⑤ こんげつ",
        "④ きのう ・ ⑤ きょう",
        "④ けさ ・ ⑤ こんばん"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.18 (2.4-5): きょねん (năm ngoái) → ことし (năm nay) → らいねん (sang năm)."
    },
    {
      "q": "【Bài tập TV 5 (3)】Từ nào dưới đây là TÍNH TỪ ĐUÔI ナ (ナ形容詞)?",
      "choices": [
        "たかい",
        "いそがしい",
        "むずかしい",
        "かんたん"
      ],
      "answer": 3,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (3): かんたん（な）, すき, きらい, ひま, たいへん, きれい là ナ形容詞."
    },
    {
      "q": "【Bài tập TV 5 (3)】Nhóm nào sau đây TOÀN BỘ là TÍNH TỪ ĐUÔI イ (イ形容詞)?",
      "choices": [
        "たかい・やすい・おもしろい・たのしい",
        "すき・きらい・ひま・かんたん",
        "たいへん・きれい・たかい・やすい",
        "むずかしい・いそがしい・ひま・たのしい"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (3): たかい, やすい, おもしろい, たのしい, いそがしい, むずかしい là イ形容詞 (riêng きれい tuy đuôi い nhưng là ナ形容詞)."
    },
    {
      "q": "【Bài tập TV 5 (4.1)】毎日、アルバイトを します。［ むずかしい ・ たいへん ］です。",
      "choices": [
        "むずかしい",
        "たいへん",
        "ひま",
        "かんたん"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (4.1): Ngày nào cũng làm thêm nên たいへん (vất vả)."
    },
    {
      "q": "【Bài tập TV 5 (4.2)】温泉は［ きもちがいい ・ かんたん ］です。",
      "choices": [
        "きもちがいい",
        "かんたん",
        "むずかしい",
        "いそがしい"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (4.2): Suối nước nóng rất きもちがいい (dễ chịu, thoải mái)."
    },
    {
      "q": "【Bài tập TV 5 (4.3)】日曜日、私は どこへも 行きません。［ ひま ・ かんたん ］です。",
      "choices": [
        "ひま",
        "かんたん",
        "いそがしい",
        "たいへん"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (4.3): Chủ nhật không đi đâu cả vì ひま (rảnh rỗi)."
    },
    {
      "q": "【Bài tập TV 5 (4.4)】朝 7時から 夜 10時まで 働きます。［ おもしろい ・ いそがしい ］です。",
      "choices": [
        "おもしろい",
        "いそがしい",
        "ひま",
        "かんたん"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (4.4): Làm từ 7h sáng tới 10h tối nên rất いそがしい (bận rộn)."
    },
    {
      "q": "【Bài tập TV 5 (4.5)】毎日、恋人と 喫茶店で 勉強します。［ きもちがいい ・ たのしい ］です。",
      "choices": [
        "きもちがいい",
        "たのしい",
        "むずかしい",
        "ひま"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (4.5): Học cùng người yêu rất たのしい (vui)."
    },
    {
      "q": "【Bài tập TV 5 (4.6)】毎晩、ゲームを します。ゲームは［ おもしろい ・ たいへん ］です。",
      "choices": [
        "おもしろい",
        "たいへん",
        "きらい",
        "むずかしい"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.19 (4.6): Chơi game mỗi tối vì game おもしろい (thú vị)."
    },
    {
      "q": "【Bài tập TV 5 (tr.20)】Địa điểm cắt/làm tóc 「Hair Beauty」 trong bản đồ tr.20 là:",
      "choices": [
        "美容院（びよういん）",
        "遊園地（ゆうえんち）",
        "映画館（えいがかん）",
        "図書館（としょかん）"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 5 tr.20: Hair Beauty = 美容院 (tiệm làm tóc)."
    },
    {
      "q": "【Bài tập TV 5 (tr.20)】Công viên giải trí có vòng đu quay & tàu lượn trên bản đồ tr.20 là:",
      "choices": [
        "美容院（びよういん）",
        "遊園地（ゆうえんち）",
        "銀行（ぎんこう）",
        "スーパー"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 5 tr.20: 遊園地 (công viên giải trí)."
    }
  ],
  "6": [
    {
      "q": "【Bài tập TV 6 (1)】Nhóm từ nào liên quan đến 「水泳」(bơi lội)? [うみ・ちず・みずぎ・かしゅ]",
      "choices": [
        "うみ・みずぎ",
        "ちず・ドライブ",
        "かしゅ・コンサート",
        "ツアー・おんせん"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.21 (1): うみ (biển) và みずぎ (đồ bơi) thuộc nhóm 水泳."
    },
    {
      "q": "【Bài tập TV 6 (1)】Nhóm từ nào liên quan đến 「音楽」(âm nhạc)?",
      "choices": [
        "ちず・ドライブ・おんせん",
        "かしゅ・コンサート・カラオケ",
        "うみ・みずぎ・けしき",
        "チケット・ツアー・おんせん"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.21 (1): かしゅ (ca sĩ), コンサート (hòa nhạc), カラオケ thuộc nhóm 音楽."
    },
    {
      "q": "【Bài tập TV 6 (1.tr22)】Chữ mô tả sân bóng có người cầm gậy đánh bóng là:",
      "choices": [
        "やきゅう",
        "えいがかん",
        "ちかてつ",
        "ラーメン"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.22 (1.1): やきゅう (bóng chày)."
    },
    {
      "q": "【Bài tập TV 6 (2)】Điền vào bảng thời gian: せんしゅう →（ ① tuần này ）→（ ② tuần sau ）",
      "choices": [
        "① こんしゅう ・ ② らいしゅう",
        "① こんげつ ・ ② らいげつ",
        "① きょう ・ ② あした",
        "① ことし ・ ② らいねん"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.22 (2): せんしゅう (tuần trước) → こんしゅう (tuần này) → らいしゅう (tuần sau)."
    },
    {
      "q": "【Bài tập TV 6 (2)】Điền vào bảng thời gian: せんげつ →（ ③ tháng này ）→（ ④ tháng sau ）",
      "choices": [
        "③ こんしゅう ・ ④ らいしゅう",
        "③ こんげつ ・ ④ らいげつ",
        "③ きょう ・ ④ あした",
        "③ きのう ・ ④ あさって"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.22 (2): せんげつ (tháng trước) → こんげつ (tháng này) → らいげつ (tháng sau)."
    },
    {
      "q": "【Bài tập TV 6 (3.1)】Tên nhóm của 「水・ジュース・ワイン」 là gì?",
      "choices": [
        "食べ物（たべもの）",
        "飲み物（のみもの）",
        "料理（りょうり）",
        "季節（きせつ）"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.22 (3.1): 水・ジュース・ワイン là 飲み物 (đồ uống)."
    },
    {
      "q": "【Bài tập TV 6 (3.2)】Tên nhóm của 「パン・卵・イチゴ」 là gì?",
      "choices": [
        "食べ物（たべもの）",
        "飲み物（のみもの）",
        "季節（きせつ）",
        "音楽（おんがく）"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.22 (3.2): パン・卵・イチゴ là 食べ物 (đồ ăn)."
    },
    {
      "q": "【Bài tập TV 6 (3.3)】Tên nhóm của 「春・夏・秋・冬」 là gì?",
      "choices": [
        "食べ物（たべもの）",
        "天気（てんき）",
        "季節（きせつ）",
        "旅行（りょこう）"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 6 tr.22 (3.3): 春・夏・秋・冬 là 季節 (mùa)."
    },
    {
      "q": "【Bài tập TV 6 (4.1)】この 居酒屋は 駅から［ はやい ・ ちかい ］です。",
      "choices": [
        "はやい",
        "ちかい",
        "とおい",
        "やすい"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.1): Gần ga dùng ちかい (近い)."
    },
    {
      "q": "【Bài tập TV 6 (4.2)】この 公園は とても［ ひろい ・ やすい ］です。",
      "choices": [
        "ひろい",
        "やすい",
        "はやい",
        "ちかい"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.2): Công viên rất rộng dùng ひろい (広い)."
    },
    {
      "q": "【Bài tập TV 6 (4.3)】明日、横浜で サッカーの［ ようじ ・ しあい ］が あります。",
      "choices": [
        "ようじ",
        "しあい",
        "やくそく",
        "セール"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.3): Trận đấu bóng đá là しあい (試合)."
    },
    {
      "q": "【Bài tập TV 6 (4.4)】デパートの［ コース ・ セール ］に 行きました。",
      "choices": [
        "コース",
        "セール",
        "ツアー",
        "チケット"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.4): Đi mua sắm đợt giảm giá ở trung tâm thương mại là セール."
    },
    {
      "q": "【Bài tập TV 6 (4.5)】野球を［ します ・ あそびます ］。",
      "choices": [
        "します",
        "あそびます",
        "みます",
        "いきます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.5): Chơi môn thể thao luôn dùng します (野球をします)."
    },
    {
      "q": "【Bài tập TV 6 (4.6)】すみません。明日は 友達と［ やくそく ・ ようじ ］が ありますから……。",
      "choices": [
        "やくそく",
        "ようじ",
        "しあい",
        "セール"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.6): Đi với 友達と (có hẹn với bạn) dùng やくそく (約束)."
    },
    {
      "q": "【Bài tập TV 6 (4.7)】A: ご飯と パンと［ どちら ・ どちらも ］が 好きですか。 B: ［ どちら ・ どちらも ］好きです。",
      "choices": [
        "A: どちら / B: どちらも",
        "A: どちらも / B: どちら",
        "A: どちら / B: どちら",
        "A: どちらも / B: どちらも"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (4.7): Câu hỏi dùng どちらが, trả lời thích cả hai dùng どちらも."
    },
    {
      "q": "【Bài tập TV 6 (5)】Câu nào dùng từ 「ぜひ」 (nhất định) ĐÚNG ngữ cảnh nhất?",
      "choices": [
        "一緒にお祭りに行きませんか。…ぜひ行きたいです。",
        "タイは今、暑いですか。…はい、ぜひ暑いです。",
        "子どももチケットを買いますか。…はい、ぜひ買います。",
        "昨日のテストは難しかったですか。…はい、ぜひ難しいです。"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (5.a): ぜひ dùng kèm ý muốn/lời mời tích cực (〜たいです / 〜ましょう)."
    },
    {
      "q": "【Bài tập TV 6 (6.①)】週末、友達と（ ① ）渋谷へ 遊びに 行きました。",
      "choices": [
        "いっしょに",
        "ざんねん",
        "たべほうだい",
        "またこんど"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (6.①): 友達と いっしょに (cùng với bạn)."
    },
    {
      "q": "【Bài tập TV 6 (6.②)】パクさんは アルバイトが ありましたから、来ませんでした。（ ② ）でした。",
      "choices": [
        "いっしょに",
        "ざんねん",
        "たべほうだい",
        "またこんど"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (6.②): ざんねんでした (thật đáng tiếc)."
    },
    {
      "q": "【Bài tập TV 6 (6.③)】私たちは 渋谷で 買い物を しました。それから、（ ③ ）に 行きました。とても おいしかったです。",
      "choices": [
        "いっしょに",
        "ざんねん",
        "たべほうだい",
        "またこんど"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (6.③): たべほうだい (tiệc buffet ăn thỏa thích)."
    },
    {
      "q": "【Bài tập TV 6 (6.④)】とても おいしかったです。（ ④ ）行きたいです。",
      "choices": [
        "いっしょに",
        "ざんねん",
        "たべほうだい",
        "またこんど"
      ],
      "answer": 3,
      "explain": "Bài tập Từ vựng Bài 6 tr.23 (6.④): またこんど 行きたいです (lần tới tôi muốn đi nữa)."
    }
  ],
  "7": [
    {
      "q": "【Bài tập TV 7 (1.tr25)】Trong phòng bếp: 「まど・れいぞうこ・はし・ナイフ」 nghĩa nào là 'tủ lạnh'?",
      "choices": [
        "まど",
        "れいぞうこ",
        "はし",
        "コップ"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 7 tr.25 (1): れいぞうこ = tủ lạnh; まど = cửa sổ; はし = đũa; コップ = cốc."
    },
    {
      "q": "【Bài tập TV 7 (1.tr25)】Đồ dùng trên bàn ăn gồm: 「おさら・コップ・ナイフ・はし」. Từ nào là 'đĩa'?",
      "choices": [
        "おさら",
        "コップ",
        "ナイフ",
        "テーブル"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.25 (1): おさら = cái đĩa."
    },
    {
      "q": "【Bài tập TV 7 (1.tr26)】Cửa soát vé tự động ở nhà ga trên bản đồ tr.26 gọi là gì?",
      "choices": [
        "かいさつ",
        "ポスト",
        "バスてい",
        "こうばん"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (1.①): かいさつ (改札 - cửa soát vé)."
    },
    {
      "q": "【Bài tập TV 7 (1.tr26)】Đồn cảnh sát nhỏ có chữ 「POLICE」 trên bản đồ tr.26 là:",
      "choices": [
        "かいさつ",
        "ポスト",
        "こうばん",
        "じどうはんばいき"
      ],
      "answer": 2,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (1.④): こうばん (交番 - đồn cảnh sát)."
    },
    {
      "q": "【Bài tập TV 7 (1.tr26)】Máy bán nước tự động trên bản đồ tr.26 là:",
      "choices": [
        "バスてい",
        "じどうはんばいき",
        "ポスト",
        "かいさつ"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (1.⑤): じどうはんばいき (自動販売機)."
    },
    {
      "q": "【Bài tập TV 7 (2.1)】お皿を（　　）。",
      "choices": [
        "あらいます",
        "かきます",
        "かけます",
        "うたいます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (2.1): お皿を あらいます (rửa đĩa)."
    },
    {
      "q": "【Bài tập TV 7 (2.2)】名前を（　　）。",
      "choices": [
        "かきます",
        "あらいます",
        "ひきます",
        "すいます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (2.2): 名前を かきます (viết tên)."
    },
    {
      "q": "【Bài tập TV 7 (2.3)】電話を（　　）。",
      "choices": [
        "かけます",
        "ひきます",
        "うたいます",
        "あらいます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (2.3): 電話を かけます (gọi điện thoại)."
    },
    {
      "q": "【Bài tập TV 7 (2.4)】歌を（　　）。",
      "choices": [
        "うたいます",
        "ひきます",
        "すいます",
        "かきます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (2.4): 歌を うたいます (hát bài hát)."
    },
    {
      "q": "【Bài tập TV 7 (2.5)】ギターを（　　）。",
      "choices": [
        "ひきます",
        "うたいます",
        "すいます",
        "かけます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (2.5): ギターを ひきます (chơi đàn guitar)."
    },
    {
      "q": "【Bài tập TV 7 (2.6)】たばこを（　　）。",
      "choices": [
        "すいます",
        "うたいます",
        "ひきます",
        "かけます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.26 (2.6): たばこを すいます (hút thuốc lá)."
    },
    {
      "q": "【Bài tập TV 7 (3.1)】Cái bút nằm dưới tờ báo → ペンは 新聞の（　　）に あります。",
      "choices": [
        "した",
        "うえ",
        "あいだ",
        "なか"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (3.1): Bút nằm dưới tờ báo = 新聞の した (dưới)."
    },
    {
      "q": "【Bài tập TV 7 (3.2)】Cái bút nằm giữa hai cuốn sách → ペンは 本と 本の（　　）に あります。",
      "choices": [
        "あいだ",
        "うえ",
        "なか",
        "した"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (3.2): Ở giữa hai vật = Aと Bの あいだ (間)."
    },
    {
      "q": "【Bài tập TV 7 (4.1)】コーヒーに［ さとう ・ しお ］を 入れます。",
      "choices": [
        "さとう",
        "しお",
        "しょうゆ",
        "たばこ"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (4.1): Cho đường (さとう) vào cà phê."
    },
    {
      "q": "【Bài tập TV 7 (4.2)】A: パクさん、すみませんが、消しゴムを［ かりて ・ かして ］ください。 B: はい、どうぞ。",
      "choices": [
        "かりて",
        "かして",
        "とって",
        "おいて"
      ],
      "answer": 1,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (4.2): Nhờ người khác cho mình mượn dùng かして ください (貸す)."
    },
    {
      "q": "【Bài tập TV 7 (4.3)】A: スープの［ つくりかた ・ しかた ］を 教えてください。 B: いいですよ。",
      "choices": [
        "つくりかた",
        "しかた",
        "かきかた",
        "よみかた"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (4.3): Cách làm/nấu món súp dùng つくりかた (作り方)."
    },
    {
      "q": "【Bài tập TV 7 (4.4)】A: 暑いですね。窓を［ あけましょうか ・ しめましょうか ］。 B: はい、お願いします。",
      "choices": [
        "あけましょうか",
        "しめましょうか",
        "けしましょうか",
        "とめましょうか"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (4.4): Trời nóng nên đề nghị mở cửa sổ (あけましょうか)."
    },
    {
      "q": "【Bài tập TV 7 (5.1)】Từ TRÁI NGHĨA với 「いれます」 (cho vào) là:",
      "choices": [
        "だします",
        "しめます",
        "もっていきます",
        "あけます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (5.1): いれます ⇔ だします (cho vào ⇔ lấy ra)."
    },
    {
      "q": "【Bài tập TV 7 (5.2)】Từ TRÁI NGHĨA với 「もってきます」 (mang đến) là:",
      "choices": [
        "もっていきます",
        "だします",
        "しめます",
        "かりてきます"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (5.2): もってきます ⇔ もっていきます (mang đến ⇔ mang đi)."
    },
    {
      "q": "【Bài tập TV 7 (5.4-5)】Chọn cặp TRÁI NGHĨA đúng: 「そと」 (ngoài) ⇔ （　　） / 「うしろ」 (sau) ⇔ （　　）",
      "choices": [
        "なか / まえ",
        "まえ / なか",
        "ひだり / みぎ",
        "うえ / した"
      ],
      "answer": 0,
      "explain": "Bài tập Từ vựng Bài 7 tr.27 (5.3-4): そと ⇔ なか (ngoài ⇔ trong); うしろ ⇔ まえ (sau ⇔ trước)."
    }
  ]
};

const KANJI_EXAM_BANK = {
  "1": [
    {
      "q": "「わたし」の 漢字は（　　）です。",
      "choices": ["人", "私", "本", "日"],
      "answer": 1,
      "explain": "私（わたし）: Tôi."
    },
    {
      "q": "「にほんじん」の 漢字は（　　）です。",
      "choices": ["日本人", "日本語", "日本語学校", "日本"],
      "answer": 0,
      "explain": "日本人（にほんじん）: Người Nhật."
    },
    {
      "q": "「〜さい」（tuổi）の 漢字は（　　）です。",
      "choices": ["〜人", "〜語", "〜才", "〜生"],
      "answer": 2,
      "explain": "〜才（〜さい）: ~ tuổi (cách viết chuẩn trong JPD113 & Speaking)."
    },
    {
      "q": "「だいがくせい」の 漢字は（　　）です。",
      "choices": ["大学", "学校", "大学生", "日本人"],
      "answer": 2,
      "explain": "大学生（だいがくせい）: Sinh viên đại học."
    },
    {
      "q": "「だいがく」の 漢字は（　　）です。",
      "choices": ["大学", "学校", "大学生", "日本語"],
      "answer": 0,
      "explain": "大学（だいがく）: Trường đại học."
    },
    {
      "q": "「がくせい」の 漢字は（　　）です。",
      "choices": ["学校", "大学", "学生", "日本語学校"],
      "answer": 2,
      "explain": "学生（がくせい）: Học sinh, sinh viên."
    },
    {
      "q": "「ひと」の 漢字は（　　）です。",
      "choices": ["私", "人", "生", "日"],
      "answer": 1,
      "explain": "人（ひと）: Người."
    },
    {
      "q": "「にほんご」の 漢字は（　　）です。",
      "choices": ["日本語", "日本人", "日本", "大学"],
      "answer": 0,
      "explain": "日本語（にほんご）: Tiếng Nhật."
    },
    {
      "q": "「がっこう」の 漢字は（　　）です。",
      "choices": ["大学", "学校", "大学生", "日本"],
      "answer": 1,
      "explain": "学校（がっこう）: Trường học."
    },
    {
      "q": "「私」の よみかたは（　　）です。",
      "choices": ["ひと", "わたし", "ほん", "せい"],
      "answer": 1,
      "explain": "私（わたし）: Tôi."
    },
    {
      "q": "「20才」の よみかたは（　　）です。",
      "choices": ["20さい", "20じん", "20ご", "20ほん"],
      "answer": 0,
      "explain": "才（さい）: Tuổi."
    },
    {
      "q": "「日本」の よみかたは（　　）です。",
      "choices": ["にほんご", "にほんじん", "にほん", "がっこう"],
      "answer": 2,
      "explain": "日本（にほん）: Nhật Bản."
    },
    {
      "q": "「大学」の よみかたは（　　）です。",
      "choices": ["がっこう", "だいがく", "だいがくせい", "にほんご"],
      "answer": 1,
      "explain": "大学（だいがく）: Đại học."
    },
    {
      "q": "「日本語学校」の よみかたは（　　）です。",
      "choices": ["にほんごがっこう", "にっぽんがっこう", "だいがくがっこう", "にほんじんがっこう"],
      "answer": 0,
      "explain": "日本語学校（にほんごがっこう）: Trường tiếng Nhật."
    },
    {
      "q": "「本」の よみかたは（　　）です。",
      "choices": ["ひと", "わたし", "ほん", "さい"],
      "answer": 2,
      "explain": "本（ほん）: Sách."
    },
    {
      "q": "「大学生」の よみかたは（　　）です。",
      "choices": ["だいがく", "がっこう", "だいがくせい", "にほんじん"],
      "answer": 2,
      "explain": "大学生（だいがくせい）: Sinh viên đại học."
    }
  ],
  "2": [
    {
      "q": "「ひとつ」の 漢字は（　　）です。",
      "choices": ["一つ", "二つ", "三つ", "五つ"],
      "answer": 0,
      "explain": "一つ（ひとつ）: 1 cái."
    },
    {
      "q": "「ふたつ」の 漢字は（　　）です。",
      "choices": ["一つ", "二つ", "三つ", "七つ"],
      "answer": 1,
      "explain": "二つ（ふたつ）: 2 cái."
    },
    {
      "q": "「みっつ」の 漢字は（　　）です。",
      "choices": ["二つ", "五つ", "三つ", "七つ"],
      "answer": 2,
      "explain": "三つ（みっつ）: 3 cái."
    },
    {
      "q": "「いつつ」の 漢字は（　　）です。",
      "choices": ["三つ", "七つ", "一つ", "五つ"],
      "answer": 3,
      "explain": "五つ（いつつ）: 5 cái."
    },
    {
      "q": "「ななつ」の 漢字は（　　）です。",
      "choices": ["五つ", "七つ", "三つ", "二つ"],
      "answer": 1,
      "explain": "七つ（ななつ）: 7 cái."
    },
    {
      "q": "「ひとり」の 漢字は（　　）です。",
      "choices": ["一人", "二人", "三人", "五人"],
      "answer": 0,
      "explain": "一人（ひとり）: 1 người."
    },
    {
      "q": "「ふたり」の 漢字は（　　）です。",
      "choices": ["一人", "二人", "七人", "十人"],
      "answer": 1,
      "explain": "二人（ふたり）: 2 người."
    },
    {
      "q": "「いちえん」の 漢字は（　　）です。",
      "choices": ["一円", "十円", "一人", "一日"],
      "answer": 0,
      "explain": "一円（いちえん）: 1 yên."
    },
    {
      "q": "「じゅうえん」の 漢字は（　　）です。",
      "choices": ["一円", "十円", "十人", "一才"],
      "answer": 1,
      "explain": "十円（じゅうえん）: 10 yên."
    },
    {
      "q": "「いちにち」の 漢字は（　　）です。",
      "choices": ["一人", "一円", "一日", "十人"],
      "answer": 2,
      "explain": "一日（いちにち）: 1 ngày."
    },
    {
      "q": "「二人」の よみかたは（　　）です。",
      "choices": ["ににん", "ふたり", "ひとり", "さんにん"],
      "answer": 1,
      "explain": "二人 đọc đặc biệt là ふたり (2 người)."
    },
    {
      "q": "「一人で」の よみかたは（　　）です。",
      "choices": ["いちにんで", "ひとりで", "ふたりで", "いちどで"],
      "answer": 1,
      "explain": "一人で（ひとりで）: Một mình."
    },
    {
      "q": "「五つ」の よみかたは（　　）です。",
      "choices": ["ごつ", "いつつ", "みっつ", "ななつ"],
      "answer": 1,
      "explain": "五つ（いつつ）: 5 cái."
    },
    {
      "q": "「三人」の よみかたは（　　）です。",
      "choices": ["みっにん", "さんにん", "ごにん", "ふたり"],
      "answer": 1,
      "explain": "三人（さんにん）: 3 người."
    },
    {
      "q": "「十円」の よみかたは（　　）です。",
      "choices": ["じゅうえん", "いちえん", "とおえん", "じゅうにん"],
      "answer": 0,
      "explain": "十円（じゅうえん）: 10 yên."
    },
    {
      "q": "「25才」の 「25」の 漢字は（　　）です。",
      "choices": ["二十五", "三十五", "二十七", "十五"],
      "answer": 0,
      "explain": "25 = 二十五 (にじゅうご)."
    }
  ],
  "3": [
    {
      "q": "「なんようび」の 漢字は（　　）です。",
      "choices": ["何曜日", "何時", "何分", "何年"],
      "answer": 0,
      "explain": "何曜日（なんようび）: Thứ mấy."
    },
    {
      "q": "「げつようび」の 漢字は（　　）です。",
      "choices": ["月曜日", "火曜日", "水曜日", "木曜日"],
      "answer": 0,
      "explain": "月曜日（げつようび）: Thứ Hai."
    },
    {
      "q": "「かようび」の 漢字は（　　）です。",
      "choices": ["火曜日", "水曜日", "金曜日", "土曜日"],
      "answer": 0,
      "explain": "火曜日（かようび）: Thứ Ba."
    },
    {
      "q": "「すいようび」の 漢字は（　　）です。",
      "choices": ["水曜日", "木曜日", "金曜日", "土曜日"],
      "answer": 0,
      "explain": "水曜日（すいようび）: Thứ Tư."
    },
    {
      "q": "「もくようび」の 漢字は（　　）です。",
      "choices": ["木曜日", "金曜日", "土曜日", "日曜日"],
      "answer": 0,
      "explain": "木曜日（もくようび）: Thứ Năm."
    },
    {
      "q": "「きんようび」の 漢字は（　　）です。",
      "choices": ["金曜日", "木曜日", "土曜日", "日曜日"],
      "answer": 0,
      "explain": "金曜日（きんようび）: Thứ Sáu."
    },
    {
      "q": "「どようび」の 漢字は（　　）です。",
      "choices": ["土曜日", "日曜日", "月曜日", "火曜日"],
      "answer": 0,
      "explain": "土曜日（どようび）: Thứ Bảy."
    },
    {
      "q": "「にちようび」の 漢字は（　　）です。",
      "choices": ["日曜日", "月曜日", "火曜日", "水曜日"],
      "answer": 0,
      "explain": "日曜日（にちようび）: Chủ Nhật."
    },
    {
      "q": "「おかね」の 漢字は（　　）です。",
      "choices": ["お金", "お水", "お火", "お木"],
      "answer": 0,
      "explain": "お金（おかね）: Tiền."
    },
    {
      "q": "「しちじ」の 漢字は（　　）です。",
      "choices": ["七時", "五時", "二時", "一時"],
      "answer": 0,
      "explain": "七時（しちじ）: 7 giờ (không đọc ななじ)."
    },
    {
      "q": "「いちねんせい」の 漢字は（　　）です。",
      "choices": ["一年生", "二年生", "三年生", "何年生"],
      "answer": 0,
      "explain": "一年生（いちねんせい）: Sinh viên năm nhất."
    },
    {
      "q": "「じゅっぷん」の 漢字は（　　）です。",
      "choices": ["十分", "十時", "五分", "何分"],
      "answer": 0,
      "explain": "十分（じゅっぷん / じっぷん）: 10 phút."
    },
    {
      "q": "「じかん」の 漢字は（　　）です。",
      "choices": ["時間", "何時", "一年", "一月"],
      "answer": 0,
      "explain": "時間（じかん）: Thời gian / ~ tiếng đồng hồ."
    },
    {
      "q": "「いちがつ」の 漢字は（　　）です。",
      "choices": ["一月", "五月", "七月", "一年"],
      "answer": 0,
      "explain": "一月（いちがつ）: Tháng 1."
    },
    {
      "q": "「しちがつ」の 漢字は（　　）です。",
      "choices": ["七月", "五月", "一月", "七時"],
      "answer": 0,
      "explain": "七月（しちがつ）: Tháng 7 (đọc しちがつ)."
    },
    {
      "q": "「何年」の よみかたは（　　）です。",
      "choices": ["なんねん", "なにねん", "なんとし", "なんがつ"],
      "answer": 0,
      "explain": "何年（なんねん）: Năm nào / mấy năm."
    }
  ],
  "4": [
    {
      "q": "「東京」の よみかたは（　　）です。",
      "choices": [
        "とうきょう",
        "ひがしきょう",
        "とうけい",
        "とうきょ"
      ],
      "answer": 0,
      "explain": "東京（とうきょう）: Thủ đô Tokyo."
    },
    {
      "q": "「ひがし」の 漢字は（　　）です。",
      "choices": [
        "北",
        "東",
        "前",
        "名"
      ],
      "answer": 1,
      "explain": "東（ひがし）: Hướng đông."
    },
    {
      "q": "「なまえ」の 漢字は（　　）です。",
      "choices": [
        "名前",
        "前日",
        "国語",
        "男女"
      ],
      "answer": 0,
      "explain": "名前（なまえ）: Tên."
    },
    {
      "q": "「まえ」の 漢字は（　　）です。",
      "choices": [
        "名",
        "東",
        "前",
        "国"
      ],
      "answer": 2,
      "explain": "前（まえ）: Phía trước."
    },
    {
      "q": "「前日」の よみかたは（　　）です。",
      "choices": [
        "まえひ",
        "ぜんじつ",
        "ぜんにち",
        "まえにち"
      ],
      "answer": 1,
      "explain": "前日（ぜんじつ）: Ngày hôm trước."
    },
    {
      "q": "「京」（東京）の おんよみは（　　）です。",
      "choices": [
        "きょう",
        "とう",
        "けい",
        "きょ"
      ],
      "answer": 0,
      "explain": "京（きょう）: Kinh trong 東京（とうきょう）."
    },
    {
      "q": "「くに」の 漢字は（　　）です。",
      "choices": [
        "区",
        "市",
        "国",
        "京"
      ],
      "answer": 2,
      "explain": "国（くに）: Đất nước, quốc gia."
    },
    {
      "q": "「がいこく」の 漢字は（　　）です。",
      "choices": [
        "外国",
        "国語",
        "東京",
        "名前"
      ],
      "answer": 0,
      "explain": "外国（がいこく）: Nước ngoài."
    },
    {
      "q": "「国語」の よみかたは（　　）です。",
      "choices": [
        "くにご",
        "こくご",
        "こくこ",
        "くにこ"
      ],
      "answer": 1,
      "explain": "国語（こくご）: Quốc ngữ."
    },
    {
      "q": "「男の人」の よみかたは（　　）です。",
      "choices": [
        "おんなのひと",
        "おとこのひと",
        "だんのひと",
        "なんのひと"
      ],
      "answer": 1,
      "explain": "男の人（おとこのひと）: Người đàn ông."
    },
    {
      "q": "「おんな」の 漢字は（　　）です。",
      "choices": [
        "男",
        "女",
        "人",
        "名"
      ],
      "answer": 1,
      "explain": "女（おんな）: Phụ nữ."
    },
    {
      "q": "「女の人」の よみかたは（　　）です。",
      "choices": [
        "おとこのひと",
        "じょのひと",
        "おんなのひと",
        "にょのひと"
      ],
      "answer": 2,
      "explain": "女の人（おんなのひと）: Người phụ nữ."
    },
    {
      "q": "「男女」の よみかたは（　　）です。",
      "choices": [
        "おとこおんな",
        "だんじょ",
        "なんじょ",
        "だんにょ"
      ],
      "answer": 1,
      "explain": "男女（だんじょ）: Nam nữ."
    },
    {
      "q": "「〜く」（Quận）の 漢字は（　　）です。",
      "choices": [
        "市",
        "国",
        "区",
        "京"
      ],
      "answer": 2,
      "explain": "区（く）: Quận, khu."
    },
    {
      "q": "「〜し」（Thành phố）の 漢字は（　　）です。",
      "choices": [
        "区",
        "市",
        "東",
        "前"
      ],
      "answer": 1,
      "explain": "市（し）: Thành phố (ví dụ ホーチミン市)."
    },
    {
      "q": "「とうきょう」の 「京」は どれですか。",
      "choices": [
        "東",
        "市",
        "京",
        "名"
      ],
      "answer": 2,
      "explain": "京（きょう）trong 東京 (Tokyo)."
    }
  ],
  "5": [
    {
      "q": "「せんせい」の 漢字は（　　）です。",
      "choices": [
        "学生",
        "先生",
        "先月",
        "先週"
      ],
      "answer": 1,
      "explain": "先生（せんせい）: Giáo viên."
    },
    {
      "q": "「せんげつ」の 漢字は（　　）です。",
      "choices": [
        "先週",
        "先日",
        "先月",
        "毎月"
      ],
      "answer": 2,
      "explain": "先月（せんげつ）: Tháng trước."
    },
    {
      "q": "「せんしゅう」の 漢字は（　　）です。",
      "choices": [
        "毎週",
        "先月",
        "先週",
        "一週間"
      ],
      "answer": 2,
      "explain": "先週（せんしゅう）: Tuần trước."
    },
    {
      "q": "「いっしゅうかん」の 漢字は（　　）です。",
      "choices": [
        "先週",
        "一週間",
        "毎週",
        "先日"
      ],
      "answer": 1,
      "explain": "一週間（いっしゅうかん）: Một tuần."
    },
    {
      "q": "「まいにち」の 漢字は（　　）です。",
      "choices": [
        "毎週",
        "毎月",
        "毎年",
        "毎日"
      ],
      "answer": 3,
      "explain": "毎日（まいにち）: Mỗi ngày."
    },
    {
      "q": "「まいしゅう」の 漢字は（　　）です。",
      "choices": [
        "毎週",
        "先週",
        "毎日",
        "毎年"
      ],
      "answer": 0,
      "explain": "毎週（まいしゅう）: Mỗi tuần."
    },
    {
      "q": "「まいとし」の 漢字は（　　）です。",
      "choices": [
        "毎日",
        "毎月",
        "毎年",
        "毎週"
      ],
      "answer": 2,
      "explain": "毎年（まいとし / まいねん）: Mỗi năm."
    },
    {
      "q": "「午後」の よみかたは（　　）です。",
      "choices": [
        "ごぜん",
        "ごご",
        "ぜんご",
        "うしろ"
      ],
      "answer": 1,
      "explain": "午後（ごご）: Buổi chiều (PM)."
    },
    {
      "q": "「うしろ」の 漢字は（　　）です。",
      "choices": [
        "前",
        "後",
        "先",
        "午"
      ],
      "answer": 1,
      "explain": "後ろ（うしろ）: Phía sau."
    },
    {
      "q": "「前後」の よみかたは（　　）です。",
      "choices": [
        "まえうしろ",
        "ぜんご",
        "ごぜん",
        "せんご"
      ],
      "answer": 1,
      "explain": "前後（ぜんご）: Trước sau."
    },
    {
      "q": "「見学」の よみかたは（　　）です。",
      "choices": [
        "みがく",
        "けんがく",
        "みもの",
        "けんぶつ"
      ],
      "answer": 1,
      "explain": "見学（けんがく）: Tham quan học tập."
    },
    {
      "q": "「食事」の よみかたは（　　）です。",
      "choices": [
        "たべこと",
        "しょくじ",
        "いんしょく",
        "たべもの"
      ],
      "answer": 1,
      "explain": "食事（しょくじ）: Bữa ăn."
    },
    {
      "q": "「たべもの」の 漢字は（　　）です。",
      "choices": [
        "飲み物",
        "買い物",
        "食べ物",
        "見物"
      ],
      "answer": 2,
      "explain": "食べ物（たべもの）: Đồ ăn."
    },
    {
      "q": "「のみもの」の 漢字は（　　）です。",
      "choices": [
        "飲み物",
        "食べ物",
        "飲み水",
        "飲食"
      ],
      "answer": 0,
      "explain": "飲み物（のみもの）: Đồ uống."
    },
    {
      "q": "「飲食」の よみかたは（　　）です。",
      "choices": [
        "のむたべる",
        "いんしょく",
        "しょくいん",
        "のみくい"
      ],
      "answer": 1,
      "explain": "飲食（いんしょく）: Ẩm thực (ăn uống)."
    },
    {
      "q": "「かいもの」の 漢字は（　　）です。",
      "choices": [
        "食べ物",
        "飲み物",
        "買い物",
        "見物"
      ],
      "answer": 2,
      "explain": "買い物（かいもの）: Mua sắm."
    },
    {
      "q": "「見物」の よみかたは（　　）です。",
      "choices": [
        "みもの",
        "けんぶつ",
        "じんぶつ",
        "けんがく"
      ],
      "answer": 1,
      "explain": "見物（けんぶつ）: Ngắm cảnh, tham quan."
    },
    {
      "q": "「いきます」の 漢字は（　　）です。",
      "choices": [
        "買います",
        "行きます",
        "見ます",
        "休みます"
      ],
      "answer": 1,
      "explain": "行きます（いきます）: Đi."
    },
    {
      "q": "「休日」の よみかたは（　　）です。",
      "choices": [
        "やすみひ",
        "きゅうじつ",
        "やすみのひ",
        "きゅうにち"
      ],
      "answer": 1,
      "explain": "休日（きゅうじつ）: Ngày nghỉ."
    },
    {
      "q": "「やすみます」の 漢字は（　　）です。",
      "choices": [
        "見ます",
        "行きます",
        "買います",
        "休みます"
      ],
      "answer": 3,
      "explain": "休みます（やすみます）: Nghỉ ngơi."
    }
  ],
  "6": [
    {
      "q": "「きょう」の 漢字は（　　）です。",
      "choices": [
        "今年",
        "今日",
        "今月",
        "今週"
      ],
      "answer": 1,
      "explain": "今日（きょう）: Hôm nay."
    },
    {
      "q": "「ことし」の 漢字は（　　）です。",
      "choices": [
        "今日",
        "今年",
        "来年",
        "今月"
      ],
      "answer": 1,
      "explain": "今年（ことし）: Năm nay."
    },
    {
      "q": "「こんしゅう」の 漢字は（　　）です。",
      "choices": [
        "今週",
        "来週",
        "先週",
        "毎週"
      ],
      "answer": 0,
      "explain": "今週（こんしゅう）: Tuần này."
    },
    {
      "q": "「らいげつ」の 漢字は（　　）です。",
      "choices": [
        "今月",
        "先月",
        "来月",
        "毎月"
      ],
      "answer": 2,
      "explain": "来月（らいげつ）: Tháng tới."
    },
    {
      "q": "「らいにち」の 漢字は（　　）です。",
      "choices": [
        "来年",
        "来日",
        "帰国",
        "来週"
      ],
      "answer": 1,
      "explain": "来日（らいにち）: Đến Nhật Bản."
    },
    {
      "q": "「きこく」の 漢字は（　　）です。",
      "choices": [
        "来日",
        "帰国",
        "国会",
        "会社"
      ],
      "answer": 1,
      "explain": "帰国（きこく）: Về nước."
    },
    {
      "q": "「かえります」の 漢字は（　　）です。",
      "choices": [
        "来ます",
        "会います",
        "帰ります",
        "聞きます"
      ],
      "answer": 2,
      "explain": "帰ります（かえります）: Trở về."
    },
    {
      "q": "「かいしゃ」の 漢字は（　　）です。",
      "choices": [
        "社会",
        "会社",
        "会話",
        "会見"
      ],
      "answer": 1,
      "explain": "会社（かいしゃ）: Công ty."
    },
    {
      "q": "「社会」の 読み方は（　　）です。",
      "choices": [
        "かいしゃ",
        "しゃかい",
        "こっかい",
        "かいわ"
      ],
      "answer": 1,
      "explain": "社会（しゃかい）: Xã hội."
    },
    {
      "q": "「しんぶん」の 漢字は（　　）です。",
      "choices": [
        "読書",
        "新聞",
        "会話",
        "辞書"
      ],
      "answer": 1,
      "explain": "新聞（しんぶん）: Báo chí."
    },
    {
      "q": "「どくしょ」の 漢字は（　　）です。",
      "choices": [
        "辞書",
        "読書",
        "読み物",
        "書き物"
      ],
      "answer": 1,
      "explain": "読書（どくしょ）: Đọc sách."
    },
    {
      "q": "「じしょ」の 漢字は（　　）です。",
      "choices": [
        "読書",
        "辞書",
        "新聞",
        "言語"
      ],
      "answer": 1,
      "explain": "辞書（じしょ）: Từ điển."
    },
    {
      "q": "「でんわ」の 漢字は（　　）です。",
      "choices": [
        "会話",
        "電話",
        "言語",
        "言葉"
      ],
      "answer": 1,
      "explain": "電話（でんわ）: Điện thoại."
    },
    {
      "q": "「かいわ」の 漢字は（　　）です。",
      "choices": [
        "電話",
        "会見",
        "会話",
        "会社"
      ],
      "answer": 2,
      "explain": "会話（かいわ）: Hội thoại."
    },
    {
      "q": "「おてら」の 漢字は（　　）です。",
      "choices": [
        "お寺",
        "水田",
        "貝",
        "門"
      ],
      "answer": 0,
      "explain": "お寺（おてら）: Chùa."
    },
    {
      "q": "「ことば」の 漢字は（　　）です。",
      "choices": [
        "言語",
        "言葉",
        "会話",
        "話"
      ],
      "answer": 1,
      "explain": "言葉（ことば）: Từ vựng, lời nói."
    },
    {
      "q": "「げんご」の 漢字は（　　）です。",
      "choices": [
        "言葉",
        "言語",
        "会話",
        "電話"
      ],
      "answer": 1,
      "explain": "言語（げんご）: Ngôn ngữ."
    },
    {
      "q": "「水田」の 読み方は（　　）です。",
      "choices": [
        "みずた",
        "すいでん",
        "すいりょく",
        "たんぼ"
      ],
      "answer": 1,
      "explain": "水田（すいでん）: Ruộng lúa nước."
    },
    {
      "q": "「ちから」の 漢字は（　　）です。",
      "choices": [
        "田",
        "貝",
        "力",
        "門"
      ],
      "answer": 2,
      "explain": "力（ちから）: Sức lực."
    },
    {
      "q": "「大学の門」の 「門」の 読み方は（　　）です。",
      "choices": [
        "まど",
        "もん",
        "てん",
        "べん"
      ],
      "answer": 1,
      "explain": "門（もん）: Cánh cổng."
    }
  ],
  "7": [
    {
      "q": "「ぎゅうにく」の 漢字は（　　）です。",
      "choices": [
        "豚肉",
        "鶏肉",
        "牛肉",
        "料理"
      ],
      "answer": 2,
      "explain": "牛肉（ぎゅうにく）: Thịt bò."
    },
    {
      "q": "「ぶたにく」の 漢字は（　　）です。",
      "choices": [
        "牛肉",
        "豚肉",
        "鶏肉",
        "野菜"
      ],
      "answer": 1,
      "explain": "豚肉（ぶたにく）: Thịt heo."
    },
    {
      "q": "「とりにく」の 漢字は（　　）です。",
      "choices": [
        "鶏肉",
        "牛肉",
        "豚肉",
        "肉"
      ],
      "answer": 0,
      "explain": "鶏肉（とりにく）: Thịt gà."
    },
    {
      "q": "「りょうきん」の 漢字は（　　）です。",
      "choices": [
        "料理",
        "料金",
        "野菜",
        "半分"
      ],
      "answer": 1,
      "explain": "料金（りょうきん）: Tiền phí, cước phí."
    },
    {
      "q": "「りょうり」の 漢字は（　　）です。",
      "choices": [
        "料金",
        "料理",
        "牛肉",
        "野菜"
      ],
      "answer": 1,
      "explain": "料理（りょうり）: Món ăn / nấu ăn."
    },
    {
      "q": "「やさい」の 漢字は（　　）です。",
      "choices": [
        "料理",
        "野菜",
        "長野",
        "半分"
      ],
      "answer": 1,
      "explain": "野菜（やさい）: Rau củ."
    },
    {
      "q": "「長野」の 読み方は（　　）です。",
      "choices": [
        "ながの",
        "ながや",
        "ちょうや",
        "ちょうの"
      ],
      "answer": 0,
      "explain": "長野（ながの）: Tỉnh Nagano (Nhật Bản)."
    },
    {
      "q": "「はんぶん」の 漢字は（　　）です。",
      "choices": [
        "半年",
        "半日",
        "半分",
        "大半"
      ],
      "answer": 2,
      "explain": "半分（はんぶん）: Một nửa."
    },
    {
      "q": "「はんとし」の 漢字は（　　）です。",
      "choices": [
        "半日",
        "半月",
        "半年",
        "半分"
      ],
      "answer": 2,
      "explain": "半年（はんとし）: Nửa năm."
    },
    {
      "q": "「いちじはん」の 漢字は（　　）です。",
      "choices": [
        "一時半",
        "七時半",
        "半日",
        "半分"
      ],
      "answer": 0,
      "explain": "一時半（いちじはん）: 1 giờ rưỡi."
    },
    {
      "q": "「おとな」の 漢字は（　　）です。",
      "choices": [
        "小人",
        "大人",
        "大学",
        "大会"
      ],
      "answer": 1,
      "explain": "大人（おとな）: Người lớn."
    },
    {
      "q": "「だいがくせい」の 漢字は（　　）です。",
      "choices": [
        "大学生",
        "小学生",
        "小学校",
        "大人"
      ],
      "answer": 0,
      "explain": "大学生（だいがくせい）: Sinh viên đại học."
    },
    {
      "q": "「大会」の 読み方は（　　）です。",
      "choices": [
        "おおかぜ",
        "たいかい",
        "だいかい",
        "たいはん"
      ],
      "answer": 1,
      "explain": "大会（たいかい）: Đại hội, giải đấu."
    },
    {
      "q": "「大半」の 読み方は（　　）です。",
      "choices": [
        "だいはん",
        "たいはん",
        "おおはん",
        "はんぶん"
      ],
      "answer": 1,
      "explain": "大半（たいはん）: Phần lớn."
    },
    {
      "q": "「しょうがっこう」の 漢字は（　　）です。",
      "choices": [
        "小学校",
        "小学生",
        "大学",
        "小人"
      ],
      "answer": 0,
      "explain": "小学校（しょうがっこう）: Trường tiểu học."
    },
    {
      "q": "「しょうがくせい」の 漢字は（　　）です。",
      "choices": [
        "小学生",
        "大学生",
        "小人",
        "小学校"
      ],
      "answer": 0,
      "explain": "小学生（しょうがくせい）: Học sinh tiểu học."
    }
  ]
};

const KANJI_DEEP_BANK = {
  "1": [
    {
      "category": "onkun",
      "q": "Chữ「人」trong cụm「日本人」được đọc theo âm On là gì?",
      "choices": ["ひと", "じん", "にん", "いち"],
      "answer": 1,
      "explain": "人 đọc âm Kun là ひと (người), nhưng khi ghép sau tên nước đọc âm On là 〜じん (日本人 = にほんじん)."
    },
    {
      "category": "onkun",
      "q": "Chữ「人」đứng riêng trong「あの人」được đọc theo âm Kun là gì?",
      "choices": ["じん", "にん", "ひと", "がい"],
      "answer": 2,
      "explain": "Khi đứng độc lập chỉ người, 人 đọc âm Kun là ひと."
    },
    {
      "category": "onkun",
      "q": "Chữ「才」trong Speaking dùng để nói về tuổi (ví dụ「20才」) đọc là gì?",
      "choices": ["さい", "せい", "じん", "ご"],
      "answer": 0,
      "explain": "才 (âm Hán Việt: TÀI) viết tắt thay cho 歳, đọc là 〜さい."
    },
    {
      "category": "compound",
      "q": "Ghép「学」+「校」thành cụm từ hay dùng có nghĩa là gì?",
      "choices": ["大学 (đại học)", "大学生 (sinh viên đại học)", "学校 (trường học)", "日本語 (tiếng Nhật)"],
      "answer": 2,
      "explain": "学校（がっこう）: Trường học (ghép On: がっ + こう)."
    },
    {
      "category": "compound",
      "q": "Ghép「日」+「本」+「語」tạo thành từ ghép nào?",
      "choices": ["日本人", "日本語", "日本", "日本語学校"],
      "answer": 1,
      "explain": "日本語（にほんご）: Tiếng Nhật (âm On: ご)."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「わたしは FPT（　　）の がくせいです。」",
      "choices": ["大学", "私", "学校", "日本語"],
      "answer": 0,
      "explain": "大学（だいがく）: Trường đại học."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「ベトナム（　　）は おもしろいです。」(tiếng Việt)",
      "choices": ["〜人", "〜語", "〜才", "学校"],
      "answer": 1,
      "explain": "〜語（〜ご）chỉ ngôn ngữ; ベトナム語 là tiếng Việt."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>私</u>は <u>大学生</u>で、<u>20才</u>です。」",
      "choices": ["わたし・がっこう・20じん", "わたし・だいがくせい・20さい", "ひと・だいがく・20さい", "わたし・がくせい・20せい"],
      "answer": 1,
      "explain": "私（わたし）・大学生（だいがくせい）・20才（にじゅっさい）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「あの <u>人</u>は <u>日本人</u>で、<u>日本語学校</u>の <u>学生</u>です。」",
      "choices": [
        "ひと・にほんじん・にほんごがっこう・がくせい",
        "じん・にほんひと・にほんがっこう・だいがく",
        "ひと・にほんご・にほんじんがっこう・がくせい",
        "にん・にほんじん・にほんごがっこう・せい"
      ],
      "answer": 0,
      "explain": "人（ひと）・日本人（にほんじん）・日本語学校（にほんごがっこう）・学生（がくせい）."
    }
  ],
  "2": [
    {
      "category": "onkun",
      "q": "Cụm từ「一人」và「二人」trong đếm người đọc đặc biệt là gì?",
      "choices": ["いちにん・ににん", "ひとり・ふたり", "ひとつ・ふたつ", "いちじん・にじん"],
      "answer": 1,
      "explain": "1 người là 一人（ひとり）, 2 người là 二人（ふたり）, từ 3 người trở lên mới đọc 〜にん (三人 = さんにん)."
    },
    {
      "category": "onkun",
      "q": "Chữ「日」trong「一日」(một ngày) đọc chính xác là gì?",
      "choices": ["いちひ", "いちにち", "ひとつき", "いっぴ"],
      "answer": 1,
      "explain": "一日（いちにち）mang nghĩa khoảng thời gian '1 ngày' (khác với ngày mùng 1 ついたち)."
    },
    {
      "category": "onkun",
      "q": "Cách đọc dãy đếm cái「一つ・二つ・三つ・五つ・七つ」lần lượt là gì?",
      "choices": [
        "ひとつ・ふたつ・みっつ・いつつ・ななつ",
        "いちつ・につ・さんつ・ごつ・しちつ",
        "ひとり・ふたり・さんにん・ごにん・しちにん",
        "ひとつ・ふたつ・みつ・ごつ・しちつ"
      ],
      "answer": 0,
      "explain": "Đếm cái (âm Kun): 一つ（ひとつ）・二つ（ふたつ）・三つ（みっつ）・五つ（いつつ）・七つ（ななつ）."
    },
    {
      "category": "compound",
      "q": "Ghép Kanji để viết「một mình」trong giao tiếp Speaking:",
      "choices": ["一人で", "二人で", "一つで", "一日で"],
      "answer": 0,
      "explain": "一人で（ひとりで）: Một mình."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「ペンを（　　）と ノートを（　　）ください。」(2 cái — 3 cái)",
      "choices": ["二つ・三つ", "二人・三人", "五つ・七つ", "一円・十円"],
      "answer": 0,
      "explain": "二つ（ふたつ: 2 cái）và 三つ（みっつ: 3 cái）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「きょうは（　　）で がっこうへ いきます。」(một mình)",
      "choices": ["一人", "二人", "五人", "十人"],
      "answer": 0,
      "explain": "一人で（ひとりで）: Đi học một mình."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>二人</u>で <u>五つ</u>の ほんを <u>十円</u>で かいました。」",
      "choices": [
        "ににん・ごつ・じゅうえん",
        "ふたり・いつつ・じゅうえん",
        "ふたつ・いつつ・とおえん",
        "ふたり・みっつ・いちえん"
      ],
      "answer": 1,
      "explain": "二人（ふたり）・五つ（いつつ）・十円（じゅうえん）."
    }
  ],
  "3": [
    {
      "category": "onkun",
      "q": "Chữ「何」trong「何曜日」và「何時」đọc là gì?",
      "choices": ["なに", "なん", "か", "いつ"],
      "answer": 1,
      "explain": "Trước 曜日 / 時 / 分 / 年 / 月 / 才, 何 đọc là なん (何曜日 = なんようび, 何時 = なんじ)."
    },
    {
      "category": "onkun",
      "q": "Hai chữ「日」trong「日曜日」lần lượt đọc như thế nào?",
      "choices": ["にち・にち", "にち・び", "ひ・にち", "ひ・び"],
      "answer": 1,
      "explain": "日 đầu đọc にち, 日 cuối trong 〜曜日 đọc biến âm là び (にちようび)."
    },
    {
      "category": "onkun",
      "q": "Cách đọc đúng của cặp「五時」và「七時」là gì?",
      "choices": ["ごじ・しちじ", "ごじ・ななじ", "いつじ・しちじ", "ごとき・ななとき"],
      "answer": 0,
      "explain": "5 giờ đọc ごじ, 7 giờ đọc chuẩn là しちじ (không đọc ななじ)."
    },
    {
      "category": "onkun",
      "q": "Chữ「年」(NIÊN) trong「一年生」và「何年」đọc theo âm On là gì?",
      "choices": ["とし", "ねん", "じ", "よう"],
      "answer": 1,
      "explain": "年 trong ghép số năm / năm thứ nhất đọc âm On là ねん (一年生 = いちねんせい, 何年 = なんねん)."
    },
    {
      "category": "onkun",
      "q": "Chữ「金」và「木」trong「お金」vs「木曜日」đọc lần lượt là gì?",
      "choices": ["おかね — もくようび", "おきん — きようび", "おかね — きようび", "おこん — もくようび"],
      "answer": 0,
      "explain": "お金（おかね: tiền - Kun）còn thứ Năm là 木曜日（もくようび - On）."
    },
    {
      "category": "compound",
      "q": "Ghép 3 chữ Kanji chỉ ngày「Thứ Tư」và「Thứ Năm」:",
      "choices": ["火曜日・金曜日", "水曜日・木曜日", "月曜日・土曜日", "日曜日・水曜日"],
      "answer": 1,
      "explain": "水曜日（すいようび: thứ Tư）và 木曜日（もくようび: thứ Năm）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「（　　）に いちねんせいの クラスが あります。」(Chủ Nhật)",
      "choices": ["土曜日", "日曜日", "時間", "何年"],
      "answer": 1,
      "explain": "日曜日（にちようび）: Chủ Nhật."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「（　　）は あたらしい スマホを かいました。」(Tiền — nếu nhiều tiền hoặc hỏi về tiền)",
      "choices": ["お金", "時間", "十分", "何月"],
      "answer": 0,
      "explain": "お金（おかね）: Tiền (mẫu Speaking: お金がたくさんあります)."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>火曜日</u>と <u>木曜日</u>の <u>七時</u> <u>十分</u>に おきます。」",
      "choices": [
        "かようび・もくようび・しちじ・じゅっぷん",
        "すいようび・きんようび・ななじ・じゅうふん",
        "かようび・きんようび・しちじ・じっぷん",
        "げつようび・もくようび・ななじ・じゅっぷん"
      ],
      "answer": 0,
      "explain": "火曜日（かようび）・木曜日（もくようび）・七時（しちじ）・十分（じゅっぷん）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>私</u>は <u>一年生</u>です。<u>二時間</u> <u>日本語</u>を べんきょうします。」",
      "choices": [
        "わたし・いちねんせい・にじかん・にほんご",
        "わたし・ひととしせい・ふたじかん・にほんご",
        "わたし・いちねんせい・にじあいだ・にほんじん",
        "ひと・いちねんせい・にじかん・にほんご"
      ],
      "answer": 0,
      "explain": "私（わたし）・一年生（いちねんせい）・二時間（にじかん）・日本語（にほんご）."
    }
  ],
  "4": [
    {
      "category": "onkun",
      "q": "Âm Kun và âm On của chữ「東」(ĐÔNG) lần lượt xuất hiện ở cặp từ cốt lõi nào?",
      "choices": ["東（ひがし）— 東京（とうきょう）", "東（とう）— 東京（ひがしきょう）", "東（ひがし）— 東（あずま）", "東京（とう）— 東（あず）"],
      "answer": 0,
      "explain": "東 đứng một mình đọc Kun là ひがし (phía đông); ghép trong 東京 đọc On là とうきょう (Tokyo)."
    },
    {
      "category": "onkun",
      "q": "Chữ「前」trong「名前」「前」vs「前日」đọc theo âm Kun và On lần lượt là gì?",
      "choices": ["ぜん — まえ", "まえ — ぜん", "まえ — まい", "ぜん — ご"],
      "answer": 1,
      "explain": "名前（なまえ）và 前（まえ）dùng âm Kun まえ; còn 前日（ぜんじつ - ngày trước đó）dùng âm On ぜん."
    },
    {
      "category": "onkun",
      "q": "Từ nào sau đây dùng âm On「こく」và từ nào dùng âm Kun「くに」của chữ「国」?",
      "choices": ["国語（こくご）— 国（くに）", "国（こく）— 国語（くにご）", "国語（くにこ）— 国（くに）", "国（くに）— 国語（ごこく）"],
      "answer": 0,
      "explain": "国 đứng riêng đọc Kun là くに (nước, quốc gia); ghép trong 国語 đọc On là こくご (quốc ngữ)."
    },
    {
      "category": "onkun",
      "q": "Cặp chữ「男・女」trong「男の人 / 女の人」vs「男女」đọc lần lượt là gì?",
      "choices": ["おとこのひと・おんなのひと vs だんじょ", "だん・じょ vs おとこおんな", "おとこ・じょ vs だんおんな", "だんじょ vs おとこのひと"],
      "answer": 0,
      "explain": "Khi đi với のひと đọc Kun: 男の人（おとこのひと）・女の人（おんなのひと）; khi ghép 2 chữ Hán đọc On: 男女（だんじょ）."
    },
    {
      "category": "onkun",
      "q": "Chữ「区」và「市」khi chỉ đơn vị hành chính đọc là gì?",
      "choices": ["く (Quận) — し (Thành phố)", "まち — いち", "く — いち", "こ — し"],
      "answer": 0,
      "explain": "区 đọc On là く (Quận); 市 dùng âm On là し (Thành phố, vd 〜市)."
    },
    {
      "category": "compound",
      "q": "Ghép「名」+「前」và「前」+「日」tạo thành cặp từ cốt lõi Bài 4 nào?",
      "choices": ["名前 (tên) — 前日 (ngày trước đó)", "名前 (tên) — 東京 (Tokyo)", "男女 (nam nữ) — 国語 (quốc ngữ)", "東 (phía đông) — 市 (thành phố)"],
      "answer": 0,
      "explain": "名前（なまえ: tên）dùng âm Kun まえ; 前日（ぜんじつ: ngày trước đó）dùng âm On ぜん."
    },
    {
      "category": "compound",
      "q": "Ghép「国」+「語」tạo thành từ cốt lõi có nghĩa là gì?",
      "choices": ["国（くに: đất nước）", "国語（こくご: quốc ngữ）", "区（く: quận）", "市（し: thành phố）"],
      "answer": 1,
      "explain": "国語（こくご）: Quốc ngữ."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「ここは 日本の（　　）です。日本の（　　）に あります。」",
      "choices": ["東京・東", "名前・前", "男女・国語", "区・市"],
      "answer": 0,
      "explain": "東京（とうきょう）ở phía 東（ひがし）của Nhật Bản."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「（　　）に あの（　　）と（　　）の はなしを ききました。」",
      "choices": ["前日・男の人・女の人", "名前・男女・東京", "東・区・市", "国語・名前・前"],
      "answer": 0,
      "explain": "前日（ぜんじつ: ngày trước đó）・男の人（おとこのひと）・女の人（おんなのひと）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「お（　　）と お（　　）は どちらですか。」",
      "choices": ["名前・国", "前日・東", "国語・男女", "区・市"],
      "answer": 0,
      "explain": "名前（なまえ: tên）và 国（くに: quốc gia)."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>東京</u>は 日本の <u>東</u>です。」",
      "choices": ["とうきょう・とう", "ひがしきょう・ひがし", "とうきょう・ひがし", "とうきょ・ひがし"],
      "answer": 2,
      "explain": "東京（とうきょう - âm On）・東（ひがし - âm Kun)."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「あの <u>男の人</u>と <u>女の人</u>の <u>名前</u>を しりません。」",
      "choices": [
        "おとこのひと・おんなのひと・なまえ",
        "だんじん・じょじん・めいぜん",
        "おんなのひと・おとこのひと・なまえ",
        "だんのひと・じょのひと・ぜんめい"
      ],
      "answer": 0,
      "explain": "男の人（おとこのひと）・女の人（おんなのひと）・名前（なまえ）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>前日</u>、この <u>区</u>と <u>市</u>の <u>前</u>で <u>男女</u>が はなしました。」",
      "choices": [
        "ぜんじつ・く・し・まえ・だんじょ",
        "まえひ・こ・いち・ぜん・おとこおんな",
        "ぜんにち・く・し・まえ・なんにょ",
        "まえじつ・く・し・まえ・だんじょ"
      ],
      "answer": 0,
      "explain": "前日（ぜんじつ）・区（く）・市（し）・前（まえ）・男女（だんじょ）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>国</u>の <u>名前</u>と <u>国語</u>の 本は つくえの <u>前</u>に あります。」",
      "choices": [
        "くに・なまえ・こくご・まえ",
        "こく・ぜんめい・くにご・ぜん",
        "くに・なまえ・こくご・ぜん",
        "こく・なまえ・くにご・まえ"
      ],
      "answer": 0,
      "explain": "国（くに）・名前（なまえ）・国語（こくご）・前（まえ）."
    }
  ],
  "5": [
    {
      "category": "onkun",
      "q": "Chữ「食」(THỰC) trong「食べます / 食べ物」vs「食事します / 飲食」đọc Kun / On lần lượt là gì?",
      "choices": ["た・べます / たべもの (Kun) — しょく / いんしょく (On)", "しょく (Kun) — た (On)", "く・べます — しょくじ", "た・べます — いんたべ"],
      "answer": 0,
      "explain": "食べます・食べ物 dùng âm Kun た; 食事します（しょくじします）・飲食（いんしょく）dùng âm On しょく."
    },
    {
      "category": "onkun",
      "q": "Từ ghép nào sau đây dùng âm On「ぶつ」của chữ「物」?",
      "choices": ["食べ物（たべもの）", "飲み物（のみもの）", "買い物します（かいものします）", "人物（じんぶつ）・見物（けんぶつ）"],
      "answer": 3,
      "explain": "食べ物・飲み物・買い物します dùng âm Kun もの; còn 人物（じんぶつ）và 見物（けんぶつ）dùng âm On ぶつ."
    },
    {
      "category": "onkun",
      "q": "Chữ「休」(HƯU) trong「休みの日 / 休みます」vs「休日」đọc lần lượt là gì?",
      "choices": ["きゅう・やすみ", "やすみのひ / やすみます — きゅうじつ", "やす・きゅうにち", "きゅうみのひ — やすじつ"],
      "answer": 1,
      "explain": "休みの日（やすみのひ）・休みます（やすみます）dùng âm Kun やす; 休日 đọc âm On là きゅうじつ."
    },
    {
      "category": "onkun",
      "q": "Chữ「飲」(ẨM) trong「飲みます / 飲み水 / 飲み物」vs「飲食」đọc lần lượt là gì?",
      "choices": ["の — いん", "いん — の", "のみみず — のみしょく", "いんみず — いんしょく"],
      "answer": 0,
      "explain": "飲みます・飲み物・飲み水 dùng âm Kun の; còn 飲食 ghép 2 âm On đọc いんしょく."
    },
    {
      "category": "onkun",
      "q": "Chữ「後」(HẬU) trong「後ろ」「後」「午後」「前後」đọc lần lượt là gì?",
      "choices": ["うしろ — あと — ごご — ぜんご", "あと — うしろ — ごぜん — ごまえ", "ごしろ — ご — ごご — まえうしろ", "うしろ — ご — ぜんご — あと"],
      "answer": 0,
      "explain": "後ろ（うしろ: phía sau - Kun）、後（あと: sau đó - Kun）、午後（ごご - On）、前後（ぜんご - On）."
    },
    {
      "category": "onkun",
      "q": "Chữ「見」(KIẾN) trong「見ます」vs「見学・見物」đọc Kun và On lần lượt là gì?",
      "choices": ["み・ます (Kun) — けん (On)", "けん (Kun) — み (On)", "み・ます — げん", "かん — けん"],
      "answer": 0,
      "explain": "見ます（みます - Kun）; ghép từ Hán-Nhật trong 見学（けんがく: kiến tập）và 見物（けんぶつ: ngắm cảnh）đọc On けん."
    },
    {
      "category": "onkun",
      "q": "Cách đọc đúng của 2 từ cốt lõi「毎月」và「毎年」trong Bài 5 là gì?",
      "choices": ["毎月（まいげつ / まいつき）・毎年（まいとし）", "毎月（まいがつ）・毎年（まいねん）", "毎月（まいづき）・毎年（まいね）", "毎月（まいつき）・毎年（まいとし）— không có まいげつ"],
      "answer": 0,
      "explain": "Theo bảng Kanji Bài 5: 毎月 có cả 2 cách đọc まいげつ và まいつき; 毎年 đọc まいとし."
    },
    {
      "category": "compound",
      "q": "Phân biệt「見学」(kiến tập) và「見物」(ngắm cảnh) theo cách đọc âm On:",
      "choices": ["見学（けんがく）— 見物（けんぶつ）", "見学（みがく）— 見物（みもの）", "見学（けんぶつ）— 見物（けんがく）", "見学（げんがく）— 見物（じんぶつ）"],
      "answer": 0,
      "explain": "見学（けんがく: kiến tập / tham quan học tập）và 見物（けんぶつ: ngắm cảnh）."
    },
    {
      "category": "compound",
      "q": "Nhóm từ ghép với「先」(TIÊN) gồm 4 từ nào trong Bài 5?",
      "choices": ["先生・先日・先月・先週", "先生・午後・休日・人物", "先日・前後・見物・飲食", "先週・週間・毎日・毎年"],
      "answer": 0,
      "explain": "先生（せんせい）・先日（せんじつ）・先月（せんげつ）・先週（せんしゅう）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「先週の（　　）に、友達と デパートで（　　）。」",
      "choices": ["休日・買い物します", "前後・見学", "午後・飲み水", "人物・先生"],
      "answer": 0,
      "explain": "休日（きゅうじつ: ngày nghỉ）và 買い物します（かいものします: mua sắm）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「（　　）の 9時に かいしゃを（　　）しに 行きます。」",
      "choices": ["午前・見学", "午後・飲食", "あと・買い物", "毎年・見物"],
      "answer": 0,
      "explain": "午前（ごぜん: buổi sáng AM）・見学（けんがく: kiến tập）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「テーブルの うえに（　　）と（　　）と（　　）が あります。」",
      "choices": ["食べ物・飲み物・飲み水", "先生・先日・週間", "前後・人物・休日", "毎月・毎年・毎日"],
      "answer": 0,
      "explain": "食べ物（たべもの）・飲み物（のみもの）・飲み水（のみみず）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「わたしの（　　）に たなか先生が います。食事の（　　）で 休みます。」",
      "choices": ["後ろ・後", "前後・先週", "午前・飲食", "人物・見物"],
      "answer": 0,
      "explain": "後ろ（うしろ: phía sau）và 後（あと: sau đó）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>先週</u>の <u>休日</u>、<u>午前</u>に <u>買い物します</u>。」",
      "choices": [
        "せんしゅう・きゅうじつ・ごぜん・かいものします",
        "せんしゅ・やすみひ・ごまえ・ばいものします",
        "さきしゅう・きゅうにち・ごぜん・かいものします",
        "せんしゅう・きゅうじつ・ごご・かいぶつします"
      ],
      "answer": 0,
      "explain": "先週（せんしゅう）・休日（きゅうじつ）・午前（ごぜん）・買い物します（かいものします）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>午後</u>から おてらを <u>見物</u>して、レストランで <u>食事します</u>。」",
      "choices": [
        "ごご・みもの・たべことします",
        "ごご・けんぶつ・しょくじします",
        "ごぜん・けんがく・いんしょくします",
        "ごご・けんぶつ・たべものします"
      ],
      "answer": 1,
      "explain": "午後（ごご）・見物（けんぶつ）・食事します（しょくじします）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>先日</u> <u>先生</u>と <u>大学</u>を <u>見学</u>して、<u>その後</u> <u>休みます</u>。」",
      "choices": [
        "せんじつ・せんせい・だいがく・けんがく・あと・やすみます",
        "さきひ・せんせい・だいがく・みがく・ご・やすみます",
        "せんにち・せんせい・おおがく・けんぶつ・うしろ・きゅうみます",
        "せんじつ・せんせい・だいがく・けんがく・まえ・やすみます"
      ],
      "answer": 0,
      "explain": "先日（せんじつ）・先生（せんせい）・見学（けんがく）・後（あと）・休みます（やすみます）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>毎日</u> <u>食べ物</u>と <u>飲み物</u>を <u>買います</u>が、<u>飲食</u>は そとです。」",
      "choices": [
        "まいにち・たべもの・のみもの・かいます・いんしょく",
        "まいひ・しょくぶつ・いんぶつ・ばいます・のみたべ",
        "まいにち・たべもの・のみみず・かいます・いんしょく",
        "まいにち・たべもの・のみもの・かいます・のしょく"
      ],
      "answer": 0,
      "explain": "毎日（まいにち）・食べ物（たべもの）・飲み物（のみもの）・買います（かいます）・飲食（いんしょく）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>休みの日</u>に 2<u>週間</u>の <u>前後</u>を 見て、おもしろい <u>人物</u>の本を よみます。」",
      "choices": [
        "やすみのひ・しゅうかん・ぜんご・じんぶつ",
        "きゅうのひ・しゅうかん・うしろまえ・ひともの",
        "やすみのひ・しゅかん・あとまえ・じんもの",
        "きゅうじつ・しゅうかん・ぜんご・にんぶつ"
      ],
      "answer": 0,
      "explain": "休みの日（やすみのひ）・週間（しゅうかん）・前後（ぜんご）・人物（じんぶつ）."
    }
  ],
  "6": [
    {
      "category": "onkun",
      "q": "Chữ「今」trong「今」vs「今週」vs「今日」đọc lần lượt thế nào?",
      "choices": ["いま — こんしゅう — きょう", "こん — いましゅう — こんじつ", "いま — こんしゅう — こんにち", "きん — こんしゅう — きょう"],
      "answer": 0,
      "explain": "今(いま - Kun), 今週/今月 (こん〜 - On), còn 今日 (きょう) và 今年 (ことし) là âm ghép đặc biệt."
    },
    {
      "category": "onkun",
      "q": "Chữ「帰」(QUY) trong「帰ります / 日帰り」vs「帰国」đọc lần lượt là gì?",
      "choices": ["かえ(ります) / (ひ)がえり — き(こく)", "き(ります) — かえこく", "かえ(ります) — かえこく", "か(えります) — ぎ(こく)"],
      "answer": 0,
      "explain": "帰 đọc Kun là かえ(ります)・ひがえり (đi về trong ngày), đọc On là き trong 帰国（きこく）."
    },
    {
      "category": "onkun",
      "q": "Chữ「会」(HỘI) dùng âm Kun ở từ nào và âm On ở từ nào?",
      "choices": ["会います (あいます) — 会社・会話 (かいしゃ・かいわ)", "会社 (あしゃ) — 会います (かいます)", "会話 (あいわ) — 飲み会 (のみあ)", "会見 (あみ) — 国会 (こくあ)"],
      "answer": 0,
      "explain": "会います dùng Kun あ(います), còn 会社・会話・会見・飲み会・国会 dùng âm On かい."
    },
    {
      "category": "onkun",
      "q": "Cặp chữ「読・書」trong「読みます・書きます」vs「読書・辞書」đọc lần lượt là gì?",
      "choices": ["よ・か vs どく・しょ", "どく・しょ vs よ・か", "よ・しょ vs どく・か", "と・か vs どく・じょ"],
      "answer": 0,
      "explain": "読 đọc Kun よ(みます), On どく (読書); 書 đọc Kun か(きます), On しょ (読書・辞書)."
    },
    {
      "category": "onkun",
      "q": "Chữ「話」(THOẠI) trong「話します」vs「会話・電話」có âm đọc khác nhau thế nào?",
      "choices": ["はな(します) — わ", "わ(します) — はなし", "はな(します) — か", "ご(します) — わ"],
      "answer": 0,
      "explain": "話 đọc Kun là はなし / はな(します), đọc On là わ trong 会話（かいわ）・電話（でんわ）."
    },
    {
      "category": "onkun",
      "q": "Chữ「言」(NGÔN) trong「言います / 言葉」vs「言語」đọc lần lượt là gì?",
      "choices": ["い(います) / こと(ば) — げん(ご)", "げん(います) — いご", "はな(します) — ごんご", "い(います) — ごと(ご)"],
      "answer": 0,
      "explain": "言います（いいます）・言葉（ことば）là Kun, còn 言語（げんご）dùng On げん."
    },
    {
      "category": "onkun",
      "q": "Chữ「聞」(VĂN) trong「聞きます」vs「新聞」đọc lần lượt là gì?",
      "choices": ["き(きます) — ぶん", "もん — き", "き(きます) — きく", "ぶん(きます) — もん"],
      "answer": 0,
      "explain": "聞きます（ききます - Kun）, 新聞（しんぶん - On ぶん)."
    },
    {
      "category": "onkun",
      "q": "Chữ「田」và「力」trong「水田・田中さん」và「水力・火力」đọc lần lượt là gì?",
      "choices": ["すいでん・たなか — すいりょく・かりょく", "みずた・でんちゅう — みずちから・ひちから", "すいた・たなか — すいりき・かりき", "みずでん・たなか — すいりょく・ひりょく"],
      "answer": 0,
      "explain": "田: た (田中さん) / でん (水田); 力: ちから (đứng riêng) / りょく (水力・火力)."
    },
    {
      "category": "compound",
      "q": "Ghép「読」+「書」và「会」+「話」tạo thành 2 cụm từ nào?",
      "choices": ["読書（どくしょ）・会話（かいわ）", "辞書（じしょ）・会社（かいしゃ）", "新聞（しんぶん）・電話（でんわ）", "帰国（きこく）・来日（らいにち）"],
      "answer": 0,
      "explain": "読書（どくしょ - đọc sách）và 会話（かいわ - hội thoại）."
    },
    {
      "category": "compound",
      "q": "Ghép chữ Kanji nào để chỉ「Đi về trong ngày」?",
      "choices": ["帰国 (きこく)", "日帰り (ひがえり)", "来日 (らいにち)", "飲み会 (のみかい)"],
      "answer": 1,
      "explain": "日帰り（ひがえり）: Chuyến đi về trong ngày."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「来月 かぞくの くにへ（　　）します。」",
      "choices": ["帰国", "読書", "会話", "水田"],
      "answer": 0,
      "explain": "帰国（きこく）します: Về nước."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「会社の 後で 友達と（　　）に 行きませんか。」",
      "choices": ["飲み会", "水力", "言語", "書き物"],
      "answer": 0,
      "explain": "飲み会（のみかい）: Tiệc uống / giao lưu."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「図書館で 日本語の（　　）を 買いました。」",
      "choices": ["辞書", "貝", "国会", "お寺"],
      "answer": 0,
      "explain": "辞書（じしょ）: Từ điển."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「4時に（　　）の 前で 会いましょう。」",
      "choices": ["大学の門", "水田", "電話", "社会"],
      "answer": 0,
      "explain": "大学の門（だいがくのもん）: Cổng trường đại học."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>今日</u>の <u>午後</u>、<u>会社の</u> <u>門</u>の 前で <u>会話</u>しましょう。」",
      "choices": [
        "きょう・ごご・かいしゃ・もん・かいわ",
        "こんにち・ごご・あしゃ・もん・かいはなし",
        "きょう・ごぜん・かいしゃ・かど・あいわ",
        "いまひ・ごご・かいしゃ・もん・かいわ"
      ],
      "answer": 0,
      "explain": "今日（きょう）・午後（ごご）・会社（かいしゃ）・門（もん）・会話（かいわ）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>来年</u> <u>来日</u>して、<u>お寺</u>へ <u>日帰り</u>で 行きます。」",
      "choices": [
        "らいねん・らいにち・おてら・ひがえり",
        "きねん・きにち・おじ・にちかえり",
        "らいとし・らいひ・おてら・ひがえり",
        "らいねん・らいじつ・おてら・ひかえり"
      ],
      "answer": 0,
      "explain": "来年（らいねん）・来日（らいにち）・お寺（おてら）・日帰り（ひがえり）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>今週</u> <u>新聞</u>を 読んで、<u>読み物</u>と <u>書き物</u>を 買います。」",
      "choices": [
        "こんしゅう・しんぶん・よみもの・かきもの",
        "いましゅう・あたらぶん・どくもの・しょもの",
        "こんしゅう・しんきく・よみぶつ・かきぶつ",
        "こんしゅ・しんぶん・よみもの・かきもの"
      ],
      "answer": 0,
      "explain": "今週（こんしゅう）・新聞（しんぶん）・読み物（よみもの）・書き物（かきもの）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>毎日</u> <u>読書</u>をして、がいこくの <u>言葉</u>と <u>言語</u>を <u>話します</u>。」",
      "choices": [
        "まいにち・どくしょ・ことば・げんご・はなします",
        "まいひ・よみかき・いば・いご・わします",
        "まいにち・どくかく・ことば・げんご・はなします",
        "まいにち・どくしょ・げんば・ことご・はなします"
      ],
      "answer": 0,
      "explain": "読書（どくしょ）・言葉（ことば）・言語（げんご）・話します（はなします）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>田中さん</u>と <u>来週</u> <u>飲み会</u>に 行って、<u>帰国</u>します。」",
      "choices": [
        "たなかさん・らいしゅう・のみかい・きこく",
        "でんちゅうさん・きしゅう・いんかい・かえこく",
        "たなかさん・らいしゅう・のみあ・きこく",
        "たなかさん・らいしゅ・のみかい・きくに"
      ],
      "answer": 0,
      "explain": "田中さん（たなかさん）・来週（らいしゅう）・飲み会（のみかい）・帰国（きこく）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>水田</u>の 近くで <u>水力</u>と <u>火力</u>に ついて <u>言います</u>。」",
      "choices": [
        "みずた・みずちから・ひちから・いいます",
        "すいでん・すいりょく・かりょく・いいます",
        "すいた・すいりき・かりょく・げんいます",
        "すいでん・すいりょく・ひりょく・いいます"
      ],
      "answer": 1,
      "explain": "水田（すいでん）・水力（すいりょく）・火力（かりょく）・言います（いいます）."
    }
  ],
  "7": [
    {
      "category": "onkun",
      "q": "Chữ「大」trong「大学」vs「大会」vs「大人」lần lượt đọc là gì?",
      "choices": ["だい(がく) — たい(かい) — おとな", "たい(がく) — だい(かい) — だいにん", "おお(がく) — だい(かい) — おとな", "だい(がく) — たい(かい) — たいじん"],
      "answer": 0,
      "explain": "大 có 2 âm On だい (大学/大学生) và たい (大会/大半), còn 大人 là cách đọc ngoại lệ đặc biệt: おとな."
    },
    {
      "category": "onkun",
      "q": "Chữ「小」trong「小さい」vs「小学生」vs「小人」đọc lần lượt là gì?",
      "choices": ["ちい(さい) — しょう(がくせい) — こ(びと)", "しょう(さい) — ちい(がくせい) — しょうじん", "ちい(さい) — こ(がくせい) — しょうびと", "お(さい) — しょう(がくせい) — こびと"],
      "answer": 0,
      "explain": "小さい (ちいさい - Kun), 小学生 (しょうがくせい - On), 小人 (こびと)."
    },
    {
      "category": "onkun",
      "q": "Nhóm từ ghép với「肉」(thịt) đọc đúng biến âm cho Bò — Heo — Gà là gì?",
      "choices": ["ぎゅうにく・ぶたにく・とりにく", "うしにく・とんにく・けいにく", "ぎゅうにく・とんにく・とりにく", "うしにく・ぶたにく・にわとりにく"],
      "answer": 0,
      "explain": "牛肉（ぎゅうにく - âm On）、豚肉（ぶたにく）、鶏肉（とりにく）— rất hay thi ở Bài 7 & FE!"
    },
    {
      "category": "onkun",
      "q": "Chữ「半」(BÁN) trong「半日 / 半年 / 半分 / 半ば」đọc lần lượt là gì?",
      "choices": ["はんにち・はんとし・はんぶん・なかば", "はんひ・はんねん・はんふん・はんば", "なかにち・はんとし・はんぶん・なかば", "はんにち・はんねん・はんぶん・なかば"],
      "answer": 0,
      "explain": "半 đọc On là はん (半分 はんぶん, 半年 はんとし, 半日 はんにち), đọc Kun là なかば (半ば)."
    },
    {
      "category": "onkun",
      "q": "Chữ「野」(DÃ) trong「長野」và「野菜」đọc lần lượt là gì?",
      "choices": ["ながの・やさい", "ながや・のさい", "ちょうの・やさい", "ながの・のさい"],
      "answer": 0,
      "explain": "長野（ながの - âm Kun の）・野菜（やさい - âm On や）."
    },
    {
      "category": "onkun",
      "q": "Cặp chữ「料・理」trong「料理」và「料金」đọc chính xác là gì?",
      "choices": ["りょうり・りょうきん", "りょり・りょきん", "りょうり・りょうかね", "りょうち・りょうきん"],
      "answer": 0,
      "explain": "料理（りょうり: món ăn/nấu ăn）・料金（りょうきん: tiền phí)."
    },
    {
      "category": "compound",
      "q": "Ghép「小」+「学」+「校」tạo thành từ ghép nào?",
      "choices": ["大学 (だいがく)", "小学校 (しょうがっこう)", "大学生 (だいがくせい)", "小学生 (しょうがくせい)"],
      "answer": 1,
      "explain": "小学校（しょうがっこう）: Trường tiểu học."
    },
    {
      "category": "compound",
      "q": "Ghép「野」+「菜」và「半」+「分」tạo thành cụm nào?",
      "choices": ["野菜 (やさい)・半分 (はんぶん)", "野 (の)・半月 (はんつき)", "料理 (りょうり)・料金 (りょうきん)", "牛肉 (ぎゅうにく)・大会 (たいかい)"],
      "answer": 0,
      "explain": "野菜（やさい: rau）và 半分（はんぶん: một nửa）."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「おいしい（　　）を つくるために、野菜と 肉を きって います。」",
      "choices": ["料理", "料金", "大会", "半日"],
      "answer": 0,
      "explain": "料理を作る: Nấu / làm món ăn."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「この レストランは（　　）が とても やすいです。」",
      "choices": ["料金", "野菜", "小人", "半ば"],
      "answer": 0,
      "explain": "料金（りょうきん）: Giá cả / tiền phí."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「りんごを（　　）に きって ください。」",
      "choices": ["半分", "半年", "大会", "豚肉"],
      "answer": 0,
      "explain": "半分（はんぶん）に切る: Cắt làm đôi (một nửa)."
    },
    {
      "category": "context",
      "q": "Điền cụm Kanji phù hợp:「おとうとは 東京の（　　）で 勉強して います。」",
      "choices": ["小学校", "大人", "鶏肉", "料金"],
      "answer": 0,
      "explain": "小学校（しょうがっこう）: Trường tiểu học."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>小学生</u>と <u>大人</u>が <u>一時半</u>から <u>大会</u>を 見て います。」",
      "choices": [
        "しょうがくせい・おとな・いちじはん・たいかい",
        "しょうがくせい・だいにん・いちじはん・だいかい",
        "ちいがくせい・おとな・ひとじはん・たいかい",
        "しょうがくせい・たいじん・いちじはん・だいかい"
      ],
      "answer": 0,
      "explain": "小学生（しょうがくせい）・大人（おとな - ngoại lệ!）・一時半（いちじはん）・大会（たいかい）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>牛肉</u>と <u>豚肉</u>と <u>鶏肉</u>と <u>野菜</u>を 買います。」",
      "choices": [
        "ぎゅうにく・ぶたにく・とりにく・やさい",
        "うしにく・とんにく・にわとりにく・のさい",
        "ぎゅうにく・とんにく・とりにく・やさい",
        "ぎゅうにく・ぶたにく・とりにく・のさい"
      ],
      "answer": 0,
      "explain": "牛肉（ぎゅうにく）・豚肉（ぶたにく）・鶏肉（とりにく）・野菜（やさい）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>半年</u> <u>長野</u>で 日本語の <u>料理</u>を おしえて います。」",
      "choices": [
        "はんとし・ながの・りょうり",
        "はんねん・ちょうや・りょうり",
        "はんとし・ながや・りょり",
        "はんつき・ながの・りょうきん"
      ],
      "answer": 0,
      "explain": "半年（はんとし）・長野（ながの）・料理（りょうり）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>大学生</u>の <u>大半</u>は <u>料金</u>が やすい <u>小さい</u> みせへ 行きます。」",
      "choices": [
        "だいがくせい・たいはん・りょうきん・ちいさい",
        "たいがくせい・だいはん・りょきん・ちいさい",
        "だいがくせい・おおはん・りょうきん・しょうさい",
        "だいがくせい・たいはん・りょうかね・ちいさい"
      ],
      "answer": 0,
      "explain": "大学生（だいがくせい）・大半（たいはん）・料金（りょうきん）・小さい（ちいさい）."
    },
    {
      "category": "reading",
      "q": "Cách đọc đúng phần gạch chân:「<u>七時半</u>まで <u>半日</u> かかりますが、<u>半分</u> おわりました。」",
      "choices": [
        "しちじはん・はんにち・はんぶん",
        "ななじはん・はんひ・はんふん",
        "しちじはん・はんび・はんぶん",
        "しちじなかば・はんにち・はんぶん"
      ],
      "answer": 0,
      "explain": "七時半（しちじはん）・半日（はんにち / はんじつ）・半分（はんぶん）."
    }
  ]
};

const KANJI_READING_DRILLS = {
  "1": [
    { "jp": "私はFPT大学の大学生です。", "reading": "わたしは FPTだいがくの だいがくせいです。", "vi": "Tôi là sinh viên đại học FPT.", "note": "私(わたし) ・ 大学(だいがく) ・ 大学生(だいがくせい)" },
    { "jp": "あの人は日本人です。20才です。", "reading": "あの ひとは にほんじんです。にじゅっさいです。", "vi": "Người kia là người Nhật. 20 tuổi.", "note": "人(ひと) ・ 日本人(にほんじん) ・ 才(さい)" },
    { "jp": "日本語学校の学生はにほんごがじょうずです。", "reading": "にほんごがっこうの がくせいは にほんごが じょうずです。", "vi": "Học sinh trường tiếng Nhật giỏi tiếng Nhật.", "note": "日本語学校(にほんごがっこう) ・ 学生(がくせい)" },
    { "jp": "日本の本はおもしろいです。", "reading": "にほんの ほんは おもしろいです。", "vi": "Sách của Nhật Bản thú vị.", "note": "日本(にほん) ・ 本(ほん)" },
    { "jp": "学校の日本語はたのしいです。", "reading": "がっこうの にほんごは たのしいです。", "vi": "Tiếng Nhật ở trường rất vui.", "note": "学校(がっこう) ・ 日本語(にほんご)" }
  ],
  "2": [
    { "jp": "私は一人で学校へいきます。", "reading": "わたしは ひとりで がっこうへ いきます。", "vi": "Tôi đi học một mình.", "note": "一人(ひとり) ・ 一人で(ひとりで)" },
    { "jp": "二人は大学の学生です。", "reading": "ふたりは だいがくの がくせいです。", "vi": "Hai người là sinh viên đại học.", "note": "二人(ふたり - đọc Kun đặc biệt)" },
    { "jp": "この本は十円です。あれは一円です。", "reading": "この ほんは じゅうえんです。あれは いちえんです。", "vi": "Quyển sách này 10 yên. Cái kia 1 yên.", "note": "十円(じゅうえん) ・ 一円(いちえん)" },
    { "jp": "リンゴを三つとミカンを五つください。", "reading": "リンゴを みっつと ミカンを いつつ ください。", "vi": "Cho tôi 3 quả táo và 5 quả quýt.", "note": "三つ(みっつ) ・ 五つ(いつつ)" },
    { "jp": "一日に七人の日本人が学校へきます。", "reading": "いちにちに しちにんの にほんじんが がっこうへ きます。", "vi": "Một ngày có 7 người Nhật đến trường học.", "note": "一日(いちにち) ・ 七人(しちにん)" }
  ],
  "3": [
    { "jp": "きょうは何曜日ですか。日曜日です。", "reading": "きょうは なんようびですか。にちようびです。", "vi": "Hôm nay là thứ mấy? Chủ Nhật.", "note": "何曜日(なんようび) ・ 日曜日(にちようび)" },
    { "jp": "月曜日から金曜日まで日本語をべんきょうします。", "reading": "げつようびから きんようびまで にほんごを べんきょうします。", "vi": "Từ thứ Hai đến thứ Sáu tôi học tiếng Nhật.", "note": "月曜日(げつようび) ・ 金曜日(きんようび)" },
    { "jp": "火曜日と木曜日の七時十分に おきます。", "reading": "かようびと もくようびの しちじ じゅっぷんに おきます。", "vi": "Thứ Ba và thứ Năm tôi thức dậy lúc 7 giờ 10 phút.", "note": "火曜日(かようび)・木曜日(もくようび)・七時(しちじ)・十分(じゅっぷん)" },
    { "jp": "土曜日の一時から五時までアルバイトをします。", "reading": "どようびの いちじから ごじまで アルバイトを します。", "vi": "Thứ Bảy tôi làm thêm từ 1 giờ đến 5 giờ.", "note": "土曜日(どようび) ・ 一時(いちじ) ・ 五時(ごじ)" },
    { "jp": "私は大学の一年生です。二時間くらいとしょかんでべんきょうします。", "reading": "わたしは だいがくの いちねんせいです。にじかんくらい としょかんで べんきょうします。", "vi": "Tôi là sinh viên năm nhất đại học. Tôi học khoảng 2 tiếng ở thư viện.", "note": "一年生(いちねんせい) ・ 二時間(にじかん)" }
  ],
  "4": [
    { "jp": "東京は日本の東にあります。", "reading": "とうきょうは にほんの ひがしに あります。", "vi": "Tokyo nằm ở phía đông của Nhật Bản.", "note": "東京(とうきょう - On) vs 東(ひがし - Kun)" },
    { "jp": "あの男の人と女の人の名前は何ですか。", "reading": "あの おとこのひとと おんなのひとの なまえは なんですか。", "vi": "Tên của người đàn ông và người phụ nữ kia là gì?", "note": "男の人(おとこのひと) ・ 女の人(おんなのひと) ・ 名前(なまえ)" },
    { "jp": "前日に男女の学生は国語を勉強しました。", "reading": "ぜんじつに だんじょの がくせいは こくごを べんきょうしました。", "vi": "Vào ngày trước đó, sinh viên nam nữ đã học môn quốc ngữ.", "note": "前日(ぜんじつ) ・ 男女(だんじょ) ・ 国語(こくご)" },
    { "jp": "この市の東区はきれいでしずかです。", "reading": "この しの ひがしく は きれいで しずかです。", "vi": "Quận Đông của thành phố này đẹp và yên tĩnh.", "note": "市(し) ・ 区(く) ・ 東(ひがし)" },
    { "jp": "お国の名前はベトナムです。大学の前にあります。", "reading": "おくにの なまえは ベトナムです。だいがくの まえに あります。", "vi": "Tên đất nước của tôi là Việt Nam. Nó ở phía trước trường đại học.", "note": "国(くに) ・ 名前(なまえ) ・ 前(まえ)" }
  ],
  "5": [
    { "jp": "先週の休日に友だちとデパートで買い物します。", "reading": "せんしゅうの きゅうじつに ともだちと デパートで かいものします。", "vi": "Ngày nghỉ tuần trước tôi đi mua sắm ở trung tâm thương mại với bạn.", "note": "先週(せんしゅう) ・ 休日(きゅうじつ) ・ 買い物します(かいものします)" },
    { "jp": "午前に大学を見学して、午後はおてらを見物しました。", "reading": "ごぜんに だいがくを けんがくして、ごごは おてらを けんぶつしました。", "vi": "Buổi sáng kiến tập trường đại học, buổi chiều đi ngắm cảnh chùa.", "note": "午前(ごぜん) ・ 午後(ごご) ・ 見学(けんがく) ・ 見物(けんぶつ)" },
    { "jp": "毎日食べ物と飲み物と飲み水を買います。", "reading": "まいにち たべものと のみものと のみみずを かいます。", "vi": "Mỗi ngày tôi mua đồ ăn, đồ uống và nước uống.", "note": "毎日(まいにち) ・ 食べ物(たべもの) ・ 飲み物(のみもの) ・ 飲み水(のみみず)" },
    { "jp": "先日先生と食事します。その後ですこし休みます。", "reading": "せんじつ せんせいと しょくじします。その あとで すこし やすみます。", "vi": "Mấy ngày trước tôi dùng bữa với thầy giáo. Sau đó nghỉ ngơi một chút.", "note": "先日(せんじつ) ・ 食事します(しょくじします) ・ 後(あと) ・ 休みます(やすみます)" },
    { "jp": "先月と毎月、毎週と毎年、飲食のみせに行きます。", "reading": "せんげつと まいげつ（まいつき）、まいしゅうと まいとし、いんしょくの みせに いきます。", "vi": "Tháng trước và mỗi tháng, mỗi tuần và mỗi năm, tôi đi đến quán ăn uống.", "note": "先月(せんげつ)・毎月(まいげつ/まいつき)・毎週(まいしゅう)・毎年(まいとし)・飲食(いんしょく)" },
    { "jp": "休みの日に、二週間の前後のよていを見て、人物の本を見ます。", "reading": "やすみのひに、にしゅうかんの ぜんごの よていを みて、じんぶつの ほんを みます。", "vi": "Vào ngày nghỉ, tôi xem kế hoạch trước sau 2 tuần và xem sách về nhân vật.", "note": "休みの日(やすみのひ)・週間(しゅうかん)・前後(ぜんご)・人物(じんぶつ)・見ます(みます)" }
  ],
  "6": [
    { "jp": "今日の午後、会社の門の前で会話しましょう。", "reading": "きょうの ごご、かいしゃの もんの まえで かいわしましょう。", "vi": "Chiều hôm nay hãy trò chuyện trước cổng công ty nhé.", "note": "今日(きょう - đặc biệt) ・ 会社(かいしゃ) ・ 門(もん) ・ 会話(かいわ)" },
    { "jp": "来週の水曜日に先生と飲み会に行きます。", "reading": "らいしゅうの すいようびに せんせいと のみかいに いきます。", "vi": "Thứ Tư tuần tới tôi sẽ đi tiệc giao lưu cùng thầy giáo.", "note": "来週(らいしゅう) ・ 飲み会(のみかい)" },
    { "jp": "来月帰国しますから、今月お寺へ日帰りで行きませんか。", "reading": "らいげつ きこくしますから、こんげつ おてらへ ひがえりで いきませんか。", "vi": "Tháng tới về nước nên tháng này cùng đi chùa về trong ngày không?", "note": "来月(らいげつ)・帰国(きこく)・今月(こんげつ)・日帰り(ひがえり)" },
    { "jp": "毎日新聞を読んで、辞書で日本語の言葉をしらべます。", "reading": "まいにち しんぶんを よんで、じしょで にほんごの ことばを しらべます。", "vi": "Mỗi ngày tôi đọc báo và tra từ ngữ tiếng Nhật bằng từ điển.", "note": "新聞(しんぶん) ・ 辞書(じしょ) ・ 言葉(ことば)" },
    { "jp": "今年来日した友だちと電話で話しています。", "reading": "ことし らいにちした ともだちと でんわで はなして います。", "vi": "Tôi đang nói chuyện điện thoại với người bạn mới sang Nhật năm nay.", "note": "今年(ことし - đặc biệt) ・ 来日(らいにち) ・ 電話(でんわ)" },
    { "jp": "水田の近くで水力と火力について読書します。", "reading": "すいでんの ちかくで すいりょくと かりょくに ついて どくしょします。", "vi": "Đọc sách về thủy lực và hỏa lực gần ruộng lúa nước.", "note": "水田(すいでん) ・ 水力(すいりょく) ・ 火力(かりょく) ・ 読書(どくしょ)" }
  ],
  "7": [
    { "jp": "小学生と大人が一時半から大会にさんかしています。", "reading": "しょうがくせいと おとなが いちじはんから たいかいに さんかして います。", "vi": "Học sinh tiểu học và người lớn đang tham gia đại hội từ 1 giờ rưỡi.", "note": "小学生(しょうがくせい) ・ 大人(おとな - ngoại lệ) ・ 大会(たいかい)" },
    { "jp": "牛肉と豚肉と鶏肉と野菜で料理をつくってください。", "reading": "ぎゅうにくと ぶたにくと とりにくと やさいで りょうりを つくって ください。", "vi": "Xin hãy nấu món ăn bằng thịt bò, thịt heo, thịt gà và rau.", "note": "牛肉(ぎゅうにく)・豚肉(ぶたにく)・鶏肉(とりにく)・野菜(やさい)・料理(りょうり)" },
    { "jp": "大学生の大半は料金がやすい小さいみせへ来ます。", "reading": "だいがくせいの たいはんは りょうきんが やすい ちいさい みせへ きます。", "vi": "Phần lớn sinh viên đại học đến các quán nhỏ giá rẻ.", "note": "大学生(だいがくせい) ・ 大半(たいはん) ・ 料金(りょうきん)" },
    { "jp": "半年前に長野の小学校で日本語をおしえました。", "reading": "はんとし まえに ながのの しょうがっこうで にほんごを おしえました。", "vi": "Nửa năm trước tôi đã dạy tiếng Nhật ở trường tiểu học Nagano.", "note": "半年(はんとし) ・ 長野(ながの) ・ 小学校(しょうがっこう)" },
    { "jp": "七時半まで半日かかりますから、半分だけ書きましょうか。", "reading": "しちじはんまで はんにち かかりますから、はんぶんだけ かきましょうか。", "vi": "Đến 7h30 mất nửa ngày nên mình viết một nửa thôi nhé?", "note": "七時半(しちじはん) ・ 半日(はんにち) ・ 半分(はんぶん)" }
  ]
};

const GRAMMAR_EXTENDED_BANK = {
  "1": [
    [
      "わたし（　　）ベトナム人です。",
      [
        "は",
        "を",
        "が",
        "に"
      ],
      0,
      "Chủ ngữ câu khẳng định dùng trợ từ は."
    ],
    [
      "ナムさん（　　）がくせいですか。",
      [
        "は",
        "か",
        "も",
        "の"
      ],
      0,
      "Chủ ngữ câu hỏi xác nhận dùng trợ từ は."
    ],
    [
      "いいえ、わたしは せんせい（　　）。",
      [
        "じゃありません",
        "です",
        "ですか",
        "ではありませんか"
      ],
      0,
      "Phủ định danh từ theo Dekiru Nihongo: N じゃありません."
    ],
    [
      "マイクさんは アメリカ人です。スミスさん（　　）アメリカ人です。",
      [
        "も",
        "は",
        "と",
        "の"
      ],
      0,
      "Danh từ giống nhau dùng trợ từ も (cũng)."
    ],
    [
      "あの 人は わたし（　　）せんせいです。",
      [
        "の",
        "は",
        "も",
        "と"
      ],
      0,
      "N1 の N2 diễn đạt quan hệ/sở hữu."
    ],
    [
      "わたしは FPTだいがく（　　）がくせいです。",
      [
        "の",
        "は",
        "で",
        "に"
      ],
      0,
      "Thuộc về tổ chức/trường dùng N1 の N2."
    ],
    [
      "A: おなまえは（　　）ですか。　B: マイです。",
      [
        "なん",
        "いつ",
        "どちら",
        "も"
      ],
      0,
      "Hỏi tên dùng なんですか."
    ],
    [
      "A: くには（　　）ですか。　B: 日本です。",
      [
        "どちら",
        "いつ",
        "なん",
        "と"
      ],
      0,
      "Hỏi đất nước của người nghe: くには どちらですか."
    ],
    [
      "A: たんじょうびは（　　）ですか。　B: 5がつ 12にちです。",
      [
        "いつ",
        "なん",
        "どちら",
        "も"
      ],
      0,
      "Hỏi ngày sinh nhật dùng いつですか."
    ],
    [
      "A: ナムさんは 20才ですか。　B: はい、20才（　　）。",
      [
        "です",
        "ですか",
        "じゃありません",
        "も"
      ],
      0,
      "Trả lời khẳng định kết thúc bằng です."
    ],
    [
      "パクさんの しゅみは りょこう（　　）えいがです。",
      [
        "と",
        "も",
        "の",
        "は"
      ],
      0,
      "Liệt kê 2 danh từ dùng trợ từ と (N1 と N2)."
    ],
    [
      "A: たなかさんは せんせいですか。　B: はい、（　　）です。",
      [
        "せんせい",
        "がくせい",
        "わたし",
        "あなた"
      ],
      0,
      "Trả lời đúng thông tin câu hỏi xác nhận."
    ],
    [
      "A: リンさんは 日本人ですか。　B: いいえ、（　　）。ベトナム人です。",
      [
        "日本人じゃありません",
        "日本人です",
        "せんせいじゃありません",
        "ベトナム人です"
      ],
      0,
      "いいえ đi với phủ định: N じゃありません."
    ],
    [
      "わたしは 20才（　　）。",
      [
        "です",
        "あります",
        "います",
        "ます"
      ],
      0,
      "Giới thiệu tuổi dùng N + です."
    ],
    [
      "わたしの しゅみ（　　）どくしょです。",
      [
        "は",
        "を",
        "が",
        "に"
      ],
      0,
      "Chủ đề câu giới thiệu dùng は."
    ],
    [
      "A: あなたは がくせいですか。　B: （　　）、がくせいじゃありません。",
      [
        "いいえ",
        "はい",
        "どちら",
        "いつ"
      ],
      0,
      "Phủ nhận trả lời bằng いいえ."
    ],
    [
      "A: はじめまして、ワンです。（　　）。　B: ナムです。よろしくおねがいします。",
      [
        "よろしくおねがいします",
        "ありがとうございます",
        "おはようございます",
        "すみません"
      ],
      0,
      "Mẫu chào hỏi làm quen chuẩn Bài 1."
    ],
    [
      "ワンさんの しゅみは りょうりです。ナムさんの しゅみ（　　）りょうりです。",
      [
        "も",
        "は",
        "と",
        "の"
      ],
      0,
      "Sở thích cũng giống vậy dùng N も."
    ],
    [
      "せんせい（　　）おなまえは たなかです。",
      [
        "の",
        "は",
        "も",
        "を"
      ],
      0,
      "Sở hữu 'tên của thầy' dùng の."
    ],
    [
      "わたしの たんじょうびは 1がつ ついたち（　　）。",
      [
        "です",
        "に",
        "へ",
        "を"
      ],
      0,
      "Câu danh từ thời điểm sinh nhật kết thúc bằng です."
    ],
    [
      "A: ワンさんは だいがくせいですか。　B: （　　）、だいがくせいです。",
      [
        "はい",
        "いいえ",
        "いつ",
        "どちら"
      ],
      0,
      "Xác nhận đúng dùng はい."
    ],
    [
      "A: パクさん（　　）たんじょうびは いつですか。　B: 5がつ よっかです。",
      [
        "の",
        "は",
        "と",
        "も"
      ],
      0,
      "Sở hữu 'sinh nhật của Pak' dùng の."
    ],
    [
      "マリアさんは ベトナム人（　　）。タイ人です。",
      [
        "じゃありません",
        "です",
        "ですか",
        "も"
      ],
      0,
      "Phủ định danh từ dùng N じゃありません."
    ],
    [
      "カルロスさんは さくらだいがく（　　）がくせいです。",
      [
        "の",
        "は",
        "も",
        "と"
      ],
      0,
      "Thuộc trường nào dùng N1 の N2."
    ],
    [
      "しゅみは サッカー（　　）テニスです。",
      [
        "と",
        "も",
        "に",
        "を"
      ],
      0,
      "Liệt kê 2 danh từ dùng と."
    ],
    [
      "A: ナムさんの たんじょうびは（　　）ですか。　B: 7がつ とおかです。",
      [
        "いつ",
        "なん",
        "どちら",
        "じゃありません"
      ],
      0,
      "Hỏi thời điểm sinh nhật dùng いつ."
    ],
    [
      "A: マイさんも がくせいですか。　B: はい、マイさん（　　）がくせいです。",
      [
        "も",
        "と",
        "の",
        "か"
      ],
      0,
      "Khẳng định 'cũng là...' dùng も."
    ],
    [
      "あの 人は 日本語（　　）せんせいです。",
      [
        "の",
        "は",
        "と",
        "を"
      ],
      0,
      "Bổ nghĩa danh từ 'giáo viên tiếng Nhật' dùng の."
    ],
    [
      "しゅみ（　　）おんがく（　　）スポーツです。",
      [
        "は / と",
        "は / も",
        "を / と",
        "の / に"
      ],
      0,
      "わたしの しゅみは N1 と N2 です."
    ],
    [
      "はじめまして。わたしは ナム（　　）。よろしく おねがいします。",
      [
        "です",
        "ます",
        "ありません",
        "でした"
      ],
      0,
      "Tự giới thiệu tên: わたしは [Tên] です."
    ]
  ],
  "2": [
    [
      "（　　）は わたしの かばんです。（gần người nói）",
      [
        "これ",
        "それ",
        "あれ",
        "この"
      ],
      0,
      "Chỉ đồ vật ở gần người nói (đứng một mình): これ."
    ],
    [
      "（　　）は あなたの とけいですか。（gần người nghe）",
      [
        "それ",
        "これ",
        "あれ",
        "その"
      ],
      0,
      "Chỉ đồ vật ở gần người nghe: それ."
    ],
    [
      "（　　）は せんせいの くるまですか。（xa cả hai）",
      [
        "あれ",
        "これ",
        "それ",
        "あの"
      ],
      0,
      "Chỉ đồ vật ở xa cả hai: あれ."
    ],
    [
      "（　　）パソコンは あたらしいです。（gần người nói）",
      [
        "この",
        "これ",
        "それ",
        "ここ"
      ],
      0,
      "Đứng trước danh từ dùng この / その / あの."
    ],
    [
      "（　　）かばんは 5,000円です。（gần người nghe）",
      [
        "その",
        "それ",
        "あれ",
        "そこ"
      ],
      0,
      "Đứng trước danh từ ở gần người nghe dùng その."
    ],
    [
      "（　　）みせは とても おいしいです。（xa cả hai）",
      [
        "あの",
        "あれ",
        "それ",
        "あそこ"
      ],
      0,
      "Đứng trước danh từ ở xa cả hai dùng あの."
    ],
    [
      "レストランは（　　）ですか。　→ あそこです。",
      [
        "どこ",
        "いくら",
        "なん",
        "だれ"
      ],
      0,
      "Hỏi địa điểm dùng どこですか."
    ],
    [
      "（　　）は FPTだいがくです。（chỗ này）",
      [
        "ここ",
        "これ",
        "この",
        "どこ"
      ],
      0,
      "Chỉ địa điểm chỗ người nói: ここ."
    ],
    [
      "きっさてんは（　　）です。（chỗ kia, xa cả hai）",
      [
        "あそこ",
        "あれ",
        "あの",
        "そこ"
      ],
      0,
      "Chỉ địa điểm ở xa cả hai: あそこ."
    ],
    [
      "A: すみません、スーパーは（　　）ですか。　B: そこです。",
      [
        "どこ",
        "いくら",
        "なん",
        "どれ"
      ],
      0,
      "Hỏi vị trí nơi chốn dùng どこ."
    ],
    [
      "この とけいは（　　）ですか。　→ 3,500円です。",
      [
        "いくら",
        "どこ",
        "いつ",
        "なん"
      ],
      0,
      "Hỏi giá tiền dùng いくらですか."
    ],
    [
      "その くつ（　　）いくらですか。",
      [
        "は",
        "を",
        "に",
        "で"
      ],
      0,
      "Danh từ chủ đề trước いくらですか dùng は."
    ],
    [
      "あの カメラは 20,000（　　）です。",
      [
        "円",
        "才",
        "人",
        "つ"
      ],
      0,
      "Đơn vị tiền Nhật: 〜円 (〜えん)."
    ],
    [
      "A: （　　）本は いくらですか。　B: 1,000円です。",
      [
        "この",
        "これ",
        "ここ",
        "どこ"
      ],
      0,
      "Bổ nghĩa cho danh từ 本 (ở gần): この本."
    ],
    [
      "A: （　　）は なんですか。　B: わたしの さいふです。",
      [
        "それ",
        "その",
        "そこ",
        "この"
      ],
      0,
      "Hỏi vật gần người nghe dùng それはなんですか."
    ],
    [
      "A: （　　）ビールは おいしいですか。　B: はい、おいしいです。",
      [
        "その",
        "それ",
        "そこ",
        "あれ"
      ],
      0,
      "Đi trước danh từ ビール dùng その."
    ],
    [
      "A: コーヒーは（　　）ですか。　B: 400円です。",
      [
        "いくら",
        "どこ",
        "いつ",
        "なん"
      ],
      0,
      "Trả lời bằng số tiền 400円 -> hỏi いくら."
    ],
    [
      "A: 日本語の 本は（　　）ですか。　B: あそこです。",
      [
        "どこ",
        "いくら",
        "なん",
        "いつ"
      ],
      0,
      "Trả lời bằng vị trí あそこ -> hỏi どこ."
    ],
    [
      "（　　）は わたしの へやです。（chỗ này）",
      [
        "ここ",
        "これ",
        "この",
        "そこ"
      ],
      0,
      "Chỗ này là phòng tôi: ここ."
    ],
    [
      "（　　）ジュースは とても おいしいです。（gần người nói）",
      [
        "この",
        "これ",
        "ここ",
        "どれ"
      ],
      0,
      "Đi trước ジュース (gần người nói) dùng この."
    ],
    [
      "すみません、コーヒー（　　）二つ ください。",
      [
        "を",
        "は",
        "が",
        "に"
      ],
      0,
      "Mẫu gọi món / mua đồ: N を（〜つ）ください."
    ],
    [
      "ハンバーグを 一つと カレーを 三つ（　　）。",
      [
        "ください",
        "です",
        "ですか",
        "あります"
      ],
      0,
      "Yêu cầu gọi nhiều món: N を 〜つ ください."
    ],
    [
      "すみません、リンゴを（　　）ください。（5 quả）",
      [
        "五つ",
        "五人",
        "五円",
        "五かい"
      ],
      0,
      "Đếm đồ vật '5 cái/quả' dùng 五つ（いつつ）."
    ],
    [
      "A: すみません、カメラは どこですか。　B: （　　）です。（lối này - lịch sự）",
      [
        "こちら",
        "これ",
        "この",
        "いつ"
      ],
      0,
      "Dạng lịch sự của ここ là こちら (lối/phía này)."
    ],
    [
      "A: すみません、ほんやは（　　）ですか。　B: あちらです。",
      [
        "どちら",
        "どれ",
        "どこ",
        "だれの"
      ],
      0,
      "Dạng lịch sự của どこ là どちら (trả lời あちら)."
    ],
    [
      "A: けしゴムを（　　）ください。（2 cái）　B: はい、300円です。",
      [
        "二つ",
        "二人",
        "二円",
        "二かい"
      ],
      0,
      "Đếm 2 cái dùng 二つ（ふたつ）."
    ],
    [
      "おちゃ（　　）一つと ケーキ（　　）二つ ください。",
      [
        "を / を",
        "は / は",
        "と / を",
        "が / が"
      ],
      0,
      "Mỗi món đi với を + số đếm + ください."
    ],
    [
      "A: （　　）を ください。（đưa vật ở chỗ người bán）",
      [
        "それ",
        "その",
        "そこ",
        "あの"
      ],
      0,
      "Chỉ đồ vật ở gần người nghe (chỗ nhân viên) dùng それ."
    ],
    [
      "A: （　　）とけいは いくらですか。　B: 2,500円です。",
      [
        "あの",
        "あれ",
        "あそこ",
        "どこ"
      ],
      0,
      "Trước danh từ とけい (ở xa cả hai) dùng あの."
    ],
    [
      "A: この パンは（　　）ですか。　B: 150円です。",
      [
        "いくら",
        "どこ",
        "いつ",
        "どちら"
      ],
      0,
      "Hỏi giá cả dùng いくら."
    ]
  ],
  "3": [
    [
      "まいあさ 6時（　　）おきます。",
      [
        "に",
        "で",
        "を",
        "へ"
      ],
      0,
      "Mốc thời gian cụ thể đi với động từ dùng trợ từ に."
    ],
    [
      "あした、ともだちと としょかん（　　）いきます。",
      [
        "へ",
        "で",
        "を",
        "から"
      ],
      0,
      "Phương hướng di chuyển (いきます/きます/かえります) dùng へ."
    ],
    [
      "よる 10時から 11時（　　）べんきょうします。",
      [
        "まで",
        "から",
        "に",
        "で"
      ],
      0,
      "Mốc kết thúc '... đến ...' dùng まで."
    ],
    [
      "月曜日（　　）金曜日まで はたらきます。",
      [
        "から",
        "まで",
        "に",
        "へ"
      ],
      0,
      "Mốc bắt đầu 'từ ...' dùng から."
    ],
    [
      "バス（　　）だいがくへ いきます。",
      [
        "で",
        "へ",
        "に",
        "を"
      ],
      0,
      "Phương tiện di chuyển dùng trợ từ で."
    ],
    [
      "わたしは まいにち（　　）学校へ いきます。",
      [
        "（không dùng trợ từ）",
        "に",
        "で",
        "を"
      ],
      0,
      "Từ chỉ tần suất まいにち／まいあさ／まいばん tuyệt đối KHÔNG dùng trợ từ に."
    ],
    [
      "ともだち（　　）いっしょに えいがを みます。",
      [
        "と",
        "で",
        "を",
        "に"
      ],
      0,
      "Làm gì cùng với ai dùng trợ từ と."
    ],
    [
      "一人で（　　）学校へ いきますか。　B: はい、一人で いきます。",
      [
        "（không cần thêm trợ từ）",
        "で",
        "に",
        "を"
      ],
      0,
      "Sau 一人で (đã có で) không thêm trợ từ nào nữa."
    ],
    [
      "あさ、パンと たまご（　　）たべます。",
      [
        "を",
        "が",
        "に",
        "で"
      ],
      0,
      "Tân ngữ trực tiếp của hành động ăn uống dùng を."
    ],
    [
      "としょかん（　　）本を よみます。",
      [
        "で",
        "に",
        "へ",
        "を"
      ],
      0,
      "Địa điểm diễn ra hành động dùng で."
    ],
    [
      "あしたは どこ（　　）いきません。うちで やすみます。",
      [
        "へも",
        "にも",
        "でも",
        "へ"
      ],
      0,
      "Phủ định hoàn toàn địa điểm đi đến: どこ(へ)も Vません."
    ],
    [
      "A: 日曜日、何を しますか。　B: 何（　　）しません。",
      [
        "も",
        "を",
        "は",
        "が"
      ],
      0,
      "Phủ định hoàn toàn hành động: 何も Vません."
    ],
    [
      "学校は 何時（　　）はじまりますか。",
      [
        "に",
        "を",
        "へ",
        "で"
      ],
      0,
      "Mốc giờ cụ thể dùng に."
    ],
    [
      "スーパーで パン（　　）ぎゅうにゅう（　　）かいます。",
      [
        "や / など",
        "と / も",
        "も / や",
        "や / を"
      ],
      0,
      "Liệt kê đại diện không hết: N1 や N2 など."
    ],
    [
      "あしたは べんきょう（　　）しません。やすみます。",
      [
        "を",
        "が",
        "に",
        "で"
      ],
      0,
      "Mẫu [Danh động từ] を しません."
    ],
    [
      "まいばん 11時（　　）ねます。",
      [
        "に",
        "で",
        "を",
        "から"
      ],
      0,
      "Mốc giờ đi ngủ dùng に."
    ],
    [
      "A: いつ ともだちに あいますか。　B: 日曜日（　　）あいます。",
      [
        "に",
        "を",
        "で",
        "へ"
      ],
      0,
      "Ngày thứ trong tuần 日曜日（に）dùng に (hoặc có thể lược bớt khi nói)."
    ],
    [
      "ぎんこうは 9時から 5時（　　）です。",
      [
        "まで",
        "から",
        "に",
        "で"
      ],
      0,
      "Giờ đóng cửa '... đến 5 giờ' dùng まで."
    ],
    [
      "うち（　　）おんがくを ききます。",
      [
        "で",
        "に",
        "へ",
        "を"
      ],
      0,
      "Địa điểm thực hiện hành động nghe nhạc dùng で."
    ],
    [
      "A: 何時に テストが ありますか。　B: 月曜日（　　）9時に あります。",
      [
        "の",
        "に",
        "を",
        "で"
      ],
      0,
      "Nối hai danh từ thời gian: 月曜日の9時."
    ],
    [
      "ひるやすみは 12時（　　）1時までです。",
      [
        "から",
        "まで",
        "に",
        "と"
      ],
      0,
      "Mốc bắt đầu giờ nghỉ trưa: 12時から."
    ],
    [
      "土曜日と 日曜日は はたらき（　　）。やすみです。",
      [
        "ません",
        "ます",
        "ました",
        "です"
      ],
      0,
      "Phủ định động từ hiện tại/thói quen: Vません."
    ],
    [
      "まいあさ、コーヒー（　　）のみます。",
      [
        "を",
        "は",
        "が",
        "で"
      ],
      0,
      "Tân ngữ trực tiếp của のみます dùng を."
    ],
    [
      "A: （　　）で 学校へ いきますか。　B: バスで いきます。",
      [
        "なん",
        "どこ",
        "いつ",
        "だれ"
      ],
      0,
      "Hỏi phương tiện dùng なんで (何で)."
    ],
    [
      "A: だれ（　　）学校へ きますか。　B: ともだちと きます。",
      [
        "と",
        "で",
        "に",
        "を"
      ],
      0,
      "Hỏi đi cùng ai dùng だれと."
    ],
    [
      "なつやすみ、日本（　　）いきます。",
      [
        "へ",
        "を",
        "で",
        "から"
      ],
      0,
      "Đi đến quốc gia/địa điểm dùng へ."
    ],
    [
      "わたしは よる、テレビを み（　　）。",
      [
        "ます",
        "です",
        "ません",
        "じゃありません"
      ],
      0,
      "Khẳng định hành động thói quen dùng Vます (みます)."
    ],
    [
      "こうえんで テニス（　　）します。",
      [
        "を",
        "で",
        "に",
        "へ"
      ],
      0,
      "Chơi môn thể thao: テニスを します."
    ],
    [
      "A: 何時から（　　）ですか。　B: 9時から 5時までです。",
      [
        "何時まで",
        "何時に",
        "何時間で",
        "何曜日"
      ],
      0,
      "Hỏi giờ làm việc: 何時から何時までですか."
    ],
    [
      "ぎんこうは 何時から 何時（　　）ですか。",
      [
        "まで",
        "から",
        "に",
        "で"
      ],
      0,
      "Đến mấy giờ: 何時までですか."
    ]
  ],
  "4": [
    [
      "【Trọng tâm ポイントチェック 1a】北京（　　）中国の 東です。",
      [
        "は",
        "の",
        "で",
        "に"
      ],
      0,
      "Trợ từ chủ ngữ は: Bắc Kinh là ở phía Đông Trung Quốc."
    ],
    [
      "【Trọng tâm ポイントチェック 1b】北京は 中国（　　）東です。",
      [
        "で",
        "の",
        "は",
        "に"
      ],
      1,
      "N1 の N2 (phương hướng): Phía Đông của Trung Quốc."
    ],
    [
      "【Trọng tâm ポイントチェック 2a】日本（　　）イタリアまで 飛行機で 12時間半くらいです。",
      [
        "から",
        "まで",
        "へ",
        "に"
      ],
      0,
      "Từ Nhật Bản: 日本から."
    ],
    [
      "【Trọng tâm ポイントチェック 2b】日本から イタリア（　　）飛行機で 12時間半くらいです。",
      [
        "から",
        "まで",
        "に",
        "を"
      ],
      1,
      "Đến Ý: イタリアまで."
    ],
    [
      "【Trọng tâm ポイントチェック 2c】日本から イタリアまで 飛行機（　　）12時間半くらいです。",
      [
        "で",
        "を",
        "に",
        "は"
      ],
      0,
      "Trợ từ phương tiện で: bằng máy bay (飛行機で)."
    ],
    [
      "【Trọng tâm ポイントチェック 3a】私の 町（　　）大きい 公園が あります。",
      [
        "で",
        "に",
        "を",
        "から"
      ],
      1,
      "Tồn tại tại địa điểm cố định dùng trợ từ に với あります."
    ],
    [
      "【Trọng tâm ポイントチェック 3b】私の 町に 大きい 公園（　　）あります。",
      [
        "は",
        "が",
        "を",
        "に"
      ],
      1,
      "Câu tồn tại: [Nơi] に [Danh từ] が あります."
    ],
    [
      "【Trọng tâm ポイントチェック 4】ここは 有名じゃありません（　　）、いい 町です。",
      [
        "と",
        "が",
        "そして",
        "から"
      ],
      1,
      "Vế tương phản: 〜じゃありませんが、〜 (tuy không nổi tiếng nhưng...)."
    ],
    [
      "【Trọng tâm ポイントチェック 5】A: 今日は 涼しいですね。　B: そうです（　　）。",
      [
        "ね",
        "よ",
        "か",
        "（không điền / ×）"
      ],
      0,
      "Đồng tình với câu hỏi 〜ですね dùng そうですね."
    ],
    [
      "【Trọng tâm ポイントチェック 6】私の 国は 4月（　　）、暖かいです。",
      [
        "に",
        "で",
        "は",
        "（không dùng trợ từ / ×）"
      ],
      3,
      "Nói thời tiết theo tháng/mùa trong mẫu 〜は [Tháng]、Aです không dùng trợ từ に."
    ],
    [
      "【Trọng tâm ポイントチェック 7】この ビルは あまり（　　）。",
      [
        "きれいじゃありません",
        "きれくないです",
        "きれいです",
        "きれいじゃないかった"
      ],
      0,
      "きれい tuy đuôi い nhưng là Tính từ đuôi な (ナA) → phủ định là きれいじゃありません."
    ],
    [
      "【Trọng tâm ポイントチェック 8】この お寺は（　　）。",
      [
        "新しいじゃありません",
        "新しくないです",
        "新しないです",
        "新しくじゃありません"
      ],
      1,
      "新しい là Tính từ đuôi い (イA) → phủ định bỏ い + くないです = 新しくないです."
    ],
    [
      "【Trọng tâm ポイントチェック 9】北海道は（　　）ところです。",
      [
        "緑が多い",
        "緑が多いな",
        "緑が多いの",
        "緑が多いで"
      ],
      0,
      "Bổ nghĩa danh từ bằng イA (多い): giữ nguyên dạng 多い ＋ ところ."
    ],
    [
      "【Trọng tâm ポイントチェック 10】渋谷は（　　）町です。",
      [
        "にぎやか",
        "にぎやかな",
        "にぎやかの",
        "にぎやかだ"
      ],
      1,
      "Bổ nghĩa danh từ bằng ナA (にぎやか): phải có な → にぎやかな 町."
    ],
    [
      "【Trọng tâm ポイントチェック 11】東京は 3月、少し（　　）。",
      [
        "暖かいです",
        "暖かくないです",
        "暖かいじゃありません",
        "暖かです"
      ],
      0,
      "Phó từ 少し (một chút/hơi) đi với khẳng định 暖かいです."
    ],
    [
      "【Trọng tâm ポイントチェック 12】私の 町は あまり（　　）。",
      [
        "有名です",
        "有名じゃありません",
        "有めないです",
        "有名ではないだった"
      ],
      1,
      "Phó từ あまり luôn đi với thể phủ định → 有名じゃありません."
    ],
    [
      "【Trọng tâm ポイントチェック 13】この ケーキは 甘いです。（　　）、おいしいです。",
      [
        "そして",
        "が",
        "から",
        "でも"
      ],
      0,
      "Hai tính chất cùng chiều tích cực nối bằng そして (và)."
    ],
    [
      "【Trọng tâm ポイントチェック 14】私の 国は 小さいです（　　）、人が 多いです。",
      [
        "そして",
        "が",
        "から",
        "ね"
      ],
      1,
      "Hai vế trái chiều (nhỏ nhưng đông người) nối bằng 〜が、〜."
    ],
    [
      "【Trọng tâm ポイントチェック 15】A: 私の国は 1月、とても 寒いです。パクさんの 国は（　　）。　B: 私の国も 寒いです。",
      [
        "どうですか",
        "どんなですか",
        "どれですか",
        "どこですか"
      ],
      0,
      "Hỏi cảm nhận/tình trạng khí hậu một nơi/thời điểm dùng どうですか."
    ],
    [
      "【Bài tập NP 4 tr.21 (4.6)】A: この コーヒーは 甘いですか。　B: いいえ、（　　）。",
      [
        "あまくないです",
        "あまいじゃありません",
        "あまくありませんでした",
        "あまないです"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 (4.6): Phủ định của 甘い là あまくないです."
    ],
    [
      "【Bài tập NP 4 tr.21 (4.7)】A: その 携帯電話は いいですか。　B: いいえ、（　　）。",
      [
        "よくないです",
        "いくないです",
        "いいじゃありません",
        "いいくないです"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 (4.7): Phủ định đặc biệt của いい là よくないです."
    ],
    [
      "【Bài tập NP 4 tr.24 (1.①a)】私の 町は とても（ 静かです → 　　）ところです。",
      [
        "静かな",
        "静か",
        "静かの",
        "静かで"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.24 (1.①): ナA bổ nghĩa danh từ dùng 静かな."
    ],
    [
      "【Bài tập NP 4 tr.24 (1.①b)】（ 高いです → 　　）山と（ きれいです → 　　）川が あります。",
      [
        "高い ・ きれいな",
        "高いな ・ きれいな",
        "高い ・ きれい",
        "高く ・ きれいの"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.24 (1.①): イA giữ nguyên 高い; ナA thêm な thành きれいな."
    ],
    [
      "【Bài tập NP 4 tr.24 (1.②)】夏、あまり（ 暑いです → 　　）。",
      [
        "暑くないです",
        "暑いじゃありません",
        "暑くないでした",
        "暑いじゃなくないです"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.24 (1.②): あまり đi với phủ định → 暑くないです."
    ],
    [
      "【Bài tập NP 4 tr.24 (1.②)】モスクワは（ いいです → 　　）ところです。ぜひ 来てください。",
      [
        "いい",
        "いいな",
        "よいの",
        "いいの"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.24 (1.②): いい là イA nên bổ nghĩa danh từ giữ nguyên いい ところ."
    ],
    [
      "【Bài tập NP 4 tr.24 (2.③)】 sắp xếp câu đúng: 【 駅 / 学校 / です / どのくらい / 歩いて 】",
      [
        "駅から 学校まで 歩いて どのくらいですか。",
        "学校から 駅で 歩いて どのくらいですか。",
        "駅は 学校まで どのくらい 歩いてですか。",
        "駅に 学校まで 歩いて どのくらいですか。"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.24 (2.3): [Nơi 1] から [Nơi 2] まで 歩いて どのくらいですか."
    ],
    [
      "【Bài tập NP 4 tr.25 (4.①a)】私の 町（　　）イタリアの ローマです。",
      [
        "は",
        "が",
        "に",
        "の"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.25 (4.①): Chủ ngữ của câu giới thiệu dùng は."
    ],
    [
      "【Bài tập NP 4 tr.25 (4.①b)】ローマ（　　）大きい 教会（　　）あります。",
      [
        "に ・ が",
        "で ・ が",
        "に ・ は",
        "で ・ を"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.25 (4.①): [Địa điểm] に [N] が あります."
    ],
    [
      "【Bài tập NP 4 tr.25 (4.①c)】古いです（　　）、とても きれいです。",
      [
        "が",
        "そして",
        "から",
        "ね"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.25 (4.①): Cổ kính nhưng (が) rất đẹp."
    ],
    [
      "【Bài tập NP 4 tr.25 (4.②)】私の 国は 8月、とても 天気（　　）いいです。",
      [
        "が",
        "は",
        "を",
        "に"
      ],
      0,
      "Bài tập Ngữ pháp Bài 4 tr.25 (4.②): Cụm cố định 天気がいいです dùng trợ từ が."
    ]
  ],
  "5": [
    [
      "【Trọng tâm ポイントチェック 1】去年の 夏休み、家族（　　）旅行を しました。",
      [
        "に",
        "と",
        "で",
        "を"
      ],
      1,
      "Đi cùng ai thực hiện hành động dùng trợ từ と."
    ],
    [
      "【Trọng tâm ポイントチェック 2a】日曜日、渋谷（　　）服を 買いに 行きます。",
      [
        "で",
        "へ",
        "を",
        "に"
      ],
      1,
      "Đi đến địa điểm dùng へ (hoặc に)."
    ],
    [
      "【Trọng tâm ポイントチェック 2b】日曜日、渋谷へ 服を 買い（　　）行きます。",
      [
        "に",
        "へ",
        "を",
        "で"
      ],
      0,
      "Chỉ mục đích: V(bỏ ます) ＋ に ＋ 行きます."
    ],
    [
      "【Trọng tâm ポイントチェック 3】私は 新しい パソコン（　　）ほしいです。",
      [
        "を",
        "が",
        "は",
        "に"
      ],
      1,
      "Đối tượng của ほしいです (muốn có) đi với trợ từ が."
    ],
    [
      "【Trọng tâm ポイントチェック 4】ナタポンさんは 日本の アニメ（　　）好きです。",
      [
        "を",
        "が",
        "に",
        "で"
      ],
      1,
      "Đối tượng của 好きです / 嫌いです đi với trợ từ が."
    ],
    [
      "【Trọng tâm ポイントチェック 5】昨日、雨でした（　　）、うちで ゲームを しました。",
      [
        "から",
        "が",
        "と",
        "まで"
      ],
      0,
      "Chỉ nguyên nhân 'vì... nên...' dùng 〜から、〜."
    ],
    [
      "【Trọng tâm ポイントチェック 6】昨日の 夜、私は（　　）お酒を 飲みました。",
      [
        "1人と",
        "1人で",
        "1人に",
        "1人を"
      ],
      1,
      "Làm gì một mình cố định dùng 1人で (không dùng と)."
    ],
    [
      "【Trọng tâm ポイントチェック 7】昨日、図書館で 勉強（　　）。",
      [
        "します",
        "しました",
        "しています",
        "した"
      ],
      1,
      "Có 昨日 (hôm qua) → chia động từ quá khứ しました."
    ],
    [
      "【Trọng tâm ポイントチェック 8】A: 今朝、朝ごはんを 食べましたか。　B: いいえ、（　　）。",
      [
        "食べません",
        "食べませんでした",
        "食べないです",
        "食べなかった"
      ],
      1,
      "Phủ định quá khứ của động từ là Vませんでした."
    ],
    [
      "【Trọng tâm ポイントチェック 9】昨日は とても（　　）。",
      [
        "暑いでした",
        "暑かったです",
        "暑いかった",
        "暑でした"
      ],
      1,
      "Quá khứ khẳng định của イA (暑い) bỏ い thêm かったです = 暑かったです."
    ],
    [
      "【Trọng tâm ポイントチェック 10】先週、天気が（　　）。",
      [
        "いかったです",
        "よかったです",
        "いいでした",
        "いいかったです"
      ],
      1,
      "Quá khứ đặc biệt của いいです là よかったです."
    ],
    [
      "【Trọng tâm ポイントチェック 11】先月、沖縄へ 行きました。沖縄の 海は とても（　　）。",
      [
        "きれいでした",
        "きれかったです",
        "きれいなでした",
        "きれいです"
      ],
      0,
      "きれい là ナA → quá khứ là きれいでした."
    ],
    [
      "【Trọng tâm ポイントチェック 12】先週の 仕事は（　　）。",
      [
        "大変じゃありませんでした",
        "大変ませんでした",
        "大変くないでした",
        "大変じゃなかった"
      ],
      0,
      "大変 là ナA → quá khứ phủ định là 大変じゃありませんでした."
    ],
    [
      "【Trọng tâm ポイントチェック 13】おととい、美術館へ 行きました。美術館は（　　）。",
      [
        "休みました",
        "休みでした",
        "休みかったです",
        "休みだった"
      ],
      1,
      "Danh từ 休み ở thì quá khứ lịch sự là 休みでした."
    ],
    [
      "【Trọng tâm ポイントチェック 14】春休み、（　　）。",
      [
        "北海道の旅行がほしいです",
        "北海道へ旅行に行きたいです",
        "北海道を旅行がたいです",
        "北海道へ旅行をほしいです"
      ],
      1,
      "Muốn đi đâu làm gì dùng V(bỏ ます) ＋ たいです; hành động 行く dùng 〜へ 旅行に行きたいです."
    ],
    [
      "【Trọng tâm ポイントチェック 15】A: 昨日の パーティーは（　　）。　B: とても 楽しかったです。",
      [
        "どうですか",
        "どうでしたか",
        "どんなですか",
        "どこでしたか"
      ],
      1,
      "Hỏi cảm tưởng sự việc đã qua (昨日のパーティー) dùng どうでしたか."
    ],
    [
      "【Trọng tâm ポイントチェック 16】A: 週末、（　　）行きましたか。　B: はい、新宿へ 行きました。",
      [
        "どこかへ",
        "どこへ",
        "どこへも",
        "どちらへ"
      ],
      0,
      "Hỏi xác nhận (trả lời はい / いいえ) 'có đi đâu không?' dùng どこか（へ）."
    ],
    [
      "【Trọng tâm ポイントチェック 17】A: 日曜日、私は どこへも 行きませんでした。　B: （　　）行きませんでしたか。　A: 風邪でしたから。",
      [
        "どうして",
        "何",
        "いつ",
        "だれ"
      ],
      0,
      "Hỏi lý do (trả lời 〜から) dùng どうして."
    ],
    [
      "【Trọng tâm ポイントチェック 18】週末、私は 恋人に 会います。それから、（　　）。",
      [
        "渋谷で食事をします",
        "楽しいです",
        "渋谷へ食事を会います",
        "昨日でした"
      ],
      0,
      "それから (sau đó) nối hành động tiếp theo theo trình tự thời gian."
    ],
    [
      "【Bài tập NP 5 tr.28 (2.②a)】A: 昨日、どこかへ（行きます → 　　）か。",
      [
        "行きました",
        "行きます",
        "行きませんでした",
        "行きたい"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.28 (2.②): Quá khứ nghi vấn → 行きましたか."
    ],
    [
      "【Bài tập NP 5 tr.28 (2.②b)】B: いいえ、どこへも（行きます → 　　）。",
      [
        "行きませんでした",
        "行きません",
        "行きました",
        "行かなかったです"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.28 (2.②): どこへも ＋ phủ định quá khứ = 行きませんでした."
    ],
    [
      "【Bài tập NP 5 tr.28 (2.③)】B: いいえ、何も（食べます → 　　）。",
      [
        "食べませんでした",
        "食べません",
        "食べました",
        "食べたくない"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.28 (2.③): 何も ＋ 食べませんでした."
    ],
    [
      "【Bài tập NP 5 tr.29 (5.②)】A: 山の 天気は よかったですか。　B: いいえ、あまり（　　）。",
      [
        "よくなかったです",
        "いくなかったです",
        "よかったです",
        "よくじゃありませんでした"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.29 (5.②): Phủ định quá khứ của いい là よくなかったです."
    ],
    [
      "【Bài tập NP 5 tr.31 (9.⑤)】日本へ（日本語を勉強します → 　　）来ました。",
      [
        "日本語を 勉強しに",
        "日本語を 勉強に",
        "日本語を 勉強してに",
        "日本語を 勉強したいに"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.31 (9.⑤): Mục đích với nhóm động từ ます → 勉強しに 来ました."
    ],
    [
      "【Bài tập NP 5 tr.31 (9.⑥)】国へ（家族に会います → 　　）帰ります。",
      [
        "家族に 会いに",
        "家族に 会うに",
        "家族に 会いましたに",
        "家族に 会いへ"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.31 (9.⑥): 会います bỏ ます ＋ に = 家族に 会いに."
    ],
    [
      "【Bài tập NP 5 tr.32 (1.①)】新宿は 人が（多いです → quá khứ 　　）。",
      [
        "多かったです",
        "多いでした",
        "多くなかったです",
        "多かったでした"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.32 (1.①): 多い là イA → 多かったです."
    ],
    [
      "【Bài tập NP 5 tr.32 (1.②)】天気が（いいです → quá khứ phủ định 　　）から、どこへも 行きませんでした。",
      [
        "よくなかったです",
        "よくないでした",
        "よかった",
        "いいじゃありませんでした"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.32 (1.②): Trời đã không đẹp → よくなかったです."
    ],
    [
      "【Bài tập NP 5 tr.33 (3.①)】新宿（　　）友達（　　）会いました。",
      [
        "で ・ に",
        "に ・ を",
        "へ ・ と",
        "で ・ を"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.33 (3.①): Gặp ai dùng [Người] に 会います; tại địa điểm dùng で."
    ],
    [
      "【Bài tập NP 5 tr.33 (3.①b)】ハンバーグを 食べ（　　）行きました。レストランは 人（　　）多かったです。",
      [
        "に ・ が",
        "へ ・ が",
        "に ・ を",
        "を ・ が"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.33 (3.①): 食べに 行きました; 人が 多かったです."
    ],
    [
      "【Bài tập NP 5 tr.33 (3.②)】今度の 休みに、お台場（　　）写真を 撮り（　　）行きたいです。",
      [
        "へ ・ に",
        "で ・ に",
        "へ ・ を",
        "に ・ へ"
      ],
      0,
      "Bài tập Ngữ pháp Bài 5 tr.33 (3.②): お台場へ 写真を 撮りに 行きたいです."
    ]
  ],
  "6": [
    [
      "【Trọng tâm ポイントチェック 1】A: 土曜日、一緒に サッカーを しませんか。　B: すみません。土曜日、用事（　　）ありますから。",
      [
        "が",
        "は",
        "を",
        "に"
      ],
      0,
      "Trợ từ chủ ngữ với あります (có việc bận) dùng が."
    ],
    [
      "【Trọng tâm ポイントチェック 2a】今晩、浅草（　　）お祭りが あります。",
      [
        "に",
        "で",
        "へ",
        "を"
      ],
      1,
      "Sự kiện/lễ hội diễn ra tại đâu dùng trợ từ で."
    ],
    [
      "【Trọng tâm ポイントチェック 2b】今晩、浅草で お祭り（　　）あります。",
      [
        "が",
        "は",
        "を",
        "に"
      ],
      0,
      "[Địa điểm] で [Sự kiện] が あります."
    ],
    [
      "【Trọng tâm ポイントチェック 3a】コンサートの チケット（　　）2枚 あります。",
      [
        "が",
        "を",
        "（không điền / ×）",
        "に"
      ],
      0,
      "Danh từ chính làm chủ ngữ với あります đi với trợ từ が."
    ],
    [
      "【Trọng tâm ポイントチェック 3b】コンサートの チケットが 2枚（　　）あります。",
      [
        "が",
        "（không dùng trợ từ / ×）",
        "を",
        "に"
      ],
      1,
      "Lượng từ (2枚) đặt ngay trước động từ あります KHÔNG có trợ từ sau nó."
    ],
    [
      "【Trọng tâm ポイントチェック 4a】スポーツ（　　）サッカーが いちばん 好きです。",
      [
        "に",
        "で",
        "を",
        "が"
      ],
      1,
      "Trong phạm vi/nhóm (スポーツで) dùng trợ từ で."
    ],
    [
      "【Trọng tâm ポイントチェック 4b】スポーツで サッカー（　　）いちばん 好きです。",
      [
        "が",
        "を",
        "は",
        "で"
      ],
      0,
      "Mẫu so sánh nhất: [Phạm vi] で N が いちばん A です."
    ],
    [
      "【Trọng tâm ポイントチェック 5a】A: バス（　　）地下鉄（　　）どちらが いいですか。",
      [
        "も ・ も",
        "と ・ と",
        "や ・ や",
        "か ・ か"
      ],
      1,
      "So sánh 2 đối tượng dùng: A と B と どちらが〜ですか."
    ],
    [
      "【Trọng tâm ポイントチェック 5b】B: 地下鉄（　　）ほう（　　）いいです。",
      [
        "が ・ が",
        "の ・ が",
        "の ・ を",
        "が ・ の"
      ],
      1,
      "Trả lời chọn 1 trong 2 dùng: N の ほうが A です."
    ],
    [
      "【Trọng tâm ポイントチェック 6】A: みどり寿司は とても おいしいです（　　）。　B: へえ。そうですか。",
      [
        "ね",
        "よ",
        "か",
        "が"
      ],
      1,
      "Thông báo thông tin mới cho người nghe dùng 〜よ (người nghe đáp へえ)."
    ],
    [
      "【Trọng tâm ポイントチェック 7】A: 3時に さくら駅で 会いましょう。　B: 3時に さくら駅です（　　）。わかりました。",
      [
        "ね",
        "よ",
        "か",
        "を"
      ],
      0,
      "Nhắc lại để xác nhận cho chắc chắn dùng 〜ね."
    ],
    [
      "【Trọng tâm ポイントチェック 8】バスは 電車（　　）安いです。",
      [
        "より",
        "のほうが",
        "ほど",
        "と"
      ],
      0,
      "Mẫu so sánh hơn: A は B より A です."
    ],
    [
      "【Trọng tâm ポイントチェック 9a】A: パクさん、一緒に 晩ご飯を（　　）。",
      [
        "食べますか",
        "食べませんか",
        "食べましょう",
        "食べましたか"
      ],
      1,
      "Lời mời lịch sự 'cùng ~ nhé?' dùng Vませんか."
    ],
    [
      "【Trọng tâm ポイントチェック 9b】B: いいですね。（　　）。",
      [
        "食べましょう",
        "食べませんか",
        "食べません",
        "食べました"
      ],
      0,
      "Đồng ý lời rủ: いいですね。Vましょう."
    ],
    [
      "【Trọng tâm ポイントチェック 9c】A: 何を 食べますか。　B: （　　）。　A: いいですね。",
      [
        "ラーメンを 食べますか",
        "ラーメンは どうですか",
        "ラーメンを 食べましたか",
        "ラーメンは ありません"
      ],
      1,
      "Đề xuất món ăn: Nは どうですか."
    ],
    [
      "【Trọng tâm ポイントチェック 10a】A: もう 「キングマン」を（　　）。",
      [
        "見ますか",
        "見ましたか",
        "見ませんか",
        "見ていますか"
      ],
      1,
      "Hỏi đã làm xong việc gì chưa: もう Vましたか."
    ],
    [
      "【Trọng tâm ポイントチェック 10b】A: もう 「キングマン」を 見ましたか。　B: いいえ、（　　）。",
      [
        "まだ見ません",
        "まだです",
        "もう見ませんでした",
        "いいえ見ます"
      ],
      1,
      "Trả lời chưa làm cho câu hỏi もう Vましたか dùng いいえ、まだです."
    ],
    [
      "【Trọng tâm ポイントチェック 11】A: 明日、一緒に 映画を 見に行きませんか。　B: （　　）。",
      [
        "いいえ、行きません",
        "すみません、ちょっと……",
        "はい、行きません",
        "もう行きました"
      ],
      1,
      "Từ chối khéo léo lời mời dùng すみません、ちょっと……."
    ],
    [
      "【Bài tập NP 6 tr.38 (5.①)】タイ > 韓国・遠い → タイは 韓国（　　）遠いです。",
      [
        "より",
        "のほうが",
        "いちばん",
        "と"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.38 (5.①): タイは 韓国より 遠いです."
    ],
    [
      "【Bài tập NP 6 tr.38 (6.①)】季節・秋・好き → 季節（　　）秋が いちばん 好きです。",
      [
        "で",
        "に",
        "は",
        "より"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.38 (6.①): Phạm vi mùa dùng 季節で."
    ],
    [
      "【Bài tập NP 6 tr.38 (6.④)】日本のお寺・法隆寺・古い → 日本のお寺で 法隆寺が（　　）古いです。",
      [
        "いちばん",
        "より",
        "とても",
        "ずっと"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.38 (6.④): 法隆寺が いちばん 古いです."
    ],
    [
      "【Bài tập NP 6 tr.38 (1.)】A: お台場に おいしい カレー屋が ありますよ。一緒に（食べます → 　　）。",
      [
        "食べませんか",
        "食べますか",
        "食べませんでしたか",
        "食べてください"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.38 (1.): Rủ rê cùng ăn → 食べませんか."
    ],
    [
      "【Bài tập NP 6 tr.38 (1.)】B: はい。ぜひ（食べます → 　　）です。",
      [
        "食べたい",
        "食べましょう",
        "食べます",
        "食べません"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.38 (1.): Có chữ です ở cuối → ぜひ 食べたいです."
    ],
    [
      "【Bài tập NP 6 tr.39 (2.①)】A: お酒で（　　）が いちばん 好きですか。　B: ビールが いちばん 好きです。",
      [
        "何",
        "いつ",
        "だれ",
        "どこ"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (2.①): Đồ vật/đồ uống dùng 何 (なに)."
    ],
    [
      "【Bài tập NP 6 tr.39 (2.②)】A: Bさんの 国は 1年で（　　）が いちばん 寒いですか。　B: 2月が いちばん 寒いです。",
      [
        "いつ",
        "どこ",
        "だれ",
        "どう"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (2.②): Trả lời thời gian (2月) → câu hỏi dùng いつ."
    ],
    [
      "【Bài tập NP 6 tr.39 (2.④)】A: 日本の 歌手で（　　）が いちばん 好きですか。　B: 田中愛が いちばん 好きです。",
      [
        "だれ",
        "どれ",
        "どこ",
        "何"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (2.④): Hỏi người (ca sĩ) dùng だれ."
    ],
    [
      "【Bài tập NP 6 tr.39 (3.①)】あさって（ × ）、一緒に 見（　　）行きませんか。",
      [
        "に",
        "へ",
        "を",
        "で"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (3.①): Xem cái gì đó → 見に 行きませんか."
    ],
    [
      "【Bài tập NP 6 tr.39 (3.①b)】すみません。あさって（は）ちょっと……。約束（　　）あります（　　）。",
      [
        "が ・ から",
        "を ・ から",
        "が ・ が",
        "は ・ です"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (3.①): 約束が ありますから."
    ],
    [
      "【Bài tập NP 6 tr.39 (3.②)】来月の 15日、横浜（　　）サッカーの 試合が あります。5時に 新宿駅（　　）会いましょう。",
      [
        "で ・ で",
        "に ・ に",
        "で ・ に",
        "に ・ で"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (3.②): Cả sự kiện (試合があります) và hành động gặp nhau (会いましょう) tại địa điểm đều dùng で."
    ],
    [
      "【Bài tập NP 6 tr.39 (3.③)】オレンジは ひまわり（　　）おいしいですから。",
      [
        "より",
        "のほうが",
        "ほど",
        "と"
      ],
      0,
      "Bài tập Ngữ pháp Bài 6 tr.39 (3.③): So sánh hơn giữa 2 quán ăn dùng より."
    ]
  ],
  "7": [
    [
      "【Trọng tâm ポイントチェック 1】西川さんは 公園（　　）います。",
      [
        "で",
        "に",
        "へ",
        "を"
      ],
      1,
      "Chỉ sự tồn tại của người (います) ở địa điểm dùng trợ từ に."
    ],
    [
      "【Trọng tâm ポイントチェック 2】駅の 前に 本屋（　　）あります。",
      [
        "は",
        "が",
        "を",
        "に"
      ],
      1,
      "[Địa điểm] に [Vật] が あります."
    ],
    [
      "【Trọng tâm ポイントチェック 3】A: アンナさん（　　）どこに いますか。　B: 隣の 部屋に います。",
      [
        "は",
        "が",
        "に",
        "で"
      ],
      0,
      "Mẫu hỏi vị trí vật/người đã xác định: [N] は [Địa điểm] に います / あります."
    ],
    [
      "【Trọng tâm ポイントチェック 4】喫茶店は 花屋（　　）上に あります。",
      [
        "の",
        "と",
        "に",
        "で"
      ],
      0,
      "Cụm danh từ vị trí: [Danh từ] の [上/下/前/後ろ/中/外/隣]."
    ],
    [
      "【Trọng tâm ポイントチェック 5】ペン（　　）名前を 書いてください。",
      [
        "で",
        "を",
        "に",
        "と"
      ],
      0,
      "Chỉ công cụ/dụng cụ thực hiện hành động dùng trợ từ で."
    ],
    [
      "【Trọng tâm ポイントチェック 6】ハンバーグ（　　）作り方を 教えてください。",
      [
        "を",
        "の",
        "が",
        "で"
      ],
      1,
      "Mẫu cách làm cái gì: N の V(bỏ ます)方 (cách làm N)."
    ],
    [
      "【Trọng tâm ポイントチェック 7a】A: この 写真、きれいですね。誰（　　）撮りましたか。",
      [
        "は",
        "が",
        "を",
        "に"
      ],
      1,
      "Từ để hỏi làm chủ ngữ (誰/何) LUÔN dùng trợ từ が (không dùng は)."
    ],
    [
      "【Trọng tâm ポイントチェック 7b】A: 誰が 撮りましたか。　B: パクさん（　　）撮りました。",
      [
        "は",
        "が",
        "に",
        "を"
      ],
      1,
      "Trả lời cho câu hỏi 誰が / 何が dùng N が."
    ],
    [
      "【Trọng tâm ポイントチェック 8】スーパーは 駅の 前に（　　）。",
      [
        "あります",
        "います",
        "します",
        "なります"
      ],
      0,
      "Đồ vật/tòa nhà/cây cối (không tự di chuyển) dùng あります."
    ],
    [
      "【Trọng tâm ポイントチェック 9】アンナさんは コンビニに（　　）。",
      [
        "あります",
        "います",
        "します",
        "なります"
      ],
      1,
      "Người và động vật dùng います."
    ],
    [
      "【Trọng tâm ポイントチェック 10】りんごを（　　）ください。",
      [
        "きて",
        "きって",
        "きいて",
        "きりで"
      ],
      1,
      "切ります (cắt - nhóm 1) → thể て là きって (Lưu ý ngoại lệ nhóm 1!)."
    ],
    [
      "【Trọng tâm ポイントチェック 11】窓を（　　）ください。",
      [
        "あけて",
        "あげて",
        "あけって",
        "あきって"
      ],
      0,
      "開けます (mở - nhóm 2) → thể て bỏ ます thêm て = あけて."
    ],
    [
      "【Trọng tâm ポイントチェック 12a】A: ナタポンさん、コップを 取ってください。　B: （　　）コップですか。",
      [
        "どれ",
        "どの",
        "だれ",
        "どこ"
      ],
      1,
      "Đứng ngay trước danh từ (コップ) để hỏi cái nào dùng どの ＋ N."
    ],
    [
      "【Trọng tâm ポイントチェック 12b】B: どの コップですか。　A: （　　）です。",
      [
        "それ",
        "その",
        "あの",
        "どの"
      ],
      0,
      "Đứng một mình làm đại từ thay thế trước です dùng それ (không có danh từ theo sau)."
    ],
    [
      "【Trọng tâm ポイントチェック 13a】A: ビールは（　　）ありますか。",
      [
        "まだ",
        "もう",
        "よく",
        "とても"
      ],
      0,
      "Hỏi xem vẫn còn không dùng まだ ありますか."
    ],
    [
      "【Trọng tâm ポイントチェック 13b】A: ビールは まだ ありますか。　B: いいえ、（　　）ありません。",
      [
        "まだ",
        "もう",
        "とても",
        "ぜんぜん"
      ],
      1,
      "Trả lời đã hết rồi (không còn nữa) dùng いいえ、もう ありません."
    ],
    [
      "【Trọng tâm ポイントチェック 14】A: エレナさん、野菜を（　　）。　B: はい、わかりました。",
      [
        "洗ってください",
        "洗いましょうか",
        "洗っています",
        "洗いません"
      ],
      0,
      "Người nghe đáp はい、わかりました → lời nhờ vả/sai bảo dùng Vてください."
    ],
    [
      "【Trọng tâm ポイントチェック 15】A: イさん、（　　）。　B: はい、ありがとうございます。",
      [
        "手伝ってください",
        "手伝いましょうか",
        "手伝っています",
        "手伝いません"
      ],
      1,
      "Người nghe đáp はい、ありがとうございます → lời đề nghị giúp đỡ Vましょうか."
    ],
    [
      "【Trọng tâm ポイントチェック 16】A: パクさんは どこに いますか。　B: 隣の 部屋で ワンさんと（　　）。",
      [
        "話します",
        "話しています",
        "話しました",
        "話してください"
      ],
      1,
      "Hành động đang diễn ra ngay lúc nói dùng Vています (話しています)."
    ],
    [
      "【Bài tập NP 7 tr.43 (3)】Động từ nhóm 1 「急ぎます」 (vội) chuyển sang thể て là:",
      [
        "急いで",
        "急いて",
        "急ぎて",
        "急んで"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.43 (3): Đuôi ぎ đổi thành いで → 急いで."
    ],
    [
      "【Bài tập NP 7 tr.43 (3)】Động từ nhóm 3 「持って来ます」 (mang đến) chuyển sang thể て là:",
      [
        "持って来て（もってきて）",
        "持って来って",
        "持って来いて",
        "持ってきていて"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.43 (3): 来ます (きます) đổi thành 来て (きて)."
    ],
    [
      "【Bài tập NP 7 tr.43 (4.③)】明日 9時半から パーティーです。9時に 学校へ（来ます → 　　）ください。",
      [
        "来て（きて）",
        "来って",
        "来いて",
        "来る"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.43 (4.③): 9時に 学校へ 来てください."
    ],
    [
      "【Bài tập NP 7 tr.44 (1.①)】A: カルロスさんは どこですか。　B: あそこで CDを（聞きます → 　　）よ。",
      [
        "聞いています",
        "聞いてください",
        "聞きましょうか",
        "聞きます"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.44 (1.①): Đang nghe CD ở đằng kia → 聞いています."
    ],
    [
      "【Bài tập NP 7 tr.44 (1.③)】パソコンの（使います → 　　）を 教えてください。",
      [
        "使い方（つかいかた）",
        "使って",
        "使いましょうか",
        "使う方"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.44 (1.③): Cách sử dụng máy tính = 使い方."
    ],
    [
      "【Bài tập NP 7 tr.44 (1.④)】A: パクさん、かばんを（持ちます → 　　）。　B: あ、ありがとうございます。",
      [
        "持ちましょうか",
        "持ってください",
        "持っています",
        "持ち方"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.44 (1.④): Đáp 'cảm ơn' → đề nghị xách hộ 持ちましょうか."
    ],
    [
      "【Bài tập NP 7 tr.44 (1.⑤)】A: 隣の 部屋から いすを（持って来ます → 　　）。　B: はい、わかりました。",
      [
        "持って来てください",
        "持って来ましょうか",
        "持って来ています",
        "持って来方"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.44 (1.⑤): Đáp 'vâng, hiểu rồi' → nhờ mang đến 持って来てください."
    ],
    [
      "【Bài tập NP 7 tr.45 (4.①)】公園（の）前（に）います。近く（に）スーパー（が）あります。迎え（　　）行きます。",
      [
        "に",
        "へ",
        "を",
        "で"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.45 (4.①): 迎えに 行きます (đi đón)."
    ],
    [
      "【Bài tập NP 7 tr.45 (4.②a)】この ナイフ（　　）パン（　　）切ってください。それから、お皿（　　）パンを 置いてください。",
      [
        "で ・ を ・ に",
        "を ・ で ・ に",
        "で ・ が ・ で",
        "に ・ を ・ で"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.45 (4.②): ナイフで パンを 切る; お皿に 置く."
    ],
    [
      "【Bài tập NP 7 tr.45 (4.②b)】カルロスさん、冷蔵庫（　　）この ケーキを 入れてください。それから、冷蔵庫（　　）ビールを 出してください。",
      [
        "に ・ から",
        "から ・ に",
        "で ・ から",
        "に ・ を"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.45 (4.②): Cho vào dùng に (冷蔵庫に入れる); lấy ra từ dùng から (冷蔵庫から出す)."
    ],
    [
      "【Bài tập NP 7 tr.45 (4.③)】A: マルコさんの 電話番号（が）わかりません。　B: 私（は）わかりませんから、ダニエルさん（　　）聞いてください。",
      [
        "に",
        "を",
        "で",
        "から"
      ],
      0,
      "Bài tập Ngữ pháp Bài 7 tr.45 (4.③): Hỏi ai điều gì dùng [Người] に 聞く."
    ]
  ]
};

const READING_EXAM_BANK = [
  {
    "q": "【Đọc hiểu Bài 4】「わたしの町は ベトナムの 北です。にぎやかで、きれいなところです。町の 近くに 山と 川が あります。ハノイから ホーチミンまで 飛行機で 2時間くらいです。」— 質問：この人の町は どんなところですか。",
    "choices": [
      "静かで、小さいところです",
      "にぎやかで、きれいなところです",
      "山も 川も ありません",
      "ベトナムの 南です"
    ],
    "answer": 1,
    "explain": "Đoạn văn viết: 「にぎやかで、きれいなところです」 (Nơi náo nhiệt và đẹp)."
  },
  {
    "q": "【Đọc hiểu Bài 5】「先週の 日曜日、わたしは 友だちと 新宿へ 映画を 見に行きました。映画は とても おもしろかったです。それから、レストランで 食事しました。少し 高かったですが、おいしかったです。」— 質問：レストランの 食事は どうでしたか。",
    "choices": [
      "安くて、おいしかったです",
      "あまり おいしくなかったです",
      "少し 高かったですが、おいしかったです",
      "高くなかったです"
    ],
    "answer": 2,
    "explain": "Đoạn văn viết: 「少し 高かったですが、おいしかったです」 (Hơi đắt một chút nhưng ngon)."
  },
  {
    "q": "【Đọc hiểu Bài 6】「土曜日、横浜で サッカーの 試合が あります。チケットが 2枚 ありますから、いっしょに 行きませんか。バスと 電車と どちらが いいですか。電車のほうが 速いですよ。」— 質問：二人は 何で 横浜へ 行きたいですか。",
    "choices": [
      "バス",
      "飛行機",
      "電車",
      "自転車"
    ],
    "answer": 2,
    "explain": "Đoạn văn gợi ý: 「電車のほうが 速いですよ」 (Tàu điện nhanh hơn đấy)."
  },
  {
    "q": "【Đọc hiểu Bài 7】「きょう、うちで パーティーを します。アンナさんは 台所で 野菜を 切っています。パクさんは 隣の 部屋で ギターを 弾いています。わたしは いま お皿を 洗っています。」— 質問：パクさんは いま 何を していますか。",
    "choices": [
      "野菜を 切っています",
      "お皿を 洗っています",
      "ギターを 弾いています",
      "電話を かけています"
    ],
    "answer": 2,
    "explain": "Đoạn văn viết: 「パクさんは 隣の 部屋で ギターを 弾いています」."
  }
];
