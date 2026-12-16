// N4 ханз — 5 хичээл, 30 ханз
const kanjiLessons = [
  { id: "k1", title: "Туршлага ба төлөвлөгөө", jp: "経験と予定", description: "Туршлага, урьдчилан төлөвлөх, бэлтгэхтэй холбоотой ханз." },
  { id: "k2", title: "Хэрэг ба амлалт", jp: "用事と約束", description: "Ажил хэрэг, амлалт, ойр, хамгийн гэсэн утгатай ханз." },
  { id: "k3", title: "Суралцах ба амьдрал", jp: "学習と生活", description: "Сурах, зуршил, амьдрал, хичээлтэй холбоотой ханз." },
  { id: "k4", title: "Даалгавар ба тайлбар", jp: "宿題と説明", description: "Даалгавар, шалгалт, тайлбар, чанар гэсэн утгатай ханз." },
  { id: "k5", title: "Асуулт ба аялал", jp: "質問と旅行", description: "Асуух, хариулах, давтах, аялах, хөдлөх ханз." }
];

module.exports = {
  kanjiLessons,
  kanji: [
    {
      id: "k-kei", character: "経", lessonId: "k1", strokes: 11, onyomi: "ケイ / キョウ", kunyomi: "へ.る",
      meaning: "туршлага, зам, өнгөрөх",
      vocabulary: [
        { word: "経験", reading: "けいけん", meaning: "туршлага" },
        { word: "経済", reading: "けいざい", meaning: "эдийн засаг" },
        { word: "経つ", reading: "たつ", meaning: "цаг өнгөрөх" }
      ],
      example: "日本で働いた経験があります。", exampleMn: "Би Японд ажилласан туршлагатай."
    },
    {
      id: "k-ken", character: "験", lessonId: "k1", strokes: 18, onyomi: "ケン / ゲン", kunyomi: "—",
      meaning: "туршилт, шалгалт",
      vocabulary: [
        { word: "試験", reading: "しけん", meaning: "шалгалт" },
        { word: "経験", reading: "けいけん", meaning: "туршлага" },
        { word: "受験", reading: "じゅけん", meaning: "шалгалт өгөх" }
      ],
      example: "来週、日本語の試験があります。", exampleMn: "Дараа долоо хоногт япон хэлний шалгалт байна."
    },
    {
      id: "k-yo", character: "予", lessonId: "k1", strokes: 4, onyomi: "ヨ", kunyomi: "—",
      meaning: "урьдчилан, өмнө",
      vocabulary: [
        { word: "予定", reading: "よてい", meaning: "төлөвлөгөө" },
        { word: "予約", reading: "よやく", meaning: "захиалга" },
        { word: "予報", reading: "よほう", meaning: "урьдчилсан мэдээ" }
      ],
      example: "週末の予定を立てました。", exampleMn: "Амралтын өдрийн төлөвлөгөөгөө гаргасан."
    },
    {
      id: "k-tei", character: "定", lessonId: "k1", strokes: 8, onyomi: "テイ / ジョウ", kunyomi: "さだ.める",
      meaning: "тогтоох, тодорхой",
      vocabulary: [
        { word: "予定", reading: "よてい", meaning: "төлөвлөгөө" },
        { word: "定食", reading: "ていしょく", meaning: "иж бүрэн хоол" },
        { word: "決定", reading: "けってい", meaning: "шийдвэр" }
      ],
      example: "この店の定食は安くておいしいです。", exampleMn: "Энэ дэлгүүрийн иж бүрэн хоол хямд, амттай."
    },
    {
      id: "k-jun", character: "準", lessonId: "k1", strokes: 13, onyomi: "ジュン", kunyomi: "—",
      meaning: "бэлтгэл, стандарт",
      vocabulary: [
        { word: "準備", reading: "じゅんび", meaning: "бэлтгэл" },
        { word: "標準", reading: "ひょうじゅん", meaning: "стандарт" },
        { word: "水準", reading: "すいじゅん", meaning: "түвшин" }
      ],
      example: "旅行の準備をしています。", exampleMn: "Аяллын бэлтгэл хийж байна."
    },
    {
      id: "k-bi", character: "備", lessonId: "k1", strokes: 16, onyomi: "ビ", kunyomi: "そな.える",
      meaning: "бэлтгэх, бэлэн байх",
      vocabulary: [
        { word: "準備", reading: "じゅんび", meaning: "бэлтгэл" },
        { word: "設備", reading: "せつび", meaning: "тоног төхөөрөмж" },
        { word: "備える", reading: "そなえる", meaning: "бэлтгэх" }
      ],
      example: "地震に備えて水を買いました。", exampleMn: "Газар хөдлөлтөд бэлтгэж ус худалдаж авсан."
    },
    {
      id: "k-yo2", character: "用", lessonId: "k2", strokes: 5, onyomi: "ヨウ", kunyomi: "もち.いる",
      meaning: "хэрэглэх, ажил хэрэг",
      vocabulary: [
        { word: "用事", reading: "ようじ", meaning: "хийх ажил" },
        { word: "利用", reading: "りよう", meaning: "ашиглах" },
        { word: "使用", reading: "しよう", meaning: "хэрэглээ" }
      ],
      example: "今日は大事な用事があります。", exampleMn: "Өнөөдөр чухал ажил байна."
    },
    {
      id: "k-ji", character: "事", lessonId: "k2", strokes: 8, onyomi: "ジ", kunyomi: "こと",
      meaning: "ажил, зүйл, явдал",
      vocabulary: [
        { word: "用事", reading: "ようじ", meaning: "хийх ажил" },
        { word: "事故", reading: "じこ", meaning: "осол" },
        { word: "大事", reading: "だいじ", meaning: "чухал" }
      ],
      example: "大事な用事を忘れてしまいました。", exampleMn: "Чухал ажлаа мартчихсан."
    },
    {
      id: "k-yaku", character: "約", lessonId: "k2", strokes: 9, onyomi: "ヤク", kunyomi: "—",
      meaning: "амлалт, ойролцоо",
      vocabulary: [
        { word: "約束", reading: "やくそく", meaning: "амлалт" },
        { word: "予約", reading: "よやく", meaning: "захиалга" },
        { word: "約一時間", reading: "やくいちじかん", meaning: "ойролцоогоор нэг цаг" }
      ],
      example: "友達と駅で会う約束をしました。", exampleMn: "Найзтайгаа буудал дээр уулзах амлалт хийсэн."
    },
    {
      id: "k-soku", character: "束", lessonId: "k2", strokes: 7, onyomi: "ソク", kunyomi: "たば",
      meaning: "багц, боох",
      vocabulary: [
        { word: "約束", reading: "やくそく", meaning: "амлалт" },
        { word: "束ねる", reading: "たばねる", meaning: "боох" },
        { word: "花束", reading: "はなたば", meaning: "цэцгийн баглаа" }
      ],
      example: "母の誕生日に花束を買いました。", exampleMn: "Ээжийн төрсөн өдрөөр цэцгийн баглаа худалдаж авсан."
    },
    {
      id: "k-sai", character: "最", lessonId: "k2", strokes: 12, onyomi: "サイ", kunyomi: "もっと.も",
      meaning: "хамгийн",
      vocabulary: [
        { word: "最近", reading: "さいきん", meaning: "сүүлийн үед" },
        { word: "最初", reading: "さいしょ", meaning: "эхэндээ" },
        { word: "最高", reading: "さいこう", meaning: "хамгийн сайн" }
      ],
      example: "最近、日本語を勉強しています。", exampleMn: "Сүүлийн үед япон хэл сурч байна."
    },
    {
      id: "k-kin", character: "近", lessonId: "k2", strokes: 7, onyomi: "キン", kunyomi: "ちか.い",
      meaning: "ойр",
      vocabulary: [
        { word: "最近", reading: "さいきん", meaning: "сүүлийн үед" },
        { word: "近所", reading: "きんじょ", meaning: "хөрш" },
        { word: "近く", reading: "ちかく", meaning: "ойрхон" }
      ],
      example: "家の近くに公園があります。", exampleMn: "Гэрийн ойролцоо цэцэрлэгт хүрээлэн байна."
    },
    {
      id: "k-shu", character: "習", lessonId: "k3", strokes: 11, onyomi: "シュウ", kunyomi: "なら.う",
      meaning: "сурах, дадах",
      vocabulary: [
        { word: "練習", reading: "れんしゅう", meaning: "дасгал" },
        { word: "習慣", reading: "しゅうかん", meaning: "зуршил" },
        { word: "学習", reading: "がくしゅう", meaning: "суралцах" }
      ],
      example: "毎日日本語を習っています。", exampleMn: "Өдөр бүр япон хэл сурч байна."
    },
    {
      id: "k-kan", character: "慣", lessonId: "k3", strokes: 14, onyomi: "カン", kunyomi: "な.れる",
      meaning: "дасах, зуршил",
      vocabulary: [
        { word: "習慣", reading: "しゅうかん", meaning: "зуршил" },
        { word: "慣れる", reading: "なれる", meaning: "дасах" },
        { word: "慣習", reading: "かんしゅう", meaning: "уламжлал" }
      ],
      example: "日本の生活に慣れました。", exampleMn: "Японы амьдралд дассан."
    },
    {
      id: "k-sei", character: "生", lessonId: "k3", strokes: 5, onyomi: "セイ / ショウ", kunyomi: "い.きる / う.まれる",
      meaning: "амьдрах, төрөх, оюутан",
      vocabulary: [
        { word: "生活", reading: "せいかつ", meaning: "амьдрал" },
        { word: "学生", reading: "がくせい", meaning: "оюутан" },
        { word: "先生", reading: "せんせい", meaning: "багш" }
      ],
      example: "毎日の生活が忙しいです。", exampleMn: "Өдөр тутмын амьдрал завгүй байна."
    },
    {
      id: "k-katsu", character: "活", lessonId: "k3", strokes: 9, onyomi: "カツ", kunyomi: "—",
      meaning: "идэвх, амьдрал",
      vocabulary: [
        { word: "生活", reading: "せいかつ", meaning: "амьдрал" },
        { word: "活動", reading: "かつどう", meaning: "үйл ажиллагаа" },
        { word: "活用", reading: "かつよう", meaning: "ашиглах" }
      ],
      example: "大学でボランティア活動をしています。", exampleMn: "Их сургуульд сайн дурын үйл ажиллагаа хийж байна."
    },
    {
      id: "k-ju", character: "授", lessonId: "k3", strokes: 11, onyomi: "ジュ", kunyomi: "さず.ける",
      meaning: "заах, олгох",
      vocabulary: [
        { word: "授業", reading: "じゅぎょう", meaning: "хичээл" },
        { word: "教授", reading: "きょうじゅ", meaning: "профессор" },
        { word: "授ける", reading: "さずける", meaning: "олгох" }
      ],
      example: "授業は九時から始まります。", exampleMn: "Хичээл 9 цагаас эхэлнэ."
    },
    {
      id: "k-gyo", character: "業", lessonId: "k3", strokes: 13, onyomi: "ギョウ", kunyomi: "わざ",
      meaning: "ажил, үйл, мэргэжил",
      vocabulary: [
        { word: "授業", reading: "じゅぎょう", meaning: "хичээл" },
        { word: "工業", reading: "こうぎょう", meaning: "үйлдвэрлэл" },
        { word: "卒業", reading: "そつぎょう", meaning: "төгсөх" }
      ],
      example: "来年、大学を卒業します。", exampleMn: "Ирэх жил их сургуулиа төгсөнө."
    },
    {
      id: "k-shuku", character: "宿", lessonId: "k4", strokes: 11, onyomi: "シュク", kunyomi: "やど",
      meaning: "буудал, хоноглох",
      vocabulary: [
        { word: "宿題", reading: "しゅくだい", meaning: "гэрийн даалгавар" },
        { word: "宿泊", reading: "しゅくはく", meaning: "хоноглох" },
        { word: "下宿", reading: "げしゅく", meaning: "түрээсийн өрөө" }
      ],
      example: "今日は宿題がたくさんあります。", exampleMn: "Өнөөдөр гэрийн даалгавар их байна."
    },
    {
      id: "k-dai", character: "題", lessonId: "k4", strokes: 18, onyomi: "ダイ", kunyomi: "—",
      meaning: "сэдэв, гарчиг",
      vocabulary: [
        { word: "宿題", reading: "しゅくだい", meaning: "гэрийн даалгавар" },
        { word: "問題", reading: "もんだい", meaning: "асуудал, бодлого" },
        { word: "題名", reading: "だいめい", meaning: "гарчиг" }
      ],
      example: "この問題は少し難しいです。", exampleMn: "Энэ бодлого бага зэрэг хүнд байна."
    },
    {
      id: "k-shi", character: "試", lessonId: "k4", strokes: 13, onyomi: "シ", kunyomi: "こころ.みる / ため.す",
      meaning: "шалгах, оролдох",
      vocabulary: [
        { word: "試験", reading: "しけん", meaning: "шалгалт" },
        { word: "試合", reading: "しあい", meaning: "тэмцээн" },
        { word: "試す", reading: "ためす", meaning: "турших" }
      ],
      example: "明日、日本語の試験があります。", exampleMn: "Маргааш япон хэлний шалгалт байна."
    },
    {
      id: "k-setsu", character: "説", lessonId: "k4", strokes: 14, onyomi: "セツ", kunyomi: "と.く",
      meaning: "тайлбарлах, итгүүлэх",
      vocabulary: [
        { word: "説明", reading: "せつめい", meaning: "тайлбар" },
        { word: "小説", reading: "しょうせつ", meaning: "роман" },
        { word: "説得", reading: "せっとく", meaning: "итгүүлэх" }
      ],
      example: "先生の説明は分かりやすいです。", exampleMn: "Багшийн тайлбар ойлгомжтой."
    },
    {
      id: "k-mei", character: "明", lessonId: "k4", strokes: 8, onyomi: "メイ / ミョウ", kunyomi: "あか.るい / あき.らか",
      meaning: "гэрэлт, тодорхой, маргааш",
      vocabulary: [
        { word: "説明", reading: "せつめい", meaning: "тайлбар" },
        { word: "明日", reading: "あした", meaning: "маргааш" },
        { word: "明るい", reading: "あかるい", meaning: "гэрэлт" }
      ],
      example: "明日は早く起きなければなりません。", exampleMn: "Маргааш эрт босох ёстой."
    },
    {
      id: "k-shitsu", character: "質", lessonId: "k4", strokes: 15, onyomi: "シツ / シチ", kunyomi: "—",
      meaning: "чанар, асуулт",
      vocabulary: [
        { word: "質問", reading: "しつもん", meaning: "асуулт" },
        { word: "品質", reading: "ひんしつ", meaning: "чанар" },
        { word: "質", reading: "しつ", meaning: "чанар" }
      ],
      example: "何か質問はありますか。", exampleMn: "Ямар нэг асуулт байна уу?"
    },
    {
      id: "k-mon", character: "問", lessonId: "k5", strokes: 11, onyomi: "モン", kunyomi: "と.う",
      meaning: "асуух, асуулт",
      vocabulary: [
        { word: "質問", reading: "しつもん", meaning: "асуулт" },
        { word: "問題", reading: "もんだい", meaning: "асуудал" },
        { word: "問い", reading: "とい", meaning: "асуулт" }
      ],
      example: "先生に質問しました。", exampleMn: "Багшаас асуусан."
    },
    {
      id: "k-to", character: "答", lessonId: "k5", strokes: 12, onyomi: "トウ", kunyomi: "こた.える",
      meaning: "хариулах, хариулт",
      vocabulary: [
        { word: "答え", reading: "こたえ", meaning: "хариулт" },
        { word: "回答", reading: "かいとう", meaning: "хариулт" },
        { word: "答案", reading: "とうあん", meaning: "шалгалтын хуудас" }
      ],
      example: "答えを教えてください。", exampleMn: "Хариултыг хэлж өгөөрэй."
    },
    {
      id: "k-ren", character: "練", lessonId: "k5", strokes: 14, onyomi: "レン", kunyomi: "ね.る",
      meaning: "дасгалжуулах, боловсруулах",
      vocabulary: [
        { word: "練習", reading: "れんしゅう", meaning: "дасгал" },
        { word: "訓練", reading: "くんれん", meaning: "сургалт" },
        { word: "練る", reading: "ねる", meaning: "боловсруулах" }
      ],
      example: "発音を毎日練習しています。", exampleMn: "Дуудлагаа өдөр бүр дасгалжуулж байна."
    },
    {
      id: "k-fuku", character: "復", lessonId: "k5", strokes: 12, onyomi: "フク", kunyomi: "—",
      meaning: "давтах, буцах",
      vocabulary: [
        { word: "復習", reading: "ふくしゅう", meaning: "давтлага" },
        { word: "回復", reading: "かいふく", meaning: "сэргэх" },
        { word: "往復", reading: "おうふく", meaning: "очих буцах" }
      ],
      example: "新しい単語を復習しました。", exampleMn: "Шинэ үгсээ давтсан."
    },
    {
      id: "k-ryo", character: "旅", lessonId: "k5", strokes: 10, onyomi: "リョ", kunyomi: "たび",
      meaning: "аялал",
      vocabulary: [
        { word: "旅行", reading: "りょこう", meaning: "аялал" },
        { word: "旅館", reading: "りょかん", meaning: "япон зочид буудал" },
        { word: "一人旅", reading: "ひとりたび", meaning: "ганцаар аялах" }
      ],
      example: "夏休みに家族と旅行します。", exampleMn: "Зуны амралтаар гэр бүлээрээ аялана."
    },
    {
      id: "k-hatsu", character: "発", lessonId: "k5", strokes: 9, onyomi: "ハツ / ホツ", kunyomi: "—",
      meaning: "хөдлөх, гаргах",
      vocabulary: [
        { word: "出発", reading: "しゅっぱつ", meaning: "хөдлөх" },
        { word: "発音", reading: "はつおん", meaning: "дуудлага" },
        { word: "発表", reading: "はっぴょう", meaning: "илтгэл" }
      ],
      example: "電車は八時に出発します。", exampleMn: "Галт тэрэг 8 цагт хөдөлнө."
    }
  ]
};
