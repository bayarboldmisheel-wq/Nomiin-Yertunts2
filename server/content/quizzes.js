// N4 шалгалтууд — 42 асуулт, 7 төрөл
module.exports = [
  {
    id: "quiz-vocab-a",
    title: "Үгийн сан: Өдөр тутмын амьдрал",
    jp: "単語テスト①",
    description: "Өдөр тутмын амьдралын 8 үгээр мэдлэгээ шалга.",
    category: "Үгийн сан",
    color: "pink",
    time: 8,
    questions: [
      {
        id: "qa1", type: "choice", prompt: "「経験」の意味はどれですか。",
        options: ["туршлага", "аялал", "бэлтгэл", "амралт"], answer: 0,
        explanation: "経験 (けいけん) гэдэг нь 'туршлага' гэсэн утгатай.",
        lesson: { type: "vocabulary", id: "v1", title: "Өдөр тутмын амьдрал", href: "#/vocabulary/v1" }
      },
      {
        id: "qa2", type: "choice", prompt: "「予定」の意味はどれですか。",
        options: ["төлөвлөгөө", "зуршил", "төлбөр", "шуудан"], answer: 0,
        explanation: "予定 (よてい) = төлөвлөгөө.",
        lesson: { type: "vocabulary", id: "v1", title: "Өдөр тутмын амьдрал", href: "#/vocabulary/v1" }
      },
      {
        id: "qa3", type: "mn-jp", prompt: "«амлалт, уулзалт» гэсэн утгатай япон үг аль вэ?",
        options: ["約束", "用事", "準備", "最近"], answer: 0,
        explanation: "約束 (やくそく) = амлалт, уулзалт.",
        lesson: { type: "vocabulary", id: "v1", title: "Өдөр тутмын амьдрал", href: "#/vocabulary/v1" }
      },
      {
        id: "qa4", type: "choice", prompt: "「しゅくだい」を漢字で書くとどれですか。",
        options: ["宿題", "試験", "授業", "説明"], answer: 0,
        explanation: "しゅくだい → 宿題 (гэрийн даалгавар).",
        lesson: { type: "vocabulary", id: "v2", title: "Ажил ба сургууль", href: "#/vocabulary/v2" }
      },
      {
        id: "qa5", type: "fill", prompt: "「しけん」を漢字で書いてください。",
        hint: "Шалгалт гэсэн утгатай.", answer: "試験", accept: ["試験"],
        explanation: "しけん → 試験. 試 (шалгах) + 験 (турших).",
        lesson: { type: "vocabulary", id: "v2", title: "Ажил ба сургууль", href: "#/vocabulary/v2" }
      },
      {
        id: "qa6", type: "grammar", prompt: "最近、毎日日本語を（　）。",
        options: ["勉強しています", "勉強しました", "勉強します", "勉強して"], answer: 0,
        explanation: "最近 ... しています гэдэг нь 'сүүлийн үед ... хийж байна' гэсэн үргэлжилсэн үйлдэл.",
        lesson: { type: "grammar", id: "g1", title: "〜ながら", href: "#/grammar/g1" }
      },
      {
        id: "qa7", type: "order", prompt: "Дараах үгсийг зөв дараалалд оруулж өгүүлбэр зохио.",
        hint: "Би өглөө бүр 6 цагт босдог.", tokens: ["私は", "毎朝", "六時に", "起きます"],
        answer: ["私は", "毎朝", "六時に", "起きます"],
        explanation: "私は毎朝六時に起きます。 — Япон хэлэнд эзэн → цаг → үйл үг дараалалтай.",
        lesson: { type: "vocabulary", id: "v1", title: "Өдөр тутмын амьдрал", href: "#/vocabulary/v1" }
      }
    ]
  },
  {
    id: "quiz-vocab-b",
    title: "Үгийн сан: Ажил ба сургууль",
    jp: "単語テスト②",
    description: "Хичээл, шалгалт, аяллын үгсээр дадлага хий.",
    category: "Үгийн сан",
    color: "blue",
    time: 8,
    questions: [
      {
        id: "qb1", type: "choice", prompt: "「授業」の意味はどれですか。",
        options: ["хичээл", "шалгалт", "даалгавар", "тайлбар"], answer: 0,
        explanation: "授業 (じゅぎょう) = хичээл.",
        lesson: { type: "vocabulary", id: "v2", title: "Ажил ба сургууль", href: "#/vocabulary/v2" }
      },
      {
        id: "qb2", type: "choice", prompt: "「復習」の意味はどれですか。",
        options: ["давтлага", "асуулт", "хариулт", "дасгал"], answer: 0,
        explanation: "復習 (ふくしゅう) = давтлага. 復 нь 'дахин' гэсэн утгатай.",
        lesson: { type: "vocabulary", id: "v2", title: "Ажил ба сургууль", href: "#/vocabulary/v2" }
      },
      {
        id: "qb3", type: "mn-jp", prompt: "«тасалбар» гэсэн утгатай үг аль вэ?",
        options: ["切符", "荷物", "予約", "出発"], answer: 0,
        explanation: "切符 (きっぷ) = тасалбар.",
        lesson: { type: "vocabulary", id: "v3", title: "Аялал ба тээвэр", href: "#/vocabulary/v3" }
      },
      {
        id: "qb4", type: "fill", prompt: "「しゅっぱつ」を漢字で書いてください。",
        hint: "Хөдлөх, гарч явах.", answer: "出発", accept: ["出発"],
        explanation: "しゅっぱつ → 出発. 出 (гарах) + 発 (хөдлөх).",
        lesson: { type: "vocabulary", id: "v3", title: "Аялал ба тээвэр", href: "#/vocabulary/v3" }
      },
      {
        id: "qb5", type: "grammar", prompt: "先生の（　）はとても分かりやすいです。",
        options: ["説明", "質問", "答え", "練習"], answer: 0,
        explanation: "「先生の説明」 = багшийн тайлбар. Өгүүлбэрийн утгад тайлбар тохирно.",
        lesson: { type: "vocabulary", id: "v2", title: "Ажил ба сургууль", href: "#/vocabulary/v2" }
      },
      {
        id: "qb6", type: "order", prompt: "Үгсийг зөв дараалалд оруулна уу.",
        hint: "Би буудал дээр тасалбар худалдаж авсан.", tokens: ["駅で", "切符を", "買いました"],
        answer: ["駅で", "切符を", "買いました"],
        explanation: "駅で切符を買いました。 — Газар + объект + үйл үг.",
        lesson: { type: "vocabulary", id: "v3", title: "Аялал ба тээвэр", href: "#/vocabulary/v3" }
      }
    ]
  },
  {
    id: "quiz-kanji",
    title: "Ханз таних",
    jp: "漢字テスト",
    description: "30 ханзны утга, уншилт, хэрэглээг шалга.",
    category: "Ханз",
    color: "teal",
    time: 9,
    questions: [
      {
        id: "qk1", type: "kanji", prompt: "«ойр» гэсэн утгатай ханз аль вэ?",
        options: ["近", "遠", "新", "古"], answer: 0,
        explanation: "近 (キン, ちかい) = ойр. 近所 (хөрш), 最近 (сүүлийн үед).",
        lesson: { type: "kanji", id: "k-kin", title: "近 — ойр", href: "#/kanji/k-kin" }
      },
      {
        id: "qk2", type: "choice", prompt: "«туршлага» гэсэн утгатай үг аль вэ?",
        options: ["経験", "試験", "予定", "準備"], answer: 0,
        explanation: "経験 (けいけん) = туршлага.",
        lesson: { type: "vocabulary", id: "v1", title: "Өдөр тутмын амьдрал", href: "#/vocabulary/v1" }
      },
      {
        id: "qk3", type: "choice", prompt: "「最近」の読み方はどれですか。",
        options: ["さいきん", "さいご", "ちかごろ", "もっとも"], answer: 0,
        explanation: "最近 = さいきん. 最 (さい) + 近 (きん).",
        lesson: { type: "kanji", id: "k-sai", title: "最 — хамгийн", href: "#/kanji/k-sai" }
      },
      {
        id: "qk4", type: "choice", prompt: "「授業」の読み方はどれですか。",
        options: ["じゅぎょう", "じゅくぎょう", "しゅぎょう", "ぎょうじ"], answer: 0,
        explanation: "授業 = じゅぎょう.",
        lesson: { type: "kanji", id: "k-ju", title: "授 — заах", href: "#/kanji/k-ju" }
      },
      {
        id: "qk5", type: "fill", prompt: "«амьдрал» гэсэн утгатай ханзны үгийг бичнэ үү.",
        hint: "生 + 活.", answer: "生活", accept: ["生活"],
        explanation: "生活 (せいかつ) = амьдрал.",
        lesson: { type: "kanji", id: "k-sei", title: "生 — амьдрах", href: "#/kanji/k-sei" }
      },
      {
        id: "qk6", type: "kanji", prompt: "「旅」の意味はどれですか。",
        options: ["аялал", "буудал", "бэлтгэл", "хөдлөх"], answer: 0,
        explanation: "旅 (リョ, たび) = аялал. 旅行 (аялал).",
        lesson: { type: "kanji", id: "k-ryo", title: "旅 — аялал", href: "#/kanji/k-ryo" }
      },
      {
        id: "qk7", type: "choice", prompt: "«шалгалт» гэсэн утгатай ханзны үг аль вэ?",
        options: ["試験", "宿題", "説明", "質問"], answer: 0,
        explanation: "試験 (しけん) = шалгалт.",
        lesson: { type: "kanji", id: "k-shi", title: "試 — шалгах", href: "#/kanji/k-shi" }
      }
    ]
  },
  {
    id: "quiz-grammar",
    title: "Дүрмийн шалгалт",
    jp: "文法テスト",
    description: "N4-ийн гол дүрмүүдийг зөв хэрэглэж сур.",
    category: "Дүрэм",
    color: "purple",
    time: 10,
    questions: [
      {
        id: "qg1", type: "grammar", prompt: "音楽を（　）ながら宿題をします。",
        options: ["聞き", "聞く", "聞いて", "聞きます"], answer: 0,
        explanation: "ます-үндэс + ながら: 聞きます → 聞きながら.",
        lesson: { type: "grammar", id: "g1", title: "〜ながら", href: "#/grammar/g1" }
      },
      {
        id: "qg2", type: "grammar", prompt: "この料理を一度（　）みてください。",
        options: ["食べて", "食べ", "食べる", "食べた"], answer: 0,
        explanation: "て хэлбэр + みる: 食べてみる = амсаж үзэх.",
        lesson: { type: "grammar", id: "g2", title: "〜てみる", href: "#/grammar/g2" }
      },
      {
        id: "qg3", type: "grammar", prompt: "財布を家に忘れて（　）。",
        options: ["しまいました", "みました", "ありました", "おきました"], answer: 0,
        explanation: "Санамсаргүй мартснаа харамсаж てしまいました.",
        lesson: { type: "grammar", id: "g3", title: "〜てしまう", href: "#/grammar/g3" }
      },
      {
        id: "qg4", type: "grammar", prompt: "明日の準備をして（　）。",
        options: ["おきます", "しまいます", "みます", "なります"], answer: 0,
        explanation: "Урьдчилан бэлтгэх утгад ておきます.",
        lesson: { type: "grammar", id: "g5", title: "〜ておく", href: "#/grammar/g5" }
      },
      {
        id: "qg5", type: "grammar", prompt: "このケーキはとてもおいし（　）。",
        options: ["そうです", "らしいです", "かもしれません", "でしょう"], answer: 0,
        explanation: "い-тэмдэгтийн い-г хасаж そう: おいしそうです.",
        lesson: { type: "grammar", id: "g6", title: "〜そうだ", href: "#/grammar/g6" }
      },
      {
        id: "qg6", type: "grammar", prompt: "明日は雨が降る（　）。",
        options: ["かもしれません", "てください", "ながら", "のに"], answer: 0,
        explanation: "Таамаглах утгад 降るかもしれません = бороо орж магадгүй.",
        lesson: { type: "grammar", id: "g8", title: "〜かもしれない", href: "#/grammar/g8" }
      },
      {
        id: "qg7", type: "order", prompt: "Үгсийг зөв дараалалд оруулна уу.",
        hint: "Өдөр бүр эм уух ёстой.", tokens: ["毎日", "薬を", "飲まなければ", "なりません"],
        answer: ["毎日", "薬を", "飲まなければ", "なりません"],
        explanation: "毎日薬を飲まなければなりません。 — ない-үндэс + ければなりません.",
        lesson: { type: "grammar", id: "g9", title: "〜なければならない", href: "#/grammar/g9" }
      }
    ]
  },
  {
    id: "quiz-reading",
    title: "Унших ойлголт",
    jp: "読解テスト",
    description: "Уншсан эхнүүдээс ойлголтоо шалга.",
    category: "Унших",
    color: "blue",
    time: 8,
    questions: [
      {
        id: "qr1", type: "choice", prompt: "「私の一日」：私は何時に起きますか。",
        options: ["五時", "六時", "七時", "八時"], answer: 1,
        explanation: "Эх бичвэрт 「毎朝六時に起きます」 гэж бичсэн.",
        lesson: { type: "reading", id: "r1", title: "Миний нэг өдөр", href: "#/reading/r1" }
      },
      {
        id: "qr2", type: "choice", prompt: "「私の一日」：授業は何時までですか。",
        options: ["九時", "三時", "六時", "十一時"], answer: 1,
        explanation: "「授業は九時から三時までです」 гэж бичсэн.",
        lesson: { type: "reading", id: "r1", title: "Миний нэг өдөр", href: "#/reading/r1" }
      },
      {
        id: "qr3", type: "choice", prompt: "「私の一日」：放課後、どこで勉強しますか。",
        options: ["家", "図書館", "学校", "駅"], answer: 1,
        explanation: "「友達と図書館で勉強します」 гэж бичсэн.",
        lesson: { type: "reading", id: "r1", title: "Миний нэг өдөр", href: "#/reading/r1" }
      },
      {
        id: "qr4", type: "choice", prompt: "「日本の電車」：朝の電車はどうですか。",
        options: ["混んでいます", "空いています", "高いです", "遅いです"], answer: 0,
        explanation: "「朝の電車はとても混んでいます」 гэж бичсэн.",
        lesson: { type: "reading", id: "r2", title: "Японы галт тэрэг", href: "#/reading/r2" }
      },
      {
        id: "qr5", type: "choice", prompt: "「日本の電車」：電車の中で何をしてはいけませんか。",
        options: ["携帯電話で話すこと", "本を読むこと", "音楽を聞くこと", "寝ること"], answer: 0,
        explanation: "「携帯電話で話してはいけません」 гэж хориглосон.",
        lesson: { type: "reading", id: "r2", title: "Японы галт тэрэг", href: "#/reading/r2" }
      }
    ]
  },
  {
    id: "quiz-mixed",
    title: "N4 холимог шалгалт",
    jp: "N4総合テスト",
    description: "Үгийн сан, ханз, дүрэм, уншлагыг хослуулсан ажлын шалгалт.",
    category: "Холимог",
    color: "orange",
    time: 15,
    questions: [
      {
        id: "qm1", type: "choice", prompt: "「予約」の意味はどれですか。",
        options: ["захиалга", "хямдрал", "төлбөр", "тасалбар"], answer: 0,
        explanation: "予約 (よやく) = захиалга.",
        lesson: { type: "vocabulary", id: "v3", title: "Аялал ба тээвэр", href: "#/vocabulary/v3" }
      },
      {
        id: "qm2", type: "mn-jp", prompt: "«хямдрал» гэсэн утгатай үг аль вэ?",
        options: ["割引", "値段", "品物", "支払い"], answer: 0,
        explanation: "割引 (わりびき) = хямдрал.",
        lesson: { type: "vocabulary", id: "v4", title: "Хот ба дэлгүүр", href: "#/vocabulary/v4" }
      },
      {
        id: "qm3", type: "fill", prompt: "「経験」の読み方をひらがなで書いてください。",
        hint: "けい...", answer: "けいけん", accept: ["けいけん"],
        explanation: "経験 = けいけん.",
        lesson: { type: "kanji", id: "k-kei", title: "経 — туршлага", href: "#/kanji/k-kei" }
      },
      {
        id: "qm4", type: "choice", prompt: "「説明」の読み方はどれですか。",
        options: ["せつめい", "せつもん", "せいめい", "せつめつ"], answer: 0,
        explanation: "説明 = せつめい.",
        lesson: { type: "kanji", id: "k-setsu", title: "説 — тайлбарлах", href: "#/kanji/k-setsu" }
      },
      {
        id: "qm5", type: "grammar", prompt: "窓が（　）。",
        options: ["開けてあります", "開いてあります", "開けています", "開きます"], answer: 0,
        explanation: "Зориуд онгойлгосон байдлыг 開けてあります гэнэ.",
        lesson: { type: "grammar", id: "g4", title: "〜てある", href: "#/grammar/g4" }
      },
      {
        id: "qm6", type: "grammar", prompt: "一生懸命勉強した（　）、試験に落ちました。",
        options: ["のに", "ので", "から", "ながら"], answer: 0,
        explanation: "Хүлээлтээс зөрчилсөн, харамсалт утгад のに.",
        lesson: { type: "grammar", id: "g12", title: "〜のに", href: "#/grammar/g12" }
      },
      {
        id: "qm7", type: "choice", prompt: "「アルバイト」：田中さんはどこでアルバイトをしていますか。",
        options: ["コンビニ", "銀行", "郵便局", "レストラン"], answer: 0,
        explanation: "「コンビニでアルバイトをしています」 гэж бичсэн.",
        lesson: { type: "reading", id: "r4", title: "Цагийн ажил", href: "#/reading/r4" }
      },
      {
        id: "qm8", type: "order", prompt: "Үгсийг зөв дараалалд оруулна уу.",
        hint: "Танака долоо хоногт гурван удаа конвинид ажилладаг.", tokens: ["田中さんは", "週に三回", "コンビニで", "働いています"],
        answer: ["田中さんは", "週に三回", "コンビニで", "働いています"],
        explanation: "田中さんは週に三回コンビニで働いています。",
        lesson: { type: "reading", id: "r4", title: "Цагийн ажил", href: "#/reading/r4" }
      },
      {
        id: "qm9", type: "fill", prompt: "Монгол үг «төлбөр»-ийг японоор юу гэх вэ? (ханзаар бичнэ үү)",
        hint: "しはらい", answer: "支払い", accept: ["支払い", "しはらい"],
        explanation: "төлбөр = 支払い (しはらい).",
        lesson: { type: "vocabulary", id: "v4", title: "Хот ба дэлгүүр", href: "#/vocabulary/v4" }
      },
      {
        id: "qm10", type: "choice", prompt: "「天気予報によると、明日は雨です。」の意味はどれですか。",
        options: ["Цаг агаарын мэдээгээр маргааш бороо.", "Маргааш цаг агаар сайхан.", "Өнөөдөр бороо орж байна.", "Маргааш цас орно."], answer: 0,
        explanation: "天気予報によると = цаг агаарын мэдээгээр; 明日は雨 = маргааш бороо.",
        lesson: { type: "vocabulary", id: "v6", title: "Байгаль ба мэдрэмж", href: "#/vocabulary/v6" }
      }
    ]
  }
];
