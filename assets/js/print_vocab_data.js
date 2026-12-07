/* ============================================================
   print_vocab_data.js
   100% nguyên bản Bài tập Từ vựng (Bài 4–7) — Dekiru Nihongo
   Nguồn: Tài liệu in / Bài tập từ vựng (4-7) 2.pdf (16 trang)
   ============================================================ */

const PRINT_VOCAB_DATA = [
  /* ==========================================================
     BÀI 4 (第4課) — Trang 1–4 (Sách tr. 13–16)
     ========================================================== */
  {
    lesson: 4,
    title: "第4課 — 私の国・町",
    pageRange: "Trang 1–4 (Sách tr. 13–16)",
    sections: [
      {
        id: "v4_s1_1",
        pageLabel: "Trang 1 (p.13)",
        badge: "みんなで話そう！",
        title: "1. ①～⑧は{何|なん}ですか。□から{選|えら}んで{書|か}きましょう。",
        images: ["assets/print_docs/v4_ex1_row1.png", "assets/print_docs/v4_ex1_row2.png"],
        imageLabels: [["①", "②", "③", "④"], ["⑤", "⑥", "⑦", "⑧"]],
        wordBank: ["メロン", "ビル", "おてら", "みず", "ひこうき", "バス", "くるま", "こうちゃ"],
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[i1]] ）　②（ [[i2]] ）　③（ [[i3]] ）　④（ [[i4]] ）\n⑤（ [[i5]] ）　⑥（ [[i6]] ）　⑦（ [[i7]] ）　⑧（ [[i8]] ）",
            blanks: {
              i1: ["ひこうき", "飛行機"],
              i2: ["メロン"],
              i3: ["こうちゃ", "紅茶"],
              i4: ["おてら", "お寺"],
              i5: ["くるま", "車"],
              i6: ["ビル"],
              i7: ["バス"],
              i8: ["みず", "水"]
            }
          }
        ]
      },
      {
        id: "v4_s1_2",
        pageLabel: "Trang 1 (p.13)",
        badge: "みんなで話そう！",
        title: "2. 1の①～⑧をグループに{分|わ}けましょう。",
        type: "group_sort",
        chips: [
          { id: "⑤", label: "⑤ くるま" },
          { id: "⑥", label: "⑥ ビル" },
          { id: "⑦", label: "⑦ バス" },
          { id: "⑧", label: "⑧ みず" }
        ],
        groups: [
          { id: "food", title: "{食|た}べ{物|もの}", fixedExamples: ["{例|れい} ② (メロン)"], answers: [] },
          { id: "drink", title: "{飲|の}み{物|もの}", fixedExamples: ["{例|れい} ③ (こうちゃ)"], answers: ["⑧"] },
          { id: "building", title: "{建物|たてもの}", fixedExamples: ["{例|れい} ④ (おてら)"], answers: ["⑥"] },
          { id: "vehicle", title: "{乗|の}り{物|もの}", fixedExamples: ["{例|れい} ① (ひこうき)"], answers: ["⑤", "⑦"] }
        ]
      },
      {
        id: "v4_s2_1",
        pageLabel: "Trang 2 (p.14)",
        badge: "確認しよう！・名詞",
        title: "1. ①～⑩は{何|なん}ですか。",
        images: ["assets/print_docs/v4_ex1b_row1.png", "assets/print_docs/v4_ex1b_row2.png", "assets/print_docs/v4_ex1b_compass.png"],
        imageLabels: [["①", "②", "③", "④"], ["⑤", "⑥", "⑦", "⑧"], ["⑨ ← 北・南 → ⑩"]],
        imgSizes: ["", "", "compact"],
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[a1]] ）　②（ [[a2]] ）　③（ [[a3]] ）　④（ [[a4]] ）\n⑤（ [[a5]] ）　⑥（ [[a6]] ）　⑦（ [[a7]] ）　⑧（ [[a8]] ）\n⑨（ [[a9]] ）〔{北|きた}・{南|みなみ}の{左|ひだり}〕　⑩（ [[a10]] ）〔{北|きた}・{南|みなみ}の{右|みぎ}〕",
            blanks: {
              a1: ["でんしゃ", "電車"],
              a2: ["えき", "駅"],
              a3: ["やま", "山"],
              a4: ["かわ", "川"],
              a5: ["あめ", "雨"],
              a6: ["ゆき", "雪"],
              a7: ["きょうかい", "教会"],
              a8: ["じんじゃ", "神社"],
              a9: ["にし", "西"],
              a10: ["ひがし", "東"]
            }
          }
        ]
      },
      {
        id: "v4_s2_2",
        pageLabel: "Trang 2 (p.14)",
        badge: "程度",
        title: "2. （　）に{入|はい}る{言葉|ことば}を□から{選|えら}んで{書|か}きましょう。",
        subtitle: "{辛|から}い ◀──────────────▶ {辛|から}くない",
        wordBank: ["すこし", "あまり", "とても"],
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "（① [[d1]] ）{辛|から}いです ＞ {辛|から}いです ＞ （② [[d2]] ）{辛|から}いです ＞ （③ [[d3]] ）{辛|から}くないです ＞ {辛|から}くないです",
            blanks: {
              d1: ["とても"],
              d2: ["すこし", "少し"],
              d3: ["あまり"]
            }
          }
        ]
      },
      {
        id: "v4_s2_3",
        pageLabel: "Trang 3 (p.15)",
        badge: "味",
        title: "3. {線|せん}でつなぎましょう。",
        type: "match_pairs",
        leftItems: [
          { num: "①", text: "ケーキは" },
          { num: "②", text: "コーヒーは" },
          { num: "③", text: "カレーは" }
        ],
        rightItems: [
          { id: "a", text: "からいです" },
          { id: "b", text: "あまいです" },
          { id: "c", text: "にがいです" }
        ],
        answers: {
          "①": "b",
          "②": "c",
          "③": "a"
        }
      },
      {
        id: "v4_s2_4",
        pageLabel: "Trang 3 (p.15)",
        badge: "形容詞",
        title: "4. {違|ちが}うものが1つあります。どれですか。",
        example: "{例|れい}）たかい　[ {山|やま} ・ ビル ・ お{城|しろ} ・ <u>{川|かわ}</u> ]",
        type: "choice_inline",
        items: [
          { num: "①", text: "ふるい　[ ビル ・ {教会|きょうかい} ・ {人|ひと} ・ {車|くるま} ]", answers: ["{人|ひと}"] },
          { num: "②", text: "おいしい　[ ケーキ ・ {温泉|おんせん} ・ イチゴ ・ ワイン ]", answers: ["{温泉|おんせん}"] },
          { num: "③", text: "ちいさい　[ {日|ひ} ・ リンゴ ・ {国|くに} ・ ビル ]", answers: ["{日|ひ}"] },
          { num: "④", text: "にぎやか　[ {町|まち} ・ お{祭|まつ}り ・ {川|かわ} ・ パーティー ]", answers: ["{川|かわ}"] }
        ]
      },
      {
        id: "v4_s2_5",
        pageLabel: "Trang 3 (p.15)",
        badge: "気をつけて！",
        title: "5. どちらがいいですか。",
        type: "choice_inline",
        items: [
          { num: "①", text: "このビールは[ さむい ・ つめたい ]です。", answers: ["つめたい"] },
          { num: "②", text: "ロシアの{冬|ふゆ}は[ さむい ・ つめたい ]です。", answers: ["さむい"] },
          { num: "③", text: "タイは{雨|あめ}が[ おおきい ・ おおい ]です。", answers: ["おおい"] },
          { num: "④", text: "{私|わたし}の{町|まち}は[ おおきい ・ おおい ]です。", answers: ["おおきい"] },
          { num: "⑤", text: "この{町|まち}は{緑|みどり}が[ すくない ・ すこし ]です。", answers: ["すくない"] },
          { num: "⑥", text: "[ すくない ・ すこし ]{寒|さむ}いです。", answers: ["すこし"] }
        ]
      },
      {
        id: "v4_s2_6",
        pageLabel: "Trang 3 (p.15)",
        badge: "反対の言葉",
        title: "6. {反対|はんたい}の{言葉|ことば}を□から{選|えら}びましょう。",
        wordBank: ["a. あつい（済み）", "b. ちいさい", "c. ふるい", "d. しずか", "e. ゆうめい", "f. たかい", "g. すくない"],
        example: "{例|れい}）さむい ⇔ （ a ）",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "① おおきい ⇔ （ [[o1]] ）　② あたらしい ⇔ （ [[o2]] ）\n③ にぎやか ⇔ （ [[o3]] ）　④ ひくい ⇔ （ [[o4]] ）\n⑤ ひとがおおい ⇔ ひとが（ [[o5]] ）",
            blanks: {
              o1: ["b", "ちいさい", "小さい"],
              o2: ["c", "ふるい", "古い"],
              o3: ["d", "しずか", "静か"],
              o4: ["f", "たかい", "高い"],
              o5: ["g", "すくない", "少ない"]
            }
          }
        ]
      },
      {
        id: "v4_s3_more",
        pageLabel: "Trang 4 (p.16)",
        badge: "もっと覚えよう！",
        title: "{私|わたし}の{町|まち} — ①～⑧は{何|なん}ですか。",
        image: "assets/print_docs/v4_town_map.png",
        imgSize: "map",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[t1]] ）　②（ [[t2]] ）　③（ [[t3]] ）　④（ [[t4]] ）\n⑤（ [[t5]] ）　⑥（ [[t6]] ）　⑦（ [[t7]] ）　⑧（ [[t8]] ）",
            blanks: {
              t1: ["あめ", "雨"],
              t2: ["やま", "山"],
              t3: ["かわ", "川"],
              t4: ["むら", "村"],
              t5: ["ビル"],
              t6: ["まち", "町"],
              t7: ["さかな", "魚"],
              t8: ["うみ", "海"]
            }
          }
        ],
        extraPrompt: {
          title: "あなたの{町|まち}には{何|なに}がありますか。",
          sample: "私の町には高いビルや大きい公園があります。海や山はありませんが、きれいな川があります。"
        }
      }
    ]
  },

  /* ==========================================================
     BÀI 5 (第5課) — Trang 5–8 (Sách tr. 17–20)
     ========================================================== */
  {
    lesson: 5,
    title: "第5課 — 休みの日",
    pageRange: "Trang 5–8 (Sách tr. 17–20)",
    sections: [
      {
        id: "v5_s0",
        pageLabel: "Trang 5 (p.17)",
        badge: "みんなで話そう！",
        title: "□に{書|か}きましょう。それから、クラスメイトと{話|はな}しましょう。",
        type: "free_write",
        items: [
          {
            num: "スポーツ",
            prompt: "すき ⇔ きらい（{例|れい}：{私|わたし}は…）",
            rows: 2,
            sample: "すき：サッカー、バドミントン ／ きらい：水泳"
          },
          {
            num: "{食|た}べ{物|もの}・{飲|の}み{物|もの}",
            prompt: "すき ⇔ きらい",
            rows: 2,
            sample: "すき：ラーメン、コーヒー ／ きらい：納豆、ビール"
          },
          {
            num: "{今|いま}、ほしいもの",
            prompt: "{今|いま}、ほしいものを{書|か}きましょう：",
            rows: 2,
            sample: "新しいパソコン、カメラ、自転車"
          },
          {
            num: "{場所|ばしょ} (place)",
            prompt: "すき ⇔ きらい",
            rows: 2,
            sample: "すき：静かな公園、図書館 ／ きらい：にぎやかなデパート"
          }
        ]
      },
      {
        id: "v5_s1_1",
        pageLabel: "Trang 6 (p.18)",
        badge: "確認しよう！・動詞",
        title: "1. {何|なに}をしますか。（　）に{書|か}きましょう。",
        example: "{例|れい}）（ {洗濯|せんたく}します ）。",
        type: "pic_cards_fill",
        cards: [
          { label: "{例|れい}", image: "assets/print_docs/v5_ex1_0.png", text: "（ {洗濯|せんたく}します ）。", fixed: true },
          { label: "①", image: "assets/print_docs/v5_ex1_1.png", text: "（ [[v1]] ）。", answers: ["そうじします", "掃除します"] },
          { label: "②", image: "assets/print_docs/v5_ex1_2.png", text: "{料理|りょうり}を（ [[v2]] ）。", answers: ["つくります", "作ります"] },
          { label: "③", image: "assets/print_docs/v5_ex1_3.png", text: "レストランで（ [[v3]] ）。", answers: ["しょくじします", "食事します", "しょくじをします", "食事をします"] },
          { label: "④", image: "assets/print_docs/v5_ex1_4.png", text: "（ [[v4]] ）。", answers: ["かいものをします", "買い物をします", "かいものします", "買い物します"] },
          { label: "⑤", image: "assets/print_docs/v5_ex1_5.png", text: "{恋人|こいびと}に（ [[v5]] ）。", answers: ["あいます", "会います"] },
          { label: "⑥", image: "assets/print_docs/v5_ex1_6.png", text: "{山|やま}に（ [[v6]] ）。", answers: ["のぼります", "登ります"] },
          { label: "⑦", image: "assets/print_docs/v5_ex1_7.png", text: "{写真|しゃしん}を（ [[v7]] ）。", answers: ["とります", "撮ります"] }
        ]
      },
      {
        id: "v5_s1_2",
        pageLabel: "Trang 6 (p.18)",
        badge: "時を表す言葉",
        title: "2. {時間|じかん}の{言葉|ことば}をひらがなで（　）に{書|か}きましょう。",
        type: "fill_inline",
        items: [
          {
            num: "時間帯",
            text: "①（ [[t1]] ）〔太陽〕　──▶　こんばん〔月〕",
            blanks: { t1: ["あさ", "きょうのあさ", "けさ"] }
          }
        ],
        table: {
          headers: null,
          rows: [
            [
              { text: "おととい" },
              { blankId: "g2", label: "②", answers: ["きのう"] },
              { text: "きょう" },
              { blankId: "g3", label: "③", answers: ["あした"] },
              { text: "あさって" }
            ],
            [
              { text: "—" },
              { blankId: "g4", label: "④", answers: ["きょねん"] },
              { blankId: "g5", label: "⑤", answers: ["ことし"] },
              { text: "らいねん" },
              { text: "—" }
            ]
          ]
        }
      },
      {
        id: "v5_s1_3",
        pageLabel: "Trang 7 (p.19)",
        badge: "イ形容詞とナ形容詞",
        title: "3. □の{言葉|ことば}は、「イ{形容詞|けいようし}」ですか。「ナ{形容詞|けいようし}」ですか。",
        type: "group_sort",
        chips: [
          { id: "きらい", label: "きらい" },
          { id: "おもしろい", label: "おもしろい" },
          { id: "ひま", label: "ひま" },
          { id: "やすい", label: "やすい" },
          { id: "いそがしい", label: "いそがしい" },
          { id: "むずかしい", label: "むずかしい" },
          { id: "たいへん", label: "たいへん" },
          { id: "たのしい", label: "たのしい" },
          { id: "きれい", label: "きれい" },
          { id: "かんたん", label: "かんたん" }
        ],
        groups: [
          {
            id: "i_adj",
            title: "イ{形容詞|けいようし}",
            fixedExamples: ["{例|れい} たかい"],
            answers: ["おもしろい", "やすい", "いそがしい", "むずかしい", "たのしい"]
          },
          {
            id: "na_adj",
            title: "ナ{形容詞|けいようし}",
            fixedExamples: ["{例|れい} すき"],
            answers: ["きらい", "ひま", "たいへん", "きれい", "かんたん"]
          }
        ]
      },
      {
        id: "v5_s1_4",
        pageLabel: "Trang 7 (p.19)",
        badge: "形容詞",
        title: "4. どちらがいいですか。",
        type: "choice_inline",
        items: [
          { num: "①", text: "{毎日|まいにち}、アルバイトをします。[ むずかしい ・ たいへん ]です。", answers: ["たいへん"] },
          { num: "②", text: "{温泉|おんせん}は[ きもちがいい ・ かんたん ]です。", answers: ["きもちがいい"] },
          { num: "③", text: "{日曜日|にちようび}、{私|わたし}はどこへも{行|い}きません。[ ひま ・ かんたん ]です。", answers: ["ひま"] },
          { num: "④", text: "{朝|あさ}7{時|じ}から{夜|よる}10{時|じ}まで{働|はたら}きます。[ おもしろい ・ いそがしい ]です。", answers: ["いそがしい"] },
          { num: "⑤", text: "{毎日|まいにち}、{恋人|こいびと}と{喫茶店|きっさてん}で{勉強|べんきょう}します。[ きもちがいい ・ たのしい ]です。", answers: ["たのしい"] },
          { num: "⑥", text: "{毎晩|まいばん}、ゲームをします。ゲームは[ おもしろい ・ たいへん ]です。", answers: ["おもしろい"] }
        ]
      },
      {
        id: "v5_s2_more",
        pageLabel: "Trang 8 (p.20)",
        badge: "もっと覚えよう！",
        title: "いろいろな{場所|ばしょ} — ①～⑦は{何|なん}ですか。",
        image: "assets/print_docs/v5_places_map.png",
        imgSize: "map",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[p1]] ）　②（ [[p2]] ）　③（ [[p3]] ）\n④（ [[p4]] ）　⑤（ [[p5]] ）　⑥（ [[p6]] ）　⑦（ [[p7]] ）",
            blanks: {
              p1: ["100円ショップ", "ひゃくえんショップ", "百円ショップ", "１００円ショップ"],
              p2: ["ぎんこう", "銀行"],
              p3: ["スーパー"],
              p4: ["びじゅつかん", "美術館"],
              p5: ["コンビニ"],
              p6: ["こうえん", "公園"],
              p7: ["としょかん", "図書館"]
            }
          }
        ],
        extraPrompt: {
          title: "あなたはどこで{何|なに}をしたいですか。",
          sample: "私は遊園地で友達と遊びたいです。それから、美術館で絵を見たいです。"
        }
      }
    ]
  },

  /* ==========================================================
     BÀI 6 (第6課) — Trang 9–12 (Sách tr. 21–24)
     ========================================================== */
  {
    lesson: 6,
    title: "第6課 — 一緒に！",
    pageRange: "Trang 9–12 (Sách tr. 21–24)",
    sections: [
      {
        id: "v6_s0",
        pageLabel: "Trang 9 (p.21)",
        badge: "みんなで話そう！",
        title: "□の{言葉|ことば}をグループに{分|わ}けましょう。それから、みんなで{話|はな}しましょう。",
        type: "group_sort",
        chips: [
          { id: "うみ", label: "うみ" },
          { id: "かしゅ", label: "かしゅ" },
          { id: "おんせん", label: "おんせん" },
          { id: "けしき", label: "けしき" },
          { id: "ちず", label: "ちず" },
          { id: "みずぎ", label: "みずぎ" },
          { id: "コンサート", label: "コンサート" },
          { id: "チケット", label: "チケット" },
          { id: "ドライブ", label: "ドライブ" },
          { id: "カラオケ", label: "カラオケ" },
          { id: "ツアー", label: "ツアー" }
        ],
        groups: [
          {
            id: "travel",
            title: "{旅行|りょこう}",
            fixedExamples: [],
            answers: ["おんせん", "けしき", "ちず", "ドライブ", "ツアー", "うみ", "チケット"]
          },
          {
            id: "swim",
            title: "{水泳|すいえい}",
            fixedExamples: [],
            answers: ["うみ", "みずぎ"]
          },
          {
            id: "music",
            title: "{音楽|おんがく}",
            fixedExamples: [],
            answers: ["かしゅ", "コンサート", "チケット", "カラオケ"]
          }
        ],
        note: "Một số từ có thể thuộc nhiều nhóm (ví dụ うみ thuộc 旅行/水泳, チケット thuộc 旅行/音楽); hệ thống chấp nhận mọi phân loại hợp lý."
      },
      {
        id: "v6_s1_1",
        pageLabel: "Trang 10 (p.22)",
        badge: "確認しよう！・名詞",
        title: "1. ①～④は{何|なん}ですか。",
        image: "assets/print_docs/v6_ex1_pics.png",
        imageLabels: [["①", "②", "③", "④"]],
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[n1]] ）　②（ [[n2]] ）　③（ [[n3]] ）　④（ [[n4]] ）",
            blanks: {
              n1: ["やきゅう", "野球"],
              n2: ["えいがかん", "映画館"],
              n3: ["でんしゃ", "電車"],
              n4: ["ラーメン"]
            }
          }
        ]
      },
      {
        id: "v6_s1_2",
        pageLabel: "Trang 10 (p.22)",
        badge: "時を表す言葉",
        title: "2. {時間|じかん}の{言葉|ことば}をひらがなで{書|か}きましょう。",
        type: "table_fill",
        headers: ["過去 (◀)", "現在 (●)", "未来 (▶)"],
        rows: [
          [
            { text: "きのう" },
            { text: "きょう" },
            { text: "あした" }
          ],
          [
            { text: "せんしゅう" },
            { blankId: "t1", label: "①", answers: ["こんしゅう"] },
            { blankId: "t2", label: "②", answers: ["らいしゅう"] }
          ],
          [
            { text: "せんげつ" },
            { blankId: "t3", label: "③", answers: ["こんげつ"] },
            { blankId: "t4", label: "④", answers: ["らいげつ"] }
          ]
        ]
      },
      {
        id: "v6_s1_3",
        pageLabel: "Trang 10 (p.22)",
        badge: "グループの名前",
        title: "3. グループの{名前|なまえ}は{何|なん}ですか。",
        example: "{例|れい}）（ {料理|りょうり} ）：ラーメン　ハンバーグ　カレーライス",
        type: "fill_inline",
        items: [
          { num: "①", text: "（ [[g1]] ）：{水|みず}　ジュース　ワイン", blanks: { g1: ["飲み物", "のみもの"] } },
          { num: "②", text: "（ [[g2]] ）：パン　{卵|たまご}　イチゴ", blanks: { g2: ["食べ物", "たべもの"] } },
          { num: "③", text: "（ [[g3]] ）：{春|はる}　{夏|なつ}　{秋|あき}　{冬|ふゆ}", blanks: { g3: ["季節", "きせつ"] } }
        ]
      },
      {
        id: "v6_s1_4",
        pageLabel: "Trang 11 (p.23)",
        badge: "気をつけて！",
        title: "4. どちらがいいですか。",
        type: "choice_inline",
        items: [
          { num: "①", text: "この{居酒屋|いざかや}は{駅|えき}から[ はやい ・ ちかい ]です。", answers: ["ちかい"] },
          { num: "②", text: "この{公園|こうえん}はとても[ ひろい ・ やすい ]です。", answers: ["ひろい"] },
          { num: "③", text: "{明日|あした}、{横浜|よこはま}でサッカーの[ ようじ ・ しあい ]があります。", answers: ["しあい"] },
          { num: "④", text: "デパートの[ コース ・ セール ]に{行|い}きました。", answers: ["セール"] },
          { num: "⑤", text: "{野球|やきゅう}を[ します ・ あそびます ]。", answers: ["します"] },
          {
            num: "⑥",
            text: "A：{明日|あした}、{映画|えいが}に{行|い}きませんか。\nB：すみません。{明日|あした}は{友達|ともだち}と[ やくそく ・ ようじ ]がありますから……。\nA：そうですか。じゃ、また{今度|こんど}。",
            answers: ["やくそく"]
          },
          {
            num: "⑦",
            text: "A：ご{飯|はん}とパンと[ どちら ・ どちらも ]が{好|す}きですか。\nB：[ どちら ・ どちらも ]{好|す}きです。",
            answers: ["どちら", "どちらも"]
          }
        ]
      },
      {
        id: "v6_s1_5",
        pageLabel: "Trang 11 (p.23)",
        badge: "気をつけて！",
        title: "5. 「ぜひ」の{使|つか}い{方|かた}が{正|ただ}しいものはどれですか。1つ{選|えら}びましょう。",
        type: "single_choice",
        options: [
          { id: "a", text: "a. {一緒|いっしょ}にお{祭|まつ}りに{行|い}きませんか。・・・ぜひ{行|い}きたいです。" },
          { id: "b", text: "b. タイは{今|いま}、{暑|あつ}いですか。・・・はい、ぜひ{暑|あつ}いです。" },
          { id: "c", text: "c. {子|こ}どももチケットを{買|か}いますか。・・・はい、ぜひ{買|か}います。" }
        ],
        answer: "a"
      },
      {
        id: "v6_s1_6",
        pageLabel: "Trang 11 (p.23)",
        badge: "文章の中で",
        title: "6. （　）に{入|はい}る{言葉|ことば}を□から{選|えら}んで{書|か}きましょう。",
        wordBank: ["たべほうだい", "ざんねん", "またこんど", "いっしょに"],
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "{週末|しゅうまつ}、{友達|ともだち}と（① [[w1]] ）{渋谷|しぶや}へ{遊|あそ}びに{行|い}きました。\nパクさんはアルバイトがありましたから、{来|き}ませんでした。（② [[w2]] ）でした。\n{私|わたし}たちは{渋谷|しぶや}で{買|か}い{物|もの}をしました。それから、（③ [[w3]] ）に{行|い}きました。とてもおいしかったです。（④ [[w4]] ）{行|い}きたいです。",
            blanks: {
              w1: ["いっしょに", "一緒に"],
              w2: ["ざんねん", "残念"],
              w3: ["たべほうだい", "食べ放題"],
              w4: ["またこんど", "また今度"]
            }
          }
        ]
      },
      {
        id: "v6_s2_more",
        pageLabel: "Trang 12 (p.24)",
        badge: "もっと覚えよう！",
        title: "{日本|にほん}の{有名|ゆうめい}なところ — ①～③はどこですか。",
        image: "assets/print_docs/v6_japan_map.png",
        imgSize: "map",
        footnote: "【ヒント】① {冬|ふゆ}、とても{寒|さむ}いです。　② {人|ひと}が{多|おお}いです。にぎやかです。　③ {古|ふる}いお{寺|てら}が{多|おお}いです。",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[j1]] ）　②（ [[j2]] ）　③（ [[j3]] ）",
            blanks: {
              j1: ["北海道", "ほっかいどう"],
              j2: ["東京", "とうきょう"],
              j3: ["京都", "きょうと"]
            }
          }
        ],
        extraPrompt: {
          title: "どこへ{旅行|りょこう}に{行|い}きたいですか。",
          sample: "私は北海道へ旅行に行きたいです。冬の雪まつりを見たいですから。"
        }
      }
    ]
  },

  /* ==========================================================
     BÀI 7 (第7課) — Trang 13–16 (Sách tr. 25–28)
     ========================================================== */
  {
    lesson: 7,
    title: "第7課 — 友達の家で",
    pageRange: "Trang 13–16 (Sách tr. 25–28)",
    sections: [
      {
        id: "v7_s1_1",
        pageLabel: "Trang 13 (p.25)",
        badge: "みんなで話そう！",
        title: "1. ①～⑧は{何|なん}ですか。□から{選|えら}んで{書|か}きましょう。",
        image: "assets/print_docs/v7_ex1_room.png",
        wordBank: ["まど", "テーブル", "いす", "コップ", "ナイフ", "おさら", "はし", "れいぞうこ"],
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[r1]] ）　②（ [[r2]] ）　③（ [[r3]] ）\n④（ [[r4]] ）　⑤（ [[r5]] ）　⑥（ [[r6]] ）\n⑦（ [[r7]] ）　⑧（ [[r8]] ）",
            blanks: {
              r1: ["れいぞうこ", "冷蔵庫"],
              r2: ["まど", "窓"],
              r3: ["コップ"],
              r4: ["ナイフ"],
              r5: ["おさら", "お皿"],
              r6: ["はし", "箸"],
              r7: ["テーブル"],
              r8: ["いす", "椅子"]
            }
          }
        ]
      },
      {
        id: "v7_s1_2",
        pageLabel: "Trang 13 (p.25)",
        badge: "みんなで話そう！",
        title: "2. 1の①～⑧はどこにありますか。みんなで{話|はな}しましょう。",
        type: "group_sort",
        chips: [
          { id: "①", label: "① れいぞうこ" },
          { id: "②", label: "② まど" },
          { id: "③", label: "③ コップ" },
          { id: "④", label: "④ ナイフ" },
          { id: "⑤", label: "⑤ おさら" },
          { id: "⑥", label: "⑥ はし" },
          { id: "⑦", label: "⑦ テーブル" },
          { id: "⑧", label: "⑧ いす" }
        ],
        groups: [
          { id: "school", title: "{学校|がっこう}", fixedExamples: [], answers: ["②", "⑧", "⑦"] },
          { id: "home", title: "{家|いえ}", fixedExamples: [], answers: ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"] },
          { id: "library", title: "{図書館|としょかん}", fixedExamples: [], answers: ["②", "⑦", "⑧"] }
        ],
        note: "Bài thảo luận mở: 家 có đủ ①～⑧; 学校 / 図書館 thường có ② まど, ⑦ テーブル, ⑧ いす."
      },
      {
        id: "v7_s2_1",
        pageLabel: "Trang 14 (p.26)",
        badge: "確認しよう！・地図",
        title: "1. ①～⑤は{何|なん}ですか。",
        image: "assets/print_docs/v7_ex1_map.png",
        imgSize: "map",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[m1]] ）　②（ [[m2]] ）　③（ [[m3]] ）　④（ [[m4]] ）　⑤（ [[m5]] ）",
            blanks: {
              m1: ["かいさつ", "かいさつぐち", "改札", "改札口"],
              m2: ["ポスト"],
              m3: ["バスてい", "バス停"],
              m4: ["こうばん", "交番"],
              m5: ["じどうはんばいき", "自動販売機"]
            }
          }
        ]
      },
      {
        id: "v7_s2_2",
        pageLabel: "Trang 14 (p.26)",
        badge: "動詞",
        title: "2. {線|せん}でつなぎましょう。",
        example: "{例|れい}）サラダを ─── たべます",
        type: "match_pairs",
        leftItems: [
          { num: "①", text: "お{皿|さら}を" },
          { num: "②", text: "{名前|なまえ}を" },
          { num: "③", text: "{電話|でんわ}を" },
          { num: "④", text: "{歌|うた}を" },
          { num: "⑤", text: "ギターを" },
          { num: "⑥", text: "たばこを" }
        ],
        rightItems: [
          { id: "a", text: "うたいます" },
          { id: "b", text: "あらいます" },
          { id: "c", text: "ひきます" },
          { id: "d", text: "かけます" },
          { id: "e", text: "すいます" },
          { id: "f", text: "かきます" }
        ],
        answers: {
          "①": "b",
          "②": "f",
          "③": "d",
          "④": "a",
          "⑤": "c",
          "⑥": "e"
        }
      },
      {
        id: "v7_s2_3",
        pageLabel: "Trang 15 (p.27)",
        badge: "位置",
        title: "3. ペンはどこですか。（　）に{書|か}きましょう。",
        type: "pic_cards_fill",
        cards: [
          { label: "①", image: "assets/print_docs/v7_ex3_1.png", text: "{新聞|しんぶん}の（ [[p1]] ）", answers: ["した", "下"] },
          { label: "②", image: "assets/print_docs/v7_ex3_2.png", text: "{本|ほん}と{本|ほん}の（ [[p2]] ）", answers: ["あいだ", "間"] },
          { label: "③", image: "assets/print_docs/v7_ex3_3.png", text: "パソコンの（ [[p3]] ）", answers: ["ひだり", "左", "よこ", "横", "となり", "隣"] },
          { label: "④", image: "assets/print_docs/v7_ex3_4.png", text: "かばんの（ [[p4]] ）", answers: ["なか", "中"] }
        ]
      },
      {
        id: "v7_s2_4",
        pageLabel: "Trang 15 (p.27)",
        badge: "気をつけて！",
        title: "4. どちらがいいですか。",
        type: "choice_inline",
        items: [
          { num: "①", text: "コーヒーに[ さとう ・ しお ]を{入|い}れます。", answers: ["さとう"] },
          { num: "②", text: "A：パクさん、すみませんが、{消|け}しゴムを[ かりて ・ かして ]ください。\nB：はい、どうぞ。", answers: ["かして"] },
          { num: "③", text: "A：スープの[ つくりかた ・ しかた ]を{教|おし}えてください。\nB：いいですよ。", answers: ["つくりかた"] },
          { num: "④", text: "A：{暑|あつ}いですね。{窓|まど}を[ あけましょうか ・ しめましょうか ]。\nB：はい、お{願|ねが}いします。", answers: ["あけましょうか"] }
        ]
      },
      {
        id: "v7_s2_5",
        pageLabel: "Trang 15 (p.27)",
        badge: "反対の言葉",
        title: "5. {反対|はんたい}の{言葉|ことば}を□から{選|えら}びましょう。",
        wordBank: ["a. しめます（済み）", "b. なか", "c. もっていきます", "d. だします", "e. ひだり", "f. まえ"],
        example: "{例|れい}）あけます ⇔ （ a ）",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "① いれます ⇔ （ [[h1]] ）　② もってきます ⇔ （ [[h2]] ）\n③ うしろ ⇔ （ [[h3]] ）　④ そと ⇔ （ [[h4]] ）\n⑤ みぎ ⇔ （ [[h5]] ）",
            blanks: {
              h1: ["d", "だします", "出します"],
              h2: ["c", "もっていきます", "持って行きます"],
              h3: ["f", "まえ", "前"],
              h4: ["b", "なか", "中"],
              h5: ["e", "ひだり", "左"]
            }
          }
        ]
      },
      {
        id: "v7_s3_more",
        pageLabel: "Trang 16 (p.28)",
        badge: "もっと覚えよう！",
        title: "{文房具|ぶんぼうぐ} — ①と②は{何|なん}ですか。",
        image: "assets/print_docs/v7_stationery.png",
        imgSize: "map",
        type: "fill_inline",
        items: [
          {
            num: "",
            text: "①（ [[s1]] ）　②（ [[s2]] ）",
            blanks: {
              s1: ["とけい", "時計", "めざましどけい", "目覚まし時計"],
              s2: ["けしゴム", "消しゴム", "けしごむ"]
            }
          }
        ],
        extraPrompt: {
          title: "かばんの{中|なか}には{何|なに}がありますか。",
          sample: "かばんの中には教科書とノートとボールペンと消しゴムがあります。"
        }
      }
    ]
  }
];
