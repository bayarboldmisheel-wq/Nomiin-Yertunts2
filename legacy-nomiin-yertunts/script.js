// =========================================
// Номын Ертөнц - үндсэн програм (цэвэр хувилбар)
// Бүх функц: каталог, сагс, захиалга, админ, preview, мэдэгдэл
// =========================================
// ---------- Суурь ном (136) ----------
const суурьНом = [["Тунгалаг Тамир","Чадраабалын Лодойдамба","Уран зохиол","Түүх"],["Алтан Гэрэлт Хөшөө","Бямбын Ринчен","Уран зохиол","Амьдрал"],["Миний Нутаг","Дашдоржийн Нацагдорж","Уран зохиол","Хайр"],["Хөхөө Намжил","Сэндэгийн Эрдэнэ","Уран зохиол","Амьдрал"],["Оюун Түлхүүр","Лодонгийн Түдэв","Уран зохиол","Нийгэм"],["Алхимич","Пауло Коэльо","Уран зохиол","Амьдрал"],["Бяцхан Хунтайж","Антуан Сент Экзюпери","Уран зохиол","Хайр"],["Гэмт Хэрэг ба Шийтгэл","Фёдор Достоевский","Уран зохиол","Нийгэм"],["Зуун Жилийн Ганцаардал","Габриэль Маркес","Уран зохиол","Амьдрал"],["Харийн Хүн","Альбер Камю","Уран зохиол","Философи"],["Дайн ба Энх","Лев Толстой","Уран зохиол","Хайр"],["Анна Каренина","Лев Толстой","Уран зохиол","Хайр"],["Их Гэтсби","Фрэнсис Фицжеральд","Уран зохиол","Хайр"],["Норвег Ой","Харуки Мураками","Уран зохиол","Хайр"],["Кафка Эрэг Дээр","Харуки Мураками","Уран зохиол","Адал явдал"],["Шөнө Дундын Номын Сан","Мэтт Хейг","Уран зохиол","Амьдрал"],["Хурц Ир","Сомерсет Моэм","Уран зохиол","Амьдрал"],["Өвгөн Загасчин ба Тэнгис","Эрнест Хемингуэй","Уран зохиол","Адал явдал"],["Бардамнал ба Хайр","Жейн Остин","Уран зохиол","Хайр"],["Жейн Эйр","Шарлотта Бронте","Уран зохиол","Хайр"],["Талын Салхи","Пүрэвийн Бадарч","Уран зохиол","Амьдрал"],["Эрдэнийн Уул","Дамбын Норов","Уран зохиол","Адал явдал"],["Сэтгэлийн Толь","Очирбатын Дашбалбар","Уран зохиол","Хайр"],["Улаан Гэрэл","Сономын Удвал","Уран зохиол","Нийгэм"],["Хөх Тэнгэрийн Заяа","Балжирын Догмид","Уран зохиол","Түүх"],["Морьт Цэргийн Дууль","Жамбын Пүрэв","Уран зохиол","Түүх"],["Говийн Домог","Дагвын Гармаа","Уран зохиол","Адал явдал"],["Хүслийн Жим","Галсангийн Мэнд Ооёо","Уран зохиол","Амьдрал"],["Сарны Гэрэл","Батмөнхийн Сарантуяа","Уран зохиол","Хайр"],["Хайрын Дуулал","Цэрэнгийн Цэдэнжав","Уран зохиол","Хайр"],["Насны Намар","Шаравын Сүрэнжав","Уран зохиол","Амьдрал"],["Өглөөний Од","Доржийн Урианхай","Уран зохиол","Хайр"],["Хээр Талын Дуун","Нацагийн Нямдорж","Уран зохиол","Амьдрал"],["Зүрхний Чанад","Эрдэнийн Хархан","Уран зохиол","Хайр"],["Мөнгөн Шөнө","Аюушийн Туяа","Уран зохиол","Хайр"],["Алтан Намар","Батбаярын Батбаяр","Уран зохиол","Амьдрал"],["Хүмүүн Заяа","Түмэнгийн Галсан","Уран зохиол","Амьдрал"],["Салхин Цэцэг","Оюуны Чинбаяр","Уран зохиол","Хайр"],["Өвлийн Шувуу","Мөнхийн Энхжаргал","Уран зохиол","Амьдрал"],["Цагаан Шувууны Дуу","Доржийн Оюун","Уран зохиол","Хайр"],["Монголын Нууц Товчоо","Содномын Энхбат","Түүх","Түүх"],["Чингис Хаан","Жак Уэтерфорд","Түүх","Намтар"],["Хүннүгийн Түүх","Дамбын Өлзийбаатар","Түүх","Түүх"],["Их Монгол Улс","Шаравын Бира","Түүх","Түүх"],["Талын Эзэнт Гүрэн","Рене Груссэ","Түүх","Түүх"],["Монголчуудын Байлдааны Урлаг","Хашбаатарын Эрдэнэ","Түүх","Түүх"],["Хубилай Хаан","Моррис Россаби","Түүх","Намтар"],["Өгөөдэй Хааны Үе","Батмөнхийн Болд","Түүх","Түүх"],["Манж Үеийн Монгол","Очирын Батсайхан","Түүх","Түүх"],["Хорьдугаар Зууны Монгол","Жамбын Болдбаатар","Түүх","Нийгэм"],["Ардын Хувьсгалын Түүх","Доржийн Өлзий","Түүх","Түүх"],["Богд Хаант Улс","Лувсангийн Жамсран","Түүх","Түүх"],["Түрэгийн Чулуун Бичиг","Төмөрийн Дорж","Түүх","Түүх"],["Уйгарын Хаант Улс","Нямжавын Батбаяр","Түүх","Түүх"],["Скифүүдийн Алт","Эрдэнэчимэгийн Эрдэнэчимэг","Түүх","Түүх"],["Торгоны Зам","Питер Франкопан","Түүх","Адал явдал"],["Дэлхийн Хоёрдугаар Дайн","Энтони Бивор","Түүх","Түүх"],["Эртний Ромын Түүх","Мэри Беард","Түүх","Түүх"],["Египетийн Фараонууд","Төмөрийн Урантуяа","Түүх","Түүх"],["Монгол Эзэнт Гүрний Уналт","Доржийн Бүрэн","Түүх","Түүх"],["Алтан Орд","Батмөнхийн Ням","Түүх","Түүх"],["Зүүнгар Хаант Улс","Заяагийн Энхтуяа","Түүх","Түүх"],["Монгол Бичиг Соёл","Хасын Лувсанбалдан","Түүх","Нийгэм"],["Нүүдэлчдийн Соёл","Сэндийн Дулам","Түүх","Нийгэм"],["Монгол Хууль Ёс","Батбаярын Баяр","Түүх","Нийгэм"],["Ийм Ярьсан Заратустра","Фридрих Ницше","Философи","Философи"],["Бясалгал","Марк Аврелий","Философи","Философи"],["Сүнсний Тухай","Аристотель","Философи","Философи"],["Төр Улс","Платон","Философи","Нийгэм"],["Дао Дэ Жин","Лао Цзы","Философи","Амьдрал"],["Сизифийн Домог","Альбер Камю","Философи","Философи"],["Оршихуй ба Цаг Хугацаа","Мартин Хайдеггер","Философи","Философи"],["Ёс Зүйн Тухай","Бенедикт Спиноза","Философи","Нийгэм"],["Хүний Мөн Чанар","Эрих Фромм","Философи","Сэтгэл зүй"],["Амьдралын Утга Учир","Виктор Франкл","Философи","Амьдрал"],["Дорнын Гүн Ухаан","Доржийн Сүхбаатар","Философи","Философи"],["Буддын Гүн Ухаан","Далайн Дашжамц","Философи","Философи"],["Энх Тайвны Зам","Далай Багш","Философи","Амьдрал"],["Өөрийгөө Таних Ухаан","Сүхбаатарын Баттулга","Философи","Өөрийгөө хөгжүүлэх"],["Ухаант Амьдрал","Эрдэнийн Сэнцаг","Философи","Амьдрал"],["Сэтгэн Бодох Урлаг","Артур Шопенхауэр","Философи","Сэтгэл зүй"],["Ёс Суртахууны Тогтолцоо","Иммануил Кант","Философи","Нийгэм"],["Эрх Чөлөөний Зам","Жан Поль Сартр","Философи","Нийгэм"],["Дотоод Амар Амгалан","Төмөрийн Энх Амгалан","Философи","Өөрийгөө хөгжүүлэх"],["Мэргэн Үгсийн Чуулган","Батмөнхийн Энхбат","Философи","Амьдрал"],["Хүрд ба Орчлон","Нацагийн Энхболд","Философи","Философи"],["Эрүүл Биеийн Нууц","Доржийн Отгонбаяр","Эрүүл мэнд","Эрүүл мэнд"],["Зөв Хооллолт","Батмөнхийн Саранчимэг","Эрүүл мэнд","Эрүүл мэнд"],["Өглөөний Дасгал","Ганбаатарын Бат Эрдэнэ","Эрүүл мэнд","Эрүүл мэнд"],["Нойрны Шинжлэх Ухаан","Мэттью Уолкер","Эрүүл мэнд","Эрүүл мэнд"],["Биеийн Дархлаа","Эрдэнийн Чимэгээ","Эрүүл мэнд","Эрүүл мэнд"],["Зүрхээ Хайрлая","Ваанчийн Халиун","Эрүүл мэнд","Эрүүл мэнд"],["Эмийн Ургамал","Жамбын Цогт","Эрүүл мэнд","Эрүүл мэнд"],["Монгол Уламжлалт Анагаах","Хашбаатарын Баатар","Эрүүл мэнд","Эрүүл мэнд"],["Сэтгэл Санааны Эрүүл Мэнд","Лувсангийн Оюун","Эрүүл мэнд","Сэтгэл зүй"],["Стрессгүй Амьдрал","Доржийн Номин","Эрүүл мэнд","Сэтгэл зүй"],["Иогийн Ид Шид","Сүхбаатарын Саран","Эрүүл мэнд","Эрүүл мэнд"],["Гүйлтийн Жаргал","Харуки Мураками","Эрүүл мэнд","Өөрийгөө хөгжүүлэх"],["Усны Ач Тус","Пүрэвийн Энхтуул","Эрүүл мэнд","Эрүүл мэнд"],["Цэвэр Агаар","Нямжавын Ганбаатар","Эрүүл мэнд","Эрүүл мэнд"],["Хүүхдийн Эрүүл Мэнд","Янжингийн Алтанцэцэг","Эрүүл мэнд","Эрүүл мэнд"],["Ахмадын Эрүүл Мэнд","Самбуугийн Цэрэн","Эрүүл мэнд","Эрүүл мэнд"],["Нүдний Хараа","Батмөнхийн Оюунгэрэл","Эрүүл мэнд","Эрүүл мэнд"],["Шүдний Арчилгаа","Доржийн Мөнх","Эрүүл мэнд","Эрүүл мэнд"],["Өөрийгөө Анагаах Ухаан","Нямжавын Энхжаргал","Эрүүл мэнд","Өөрийгөө хөгжүүлэх"],["Эрч Хүчтэй Өглөө","Хал Элрод","Эрүүл мэнд","Өөрийгөө хөгжүүлэх"],["Зуршлын Хүч","Жеймс Клир","Эрүүл мэнд","Өөрийгөө хөгжүүлэх"],["Бясалгал ба Тархи","Ричард Дэвидсон","Эрүүл мэнд","Сэтгэл зүй"],["Монгол Хэлний Дүрэм VII-XII","Д. Батбаяр","Ерөнхий боловсрол","Өөрийгөө хөгжүүлэх"],["Эх Найруулга Болон Эссэ","Д. Батбаяр","Ерөнхий боловсрол","Өөрийгөө хөгжүүлэх"],["Унших Бичгийн Аргачлал","Д. Батбаяр","Ерөнхий боловсрол","Сэтгэл зүй"],["Математикийн Бодлогын Цуглуулга","Б. Болормаа","Ерөнхий боловсрол","Өөрийгөө хөгжүүлэх"],["Геометр Хялбараар","Б. Болормаа","Ерөнхий боловсрол","Сэтгэл зүй"],["Тоо Бодох Арга","Б. Болормаа","Ерөнхий боловсрол","Амьдрал"],["Англи Хэлний 1000 Үг","С. Энхжаргал","Ерөнхий боловсрол","Өөрийгөө хөгжүүлэх"],["Англи Грамматик Алхам Алхамаар","С. Энхжаргал","Ерөнхий боловсрол","Өөрийгөө хөгжүүлэх"],["Газарзүйн Атлас Монгол","С. Энхжаргал","Ерөнхий боловсрол","Нийгэм"],["Физик Туршилтаар","Т. Мөнхбат","Ерөнхий боловсрол","Сэтгэл зүй"],["Хими Хялбараар","Т. Мөнхбат","Ерөнхий боловсрол","Амьдрал"],["Биологи Амьд Байгаль","Т. Мөнхбат","Ерөнхий боловсрол","Эрүүл мэнд"],["Манан Будан","Чадраабалын Лодойдамба","Уран зохиол","Түүх"],["Монгол Аман Зохиол","Бямбын Ринчен","Уран зохиол","Түүх"],["Эх Нутгийн Дуу","Дашдоржийн Нацагдорж","Уран зохиол","Хайр"],["Миний Нутаг Шүлгүүд","Дашдоржийн Нацагдорж","Уран зохиол","Амьдрал"],["Хүний Мөр","Сэндэгийн Эрдэнэ","Уран зохиол","Амьдрал"],["Хөх Толбот Хүн","Сэндэгийн Эрдэнэ","Уран зохиол","Нийгэм"],["Цаг Хугацааны Зөрчил","Лодонгийн Түдэв","Уран зохиол","Нийгэм"],["Оюуны Түлхүүр II","Лодонгийн Түдэв","Философи","Философи"],["Брида","Пауло Коэльо","Уран зохиол","Амьдрал"],["Салхи Элс Одод","Антуан Сент Экзюпери","Уран зохиол","Адал явдал"],["Ах Дүү Карамазов","Фёдор Достоевский","Уран зохиол","Философи"],["Холера Цагийн Хайр","Габриэль Маркес","Уран зохиол","Хайр"],["Тахал","Альбер Камю","Уран зохиол","Нийгэм"],["Алтан Гэрэгэ","Жамбын Пүрэв","Уран зохиол","Түүх"],["Эхийн Сэтгэл","Жамбын Пүрэв","Уран зохиол","Хайр"],["Их Эзэн Хаан","Жамбын Пүрэв","Түүх","Намтар"]];
const хавтасӨнгө = [["#b03a2e","#f1543a"],["#0e8a6d","#20c997"],["#2a4ad0","#4a7dff"],["#9a2ab8","#c84ae8"],["#b8860b","#f0a81a"],["#0e7a9a","#17b0d4"],["#6a2ad0","#9457f0"],["#1a9a4a","#34c968"],["#c22a2a","#f04848"],["#d4541a","#ff8a2a"]];
const хэмжээСонголт = ["13 × 20 см","14 × 21 см","15 × 22 см","12 × 19 см","16 × 23 см"];
const насСонголт = ["8+","12+","15+","18+","Бүх нас"];
function хавтасЗурах(гарчиг, зохиолч, ангилал, өнгө1, өнгө2, загвар) {
  const үгс = String(гарчиг).split(" ");
  const мөрүүд = [];
  let мөр = "";
  үгс.forEach(ү => {    if ((мөр + " " + ү).trim().length > 11 && мөр) { мөрүүд.push(мөр.trim()); мөр = ү; }    else мөр = мөр + " " + ү;  });
  if (мөр.trim()) мөрүүд.push(мөр.trim());
  const үсэгХэмжээ = мөрүүд.some(м => м.length > 9) ? 30 : 34;
  const эхлэхY = 200 - мөрүүд.length * 19;
  const гарчигМөр = мөрүүд.slice(0, 4).map((м, к) =>    "<text x='150' y='" + (эхлэхY + к * 38) + "' font-size='" + үсэгХэмжээ + "' font-weight='bold' text-anchor='middle' fill='white' font-family='sans-serif'>" + м + "</text>").join("");
  let чимэг = "";
  if (загвар === 0) чимэг = "<circle cx='250' cy='60' r='70' fill='white' opacity='0.12'/><circle cx='40' cy='360' r='90' fill='white' opacity='0.10'/><rect x='40' y='60' width='60' height='8' fill='white' opacity='0.7'/>";
  else if (загвар === 1) чимэг = "<rect x='0' y='0' width='300' height='110' fill='black' opacity='0.18'/><circle cx='150' cy='380' r='60' fill='white' opacity='0.12'/><circle cx='150' cy='380' r='38' fill='none' stroke='white' stroke-width='3' opacity='0.5'/>";
  else if (загвар === 2) чимэг = "<path d='M0 90 L300 40 L300 110 L0 160 Z' fill='white' opacity='0.12'/><path d='M0 330 L300 290 L300 350 L0 390 Z' fill='black' opacity='0.15'/>";
  else чимэг = "<circle cx='150' cy='70' r='34' fill='none' stroke='white' stroke-width='4' opacity='0.6'/><rect x='60' y='330' width='180' height='6' fill='white' opacity='0.6'/><rect x='90' y='344' width='120' height='6' fill='white' opacity='0.4'/>";
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450'>" +    "<defs><linearGradient id='h' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + өнгө1 + "'/><stop offset='1' stop-color='" + өнгө2 + "'/></linearGradient></defs>" +    "<rect width='300' height='450' fill='url(#h)'/>" + чимэг +    "<rect x='12' y='12' width='276' height='426' fill='none' stroke='white' stroke-width='2' opacity='0.5'/>" +    "<text x='150' y='44' font-size='14' letter-spacing='3' text-anchor='middle' fill='white' opacity='0.9' font-family='sans-serif'>" + String(ангилал).toUpperCase() + "</text>" +    гарчигМөр +    "<text x='150' y='392' font-size='17' text-anchor='middle' fill='white' font-family='sans-serif'>" + String(зохиолч).slice(0, 26) + "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function нүүрЗурах(нэр, өнгө1, өнгө2) {
  const эхний = String(нэр).split(" ").map(ү => ү.charAt(0)).slice(0, 2).join("");
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>" +    "<defs><linearGradient id='n' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + өнгө1 + "'/><stop offset='1' stop-color='" + өнгө2 + "'/></linearGradient></defs>" +    "<rect width='200' height='200' fill='url(#n)'/>" +    "<circle cx='100' cy='78' r='36' fill='white' opacity='0.35'/>" +    "<path d='M40 200 c0-36 28-58 60-58 s60 22 60 58 Z' fill='white' opacity='0.35'/>" +    "<text x='100' y='92' font-size='34' font-weight='bold' text-anchor='middle' fill='white' font-family='sans-serif'>" + эхний + "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// ---------- Зохиолчийн хүний зургууд (псевдо-санамсаргүй, нэрээс нь тогтвортой) ----------
// ---------- Зохиолчийн хүний зургууд ----------
// Монгол харагдахтай, мэргэжлийн хүмүүний хөрөг зургийн хураангуй цуглуулга (Pexels CDN,
// 200x200 crop). Зохиолч бүрийн нэрийн хэшээс тогтвортой псевдо-санамсаргүй зураг
// сонгогдоно — хуудас сунгах бүрт ижил зураг харагдана. Ачаалахгүй бол (офлайн) эргэж
// тайлбар (initials SVG) зурагт унах тул дэлгэц хэзээ ч хоосон харагдахгүй.
const ХҮНИЙ_ЗУРГИЙН_ДУГЛАА = [
  9466052,
  17049661,
  12390582,
  30680244,
  19571098,
  17049662,
  16010575,
  6408358,
  9466917,
  28560709,
  9466571,
  26834968,
  9467197,
  29031528,
  9467234,
  36717357,
  4324954,
  15272753,
  9466051,
  30807206,
  9466045,
  9247655,
  7845158,
  24424109,
  36292200,
  29078537,
  4348095
];
function хэшДэж(үг) {
  let h = 5381;
  const т = "хүн|" + String(үг || "");
  for (let i = 0; i < т.length; i++) h = ((h * 33) ^ т.charCodeAt(i)) >>> 0;
  return h;
}
// Зохиолч бүрийн хэвлэгдсэн бодит портрет (Wikimedia/Commons) — түлхүүр = зохиолчийн нэр
const ЗОХИОЛЧ_ЗУРГЫН_ГАЗАР = {
  "Бямбын Ринчен": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Rinchen.jpg",
  "Дашдоржийн Нацагдорж": "https://upload.wikimedia.org/wikipedia/commons/a/af/Natsagdorj.jpg",
  "Пауло Коэльо": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Paulo_Coelho_2007-04-09_001.jpg/960px-Paulo_Coelho_2007-04-09_001.jpg",
  "Антуан Сент Экзюпери": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Antoine_de_Saint-Euxpery_%281920%29.jpg/960px-Antoine_de_Saint-Euxpery_%281920%29.jpg",
  "Фёдор Достоевский": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Dostoevsky_140-190_for_collage.jpg/960px-Dostoevsky_140-190_for_collage.jpg",
  "Габриэль Маркес": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Gabriel_Garcia_Marquez.jpg",
  "Альбер Камю": "https://upload.wikimedia.org/wikipedia/commons/0/08/Albert_Camus%2C_gagnant_de_prix_Nobel%2C_portrait_en_buste%2C_pos%C3%A9_au_bureau%2C_faisant_face_%C3%A0_gauche%2C_cigarette_de_tabagisme.jpg",
  "Лев Толстой": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/L.N.Tolstoy_Prokudin-Gorsky.jpg/960px-L.N.Tolstoy_Prokudin-Gorsky.jpg",
  "Фрэнсис Фицжеральд": "https://upload.wikimedia.org/wikipedia/commons/5/5c/F_Scott_Fitzgerald_1921.jpg",
  "Харуки Мураками": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Conversatorio_Haruki_Murakami_%2810_de_12%29_%2843979960440%29_%28cropped%29.jpg/960px-Conversatorio_Haruki_Murakami_%2810_de_12%29_%2843979960440%29_%28cropped%29.jpg",
  "Мэтт Хейг": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Matt_Haig_at_the_2024_Edinburgh_International_Book_Festival.jpg/960px-Matt_Haig_at_the_2024_Edinburgh_International_Book_Festival.jpg",
  "Сомерсет Моэм": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Somerset_Maugham_%281934%29.jpg/960px-Somerset_Maugham_%281934%29.jpg",
  "Эрнест Хемингуэй": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Ernest_Hemingway_1923_passport_photo.jpg",
  "Жейн Остин": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Jane_Austen%2C_from_A_Memoir_of_Jane_Austen_%281870%29_-_Original_scan.png/960px-Jane_Austen%2C_from_A_Memoir_of_Jane_Austen_%281870%29_-_Original_scan.png",
  "Шарлотта Бронте": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Charlotte_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg/960px-Charlotte_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg",
  "Сономын Удвал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/%D0%A1._%D0%A3%D0%B4%D0%B2%D0%B0%D0%BB_%D0%B8_%D0%9A._%D0%A1%D0%B8%D0%BC%D0%BE%D0%BD%D0%BE%D0%B2.jpg/960px-%D0%A1._%D0%A3%D0%B4%D0%B2%D0%B0%D0%BB_%D0%B8_%D0%9A._%D0%A1%D0%B8%D0%BC%D0%BE%D0%BD%D0%BE%D0%B2.jpg",
  "Жамбын Пүрэв": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Purev.jpg/960px-Purev.jpg",
  "Батмөнхийн Сарантуяа": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Sing_%285956847365%29.jpg/960px-Sing_%285956847365%29.jpg",
  "Жак Уэтерфорд": "https://upload.wikimedia.org/wikipedia/commons/6/63/Jack_Weatherford_2022.jpg",
  "Питер Франкопан": "https://upload.wikimedia.org/wikipedia/commons/8/86/Peter_Frankopan.JPG",
  "Энтони Бивор": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Antony_Beevor_0003.jpg/960px-Antony_Beevor_0003.jpg",

  "Ричард Дэвидсон": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Richie-media_%282%29.jpg",
  "Фридрих Ницше": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Nietzsche1882.jpg/960px-Nietzsche1882.jpg",
  "Марк Аврелий": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Portrait_of_Marcus_Aurelius_in_the_Baths_of_Diocletian_%28Rome%29.jpg/960px-Portrait_of_Marcus_Aurelius_in_the_Baths_of_Diocletian_%28Rome%29.jpg",
  "Аристотель": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/960px-Aristotle_Altemps_Inv8575.jpg",
  "Платон": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Plato-Musei_Capitolini.jpg/960px-Plato-Musei_Capitolini.jpg",
  "Лао Цзы": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Zhang_Lu-Laozi_Riding_an_Ox.jpg",
  "Бенедикт Спиноза": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Spinoza.jpg/960px-Spinoza.jpg",
  "Эрих Фромм": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Erich_Fromm.jpg/960px-Erich_Fromm.jpg",
  "Виктор Франкл": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Viktor_Frankl2_%28cropped%29.jpg",
  "Далай Багш": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dalai_Lama_in_2012_01.jpg/960px-Dalai_Lama_in_2012_01.jpg",
  "Артур Шопенхауэр": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Arthur_Schopenhauer_Portrait_by_Ludwig_Sigismund_Ruhl_1815.jpeg/960px-Arthur_Schopenhauer_Portrait_by_Ludwig_Sigismund_Ruhl_1815.jpeg",
  "Иммануил Кант": "https://upload.wikimedia.org/wikipedia/commons/7/78/Immanuel_Kant.jpg",
  "Жан Поль Сартр": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Jean_Paul_Sartre_1965.jpg/960px-Jean_Paul_Sartre_1965.jpg",
  "Мартин Хайдеггер": "https://upload.wikimedia.org/wikipedia/commons/1/12/Freiburg%2C_Z%C3%A4hringen-_Jahnhalle%2C_Prof._Martin_Heidegger_w%C3%A4hrend_eines_Vortrags_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._023740f_%28cropped%29.jpeg",

  // --- Зохиолчийн зургийн засвар (2026-10): давхардсан сток зургийн оронд нийтлэгдсэн портрет эсвэл ялгаатай инициал зургийн локал файл хэрэглэх боллоо. Эх мэдээлэл: images/zohiolch/CREDITS.txt
  "Лодонгийн Түдэв": "images/zohiolch/lodongiin-tudev.png",
  "Рене Груссэ": "images/zohiolch/rene-grusse.jpg",
  "Мэри Беард": "images/zohiolch/meri-beard.jpg",
  "Мэттью Уолкер": "images/zohiolch/metryu-uolker.jpg",
  "Пүрэвийн Энхтуул": "images/zohiolch/h-f774909.jpg",
  "Шаравын Сүрэнжав": "images/zohiolch/h-m220453.jpg",
  "Цэрэнгийн Цэдэнжав": "images/zohiolch/h-m614810.jpg",
  "Доржийн Оюун": "images/zohiolch/h-f1239291.jpg",
  "Хашбаатарын Эрдэнэ": "images/zohiolch/h-m1222271.jpg",
  "Очирын Батсайхан": "images/zohiolch/h-r1300402.jpg",
  "Доржийн Өлзий": "images/zohiolch/h-m2379004.jpg",
  "Нямжавын Батбаяр": "images/zohiolch/h-m3760263.jpg",
  "Лувсангийн Жамсран": "images/zohiolch/h-m3777943.jpg",
  "Төмөрийн Урантуяа": "images/zohiolch/h-f415829.jpg",
  "Хасын Лувсанбалдан": "images/zohiolch/h-m1043471.jpg",
  "Сэндийн Дулам": "images/zohiolch/h-m1043474.jpg",
  "Батбаярын Баяр": "images/zohiolch/h-m1681010.jpg",
  "Эрдэнийн Сэнцаг": "images/zohiolch/h-m736716.jpg",
  "Төмөрийн Энх Амгалан": "images/zohiolch/h-m936119.jpg",
  "Батмөнхийн Энхбат": "images/zohiolch/h-m3785077.jpg",
  "Жамбын Цогт": "images/zohiolch/h-r697509.jpg",
  "Лувсангийн Оюун": "images/zohiolch/h-f733872.jpg",
  "Ваанчийн Халиун": "images/zohiolch/h-f712513.jpg",
  "Хашбаатарын Баатар": "images/zohiolch/h-r1516680.jpg",
  "Б. Болормаа": "images/zohiolch/h-f762020.jpg",
  "С. Энхжаргал": "images/zohiolch/h-f874158.jpg",
  "Т. Мөнхбат": "images/zohiolch/h-r837358.jpg",
  "Д. Батбаяр": "images/zohiolch/h-r1484794.jpg",
  "Жеймс Клир": "images/zohiolch/h-r2182970.jpg",
  "Батмөнхийн Оюунгэрэл": "images/zohiolch/h-f1587009.jpg",
  "Самбуугийн Цэрэн": "images/zohiolch/h-m91227.jpg",
  "Доржийн Номин": "images/zohiolch/h-f3763188.jpg",
  "Сүхбаатарын Саран": "images/zohiolch/h-f1130626.jpg"
};
function хүнЗураг(нэр) {
  const т = ЗОХИОЛЧ_ЗУРГЫН_ГАЗАР[String(нэр || "").trim()];
  if (т) return т;
  if (!ХҮНИЙ_ЗУРГИЙН_ДУГЛАА.length) return "";
  const d = ХҮНИЙ_ЗУРГИЙН_ДУГЛАА[хэшДэж(нэр) % ХҮНИЙ_ЗУРГИЙН_ДУГЛАА.length];
  return "https://images.pexels.com/photos/" + d + "/pexels-photo-" + d + ".jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop";
}
function хүнЗурагУна(el) {
  try {
    el.onerror = null;
    el.src = нүүрЗурах(el.getAttribute("data-author") || "", el.getAttribute("data-c1") || "#f8e2d0", el.getAttribute("data-c2") || "#b5502a");
  } catch (e) {}
}
window.хүнЗурагУна = хүнЗурагУна;
function зохиолчЗуранДүр(нэр, өнгө1, өнгө2, ангилал) {
  return '<img class="' + (ангилал || "zohiolch-zurag") + '" src="' + хүнЗураг(нэр) + '" alt="' + нэр + ' зохиолчийн зураг" loading="lazy" data-author="' + нэр + '" data-c1="' + (өнгө1 || "#f8e2d0") + '" data-c2="' + (өнгө2 || "#b5502a") + '" onerror="хүнЗурагУна(this)">';
}
// ---------- Номын бодит хавтас зургууд (Open Library-ийн нийтлэгдсэн хавтасууд) ----------
// Нэр бүр нь тухайн номын бодит нийтлэгдсэн хавтас руу чиглэсэн тогтмол URL.
// Сүлжээ алгаа бол зурагАлдаа() байгаа авто SVG хавтас бүтээгчийг ашиглана.
const НОМЫН_ХАВТАС_ГАЗАР = {
  "Алхимич": "https://covers.openlibrary.org/b/id/7414780-L.jpg?default=false",
  "Дэлхийн Хоёрдугаар Дайн": "https://covers.openlibrary.org/b/id/7239351-L.jpg?default=false",
  "Гүйлтийн Жаргал": "https://covers.openlibrary.org/b/id/7167416-L.jpg?default=false",
  "Зуун Жилийн Ганцаардал": "https://covers.openlibrary.org/b/id/15185412-L.jpg?default=false",
  "Шөнө Дундын Номын Сан": "https://covers.openlibrary.org/b/id/10313767-L.jpg?default=false",
  "Өвгөн Загасчин ба Тэнгис": "https://covers.openlibrary.org/b/id/463307-L.jpg?default=false",
  "Жейн Эйр": "https://covers.openlibrary.org/b/id/14751355-L.jpg?default=false",
  "Ах Дүү Карамазов": "https://covers.openlibrary.org/b/id/15215022-L.jpg?default=false",
  "Талын Эзэнт Гүрэн": "https://covers.openlibrary.org/b/id/7983638-L.jpg?default=false",
  "Бяцхан Хунтайж": "https://covers.openlibrary.org/b/id/15218419-L.jpg?default=false",
  "Харийн Хүн": "https://covers.openlibrary.org/b/id/4124418-L.jpg?default=false",
  "Дайн ба Энх": "https://covers.openlibrary.org/b/id/15111564-L.jpg?default=false",
  "Анна Каренина": "https://covers.openlibrary.org/b/id/7740257-L.jpg?default=false",
  "Хурц Ир": "https://covers.openlibrary.org/b/id/97505-L.jpg?default=false",
  "Төр Улс": "https://covers.openlibrary.org/b/id/8238864-L.jpg?default=false",
  "Зуршлын Хүч": "https://covers.openlibrary.org/b/id/12539702-L.jpg?default=false",
  "Хубилай Хаан": "https://covers.openlibrary.org/b/id/7153522-L.jpg?default=false",
  "Норвег Ой": "https://covers.openlibrary.org/b/id/14853522-L.jpg?default=false",
  "Гэмт Хэрэг ба Шийтгэл": "https://covers.openlibrary.org/b/id/14831464-L.jpg?default=false",
  "Их Гэтсби": "https://covers.openlibrary.org/b/id/13869870-L.jpg?default=false",
  "Кафка Эрэг Дээр": "https://covers.openlibrary.org/b/id/4982600-L.jpg?default=false",
  "Бардамнал ба Хайр": "https://covers.openlibrary.org/b/id/8094315-L.jpg?default=false",
  "Чингис Хаан": "https://covers.openlibrary.org/b/id/390818-L.jpg?default=false",
  "Торгоны Зам": "https://covers.openlibrary.org/b/id/8963642-L.jpg?default=false",
  "Ийм Ярьсан Заратустра": "https://covers.openlibrary.org/b/id/11161281-L.jpg?default=false",
  "Бясалгал": "https://covers.openlibrary.org/b/id/211529-L.jpg?default=false",
  "Дао Дэ Жин": "https://covers.openlibrary.org/b/id/662232-L.jpg?default=false",
  "Сизифийн Домог": "https://covers.openlibrary.org/b/id/12726570-L.jpg?default=false",
  "Ёс Зүйн Тухай": "https://covers.openlibrary.org/b/id/103390-L.jpg?default=false",
  "Амьдралын Утга Учир": "https://covers.openlibrary.org/b/id/11203708-L.jpg?default=false",
  "Сэтгэн Бодох Урлаг": "https://covers.openlibrary.org/b/id/1790208-L.jpg?default=false",
  "Ёс Суртахууны Тогтолцоо": "https://covers.openlibrary.org/b/id/350500-L.jpg?default=false",
  "Эрх Чөлөөний Зам": "https://covers.openlibrary.org/b/id/10643792-L.jpg?default=false",
  "Нойрны Шинжлэх Ухаан": "https://covers.openlibrary.org/b/id/8814155-L.jpg?default=false",
  "Эрч Хүчтэй Өглөө": "https://covers.openlibrary.org/b/id/8539416-L.jpg?default=false",
  "Брида": "https://covers.openlibrary.org/b/id/1051985-L.jpg?default=false",
  "Холера Цагийн Хайр": "https://covers.openlibrary.org/b/id/13517096-L.jpg?default=false",
  "Тахал": "https://covers.openlibrary.org/b/id/13151272-L.jpg?default=false",
  "Сүнсний Тухай": "https://covers.openlibrary.org/b/id/4327394-L.jpg?default=false",
  "Оршихуй ба Цаг Хугацаа": "https://covers.openlibrary.org/b/id/15221434-L.jpg?default=false",
  "Бясалгал ба Тархи": "https://covers.openlibrary.org/b/id/9253925-L.jpg?default=false",
  "Монголын Нууц Товчоо": "https://covers.openlibrary.org/b/id/13555127-L.jpg?default=false",
  "Салхи Элс Одод": "https://covers.openlibrary.org/b/id/967072-L.jpg?default=false",
  "Эртний Ромын Түүх": "https://covers.openlibrary.org/b/id/7418788-L.jpg?default=false",
  "Хүний Мөн Чанар": "https://covers.openlibrary.org/b/id/7144959-L.jpg?default=false",
  "Энх Тайвны Зам": "https://covers.openlibrary.org/b/id/6671211-L.jpg?default=false",
  "Их Монгол Улс": "https://covers.openlibrary.org/b/id/8352917-L.jpg?default=false",
};
// ---------- Сэдэвчилсэн бодит зурагтай хавтас (Wikimedia/Commons) ----------
// Эдгээр URL дээр runtime-д canvas-аар нэр бүхий хавтас бүтээгдэнэ (номХавтасЗурга).
// Сэдвийн бодит зургууд (Wikimedia Commons) — сэтгэл Гарч үлдэхээр сонгосон
const НОМЫН_ХАВТАС_ФОТО = {
  "Эрдэнийн Уул": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/SideriteBresil2.jpg/960px-SideriteBresil2.jpg",
  "Сэтгэлийн Толь": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Jokulsarlon_lake%2C_Iceland.jpg/960px-Jokulsarlon_lake%2C_Iceland.jpg",
  "Улаан Гэрэл": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/FREE_high_resolution_cars_stopped_at_red_light_at_night_creative_commons_attribution_%289368823742%29.jpg/960px-FREE_high_resolution_cars_stopped_at_red_light_at_night_creative_commons_attribution_%289368823742%29.jpg",
  "Хөх Тэнгэрийн Заяа": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Sunrise_of_sakazukigatake%2C_Vast_ocean_of_clouds%2C_%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%9B%83%E3%83%B6%E5%B2%B3%E9%9B%B2%E6%B5%B7%E3%80%814256361.JPG/960px-Sunrise_of_sakazukigatake%2C_Vast_ocean_of_clouds%2C_%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%9B%83%E3%83%B6%E5%B2%B3%E9%9B%B2%E6%B5%B7%E3%80%814256361.JPG",
  "Морьт Цэргийн Дууль": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Northern_Dynasties_Pottery_Horse_%26_Rider.jpg/960px-Northern_Dynasties_Pottery_Horse_%26_Rider.jpg",
  "Говийн Домог": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/KhongorynElsCamels.jpg/960px-KhongorynElsCamels.jpg",
  "Насны Намар": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Golden_autumn_-_panoramio_%281%29.jpg/960px-Golden_autumn_-_panoramio_%281%29.jpg",
  "Өглөөний Од": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Saturn%2C_Moon%2C_Venus_and_Mercury_at_dawn_-_10_Dec._2012.jpg/960px-Saturn%2C_Moon%2C_Venus_and_Mercury_at_dawn_-_10_Dec._2012.jpg",
  "Хээр Талын Дуун": "https://upload.wikimedia.org/wikipedia/commons/8/84/Wildflower_Meadow_-_geograph.org.uk_-_81827.jpg",
  "Зүрхний Чанад": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Rose_quartz_heart.JPG/960px-Rose_quartz_heart.JPG",
  "Мөнгөн Шөнө": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Contre-jour_photograph_of_an_island_with_constellation_of_clouds_taken_at_night_under_moonlight_in_Don_Det_Laos_HDR.jpg/960px-Contre-jour_photograph_of_an_island_with_constellation_of_clouds_taken_at_night_under_moonlight_in_Don_Det_Laos_HDR.jpg",
  "Алтан Намар": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/M%C3%BCnster%2C_Park_Sentmaring_--_2015_--_9923.jpg/960px-M%C3%BCnster%2C_Park_Sentmaring_--_2015_--_9923.jpg",
  "Хүмүүн Заяа": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Monarch_Butterfly_Danaus_plexippus_Purple_Coneflower_3008.jpg/960px-Monarch_Butterfly_Danaus_plexippus_Purple_Coneflower_3008.jpg",
  "Салхин Цэцэг": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Sunflowers_and_windmill_at_Cromer_-_geograph.org.uk_-_7283784.jpg/960px-Sunflowers_and_windmill_at_Cromer_-_geograph.org.uk_-_7283784.jpg",
  "Өвлийн Шувуу": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Winter_forest_in_Epirus.jpg/960px-Winter_forest_in_Epirus.jpg",
  "Манж Үеийн Монгол": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Qing_dynasty_and_Mongolia.jpg",
  "Ардын Хувьсгалын Түүх": "https://upload.wikimedia.org/wikipedia/commons/b/be/Stamp_Mongolia_1932_40m.jpg",
  "Зүүнгар Хаант Улс": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Map_of_the_Dzungar_Khanate%2C_in_1717.png/960px-Map_of_the_Dzungar_Khanate%2C_in_1717.png",
  "Монгол Бичиг Соёл": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Passport_issued_by_the_autonomous_Mongolian_Foreign_Yamen.png/960px-Passport_issued_by_the_autonomous_Mongolian_Foreign_Yamen.png",
  "Нүүдэлчдийн Соёл": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Steppe_Nomads_Eco_Camp.jpg/960px-Steppe_Nomads_Eco_Camp.jpg",
  "Монгол Хууль Ёс": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Close-up_of_Lady_Justice_statue_holding_scales%2C_symbolizing_justice_and_fairness.jpg/960px-Close-up_of_Lady_Justice_statue_holding_scales%2C_symbolizing_justice_and_fairness.jpg",
  "Дорнын Гүн Ухаан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/China_at_the_End_of_the_Shang_or_Yin_Dynasty%2C_ca_1110_BC.jpg/960px-China_at_the_End_of_the_Shang_or_Yin_Dynasty%2C_ca_1110_BC.jpg",
  "Буддын Гүн Ухаан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Multiple_rows_of_golden_statues_of_the_Buddha_seated_with_flowers%2C_at_Wat_Phou_Salao%2C_Pakse%2C_Laos.jpg/960px-Multiple_rows_of_golden_statues_of_the_Buddha_seated_with_flowers%2C_at_Wat_Phou_Salao%2C_Pakse%2C_Laos.jpg",
  "Өөрийгөө Таних Ухаан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Self-portrait_reflection_of_a_photographer_%28_A_S_M_Jobaer%29_in_a_window_pane.jpg/960px-Self-portrait_reflection_of_a_photographer_%28_A_S_M_Jobaer%29_in_a_window_pane.jpg",
  "Дотоод Амар Амгалан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Journey_through_Arabia_Petraea%2C_to_Mount_Sinai%2C_and_the_excavated_city_of_Petra%2C_the_edom_of_the_prophesis_%281836%29_%2814781388155%29.jpg/960px-Journey_through_Arabia_Petraea%2C_to_Mount_Sinai%2C_and_the_excavated_city_of_Petra%2C_the_edom_of_the_prophesis_%281836%29_%2814781388155%29.jpg",
  "Хүрд ба Орчлон": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/InOutPeaceProject%2C_Dharma_Wheel_at_The_Chinese_Buddhist_Temple%2C_Sarnath.jpg/960px-InOutPeaceProject%2C_Dharma_Wheel_at_The_Chinese_Buddhist_Temple%2C_Sarnath.jpg",
  "Эрүүл Биеийн Нууц": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/The_Stethoscope%2C_Peru.jpg/960px-The_Stethoscope%2C_Peru.jpg",
  "Зөв Хооллолт": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Food-salad-healthy-vegetables-1_%2823959011279%29.jpg/960px-Food-salad-healthy-vegetables-1_%2823959011279%29.jpg",
  "Өглөөний Дасгал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Misty_Morning_At_The_Back_Bay_%28183676299%29.jpeg/960px-Misty_Morning_At_The_Back_Bay_%28183676299%29.jpeg",
  "Биеийн Дархлаа": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/SEM_blood_cells.jpg/960px-SEM_blood_cells.jpg",
  "Зүрхээ Хайрлая": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Heart_frontally_PDA.jpg/960px-Heart_frontally_PDA.jpg",
  "Эмийн Ургамал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Lemon-906141.jpg/960px-Lemon-906141.jpg",
  "Монгол Уламжлалт Анагаах": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Chinese_Apothecary_Supplies_2-123114.JPG/960px-Chinese_Apothecary_Supplies_2-123114.JPG",
  "Иогийн Ид Шид": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Meditation_sitting_pose_siddhasana_yoga_Gloria.jpg/960px-Meditation_sitting_pose_siddhasana_yoga_Gloria.jpg",
  "Усны Ач Тус": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Water_Glass_%286579974749%29.jpg/960px-Water_Glass_%286579974749%29.jpg",
  "Цэвэр Агаар": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Inyo_Mountain_Wilderness.jpg/960px-Inyo_Mountain_Wilderness.jpg",
  "Хүүхдийн Эрүүл Мэнд": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Child_at_doctors_office_during_consultation_with_pediatrician_discussing_health_concerns_and_possible_treatments.jpg/960px-Child_at_doctors_office_during_consultation_with_pediatrician_discussing_health_concerns_and_possible_treatments.jpg",
  "Ахмадын Эрүүл Мэнд": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Senior-3336451_1920.jpg/960px-Senior-3336451_1920.jpg",
  "Нүдний Хараа": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/US_Navy_050211-N-8796S-026_Hospital_Corpsman_2nd_Class_Efrain_Agosto%2C_assigned_to_the_Military_Sealift_Command_%28MSC%29_hospital_ship_USNS_Mercy_%28T-AH_19%29_takes_measurements_from_a_patient%27s_eyes.jpg/960px-thumbnail.jpg",
  "Шүдний Арчилгаа": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Toothbrush%2C_Toothpaste%2C_Dental_Care_%28571741%29.jpg/960px-Toothbrush%2C_Toothpaste%2C_Dental_Care_%28571741%29.jpg",
  "Монгол Хэлний Дүрэм VII-XII": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Text-book_of_the_embryology_of_invertebrates._Vol._1%2C_1895_%28title_page%29.jpg/960px-Text-book_of_the_embryology_of_invertebrates._Vol._1%2C_1895_%28title_page%29.jpg",
  "Эх Найруулга Болон Эссэ": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Fountain_pen_writing_%28literacy%29.jpg/960px-Fountain_pen_writing_%28literacy%29.jpg",
  "Унших Бичгийн Аргачлал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Young_person_reading_a_book_in_a_cozy_library_surrounded_by_shelves_of_literature.jpg/960px-Young_person_reading_a_book_in_a_cozy_library_surrounded_by_shelves_of_literature.jpg",
  "Математикийн Бодлогын Цуглуулга": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Professor.PNG",
  "Геометр Хялбараар": "https://upload.wikimedia.org/wikipedia/commons/3/32/Geom_compass_ruler.png",
  "Тоо Бодох Арга": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg/960px-Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg",
  "Англи Хэлний 1000 Үг": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Compact_Oxford_English_Dictionary_2.jpg/960px-Compact_Oxford_English_Dictionary_2.jpg",
  "Англи Грамматик Алхам Алхамаар": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Flash_cards_for_language_learning.jpg/960px-Flash_cards_for_language_learning.jpg",
  "Газарзүйн Атлас Монгол": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/1794_Samuel_Dunn_Wall_Map_of_the_World_in_Hemispheres_-_Geographicus_-_World2-dunn-1794.jpg/960px-1794_Samuel_Dunn_Wall_Map_of_the_World_in_Hemispheres_-_Geographicus_-_World2-dunn-1794.jpg",
  "Физик Туршилтаар": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Radio_Frequency_%28RF%29_Laboratory_Apparatus_%2814531317469%29.jpg/960px-Radio_Frequency_%28RF%29_Laboratory_Apparatus_%2814531317469%29.jpg",
  "Хими Хялбараар": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/8_%C5%9Al%C4%85ski_Festiwal_Nauki%2C_MCK%2C_Katowice%2C%2C_09.12.2024%2C_1256.jpg/960px-8_%C5%9Al%C4%85ski_Festiwal_Nauki%2C_MCK%2C_Katowice%2C%2C_09.12.2024%2C_1256.jpg",
  "Манан Будан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Wooden_walkway_leading_to_a_hut_with_straw_roof_in_front_of_karst_mountains_with_mist%2C_at_sunrise%2C_Vang_Vieng%2C_Laos.jpg/960px-Wooden_walkway_leading_to_a_hut_with_straw_roof_in_front_of_karst_mountains_with_mist%2C_at_sunrise%2C_Vang_Vieng%2C_Laos.jpg",
  "Монгол Аман Зохиол": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/MONGOLS.jpg/960px-MONGOLS.jpg",
  "Эх Нутгийн Дуу": "https://upload.wikimedia.org/wikipedia/commons/9/95/Morin_Khuur%2C_Today%27s_North_Mongolian_Style.jpg",
  "Миний Нутаг Шүлгүүд": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Mongolia_ovoo_oboo.jpg/960px-Mongolia_ovoo_oboo.jpg",
  "Хүний Мөр": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Human_footprint.jpg/960px-Human_footprint.jpg",
  "Хөх Толбот Хүн": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Homme_avec_barbe%2C_portrait_fun%C3%A9raire%2C_Fayoum%2C_%C3%89gypte.jpg/960px-Homme_avec_barbe%2C_portrait_fun%C3%A9raire%2C_Fayoum%2C_%C3%89gypte.jpg",
  "Цаг Хугацааны Зөрчил": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Wooden_hourglass_3.jpg/960px-Wooden_hourglass_3.jpg",
  "Оюуны Түлхүүр II": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Old-books-on-the-open-access-shelves._Ataide_Municipal_Library%2C_Mapusa%2C_Goa%2C_India.jpg/960px-Old-books-on-the-open-access-shelves._Ataide_Municipal_Library%2C_Mapusa%2C_Goa%2C_India.jpg",
  "Эхийн Сэтгэл": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Giovanni_Bellini_Madonna_Willys.jpg/960px-Giovanni_Bellini_Madonna_Willys.jpg",
  "Их Эзэн Хаан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Genghis_Khan_Equestrian_Statue.jpg/960px-Genghis_Khan_Equestrian_Statue.jpg",
  "Тунгалаг Тамир": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Our_domestic_animals%2C_their_habits%2C_intelligence_and_usefulness%3B_%281907%29_%2814579501057%29.jpg/960px-Our_domestic_animals%2C_their_habits%2C_intelligence_and_usefulness%3B_%281907%29_%2814579501057%29.jpg",
  "Хүслийн Жим": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/DFC_2099_A_bustling_market_stall_piled_high_with_bright_green_grapes_and_other_fresh_fruit_as_a_vendor_hands_a_bag_to_a_customer_-_a_colorful_scene_of_everyday_produce_trade.jpg/960px-thumbnail.jpg",
  "Сарны Гэрэл": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Sun_and_moon_2_-_Full_moon_in_the_night_sky.jpg/960px-Sun_and_moon_2_-_Full_moon_in_the_night_sky.jpg",
  "Хайрын Дуулал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Couple_in_sunset.jpg/960px-Couple_in_sunset.jpg",
  "Богд Хаант Улс": "https://upload.wikimedia.org/wikipedia/commons/2/26/Sharav_bogd_khan.jpg",
  "Түрэгийн Чулуун Бичиг": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Kultigin_Monument_of_Orkhon_Inscriptions.jpeg/960px-Kultigin_Monument_of_Orkhon_Inscriptions.jpeg",
  "Уйгарын Хаант Улс": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Map_of_the_Uyghur_Khaganate.png/960px-Map_of_the_Uyghur_Khaganate.png",
  "Скифүүдийн Алт": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Costume_of_a_Scythian_princess_from_Ryzhanovka_%28Archaeological_Museum_in_Krak%C3%B3w%29.jpg/960px-Costume_of_a_Scythian_princess_from_Ryzhanovka_%28Archaeological_Museum_in_Krak%C3%B3w%29.jpg",
  "Египетийн Фараонууд": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Golden_mask_of_Tutankhamun.jpg/960px-Golden_mask_of_Tutankhamun.jpg",
  "Монгол Эзэнт Гүрний Уналт": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Expansion_of_the_Mongol_Empire_hu.png/960px-Expansion_of_the_Mongol_Empire_hu.png",
  "Алтан Орд": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Map_of_the_Golden_Horde_%28with_text%29.png/960px-Map_of_the_Golden_Horde_%28with_text%29.png",
  "Өөрийгөө Анагаах Ухаан": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Mixture_for_herbal_tea_02.jpg/960px-Mixture_for_herbal_tea_02.jpg",
  "Хөхөө Намжил": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Banded_Bay_Cuckoo_in_Ajodhya_Hills_July_2024_by_Tisha_Mukherjee_01.jpg/960px-Banded_Bay_Cuckoo_in_Ajodhya_Hills_July_2024_by_Tisha_Mukherjee_01.jpg",
  "Оюун Түлхүүр": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Medieval_key%2C_Rotary_casket_key_%28FindID_559251%29.jpg/960px-Medieval_key%2C_Rotary_casket_key_%28FindID_559251%29.jpg",
  "Талын Салхи": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Grass_Field._-_geograph.org.uk_-_346254.jpg",
  "Цагаан Шувууны Дуу": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/White_Pigeon_19-07-19_028.jpg/960px-White_Pigeon_19-07-19_028.jpg",
  "Монголчуудын Байлдааны Урлаг": "https://upload.wikimedia.org/wikipedia/commons/1/11/Cebdenjab.jpg",
  "Өгөөдэй Хааны Үе": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/YuanEmperorAlbumOgedeiPortrait.jpg/960px-YuanEmperorAlbumOgedeiPortrait.jpg",
  "Хорьдугаар Зууны Монгол": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/UB_downtown.jpg/960px-UB_downtown.jpg",
  "Ухаант Амьдрал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Tyto_alba_%28Scopoli%2C_1769%29.jpg/960px-Tyto_alba_%28Scopoli%2C_1769%29.jpg",
  "Мэргэн Үгсийн Чуулган": "https://upload.wikimedia.org/wikipedia/commons/4/42/Inkwell-with-Quill-Pen-and-Books_%284%29.jpg",
  "Сэтгэл Санааны Эрүүл Мэнд": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Figurine_of_a_Buddha_seated_in_a_lotus_position_on_a_throne%2C_Headless%2C_NUS_Museum_%28112041%29.jpg/960px-Figurine_of_a_Buddha_seated_in_a_lotus_position_on_a_throne%2C_Headless%2C_NUS_Museum_%28112041%29.jpg",
  "Стрессгүй Амьдрал": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Raked_gravel_as_flowing_water%2C_Japanese_garden_at_Kew_-_geograph.org.uk_-_2711289.jpg/960px-Raked_gravel_as_flowing_water%2C_Japanese_garden_at_Kew_-_geograph.org.uk_-_2711289.jpg",
  "Биологи Амьд Байгаль": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Microscope_-_school_laboratory_%281%29.jpg/500px-Microscope_-_school_laboratory_%281%29.jpg",
  "Алтан Гэрэгэ": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Honored_guest_with%2C_khata_%28ceremonial_white_scarf%29_and_tea_with_lid_at_Yartung_Festival_of_Mustang%2C_Nepal_on_18_August_2008_%28cropped%29.jpg/960px-Honored_guest_with%2C_khata_%28ceremonial_white_scarf%29_and_tea_with_lid_at_Yartung_Festival_of_Mustang%2C_Nepal_on_18_August_2008_%28cropped%29.jpg",
  "Хүннүгийн Түүх": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Warring_States_Xiongnu_Gold_Crown_-_b.jpg/960px-Warring_States_Xiongnu_Gold_Crown_-_b.jpg",
  "Миний Нутаг": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Mongolian_yurt_in_steppe.jpg/960px-Mongolian_yurt_in_steppe.jpg",
  "Алтан Гэрэлт Хөшөө": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Painted_Hills_Unit%2C_John_Day_Fossil_Beds_National_Monument%2C_Mitchell_-_DPLA_-_d1edf520a1c92c011f6a27cb9584b305.jpg/960px-Painted_Hills_Unit%2C_John_Day_Fossil_Beds_National_Monument%2C_Mitchell_-_DPLA_-_d1edf520a1c92c011f6a27cb9584b305.jpg"
};
// Canvas-аар бодит зурган дээр нэр/зохиолч бүхий хавтас бүтээнэ (data URL).
const хавтасМемо = new Map();
function номХавтасЗоно(зурагUrl, гарчиг, зохиолч, ангилал) {
  return new Promise(function (shineRes) {
    function дуусга(res) {
      shineRes(res);
    }
    // Мемо-ийн давтах эрэмблэхэд ачаалахгүй
    if (хавтасМемо.has(зурагUrl)) { дуусга(хавтасМемо.get(зурагUrl)); return; }
    function ачаалах(дар) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        try {
          const cv = document.createElement("canvas");
          cv.width = 540; cv.height = 780;
          const ctx = cv.getContext("2d");
          const т = 540 / 780;
          let sw, sh, sx, sy;
          if (img.width / img.height > т) { sh = img.height; sw = sh * т; sx = (img.width - sw) / 2; sy = 0; }
          else { sw = img.width; sh = sw / т; sx = 0; sy = (img.height - sh) / 2; }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 540, 780);
          ctx.fillStyle = "rgba(22,12,6,0.16)"; ctx.fillRect(0, 0, 540, 780);
          const grad = ctx.createLinearGradient(0, 350, 0, 780);
          grad.addColorStop(0, "rgba(24,12,6,0)");
          grad.addColorStop(1, "rgba(24,12,6,0.88)");
          ctx.fillStyle = grad; ctx.fillRect(0, 350, 540, 430);
          ctx.strokeStyle = "rgba(255,240,220,0.55)"; ctx.lineWidth = 3;
          ctx.strokeRect(16, 16, 508, 748);
          ctx.textAlign = "center";
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 42px Georgia, serif";
          const үг = String(гарчиг || "").split(/\s+/);
          const мөр = []; let одоо = "";
          for (const w of үг) {
            const тест = одоо ? одоо + " " + w : w;
            if (ctx.measureText(тест).width > 490 && одоо) { мөр.push(одоо); одоо = w; } else одоо = тест;
          }
          if (одоо) мөр.push(одоо);
          const од = 560;
          ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 6;
          мөр.slice(0, 4).forEach(function (m, ix) {
            ctx.fillText(m, 270, од - (мөр.length - 1 - ix) * 52);
          });
          ctx.shadowBlur = 0;
          if (зохиолч) {
            ctx.font = "26px Georgia, serif";
            ctx.fillStyle = "#f3e2c9";
            const а = String(зохиолч);
            const аМ = [а.slice(0, 28), а.slice(28, 56)].filter(Boolean);
            аМ.forEach(function (m, ix) { ctx.fillText(m, 270, 646 + ix * 34); });
          }
          if (ангилал) {
            ctx.font = "italic 20px Georgia, serif";
            ctx.fillStyle = "#e8bd90";
            ctx.fillText(String(ангилал).slice(0, 30), 270, 722);
          }
          const dat = cv.toDataURL("image/jpeg", 0.82);
          хавтасМемо.set(зурагUrl, dat);
          дуусга(dat);
        } catch (e) { дараагийнЧиглэл(); }
      };
      img.onerror = function () { дараагийнЧиглэл(); };
      img.src = зурагUrl;
    }
    function дараагийнЧиглэл() {
      if (дар < 3) setTimeout(function () { ачаалах(дар + 1); }, 4000);
      else дуусга(зурагUrl);
    }
    ачаалах(1);
  });
}

// Бүх̘ номд сэдэвчилсэн фото хавтасыг дүр болж хүлээн canvas бүхий хавтас бүтээж орлуулна.
async function хавтасФотоБэлтгэх() {
  try {
    if (typeof номнууд === "undefined" || !номнууд.length) return;
    for (const n of номнууд) {
      const t = String(n.title || "").trim();
      const бааз = НОМЫН_ХАВТАС_ФОТО[t.replace(/\s*II\s*$/, "")] || НОМЫН_ХАВТАС_ФОТО[t];
      if (!бааз) continue;
      if (typeof n.image !== "string" || n.image.indexOf(бааз) !== 0) continue;
      const dat = await номХавтасЗоно(бааз, t, n.author, n.category);
      if (dat === бааз) continue;
      n.image = dat;
      document.querySelectorAll("img[src=\"" + бааз + "\"]").forEach(function (el) {
        el.setAttribute("src", dat);
        el.removeAttribute("onerror");
      });
      await new Promise(function (r) { setTimeout(r, 350); });
    }
  } catch (e) { /* шийдүй */ }
}

if (document.readyState !== "loading") хавтасФотоБэлтгэх();
else document.addEventListener("DOMContentLoaded", function () { хавтасФотоБэлтгэх(); });


function номЗураг(гарчиг) {
  const к = String(гарчиг || "").trim();
  return НОМЫН_ХАВТАС_ГАЗАР[к] || НОМЫН_ХАВТАС_ФОТО[к] || НОМЫН_ХАВТАС_ГАЗАР[к.replace(/\s*II\s*$/, "")] || НОМЫН_ХАВТАС_ФОТО[к.replace(/\s*II\s*$/, "")] || "";
}
window.номЗураг = номЗураг;

function зурагАлдаа(el, ном) {
  try {
    el.onerror = null;
    if (ном) el.src = хавтасЗурах(ном.title, ном.author, ном.category, ном.өнгө1, ном.өнгө2, ном.id % 4);
  } catch (e) {
}}
window.зурагАлдаа = зурагАлдаа;
let номнууд = суурьНом.map((м, i) => {  const id = i + 1;  const с1 = (id * 7919) % 100 / 100;  const с2 = (id * 4799) % 100 / 100;  const с3 = (id * 3119) % 100 / 100;  const үнэ = 12000 + Math.round(с1 * 46) * 1000;  const он = id % 5 === 0 ? 2025 + (id % 2) : (2002 + Math.round(с2 * 23));  const хуудас = 140 + Math.round(с2 * 560) + (id % 7) * 12;  const жинГрамм = Math.round(хуудас * 1.35 + 60 + с3 * 80);  const үнэлгээТоо = Math.round((3.6 + с1 * 1.3 + (id % 3) * 0.1) * 10) / 10;  const үнэлгээ = үнэлгээТоо > 5 ? 5 : үнэлгээТоо;  const үлдэгдэл = 3 + Math.round(с3 * 35);  const борлуулалт = Math.round(с1 * 900 + с2 * 400 + (үнэлгээ - 3.5) * 300);  const өнгө = хавтасӨнгө[id % хавтасӨнгө.length];  const бодитОн = он > 2026 ? 2026 : он;  return {    id: id, uid: null,    title: м[0], author: м[1], price: үнэ, category: м[2], topic: м[3],    year: бодитОн, pages: хуудас, weight: жинГрамм + " гр",    size: хэмжээСонголт[id % хэмжээСонголт.length], language: "Монгол хэл",    age: насСонголт[id % насСонголт.length], rating: үнэлгээ, stock: үлдэгдэл, sales: борлуулалт,    өнгө1: өнгө[0], өнгө2: өнгө[1],    image: номЗураг(м[0]) || хавтасЗурах(м[0], м[1], м[2], өнгө[0], өнгө[1], id % 4),    short: "Энэ бол «" + м[0] + "» номын товч танилцуулга. " + м[1] + "-ийн бичсэн " + м[2].toLowerCase() + " төрлийн шилдэг бүтээл.",    description: "«" + м[0] + "» бол " + м[1] + "-ийн бичсэн, " + м[3].toLowerCase() + " сэдэвтэй, " + м[2].toLowerCase() + " төрлийн онцгой ном юм. Энэ номд амьдрал, хайр, ухаарал, түүхэн сургамжийг өгүүлсэн бөгөөд уншигчдад гүн сэтгэгдэл үлдээнэ. " + хуудас + " хуудастай, " + бодитОн + " онд хэвлэгдсэн. Монгол уншигчдад зориулсан орчуулга, найруулга сайтай, уншихад хялбар, сонирхолтой агуулгатай."  };});
(function зохиолчНөхөх() {  const тоо = {};  номнууд.forEach(n => тоо[n.author] = (тоо[n.author] || 0) + 1);  const ганц = Object.keys(тоо).filter(з => тоо[з] === 1);  const катЦикл = ["Уран зохиол","Түүх","Философи","Эрүүл мэнд"];  const сэдЦикл = ["Амьдрал","Түүх","Философи","Эрүүл мэнд","Өөрийгөө хөгжүүлэх","Сэтгэл зүй","Нийгэм","Хайр"];  ганц.forEach((з, к) => {    const эх = номнууд.find(n => n.author === з);    const id = номнууд.length + 1;    const кат = эх.category === "Ерөнхий боловсрол" ? "Ерөнхий боловсрол" : катЦикл[(id + к) % катЦикл.length];    const сэд = сэдЦикл[(id * 3 + к) % сэдЦикл.length];    const гарчиг = эх.title + " II";    const с1 = (id * 7919) % 100 / 100, с2 = (id * 4799) % 100 / 100, с3 = (id * 3119) % 100 / 100;    const үнэ = 12000 + Math.round(с1 * 46) * 1000;    const хуудас = 140 + Math.round(с2 * 560);    const өнгө = хавтасӨнгө[id % хавтасӨнгө.length];    номнууд.push({      id: id, uid: null, title: гарчиг, author: з, price: үнэ, category: кат, topic: сэд,      year: 2024 + (id % 3), pages: хуудас, weight: Math.round(хуудас * 1.35 + 60) + " гр",      size: хэмжээСонголт[id % хэмжээСонголт.length], language: "Монгол хэл",      age: насСонголт[id % насСонголт.length],      rating: Math.min(5, Math.round((3.8 + с1) * 10) / 10),      stock: 5 + Math.round(с3 * 20), sales: Math.round(с1 * 500 + 100),      өнгө1: өнгө[0], өнгө2: өнгө[1],      image: номЗураг(гарчиг) || хавтасЗурах(гарчиг, з, кат, өнгө[0], өнгө[1], id % 4),      short: "«" + гарчиг + "» — " + з + "-ийн хоёр дахь бүтээл, " + кат.toLowerCase() + " төрөл.",      description: "«" + гарчиг + "» бол " + з + "-ийн бичсэн хоёр дахь ном. " + кат.toLowerCase() + " төрөл, " + сэд.toLowerCase() + " сэдэвтэй."    });  });})();
// ---------- Админ номын сан ----------
function захиалгатУнших(түлхүүр, анхны) {
 try {
 const в = JSON.parse(localStorage.getItem(түлхүүр) || "");
 return в == null ? анхны : в;
 } catch (e) {
 return анхны;
 } }
function админБайгаа() {
 try {
 const н = JSON.parse(localStorage.getItem("nevtersen") || "null");
 return !!(н && н.role === "admin");
 } catch (e) {
 return false;
 } }
function нэвтэрсэнАвах() {
 try {
 return JSON.parse(localStorage.getItem("nevtersen") || "null");
 } catch (e) {
 return null;
 } }
// Нэвтэрсэн хэрэглэгчийн хувийн хадгалалтын түлхүүрийн эцэг (имэйл эсвэл guest)
function хэрэглэгчТүлхүүрАвах() {
  try {
    const нэв = нэвтэрсэнАвах();
    if (нэв && нэв.мэйл) return String(нэв.мэйл).trim().toLowerCase();
  } catch (e) {}
  return "guest";
}
// ---------- Зөвхөн нэвтэрсэн хэрэглэгчийн үйлдэл ----------
function нэвтрэхШаардлагатай() {
  мэдэгдэл("Энэ үйлдлийг хийхийн тулд эхлээд бүртгүүлж эсвэл нэвтэрч орно уу.");
  try { хуудасНээх("nevtreh"); } catch (e) {}
}
function нэвтэрсэнБайх() {
  if (!нэвтэрсэнАвах()) { нэвтрэхШаардлагатай(); return false; }
  return true;
}
window.нэвтэрсэнБайх = нэвтэрсэнБайх;
function захиалгатНомБүтээх(т, id) {
  const өнгө = хавтасӨнгө[id % хавтасӨнгө.length];
  return {
    id: id, uid: т.uid || null, title: т.title, author: т.author, price: Number(т.price) || 0, category: т.category, topic: т.topic || "Амьдрал",    year: Number(т.year) || 2025, pages: Number(т.pages) || 200, weight: Math.round((Number(т.pages) || 200) * 1.35 + 60) + " гр",    size: хэмжээСонголт[id % хэмжээСонголт.length], language: т.language || "Монгол хэл",    age: т.age || "Бүх нас", rating: 4.2, stock: Number(т.stock) || 0, sales: 50,    өнгө1: өнгө[0], өнгө2: өнгө[1],    image: т.image || номЗураг(т.title) || хавтасЗурах(т.title, т.author, т.category, өнгө[0], өнгө[1], id % 4),    short: "«" + т.title + "» — " + т.author + "-ийн бүтээл.",    description: т.desc || ("«" + т.title + "» бол " + т.author + "-ийн бичсэн, " + String(т.category).toLowerCase() + " төрлийн ном.")  };
}
function захиалгатАчаалах() {
  try {
    const зассан = захиалгатУнших("bookEdit", {});
    Object.keys(зассан).forEach(к => {      if (к === "nil" || к.charAt(0) === "c" || (к.length > 6 && isNaN(Number(к)))) return;      const н = номнууд.find(x => x.id === Number(к));      if (!н) return;      const з = зассан[к];      if (з.category) н.category = з.category;      if (з.author) н.author = з.author;      if (з.price != null) н.price = Number(з.price);      if (з.stock != null) н.stock = Number(з.stock);      н.image = номЗураг(н.title) || хавтасЗурах(н.title, н.author, н.category, н.өнгө1, н.өнгө2, н.id % 4);    });
    захиалгатУнших("customBooks", []).forEach(т => {      if (!т.title || !т.author) return;      const н = захиалгатНомБүтээх(т, номнууд.length + 1);      const зассан2 = захиалгатУнших("bookEdit", {});      const ев = (т.uid && зассан2[т.uid]) || зассан2["c" + н.id];      if (ев) {        if (ев.category) н.category = ев.category;        if (ев.author) н.author = ев.author;        if (ев.price != null) н.price = Number(ев.price);        if (ев.stock != null) н.stock = Number(ев.stock);        н.image = номЗураг(н.title) || хавтасЗурах(н.title, н.author, н.category, н.өнгө1, н.өнгө2, н.id % 4);      }      номнууд.push(н);    });
    const устгасан = захиалгатУнших("deletedIds", []).map(Number);
    for (let i = номнууд.length - 1; i >= 0; i--) {      if (устгасан.includes(номнууд[i].id)) номнууд.splice(i, 1);    }  } catch (e) {
}}
захиалгатАчаалах();
function номЖагсаалтСэргээх() {
  try {
 эхлэхЗурах();
 } catch (e) {
}  try {
 шүүжХайх();
 } catch (e) {
}  try {
 const нэв = нэвтэрсэнАвах();
 if (нэв) профайлЗурах();
 } catch (e) {
}  try {
 if (админБайгаа()) админЗурах();
 } catch (e) {
}  try {
 админДуртайЗурах();
 } catch (e) {
}}
function номУстгах(id) {
  if (!админБайгаа()) {
 мэдэгдэл("Зөвхөн админ устгаж болно.");
 return;
 }  id = Number(id);
  const н = window.НомАвах(id);
  const устгасан = захиалгатУнших("deletedIds", []);
  if (!устгасан.includes(id)) устгасан.push(id);
  try {
 localStorage.setItem("deletedIds", JSON.stringify(устгасан));
 } catch (e) {
}  try {
    let customs = захиалгатУнших("customBooks", []);
    customs = customs.filter(т => !(н && ((н.uid && т.uid === н.uid) || (т.title === н.title && т.author === н.author))));
    localStorage.setItem("customBooks", JSON.stringify(customs));
  } catch (e) {
}  const к = номнууд.findIndex(x => x.id === id);
  if (к >= 0) номнууд.splice(к, 1);
  try {
    if (захиалгатУнших("adminBest", null) === id) localStorage.setItem("adminBest", "null");
    localStorage.setItem("adminRec", JSON.stringify(захиалгатУнших("adminRec", []).filter(x => x !== id)));
  } catch (e) {
}  const м = document.getElementById("nomModal");
  if (м) м.classList.remove("нээлттэй");
  номЖагсаалтСэргээх();
  мэдэгдэл("Ном устгагдлаа" + (н ? ": «" + н.title + "»" : "."));
}
// ---------- Зохиолчдын танилцуулга ----------
const зохиолчТанилцуулга = {
"Чадраабалын Лодойдамба": "Монголын нэрт зохиолч. «Тунгалаг Тамир» романаараа алдаршсан, түүхэн сэдвээр олон бүтээл туурвисан.","Бямбын Ринчен": "Эрдэмтэн, зохиолч, орчуулагч. Монголын уран зохиол, хэл шинжлэлд үнэтэй хувь нэмэр оруулсан.","Дашдоржийн Нацагдорж": "Монголын орчин үеийн уран зохиолыг үндэслэгчдийн нэг. «Миний нутаг» шүлгээрээ алдартай.","Сэндэгийн Эрдэнэ": "Монголын алдарт зохиолч. Хүний сэтгэл зүйг нарийн дүрсэлсэн өгүүллэг, романаараа уншигчдын хайрыг хүлээсэн.","Лодонгийн Түдэв": "Зохиолч, сэтгүүлч. Нийгмийн сэдвээр гүн гүнзгий бүтээл туурвисан.","Пауло Коэльо": "Бразилын алдарт зохиолч. «Алхимич» ном нь дэлхий даяар 150 сая гаруй хувь борлогдсон.","Харуки Мураками": "Японы орчин үеийн нэрт зохиолч. Бодит ба зүүдний ертөнцийг хослуулсан өвөрмөц хэв маягаараа алдартай.","Лев Толстой": "Оросын суут зохиолч. «Дайн ба энх», «Анна Каренина» нь дэлхийн уран зохиолын оргил бүтээлд тооцогдоно.","Фёдор Достоевский": "Оросын нэрт зохиолч, сэтгэгч. Хүний сэтгэлийн гүн дүрслэлээрээ дэлхийд алдаршсан.","Альбер Камю": "Францын зохиолч, философич. Абсурд философийн гол төлөөлөгчдийн нэг.","Антуан Сент Экзюпери": "Францын нисгэгч, зохиолч. «Бяцхан хунтайж» нь дэлхийн хамгийн их орчуулагдсан номын нэг.","Габриэль Маркес": "Колумбын зохиолч. Ид шидийн реализм урсгалын үндэслэгчдийн нэг.","Эрнест Хемингуэй": "Америкийн зохиолч. Товч, хүчтэй хэв маягаараа дэлхийд алдартай.","Жейн Остин": "Английн нэрт эмэгтэй зохиолч. Нийгмийн ёс заншлыг шүүмжилсэн романаараа алдаршсан.","Шарлотта Бронте": "Английн нэрт зохиолч. «Жейн Эйр» романаараа дэлхийд танигдсан.","Фрэнсис Фицжеральд": "Америкийн зохиолч. «Их Гэтсби» нь хорьдугаар зууны сонгодог бүтээлд тооцогдоно.","Мэтт Хейг": "Английн орчин үеийн зохиолч. Амьдрал, итгэл найдварын сэдвээр бестселлер ном бичсэн.","Сомерсет Моэм": "Английн зохиолч, жүжгийн зохиолч. Хүний мөн чанарыг шүүмжлэн дүрсэлсэн бүтээлээрээ алдартай.","Жак Уэтерфорд": "Америкийн түүхч, антропологич. Чингис хаан судлалаараа дэлхийд танигдсан.","Шаравын Бира": "Монголын нэрт түүхч, эрдэмтэн. Монголын түүхийн судалгаанд үнэтэй хувь нэмэр оруулсан.","Фридрих Ницше": "Германы философич. Ёс зүй, соёлын шүүмжлэлээрээ философид гүн мөр үлдээсэн.","Марк Аврелий": "Ромын эзэн хаан, стоик философич. «Бясалгал» нь стоик ухааны сонгодог бүтээл.","Аристотель": "Эртний Грекийн эрдэмтэн. Логик, ёс зүй, байгалийн ухаанаар суурь бүтээл туурвисан.","Платон": "Эртний Грекийн суут философич. Сократын шавь, Академийг үндэслэгч.","Лао Цзы": "Эртний Хятадын сэтгэгч. Даоизм сургаалыг үндэслэгч, «Дао Дэ Жин»-ийн зохиолч.","Мартин Хайдеггер": "Германы философич. Оршихуйн философийн гол төлөөлөгчдийн нэг.","Бенедикт Спиноза": "Голландын философич. Ёс зүй, оюун ухааны эрх чөлөөний тухай сургаалаараа алдартай.","Артур Шопенхауэр": "Германы философич. Хүсэл эрмэлзэл, зовлонгийн философиороо алдартай.","Иммануил Кант": "Германы суут философич. Танин мэдэхүй, ёс зүйн онолоороо философийн түүхэнд эргэлт хийсэн.","Жан Поль Сартр": "Францын философич, зохиолч. Экзистенциализм урсгалын удирдагчдын нэг.","Эрих Фромм": "Сэтгэл судлаач, философич. Хайр, эрх чөлөөний сэтгэл зүйгээрээ алдартай.","Виктор Франкл": "Австрийн сэтгэл судлаач. Амьдралын утга учрын тухай сургаалаараа дэлхийд танигдсан.","Далай Багш": "Энх тайван, энэрлийн сургаалаараа дэлхийд хүндлэгдсэн оюун санааны удирдагч.","Жеймс Клир": "Америкийн зохиолч. Зуршил, өөрийгөө хөгжүүлэх сэдвээр бестселлер ном бичсэн.","Мэттью Уолкер": "Нойр судлалын эрдэмтэн. Нойрны шинжлэх ухааныг олон нийтэд таниулсан.","Питер Франкопан": "Английн түүхч. Торгоны зам, дэлхийн түүхийн шинэ үзлээрээ алдартай.","Энтони Бивор": "Английн цэргийн түүхч. Дэлхийн дайны түүхийн налсан бүтээлээрээ танигдсан.","Мэри Беард": "Английн эртний түүх судлаач. Ромын түүхийг олон нийтэд сонирхолтойгоор таниулсан.","Моррис Россаби": "Америкийн түүхч. Хубилай хаан, Монголын эзэнт гүрний судлалаараа алдартай.","Рене Груссэ": "Францын дорно дахины судлаач. Талын эзэнт гүрнүүдийн түүхээрээ алдаршсан.","Сэндийн Дулам": "Монголын соёл судлаач. Нүүдэлчдийн соёл, аман зохиолын судалгаагаараа танигдсан.","Жамбын Пүрэв": "Монголын нэрт зохиолч (1921–2011). Түүхэн роман, туульсын сэдвээр 4 ном.","Д. Батбаяр": "Монгол хэлний багш, арга зүйч. Ерөнхий боловсролын монгол хэл, найруулгын 3 ном бичсэн.","Б. Болормаа": "Математикийн багш. Бодлого, геометр, тоо бодох аргын 3 номын зохиолч.","С. Энхжаргал": "Англи хэлний багш. Vocabulary, Grammar, Атлас чиглэлийн 3 ном бичсэн.","Т. Мөнхбат": "Байгалийн ухааны багш. Физик, хими, биологийн туршилтын 3 номын зохиолч."};
window.зохиолчТанилцуулга = зохиолчТанилцуулга;
// ---------- Салбарууд ----------
function салбарЗураг(нэр, өнгө1, өнгө2) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>" +    "<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#9fc5e8'/><stop offset='1' stop-color='#e8f2fa'/></linearGradient>" +    "<linearGradient id='b' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='" + өнгө1 + "'/><stop offset='1' stop-color='" + өнгө2 + "'/></linearGradient></defs>" +    "<rect width='400' height='300' fill='url(#s)'/>" +    "<ellipse cx='200' cy='270' rx='150' ry='18' fill='black' opacity='0.12'/>" +    "<rect x='120' y='70' width='160' height='190' fill='url(#b)'/>" +    "<rect x='120' y='70' width='160' height='190' fill='none' stroke='white' stroke-width='3' opacity='0.5'/>" +    "<rect x='140' y='95' width='30' height='30' fill='white' opacity='0.9'/><rect x='180' y='95' width='30' height='30' fill='white' opacity='0.9'/><rect x='220' y='95' width='30' height='30' fill='white' opacity='0.9'/>" +    "<rect x='140' y='135' width='30' height='30' fill='white' opacity='0.9'/><rect x='180' y='135' width='30' height='30' fill='white' opacity='0.9'/><rect x='220' y='135' width='30' height='30' fill='white' opacity='0.9'/>" +    "<rect x='180' y='200' width='40' height='60' fill='#2b1f1a'/>" +    "<rect x='60' y='40' width='280' height='34' rx='8' fill='#2b1f1a' opacity='0.92'/>" +    "<text x='200' y='63' font-size='18' font-weight='bold' text-anchor='middle' fill='white' font-family='sans-serif'>" + нэр + "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// Салбар бүрийн бодит дэлгүүрийн зураг (Wikimedia/Commons)
const САЛБАР_ЗУРГЫН_ГАЗАР = {
  "ТӨВ САЛБАР": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Exterior_of_Avenue_Bookstore_Richmond_September_2024.jpg/960px-Exterior_of_Avenue_Bookstore_Richmond_September_2024.jpg",
  "МУБИС САЛБАР": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/National_University_of_Mongolia.jpg/960px-National_University_of_Mongolia.jpg",
  "УЛААНХУАРАН САЛБАР": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Mongolian_State_Department_Store%E2%80%99s_Escalator.jpg/960px-Mongolian_State_Department_Store%E2%80%99s_Escalator.jpg",
  "МИШЭЭЛ САЛБАР": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mentari_Bookstore_Puri.jpg/960px-Mentari_Bookstore_Puri.jpg"
};
function салбарЗурагУна(el) {
  try {
    el.onerror = null;
    const с = (салбарууд || []).find(function (v) { return v.нэр === el.getAttribute("data-n"); });
    if (с) el.src = салбарЗураг(с.нэр, с.өнгө1, с.өнгө2);
  } catch (e) {}
}
window.салбарЗурагУна = салбарЗурагУна;
const салбарууд = [{
 нэр:"ТӨВ САЛБАР", хаяг:"СБД 3-р хороо, Нарны зам дагуу, Монгол эм импекс зүүн талд", цаг:"09:00 - 20:00", утас:"89009851", мэйл:"info@nomiin-delguur.mn", код:"actors.drilling.cherubs", өнгө1:"#7a3b2e", өнгө2:"#e09a6c" }
,{
 нэр:"МУБИС САЛБАР", хаяг:"СБД 8-р хороо, Спортын төв ордны урд TIME төвийн 1 давхарт", цаг:"09:00 - 20:00", утас:"89009831", мэйл:"info@nomiin-delguur.mn", код:"snipped.quail.taskbar", өнгө1:"#1a2340", өнгө2:"#3a4a7a" }
,{
 нэр:"УЛААНХУАРАН САЛБАР", хаяг:"БЗД 16-р хороо, Улаанхуаран эцэс KAIDU MALL төвийн 2 давхарт", цаг:"11:00 - 20:00", утас:"89867722", мэйл:"info@nomiin-delguur.mn", код:"clan.aunts.weeknight", өнгө1:"#8a2a2a", өнгө2:"#e88a8a" }
,{
 нэр:"МИШЭЭЛ САЛБАР", хаяг:"ХУД 20-р хороо, Мишээл Экспо зүүн талд, LITTLE VENICE SHOPPING MALL 1 давхарт", цаг:"10:00 - 19:00", утас:"89867744", мэйл:"info@nomiin-delguur.mn", код:"jokers.choppers.angers", өнгө1:"#2b5d4f", өнгө2:"#7fc8a9" }
];
function салбарЗурах() {
  const эл = document.getElementById("salbarTor");
  if (!эл) return;
  эл.innerHTML = салбарууд.map(с =>    '<div class="salbar-kart"><img class="salbar-photo" src="' + (САЛБАР_ЗУРГЫН_ГАЗАР[с.нэр] || салбарЗураг(с.нэр, с.өнгө1, с.өнгө2)) + '" data-n="' + с.нэр + '" alt="' + с.нэр + ' дэлгүүрийн зураг" onerror="салбарЗурагУна(this)" loading="lazy">' +    '<div class="salbar-medee"><h3>' + с.нэр + '</h3><p>' + с.хаяг + '</p>' +    '<span class="salbar-tag">🕘 ' + с.цаг + '</span>' +    '<span class="salbar-tag">📞 ' + с.утас + '</span>' +    '<span class="salbar-tag">✉️ ' + с.мэйл + '</span>' +    '<span class="salbar-tag">📍 ' + с.код + '</span></div></div>'  ).join("");
  const тоо = document.getElementById("salbarToo");
  if (тоо) тоо.textContent = салбарууд.length + " салбар";
}
// ---------- Туслах текст ----------
const туслахТекст = {
"Хүргэлтийн мэдээлэл": "<h4>Захиалга баталгаажуулалт</h4><ul><li>Захиалга өгснөөс хойш 24 цагийн дотор төлбөрөө төлснөөр захиалга баталгаажих бөгөөд баталгаажсанаас хойш таны захиалгыг бэлтгэж эхэлнэ.</li><li>Улаанбаатар хотын хэрэглэгчдийн захиалгыг баталгаажуулснаас хойш ажлын 24-48 цагт багтан хүргэлт хийгдэнэ.</li><li>Орон нутгийн хэрэглэгчдийн захиалгыг баталгаажуулснаас хойш ажлын 24-48 цагт багтан хот хоорондын унаа болон Монгол шууданд хүргэж өгнө.</li><li>Захиалгыг ажлын 10:00-18:00 цагийн хооронд дарааллын дагуу хүргэнэ.</li></ul><h4>💳 Хүргэлтийн төлбөр</h4><ul><li>Хэдэн ширхэг бараа бүтээгдэхүүн захиалснаас үл хамааран нэг хаяг дээрх хүргэлт 6000₮-р хүргэгдэнэ.</li><li>80000₮-өөс дээш захиалгад Улаанбаатар хот дотор хүргэлт үнэгүй.</li><li>Орон нутгийн захиалагчид хот доторх хүргэлтийн 6000₮-с гадна тухайн орон нутгийн унааны болон шуудангийн зардлыг нэмж төлнө.</li></ul><h4>Хүргэлт хүлээн авах</h4><p>Хүргэлтийн ажилтан ирэхээс өмнө утсаар холбогдоно. Номыг шалгаж хүлээн авна уу.</p>","Номоо байршуулах": "<h4>Зохиолч, хэвлэлийн газарт</h4><p>Та өөрийн бичсэн ном, орчуулга болон хэвлэлийн бүтээгдэхүүнээ манай дэлгүүрт байршуулах боломжтой.</p><h4>Бүрдүүлэх материал</h4><p>Номын товч танилцуулга, зохиолчийн мэдээлэл, хэвлэлийн мэдээлэл болон үнийн саналыг info@nomiin-delguur.mn хаягаар илгээнэ үү.</p><h4>Хамтын ажиллагааны нөхцөл</h4><p>Борлуулалтын тайланг сар бүр гаргаж, тохирсон хувийн дагуу тооцоо хийнэ.</p>","Үйлчилгээний нөхцөл": "<h4 style='color:#c0392b;'>1. Ерөнхий заалт</h4><p>1.1. Энэхүү үйлчилгээний нөхцөл нь цахим дэлгүүрээр дамжуулан ном худалдан авах хэрэглэгчдэд хамаарна.</p><p>1.2. Бид үйлчилгээний нөхцөлийг сайжруулах зорилгоор алиаваа үед шинэчлэх эрхтэй.</p><h4 style='color:#c0392b;'>2. Бүртгэл ба нууцлал</h4><p>2.1. Захиалга хийхийн тулд хэрэглэгч үнэн зөв мэдээлэл оруулах шаардлагатай.</p><p>2.2. Хувийн мэдээллийг Нууцлалын Бодлогын дагуу хамгаална.</p><h4 style='color:#c0392b;'>3. Захиалга ба төлбөр</h4><p>3.1. Хэрэглэгч манай сайтаар дамжуулан худалдаанд буй бараа бүтээгдэхүүнүүдийг захиалах боломжтой.</p><p>3.2. Төлбөрийг банкны карт, QPay-ээр хүлээн авна.</p><p>3.3. Захиалга амжилттай баталгаажсаны дараа төлбөр буцаагдахгүй.</p><h4 style='color:#c0392b;'>4. Хүргэлт</h4><p>4.1. Захиалга баталгаажсанаас хойш 1-2 өдрийн дотор ажлын 10:00-18:00 цагийн хооронд хүргэнэ.</p><p>4.2. Хүргэлтийн төлбөр: Хот дотор 6000₮.</p><h4 style='color:#c0392b;'>5. Буцаалт ба солилцоо</h4><p>5.1. Номын чанарын асуудал гарсан тохиолдолд (1-7 хоног) дотор сольж болно.</p><p>5.2. Цахим ном буцаалтгүй.</p><h4 style='color:#c0392b;'>6. Оюуны өмчийн эрх</h4><p>6.1. Сайт дахь бүх контент, зураг, текст, логог хуулбарлахыг хориглоно.</p><h4 style='color:#c0392b;'>7. Хариуцлага</h4><p>7.1. Үйлчилгээний саатал, гуравдагч этгээдийн нөлөөллөөс үүдсэн хохирлыг бид хариуцахгүй.</p>","Буцаалт": "<h4>Буцаах нөхцөл</h4><p>Гэмтэлтэй, хэвлэлийн алдаатай болон буруу ирсэн номыг хүлээн авснаас хойш 7 хоногийн дотор үнэгүй сольж, буцаана.</p><h4>Буцаах алхам</h4><p>7000-0000 дугаарт залгаж захиалгын дугаараа хэлнэ үү.</p><h4>Мөнгө буцаах</h4><p>Төлбөрийг төлсөн хэлбэрээр нь 3-5 ажлын өдөрт багтаан буцаана.</p>","Төлбөр төлөх": "<h4>Төлбөрийн хэлбэрүүд</h4><p>Банкны картаар болон QPay-ээр төлж болно.</p><h4>Төлбөрийн аюулгүй байдал</h4><p>Картын бүрэн дугаар, CVV код манай системд хадгалагддаггүй.</p><h4>Төлбөрийн баталгаа</h4><p>Төлбөр хийгдсэний дараа захиалгын дугаар бүхий баталгаа илгээнэ.</p>","Түгээмэл асуулт": "<h4>Хүргэлт хэд хоногт ирдэг вэ?</h4><p>Улаанбаатар хотод 24 цагт, орон нутагт 2-4 хоногт хүргэнэ.</p><h4>Төлбөрийг яаж төлөх вэ?</h4><p>Банкны картаар болон QPay-ээр төлж болно.</p><h4>Номыг буцааж болох уу?</h4><p>Гэмтэлтэй болон буруу ирсэн номыг 7 хоногийн дотор үнэгүй сольж, буцаана.</p>","Номын мэдээ": "<h4>Шинэ номын мэдээ</h4><p>Сар бүр 10-20 шинэ ном манай дэлгүүрт нэмэгддэг.</p><h4>Онцлох цуглуулга</h4><p>Улирал бүр шилдэг борлуулалттай номоор онцлох цуглуулга гаргадаг.</p>","Бидний тухай": "<h4>Манай дэлгүүр</h4><p>Манай номын дэлгүүр нь уншигчдад чанартай, сонирхолтой, үнэ цэнтэй номыг нэг дороос хүргэх зорилготой.</p>","Нууцлалын бодлого": "<h4>Мэдээлэл цуглуулах</h4><p>Бид захиалга боловсруулах зорилгоор таны нэр, утас, и-мэйл, хүргэлтийн хаягийг цуглуулна.</p><h4>Мэдээлэл ашиглах</h4><p>Цуглуулсан мэдээллийг зөвхөн захиалга баталгаажуулах, хүргэлт зохион байгуулахад ашиглана.</p>","Холбоо барих": "<h4>Манай хаяг</h4><p>Улаанбаатар хот, Сүхбаатар дүүрэг, 3-р хороо, Номын гудамж. Ажлын цаг: өдөр бүр 09:00-21:00.</p>"};
// ---------- Төлөв ----------
let сүүлчийнХайлт = "";
let сүүлчийнАнгилал = "";
let сүүлчийнТөрөл = "";
let шуудХудалдахНом = null;
let шуудХудалдахКарт = null; // бэлгийн карт худалдаж авах горим (checkout модалд ашиглана)
let сагснаасХудалдах = false;
let previewНомId = null;
let previewХуудасИндекс = 0;
let spotИндекс = 0;
let промоИндекс = 0;
let bsИндекс = 0;
let bsЖагс = [];
let ишлэлИндекс = 0;
// ---------- Тохиргоо (хэрэглэгч) ----------
const DEFAULT_SETTINGS = {
 theme:"гэрэл", accent:"улбар", font:"дунд", grid:"хэвийн", anim:true, lang:"mn", payDefault:"Банкны картаар төлөх", banner:true, bannerSpeed:4, medegdel:true, orderNotify:true, rentRemind:true, ishlel:true, pageSize:300, colors:{
 c1:"#e8935a", c2:"#d96a7f", bg:"#fff9f3", tx:"#4a2c1a" } };
const ACCENT_PRESETS = {
  "улбар":  {
 a1:"#e8935a", a2:"#d96a7f", soft:"rgba(217,106,127,.35)", ink:"#c2410c" },  "улаан":  {
 a1:"#9e2b25", a2:"#d23c30", soft:"rgba(210,60,48,.38)", ink:"#a93226" },  "ногоон": {
 a1:"#14663e", a2:"#2a8f57", soft:"rgba(35,130,80,.38)", ink:"#14663e" },  "цэнхэр": {
 a1:"#235683", a2:"#3574b5", soft:"rgba(53,116,181,.38)", ink:"#235683" },  "ягаан":  {
 a1:"#752d89", a2:"#a34d9e", soft:"rgba(163,77,158,.38)", ink:"#752d89" }};
function hexRgb(hex) {
  hex = String(hex || "").replace("#", "");
  if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return null;
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}
function hexБараан(hex, хувь) {
  const rgb = hexRgb(hex);
  if (!rgb) return hex;
  return "#" + rgb.map(v => Math.round(v * (1 - хувь)).toString(16).padStart(2, "0")).join("");
}
function өнгөГэрэл(hex) {
  const rgb = hexRgb(hex);
  if (!rgb) return 1;
  const f = c => {
 c /= 255;
 return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
 };
  return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
}
function тохиргооАвах() {
  try {
    const у = JSON.parse(localStorage.getItem("тохиргоо") || "{}");
    const н = Object.assign({}, DEFAULT_SETTINGS, у);
// Хуучин төлбөрийн хэлбэрүүдийг шинэ 2 сонголт руу шилжүүлэх    
if (н.payDefault !== "Банкны картаар төлөх" && н.payDefault !== "QPay-ээр төлөх") н.payDefault = DEFAULT_SETTINGS.payDefault;
    н.colors = Object.assign({}, DEFAULT_SETTINGS.colors, у.colors || {});
    н.pageSize = Number(н.pageSize) || DEFAULT_SETTINGS.pageSize;
    н.bannerSpeed = Number(н.bannerSpeed) || DEFAULT_SETTINGS.bannerSpeed;
    return н;
  } catch (e) {
 return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
 }}
function тохиргооЦуглуулах() {
  const в = id => {
 const e = document.getElementById(id);
 return e ? e.value : undefined;
 };
  const ч = id => {
 const e = document.getElementById(id);
 return e ? e.checked : undefined;
 };
  const т = тохиргооАвах();
  if (в("tohirgooTheme") !== undefined) т.theme = в("tohirgooTheme");
  if (в("tohirgooAccent") !== undefined) т.accent = в("tohirgooAccent");
  if (в("colorAcc1") !== undefined) т.colors.c1 = в("colorAcc1");
  if (в("colorAcc2") !== undefined) т.colors.c2 = в("colorAcc2");
  if (в("colorBg") !== undefined) т.colors.bg = в("colorBg");
  if (в("colorTx") !== undefined) т.colors.tx = в("colorTx");
  if (в("tohirgooFont") !== undefined) т.font = в("tohirgooFont");
  if (в("tohirgooGrid") !== undefined) т.grid = в("tohirgooGrid");
  if (ч("tohirgooAnim") !== undefined) т.anim = ч("tohirgooAnim");
  if (в("tohirgooLang") !== undefined) т.lang = в("tohirgooLang");
  if (в("tolborDefault") !== undefined) т.payDefault = в("tolborDefault");
  if (ч("tohirgooBanner") !== undefined) т.banner = ч("tohirgooBanner");
  if (в("tohirgooBannerSpeed") !== undefined) т.bannerSpeed = Number(в("tohirgooBannerSpeed")) || 4;
  if (ч("tohirgooMedegdel") !== undefined) т.medegdel = ч("tohirgooMedegdel");
  if (ч("tohirgooOrderNotify") !== undefined) т.orderNotify = ч("tohirgooOrderNotify");
  if (ч("tohirgooRentRemind") !== undefined) т.rentRemind = ч("tohirgooRentRemind");
  if (ч("tohirgooIshlel") !== undefined) т.ishlel = ч("tohirgooIshlel");
  if (в("tohirgooPageSize") !== undefined) т.pageSize = Number(в("tohirgooPageSize")) || 300;
  return т;
}
function тохиргооХадгалахШууд(мэдээ) {
  const т = тохиргооЦуглуулах();
  try {
 localStorage.setItem("тохиргоо", JSON.stringify(т));
 } catch (e) {
}  тохиргооХэрэглэх();
  if (мэдээ) мэдэгдэл("Тохиргоо хадгалагдлаа ✓");
  return т;
}
const I18N = {
  "Нүүр":["Нүүр","Home"], "Ном":["Ном","Books"], "Ангилал":["Ангилал","Categories"],  "Зохиолчид":["Зохиолчид","Authors"], "Сэдэв":["Сэдэв","Topics"], "Санал болгох":["Санал болгох","Recommended"],  "Шилдэг":["Шилдэг","Bestsellers"], "Салбар":["Салбар","Stores"], "Бэлгийн карт":["Бэлгийн карт","Gift card"],  "Холбоо барих":["Холбоо барих","Contact"],  "Сагс":["Сагс","Cart"], "Профайл":["Профайл","Profile"], "Тохиргоо":["Тохиргоо","Settings"]};
function хэлШинэчлэх(хэл) {
  document.querySelectorAll("#tses a").forEach(а => {    const бай = а.querySelector(".nav-txt") || а;    if (!бай.dataset.mn) бай.dataset.mn = бай.textContent.trim();    const мн = бай.dataset.mn;    бай.textContent = (хэл === "en" && I18N[мн]) ? I18N[мн][1] : мн;  });
}
function өнгөТусгах(т) {
  const root = document.documentElement;
  const preset = ACCENT_PRESETS[т.accent] || ACCENT_PRESETS["улбар"];
  let a1 = preset.a1, a2 = preset.a2, soft = preset.soft, ink = preset.ink;
  if (т.accent === "custom") {
    a1 = (т.colors && т.colors.c1) || preset.a1;
    a2 = (т.colors && т.colors.c2) || preset.a2;
    const r1 = hexRgb(a1) || [232, 147, 90], r2 = hexRgb(a2) || [217, 106, 127];
    soft = "rgba(" + r2[0] + "," + r2[1] + "," + r2[2] + ",.35)";
    ink = hexБараан(a2, 0.3);
  }  let btnText = "#ffffff";
  const гэрэл = өнгөГэрэл(a2);
  if (гэрэл > 0.35) btnText = "#2e1c0e";
  try {
    root.style.setProperty("--acc1", a1);
    root.style.setProperty("--acc2", a2);
    root.style.setProperty("--acc-soft", soft);
    root.style.setProperty("--acc-ink", ink);
    root.style.setProperty("--btn-text", btnText);
    root.style.setProperty("--site-bg", (т.colors && т.colors.bg) || "#fff9f3");
    root.style.setProperty("--site-text", (т.colors && т.colors.tx) || "#4a2c1a");
  } catch (e) {
}}
function тохиргооХэрэглэх() {
  const т = тохиргооАвах();
  let dark = т.theme === "бараан";
  if (т.theme === "авто") {
 const h = new Date().getHours();
 dark = (h < 7 || h >= 19);
 }  document.body.classList.toggle("бараан", dark);
  document.body.classList.toggle("үсэг-жижиг", т.font === "жижиг");
  document.body.classList.toggle("үсэг-том", т.font === "том");
  document.body.classList.toggle("grid-nyagt", т.grid === "нягт");
  document.body.classList.toggle("grid-siyreg", т.grid === "сийрэг");
  document.body.classList.toggle("anim-gui", !т.anim);
  document.body.setAttribute("data-accent", т.accent || "улбар");
  try {
 өнгөТусгах(т);
 } catch (e) {
}  const set = (id, v) => {
 const e = document.getElementById(id);
 if (e && e.value !== String(v)) e.value = String(v);
 };
  const setC = (id, v) => {
 const e = document.getElementById(id);
 if (e) e.checked = !!v;
 };
  set("tohirgooTheme", т.theme);
 set("tohirgooAccent", т.accent);
 set("tohirgooFont", т.font);
 set("tohirgooGrid", т.grid);
  set("tohirgooLang", т.lang);
 set("tolborDefault", т.payDefault);
  set("colorAcc1", (т.colors || {}).c1);
 set("colorAcc2", (т.colors || {}).c2);
  set("colorBg", (т.colors || {}).bg);
 set("colorTx", (т.colors || {}).tx);
  setC("tohirgooBanner", т.banner);
 setC("tohirgooMedegdel", т.medegdel);
 setC("tohirgooAnim", т.anim);
  set("tohirgooBannerSpeed", т.bannerSpeed);
 set("tohirgooPageSize", String(т.pageSize));
  setC("tohirgooOrderNotify", т.orderNotify);
 setC("tohirgooRentRemind", т.rentRemind !== false);
 setC("tohirgooIshlel", т.ishlel);
  const th = document.getElementById("tolborHelber");
 if (th) th.value = т.payDefault;
  хэлШинэчлэх(т.lang);
  try {
 хэрэглэгчRentalТовч();
 } catch (e) {
}  try {
 хүргэлтМэдээлэлШинэчлэх();
 } catch (e) {
}  const st = document.getElementById("tohirgooStats");
  if (st) {
    let ord = 0;
 try { const бүхОр = JSON.parse(localStorage.getItem("zahialga") || "[]"); const нэвОр = нэвтэрсэнАвах(); ord = (нэвОр && нэвОр.role === "admin") ? бүхОр.length : бүхОр.filter(з => !!нэвОр.мэйл && (з.мэйл === нэвОр.мэйл || (з.аккаунтМэйл && з.аккаунтМэйл === нэвОр.мэйл))).length; } catch (e) {}    let ren = 0;
 try { ren = түрээсАвах().length; } catch (e) {}    st.textContent = "Сагс: " + сагсАвах().reduce((с, м) => с + (Number(м.тоо) || 0), 0) + " • Захиалга: " + ord + " • Түрээс: " + ren + " • Бэлгийн карт: " + мөнгөТооцоо(бэлэгҮлдэгдэл());
  }  const sb = document.getElementById("storageBar");
  const sx = document.getElementById("storageText");
  if (sb || sx) {
    let bytes = 0;
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); bytes += (localStorage.getItem(k) || "").length * 2; } } catch (e) {}    const kb = bytes / 1024;
    const хувь = Math.min(100, Math.round(kb / 5120 * 100));
    if (sb) sb.style.width = хувь + "%";
    if (sx) sx.textContent = "Хадгалалт: ~" + kb.toFixed(1) + " KB (" + хувь + "% / ~5MB)";
  }  const tu = document.getElementById("tohirgooUser");
  if (tu) {
    const нэв = нэвтэрсэнАвах();
    tu.textContent = нэв ? ("Нэвтэрсэн: " + (нэв.role === "admin" ? "Админ" : нэв.ner) + " (" + (нэв.мэйл || "") + ")") : "Нэвтрээгүй — Нэвтрэх хуудаснаас нэвтэрнэ үү.";
  }}
// ---------- Онцлох / урамшуулал ----------
function долооХоногДугаар(d) {
  d = d || new Date();
  const jan1 = new Date(d.getFullYear(), 0, 1);
  return Math.ceil((((d - jan1) / 86400000) + jan1.getDay() + 1) / 7);
}
function mondayHurtel() {
 const n = new Date();
 const day = (n.getDay() + 6) % 7;
 return 6 - day;
 }
const ОНЦЛОХ_ЗОХИОЛЧ = [{
 нэр:"Ж. Пүрэв (1921–2011)", дэд:"Монголын нэрт зохиолч • Түүхийн роман • 4 ном", ишлэл:"“Сайр шандын усыг Шанагаар шавхаж барахгүй...”", түлхүүр:"Пүрэв" }
,{
 нэр:"Ч. Лодойдамба", дэд:"Тунгалаг Тамир • Манан Будан • 2 ном", ишлэл:"“Тамирын ус тунгалаг шиг, хүний сэтгэл тунгалаг байх ёстой.”", түлхүүр:"Лодойдамба" }
,{
 нэр:"Д. Нацагдорж", дэд:"Миний нутаг • Эх нутгийн дуу • 3 ном", ишлэл:"“Өндөр тэнгэрт хөхөмдөж, өргөн талд нь сүмбэрлэж...”", түлхүүр:"Нацагдорж" }
,{
 нэр:"Пауло Коэльо", дэд:"Алхимич • Брида • 2 ном", ишлэл:"“Чи ямар нэг зүйлийг чин сэтгэлээсээ хүсэхэд орчлон ертөнц туслахаар хуйлардаг.”", түлхүүр:"Коэльо" }
,{
 нэр:"С. Эрдэнэ", дэд:"Хөхөө Намжил • Хүний мөр • 3 ном", ишлэл:"“Хүн хүнийг хайрлах сэтгэл хамгийн агуу хүч.”", түлхүүр:"Эрдэнэ" }
,{
 нэр:"Д. Батбаяр", дэд:"Ерөнхий боловсрол • Монгол хэл • 3 ном", ишлэл:"“Үгийг зөв хэрэглэх нь бодлоо зөв илэрхийлэх эхлэл.”", түлхүүр:"Батбаяр" }
,{
 нэр:"Б. Болормаа", дэд:"Ерөнхий боловсрол • Математик • 3 ном", ишлэл:"“Бодлого бүр жижиг ялалт, давталт бүр том амжилт.”", түлхүүр:"Болормаа" }
,{
 нэр:"Ф. Достоевский", дэд:"Гэмт хэрэг ба шийтгэл • Карамазов • 2 ном", ишлэл:"“Гоё сайхан дэлхийг аварна.”", түлхүүр:"Достоевский" }
];
function өдрийнДугаар() {
 const n = new Date();
 const s = new Date(n.getFullYear(), 0, 0);
 return Math.floor((n - s) / 86400000);
 }
const ПРОМО_Жагсаалт = [{
 гарчиг:"ЕРӨНХИЙ БОЛОВСРОЛЫН НОМ", дэд:"8+ / 12+ нас, сурагчдад • Дарахад ангилал нээгдэнэ", cat:"Ерөнхий боловсрол" }
,{
 гарчиг:"80000₮-ООС ДЭЭШ ХҮРГЭЛТ ҮНЭГҮЙ", дэд:"Улаанбаатар хот дотор • Дарахад хүргэлт нээгдэнэ", medee:"Хүргэлтийн мэдээлэл" }
,{
 гарчиг:"БЭЛГИЙН КАРТ -10% ХҮРТЭЛ", дэд:"NOM-10, BELEG-5000 кодыг идэвхжүүл • Дарахад бэлгийн карт нээгдэнэ", page:"beleg" }
];
function шилдэгДолооХоногЗурах() {
  let шилдэг = [...номнууд].sort((a, b) => b.sales - a.sales).slice(0, 12);
  const админБест = window.НомАвах(захиалгатУнших("adminBest", null));
  const w = долооХоногДугаар();
  if (админБест) {
 шилдэг = [админБест, ...шилдэг.filter(n => n.id !== админБест.id)].slice(0, 12);
 bsИндекс = 0;
 }  else bsИндекс = шилдэг.length ? w % шилдэг.length : 0;
  bsЖагс = шилдэг;
  bsШинэчлэх();
  const wt = document.getElementById("bsWeek");
  if (wt) wt.textContent = админБест ? "Админы онцолсон сонголт" : w + "-р долоо хоногийн сонголт";
  const tm = document.getElementById("bsTimer");
  if (tm) tm.textContent = "Шинэчлэгдэхэд " + mondayHurtel() + " өдөр үлдлээ • Дараа 7 хоногт өөр ном гарна";
}
function bsШинэчлэх() {
  const bs = bsЖагс[bsИндекс];
 if (!bs) return;
  const img = document.getElementById("bsImg");
  if (img) {
 img.src = bs.image;
 img.alt = bs.title;
 img.style.cursor = "pointer";
 img.onclick = () => дэлгэрэнгүйНээх(bs.id);
 }  const t = document.getElementById("bsTitle");
 if (t) t.textContent = bs.title + " — " + bs.author;
  const p = document.getElementById("bsPrice");
 if (p) p.textContent = мөнгөТооцоо(bs.price);
  const b = document.getElementById("bsBuy");
  if (b) {
    if (админБайгаа()) { b.style.display = "none"; b.onclick = null; }    else { b.style.display = ""; b.onclick = (э) => { э.stopPropagation(); сагсандНэмэх(bs.id); }; }  }  const dots = document.getElementById("bsDots");
  if (dots) dots.innerHTML = bsЖагс.slice(0, 5).map((н, к) => '<button type="button" data-bs="' + к + '" class="' + (к === bsИндекс ? "идэвхтэй" : "") + '" aria-label="ном ' + (к + 1) + '"></button>').join("");
}
function зохиолчДолооХоногЗурах() {
 spotИндекс = өдрийнДугаар() % ОНЦЛОХ_ЗОХИОЛЧ.length;
 spotШинэчлэх();
 }
function spotШинэчлэх() {
  const з = ОНЦЛОХ_ЗОХИОЛЧ[spotИндекс % ОНЦЛОХ_ЗОХИОЛЧ.length];
  if (!з) return;
  const w = долооХоногДугаар();
  const n = document.getElementById("spotName");
 if (n) n.textContent = з.нэр;
  const s = document.getElementById("spotSub");
 if (s) s.textContent = з.дэд;
  const q = document.getElementById("spotQuote");
 if (q) q.textContent = з.ишлэл;
  const wk = document.getElementById("spotWeek");
 if (wk) wk.textContent = w + "-р долоо хоног • Өдөр бүр өөр зохиолч (" + (spotИндекс + 1) + "/" + ОНЦЛОХ_ЗОХИОЛЧ.length + ")";
  const номынЖагс = номнууд.filter(x => x.author.includes(з.түлхүүр));
  const эхний = номынЖагс[0] || номнууд[32];
  const si = document.getElementById("spotImg");
  if (si && эхний) {
 si.src = хүнЗураг(эхний.author);
 si.alt = эхний.author + " зохиолчийн хөрөг";
 si.onerror = () => { try { si.onerror = null; si.src = нүүрЗурах(эхний.author, эхний.өнгө1, эхний.өнгө2); } catch (e) {} };
 si.style.cursor = "pointer";
 si.onclick = () => зохиолчНээх(эхний.author);
 }  const bk = document.getElementById("spotBook");
  if (bk && эхний) {
 bk.src = эхний.image;
 bk.alt = эхний.title;
 bk.style.cursor = "pointer";
 bk.onclick = () => дэлгэрэнгүйНээх(эхний.id);
 }  const dots = document.getElementById("spotDots");
  if (dots) dots.innerHTML = ОНЦЛОХ_ЗОХИОЛЧ.map((а, к) => '<button type="button" data-spot="' + к + '" class="' + (к === spotИндекс ? "идэвхтэй" : "") + '" aria-label="' + а.нэр + '"></button>').join("");
  const btn = document.getElementById("spotBtn");
  if (btn) btn.onclick = () => {
 const inp = document.getElementById("zohiolchHailt");
 if (inp) inp.value = з.түлхүүр;
 зохиолчЗурах(з.түлхүүр);
 хуудасНээх("zohiolch");
 };
}
function промоШинэчлэх() {
  const п = ПРОМО_Жагсаалт[промоИндекс % ПРОМО_Жагсаалт.length];
  if (!п) return;
  const t = document.getElementById("promoText");
 if (t) t.textContent = п.гарчиг;
  const s = document.getElementById("promoSub");
 if (s) s.textContent = п.дэд;
}
// ---------- Бэлгийн карт ----------
const БЕЛЕГ_КОД = (() => {
  // Бэлгийн кодын цуглуулгыг localStorage ("belgiinKodnud") дээр админ удирдана:
  // админ тохиргооноос шинэ код үүсгэх / устгах боломжтой.
  try {
    const с = JSON.parse(localStorage.getItem("belgiinKodnud") || "null");
    if (с && typeof с === "object" && !Array.isArray(с)) return с;
  } catch (e) {}
  const анхны = {
    "NOM-10":{төрөл:"хувь", дүн:10}, "STUDENT-15":{төрөл:"хувь", дүн:15},
    "BELEG-5000":{төрөл:"мөнгө", дүн:5000}, "BELEG-10000":{төрөл:"мөнгө", дүн:10000} };
  try { localStorage.setItem("belgiinKodnud", JSON.stringify(анхны)); } catch (e) {}
  return анхны;
})();
function белэгКодШинэчлэх() {
  let с = null;
  try { с = JSON.parse(localStorage.getItem("belgiinKodnud") || "null"); } catch (e) { return; }
  if (!с || typeof с !== "object" || Array.isArray(с)) return;
  Object.keys(БЕЛЕГ_КОД).forEach(к => { delete БЕЛЕГ_КОД[к]; });
  Object.assign(БЕЛЕГ_КОД, с);
}
function белэгКодХадгалах() {
  try { localStorage.setItem("belgiinKodnud", JSON.stringify(БЕЛЕГ_КОД)); } catch (e) {}
}
// Бэлгийн картын SVG зураг (дэлгүүрийн карточуудын анхны дүр төрх)
function бэлэгSVGЗураг(текст, өнгөА, өнгөБ) {
  return "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="170"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + өнгөА + '"/><stop offset="1" stop-color="' + өнгөБ + '"/></linearGradient></defs>' +
    '<rect width="300" height="170" rx="16" fill="url(#g)"/>' +
    '<text x="150" y="94" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">' + текст + '</text>' +
    '<text x="150" y="126" font-family="Arial, sans-serif" font-size="13" fill="rgba(255,255,255,.85)" text-anchor="middle">GIFT CARD</text></svg>');
}
// Зардаг бэлгийн картын бүтээгдэхүүнүүд — админ тохиргооноос CRUDA удирдана (localStorage "belgiinZarnuud")
const БЭЛЭГ_ЗАРАА = (() => {
  try {
    const ж = JSON.parse(localStorage.getItem("belgiinZarnuud") || "null");
    if (Array.isArray(ж)) return ж;
  } catch (e) {}
  const анхны = [
    { id:"bz1", title:"5,000₮ Бэлгийн карт", зураг: бэлэгSVGЗураг("5,000₮", "#3f2a68", "#e67ba0"), төрөл:"мөнгө", дүн:5000, тайлбар:"Сагсны төлбөр дээр шууд хасагдана.", идэвхт:true },
    { id:"bz2", title:"10,000₮ Бэлгийн карт", зураг: бэлэгSVGЗураг("10,000₮", "#0e4f56", "#52d6a2"), төрөл:"мөнгө", дүн:10000, тайлбар:"Илүү үнэтэй номтой хослосон урамшуулалт.", идэвхт:true },
    { id:"bz3", title:"10% Хувийн карт", зураг: бэлэгSVGЗураг("-10%", "#a8231d", "#e74c3c"), төрөл:"хувь", дүн:10, тайлбар:"Бүх захиалгад 10% хөнгөлөлт.", идэвхт:true },
    { id:"bz4", title:"15% Оюутны карт", зураг: бэлэгSVGЗураг("-15%", "#234a7d", "#7fb4ff"), төрөл:"хувь", дүн:15, тайлбар:"Оюутнуудад зориулсан 15% хөнгөлөлт.", идэвхт:true }
  ];
  try { localStorage.setItem("belgiinZarnuud", JSON.stringify(анхны)); } catch (e) {}
  return анхны;
})();
function белэгЗарШинэчлэх() {
  let ж = null;
  try { ж = JSON.parse(localStorage.getItem("belgiinZarnuud") || "null"); } catch (e) { return; }
  if (!Array.isArray(ж)) return;
  let засвар = false;
  // Хуучин шар (#a63f2a/#f0b74a) SVG зургийг шинэ цэвэр улаан загварт шилжүүлэх
  ж.forEach(и => {
    if (и && и.зураг && и.зураг.indexOf("%23a63f2a") >= 0 && и.зураг.indexOf("%23f0b74a") >= 0) {
      и.зураг = бэлэгSVGЗураг(и.төрөл === "хувь" ? "-" + и.дүн + "%" : мөнгөТооцоо(и.дүн), "#a8231d", "#e74c3c");
      засвар = true;
    }
  });
  БЭЛЭГ_ЗАРАА.length = 0;
  Array.prototype.push.apply(БЭЛЭГ_ЗАРАА, ж);
  if (засвар) белэгЗарХадгалах();
}
function белэгЗарХадгалах() {
  try { localStorage.setItem("belgiinZarnuud", JSON.stringify(БЭЛЭГ_ЗАРАА)); } catch (e) {}
}
// Худалдан авалтаар шинэ бэлгийн код үүсгэнэ (жишээ: GIFT-4KQ2)
function бэлэгКодҮүсгэх(төрөл, дүн, эзэмшигч) {
  const тэмдэгтүүд = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  for (let т = 0; т < 8; т++) {
    let нх = "";
    for (let i = 0; i < 4; i++) нх += тэмдэгтүүд.charAt(Math.floor(Math.random() * тэмдэгтүүд.length));
    const код = "GIFT-" + нх;
    if (!БЕЛЕГ_КОД[код]) { БЕЛЕГ_КОД[код] = { төрөл: төрөл, дүн: дүн, идэвхт: true, эзэмшигч: эзэмшигч || "" }; return код; }
  }
  return null;
}
// Бэлгийн карт худалдаж авах — ном худалдаж авахтай ижил checkout модал ашиглана
function бэлэгКартХудалдажАвах(id) {
  const нэв = нэвтэрсэнАвах();
  if (!нэв) { мэдэгдэл("Худалдан авахын тулд эхлээд нэвтэрнэ үү."); return; }
  try { белэгЗарШинэчлэх(); } catch (e) {}
  const т = БЭЛЭГ_ЗАРАА.find(и => и && и.id === id);
  if (!т) { мэдэгдэл("Бэлгийн карт олдсонгүй."); return; }
  if (т.идэвхт === false) { мэдэгдэл("Энэ бэлгийн карт одоогоор идэвхгүй тул зарагдахгүй."); return; }
  шуудХудалдахКарт = т;
  худалдахНээх();
}
// Бэлгийн картын дэлгүүрийн карточууд (beleg хуудасны "Худалдаж авах" хэсэг)
function бэлэгЗарЗурах() {
  const сол = document.getElementById("belegZarnuud");
  if (!сол) return;
  try { белэгЗарШинэчлэх(); } catch (e) {}
  const байгаа = нэвтэрсэнАвах();
  const ж = БЭЛЭГ_ЗАРАА.filter(и => и && и.идэвхт !== false);
  сол.innerHTML = ж.length ? ж.map(и => {
    const зураг = и.зураг || бэлэгSVGЗураг(и.төрөл === "хувь" ? "-" + и.дүн + "%" : мөнгөТооцоо(и.дүн), "#a8231d", "#e74c3c");
    const утга = и.төрөл === "хувь" ? "-" + и.дүн + "%" : мөнгөТооцоо(и.дүн);
    const товч = байгаа
      ? '<button type="button" class="beleg-buy" data-buy="' + htmlЭскейп(и.id) + '">Худалдаж авах</button>'
      : '<button type="button" class="beleg-buy saaral" data-buy="' + htmlЭскейп(и.id) + '">Нэвтэрч худалдаж авах</button>';
    return '<div class="beleg-zar-card">' +
      '<img class="beleg-zar-zuurg" src="' + зураг + '" alt="' + htmlЭскейп(и.title || "Бэлгийн карт") + '">' +
      '<div class="beleg-zar-bagts">' +
      '<h4>' + htmlЭскейп(и.title || "Бэлгийн карт") + '</h4>' +
      '<strong class="beleg-zar-une">' + утга + '</strong>' +
      (и.тайлбар ? '<p class="beleg-zar-tailbar">' + htmlЭскейп(и.тайлбар) + '</p>' : '') +
      товч +
      '</div></div>';
  }).join("") : '<p style="color:#8a6d5b;">Одоогоор идэвхтэй бэлгийн карт байхгүй.</p>';
}
// Худалдаж авах товчны үйлдэл (делегаци)
const бэлэгЗарСав = document.getElementById("belegZarnuud");
if (бэлэгЗарСав) бэлэгЗарСав.addEventListener("click", э => {
  const б = э.target.closest("[data-buy]");
  if (!б) return;
  бэлэгКартХудалдажАвах(б.getAttribute("data-buy"));
});
function бэлэгАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem("beleg:" + хэрэглэгчТүлхүүрАвах()) || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function бэлэгХадгалах(ж) {
 try {
 localStorage.setItem("beleg:" + хэрэглэгчТүлхүүрАвах(), JSON.stringify(ж));
 } catch (e) {
} бэлэгСтатус();
 }
function бэлэгҮлдэгдэл() {
  try { белэгКодШинэчлэх(); } catch (e) {}
  const ж = бэлэгАвах();
  let хувь = 0, мөнгө = 0;
  ж.forEach(к => { const д = БЕЛЕГ_КОД[к.code]; if (!д || д.идэвхт === false) return; if (д.төрөл === "хувь") хувь = Math.max(хувь, д.дүн); else мөнгө += д.дүн; });
  return {
 хувь: хувь, мөнгө: мөнгө, нийтМөнгө: мөнгө };
}
function бэлэгХөнгөлөлтТооцох(бараа) {
  const ү = бэлэгҮлдэгдэл();
  let х = 0;
  if (ү.хувь) х += Math.round(бараа * ү.хувь / 100);
  х += ү.мөнгө;
  if (х > бараа) х = бараа;
  return х;
}
function бэлэгСтатус() {
  const ү = бэлэгҮлдэгдэл();
  const дэл = document.getElementById("belegUldegdel");
  if (дэл) дэл.textContent = (ү.хувь ? ү.хувь + "% + " : "") + мөнгөТооцоо(ү.мөнгө);
  const демо = document.getElementById("belegDemoDun");
  if (демо) демо.textContent = (ү.хувь ? ү.хувь + "% + " : "") + мөнгөТооцоо(ү.мөнгө);
  const түүх = document.getElementById("belegTuuh");
  if (түүх) {
    const ж = бэлэгАвах();
    түүх.innerHTML = ж.length ? ж.map(к => '<span class="salbar-tag">🎁 ' + к.code + ' • ' + String(к.огноо).slice(0, 10) + '</span>').join("") : '<small style="color:#8a6d5b;">Идэвхжсэн код байхгүй.</small>';
  }
  // Профайлын "Бэлгийн карт" таб (хэрэглэгчийн тусгай хэсэг)
  const пUl = document.getElementById("pgUldegdel");
  if (пUl) пUl.textContent = (ү.хувь ? ү.хувь + "% + " : "") + мөнгөТооцоо(ү.мөнгө);
  const пТүүх = document.getElementById("pgTuuh");
  if (пТүүх) {
    const ж = бэлэгАвах();
    пТүүх.innerHTML = ж.length ? ж.map(к => '<span class="salbar-tag">🎁 ' + к.code + ' • ' + String(к.огноо).slice(0, 10) + '</span>').join("") : '<small style="color:#8a6d5b;">Идэвхжсэн код байхгүй.</small>';
  }}
const ишлэлүүд = ["Ном бол оюуны мөнхийн гэрэл.","Өдөрт арван хуудас унших нь жилд олон арван ном гэсэн үг.","Уншсан ном бүр шинэ ертөнц нээнэ.","Номтой хүн хэзээ ч ганцаарддаггүй.","Мэдлэг бол хамгийн үнэтэй эрдэнэ."];
function мөнгөТооцоо(тоо) {
  if (тоо == null || isNaN(Number(тоо))) return "0₮";
  if (typeof тоо === "object") return мөнгөТооцоо(тоо.мөнгө || 0);
  return Number(тоо).toLocaleString("mn-MN") + "₮";
}
function одХаруулах(үнэлгээ) {
  let од = "";
  const бүтэн = Math.floor(үнэлгээ);
  for (let i = 0; i < бүтэн; i++) од += "★";
  if (үнэлгээ - бүтэн >= 0.5) од += "☆";
  return од + " " + үнэлгээ;
}
function htmlЭскейп(с) {
 return String(с == null ? "" : с).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
 }
// Номын харагдах үнэлгээ: суурь үнэлгээ + хэрэглэгчдийн сэтгэгдлийн одуудын дундаж
function номҮнэлгээ(ном) {
  if (!ном) return 0;
  const суурь = Number(ном.rating) || 0;
  let одод = [];
  try {
 одод = сэтгэгдэлАвах(ном.id).map(с => Number(с.од)).filter(о => о >= 1 && о <= 5);
 } catch (e) {
}  if (!одод.length) return суурь;
  const нийлбэр = суурь + одод.reduce((с, о) => с + о, 0);
  return Math.round((нийлбэр / (одод.length + 1)) * 10) / 10;
}
function мэдэгдэл(текст) {
  try {
 if (!тохиргооАвах().medegdel) return;
 } catch (e) {
}  const м = document.getElementById("medegdel");
  if (!м) return;
  м.textContent = текст;
  м.classList.add("харагдах");
  setTimeout(() => м.classList.remove("харагдах"), 2800);
}
window.НомАвах = 
function(id) {
 return номнууд.find(n => n.id === Number(id));
 };
// ---------- Сонирхсон (админ/хэрэглэгч тусдаа) ----------
function sonirholТүлхүүр() {
  try {
 const нэв = нэвтэрсэнАвах();
 if (нэв && нэв.мэйл) return "sonirhol:" + нэв.мэйл;
 } catch (e) {
}  return "sonirhol:guest";
}
function sonirholХадгалах(ж) {
 try {
 localStorage.setItem(sonirholТүлхүүр(), JSON.stringify(ж));
 } catch (e) {
} }
function sonirholAвах() {
  try {
    const түлхүүр = sonirholТүлхүүр();
    const ж = JSON.parse(localStorage.getItem(түлхүүр) || "null");
    if (Array.isArray(ж)) return ж.map(Number);
    const хууч = JSON.parse(localStorage.getItem("sonirhol") || "null");
    if (Array.isArray(хууч)) {      try { localStorage.setItem(түлхүүр, JSON.stringify(хууч)); localStorage.removeItem("sonirhol"); } catch (e) {}      return хууч.map(Number);    }    return [];
  } catch (e) {
 return [];
 }}
function sonirholBайгаа(id) {
 return sonirholAвах().includes(Number(id));
 }
function sonirholToggle(id) {
  if (!нэвтэрсэнБайх()) return;
  id = Number(id);
  let ж = sonirholAвах();
  const ном = window.НомАвах(id);
  if (ж.includes(id)) {
 ж = ж.filter(x => x !== id);
 if (ном) мэдэгдэл("«" + ном.title + "» сонирхсноос хасагдлаа.");
 }  else {
 ж.push(id);
 if (ном) мэдэгдэл("«" + ном.title + "» сонирхсонд нэмэгдлээ ❤");
 }  sonirholХадгалах(ж);
  document.querySelectorAll('.fav-btn[data-id="' + id + '"]').forEach(б => б.classList.toggle("идэвхтэй", ж.includes(id)));
  try {
 const нэв = нэвтэрсэнАвах();
 if (нэв) профайлЗурах();
 } catch (e) {
}  try {
 if (админБайгаа()) админДуртайЗурах();
 } catch (e) {
}}
window.sonirholToggle = sonirholToggle;
// ---------- Админы дуртай ном (нүүр хуудасны хэсэг) ----------
function админДуртайЖагсаалтАвах() {
  let ид = [];
  try {
    const ж = JSON.parse(localStorage.getItem("sonirhol:" + String(АДМИН.мэйл || "").toLowerCase()) || "[]");
    if (Array.isArray(ж)) ид = ж;
  } catch (e) {
}  return ид;
}
window.админДуртайЖагсаалтАвах = админДуртайЖагсаалтАвах;
function админДуртайЗурах() {
  const сав = document.getElementById("adminFavNom");
  if (!сав) return;
  const дуртай = админДуртайЖагсаалтАвах().map(id => window.НомАвах(Number(id))).filter(Boolean);
  if (!дуртай.length) {
    сав.innerHTML = '<p class="mp-empty">Одоогоор дуртай ном алга. Админ номын хавтас дээрх ♥ товчоор дуртайгаа нэмэх боломжтой.</p>';
    return;
  }
  жагсаалтЗурах("adminFavNom", дуртай);
}
window.админДуртайЗурах = админДуртайЗурах;
// ---------- Хайлтын түүх + үзсэн түүх (саналын хөдөлгүүр) ----------
function хайлтТүүхАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem("хайлтынТүүх") || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function хайлтБичих(хайлт, төрөл) {
  хайлт = String(хайлт || "").trim().toLowerCase();
  if (!хайлт) return;
  try {
    let ж = хайлтТүүхАвах();
    if (ж.length && ж[ж.length - 1].q === хайлт) return;
    ж = ж.filter(х => х.q !== хайлт);
    ж.push({ q: хайлт, төрөл: төрөл || "", огноо: new Date().toISOString() });
    if (ж.length > 12) ж = ж.slice(ж.length - 12);
    localStorage.setItem("хайлтынТүүх", JSON.stringify(ж));
  } catch (e) {
}  try {
 сүүлийнХайлтЗурах();
 } catch (e) {
}}
function үзсэнАвах() {
 try {
 const о = JSON.parse(localStorage.getItem("үзсэнТүүх:" + хэрэглэгчТүлхүүрАвах()) || "{}");
 return (о && typeof о === "object") ? о : {};
 } catch (e) {
 return {};
 } }
function үзсэнБичих(id) {
  id = Number(id);
  if (!id) return;
  try {
    const о = үзсэнАвах();
    о[id] = (Number(о[id]) || 0) + 1;
    const түлхүүрүүд = Object.keys(о);
    if (түлхүүрүүд.length > 150) {      түлхүүрүүд.sort((a, b) => (Number(о[a]) || 0) - (Number(о[b]) || 0));      for (let i = 0; i < түлхүүрүүд.length - 150; i++) delete о[түлхүүрүүд[i]];    }    localStorage.setItem("үзсэнТүүх:" + хэрэглэгчТүлхүүрАвах(), JSON.stringify(о));
  } catch (e) {
}}
function сүүлийнХайлтЗурах() {
  const мөр = document.getElementById("сүүлийнХайлтМөр");
  const чип = document.getElementById("сүүлийнХайлтЧип");
  if (!мөр || !чип) return;
  const ж = хайлтТүүхАвах().slice().reverse().slice(0, 8);
  if (!ж.length) {
 мөр.style.display = "none";
 чип.innerHTML = "";
 return;
 }  мөр.style.display = "flex";
  чип.innerHTML = ж.map(х => '<button type="button" data-history="' + х.q.replace(/"/g, "&quot;") + '">' + х.q + '</button>').join("");
}
window.хайлтБичих = хайлтБичих;
window.сүүлийнХайлтЗурах = сүүлийнХайлтЗурах;
// ---------- Хэрэглэгч бүрийн хайлтын түүх (dropdown) ----------
// Нэвтэрсэн хэрэглэгч бүрт мэйлээр нь, зочинд тусад нь хадгална. Бусдын түүхийг харахгүй.
function хайлтТүлхүүр() {
  try {
 const н = нэвтэрсэнАвах();
 if (н && н.мэйл) return "хайлтТүүх:" + String(н.мэйл).trim().toLowerCase();
 } catch (e) {
}  return "хайлтТүүх:зочин";
}
function минийХайлтАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem(хайлтТүлхүүр()) || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function минийХайлтБичих(хайлт) {
  хайлт = String(хайлт || "").trim().slice(0, 60);
  if (!хайлт) return;
  const норм = хайлт.toLowerCase();
  try {
    let ж = минийХайлтАвах().filter(х => String((х && х.н) || (х && х.q) || "").toLowerCase() !== норм);
    ж.unshift({ q: хайлт, н: норм, огноо: new Date().toISOString() });
    if (ж.length > 12) ж = ж.slice(0, 12);
    localStorage.setItem(хайлтТүлхүүр(), JSON.stringify(ж));
  } catch (e) {
}  try {
 хайлтБичих(норм, "");
 } catch (e) {
}}
function минийХайлтУстгах(норм) {
  try {
    const ж = минийХайлтАвах().filter(х => String((х && х.н) || (х && х.q) || "").toLowerCase() !== String(норм || "").toLowerCase());
    localStorage.setItem(хайлтТүлхүүр(), JSON.stringify(ж));
  } catch (e) {
}}
function минийХайлтЦэвэрлэх() {
 try {
 localStorage.removeItem(хайлтТүлхүүр());
 } catch (e) {
} }
window.минийХайлтБичих = минийХайлтБичих;
function хайлтЦэсХаахБүгд() {
 try {
 document.querySelectorAll(".hailt-menu").forEach(м => { м.style.display = "none"; });
 } catch (e) {
} }
// Хайлтын талбарт focus/click хийхэд тухайн хэрэглэгчийн түүхийг харуулна
function хайлтЦэсХолбох(inputId, menuId, илгээх) {
  const оролт = document.getElementById(inputId);
  const цэс = document.getElementById(menuId);
  if (!оролт || !цэс) return;
  let идэвхтэй = -1;
  function зурах() {
    const ж = минийХайлтАвах();
    if (!ж.length) {      цэс.innerHTML = '<div class="hm-hooson">Таны хайлтын түүх хоосон байна.</div>';    } else {      цэс.innerHTML = '<div class="hm-garchig">Сүүлийн хайлтууд</div>' + ж.map((х, к) =>        '<button type="button" class="hm-mor' + (к === идэвхтэй ? " идэвхтэй" : "") + '" data-hq="' + htmlЭскейп(х.q) + '"><span class="hm-teksti">' + htmlЭскейп(х.q) + '</span><span class="hm-ustgah" data-hdel="' + htmlЭскейп(х.н || х.q) + '" title="Устгах" role="button" aria-label="Устгах">×</span></button>'      ).join("") + '<button type="button" class="hm-tseverleh" data-hclear="1">Түүхийг арилгах</button>';    }    идэвхтэй = -1;
    цэс.style.display = "block";
  }  function сонгох(утга) {
    оролт.value = утга;
    хайлтЦэсХаахБүгд();
    try { илгээх(); } catch (e) {}  }  оролт.addEventListener("focus", зурах);
  оролт.addEventListener("click", () => { if (цэс.style.display !== "block") зурах(); });
  оролт.addEventListener("input", () => {    if (String(оролт.value || "").trim()) хайлтЦэсХаахБүгд();    else зурах();  });
  оролт.addEventListener("keydown", э => {    const нээлттэй = цэс.style.display === "block";    const ж = минийХайлтАвах();    if (э.key === "ArrowDown" || э.key === "ArrowUp") {      if (!нээлттэй) { зурах(); return; }      if (!ж.length) return;      э.preventDefault();      идэвхтэй = э.key === "ArrowDown" ? (идэвхтэй + 1) % ж.length : (идэвхтэй - 1 + ж.length) % ж.length;      const хадгалах = идэвхтэй;      зурах();      идэвхтэй = хадгалах;      const товчнууд = цэс.querySelectorAll(".hm-mor");      товчнууд.forEach((б, к) => б.classList.toggle("идэвхтэй", к === идэвхтэй));      if (товчнууд[идэвхтэй]) { try { товчнууд[идэвхтэй].scrollIntoView({ block: "nearest" }); } catch (e) {} }    } else if (э.key === "Enter") {      if (нээлттэй && идэвхтэй >= 0 && ж[идэвхтэй]) { э.preventDefault(); try { э.stopImmediatePropagation(); } catch (e) {} сонгох(ж[идэвхтэй].q); }      else хайлтЦэсХаахБүгд();    } else if (э.key === "Escape") { хайлтЦэсХаахБүгд(); оролт.blur(); }  });
  цэс.addEventListener("mousedown", э => э.preventDefault());
  цэс.addEventListener("click", э => {    const устгах = э.target.closest ? э.target.closest("[data-hdel]") : null;    if (устгах) { э.stopPropagation(); try { минийХайлтУстгах(устгах.getAttribute("data-hdel")); } catch (e) {} зурах(); оролт.focus(); return; }    const цэвэрлэх = э.target.closest ? э.target.closest("[data-hclear]") : null;    if (цэвэрлэх) { try { минийХайлтЦэвэрлэх(); } catch (e) {} зурах(); оролт.focus(); try { мэдэгдэл("Хайлтын түүх арилгагдлаа."); } catch (e) {} return; }    const мөр = э.target.closest ? э.target.closest("[data-hq]") : null;    if (мөр) сонгох(мөр.getAttribute("data-hq"));  });
  оролт.addEventListener("blur", () => { setTimeout(хайлтЦэсХаахБүгд, 150); });
}
window.хайлтЦэсХолбох = хайлтЦэсХолбох;
// ---------- Захиалга ----------
const АДМИН = {
 мэйл: "admin@nomiin-delguur.mn", нууц: "Admin1234", ner: "Админ" };
function захиалгаЖагсаалтАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem("zahialga") || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function захиалгаЖагсаалтХадгалах(ж) {
 try {
 localStorage.setItem("zahialga", JSON.stringify(ж));
 } catch (e) {
} }
function захиалгаСтатусАвах() {
 try {
 return JSON.parse(localStorage.getItem("ztatus") || "{}");
 } catch (e) {
 return {};
 } }
function захиалгаТөлөв(огнооISO, дугаар, захиалгаОбъект) {
  if (захиалгаОбъект && (захиалгаОбъект.шат === 0 || захиалгаОбъект.шат === 1 || захиалгаОбъект.шат === 2)) return захиалгаОбъект.шат;
  if (дугаар) {
    const дарсан = захиалгаСтатусАвах()[дугаар];
    if (дарсан === 0 || дарсан === 1 || дарсан === 2) return дарсан;
  }  const цаг = (Date.now() - new Date(огнооISO).getTime()) / 3600000;
  if (цаг < 24) return 0;
  if (цаг < 72) return 1;
  return 2;
}
const ЗАХИАЛГА_ШАТ = ["Захиалсан", "Хүргэгдэж байгаа", "Хүргэгдсэн"];
function админСтатусСолих(дугаар, шат) {
  шат = Number(шат);
  if (шат !== 0 && шат !== 1 && шат !== 2) return false;
  const бүх = захиалгаЖагсаалтАвах();
  const олсон = бүх.find(з => з.дугаар === дугаар);
  if (!олсон) return false;
  const өмнөх = (олсон.шат === 0 || олсон.шат === 1 || олсон.шат === 2) ? олсон.шат : null;
  олсон.шат = шат;
  олсон.шатОгноо = new Date().toISOString();
  захиалгаЖагсаалтХадгалах(бүх);
  try {
    const статус = захиалгаСтатусАвах();
    статус[дугаар] = шат;
    localStorage.setItem("ztatus", JSON.stringify(статус));
  } catch (e) {
}  if (шат === 2 && өмнөх !== 2) {
 try { хүргэгдсэнМэдэгдэлҮүсгэх(олсон); } catch (e) {} }  return true;
}
window.админСтатусСолих = админСтатусСолих;
// ---------- Хүргэгдсэн мэдэгдэл ----------
function хэрэглэгчМэдэгдэлАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem("мэдэгдэлүүд") || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function хүргэгдсэнМэдэгдэлҮүсгэх(захиалга) {
  const ж = хэрэглэгчМэдэгдэлАвах();
  ж.push({    id: "n" + Date.now().toString(36) + Math.floor(Math.random() * 1e6),    дугаар: захиалга.дугаар,    мэйл: захиалга.мэйл || null,    аккаунтМэйл: захиалга.аккаунтМэйл || null,    текст: "Таны " + захиалга.дугаар + " захиалга хүргэгдлээ ✓ Номтой сайхан цагийг өнгөрүүлээрэй!",    огноо: new Date().toISOString(),    уншсан: false  });
  try {
 localStorage.setItem("мэдэгдэлүүд", JSON.stringify(ж));
 } catch (e) {
}}
function хэрэглэгчМэдэгдэлҮзүүлэх() {
  const жагс = document.getElementById("мэдэгдэлЖагсаалт");
  if (!жагс) return;
  const нэв = нэвтэрсэнАвах();
  if (!нэв || !нэв.мэйл) {
 жагс.innerHTML = "";
 return;
 }  const бүх = хэрэглэгчМэдэгдэлАвах();
  const минийх = бүх.filter(м => (м.мэйл && м.мэйл === нэв.мэйл) || (м.аккаунтМэйл && м.аккаунтМэйл === нэв.мэйл))    .sort((a, b) => new Date(b.огноо) - new Date(a.огноо)).slice(0, 5);
  if (!минийх.length) {
 жагс.innerHTML = "";
 return;
 }  жагс.innerHTML = минийх.map(м =>    '<div class="хэрэглэгч-мэдэгдэл' + (м.уншсан ? " уншсан" : " шинэ") + '">🔔 ' + м.текст +    '<small>' + new Date(м.огноо).toLocaleString("mn-MN") + (м.уншсан ? "" : " • шинэ") + '</small></div>'  ).join("");
  const шинэ = минийх.filter(м => !м.уншсан);
  if (шинэ.length) {
    try { if (тохиргооАвах().orderNotify) мэдэгдэл(шинэ[0].текст); } catch (e) {}    try {      const тэмдэг = {};      шинэ.forEach(м => { тэмдэг[м.id] = true; });      localStorage.setItem("мэдэгдэлүүд", JSON.stringify(бүх.map(м => (тэмдэг[м.id] ? Object.assign({}, м, { уншсан: true }) : м))));    } catch (e) {}  }}
window.хүргэгдсэнМэдэгдэлҮүсгэх = хүргэгдсэнМэдэгдэлҮүсгэх;
window.хэрэглэгчМэдэгдэлҮзүүлэх = хэрэглэгчМэдэгдэлҮзүүлэх;
// ---------- Захиалгын карт (төлөв НЭГ удаа) ----------
function захиалгаКарт(з) {
  const шат = захиалгаТөлөв(з.огноо, з.дугаар, з);
  const огноо = new Date(з.огноо).toLocaleString("mn-MN");
  const хаагдсан = шат === 2;
  const гараар = (з.шат === 0 || з.шат === 1 || з.шат === 2) ? " • админ тохируулсан" : "";
  const алхам = ЗАХИАЛГА_ШАТ.map((н, к) => '<div class="z-step' + (к <= шат ? ' хийсэн' : '') + '">' + н + '</div>').join("");
  const хувь = шат === 0 ? 8 : шат === 1 ? 55 : 100;
  const номнуудHtml = (з.номнууд && з.номнууд.length)    ? з.номнууд.map(н => '<div class="z-nom">📖 <strong>' + н.title + '</strong> <small>' + (н.author || "") + ' • ' + мөнгөТооцоо(н.price) + ' × ' + н.тоо + '</small></div>').join("") +      '<div class="z-ognoo">Нийт: <strong>' + мөнгөТооцоо(з.дүн != null ? з.дүн : з.номнууд.reduce((с, н) => с + н.price * н.тоо, 0)) + '</strong></div>'    : '<div class="z-ognoo">Номын мэдээлэл хадгалагдаагүй (хуучин захиалга).</div>';
  const төлбөрИнфо = з.төлбөр ? '<div class="z-ognoo">Төлбөр: ' + htmlЭскейп(з.төлбөр.арга || "—") + ' • ' + htmlЭскейп(з.төлбөр.төлөв || "хүлээгдэж буй") + (з.төлбөр.ref ? ' • ' + htmlЭскейп(з.төлбөр.ref) : '') + '</div>' : '';
  return '<div class="zahialga-kart' + (хаагдсан ? ' хаагдсан' : '') + '" data-zahialga="' + з.дугаар + '">' +    '<div class="z-dugaar">' + з.дугаар + ' <span class="z-status-admin z-status-' + шат + '">' + ЗАХИАЛГА_ШАТ[шат] + '</span>' + (хаагдсан ? ' ✓ (хаагдсан)' : ' <small class="z-toggle">ном харах ▼</small>') + '</div>' +    '<div class="z-ognoo">' + огноо + ' • ' + (з.хаяг || "") + гараар + '</div>' + төлбөрИнфо +    '<div class="z-steps">' + алхам + '</div><div class="z-bar"><i style="width:' + хувь + '%"></i></div>' +    '<div class="z-details" style="display:none;">' + номнуудHtml + '</div></div>';
}
function профайлЗурах() {
  const нэв = нэвтэрсэнАвах();
  if (!нэв) return;
  try {
 хэрэглэгчМэдэгдэлҮзүүлэх();
 } catch (e) {
}  const админ = нэв.role === "admin";
  const жагс = document.getElementById("zahialgaList");
  if (жагс) {
    let бүх = [];
    try { бүх = JSON.parse(localStorage.getItem("zahialga") || "[]"); } catch (e) {}    const минийх = админ      ? [...бүх].sort((a, b) => new Date(b.огноо) - new Date(a.огноо))      : бүх.filter(з => !!нэв.мэйл && (з.мэйл === нэв.мэйл || (з.аккаунтМэйл && з.аккаунтМэйл === нэв.мэйл))).sort((a, b) => new Date(b.огноо) - new Date(a.огноо));
    жагс.innerHTML = минийх.length ? минийх.map(захиалгаКарт).join("") : '<p style="text-align:center;color:#8a6d5b;padding:16px;">Захиалга байхгүй байна. Сагснаасаа захиалаарай.</p>';
  }  const сж = document.getElementById("sonirholList");
  if (сж) {
    const fav = sonirholAвах().map(window.НомАвах).filter(Boolean);
    сж.innerHTML = fav.length ? fav.map(картҮүсгэх).join("") : '<p style="grid-column:1/-1;text-align:center;color:#8a6d5b;padding:16px;">Сонирхсон ном байхгүй. ❤ дарж нэмнэ үү.</p>';
  }  try {
 хадгалсанКартЗурах();
 } catch (e) {
}  try {
 профайлХарахЗурах();
 } catch (e) {
}  try {
 админПрофайлЗурах();
 } catch (e) {
}  try {
    const адм = нэв.role === "admin";
    const үз = (id, харуул) => { const x = document.getElementById(id); if (x) x.style.display = харуул ? "" : "none"; };
    үз("profailHarah", !адм);
    if (адм) {      үз("profailHarah", false); үз("profailForm", false);      үз("adminProfailHarah", true);      const аф = document.getElementById("adminProfailForm"); if (аф && аф.style.display !== "block") аф.style.display = "none";    } else {      үз("adminProfailHarah", false);      const аф = document.getElementById("adminProfailForm"); if (аф) аф.style.display = "none";    }  } catch (e) {
}}
function userAvatarHtml(email) {
  try {
    var p = JSON.parse(localStorage.getItem("профайл:" + String(email || "").trim().toLowerCase()) || "{}");
    if (p && typeof p === "object") {      var vs = Object.keys(p).map(function (k) { return p[k]; });      for (var i = 0; i < vs.length; i++) {        if (typeof vs[i] === "string" && vs[i].indexOf("data:image") === 0) return '<img src="' + vs[i] + ' alt="">';      }    }  } catch (e) {
}  return "";
}
window.userAvatarHtml = userAvatarHtml;
function хадгалсанКартЗурах() {
  const эл = document.getElementById("kartJagsaalt");
  if (!эл) return;
  const ж = хадгалсанКартАвах();
  if (!ж.length) {
    эл.innerHTML = '<div class="hooson-kart">Хадгалсан карт байхгүй байна.<br>Төлбөр хийхдээ “Энэ картыг дараагийн худалдан авалтад хадгалах”-ыг сонгоно уу.</div>';
    return;
  }  эл.innerHTML = ж.map(к =>    '<div class="kart-мөр"><div class="k-medee"><div class="k-dugaar">' + htmlЭскейп(к.брэнд || "Карт") + ' •••• •••• •••• ' + htmlЭскейп(к.сүүл4 || "") + '</div>' +    '<div class="k-temdeg">' + htmlЭскейп(к.нэр || "") + (к.хугацаа ? ' • ' + htmlЭскейп(к.хугацаа) : '') + '</div></div>' +    (к.үндсэн ? '<span class="k-default">Үндсэн</span>' : '<button type="button" data-kart-undsen="' + к.id + '" class="saaral">Үндсэн болгох</button>') +    '<button type="button" data-kart-ustgah="' + к.id + '" class="saaral">Устгах</button></div>'  ).join("");
}
window.хадгалсанКартЗурах = хадгалсанКартЗурах;
// ---------- Хэрэглэгчийн профайл (Миний профайл) ----------
function профайлТүлхүүр() {
 try {
 const н = нэвтэрсэнАвах();
 if (н && н.мэйл && н.role !== "admin") return "профайл:" + String(н.мэйл).trim().toLowerCase();
 } catch (e) {
} return null;
 }
function профайлАвах() {
  const үндсэн = {
 нэр: "", утас: "", намтар: "", сонирхол: "", зураг: "", үүсгэсэн: "" };
  const т = профайлТүлхүүр();
  if (!т) return үндсэн;
  try {
 const х = JSON.parse(localStorage.getItem(т) || "{}");
 return Object.assign(үндсэн, х || {});
 } catch (e) {
 return үндсэн;
 }}
function профайлБүртгэлийнОгноо() {
  try {
    const н = нэвтэрсэнАвах();
    if (н && н.мэйл) {      const бүх = JSON.parse(localStorage.getItem("hereglegchid") || "[]");      const олсон = (Array.isArray(бүх) ? бүх : []).find(х => х.мэйл === н.мэйл);      if (олсон && олсон.үүссэн) return олсон.үүссэн;    }  } catch (e) {
}  const п = профайлАвах();
  return п.үүссэн || "";
}
function профайлСтатистик() {
  const нэв = нэвтэрсэнАвах() || {
};
  let уншсан = 0, авсан = 0, сэтгэгдэл = 0, зорьсон = 0;
  try {
    const үзсэн = үзсэнАвах();
    уншсан = Object.keys(үзсэн || {}).length;
  } catch (e) {
}  try {
    const захиалгууд = захиалгаЖагсаалтАвах().filter(з => (з.мэйл && з.мэйл === нэв.мэйл) || (з.аккаунтМэйл && з.аккаунтМэйл === нэв.мэйл));
    авсан = захиалгууд.reduce((с, з) => с + (з.номнууд || []).reduce((а, н) => а + (Number(н.тоо) || 0), 0), 0);
  } catch (e) {
}  try {
    const бүх = сэтгэгдэлБүхАвах();
    const нэрс = [(нэв.ner || "").trim().toLowerCase(), (нэв.мэйл || "").trim().toLowerCase()].filter(Boolean);
    Object.keys(бүх || {}).forEach(id => {      (бүх[id] || []).forEach(с => {        const зохиогч = String((с && с.нэр) || "").trim().toLowerCase();        if (зохиогч && нэрс.includes(зохиогч)) сэтгэгдэл++;      });    });
  } catch (e) {
}  try {
 зорьсон = sonirholAвах().length;
 } catch (e) {
}  return {
 уншсан: уншсан, авсан: авсан, сэтгэгдэл: сэтгэгдэл, зорьсон: зорьсон };
}
function минийУншсанНом() {
  let ж = [];
  try {
 ж = Object.keys(үзсэнАвах() || {}).map(id => window.НомАвах(Number(id))).filter(Boolean);
 } catch (e) {
}  return ж;
}
function минийАвсанНом(нэв) {
  нэв = нэв || {
};
  let ж = [];
  try {
    захиалгаЖагсаалтАвах().filter(з => !!нэв.мэйл && (з.мэйл === нэв.мэйл || (з.аккаунтМэйл && з.аккаунтМэйл === нэв.мэйл)))      .forEach(з => { (з.номнууд || []).forEach(н => ж.push({ id: н.id, title: н.title, author: н.author, тоо: н.тоо, огноо: з.огноо })); });
  } catch (e) {
}  return ж;
}
function минийСэтгэгдэлЖагсаалт(нэв) {
  нэв = нэв || {
};
  const нэрс = [(нэв.ner || "").trim().toLowerCase(), (нэв.мэйл || "").trim().toLowerCase()].filter(Boolean);
  const ж = [];
  try {
    const бүх = сэтгэгдэлБүхАвах();
    Object.keys(бүх || {}).forEach(номId => {      (бүх[номId] || []).forEach(с => {        if (нэрс.includes(String((с && с.нэр) || "").trim().toLowerCase())) ж.push({ номId: Number(номId), од: с.од, текст: с.текст, огноо: с.огноо });      });    });
  } catch (e) {
}  ж.sort((a, b) => new Date(b.огноо) - new Date(a.огноо));
  return ж;
}
function минийЗорьсонНом() {
  try {
 return sonirholAвах().map(id => window.НомАвах(Number(id))).filter(Boolean);
 } catch (e) {
 return [];
 }}
function mpНомМөр(id, гарчиг, зохиолч, нэмэлт) {
  return '<button type="button" class="mp-book-row" data-mp-book="' + id + '"><strong>' + htmlЭскейп(гарчиг) + '</strong><small>' + htmlЭскейп(зохиолч || "") + (нэмэлт ? " • " + htmlЭскейп(нэмэлт) : "") + '</small></button>';
}
function mpСтатЖагсаалтHtml(төрөл, нэв) {
  нэв = нэв || нэвтэрсэнАвах() || {
};
  if (төрөл === "read") {
    const ж = минийУншсанНом();
    if (!ж.length) return '<div class="mp-empty">Уншсан ном байхгүй байна.</div>';
    return ж.map(n => mpНомМөр(n.id, n.title, n.author, null)).join("");
  }  if (төрөл === "bought") {
    const ж = минийАвсанНом(нэв);
    if (!ж.length) return '<div class="mp-empty">Худалдаж авсан ном байхгүй байна.</div>';
    return ж.map(н => mpНомМөр(н.id, н.title, н.author, "×" + (н.тоо || 1))).join("");
  }  if (төрөл === "reviews") {
    const ж = минийСэтгэгдэлЖагсаалт(нэв);
    if (!ж.length) return '<div class="mp-empty">Бичсэн сэтгэгдэл байхгүй байна.</div>';
    return ж.map(с => {      const ном = window.НомАвах(с.номId);      return '<div class="mp-comment-row"><div class="mp-c-head"><span>' + htmlЭскейп(ном ? ном.title : "Ном") + '</span><span class="mp-c-stars">' + одХаруулах(с.од) + '</span></div>' +        '<p>' + htmlЭскейп(с.текст || "") + '</p>' +        (с.огноо ? '<small>' + new Date(с.огноо).toLocaleString("mn-MN") + '</small>' : '') + '</div>';    }).join("");
  }  if (төрөл === "planned") {
    const ж = минийЗорьсонНом();
    if (!ж.length) return '<div class="mp-empty">Зорьсон ном байхгүй байна.</div>';
    return ж.map(n => mpНомМөр(n.id, n.title, n.author, null)).join("");
  }  return "";
}
let идэвхтэйСтат = null;
function mpСтатСолих(төрөл) {
  const сав = document.getElementById("mpStatDetail");
  if (!сав) return;
  if (идэвхтэйСтат === төрөл) {
    идэвхтэйСтат = null;
    сав.style.display = "none";
    сав.innerHTML = "";
    try { document.querySelectorAll("[data-mp-stat]").forEach(б => б.classList.remove("идэвхтэй")); } catch (e) {}    return;
  }  идэвхтэйСтат = төрөл;
  сав.innerHTML = mpСтатЖагсаалтHtml(төрөл);
  сав.style.display = "block";
  try {
    document.querySelectorAll("[data-mp-stat]").forEach(б => б.classList.toggle("идэвхтэй", б.getAttribute("data-mp-stat") === төрөл));
  } catch (e) {
}}
window.mpСтатСолих = mpСтатСолих;
function профайлХарахЗурах() {
  const эл = document.getElementById("profailHarah");
  if (!эл) return;
  const нэв = нэвтэрсэнАвах();
  if (!нэв || нэв.role === "admin") {
 эл.innerHTML = "";
 return;
 }  const п = профайлАвах();
  const нэр = п.нэр || нэв.ner || "";
  const эхний = (нэр || "Х").charAt(0).toUpperCase();
  const зураг = п.зураг    ? '<span class="mp-avatar"><img src="' + п.зураг + '" alt="Профайл зураг"></span>'    : '<span class="mp-avatar">' + htmlЭскейп(эхний) + '</span>';
  const огноо = профайлБүртгэлийнОгноо();
  const огнооТекст = огноо ? new Date(огноо).toLocaleDateString("mn-MN") : "—";
  const утасТекст = п.утас || "+976 9X XXX XXX";
  const стат = профайлСтатистик();
  эл.innerHTML = '<div class="mp-wrap">' +    '<div class="mp-card"><div class="mp-top">' + зураг +    '<div class="mp-name-row"><div class="mp-name">' + htmlЭскейп(нэр) + '</div>' +    '<div class="mp-role">Хэрэглэгч</div>' +    '<div class="mp-comment">Бичсэн сэтгэгдэл: ' + стат.сэтгэгдэл + '</div></div>' +    '<button type="button" class="mp-edit saaral" data-mp="edit">Засах</button></div>' +    '<div class="mp-stats">' +    '<div class="mp-stat" data-mp-stat="read"><strong>' + стат.уншсан + '</strong><span>Ном</span></div>' +    '<div class="mp-stat" data-mp-stat="bought"><strong>' + стат.авсан + '</strong><span>Авсан ном</span></div>' +    '<div class="mp-stat" data-mp-stat="reviews"><strong>' + стат.сэтгэгдэл + '</strong><span>Бичсэн сэтгэгдэл</span></div>' +    '<div class="mp-stat" data-mp-stat="planned"><strong>' + стат.зорьсон + '</strong><span>Зорьсон</span></div>' +    '</div><div class="mp-stat-detail" id="mpStatDetail" style="display:none;"></div></div>' +    '<div class="mp-info-card"><div class="mp-info-title">Миний мэдээлэл</div>' +    '<div class="mp-info-row"><span class="mp-info-label">Нэр</span><span class="mp-info-value">' + htmlЭскейп(нэр) + '</span></div>' +    '<div class="mp-info-row"><span class="mp-info-label">И-мэйл</span><span class="mp-info-value">' + htmlЭскейп(нэв.мэйл || "") + '</span></div>' +    '<div class="mp-info-row"><span class="mp-info-label">Утас</span><span class="mp-info-value">' + htmlЭскейп(утасТекст) + '</span></div>' +    '<div class="mp-info-row"><span class="mp-info-label">Бүртгүүлсэн огноо</span><span class="mp-info-value">' + htmlЭскейп(огнооТекст) + '</span></div>' +    '</div>' +    '<button type="button" class="mp-bottom-btn" data-mp="back">Буцах</button>' +    '</div>' +    '<div class="mp-edit-form" id="mpEditForm" style="display:none;"></div>';
  const форм = document.getElementById("profailForm");
  if (форм) {
    const н = document.getElementById("pfNer");
 if (н) н.value = п.нэр || нэв.ner || "";
    const у = document.getElementById("pfUtas");
 if (у) у.value = п.утас || "";
    const нт = document.getElementById("pfBio");
 if (нт) нт.value = п.намтар || "";
    const с = document.getElementById("pfSonirhol");
 if (с) с.value = п.сонирхол || "";
  }}
window.профайлХарахЗурах = профайлХарахЗурах;
// ---------- Номын карт / жагсаалт / хайлт ----------
function картҮүсгэх(ном) {
  const fav = sonirholBайгаа(ном.id) ? " идэвхтэй" : "";
  const устгах = админБайгаа() ? '<button type="button" data-uildel="ustgah" class="saaral admin-ustgah" title="Админ: ном устгах">✕ Устгах</button>' : "";
  const худалданАвах = админБайгаа() ? "" :    '<button type="button" data-uildel="сагс">Сагсанд нэмэх</button>' +    '<button type="button" data-uildel="худалдах">Худалдаж авах</button>';
  return '<article class="nom-kart" data-id="' + ном.id + '">' +    '<div class="nom-zurag" data-uildel="дэлгэрэнгүй">' +      '<img src="' + ном.image + '" alt="' + ном.title + ' номын хавтас" loading="lazy" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;" onerror="зурагАлдаа(this, window.НомАвах(' + ном.id + '))">' +      '<button type="button" class="fav-btn' + fav + '" data-uildel="sonirhol" data-id="' + ном.id + '" title="Сонирхсон" aria-label="Сонирхсон">♥</button>' +    '</div>' +    '<div class="nom-medee">' +      '<h3 data-uildel="дэлгэрэнгүй">' + ном.title + '</h3>' +      '<p class="zohiolch">' + ном.author + '</p>' +      '<p class="une">' + мөнгөТооцоо(ном.price) + '</p>' +      '<p class="unelgee">' + одХаруулах(номҮнэлгээ(ном)) + '</p>' +      '<span class="angilal-temdeg">' + ном.category + '</span>' +      '<div class="kart-tovchnuud">' +        '<button type="button" data-uildel="дэлгэрэнгүй">Дэлгэрэнгүй</button>' +        худалданАвах + устгах +      '</div>' +    '</div></article>';
}
function жагсаалтЗурах(элементId, жагсаалт) {
  const эл = document.getElementById(элементId);
  if (!эл) return;
  if (!жагсаалт.length) {
    эл.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:30px;color:#8a6d5b;">Таны хайлтад тохирох ном олдсонгүй.</p>';
    return;
  }  эл.innerHTML = жагсаалт.map(картҮүсгэх).join("");
}
function шүүжХайх() {
  try { bubbleШүүлтСинк(); } catch (e) {}
  const хайлтЭл = document.getElementById("hailt");
  const хайлт = хайлтЭл ? хайлтЭл.value.trim().toLowerCase() : "";
  const ангЭл = document.getElementById("shuultAngilal");
  const анг = ангЭл ? ангЭл.value : "";
  const зохЭл = document.getElementById("shuultZohiolch");
  const зох = зохЭл ? зохЭл.value : "";
  const сэдЭл = document.getElementById("shuultSedev");
  const сэд = сэдЭл ? сэдЭл.value : "";
  const минЭл = document.getElementById("uneMin");
  const максЭл = document.getElementById("uneMax");
  const үнэлЭл = document.getElementById("shuultUnelgee");
  const онЭл = document.getElementById("shuultOn");
  const эрэмбЭл = document.getElementById("erembeleh");
  const минҮнэ = (минЭл && минЭл.value !== "") ? Number(минЭл.value) : 0;
  const максҮнэ = (максЭл && максЭл.value !== "") ? Number(максЭл.value) : 99999999;
  const минҮнэлгээ = үнэлЭл ? (Number(үнэлЭл.value) || 0) : 0;
  const онШүүлт = онЭл ? онЭл.value : "";
  const эрэмбэ = эрэмбЭл ? эрэмбЭл.value : "";
  сүүлчийнХайлт = хайлт;
  сүүлчийнАнгилал = анг || сэд;
  let үрДүн = номнууд.filter(ном => {    const таарах = !хайлт || ном.title.toLowerCase().includes(хайлт) || ном.author.toLowerCase().includes(хайлт) || ном.category.toLowerCase().includes(хайлт) || ном.topic.toLowerCase().includes(хайлт);    if (!таарах) return false;    if (анг === "Ерөнхий боловсрол") { if (ном.category !== "Ерөнхий боловсрол") return false; }    else if (анг && ном.category !== анг) return false;    if (зох && ном.author !== зох) return false;    if (сэд && ном.topic !== сэд) return false;    if (ном.price < минҮнэ || ном.price > максҮнэ) return false;    if (номҮнэлгээ(ном) < минҮнэлгээ) return false;    if (онШүүлт) {      const хязгаар = онШүүлт.split("-").map(Number);      if (ном.year < хязгаар[0] || ном.year > хязгаар[1]) return false;    }    return true;  });
  if (эрэмбэ === "ner-osoh") үрДүн.sort((a, b) => a.title.localeCompare(b.title, "mn"));
  else if (эрэмбэ === "ner-buurah") үрДүн.sort((a, b) => b.title.localeCompare(a.title, "mn"));
  else if (эрэмбэ === "une-baga") үрДүн.sort((a, b) => a.price - b.price);
  else if (эрэмбэ === "une-ih") үрДүн.sort((a, b) => b.price - a.price);
  else if (эрэмбэ === "unelgee") үрДүн.sort((a, b) => номҮнэлгээ(b) - номҮнэлгээ(a));
  else if (эрэмбэ === "shine") үрДүн.sort((a, b) => b.year - a.year || b.id - a.id);
  else үрДүн.sort((a, b) => a.id - b.id);
  const pageSize = тохиргооАвах().pageSize || 300;
  const нийтОлдсон = үрДүн.length;
  const нийтХуудас = Math.max(1, Math.ceil(нийтОлдсон / pageSize));
  const шүүлтТүлхүүр = [хайлт, анг, зох, сэд, минҮнэ, максҮнэ, минҮнэлгээ, онШүүлт, эрэмбэ, pageSize, нийтОлдсон].join("|");
  if (window._шүүлтТүлхүүр !== шүүлтТүлхүүр) {
 window._шүүлтТүлхүүр = шүүлтТүлхүүр;
 window._номХуудас = 0;
 }  if (window._номХуудас == null || window._номХуудас >= нийтХуудас) window._номХуудас = 0;
  if (window._номХуудас < 0) window._номХуудас = 0;
  const үзүүлэх = үрДүн.slice(window._номХуудас * pageSize, window._номХуудас * pageSize + pageSize);
  жагсаалтЗурах("buhNom", үзүүлэх);
  const нийтЭл = document.getElementById("niitToo");
  if (нийтЭл) нийтЭл.textContent = "Нийт " + нийтОлдсон + " ном олдлоо" + (нийтОлдсон > pageSize ? " • " + (window._номХуудас + 1) + "/" + нийтХуудас + "-р хуудас" : ".");
  номХуудаслалтЗурах(нийтОлдсон, pageSize, нийтХуудас);
  if (сэд) сүүлчийнТөрөл = сэд;
  else if (анг) сүүлчийнТөрөл = анг;
  else if (хайлт && үрДүн.length) {
    const тоо = {};
    үрДүн.forEach(н => тоо[н.category] = (тоо[н.category] || 0) + 1);
    сүүлчийнТөрөл = Object.keys(тоо).sort((а, б) => тоо[б] - тоо[а])[0] || "";
  } else if (!хайлт) сүүлчийнТөрөл = "";
  саналШинэчлэх();
}
// ---------- Шvvлтvрийн бөмбөлөг цэс (зөвлөлттэй drop-down) ----------
function bubbleЦэсХаахБүгд() {
  try { document.querySelectorAll(".bubble-menu.bubble-open").forEach(м => м.classList.remove("bubble-open")); } catch (e) {}
  try { document.querySelectorAll(".bubble-tovch.bubble-open").forEach(t => t.classList.remove("bubble-open")); } catch (e) {}
}
function bubbleШүүлтСинк() {
  document.querySelectorAll(".bubble-tovch").forEach(trigger => {
    const select = trigger._bubbleSelect;
    if (!select || !select.options) return;
    const сонголт = select.options[select.selectedIndex];
    const тэг = сонголт ? сонголт.textContent : "Бүгд";
    const товч = trigger.querySelector(".bubble-uneg");
    if (товч && товч.textContent !== тэг) товч.textContent = тэг;
  });
}
function bubbleНэгSelectХийх(select) {
  if (!select || select.multiple || select.dataset.bubbleDone) return false;
  select.dataset.bubbleDone = "1";
  select.classList.add("bubble-hidden-select");
  const sav = document.createElement("span");
  sav.className = "bubble-sav";
  if (select.parentNode) select.parentNode.insertBefore(sav, select);
  sav.appendChild(select);
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "bubble-tovch";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger._bubbleSelect = select;
  trigger.disabled = !!select.disabled;
  const menu = document.createElement("div");
  menu.className = "bubble-menu";
  sav.appendChild(trigger);
  sav.appendChild(menu);
  function шошго() {
    const сонголт = select.options[select.selectedIndex];
    trigger.innerHTML = '<span class="bubble-uneg">' + (сонголт ? сонголт.textContent : "Бүгд") + '</span><span class="bubble-sum">▾</span>';
    trigger.setAttribute("aria-expanded", menu.classList.contains("bubble-open") ? "true" : "false");
  }
  select.addEventListener("change", шошго);
  menu.addEventListener("click", э => э.stopPropagation());
  trigger.addEventListener("click", э => {
    э.stopPropagation();
    const нээлттэйБайсан = menu.classList.contains("bubble-open");
    bubbleЦэсХаахБүгд();
    if (нээлттэйБайсан) return;
    шошго();
    menu.innerHTML = "";
    Array.prototype.slice.call(select.options).forEach(с => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "bubble-item" + (с.value === select.value ? " bubble-selected" : "");
      item.setAttribute("role", "option");
      item.innerHTML = '<span class="bubble-temdegt">' + (с.value === select.value ? "✓" : "") + '</span><span>' + с.textContent + '</span>';
      item.addEventListener("click", э2 => {
        э2.stopPropagation();
        if (select.value !== с.value) {
          select.value = с.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        bubbleЦэсХаахБүгд();
      });
      menu.appendChild(item);
    });
    menu.classList.add("bubble-open");
    trigger.classList.add("bubble-open");
    шошго();
  });
  шошго();
  return true;
}
function bubbleШүүлтТэх() {
  document.querySelectorAll(".shuultuur-tor label").forEach(л => {
    const select = л.querySelector("select");
    if (select) { try { bubbleНэгSelectХийх(select); } catch (e) {} }
  });
}
// ---------- Админ панелын бөмбөлөг цэс (динамик селектүүдэд автоматаар) ----------
function bubbleАдминТэх() {
  document.querySelectorAll("#adminPanel select, .admin-section select, #adminProfailHarah select").forEach(select => {
    try { bubbleНэгSelectХийх(select); } catch (e) { }
  });
  try { bubbleШүүлтСинк(); } catch (e) { }
}
var bubbleАжиглахТэмдэг = 0;
function bubbleАжиглажЭхлэх() {
  try {
    new MutationObserver(() => {
      clearTimeout(bubbleАжиглахТэмдэг);
      bubbleАжиглахТэмдэг = setTimeout(() => { try { bubbleАдминТэх(); } catch (e) { } }, 60);
    }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { }
}
function номХуудаслалтЗурах(нийт, хуудасХэмжээ, нийтХуудас) {
  const эл = document.getElementById("номХуудаслалт");
  if (!эл) return;
  if (нийт <= хуудасХэмжээ) {
 эл.innerHTML = "";
 return;
 }  const о = window._номХуудас || 0;
  const эхлэх = о * хуудасХэмжээ + 1;
  const төгсөх = Math.min(нийт, (о + 1) * хуудасХэмжээ);
  эл.innerHTML =    '<button type="button" data-pager="prev"' + (о === 0 ? " disabled" : "") + '>← Буцах</button>' +    '<span class="pager-медээ">' + эхлэх + "–" + төгсөх + " / " + нийт + " • " + (о + 1) + "/" + нийтХуудас + '</span>' +    '<button type="button" data-pager="next"' + (о >= нийтХуудас - 1 ? " disabled" : "") + '>Дараах →</button>';
}
function саналШинэчлэх() {
  const самбар = document.getElementById("sanalNom");
  if (!самбар) return;
  const тайлбар = document.getElementById("sanalTailbar");
  const админС = захиалгатУнших("adminRec", []).map(window.НомАвах).filter(Boolean);
  const үзсэн = үзсэнАвах();
  const дуртай = sonirholAвах();
  const сүүлийнХайлтууд = хайлтТүүхАвах().slice(-5).map(х => х.q);
  const зохиолчҮзсэн = {
}, ангилалҮзсэн = {
};
  Object.keys(үзсэн).forEach(id => {    const н = window.НомАвах(id);    if (!н) return;    const тоо = Number(үзсэн[id]) || 0;    зохиолчҮзсэн[н.author] = (зохиолчҮзсэн[н.author] || 0) + тоо;    ангилалҮзсэн[н.category] = (ангилалҮзсэн[н.category] || 0) + тоо;  });
  const оноо = (н) => {
    let с = Number(н.rating) || 0;
    if (дуртай.includes(н.id)) с += 4;
    с += Math.min(4, (Number(үзсэн[н.id]) || 0) * 2);
    с += Math.min(3, Number(зохиолчҮзсэн[н.author]) || 0);
    с += Math.min(2, (Number(ангилалҮзсэн[н.category]) || 0) * 0.5);
    const хайлтТекст = (н.title + " " + н.author + " " + н.category + " " + н.topic).toLowerCase();
    сүүлийнХайлтууд.forEach(т => { if (т && хайлтТекст.includes(т)) с += 2; });
    if (сүүлчийнТөрөл && (н.category === сүүлчийнТөрөл || н.topic === сүүлчийнТөрөл)) с += 1.5;
    return с;
  };
  let санал;
  if (админС.length) {
    const үлдсэн = [...номнууд].filter(n => !админС.some(с => с.id === n.id)).sort((a, b) => оноо(b) - оноо(a));
    санал = [...админС, ...үлдсэн].slice(0, 10);
    if (тайлбар) тайлбар.textContent = "Админы санал + таны хайлт, үзсэн, сонирхсон номуудад үндэслэв.";
  } else {
    const идэвх = сүүлийнХайлтууд.length || Object.keys(үзсэн).length || дуртай.length;
    санал = [...номнууд].sort((a, b) => оноо(b) - оноо(a) || b.rating - a.rating).slice(0, 10);
    if (тайлбар) тайлбар.textContent = идэвх      ? "Таны хайлт (" + сүүлийнХайлтууд.length + "), үзсэн (" + Object.keys(үзсэн).length + ") болон сонирхсон (" + дуртай.length + ") номуудад үндэслэн санал болгож байна."      : "Хайлт хийсний дараа танд тохирсон ном санал болгоно.";
  }  жагсаалтЗурах("sanalNom", санал);
}
// ---------- Навигац + дэлгэрэнгүй + preview ----------
function хуудасНээх(нэр, түлхэх) {
  if (нэр === "adminTohirgoo" && !админБайгаа()) {
    try { мэдэгдэл("Зөвхөн админ."); } catch (e) {}    нэр = "nevtreh";
  }
  if (нэр === "holboo" && админБайгаа()) {
    try { мэдэгдэл("Холбоо барих хэсэг зөвхөн хэрэглэгчдэд ашиглагдана."); } catch (e) {}    нэр = "nuur";
  }
  if (нэр === "beleg" && админБайгаа()) {
    try { мэдэгдэл("Бэлгийн карт хэсэг зөвхөн хэрэглэгчдэд ашиглагдана."); } catch (e) {}    нэр = "nuur";
  }  document.querySelectorAll(".page").forEach(п => п.classList.remove("идэвхтэй"));
  const хуудас = document.getElementById("page-" + нэр);
  if (хуудас) хуудас.classList.add("идэвхтэй");
  else {
 const нүүр = document.getElementById("page-nuur");
 if (нүүр) нүүр.classList.add("идэвхтэй");
 нэр = "nuur";
 }  document.querySelectorAll(".tses a").forEach(а => а.classList.toggle("идэвхтэй", а.getAttribute("data-huudas") === нэр));
  const tsesEl = document.getElementById("tses");
 if (tsesEl) tsesEl.classList.remove("нээлттэй");
  try {
 window.scrollTo({ top: 0, behavior: "smooth" });
 } catch (e) {
 try { window.scrollTo(0, 0); } catch (е2) {} }  try {
 хэрэглэгчШинэчлэх();
 } catch (e) {
}  if (нэр === "sags") {
 try { сагсЗурах(); } catch (e) {} }  if (нэр === "sanal") {
 try { саналШинэчлэх(); } catch (e) {} }  if (нэр === "beleg") {
 try { бэлэгСтатус(); бэлэгЗарЗурах(); } catch (e) {} }  if (нэр === "tohirgoo") {
 try { тохиргооХэрэглэх(); } catch (e) {} }  if (нэр === "nevtreh") {
 try { хэрэглэгчШинэчлэх(); } catch (e) {} }  if (түлхэх !== false) {
 try { history.pushState({ page: нэр }, "", "#" + нэр); } catch (e) {} }}
window.хуудасНээх = хуудасНээх;
function дэлгэрэнгүйНээх(id) {
  const ном = window.НомАвах(id);
  if (!ном) return;
  try {
 үзсэнБичих(ном.id);
 } catch (e) {
}  try {
 саналШинэчлэх();
 } catch (e) {
}  const дотор = document.getElementById("nomModalDotor");
  if (!дотор) return;
  const хэнд = ном.age === "Бүх нас" ? "Бүх насныханд" : ном.age + " наснаас дээш уншигчдад";
  дотор.innerHTML =    '<div class="delgerengui-zurag" data-dt="tomZurag" data-id="' + ном.id + '" title="Бүтэн хэмжээгээр харах (дарах)"><img src="' + ном.image + '" alt="' + ном.title + ' номын хавтас (бүтэн)" onerror="зурагАлдаа(this, window.НомАвах(' + ном.id + '))"></div>' +    '<div class="delgerengui-medee">' +      '<h2>' + ном.title + '</h2>' +      '<p><strong>Зохиолч:</strong> ' + ном.author + '</p>' +      '<p><strong>Номын үнэ:</strong> <span style="color:#b5502a;font-size:20px;font-weight:bold;">' + мөнгөТооцоо(ном.price) + '</span></p>' +      '<p><strong>Ангилал:</strong> ' + ном.category + '</p>' +      '<p><strong>Сэдэв:</strong> ' + ном.topic + '</p>' +      '<p><strong>Хэвлэгдсэн он:</strong> ' + ном.year + ' он</p>' +      '<p><strong>Хуудасны тоо:</strong> ' + ном.pages + ' хуудас</p>' +      '<p><strong>Номын жин:</strong> ' + ном.weight + '</p>' +      '<p><strong>Номын хэмжээ:</strong> ' + ном.size + '</p>' +      '<p><strong>Хэл:</strong> ' + ном.language + '</p>' +      '<p><strong>Насны ангилал:</strong> ' + ном.age + ' / Хэнд зориулсан: ' + хэнд + '</p>' +      '<p><strong>Үлдэгдэл:</strong> ' + ном.stock + ' ширхэг</p>' +      '<p><strong>Үнэлгээ:</strong> ' + одХаруулах(номҮнэлгээ(ном)) + '</p>' +      '<p><strong>Номын товч тайлбар:</strong> ' + ном.short + '</p>' +      '<p><strong>Номын дэлгэрэнгүй тайлбар:</strong> ' + ном.description + '</p>' +      '<div class="delgerengui-tovch">' +        (админБайгаа() ? "" :        '<button type="button" data-dt="сагс" data-id="' + ном.id + '">Сагсанд нэмэх</button>' +        '<button type="button" data-dt="худалдах" data-id="' + ном.id + '">Худалдаж авах</button>' +        '<button type="button" data-dt="turees" data-id="' + ном.id + '" class="saaral">Түрээслэх</button>') +        '<button type="button" data-dt="preview" data-id="' + ном.id + '" class="saaral">👁 Урьдчилсан үзэх</button>' +        '<button type="button" data-dt="sonirhol" data-id="' + ном.id + '" class="saaral">' + (sonirholBайгаа(ном.id) ? "❤ Сонирхсон" : "♡ Сонирхох") + '</button>' +        (админБайгаа() ? '<button type="button" data-dt="ustgah" data-id="' + ном.id + '" class="saaral">✕ Устгах (админ)</button>' : "") +        '<button type="button" data-dt="буцах" class="saaral">Буцах</button>' +      '</div>' +    '</div>' +    '<div class="setgegdel-heseg" data-nom-id="' + ном.id + '">' +      '<h3>Сэтгэгдэл</h3>' +      '<div id="setgegdelJagsaalt"></div>' +      '<form id="setgegdelForm" class="setgegdel-form">' +        '<div class="od-songolt" id="odSongolt" data-od="0">' +          '<button type="button" data-od="1" aria-label="1 од">★</button>' +          '<button type="button" data-od="2" aria-label="2 од">★</button>' +          '<button type="button" data-od="3" aria-label="3 од">★</button>' +          '<button type="button" data-od="4" aria-label="4 од">★</button>' +          '<button type="button" data-od="5" aria-label="5 од">★</button>' +        '</div>' +        '<textarea id="setgegdelTekst" rows="3" placeholder="Сэтгэгдлээ бичнэ үү..." required></textarea>' +        '<button type="submit">Сэтгэгдэл илгээх</button>' +      '</form>' +    '</div>';
  try {
 сэтгэгдэлЖагсаалтЗурах(ном.id);
 } catch (e) {
}  document.getElementById("nomModal").classList.add("нээлттэй");
}
window.дэлгэрэнгүйНээх = дэлгэрэнгүйНээх;
// ---------- Номын сэтгэгдэл + 5 одны үнэлгээ ----------
function сэтгэгдэлБүхАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem("nomSetgegdel") || "{}");
 return (ж && typeof ж === "object" && !Array.isArray(ж)) ? ж : {};
 } catch (e) {
 return {};
 } }
function сэтгэгдэлАвах(номId) {
 const ж = сэтгэгдэлБүхАвах()[String(номId)];
 return Array.isArray(ж) ? ж : [];
 }
function сэтгэгдэлЖагсаалтЗурах(номId) {
  const жагс = document.getElementById("setgegdelJagsaalt");
  if (!жагс) return;
  const бүх = сэтгэгдэлАвах(номId).slice().sort((a, b) => new Date(b.огноо) - new Date(a.огноо));
  жагс.innerHTML = бүх.length ? бүх.map(с => {    const dynImg = (с && с.зураг) ? ('<img src="' + с.зураг + '" alt="">') : (с && с.мэйл ? userAvatarHtml(с.мэйл) : "");    const авЗураг = dynImg      ? ('<span class="setgegdel-avatar">' + dynImg + '</span>')      : '<span class="setgegdel-avatar">' + htmlЭскейп(String((с && с.нэр) || "З").charAt(0).toUpperCase()) + '</span>';    return '<div class="setgegdel-kart">' +      '<div class="setgegdel-tolgoi">' + авЗураг + '<strong>' + htmlЭскейп(с.нэр || "Зочин") + '</strong><span class="setgegdel-od">' + одХаруулах(с.од) + '</span></div>' +      '<small class="setgegdel-ognoo">' + (с.огноо ? new Date(с.огноо).toLocaleString("mn-MN") : "") + '</small>' +      '<p>' + htmlЭскейп(с.текст || "") + '</p>' +    '</div>';  }).join("") : '<p class="setgegdel-hooson">Сэтгэгдэл байхгүй. Эхний сэтгэгдлийг та бичнэ үү!</p>';
}
window.сэтгэгдэлЖагсаалтЗурах = сэтгэгдэлЖагсаалтЗурах;
function previewХуудсууд(ном) {
  const сэдэвМөр = ном.topic ? String(ном.topic).toLowerCase() : "номын";
  const өгүүлбэрүүд = [    "Энэ бүлэгт «" + ном.title + "» номын гол санаа аажмаар дэлгэгдэж, уншигчийг " + сэдэвМөр + " ертөнцөөр аялуулна.",    ном.author + "-ийн бичлэгийн хэв маяг нь энгийн хэрнээ гүнзгий; уншигч хуудас бүрд шинэ санаа олж авна.",    "Гол дүрийн шийдвэр бүр амьдралын үнэт зүйлс — хайр, тэвчээр, ухаарал — руу хөтөлдөг.",    "Зохиолын энэ хэсэгт үйл явдал хурдасч, уншигч дараагийн хуудсыг тэсэн ядан хүлээнэ.",    "Зохиолч өдөр тутмын амьдралаас сэдэвлэсэн жишээгээр дамжуулан " + сэдэвМөр + " сэдвийг ойлгомжтой болгодог.",    "Энэ хуудсанд гарсан санаа нь номын төгсгөлд эргэн холбогдож, бүрдэл утгыг бүтээнэ."  ];
  const эхлэх = (Number(ном.id) || 0) % өгүүлбэрүүд.length;
  return [    {
 гарчиг: "Нүүр + товч танилцуулга", текст: ["«" + ном.title + "» — " + ном.author + ".", ном.short || ном.description || ""] },    {
 гарчиг: "Эхлэлээс (1-р хэсэг)", текст: [өгүүлбэрүүд[эхлэх] + " " + өгүүлбэрүүд[(эхлэх + 2) % өгүүлбэрүүд.length]] },    {
 гарчиг: "Дундаас (2-р хэсэг)", текст: [өгүүлбэрүүд[(эхлэх + 1) % өгүүлбэрүүд.length] + " " + өгүүлбэрүүд[(эхлэх + 3) % өгүүлбэрүүд.length]] },    {
 гарчиг: "Номын мэдээлэл", текст: [(ном.description || ""), "Хуудас: " + ном.pages + " • Хэвлэгдсэн он: " + ном.year + " • Хэл: " + (ном.language || "Монгол хэл") + " • Насны ангилал: " + (ном.age || "Бүх нас") + "."] }  ];
}
function previewНээх(id) {
  const ном = window.НомАвах(id);
  if (!ном) return;
  previewНомId = ном.id;
  previewХуудасИндекс = 0;
  previewЗурах();
  document.getElementById("previewModal").classList.add("нээлттэй");
}
function previewЗурах() {
  const ном = window.НомАвах(previewНомId);
  if (!ном) return;
  const дотор = document.getElementById("previewDotor");
  if (!дотор) return;
  const хуудсууд = previewХуудсууд(ном);
  if (previewХуудасИндекс < 0) previewХуудасИндекс = 0;
  if (previewХуудасИндекс >= хуудсууд.length) previewХуудасИндекс = хуудсууд.length - 1;
  const х = хуудсууд[previewХуудасИндекс];
  дотор.innerHTML =    '<div class="preview-top"><img src="' + ном.image + '" alt="' + ном.title + ' хавтас" onerror="зурагАлдаа(this, window.НомАвах(' + ном.id + '))">' +    '<div><h3>' + ном.title + '</h3><small>' + ном.author + ' • ' + ном.category + ' • ' + ном.topic + '</small></div></div>' +    '<div class="preview-huudas"><h4>' + х.гарчиг + '</h4>' + х.текст.map(м => "<p>" + м + "</p>").join("") + '</div>' +    '<div class="preview-nav"><button type="button" data-pv="prev"' + (previewХуудасИндекс === 0 ? " disabled" : "") + '>← Өмнөх</button>' +    '<span class="preview-медээ">' + (previewХуудасИндекс + 1) + " / " + хуудсууд.length + '</span>' +    '<button type="button" data-pv="next"' + (previewХуудасИндекс >= хуудсууд.length - 1 ? " disabled" : "") + '>Дараах →</button></div>' +    '<p class="preview-тэмдэглэл">Урьдчилсан танилцуулга — бүтэн эхийг дэлгүүрээс худалдан авч уншаарай.</p>';
}
function previewХаах() {
  const м = document.getElementById("previewModal");
  if (м) м.classList.remove("нээлттэй");
  previewНомId = null;
}
window.previewНээх = previewНээх;
window.previewХаах = previewХаах;
function зохиолчНээх(нэр) {
  const номынЖагс = номнууд.filter(n => n.author === нэр);
  if (!номынЖагс.length) return;
  const дотор = document.getElementById("zohiolchModalDotor");
  if (!дотор) return;
  const эхний = номынЖагс[0];
  const ангиллууд = [...new Set(номынЖагс.map(n => n.category))].join(", ");
  const сэдвүүд = [...new Set(номынЖагс.map(n => n.topic))].join(", ");
  const дундаж = номынЖагс.reduce((с, н) => с + номҮнэлгээ(н), 0) / номынЖагс.length;
  const танилцуулга = зохиолчТанилцуулга[нэр] || (нэр + " нь " + ангиллууд + " төрлөөр " + номынЖагс.length + " ном бичсэн зохиолч юм.");
  дотор.innerHTML =    '<div class="zohiolch-delgerengui">' +      зохиолчЗуранДүр(нэр, эхний.өнгө1, эхний.өнгө2, "zohiolch-tom") +      '<div><h2>' + нэр + '</h2>' +      '<p><strong>Номын тоо:</strong> ' + номынЖагс.length + ' ном</p>' +      '<p><strong>Төрөл:</strong> ' + ангиллууд + '</p>' +      '<p><strong>Сэдэв:</strong> ' + сэдвүүд + '</p>' +      '<p><strong>Дундаж үнэлгээ:</strong> ' + одХаруулах(Math.round(дундаж * 10) / 10) + '</p>' +      '<p><strong>Товч танилцуулга:</strong> ' + танилцуулга + '</p></div>' +    '</div>' +    '<h3 class="zohiolch-nom-garchig">Зохиолчийн ном (' + номынЖагс.length + ')</h3>' +    '<div class="kart-tor">' + номынЖагс.map(картҮүсгэх).join("") + '</div>';
  document.getElementById("zohiolchModal").classList.add("нээлттэй");
}
window.зохиолчНээх = зохиолчНээх;
// ---------- Сагс ----------
function сагсАвах() {
 try {
 const с = JSON.parse(localStorage.getItem("sags:" + хэрэглэгчТүлхүүрАвах()) || "[]");
 return Array.isArray(с) ? с : [];
 } catch (e) {
 return [];
 } }
function сагсХадгалах(сагс) {
 try {
 localStorage.setItem("sags:" + хэрэглэгчТүлхүүрАвах(), JSON.stringify(сагс));
 } catch (e) {
} сагсТооШинэчлэх();
 }
function сагсТооШинэчлэх() {
  const эл = document.getElementById("sagsToo");
  if (!эл) return;
  const тоо = сагсАвах().reduce((с, м) => с + (Number(м.тоо) || 0), 0);
  эл.textContent = тоо;
  const мобайл = document.getElementById("sagsTooMobile");
  if (мобайл) мобайл.textContent = тоо;
}
function сагсандНэмэх(id, тоо) {
  тоо = Number(тоо) || 1;
  const ном = window.НомАвах(id);
  if (!ном) return;
  const үлд = Number(ном.stock) || 0;
  if (үлд <= 0) {
 мэдэгдэл("«" + ном.title + "» дууссан байна.");
 return;
 }  const сагс = сагсАвах();
  const олсон = сагс.find(м => м.id === Number(id));
  const одоо = олсон ? (Number(олсон.тоо) || 0) : 0;
  if (одоо + тоо > үлд) {
    if (олсон) олсон.тоо = үлд;
 else сагс.push({ id: Number(id), тоо: үлд });
    сагсХадгалах(сагс);
    try { сагсЗурах(); } catch (e) {}    мэдэгдэл("Үлдэгдлээс их байна — «" + ном.title + "» үлдэгдэл: " + үлд + ". Сагсанд " + үлд + " ширхгээр тааруулав.");
    return;
  }  if (олсон) олсон.тоо += тоо;
  else сагс.push({ id: Number(id), тоо: тоо });
  сагсХадгалах(сагс);
  try {
 сагсЗурах();
 } catch (e) {
}  мэдэгдэл("«" + ном.title + "» сагсанд нэмэгдлээ.");
}
window.сагсандНэмэх = сагсандНэмэх;
function сагсЗурах() {
  const жагс = document.getElementById("sagsJagsaalt");
  if (!жагс) return;
  const сагс = сагсАвах();
  const нийтЭл = document.getElementById("sagsNiit");
  if (!сагс.length) {
    жагс.innerHTML = '<p style="text-align:center;padding:20px;">Таны сагс хоосон байна.</p>';
    if (нийтЭл) нийтЭл.textContent = мөнгөТооцоо(0);
    return;
  }  let нийт = 0;
  жагс.innerHTML = сагс.map(м => {    const ном = window.НомАвах(м.id);    if (!ном) return "";    const дэд = (Number(ном.price) || 0) * (Number(м.тоо) || 0);    нийт += дэд;    return '<div class="sags-mөр">' +      '<img class="sags-зураг" src="' + ном.image + '" alt="' + ном.title + ' номын хавтас" loading="lazy" onerror="зурагАлдаа(this, window.НомАвах(' + ном.id + '))">' +      '<div style="flex:1;"><strong>' + ном.title + '</strong><br><small>' + мөнгөТооцоо(ном.price) + ' × ' + м.тоо + ' = ' + мөнгөТооцоо(дэд) + '</small></div>' +      '<div class="too-tovch"><button type="button" data-suu="хасах" data-id="' + ном.id + '">−</button><span>' + м.тоо + '</span><button type="button" data-suu="нэмэх" data-id="' + ном.id + '">+</button><button type="button" data-suu="устгах" data-id="' + ном.id + '" class="saaral">Устгах</button></div>' +    '</div>';  }).join("");
  if (нийтЭл) нийтЭл.textContent = мөнгөТооцоо(нийт);
}
// ---------- Үлдэгдэл + худалдан авалт ----------
function үлдэгдэлХадгалах(ном) {
  try {
    const customs = захиалгатУнших("customBooks", []);
    const idx = customs.findIndex(т => (ном.uid && т.uid === ном.uid) || (т.title === ном.title && т.author === ном.author));
    if (idx >= 0) { customs[idx].stock = ном.stock; localStorage.setItem("customBooks", JSON.stringify(customs)); return; }    const зассан = захиалгатУнших("bookEdit", {});
    if (Number(ном.id) < 10000) {      const х = зассан[ном.id] || {};      х.category = ном.category; х.price = ном.price; х.stock = ном.stock;      зассан[ном.id] = х;    } else {      зассан["c" + ном.id] = { category: ном.category, price: ном.price, stock: ном.stock };      if (ном.uid) зассан[ном.uid] = { category: ном.category, price: ном.price, stock: ном.stock };    }    localStorage.setItem("bookEdit", JSON.stringify(зассан));
  } catch (e) {
}}
window.үлдэгдэлХадгалах = үлдэгдэлХадгалах;
// Бэлгийн картын худалдах үнэ: мөнгөн карт — дүн; хувийн карт — хувь × 1000₮
function худалдахКартҮнэ(к) {
  if (!к) return 0;
  return к.төрөл === "хувь" ? (Number(к.дүн) || 0) * 1000 : (Number(к.дүн) || 0);
}
function худалдахМөрүүд() {
  if (шуудХудалдахКарт) {
    const input = document.getElementById("tooShirheg");
    const тш = Math.max(1, Number((input || {}).value) || 1);
    return [{ ном: { id: "beleg:" + шуудХудалдахКарт.id, title: шуудХудалдахКарт.title, author: "Бэлгийн карт", price: худалдахКартҮнэ(шуудХудалдахКарт), stock: 99 }, тоо: тш }];
  }
  if (шуудХудалдахНом) {
    const input = document.getElementById("tooShirheg");
    const тш = Math.max(1, Number((input || {}).value) || 1);
    return [{ ном: шуудХудалдахНом, тоо: тш }];
  }  return сагсАвах().map(м => {    const н = window.НомАвах(м.id);    return н ? { ном: н, тоо: Number(м.тоо) || 0 } : null;  }).filter(Boolean);
}
window.худалдахМөрүүд = худалдахМөрүүд;
function худалдахНээх(ганцНомId) {
  if (!нэвтэрсэнБайх()) return;
  const картаарХудалдах = !!шуудХудалдахКарт;
  if (!картаарХудалдах) шуудХудалдахКарт = null;
  шуудХудалдахНом = картаарХудалдах ? null : (ганцНомId ? window.НомАвах(ганцНомId) : null);
  сагснаасХудалдах = картаарХудалдах ? false : !ганцНомId;
  const форм = document.getElementById("tulburForm");
  if (форм) форм.style.display = "flex";
  const амжилт = document.getElementById("zahialgaAmjilt");
  if (амжилт) амжилт.style.display = "none";
  const submitBtn = document.getElementById("tulburSubmit");
  if (submitBtn) submitBtn.disabled = false;
  try {
    const нэв = нэвтэрсэнАвах();
    if (нэв) {      const эм = document.getElementById("email");      if (эм && !эм.value && нэв.мэйл) эм.value = нэв.мэйл;      const нр = document.getElementById("ner");      if (нр && !нр.value && нэв.ner && нэв.role !== "admin") нр.value = нэв.ner;    }  } catch (e) {
}  const tooМөр = document.getElementById("tooShirhegМөр");
  const tooInput = document.getElementById("tooShirheg");
  if (шуудХудалдахКарт) {
    if (tooМөр) tooМөр.style.display = "flex";
    if (tooInput) { tooInput.value = 1; tooInput.min = 1; tooInput.max = 99; }
  } else if (шуудХудалдахНом) {
    if (tooМөр) tooМөр.style.display = "flex";
    if (tooInput) { tooInput.value = 1; tooInput.min = 1; tooInput.max = Math.max(0, Number(шуудХудалдахНом.stock) || 0); }  } else {
    if (!сагсАвах().length) { мэдэгдэл("Таны сагс хоосон байна."); return; }    if (tooМөр) tooМөр.style.display = "none";
  }  try {
 хотСонголтДүүргэх("hurgeltHot");
 } catch (e) {
}  худалдахТооцоо();
  try {
    ["kartCvv", "kartDugaar"].forEach(id => { const x = document.getElementById(id); if (x) x.value = ""; });
    const бэ = document.getElementById("kartBrand");
 if (бэ) бэ.textContent = "";
    const алдааЭл = document.getElementById("kartАлдаа");
 if (алдааЭл) алдааЭл.style.display = "none";
    сүүлийнТөлбөрRef = "";
    qpayОроншаалЗогсоох();
    const тх = document.getElementById("tolborHelber");
    if (тх) { const дт = (тохиргооАвах() || {}).payDefault; if (ТОЛБОР_АРГУУД.includes(дт)) тх.value = дт; }    толборХайрцагШинэчлэх();
  } catch (e) {
}  const модал = document.getElementById("tulburModal");
  if (модал) модал.classList.add("нээлттэй");
  const нм = document.getElementById("nomModal");
  if (нм) нм.classList.remove("нээлттэй");
  const зм = document.getElementById("zohiolchModal");
  if (зм) зм.classList.remove("нээлттэй");
}
window.худалдахНээх = худалдахНээх;
function худалдахТооцоо() {
  const мөрүүд = худалдахМөрүүд();
  let бараа = 0;
  мөрүүд.forEach(м => { бараа += (Number(м.ном.price) || 0) * м.тоо; });
  const медээ = document.getElementById("tulburNomMedee");
  if (медээ) {
    if (шуудХудалдахКарт) {
      const м = мөрүүд[0];
      медээ.innerHTML = '<p><strong>Бэлгийн карт:</strong> ' + htmlЭскейп(м.ном.title) + ' — ' + мөнгөТооцоо(м.ном.price) + ' × ' + м.тоо + ' = ' + мөнгөТооцоо(м.ном.price * м.тоо) + '</p>' +
        '<p class="t-үлд">Төлбөр баталгаажсаны дараа бэлгийн код шууд таны үлдэгдэлд идэвхжинэ.</p>';
    } else if (шуудХудалдахНом && мөрүүд.length) {      const м = мөрүүд[0];      const үлд = Number(м.ном.stock) || 0;      медээ.innerHTML = '<p><strong>Ном:</strong> ' + м.ном.title + ' — ' + мөнгөТооцоо(м.ном.price) + ' × ' + м.тоо + ' = ' + мөнгөТооцоо(м.ном.price * м.тоо) + '</p>' +        '<p class="t-үлд' + (м.тоо > үлд ? " хэтэрсэн" : "") + '">Үлдэгдэл: ' + үлд + ' ширхэг</p>';    } else if (!шуудХудалдахНом) {      медээ.innerHTML = мөрүүд.length        ? мөрүүд.map(м => {            const үлд = Number(м.ном.stock) || 0;            return '<div class="tulbur-мөр"><span class="t-нэр"><strong>' + м.ном.title + '</strong> <small>' + мөнгөТооцоо(м.ном.price) + ' × ' + м.тоо + ' = ' + мөнгөТооцоо(м.ном.price * м.тоо) + '</small></span>' +              '<span class="t-үлд' + (м.тоо > үлд ? " хэтэрсэн" : "") + '">үлд: ' + үлд + '</span></div>';          }).join("") +          '<p style="margin-top:6px;"><strong>Сагсанд:</strong> ' + мөрүүд.length + ' төрөл, ' + мөрүүд.reduce((с, м) => с + м.тоо, 0) + ' ширхэг ном</p>'        : '<p>Сагс хоосон байна.</p>';    }  }  const хэтэрсэн = мөрүүд.filter(м => м.тоо > (Number(м.ном.stock) || 0));
  const анхаа = document.getElementById("tooАнхааруулга");
  const submitBtn = document.getElementById("tulburSubmit");
  if (хэтэрсэн.length) {
    if (анхаа) {      анхаа.innerHTML = "⚠ Үлдэгдлээс их байна: " + хэтэрсэн.map(м => "«" + м.ном.title + "» (хүссэн " + м.тоо + ", үлдэгдэл " + (Number(м.ном.stock) || 0) + ")").join("; ") + ". Тоогоо бууруулна уу.";      анхаа.classList.add("харагдах");      анхаа.style.display = "block";    }    if (submitBtn) submitBtn.disabled = true;
  } else {
    if (анхаа) { анхаа.classList.remove("харагдах"); анхаа.style.display = "none"; }    if (submitBtn) submitBtn.disabled = false;
  }  const т = тохиргооАвах();
  const хөнгөлөлт = бэлэгХөнгөлөлтТооцох(бараа);
  const дараахБараа = бараа - хөнгөлөлт;
  const хотЭл = document.getElementById("hurgeltHot");
  const сонгосонХот = хотЭл ? хотЭл.value : "";
  const хт = хүргэлтТооцоолох(сонгосонХот, дараахБараа);
  const хүргэлт = хт.ok ? хт.fee : 0;
  const бэ = document.getElementById("baraaUne");
  if (бэ) бэ.textContent = мөнгөТооцоо(бараа);
  const бх = document.getElementById("belegHasah");
  if (бх) бх.textContent = "−" + мөнгөТооцоо(хөнгөлөлт);
  const хэ = document.getElementById("hurgeltUne");
  if (хэ) хэ.textContent = !хт.ok ? "—" : (хүргэлт === 0 ? "Үнэгүй" : мөнгөТооцоо(хүргэлт));
  const тэмд = document.getElementById("hurgeltТэмдэглэл");
  if (тэмд) тэмд.textContent = хт.ok ? хт.тайлбар : хт.алдаа;
  if (!хт.ok) {
 const сд = document.getElementById("tulburSubmit");
 if (сд) сд.disabled = true;
 }  const тд = document.getElementById("tolohDun");
  if (тд) тд.textContent = мөнгөТооцоо(дараахБараа + хүргэлт);
  try {
 const qb = document.getElementById("qpayBox");
 if (qb && qb.style.display !== "none") qpayУрьдчилсанЗурах();
 } catch (e) {
}}
window.худалдахТооцоо = худалдахТооцоо;
function имэйлЗөв(мэйл) {
 return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(мэйл || ""));
 }
// ---------- Онлайн төлбөр: банкны карт + QPay (бодит QR) ----------
// QPay: захиалга баталгаажих хүсэлт хийгдсэний дараа сервер QPay-д бодит
// инвойс үүсгэж, түүний qr_code / qr_image_url-ээр QR кодыг дүрсэлж харуулна.
// Серверийн QP_CODE, QP_SECRET, QP_INVOICE_CODE тохиргоо байхгүй бол QR
// ирэхгүй — зохиомол QR хуурамчаар харуулахгүй, тохиргооны чиглэл харагдана.
const ТОЛБОР_АРГУУД = ["Банкны картаар төлөх", "QPay-ээр төлөх"];
let толборИлгээжБайна = false;
let сүүлийнТөлбөрRef = "";
function толборАргаАвах() {
 const эл = document.getElementById("tolborHelber");
 const в = эл ? эл.value : "";
 return ТОЛБОР_АРГУУД.includes(в) ? в : ТОЛБОР_АРГУУД[0];
 }
function картЦифр(с) {
 return String(с || "").replace(/\D/g, "");
 }
function картБрэнд(цифр) {
  цифр = картЦифр(цифр);
  if (/^4/.test(цифр)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(цифр)) return "Mastercard";
  if (/^62/.test(цифр)) return "UnionPay";
  if (/^3[47]/.test(цифр)) return "Amex";
  return "";
}
function лунШалгах(цифр) {
  цифр = картЦифр(цифр);
  if (цифр.length < 15 || цифр.length > 19) return false;
  let нийлбэр = 0, хоёр = false;
  for (let i = цифр.length - 1; i >= 0; i--) {
 let о = Number(цифр[i]);
 if (хоёр) { о *= 2; if (о > 9) о -= 9; } нийлбэр += о;
 хоёр = !хоёр;
 }  return нийлбэр % 10 === 0;
}
function картВалидац(оролт) {
  const нэр = String(оролт.нэр || "").trim();
  const цифр = картЦифр(оролт.дугаар);
  const хугацаа = String(оролт.хугацаа || "").trim();
  const cvv = String(оролт.cvv || "").trim();
  if (!нэр) return {
 ok: false, алдаа: "Карт эзэмшигчийн нэрийг оруулна уу." };
  if (цифр.length < 12 || цифр.length > 19) return {
 ok: false, алдаа: "Картын дугаар 12–19 тоо байх ёстой." };
  const таарах = хугацаа.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!таарах) return {
 ok: false, алдаа: "Дуусах хугацааг MM/YY форматаар оруулна уу." };
  if (!/^\d{3,4}$/.test(cvv)) return {
 ok: false, алдаа: "CVV/CVC код 3–4 оронтой байх ёстой." };
  return {
 ok: true, брэнд: картБрэнд(цифр) || "Карт", сүүл4: цифр.slice(-4) };
}
window.лунШалгах = лунШалгах;
window.картВалидац = картВалидац;
window.картБрэнд = картБрэнд;
// Хадгалсан карт: зөвхөн маск + лавлагаа (бүрэн дугаар, CVV хэзээ ч хадгалагдахгүй)
function картТүлхүүр() {
 try {
 const н = нэвтэрсэнАвах();
 if (н && н.мэйл) return "хадгалсанКарт:" + String(н.мэйл).trim().toLowerCase();
 } catch (e) {
} return null;
 }
function хадгалсанКартАвах() {
 const т = картТүлхүүр();
 if (!т) return [];
 try {
 const ж = JSON.parse(localStorage.getItem(т) || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function хадгалсанКартХадгалах(ж) {
 const т = картТүлхүүр();
 if (!т) return false;
 try {
 localStorage.setItem(т, JSON.stringify(ж));
 return true;
 } catch (e) {
 return false;
 } }
function хадгалсанКартСонголтДүүргэх() {
  const сонголт = document.getElementById("hadgalsanKartSongolt");
  if (!сонголт) return;
  const ж = хадгалсанКартАвах();
  сонголт.innerHTML = '<option value="">Шинэ картаар төлөх</option>' + ж.map(к =>    '<option value="' + к.id + '">' + htmlЭскейп(к.брэнд || "Карт") + ' •••• ' + htmlЭскейп(к.сүүл4 || "••••") + (к.үндсэн ? " (үндсэн)" : "") + '</option>').join("");
}
function хадгалсанКартСонгосон() {
  const сонголт = document.getElementById("hadgalsanKartSongolt");
  const id = сонголт ? сонголт.value : "";
  if (!id) return null;
  return хадгалсанКартАвах().find(к => к.id === id) || null;
}
function толборХайрцагШинэчлэх() {
  const арга = толборАргаАвах();
  const картBox = document.getElementById("kartTolborBox");
  const qpayBox = document.getElementById("qpayBox");
  const мор = document.getElementById("hadgalsanKartMor");
  const хадгалсан = хадгалсанКартСонгосон();
  const картАрга = арга === ТОЛБОР_АРГУУД[0];
  if (мор) {
 const ж = хадгалсанКартАвах();
 мор.style.display = (картАрга && ж.length) ? "block" : "none";
 }  хадгалсанКартСонголтДүүргэх();
  if (картBox) картBox.style.display = (картАрга && !хадгалсан) ? "block" : "none";
  if (qpayBox) {
 qpayBox.style.display = арга === ТОЛБОР_АРГУУД[1] ? "block" : "none";
 if (арга === ТОЛБОР_АРГУУД[1]) { try { qpayУрьдчилсанЗурах(); } catch (e) {} }
 else qpayОроншаалЗогсоох();
 }  const алдаа = document.getElementById("kartАлдаа");
  if (алдаа) {
 алдаа.style.display = "none";
 алдаа.textContent = "";
 }}
let qpayОроншаал = null;
function qpayОроншаалЗогсоох() { if (qpayОроншаал) { try { clearInterval(qpayОроншаал); } catch (e) {} qpayОроншаал = null; } }
function qpayАлдааЗурах(текст) {
  const ал = document.getElementById("qpayАлдаа");
  if (!ал) return;
  if (текст) { ал.textContent = текст; ал.style.display = "block"; }
  else { ал.textContent = ""; ал.style.display = "none"; }
}
function qpayАчаалагчЗурах(текст) {
  const эк = document.getElementById("qpayQrHairtsag"); if (эк) эк.style.display = "block";
  const ст = document.getElementById("qpaySetupMsg"); if (ст) ст.style.display = "none";
  const эр = document.getElementById("qpayQr");
  if (эр) эр.innerHTML = '<div class="qpay-qr-хүлээлт"><span class="qpay-spinner"></span>' + (текст || "QR код үүсгэж байна…") + '</div>';
  const ин = document.getElementById("qpayQrInfo");
  if (ин) ин.innerHTML = "";
}
// Бодит инвойсын QR-ийг дүрсэлнэ: эхлээд QPay-ийн өөрийн зураг, тийм бол
// хэрэггүй qr_code тэмдэгтээс QR дүрсэлэгч сангийн (qrcode.min.js) тусламжтай.
function qpayQRДүрсэл(д) {
  const эр = document.getElementById("qpayQr");
  if (!эр) return;
  эр.innerHTML = "";
  if (д.qrЗурагUrl) {
    const з = document.createElement("img");
    з.className = "qpay-qr-зураг";
    з.src = д.qrЗурагUrl;
    з.alt = "QPay QR код";
    эр.appendChild(з);
  } else if (д.qrТекст) {
    if (window.QRCode && window.QRCode.CorrectLevel) {
      const ор = document.createElement("div");
      ор.className = "qpay-qr-ор";
      эр.appendChild(ор);
      try { new window.QRCode(ор, { text: String(д.qrТекст), width: 228, height: 228, correctLevel: window.QRCode.CorrectLevel.M }); }
      catch (e) { эр.innerHTML = '<div class="qpay-qr-алдаа">QR кодыг дүрсэлж чадсангүй. "Шинэ QR авах" товчийг дахин дарна уу.</div>'; }
    } else эр.innerHTML = '<div class="qpay-qr-алдаа">QR дүрсэлэгч санг (qrcode.min.js) ачааллаж чадсангүй. Хуудсыг шинэчилж дахин оролдоно уу.</div>';
  } else эр.innerHTML = '<div class="qpay-qr-алдаа">QR код байхгүй байна. "Шинэ QR авах" товчийг дахин дарна уу.</div>';
}
// Захиалга баталгаажсаны дараа бодит инвойсоо QR-ийг авч харуулна (4 сек
// болгонд төлбөрийн төлөвийг авто шалгана — polling).
async function qpayУрьдчилсанЗурах() {
  const дүнЭл = document.getElementById("qpayDun");
  try { if (дүнЭл) дүнЭл.textContent = мөнгөТооцоо(худалдахНийтДүн()); } catch (e) {
}  const refЭл = document.getElementById("qpayRef");
  if (refЭл) refЭл.textContent = сүүлийнТөлбөрRef || "—";
  qpayОроншаалЗогсоох();
  if (!сүүлийнТөлбөрRef) {
    const эк = document.getElementById("qpayQrHairtsag"); if (эк) эк.style.display = "none";
    qpayТөлөвЗурах("хүлээгдэж буй", "Эхлээд захиалгаа баталгаажуулна уу.");
    return;
  }
  qpayАчаалагчЗурах("QR код үүсгэж байна…");
  qpayАлдааЗурах("");
  let д = null;
  try {
    const хариу = await fetch("/api/tolov/" + encodeURIComponent(сүүлийнТөлбөрRef) + "/qpay", { method: "POST" });
    д = await хариу.json().catch(() => null);
  } catch (e) {
}  const чирг = document.getElementById("qpayBox");
  if (чирг && чирг.style.display === "none") return;
  if (!д || !д.ok || !д.төлбөр) {
    const эр2 = document.getElementById("qpayQr");
    if (эр2) эр2.innerHTML = '<div class="qpay-qr-алдаа">QR код авахад алдаа гарлаа. Сервертэй холболтоо шалгаад "Шинэ QR авах" товчийг дахин дарна уу.</div>';
    qpayТөлөвЗурах("алдаа", "QR код авахад алдаа гарлаа. Дахин оролдоно уу.");
    return;
  }
  const т = д.төлбөр, q = (д.qpay || {});
  try { if (дүнЭл && т.дүн != null) дүнЭл.textContent = мөнгөТооцоо(т.дүн); } catch (e) {
}  if (q.тохируулагдсан === false) {
    // Түр зуурын (зохиомол) QR: бодит QPay инвойс байхгүй тул локал QR дүрсэлж харуулна.
    // Хуурамч төлбөр хийгдэхгүй — QPay апп дээр уншигдаад төлөгдөхгүй тул тэмдэглэсэн.
    const ст = document.getElementById("qpaySetupMsg"); if (ст) ст.style.display = "none";
    const түрАлдаа = document.getElementById("qpayАлдаа"); if (түрАлдаа) түрАлдаа.style.display = "none";
    qpayАлдааЗурах("");
    const түрQR = "QPAY-DEMO | REF: " + String(сүүлийнТөлбөрRef || "").replace(/[^ -~]/g, "") + " | AMOUNT: " + (т.дүн || 0) + " MNT | DEMO QR - NOT A REAL PAYMENT";
    qpayQRДүрсэл({ qrТекст: түрQR });
    const ин = document.getElementById("qpayQrInfo");
    if (ин) ин.innerHTML = '<div class="qpay-qr-мөр"><span>Дүн:</span> <strong>' + мөнгөТооцоо(т.дүн) + '</strong></div>' +
      '<div class="qpay-qr-мөр qpay-туршилт"><span>⚠ Туршилтын QR — QPay тохиргоо дутуу тул бодит төлбөрийн QR биш.</span></div>' +
      '<div class="qpay-qr-мөр"><small>Бодит QPay QR код: QP_CODE, QP_SECRET, QP_INVOICE_CODE тохируулсны дараа автоматаар гарна.</small></div>';
    qpayТөлөвЗурах("хүлээгдэж буй", "Төлбөр хүлээгдэж байна… (туршилтын горим — QPay тохиргоо дутуу)");
    return;
  }
  if (q.алдаа) {
    const эр2 = document.getElementById("qpayQr");
    if (эр2) эр2.innerHTML = '<div class="qpay-qr-алдаа">' + htmlЭскейп(q.алдаа) + '<br><small>"Шинэ QR авах" товчийг дарж дахин оролдоно уу.</small></div>';
    qpayТөлөвЗурах("алдаа", "QR код үүсгэж чадсангүй. Дахин оролдоно уу.");
    return;
  }
  qpayАлдааЗурах("");
  qpayQRДүрсэл(q);
  const ин = document.getElementById("qpayQrInfo");
  if (ин) ин.innerHTML = '<div class="qpay-qr-мөр"><span>Дүн:</span> <strong>' + мөнгөТооцоо(т.дүн) + '</strong></div>' +
    (q.invoiceId ? '<div class="qpay-qr-мөр"><span>Инвойс:</span> <span>' + htmlЭскейп(q.invoiceId) + '</span></div>' : "") +
    (q.шуудUrl ? '<div class="qpay-qr-мөр"><span>Шууд төлбөрийн линк:</span> <span class="qpay-линк">' + htmlЭскейп(q.шуудUrl) + '</span></div>' : "");
  if (т.төлөв === "төлөгдсөн") { qpayТөлөвЗурах("төлөгдсөн", "Төлбөр амжилттай ✓"); return; }
  qpayТөлөвЗурах("хүлээгдэж буй", "Төлбөр хүлээгдэж байна… (4 сек болгонд авто шалгана)");
  qpayОроншаал = setInterval(async () => {
    const б2 = document.getElementById("qpayBox");
    if (!б2 || б2.style.display === "none" || !сүүлийнТөлбөрRef) { qpayОроншаалЗогсоох(); return; }
    try {
      const х2 = await fetch("/api/tolov/" + encodeURIComponent(сүүлийнТөлбөрRef) + "/qpay-shinechleh", { method: "POST" });
      const д2 = await х2.json().catch(() => null);
      if (д2 && д2.ok && д2.төлөв === "төлөгдсөн") { qpayОроншаалЗогсоох(); qpayТөлөвЗурах("төлөгдсөн", "Төлбөр амжилттай төлөгдлөэ ✓"); }
    } catch (e) {}
  }, 4000);
}
function qpayТөлөвЗурах(төлөв, текст) {
  const эл = document.getElementById("qpayTolov");
  if (!эл) return;
  эл.textContent = текст;
  эл.style.background = төлөв === "төлөгдсөн" ? "#e8f5e9" : төлөв === "алдаа" ? "#fde8e8" : "#eef4fb";
  эл.style.borderColor = төлөв === "төлөгдсөн" ? "#b9dfc0" : төлөв === "алдаа" ? "#f0aaaa" : "#bcd3ee";
  эл.style.color = төлөв === "төлөгдсөн" ? "#2a7a3a" : төлөв === "алдаа" ? "#a00" : "#1e3a5f";
}
async function qpayТөлөвШалгах() {
  if (!сүүлийнТөлбөрRef) {
 qpayТөлөвЗурах("хүлээгдэж буй", "Эхлээд захиалгаа баталгаажуулна уу.");
 return;
 }  qpayТөлөвЗурах("хүлээгдэж буй", "Төлбөр шалгаж байна…");
  let д = null;
  try {
    const хариу = await fetch("/api/tolov/" + encodeURIComponent(сүүлийнТөлбөрRef) + "/qpay-shinechleh", { method: "POST" });
    д = await хариу.json().catch(() => null);
  } catch (e) {
}  if (!д || !д.ok) {
 qpayТөлөвЗурах("хүлээгдэж буй", "Төлбөр хүлээгдэж байна… (сервер холбогдоогүй)");
 return;
 }  if (д.qpayТохируулагдсан === false) qpayТөлөвЗурах("хүлээгдэж буй", "Төлбөр хүлээгдэж байна… (QPay тохиргоо дутуу)");
  else if (д.төлөв === "төлөгдсөн") { qpayОроншаалЗогсоох(); qpayТөлөвЗурах("төлөгдсөн", "Төлбөр амжилттай ✓"); }
  else qpayТөлөвЗурах("хүлээгдэж буй", "Төлбөр хүлээгдэж байна… (QPay төлбөр хараахан орж ирээгүй)");
}
async function толборИнтентҮүсгэх(ачаа) {
  try {
    const хариу = await fetch("/api/tolov/intent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ачаа) });
    const д = await хариу.json().catch(() => null);
    if (хариу.ok && д && д.ok) return д;
  } catch (e) {
}  return null;
}
function худалдахНийтДүн() {
  try {
    const мөрүүд = худалдахМөрүүд();
    const бараа = мөрүүд.reduce((с, м) => с + (Number(м.ном.price) || 0) * м.тоо, 0);
    const хөнг = бэлэгХөнгөлтТооцох(бараа);
    const хотЭл = document.getElementById("hurgeltHot");
    const хт = хүргэлтТооцоолох(хотЭл ? хотЭл.value : "", бараа - хөнг);
    return (бараа - хөнг) + (хт.ok ? хт.fee : 0);
  } catch (e) {
 return 0;
 }}
// ---------- Хэрэглэгч / профайл ----------
function хэрэглэгчШинэчлэх() {
  const нэвтэрсэн = нэвтэрсэнАвах();
  try { document.body.classList.toggle("админ-холбоо-далд", админБайгаа() === true); } catch (e) {}
  const нэрЭл = document.getElementById("nevtrehNer");
  const tabs = document.getElementById("authTabs");
  const формН = document.getElementById("nevtrehForm");
  const формБ = document.getElementById("burtguulehForm");
  const хэсэг = document.getElementById("nevtersenHeseg");
  const админПанел = document.getElementById("adminPanel");
  const табАдмин = document.getElementById("tabAdmin");
  if (нэвтэрсэн) {
    const админ = нэвтэрсэн.role === "admin";
    if (нэрЭл) нэрЭл.textContent = админ ? "Админ" : нэвтэрсэн.ner;
    const товч = document.getElementById("nevtrehTovch");
    if (товч) {      товч.classList.toggle("админ-нэвтэрсэн", админ);      let headPic = "";      if (!админ) { try { headPic = профайлАвах().зураг || ""; } catch (e) {} }      let headImg = null;      try { headImg = document.getElementById("nevtrehAvatar"); } catch (e) {}      if (!headImg) {        try { headImg = document.createElement("img"); headImg.id = "nevtrehAvatar"; headImg.alt = ""; товч.insertBefore(headImg, товч.firstChild); } catch (e) { headImg = null; }      }      if (headPic && headImg) { try { headImg.src = headPic; } catch (e) {} товч.classList.add("avatar-mode"); }      else { товч.classList.remove("avatar-mode"); }      товч.title = админ ? "Админ хяналт руу буцах" : "Миний профайл руу буцах";    }    if (tabs) tabs.style.display = "none";
    if (формН) формН.style.display = "none";
    if (формБ) формБ.style.display = "none";
    const формС = document.getElementById("nuutsSerguulehForm");
    if (формС) формС.style.display = "none";
    if (хэсэг) хэсэг.style.display = "block";
    const нэвтрэхГарчиг = document.getElementById("nevtrehGarchig");
    if (нэвтрэхГарчиг) нэвтрэхГарчиг.style.display = "none";
    const мэнд = document.getElementById("nevtersenMend");
    if (мэнд) мэнд.textContent = админ ? "Админ хяналт" : "Тавтай морил, " + нэвтэрсэн.ner + "!";
    const пм = document.getElementById("profileEmail");
    if (пм) пм.textContent = нэвтэрсэн.мэйл || "";
    const ав = document.getElementById("profileAvatar");
    if (ав) {      let avPic = "";      if (!админ) { try { avPic = профайлАвах().зураг || ""; } catch (e) {} }      if (avPic) {        try { ав.innerHTML = ""; } catch (e) {}        try { ав.innerHTML = '<img src="' + avPic + '" alt="">'; } catch (e) {}      } else {        try { ав.innerHTML = ""; } catch (e) {}        ав.textContent = (админ ? "А" : (нэвтэрсэн.ner || "Х")).charAt(0).toUpperCase();      }    }    const рол = document.getElementById("profileRole");
    if (рол) рол.style.display = админ ? "inline-block" : "none";
    const пт = document.getElementById("profileTabs");
    if (пт) пт.style.display = "flex";
    if (админПанел) админПанел.style.display = "none";
    if (табАдмин) табАдмин.style.display = "none";
    const сонирхолШошго = document.getElementById("tabSonirhol");
    if (сонирхолШошго) сонирхолШошго.textContent = админ ? "Админы дуртай ❤" : "Миний сонирхсон ❤";
    const tz = document.getElementById("tabZahialga");
    const ts = document.getElementById("tabSonirhol");
    const tt2 = document.getElementById("tabTurees");
    const tk2 = document.getElementById("tabKart");
    const тб2 = document.getElementById("tabBeleg");
    const tp2 = document.getElementById("tabProfail");
    const пз = document.getElementById("profileZahialga");
    const пс = document.getElementById("profileSonirhol");
    const пт2 = document.getElementById("profileTurees");
    const пк2 = document.getElementById("profileKart");
    const пб2 = document.getElementById("profileBeleg");
    const пп2 = document.getElementById("profileProfail");
    if (табАдмин) табАдмин.style.display = "none";
    if (админ) {      
// Админ: зөвхөн "Сонирхсон" + "Миний профайл" таб харагдана; эхлээд зөвхөн профайл      
[tz, tt2, tk2, тб2].forEach(x => { if (x) { x.style.display = "none"; x.classList.remove("идэвхтэй"); } });      if (ts) ts.style.display = "";      if (tp2) tp2.style.display = "";      [пз, пт2, пк2, пб2].forEach(x => { if (x) x.style.display = "none"; });      if (tp2 && !tp2.classList.contains("идэвхтэй") && !(ts && ts.classList.contains("идэвхтэй"))) tp2.classList.add("идэвхтэй");      if (tp2 && tp2.classList.contains("идэвхтэй") && пп2) { пп2.style.display = "block"; if (пс) пс.style.display = "none"; }      else if (ts && ts.classList.contains("идэвхтэй") && пс) { пс.style.display = "block"; if (пп2) пп2.style.display = "none"; }      else if (пп2) { пп2.style.display = "block"; if (пс) пс.style.display = "none"; if (tp2) tp2.classList.add("идэвхтэй"); }      try { const ап = админПрофайлАвах(); if (мэнд) мэнд.textContent = "Админ хяналт" + (ап.нэр && ап.нэр !== "Админ" ? " • " + ап.нэр : ""); } catch (e) {}    } else if (tz && ts && пз && пс) {      [tz, tt2, tk2, tp2, ts, тб2].forEach(x => { if (x) x.style.display = ""; });      const бусадИдэвхтэй = [tt2, tk2, tp2].some(x => x && x.classList.contains("идэвхтэй"));      const идэвхтэй = ts.classList.contains("идэвхтэй");      if (бусадИдэвхтэй) { пз.style.display = "none"; пс.style.display = "none"; }      else { пз.style.display = идэвхтэй ? "none" : "block"; пс.style.display = идэвхтэй ? "block" : "none"; }    }    if (админ) { try { админЗурах(); } catch (e) {} }    try { профайлЗурах(); } catch (e) {}  } else {
    if (нэрЭл) нэрЭл.textContent = "Нэвтрэх";
    const товч = document.getElementById("nevtrehTovch");
    if (товч) { товч.classList.remove("админ-нэвтэрсэн"); товч.classList.remove("avatar-mode"); товч.title = "Нэвтрэх / Бүртгүүлэх"; }    if (tabs) tabs.style.display = "flex";
    if (формН) формН.style.display = "block";
    if (формБ) формБ.style.display = "none";
    const мт = document.getElementById("nuutsMartsonTovch"); if (мт) мт.style.display = "none";
    if (хэсэг) хэсэг.style.display = "none";
    if (админПанел) админПанел.style.display = "none";
    if (табАдмин) табАдмин.style.display = "none";
    const нэвтрэхГарчиг2 = document.getElementById("nevtrehGarchig");
    if (нэвтрэхГарчиг2) нэвтрэхГарчиг2.style.display = "";
  }}
window.хэрэглэгчШинэчлэх = хэрэглэгчШинэчлэх;
// ---------- Эхлэх зураглал ----------
function зохиолчЗурах(хайлт) {
  const тор = document.getElementById("zohiolchTor");
  if (!тор) return;
  const тоо = {
};
  номнууд.forEach(n => тоо[n.author] = (тоо[n.author] || 0) + 1);
  const шүүсэн = Object.keys(тоо).filter(з => з.toLowerCase().includes(String(хайлт || "").toLowerCase()));
  тор.innerHTML = шүүсэн.map(з => {    const ном = номнууд.find(n => n.author === з);    return '<div class="zohiolch-kart" data-zohiolch="' + з + '">' + зохиолчЗуранДүр(з, ном.өнгө1, ном.өнгө2, "zohiolch-zurag") + '<div class="zohiolch-ner">' + з + '</div><div class="zohiolch-too">' + тоо[з] + ' ном</div></div>';  }).join("") || '<p>Таны хайлтад тохирох ном олдсонгүй.</p>';
}
function эхлэхЗурах() {
  const шинэ = [...номнууд].sort((a, b) => b.year - a.year || b.id - a.id).slice(0, 8);
  жагсаалтЗурах("shineNom", шинэ);
  let шилдэг = [...номнууд].sort((a, b) => b.sales - a.sales).slice(0, 12);
  const админБест = window.НомАвах(захиалгатУнших("adminBest", null));
  if (админБест) шилдэг = [админБест, ...шилдэг.filter(n => n.id !== админБест.id)].slice(0, 12);
  жагсаалтЗурах("shildegNom", шилдэг);
  try {
 шилдэгДолооХоногЗурах();
 } catch (e) {
}  try {
 зохиолчДолооХоногЗурах();
 } catch (e) {
}  try {
 промоШинэчлэх();
 } catch (e) {
}  try {
 бэлэгСтатус();
 } catch (e) {
}  try {
 салбарЗурах();
 } catch (e) {
}  try {
 хүргэлтМэдээлэлШинэчлэх();
 } catch (e) {
}  try {
 хэрэглэгчТүрээсХураангуй();
 } catch (e) {
}  шилдэг.slice(0, 3).forEach((ном, к) => {    const карт = document.querySelector('.banner-kart[data-banner="' + к + '"]');    if (карт) {      const зураг = карт.querySelector("img");      if (зураг) { зураг.src = ном.image; зураг.alt = ном.title + " номын хавтас"; }      карт.setAttribute("data-book", ном.id);    }  });
  const онцлох = номнууд.filter(n => n.rating >= 4.7).slice(0, 8);
  жагсаалтЗурах("ontslohNom", онцлох.length ? онцлох : шинэ);
  try { админДуртайЗурах(); } catch (e) {}
  жагсаалтЗурах("unshigchNom", [...номнууд].sort((a, b) => b.rating - a.rating).slice(0, 8));
  шүүжХайх();
  const ангТ = {
};
  номнууд.forEach(n => ангТ[n.category] = (ангТ[n.category] || 0) + 1);
  const ат = document.getElementById("angilalTor");
  if (ат) ат.innerHTML = Object.keys(ангТ).map(а => {    const төлөөлөл = номнууд.find(n => n.category === а) || номнууд[0];    return '<div class="angilal-kart" data-angilal="' + а + '"><img src="' + төлөөлөл.image + '" alt="' + а + ' ангиллын номын зураг" loading="lazy"><h3>' + а + '</h3><p>' + ангТ[а] + ' ном</p></div>';  }).join("");
  жагсаалтЗурах("angilalNom", номнууд.slice(0, 8));
  const аг = document.getElementById("angilalGarchig");
  if (аг) аг.textContent = "Бүх ангиллын түүвэр";
  const сэдвүүд = ["Хайр","Амьдрал","Өөрийгөө хөгжүүлэх","Түүх","Философи","Эрүүл мэнд","Сэтгэл зүй","Нийгэм","Адал явдал","Намтар"];
  const ств = document.getElementById("sedevTor");
  if (ств) ств.innerHTML = сэдвүүд.map(с => {    const тоо = номнууд.filter(n => n.topic === с).length;    return '<button type="button" class="sedev-temdeg" data-sedev="' + с + '">' + с + ' (' + тоо + ')</button>';  }).join("");
  жагсаалтЗурах("sedevNom", номнууд.slice(0, 8));
  const сг = document.getElementById("sedevGarchig");
  if (сг) сг.textContent = "Сэдвийн түүвэр";
  зохиолчЗурах("");
  const зохС = document.getElementById("shuultZohiolch");
  if (зохС) {
    зохС.innerHTML = '<option value="">Бүгд</option>';
    [...new Set(номнууд.map(n => n.author))].sort((a, b) => a.localeCompare(b, "mn")).forEach(з => {      const сонголт = document.createElement("option");      сонголт.value = з;      сонголт.textContent = з;      зохС.appendChild(сонголт);    });
  }}
// ---------- Аюулгүй холбох туслах ----------
function on(id, ev, fn) {
  try {
    const el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  } catch (e) {
}}
function алхам(fn) {
 try {
 fn();
 } catch (e) {
} }
document.addEventListener("DOMContentLoaded", () => {  
// --- Эхлэл: алхам бүр тусдаа хамгаалагдсан, нэг алдаа бусдыг зогсоохгүй ---  
алхам(тохиргооХэрэглэх);  алхам(эхлэхЗурах);  алхам(сүүлийнХайлтЗурах);  алхам(сагсТооШинэчлэх);  алхам(сагсЗурах);  алхам(хэрэглэгчШинэчлэх);  алхам(() => {    try {      const эхлэл = (location.hash || "").replace("#", "");      if (эхлэл && document.getElementById("page-" + эхлэл)) хуудасНээх(эхлэл, false);      else history.replaceState({ page: "nuur" }, "", "#nuur");    } catch (e) {}  });  window.addEventListener("popstate", э => {    const нэр = (э.state && э.state.page) || (location.hash || "").replace("#", "") || "nuur";    if (document.getElementById("page-" + нэр)) хуудасНээх(нэр, false);    else хуудасНээх("nuur", false);    алхам(хэрэглэгчШинэчлэх);  });  
// --- Баннер ---  
let баннерИндекс = 0;  const баннерууд = document.querySelectorAll(".banner-kart");  const цэгүүд = document.querySelectorAll(".tseg");  function баннерСолих(i) {    баннерИндекс = i;    баннерууд.forEach((б, к) => б.classList.toggle("идэвхтэй", к === i));    цэгүүд.forEach((ц, к) => ц.classList.toggle("идэвхтэй", к === i));  }  window.баннерСолих = баннерСолих;  let bannerTick = 0;  setInterval(() => {    bannerTick++;    const sp = тохиргооАвах().bannerSpeed || 4;    if (bannerTick >= sp) { bannerTick = 0; if (тохиргооАвах().banner && баннерууд.length) баннерСолих((баннерИндекс + 1) % баннерууд.length); }  }, 1000);  цэгүүд.forEach(ц => ц.addEventListener("click", () => баннерСолих(Number(ц.dataset.tseg))));  баннерууд.forEach(к => к.addEventListener("click", () => {    const id = к.getAttribute("data-book");    if (id) дэлгэрэнгүйНээх(id);  }));  setInterval(() => {    if (!тохиргооАвах().ishlel) return;    ишлэлИндекс = (ишлэлИндекс + 1) % ишлэлүүд.length;    const эл = document.getElementById("ишлэлТекст");    if (эл) эл.textContent = ишлэлүүд[ишлэлИндекс];  }, 6000);  setInterval(() => { if (bsЖагс.length) { bsИндекс = (bsИндекс + 1) % bsЖагс.length; bsШинэчлэх(); } }, 8000);  setInterval(() => { промоИндекс++; промоШинэчлэх(); }, 5000);  setInterval(() => { spotИндекс = (spotИндекс + 1) % ОНЦЛОХ_ЗОХИОЛЧ.length; spotШинэчлэх(); }, 10000);  
// --- Толгой ---  
алхам(() => { try { ангилалСонголтДүүргэх(); } catch (e) {}; try { зохиолчСаналуудДүүргэх(); } catch (e) {}; try { ангилалЗурах(); } catch (e) {}; try { админЗохиолчЗурах(); } catch (e) {}; });  on("tohirgooTovch", "click", () => { тохиргооХэрэглэх(); хуудасНээх("tohirgoo"); });  on("sagsTovch", "click", () => { сагсЗурах(); хуудасНээх("sags"); });  on("tsesTovch", "click", () => { const т = document.getElementById("tses"); if (т) т.classList.toggle("нээлттэй"); });  on("nevtrehTovch", "click", () => {    хэрэглэгчШинэчлэх();    if (админБайгаа()) { if (typeof админРууБуцах === "function") { админРууБуцах(); } else { хуудасНээх("nevtreh"); } }    else хуудасНээх("nevtreh");  });  
// --- Тохиргоо ---  
on("tohirgooHadgalah", "click", () => {    тохиргооХадгалахШууд(false);    шүүжХайх();    худалдахТооцоо();    const мэдээ = document.getElementById("medegdel");    if (мэдээ) { мэдээ.textContent = "Тохиргоо хадгалагдлаа ✓ Шууд үйлчилж байна."; мэдээ.classList.add("харагдах"); setTimeout(() => мэдээ.classList.remove("харагдах"), 2800); }  });  ["tohirgooTheme","tohirgooAccent","tohirgooFont","tohirgooGrid","tohirgooLang","tolborDefault","tohirgooBannerSpeed","tohirgooPageSize","colorAcc1","colorAcc2","colorBg","colorTx"].forEach(id => {    on(id, "change", () => { тохиргооХадгалахШууд(false); try { шүүжХайх(); } catch (e) {} try { худалдахТооцоо(); } catch (e) {} });    on(id, "input", () => { тохиргооХадгалахШууд(false); });  });  ["tohirgooBannerSpeed"].forEach(id => {    on(id, "input", () => { тохиргооХадгалахШууд(false); });  });  ["tohirgooAnim","tohirgooBanner","tohirgooMedegdel","tohirgooOrderNotify","tohirgooRentRemind","tohirgooIshlel"].forEach(id => {    on(id, "change", () => { тохиргооХадгалахШууд(true); });  });  on("tohirgooTseverleh", "click", () => {    if (!confirm("Тохиргоог анхны байдалд оруулах уу?")) return;    try { localStorage.removeItem("тохиргоо"); } catch (e) {}    тохиргооХэрэглэх(); шүүжХайх(); худалдахТооцоо();    мэдэгдэл("Анхны байдалд орууллаа.");  });  on("exportTovch", "click", () => {    const data = localStorage.getItem("zahialga") || "[]";    const blob = new Blob([data], { type: "application/json" });    const a = document.createElement("a");    a.href = URL.createObjectURL(blob); a.download = "zahialga.json"; a.click();    setTimeout(() => { try { URL.revokeObjectURL(a.href); } catch (e) {} }, 2000);  });  on("backupTovch", "click", () => {    const түлхүүрүүд = ["тохиргоо","sags","zahialga","ztatus","beleg","sonirhol","hereglegchid","nevtersen","customBooks","bookEdit","customAngilal","customZohiolch","deletedIds","adminBest","adminRec","medeeHailt","holbooZurvas","мэдэгдэлүүд","profileTab","хайлтынТүүх","үзсэнТүүх"];    const өгөгдөл = {};    түлхүүрүүд.forEach(к => { try { өгөгдөл[к] = JSON.parse(localStorage.getItem(к) || "null"); } catch (e) { өгөгдөл[к] = localStorage.getItem(к); } });    try {      for (let i = 0; i < localStorage.length; i++) {        const к = localStorage.key(i);        if (к && к.indexOf("sonirhol:") === 0) { try { өгөгдөл[к] = JSON.parse(localStorage.getItem(к) || "null"); } catch (e) { өгөгдөл[к] = localStorage.getItem(к); } }      }    } catch (e) {}    өгөгдөл._backupОгноо = new Date().toISOString();    const blob = new Blob([JSON.stringify(өгөгдөл, null, 2)], { type: "application/json" });    const a = document.createElement("a");    a.href = URL.createObjectURL(blob); a.download = "nomiin-ertunts-backup.json"; a.click();    setTimeout(() => { try { URL.revokeObjectURL(a.href); } catch (e) {} }, 2000);    мэдэгдэл("Бүх өгөгдөл татагдлаа.");  });  const restoreInput = document.getElementById("restoreFile");  if (restoreInput) restoreInput.addEventListener("change", () => {    const ф = restoreInput.files[0];    if (!ф) return;    const уншигч = new FileReader();    уншигч.onload = () => {      try {        const өгөгдөл = JSON.parse(уншигч.result);        Object.keys(өгөгдөл).forEach(к => { if (к.charAt(0) === "_") return; try { localStorage.setItem(к, JSON.stringify(өгөгдөл[к])); } catch (e) {} });        try { захиалгатАчаалах(); } catch (e) {}        тохиргооХэрэглэх(); эхлэхЗурах(); шүүжХайх(); сагсТооШинэчлэх(); хэрэглэгчШинэчлэх();        мэдэгдэл("Нөөц сэргээгдлээ ✓");      } catch (e) { мэдэгдэл("Файл уншигдахгүй байна."); }      restoreInput.value = "";    };    уншигч.readAsText(ф);  });  on("clearDataTovch", "click", () => {    if (!confirm("Сагс, захиалга, бэлгийн карт цэвэрлэх үү?")) return;    try { localStorage.removeItem("sags"); localStorage.removeItem("zahialga"); localStorage.removeItem("beleg"); } catch (e) {}    сагсТооШинэчлэх(); сагсЗурах(); бэлэгСтатус(); тохиргооХэрэглэх();    if (админБайгаа()) { try { админЗурах(); } catch (e) {} }    try { профайлЗурах(); } catch (e) {}    мэдэгдэл("Сагс, захиалга, бэлгийн карт цэвэрлэгдлээ.");  });  window.addEventListener("storage", э => {    const түлхүүр = э.key || "";    const favУрсах = түлхүүр === "sonirhol" || түлхүүр.indexOf("sonirhol:") === 0;    if (["nevtersen","zahialga","ztatus","мэдэгдэлүүд","тохиргоо","holbooZurvas"].includes(түлхүүр) || favУрсах) {      алхам(хэрэглэгчШинэчлэх);      алхам(сагсТооШинэчлэх);      if (түлхүүр === "тохиргоо") алхам(тохиргооХэрэглэх);      if (түлхүүр === "holbooZurvas") алхам(админЗурвасЗурах);    }  });  const restoreLabel = document.querySelector(".restore-label");  if (restoreLabel && restoreInput) restoreLabel.addEventListener("click", () => { try { restoreInput.click(); } catch (e) {} });  
// --- Хайлт (толгой + номын хуудас; нүүрний давхардсан хайлт устгасан) ---  
// Хайлтын түүхийг зөвхөн илгээх үед бүртгэнэ  
const hailtИлгээх = () => {    const эл = document.getElementById("hailt");    const в = эл ? эл.value : "";    if (String(в || "").trim()) { try { минийХайлтБичих(в); } catch (e) {} }    хайлтЦэсХаахБүгд();    window._номХуудас = 0;    шүүжХайх();  };  const headerGo = () => {    const v = (document.getElementById("headerHailt") || {}).value || "";    if (String(v || "").trim()) { try { минийХайлтБичих(v); } catch (e) {} }    const х = document.getElementById("hailt"); if (х) х.value = v;    хайлтЦэсХаахБүгд();    шүүжХайх(); хуудасНээх("nom");  };  try { хайлтЦэсХолбох("hailt", "hailtMenu", hailtИлгээх); } catch (e) {}  try { хайлтЦэсХолбох("headerHailt", "headerHailtMenu", headerGo); } catch (e) {}  try {    document.addEventListener("click", э => {      if (!э.target.closest || !э.target.closest(".hailt-wrap")) хайлтЦэсХаахБүгд();    });  } catch (e) {}  on("headerHailtTovch", "click", headerGo);  on("headerHailt", "keydown", э => { if (э.key === "Enter") headerGo(); });  on("hailtTovch", "click", hailtИлгээх);  on("hailt", "keydown", э => { if (э.key === "Enter") hailtИлгээх(); });  ["shuultAngilal","shuultZohiolch","shuultSedev","shuultUnelgee","shuultOn","erembeleh"].forEach(id => { on(id, "change", шүүжХайх); });  ["uneMin","uneMax"].forEach(id => { on(id, "input", шүүжХайх); });  try { document.addEventListener("click", э => { if (!э.target.closest(".shuultuur-tor label")) bubbleЦэсХаахБүгд(); }); } catch (e) {}  try { document.addEventListener("keydown", э => { if (э.key === "Escape") bubbleЦэсХаахБүгд(); }); } catch (e) {}  try { bubbleШүүлтТэх(); } catch (e) {}  try { setTimeout(function () { try { bubbleАжиглажЭхлэх(); } catch (e) {} }, 150); } catch (e) {}  on("tseverlehTovch", "click", () => {    ["hailt","headerHailt","uneMin","uneMax"].forEach(id => { const x = document.getElementById(id); if (x) x.value = ""; });    ["shuultAngilal","shuultZohiolch","shuultSedev","shuultOn","erembeleh"].forEach(id => { const x = document.getElementById(id); if (x) x.value = ""; });    const у = document.getElementById("shuultUnelgee"); if (у) у.value = "0";    window._номХуудас = 0;    шүүжХайх();    мэдэгдэл("Шүүлтүүр цэвэрлэгдлээ.");  });  const түүхЧип = document.getElementById("сүүлийнХайлтЧип");  if (түүхЧип) түүхЧип.addEventListener("click", э => {    const б = э.target.closest("[data-history]");    if (!б) return;    const х = document.getElementById("hailt");    const утга = б.getAttribute("data-history") || "";    if (х) х.value = утга;    if (String(утга || "").trim()) { try { минийХайлтБичих(утга); } catch (e) {} }    window._номХуудас = 0;    шүүжХайх();  });  on("хайлтТүүхЦэвэрлэх", "click", () => {    try { localStorage.removeItem("хайлтынТүүх"); } catch (e) {}    сүүлийнХайлтЗурах();    саналШинэчлэх();    мэдэгдэл("Хайлтын түүх арилгагдлаа.");  });  
// --- Нүүр widgets ---  
on("bsDots", "click", э => {    const б = э.target.closest("[data-bs]"); if (!б) return;    bsИндекс = Number(б.dataset.bs); bsШинэчлэх();  });  on("spotPrev", "click", () => { spotИндекс = (spotИндекс - 1 + ОНЦЛОХ_ЗОХИОЛЧ.length) % ОНЦЛОХ_ЗОХИОЛЧ.length; spotШинэчлэх(); });  on("spotNext", "click", () => { spotИндекс = (spotИндекс + 1) % ОНЦЛОХ_ЗОХИОЛЧ.length; spotШинэчлэх(); });  on("spotDots", "click", э => {    const б = э.target.closest("[data-spot]"); if (!б) return;    spotИндекс = Number(б.dataset.spot); spotШинэчлэх();  });  алхам(() => {    const hc = document.getElementById("heroCatToo"); if (hc) hc.textContent = номнууд.length;  });  on("promoStrip", "click", () => {    const п = ПРОМО_Жагсаалт[промоИндекс % ПРОМО_Жагсаалт.length];    if (!п) return;    if (п.cat) { const с = document.getElementById("shuultAngilal"); if (с) с.value = п.cat; шүүжХайх(); хуудасНээх("nom"); }    else if (п.medee) {      const г = document.getElementById("tuslahGarchig"); if (г) г.textContent = п.medee;      const т = document.getElementById("tuslahTekst"); if (т) т.innerHTML = туслахТекст[п.medee] || "";      хуудасНээх("tuslah");    }    else if (п.page) хуудасНээх(п.page);  });  
// --- Бэлгийн карт ---  
const belegActivate = () => {    const inp = document.getElementById("belegCode");    if (!inp) return;    try { белэгКодШинэчлэх(); } catch (e) {}    const code = inp.value.trim().toUpperCase().replace(/\s+/g, "");    if (!code) { мэдэгдэл("Код оруулна уу."); return; }    if (!БЕЛЕГ_КОД[code]) { мэдэгдэл("Код буруу байна эсвэл устгагдсан. NOM-10, BELEG-5000 туршаад үзээрэй."); return; }    if (БЕЛЕГ_КОД[code].идэвхт === false) { мэдэгдэл("Энэ код админаар идэвхгүй болгогдсон байна."); return; }    if (БЕЛЕГ_КОД[code].эзэмшигч && БЕЛЕГ_КОД[code].эзэмшигч !== ((нэвтэрсэнАвах() || {}).мэйл || "")) { мэдэгдэл("Энэ код бүртгэлтэй худалдан авагчийнх болно."); return; }    const ж = бэлэгАвах();    if (ж.some(к => к.code === code)) { мэдэгдэл("Энэ код аль хэдийн идэвхтэй."); return; }    ж.push({ code: code, огноо: new Date().toISOString() });    бэлэгХадгалах(ж); тохиргооХэрэглэх(); inp.value = "";    мэдэгдэл(code + " идэвхжлээ! Төлбөр дээр хасагдана.");  };  on("belegAddTovch", "click", belegActivate);  on("belegCode", "keydown", э => { if (э.key === "Enter") belegActivate(); });  on("belegScanTovch", "click", () => {    const кодууд = Object.keys(БЕЛЕГ_КОД);    const inp = document.getElementById("belegCode");    if (inp) inp.value = кодууд[Math.floor(Math.random() * кодууд.length)];    мэдэгдэл("Код сканнердлаа (демо). Идэвхжүүлэх дарна уу.");  });  on("belegRuu", "click", э => {    э.preventDefault();    const тм = document.getElementById("tulburModal");    if (тм) тм.classList.remove("нээлттэй");    шуудХудалдахКарт = null;    хуудасНээх("beleg");  });
// --- Бэлгийн карт: профайлын тусгай хэсэг (зөвхөн хэрэглэгч) ---
const бэлэгПрофайлИдэвхжүүлэх = () => {
  if (админБайгаа()) { мэдэгдэл("Бэлгийн карт зөвхөн хэрэглэгчдэд."); return; }
  const inp = document.getElementById("pgBelegCode");
  if (!inp) return;
  try { белэгКодШинэчлэх(); } catch (e) {}
  const код = inp.value.trim().toUpperCase().replace(/\s+/g, "");
  if (!код) { мэдэгдэл("Код оруулна уу."); return; }
  if (!БЕЛЕГ_КОД[код]) { мэдэгдэл("Код буруу байна эсвэл админы удирдлагаар устгагдсан."); return; }
  if (БЕЛЕГ_КОД[код].идэвхт === false) { мэдэгдэл("Энэ код админаар идэвхгүй болгогдсон байна."); return; }
  if (БЕЛЕГ_КОД[код].эзэмшигч && БЕЛЕГ_КОД[код].эзэмшигч !== ((нэвтэрсэнАвах() || {}).мэйл || "")) { мэдэгдэл("Энэ код бүртгэлтэй худалдан авагчийнх болно."); return; }
  const ж = бэлэгАвах();
  if (ж.some(к => к.code === код)) { мэдэгдэл("Энэ код аль хэдийн идэвхтэй."); return; }
  ж.push({ code: код, огноо: new Date().toISOString() });
  бэлэгХадгалах(ж);
  try { бэлэгСтатус(); } catch (e) {}
  inp.value = "";
  мэдэгдэл(код + " идэвхжлээ! Төлбөр дээр автоматаар хасагдана.");
};
on("pgBelegAddTovch", "click", бэлэгПрофайлИдэвхжүүлэх);
on("pgBelegCode", "keydown", э => { if (э.key === "Enter") бэлэгПрофайлИдэвхжүүлэх(); });
on("pgBelegScanTovch", "click", () => {
  if (админБайгаа()) { мэдэгдэл("Бэлгийн карт зөвхөн хэрэглэгчдэд."); return; }
  try { белэгКодШинэчлэх(); } catch (e) {}
  const кодууд = Object.keys(БЕЛЕГ_КОД);
  const inp = document.getElementById("pgBelegCode");
  if (inp) inp.value = кодууд.length ? кодууд[Math.floor(Math.random() * кодууд.length)] : "";
  мэдэгдэл(кодууд.length ? "Код сканнердлаа (демо). Идэвхжүүлэх дарна уу." : "Одоогоор идэвхтэй код байхгүй.");
});
on("tabBeleg", "click", () => {
  if (админБайгаа()) { мэдэгдэл("Бэлгийн карт хэсэг зөвхөн хэрэглэгчдэд ашиглагдана."); return; }
  const тb = document.getElementById("tabBeleg"); if (тb) тb.classList.add("идэвхтэй");
  ["tabZahialga", "tabSonirhol", "tabTurees", "tabAdmin", "tabKart", "tabProfail"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });
  const пb = document.getElementById("profileBeleg"); if (пb) пb.style.display = "block";
  ["profileZahialga", "profileSonirhol", "profileTurees", "profileKart", "profileProfail"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });
  try { localStorage.setItem("profileTab", "beleg"); } catch (e) {}
  try { бэлэгСтатус(); } catch (e) {}
});  
// --- Навигац ---  
document.querySelectorAll("[data-huudas]").forEach(а => а.addEventListener("click", э => {    э.preventDefault();    хуудасНээх(а.getAttribute("data-huudas"));  }));  document.querySelectorAll("[data-medee]").forEach(а => а.addEventListener("click", э => {    э.preventDefault();    const түлхүүр = а.dataset.medee;    if (түлхүүр === "Холбоо барих") { хуудасНээх("holboo"); return; }    if (түлхүүр === "Бидний тухай") { хуудасНээх("tuhai"); return; }    if (түлхүүр === "Салбар дэлгүүрүүд" || түлхүүр === "Салбар") { хуудасНээх("salbar"); return; }    const г = document.getElementById("tuslahGarchig"); if (г) г.textContent = түлхүүр;    const т = document.getElementById("tuslahTekst"); if (т) т.innerHTML = туслахТекст[түлхүүр] || "<p>Тун удахгүй дэлгэрэнгүй мэдээлэл нэмэгдэнэ.</p>";    хуудасНээх("tuslah");  }));  document.querySelectorAll("[data-soyal]").forEach(а => а.addEventListener("click", э => {    э.preventDefault();    мэдэгдэл(а.dataset.soyal + " хуудас тун удахгүй нээгдэнэ.");  }));  
// --- Карт delegate (нэг төв цэг: бүх карт товчлуур) ---  
document.body.addEventListener("click", э => {    const пейжер = э.target.closest ? э.target.closest("#номХуудаслалт [data-pager]") : null;    if (пейжер && !пейжер.disabled) {      if (пейжер.dataset.pager === "prev") window._номХуудас = Math.max(0, (window._номХуудас || 0) - 1);      else window._номХуудас = (window._номХуудас || 0) + 1;      шүүжХайх();      const гр = document.getElementById("buhNom");      if (гр) гр.scrollIntoView({ behavior: "smooth", block: "start" });      return;    }    const товч = э.target.closest ? э.target.closest("[data-uildel]") : null;    const карт = э.target.closest ? э.target.closest(".nom-kart") : null;    const анг = э.target.closest ? э.target.closest("[data-angilal]") : null;    if (анг) {      const нэр = анг.dataset.angilal;      const с = document.getElementById("shuultAngilal"); if (с) с.value = нэр;      шүүжХайх();      const г = document.getElementById("angilalGarchig"); if (г) г.textContent = "«" + нэр + "» ангиллын ном";      жагсаалтЗурах("angilalNom", номнууд.filter(n => n.category === нэр));      хуудасНээх("angilal");      return;    }    const сэд = э.target.closest ? э.target.closest("[data-sedev]") : null;    if (сэд) {      const нэр = сэд.dataset.sedev;      const сс = document.getElementById("shuultSedev"); if (сс) сс.value = нэр;      const са = document.getElementById("shuultAngilal"); if (са) са.value = "";      шүүжХайх();      const г = document.getElementById("sedevGarchig"); if (г) г.textContent = "«" + нэр + "» сэдвийн ном";      жагсаалтЗурах("sedevNom", номнууд.filter(n => n.topic === нэр));      хуудасНээх("sedev");      return;    }    const зох = э.target.closest ? э.target.closest("[data-zohiolch]") : null;    if (зох && !э.target.closest(".nom-kart")) { зохиолчНээх(зох.dataset.zohiolch); return; }    if (!товч && карт) { дэлгэрэнгүйНээх(карт.dataset.id); return; }    if (!товч) return;    const үйлдэл = товч.dataset.uildel;    const id = карт ? карт.dataset.id : null;    if (үйлдэл === "дэлгэрэнгүй" && id) дэлгэрэнгүйНээх(id);    else if (үйлдэл === "preview" && (товч.dataset.id || id)) { э.stopPropagation(); previewНээх(Number(товч.dataset.id || id)); }    else if (үйлдэл === "сагс" && id) { э.stopPropagation(); сагсандНэмэх(id); }    else if (үйлдэл === "худалдах" && id) { э.stopPropagation(); худалдахНээх(Number(id)); }    else if (үйлдэл === "sonirhol") { э.stopPropagation(); sonirholToggle(товч.dataset.id || id); }    else if (үйлдэл === "ustgah" && id) { э.stopPropagation(); номУстгах(id); }  });  
// --- Номын дэлгэрэнгүй delegate ---  
const номДотор = document.getElementById("nomModalDotor");  if (номДотор) номДотор.addEventListener("click", э => {    const одТовч = э.target.closest("[data-od]");    if (одТовч) {      const хүрээ = одТовч.closest(".od-songolt");      if (хүрээ) {        const утга = Number(одТовч.dataset.od);        хүрээ.dataset.od = утга;        хүрээ.querySelectorAll("button").forEach(б2 => б2.classList.toggle("идэвхтэй", Number(б2.dataset.od) <= утга));      }      return;    }    const б = э.target.closest("[data-dt]");    if (!б) return;    const id = Number(б.dataset.id);    if (б.dataset.dt === "сагс") сагсандНэмэх(id);    else if (б.dataset.dt === "худалдах") худалдахНээх(id);    else if (б.dataset.dt === "turees") { try { түрээсНээх(id); } catch (e) {} }    else if (б.dataset.dt === "preview") previewНээх(id);    else if (б.dataset.dt === "tomZurag") { const н = window.НомАвах(id); if (н) { try { window.open(н.image, "_blank"); } catch (e) {} } }    else if (б.dataset.dt === "sonirhol") { sonirholToggle(id); дэлгэрэнгүйНээх(id); }    else if (б.dataset.dt === "ustgah") { номУстгах(id); }    else if (б.dataset.dt === "буцах") { const м = document.getElementById("nomModal"); if (м) м.classList.remove("нээлттэй"); }  });  
// --- Сэтгэгдэл илгээх (delegate) ---  
if (номДотор) номДотор.addEventListener("submit", э => {    if (!э.target || э.target.id !== "setgegdelForm") return;    э.preventDefault();    const хэсэг = э.target.closest(".setgegdel-heseg");    const номId = хэсэг ? хэсэг.dataset.nomId : "";    const одЭл = document.getElementById("odSongolt");    const од = одЭл ? Number(одЭл.dataset.od || 0) : 0;    const текст = ((document.getElementById("setgegdelTekst") || {}).value || "").trim();    if (!номId) return;    if (!од || од < 1 || од > 5) { мэдэгдэл("Эхлээд 1-5 хүртэл од сонгоно уу."); return; }    if (!текст) { мэдэгдэл("Сэтгэгдлээ бичнэ үү."); return; }    const нэв = нэвтэрсэнАвах();    const нэр = (нэв && нэв.ner) ? нэв.ner : "Зочин";    const бүх = сэтгэгдэлБүхАвах();    if (!Array.isArray(бүх[String(номId)])) бүх[String(номId)] = [];    let revMail = "";    let revPic = "";    try { const nv2 = нэвтэрсэнАвах(); if (nv2) { revMail = nv2.мэйл || ""; if (nv2.role !== "admin") { try { revPic = профайлАвах().зураг || ""; } catch (e2) {} } } } catch (e2) {}    бүх[String(номId)].push({ од: од, текст: текст, нэр: нэр, мэйл: revMail, зураг: revPic, огноо: new Date().toISOString() });    try { localStorage.setItem("nomSetgegdel", JSON.stringify(бүх)); } catch (e) {}    
// Сэтгэгдэл хадгалагдсаны дараа одны мөрийг шинэ үнэлгээгээр сэргээнэ    
try { дэлгэрэнгүйНээх(Number(номId)); } catch (e) {}    try { номЖагсаалтСэргээх(); } catch (e) {}    мэдэгдэл("Сэтгэгдэл амжилттай нэмэгдлээ!");  });  on("nomModalHaah", "click", () => { const м = document.getElementById("nomModal"); if (м) м.classList.remove("нээлттэй"); });  on("zohiolchModalHaah", "click", () => { const м = document.getElementById("zohiolchModal"); if (м) м.classList.remove("нээлттэй"); });  
// --- Preview ---  
const pvДотор = document.getElementById("previewDotor");  if (pvДотор) pvДотор.addEventListener("click", э => {    const б = э.target.closest("[data-pv]");    if (!б || б.disabled) return;    if (б.dataset.pv === "prev") previewХуудасИндекс--;    else previewХуудасИндекс++;    previewЗурах();  });  on("previewHaah", "click", previewХаах);  document.addEventListener("keydown", э => {    const нээлттэй = document.getElementById("previewModal");    if (!нээлттэй || !нээлттэй.classList.contains("нээлттэй")) return;    if (э.key === "Escape") previewХаах();    else if (э.key === "ArrowRight") { previewХуудасИндекс++; previewЗурах(); }    else if (э.key === "ArrowLeft") { previewХуудасИндекс--; previewЗурах(); }  });  
// --- Сагс ---  
on("sagsTseverleh", "click", () => { сагсХадгалах([]); сагсЗурах(); мэдэгдэл("Сагс хоослогдлоо."); });  on("sagsHudahdah", "click", () => {    if (!сагсАвах().length) { мэдэгдэл("Таны сагс хоосон байна."); return; }    худалдахНээх(null);  });  const сагсЖагс = document.getElementById("sagsJagsaalt");  if (сагсЖагс) сагсЖагс.addEventListener("click", э => {    const б = э.target.closest("[data-suu]");    if (!б) return;    let сагс = сагсАвах();    const id = Number(б.dataset.id);    const мөр = сагс.find(м => м.id === id);    if (!мөр) return;    if (б.dataset.suu === "нэмэх") {      const сан = window.НомАвах(id);      const үлд = сан ? (Number(сан.stock) || 0) : 999999;      if (мөр.тоо + 1 > үлд) мэдэгдэл("Үлдэгдлээс их байна (үлдэгдэл: " + үлд + ").");      else мөр.тоо++;    }    else if (б.dataset.suu === "хасах") {      мөр.тоо--;      if (мөр.тоо < 1) сагс = сагс.filter(м => м.id !== id);    }    else if (б.dataset.suu === "устгах") сагс = сагс.filter(м => м.id !== id);    сагсХадгалах(сагс);    сагсЗурах();  });  
// --- Худалдан авалт ---  
on("tulburModalHaah", "click", () => { const м = document.getElementById("tulburModal"); if (м) м.classList.remove("нээлттэй"); шуудХудалдахКарт = null; });  
// --- Төлбөр: хэлбэр солих + карт талбар форматлах + QPay ---  
on("tolborHelber", "change", толборХайрцагШинэчлэх);  on("hadgalsanKartSongolt", "change", толборХайрцагШинэчлэх);  on("qpayШалгах", "click", () => { try { qpayТөлөвШалгах(); } catch (e) {} });  on("qpayШинэчлэх", "click", () => { qpayТөлөвЗурах("хүлээгдэж буй", "QR код шинэчлэгдэж байна…"); try { qpayУрьдчилсанЗурах(); } catch (e) {} });  on("kartDugaar", "input", () => {    const эл = document.getElementById("kartDugaar");    if (!эл) return;    const ц = картЦифр(эл.value).slice(0, 19);    эл.value = ц.replace(/(\d{4})(?=\d)/g, "$1 ");    const б = document.getElementById("kartBrand");    if (б) б.textContent = картБрэнд(ц);  });  on("kartHugatsaa", "input", () => {    const эл = document.getElementById("kartHugatsaa");    if (!эл) return;    let ц = картЦифр(эл.value).slice(0, 4);    if (ц.length >= 3) ц = ц.slice(0, 2) + "/" + ц.slice(2);    эл.value = ц;  });  on("kartCvv", "input", () => {    const эл = document.getElementById("kartCvv");    if (эл) эл.value = картЦифр(эл.value).slice(0, 4);  });  
// --- Профайл: шинэ карт нэмэх (маск мэдээлэл л хадгалагдана) ---  
on("kartDugaar2", "input", () => {    const эл = document.getElementById("kartDugaar2");    if (!эл) return;    const ц = картЦифр(эл.value).slice(0, 19);    эл.value = ц.replace(/(\d{4})(?=\d)/g, "$1 ");    const б = document.getElementById("kartBrand2");    if (б) б.textContent = картБрэнд(ц);  });  on("kartHugatsaa2", "input", () => {    const эл = document.getElementById("kartHugatsaa2");    if (!эл) return;    let ц = картЦифр(эл.value).slice(0, 4);    if (ц.length >= 3) ц = ц.slice(0, 2) + "/" + ц.slice(2);    эл.value = ц;  });  on("kartCvv2", "input", () => {    const эл = document.getElementById("kartCvv2");    if (эл) эл.value = картЦифр(эл.value).slice(0, 4);  });  const картНэмэхФорм = document.getElementById("kartNemehForm");  if (картНэмэхФорм) картНэмэхФорм.addEventListener("submit", э => {    э.preventDefault();    const нэв = нэвтэрсэнАвах();    if (!нэв || !нэв.мэйл) { мэдэгдэл("Эхлээд нэвтэрнэ үү."); return; }    if (нэв.role === "admin") { мэдэгдэл("Админ карт хадгалахгүй."); return; }    const шал = картВалидац({ нэр: ((document.getElementById("kartNer2") || {}).value || ""), дугаар: ((document.getElementById("kartDugaar2") || {}).value || ""), хугацаа: ((document.getElementById("kartHugatsaa2") || {}).value || ""), cvv: ((document.getElementById("kartCvv2") || {}).value || "") });    const алдааЭл = document.getElementById("kartАлдаа2");    if (!шал.ok) { if (алдааЭл) { алдааЭл.textContent = шал.алдаа; алдааЭл.style.display = "block"; } мэдэгдэл(шал.алдаа); return; }    if (алдааЭл) алдааЭл.style.display = "none";    const ж = хадгалсанКартАвах();    ж.push({ id: "карт-" + Date.now().toString(36), брэнд: шал.брэнд, сүүл4: шал.сүүл4, нэр: String(((document.getElementById("kartNer2") || {}).value || "")).trim().slice(0, 60), хугацаа: String(((document.getElementById("kartHugatsaa2") || {}).value || "").trim()), үндсэн: !ж.length, token: null, провайдер: "холбогдоогүй", үүсгэсэн: new Date().toISOString() });    if (!хадгалсанКартХадгалах(ж)) { мэдэгдэл("Хадгалахад алдаа гарлаа."); return; }    ["kartNer2", "kartDugaar2", "kartHugatsaa2", "kartCvv2"].forEach(id => { const x = document.getElementById(id); if (x) x.value = ""; });    const бр = document.getElementById("kartBrand2"); if (бр) бр.textContent = "";    try { хадгалсанКартЗурах(); } catch (e) {}    try { толборХайрцагШинэчлэх(); } catch (e) {}    мэдэгдэл("Карт хадгалагдлаа (•••• " + шал.сүүл4 + ").");  });  on("qpayШалгах", "click", qpayТөлөвШалгах);  on("qpayШинэчлэх", "click", async () => {    if (толборАргаАвах() !== ТОЛБОР_АРГУУД[1]) return;    if (!сүүлийнТөлбөрRef) { qpayУрьдчилсанЗурах(); мэдэгдэл("Эхлээд захиалгаа баталгаажуулна уу."); return; }    try {      const хариу = await fetch("/api/tolov/" + encodeURIComponent(сүүлийнТөлбөрRef) + "/qpay-shinechleh", { method: "POST" });      const д = await хариу.json().catch(() => null);      if (д && д.ok) {        qpayТөлөвЗурах(д.төлөв === "төлөгдсөн" ? "төлөгдсөн" : "хүлээгдэж буй",          д.төлөв === "төлөгдсөн" ? "Төлбөр амжилттай ✓" : "Шинэ QR хүсэлт бүртгэгдлээ. Төлбөр хүлээгдэж байна… (провайдер холбогдоогүй)");        if (д.заавар) мэдэгдэл(д.заавар);        return;      }    } catch (e) {}    qpayУрьдчилсанЗурах();    мэдэгдэл("QPay тохиргоо хийгдээгүй байна. Сервер дээр QP_CODE, QP_SECRET тохируулна уу.");  });  on("tooShirheg", "input", худалдахТооцоо);  on("zahialgaHaah", "click", () => { const м = document.getElementById("tulburModal"); if (м) м.classList.remove("нээлттэй"); шуудХудалдахКарт = null; });  on("zahialgaХарах", "click", () => {    const м = document.getElementById("tulburModal");    if (м) м.classList.remove("нээлттэй");    шуудХудалдахКарт = null;    хэрэглэгчШинэчлэх();    хуудасНээх("nevtreh");    const tz = document.getElementById("tabZahialga");    if (tz) tz.click();    else { try { профайлЗурах(); } catch (e) {} }  });  const тулбурФорм = document.getElementById("tulburForm");  if (тулбурФорм) тулбурФорм.addEventListener("submit", async э => {    э.preventDefault();    if (!нэвтэрсэнБайх()) return;    const ав = id => { const x = document.getElementById(id); return x ? x.value.trim() : ""; };    const овог = ав("ovog"), нэр = ав("ner"), утас = ав("utas"), мэйл = ав("email"), хаяг = ав("hayag");    if (!овог || !нэр || !утас || !мэйл || !хаяг) { мэдэгдэл("Бүх талбарыг бөглөнө үү.");; return; }    if (!/^\d{8}$/.test(утас.replace(/[\s-]/g, ""))) { мэдэгдэл("Зөв утасны дугаар оруулна уу."); return; }    if (!имэйлЗөв(мэйл)) { мэдэгдэл("Зөв и-мэйл хаяг оруулна уу.");; return; }    const дугаар = "ҮМ-2026-" + Math.floor(100000 + Math.random() * 900000);    const захиалгууд = захиалгаЖагсаалтАвах();    let захиалсанНом = [];    if (шуудХудалдахКарт) {      const тш = Math.max(1, Number((document.getElementById("tooShirheg") || {}).value) || 1);      захиалсанНом = [{ id: "beleg:" + шуудХудалдахКарт.id, title: шуудХудалдахКарт.title || "Бэлгийн карт", author: "Бэлгийн карт", price: худалдахКартҮнэ(шуудХудалдахКарт), тоо: тш }];    } else if (шуудХудалдахНом) {      const тш = Math.max(1, Number((document.getElementById("tooShirheg") || {}).value) || 1);      захиалсанНом = [{ id: шуудХудалдахНом.id, title: шуудХудалдахНом.title, author: шуудХудалдахНом.author, price: шуудХудалдахНом.price, тоо: тш }];    } else {      захиалсанНом = сагсАвах().map(м => {        const н = window.НомАвах(м.id);        return н ? { id: н.id, title: н.title, author: н.author, price: н.price, тоо: Number(м.тоо) || 0 } : null;      }).filter(Boolean);    }    if (!захиалсанНом.length) { мэдэгдэл("Худалдан авах ном хоосон байна."); return; }    const дутсан = [];    if (!шуудХудалдахКарт) {      захиалсанНом.forEach(н => {        const сан = window.НомАвах(н.id);        if (!сан || н.тоо > (Number(сан.stock) || 0)) дутсан.push({ ном: сан || н, тоо: н.тоо });      });    }    if (дутсан.length) {      мэдэгдэл("Үлдэгдэл хүрэлцэхгүй: " + дутсан.map(д => "«" + д.ном.title + "» (хүссэн " + д.тоо + ", үлдэгдэл " + (Number(д.ном.stock) || 0) + ")").join("; "));      худалдахТооцоо();      return;    }    let аккаунтМэйл = null;    try { const нв = нэвтэрсэнАвах(); if (нв && нв.мэйл) аккаунтМэйл = нв.мэйл; } catch (e) {}    
// Сервер талын шалгалтын оронд: эрх бүхий өгөгдлөөс дахин тооцоолох (DOM утгад найдахгүй)    
захиалсанНом.forEach(н => { const сан = window.НомАвах(н.id); if (сан) н.price = Number(сан.price) || 0; });    const баталгааБараа = захиалсанНом.reduce((с, н) => с + н.price * н.тоо, 0);    const баталгааХөнг = бэлэгХөнгөлөлтТооцох(баталгааБараа);    const баталгааДараах = баталгааБараа - баталгааХөнг;    const хотЭлБ = document.getElementById("hurgeltHot");    const баталгааХот = хотЭлБ ? хотЭлБ.value : "";    const баталгааХүргэлт = хүргэлтТооцоолох(баталгааХот, баталгааДараах);    if (!баталгааХүргэлт.ok) { мэдэгдэл(баталгааХүргэлт.алдаа); худалдахТооцоо(); return; }    const барааНийт = баталгааДараах + баталгааХүргэлт.fee;    
// --- Төлбөрийн хэлбэр шалгалт (зөвхөн карт / QPay) ---    
const арга = толборАргаАвах();    const сд2 = document.getElementById("tulburSubmit");    if (толборИлгээжБайна) return;    let сонгосонКарт = null, картШалгалт = null;    if (арга === ТОЛБОР_АРГУУД[0]) {      сонгосонКарт = хадгалсанКартСонгосон();      if (!сонгосонКарт) {        картШалгалт = картВалидац({ нэр: ав("kartNer"), дугаар: ав("kartDugaar"), хугацаа: ав("kartHugatsaa"), cvv: ав("kartCvv") });        const алдааЭл = document.getElementById("kartАлдаа");        if (!картШалгалт.ok) {          if (алдааЭл) { алдааЭл.textContent = картШалгалт.алдаа; алдааЭл.style.display = "block"; }          мэдэгдэл(картШалгалт.алдаа);          return;        }        if (алдааЭл) алдааЭл.style.display = "none";      }    }    const урьдчилсанRef = "ТЛ-" + Date.now().toString(36).toUpperCase() + Math.floor(100 + Math.random() * 900);    const idemKey = "idem-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6);    толборИлгээжБайна = true;    if (сд2) сд2.disabled = true;    
// Сервер талд төлбөрийн хүсэлт бүртгэх (сервер нийт дүнг бүтцээр шалгана)    
const нэвТөлбөр = нэвтэрсэнАвах();    const интент = await толборИнтентҮүсгэх({      имэйл: (нэвТөлбөр && нэвТөлбөр.мэйл) || мэйл, арга: арга, дүн: барааНийт,      номнууд: захиалсанНом.map(н => ({ id: н.id, price: н.price, тоо: н.тоо })), idemKey: idemKey    });    const эцсийнRef = (интент && интент.ref) || урьдчилсанRef;    сүүлийнТөлбөрRef = эцсийнRef;    const төлбөрОбъект = {      арга: арга, төлөв: "хүлээгдэж буй", ref: эцсийнRef,      огноо: new Date().toISOString(),      карт: сонгосонКарт ? { брэнд: сонгосонКарт.брэнд, сүүл4: сонгосонКарт.сүүл4 }        : (картШалгалт ? { брэнд: картШалгалт.брэнд, сүүл4: картШалгалт.сүүл4 } : null)    };    захиалгууд.push({ дугаар: дугаар, овог: овог, нэр: нэр, утас: утас, мэйл: мэйл, аккаунтМэйл: аккаунтМэйл, хаяг: баталгааХот + " / " + хаяг, хот: баталгааХот, хүргэлт: баталгааХүргэлт.fee, огноо: new Date().toISOString(), номнууд: захиалсанНом, дүн: барааНийт, төлбөр: төлбөрОбъект, шат: 0, шатОгноо: new Date().toISOString() });    захиалгаЖагсаалтХадгалах(захиалгууд);    if (шуудХудалдахКарт) {      const тшК = Math.max(1, Number((document.getElementById("tooShirheg") || {}).value) || 1);      const үсгэсэнКодууд = [];      for (let i = 0; i < тшК; i++) {        const шинэКод = бэлэгКодҮүсгэх(шуудХудалдахКарт.төрөл, шуудХудалдахКарт.дүн, аккаунтМэйл || мэйл || "");        if (шинэКод) {          үсгэсэнКодууд.push(шинэКод);          const бв = бэлэгАвах();          бв.push({ code: шинэКод, огноо: new Date().toISOString(), худалдсан: шуудХудалдахКарт.title || шинэКод });          бэлэгХадгалах(бв);        }      }      if (үсгэсэнКодууд.length) {        белэгКодХадгалах();        try { бэлэгСтатус(); бэлэгЗарЗурах(); профайлЗурах(); } catch (e) {}        мэдэгдэл("🎉 Бэлгийн код: " + үсгэсэнКодууд.join(", ") + " — таны үлдэгдэлд идэвхжлээ.");      }      шуудХудалдахКарт = null;    }    захиалсанНом.forEach(н => {      const сан = window.НомАвах(н.id);      if (сан) { сан.stock = Math.max(0, (Number(сан.stock) || 0) - н.тоо); try { үлдэгдэлХадгалах(сан); } catch (e) {} }    });    if (сагснаасХудалдах) { сагсХадгалах([]); сагсЗурах(); }    номЖагсаалтСэргээх();    try { профайлЗурах(); } catch (e) {}    if (админБайгаа()) { try { админЗурах(); } catch (e) {} }    try { тохиргооХэрэглэх(); } catch (e) {}    
// Карт хадгалах (зөвхөн маск мэдээлэл; бүрэн дугаар/CVV хэзээ ч хадгалагдахгүй)    
try {      const хадгалахЧек = document.getElementById("kartHadgalah");      if (арга === ТОЛБОР_АРГУУД[0] && !сонгосонКарт && картШалгалт && хадгалахЧек && хадгалахЧек.checked) {        const нэвХ = нэвтэрсэнАвах();        if (!нэвХ || !нэвХ.мэйл) { мэдэгдэл("Карт хадгалахын тулд эхлээд нэвтэрнэ үү."); }        else {          const ж = хадгалсанКартАвах();          ж.push({ id: "карт-" + Date.now().toString(36), брэнд: картШалгалт.брэнд, сүүл4: картШалгалт.сүүл4, нэр: String(ав("kartNer") || "").trim().slice(0, 60), хугацаа: String(ав("kartHugatsaa") || "").trim(), үндсэн: !ж.length, token: null, провайдер: "холбогдоогүй", үүсгэсэн: new Date().toISOString() });          if (хадгалсанКартХадгалах(ж)) мэдэгдэл("Карт хадгалагдлаа (•••• " + картШалгалт.сүүл4 + ").");          try { хадгалсанКартЗурах(); } catch (e) {}        }      }    } catch (e) {}    
// Мэдрэмтгий талбаруудыг DOM-оос цэвэрлэх (санах ойд ч үлдээхгүй)    
["kartDugaar", "kartCvv"].forEach(id => { const x = document.getElementById(id); if (x) x.value = ""; });    const хадгалахЧек2 = document.getElementById("kartHadgalah"); if (хадгалахЧек2) хадгалахЧек2.checked = false;    const брэндЭл = document.getElementById("kartBrand"); if (брэндЭл) брэндЭл.textContent = "";    толборИлгээжБайна = false;    const сд = document.getElementById("tulburSubmit");    if (сд) сд.disabled = false;    const фм = document.getElementById("tulburForm");    if (фм) фм.style.display = "none";    const ам = document.getElementById("zahialgaAmjilt");    if (ам) ам.style.display = "block";    const дг = document.getElementById("zahialgaDugaar");    if (дг) дг.textContent = дугаар;    const тл = document.getElementById("zahialgaTulbur");    if (тл) тл.innerHTML = "Төлбөр: <strong>" + арга + "</strong> • төлөв: <strong>хүлээгдэж буй</strong><br>Лавлагаа: <strong>" + эцсийнRef + "</strong><br><small>Провайдер холбогдсоны дараа төлбөр баталгаажна. Хуурамч гүйлгээ хийгдээгүй.</small>";    if (арга === ТОЛБОР_АРГУУД[1]) { try { qpayУрьдчилсанЗурах(); } catch (e) {} }    мэдэгдэл("Захиалга баталгаажлаа: " + дугаар);  });  
// --- Нэвтрэх / бүртгэл / профайл ---  
on("nevtrehTab", "click", () => {    const нт = document.getElementById("nevtrehTab"); if (нт) нт.classList.add("идэвхтэй");    const бт = document.getElementById("burtguulehTab"); if (бт) бт.classList.remove("идэвхтэй");    const нф = document.getElementById("nevtrehForm"); if (нф) нф.style.display = "block";    const бф = document.getElementById("burtguulehForm"); if (бф) бф.style.display = "none";    const сф = document.getElementById("nuutsSerguulehForm"); if (сф) сф.style.display = "none";    const мт = document.getElementById("nuutsMartsonTovch"); if (мт) мт.style.display = "none";  });  on("burtguulehTab", "click", () => {    const бт = document.getElementById("burtguulehTab"); if (бт) бт.classList.add("идэвхтэй");    const нт = document.getElementById("nevtrehTab"); if (нт) нт.classList.remove("идэвхтэй");    const бф = document.getElementById("burtguulehForm"); if (бф) бф.style.display = "block";    const нф = document.getElementById("nevtrehForm"); if (нф) нф.style.display = "none";    const сф = document.getElementById("nuutsSerguulehForm"); if (сф) сф.style.display = "none";    const мт = document.getElementById("nuutsMartsonTovch"); if (мт) мт.style.display = "none";  });  const нэвтрэхФорм = document.getElementById("nevtrehForm");  if (нэвтрэхФорм) нэвтрэхФорм.addEventListener("submit", э => {    э.preventDefault();    const мэйл = (document.getElementById("nevtrehEmail") || {}).value || "";    const нууц = (document.getElementById("nevtrehPass") || {}).value || "";    const мэйлЦ = мэйл.trim();    if (мэйлЦ === АДМИН.мэйл && нууц === АДМИН.нууц) {      try { localStorage.setItem("nevtersen", JSON.stringify({ ner: АДМИН.ner, мэйл: АДМИН.мэйл, role: "admin" })); } catch (e) {}      try { localStorage.setItem("profileTab", "admin"); } catch (e) {}      
// Сервер ажиллаж байвал админ токен авч зурвасыг серверээс уншина      
try {        fetch("/api/admin/nevtreh", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ мэйл: мэйлЦ, нууц: нууц }) })          .then(х => х.ok ? х.json() : null)          .then(д => {            if (д && д.token) {              try { sessionStorage.setItem("adminToken", д.token); } catch (e) {}              try { админЗурвасЗурах(); } catch (e) {}            }          })          .catch(() => {});      } catch (e) {}      хэрэглэгчШинэчлэх();      хуудасНээх("nevtreh");      номЖагсаалтСэргээх();      мэдэгдэл("Админаар нэвтэрлээ.");      return;    }    let хэрэглэгчид = [];    try { хэрэглэгчид = JSON.parse(localStorage.getItem("hereglegchid") || "[]"); } catch (e) {}    const олсон = хэрэглэгчид.find(х => х.мэйл === мэйлЦ && х.нууц === нууц);    if (!олсон) { мэдэгдэл("И-мэйл эсвэл нууц үг буруу байна."); const мт = document.getElementById("nuutsMartsonTovch"); if (мт) мт.style.display = "block"; return; }    try { localStorage.setItem("nevtersen", JSON.stringify({ ner: олсон.ner, мэйл: олсон.мэйл, role: "user" })); } catch (e) {}    хэрэглэгчШинэчлэх();    хуудасНээх("nevtreh");    номЖагсаалтСэргээх();    мэдэгдэл("Тавтай морил, " + олсон.ner + "!");  });  const бүртгүүлэхФорм = document.getElementById("burtguulehForm");  if (бүртгүүлэхФорм) бүртгүүлэхФорм.addEventListener("submit", э => {    э.preventDefault();    const нэр = ((document.getElementById("burtgehNer") || {}).value || "").trim();    const мэйл = ((document.getElementById("burtgehEmail") || {}).value || "").trim();    const н1 = (document.getElementById("burtgehPass") || {}).value || "";    const н2 = (document.getElementById("burtgehPass2") || {}).value || "";    if (!нэр || !мэйл || !н1) { мэдэгдэл("Бүх талбарыг бөглөнө үү.");; return; }    if (!имэйлЗөв(мэйл)) { мэдэгдэл("Зөв и-мэйл хаяг оруулна уу.");; return; }    if (н1.length < 4) { мэдэгдэл("Нууц үг хамгийн багадаа 4 тэмдэгт байна.");; return; }    if (н1 !== н2) { мэдэгдэл("Нууц үг таарахгүй байна.");; return; }    if (мэйл === АДМИН.мэйл) { мэдэгдэл("Энэ и-мэйл админд зориулагдсан."); return; }    let хэрэглэгчид = [];    try { хэрэглэгчид = JSON.parse(localStorage.getItem("hereglegchid") || "[]"); } catch (e) {}    if (хэрэглэгчид.some(х => х.мэйл === мэйл)) { мэдэгдэл("Энэ и-мэйл бүртгэгдсэн байна."); return; }    const шинэ = { ner: нэр, мэйл: мэйл, нууц: н1, role: "user", үүссэн: new Date().toISOString() };    хэрэглэгчид.push(шинэ);    try {      localStorage.setItem("hereglegchid", JSON.stringify(хэрэглэгчид));      localStorage.setItem("nevtersen", JSON.stringify(шинэ));    } catch (e) {}    хэрэглэгчШинэчлэх();    хуудасНээх("nevtreh");    номЖагсаалтСэргээх();    мэдэгдэл("Тавтай морил, " + нэр + "!");  });
  // --- Нууц үгээ мартсан: сэргээх (localStorage бvртгэл дээр шууд ажиллана) ---
  function нуутсФормЭэлжүүлэх(nevtersen) {
    const түлх = document.getElementById("authTabs");
    const нф = document.getElementById("nevtrehForm");
    const бф = document.getElementById("burtguulehForm");
    const сф = document.getElementById("nuutsSerguulehForm");
    if (түлх) түлх.style.display = nevtersen === "serguuleh" ? "none" : "flex";
    if (нф) нф.style.display = nevtersen === "nevtreh" ? "block" : "none";
    if (бф) бф.style.display = "none";
    if (сф) сф.style.display = nevtersen === "serguuleh" ? "block" : "none";
    if (nevtersen !== "serguuleh") {
      const нт = document.getElementById("nevtrehTab");
      const бт = document.getElementById("burtguulehTab");
      if (нт) нт.classList.add("идэвхтэй");
      if (бт) бт.classList.remove("идэвхтэй");
      const ну = document.getElementById("nevtrehPass");
      if (ну) ну.value = "";
    }
  }
  on("nuutsMartsonTovch", "click", () => {
    нуутсФормЭэлжүүлэх("serguuleh");
    const им = document.getElementById("serguulehEmail");
    if (им && !им.value) {
      const нэвтрсил = document.getElementById("nevtrehEmail");
      if (нэвтрсил && нэвтрсил.value) им.value = нэвтрсил.value.trim();
    }
  });
  on("serguulehBolih", "click", () => нуутсФормЭэлжүүлэх("nevtreh"));
  const сэргээхФорм = document.getElementById("nuutsSerguulehForm");
  if (сэргээхФорм) сэргээхФорм.addEventListener("submit", э => {
    э.preventDefault();
    const мэйл = ((document.getElementById("serguulehEmail") || {}).value || "").trim();
    const н1 = (document.getElementById("serguulehPass") || {}).value || "";
    const н2 = (document.getElementById("serguulehPass2") || {}).value || "";
    if (!мэйл || !н1 || !н2) { мэдэгдэл("Бүх талбарыг бөглөнө үү.");; return; }
    if (!имэйлЗөв(мэйл)) { мэдэгдэл("Зөв и-мэйл хаяг оруулна уу.");; return; }
    if (н1.length < 4) { мэдэгдэл("Нууц үг хамгийн багадаа 4 тэмдэгт байна.");; return; }
    if (н1 !== н2) { мэдэгдэл("Нууц үг таарахгүй байна.");; return; }
    if (мэйл === АДМИН.мэйл) { мэдэгдэл("Энэ и-мэйл админд зориулагдсан.");; return; }
    let хэрэглэгчид = [];
    try { хэрэглэгчид = JSON.parse(localStorage.getItem("hereglegchid") || "[]"); } catch (e) {}
    const олсон = (Array.isArray(хэрэглэгчид) ? хэрэглэгчид : []).find(х => х.мэйл === мэйл);
    if (!олсон) { мэдэгдэл("Энэ и-мэйлээр бүртгүүлсэн хэрэглэгч олдсонгүй.");; return; }
    олсон.нууц = н1;
    try { localStorage.setItem("hereglegchid", JSON.stringify(хэрэглэгчид)); } catch (e) { мэдэгдэл("Нууц үг шинэчлэхэд алдаа гарлаа.");; return; }
    try { document.getElementById("serguulehEmail").value = ""; } catch (e) {}
    try { document.getElementById("serguulehPass").value = ""; } catch (e) {}
    try { document.getElementById("serguulehPass2").value = ""; } catch (e) {}
    хэрэглэгчШинэчлэх();
    мэдэгдэл("Нууц үг шинэчлэгдлээ. Шинэ нууц үгээрээ нэвтэрч орно.");;
    нуутсФормЭэлжүүлэх("nevtreh");
  });
  on("tabZahialga", "click", () => {    const tz = document.getElementById("tabZahialga"); if (tz) tz.classList.add("идэвхтэй");    ["tabSonirhol", "tabAdmin", "tabTurees", "tabKart", "tabProfail", "tabBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });    const пз = document.getElementById("profileZahialga"); if (пз) пз.style.display = "block";    ["profileSonirhol", "profileTurees", "profileKart", "profileProfail", "profileBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });    try { localStorage.setItem("profileTab", "zahialga"); } catch (e) {}    try { профайлЗурах(); } catch (e) {}  });  on("tabSonirhol", "click", () => {    const ts = document.getElementById("tabSonirhol"); if (ts) ts.classList.add("идэвхтэй");    ["tabZahialga", "tabAdmin", "tabTurees", "tabKart", "tabProfail", "tabBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });    const пс = document.getElementById("profileSonirhol"); if (пс) пс.style.display = "block";    ["profileZahialga", "profileTurees", "profileKart", "profileProfail", "profileBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });    try { localStorage.setItem("profileTab", "sonirhol"); } catch (e) {}    try { профайлЗурах(); } catch (e) {}  });  on("tabAdmin", "click", () => {    if (!админБайгаа()) { мэдэгдэл("Зөвхөн админ."); return; }    const tp = document.getElementById("tabProfail"); if (tp) tp.classList.add("идэвхтэй");    ["tabZahialga", "tabSonirhol", "tabTurees", "tabKart", "tabAdmin", "tabBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });    const пп = document.getElementById("profileProfail"); if (пп) пп.style.display = "block";    ["profileZahialga", "profileSonirhol", "profileTurees", "profileKart", "profileBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });    try { localStorage.setItem("profileTab", "profail"); } catch (e) {}    try { профайлЗурах(); } catch (e) {}    try { админЗурах(); } catch (e) {}  });  on("tabKart", "click", () => {    if (админБайгаа()) { мэдэгдэл("Зөвхөн хэрэглэгч."); return; }    const tk = document.getElementById("tabKart"); if (tk) tk.classList.add("идэвхтэй");    ["tabZahialga", "tabSonirhol", "tabTurees", "tabAdmin", "tabProfail", "tabBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });    const пк = document.getElementById("profileKart"); if (пк) пк.style.display = "block";    ["profileZahialga", "profileSonirhol", "profileTurees", "profileProfail", "profileBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });    try { localStorage.setItem("profileTab", "kart"); } catch (e) {}    try { хадгалсанКартЗурах(); } catch (e) {}  });  on("tabProfail", "click", () => {    const tp = document.getElementById("tabProfail"); if (tp) tp.classList.add("идэвхтэй");    ["tabZahialga", "tabSonirhol", "tabTurees", "tabAdmin", "tabKart", "tabBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });    const пп = document.getElementById("profileProfail"); if (пп) пп.style.display = "block";    ["profileZahialga", "profileSonirhol", "profileTurees", "profileKart", "profileBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });    try { localStorage.setItem("profileTab", "profail"); } catch (e) {}    try { профайлЗурах(); } catch (e) {}  });  
// Хадгалсан картуудын жагсаалт дээрх үйлдэл (үндсэн болгох / устгах)  
const картЖагсЭл = document.getElementById("kartJagsaalt");  if (картЖагсЭл) картЖагсЭл.addEventListener("click", э => {    const б = э.target.closest("[data-kart-ustgah],[data-kart-undsen]");    if (!б) return;    const ж = хадгалсанКартАвах();    if (б.hasAttribute("data-kart-ustgah")) {      if (!confirm("Энэ картыг устгах уу?")) return;      хадгалсанКартХадгалах(ж.filter(к => к.id !== б.getAttribute("data-kart-ustgah")));      мэдэгдэл("Карт устгагдлаа.");    } else {      const id = б.getAttribute("data-kart-undsen");      ж.forEach(к => { к.үндсэн = к.id === id; });      хадгалсанКартХадгалах(ж);      мэдэгдэл("Үндсэн карт тохируулагдлаа.");    }    try { хадгалсанКартЗурах(); } catch (e) {}  });  // Хэрэглэгчийн профайл засах (профайл дээрх Засах товчоор шууд нээгдэнэ)  
// Шинэ загварын профайл товчнууд (Засах / Буцах / Гарах / Админ тохиргоо / стат / ном)  
document.addEventListener("click", э => {    const стат = э.target.closest ? э.target.closest("[data-mp-stat]") : null;    if (стат) { try { mpСтатСолих(стат.getAttribute("data-mp-stat")); } catch (e) {} return; }    const мном = э.target.closest ? э.target.closest("[data-mp-book]") : null;    if (мном) {      const id = Number(мном.getAttribute("data-mp-book"));      if (id) { try { дэлгэрэнгүйНээх(id); } catch (e) {} }      return;    }    const товч = э.target.closest ? э.target.closest("[data-mp]") : null;    if (!товч) return;    const үйлдэл = товч.getAttribute("data-mp");    if (үйлдэл === "edit") {      const нэв = нэвтэрсэнАвах();      if (!нэв) return;      if (нэв.role === "admin") {        const форм = document.getElementById("adminProfailForm");        if (форм) { форм.style.display = "block"; try { админПрофайлЗурах(); } catch (e) {} }      } else {        const форм = document.getElementById("profailForm");        if (форм) { форм.style.display = "block"; try { профайлХарахЗурах(); } catch (e) {} }      }    } else if (үйлдэл === "back") {      try { хуудасНээх("nuur"); } catch (e) {}    } else if (үйлдэл === "settings") {      if (!админБайгаа()) { try { мэдэгдэл("Зөвхөн админ."); } catch (e) {} return; }      try { хуудасНээх("adminTohirgoo"); } catch (e) {}      try { админТохиргооНээх(); } catch (e) {}    }  });  on("profailBolih", "click", () => {    const форм = document.getElementById("profailForm");    if (форм) { форм.style.display = "none"; try { форм.reset(); } catch (e) {} }  });  const профайлФорм = document.getElementById("profailForm");  if (профайлФорм) профайлФорм.addEventListener("submit", э => {    э.preventDefault();    const нэв = нэвтэрсэнАвах();    if (!нэв || нэв.role === "admin") { мэдэгдэл("Зөвхөн хэрэглэгч."); return; }    const нэр = ((document.getElementById("pfNer") || {}).value || "").trim().slice(0, 40);    const утас = ((document.getElementById("pfUtas") || {}).value || "").trim().slice(0, 20);    const намтар = ((document.getElementById("pfBio") || {}).value || "").trim().slice(0, 500);    const сонирхол = ((document.getElementById("pfSonirhol") || {}).value || "").trim().slice(0, 120);    if (!нэр) { мэдэгдэл("Харуулах нэрээ оруулна уу."); return; }    const т = профайлТүлхүүр();    if (!т) { мэдэгдэл("Эхлээд нэвтэрнэ үү."); return; }    const одоо = профайлАвах();    const шинэ = { нэр: нэр, утас: утас, намтар: намтар, сонирхол: сонирхол, зураг: одоо.зураг || "", үүсгэсэн: одоо.үүссэн || профайлБүртгэлийнОгноо() || new Date().toISOString() };    const файлЭл = document.getElementById("pfZurag");    const файл = файлЭл && файлЭл.files ? файлЭл.files[0] : null;    const дуусгах = (зургийнUrl) => {      шинэ.зураг = зургийнUrl;      try { localStorage.setItem(т, JSON.stringify(шинэ)); } catch (e) { мэдэгдэл("Хадгалахад алдаа гарлаа."); return; }      const форм = document.getElementById("profailForm"); if (форм) { форм.style.display = "none"; try { форм.reset(); } catch (e) {} }      try { профайлХарахЗурах(); хэрэглэгчШинэчлэх(); } catch (e) {}      мэдэгдэл("Профайл хадгалагдлаа ✓");    };    if (файл) {      if (!/^image\/(jpeg|png|gif)$/.test(файл.type)) { мэдэгдэл("Зөвхөн JPG, PNG, GIF зураг оруулна уу."); return; }      if (файл.size > 200 * 1024) { мэдэгдэл("Зураг 200KB-аас ихгүй байх ёстой."); return; }      try {        const уншигч = new FileReader();        уншигч.onload = () => дуусгах(String(уншигч.result || ""));        уншигч.onerror = () => { мэдэгдэл("Зураг уншихад алдаа гарлаа."); };        уншигч.readAsDataURL(файл);      } catch (e) { мэдэгдэл("Зураг уншихад алдаа гарлаа."); }    } else дуусгах(одоо.зураг || "");  });  
on("garahTovch", "click", () => {    try { localStorage.removeItem("nevtersen"); localStorage.removeItem("profileTab"); sessionStorage.removeItem("adminToken"); } catch (e) {}    хэрэглэгчШинэчлэх();    const нт = document.getElementById("nevtrehTab"); if (нт) нт.classList.add("идэвхтэй");    const бт = document.getElementById("burtguulehTab"); if (бт) бт.classList.remove("идэвхтэй");    const нф = document.getElementById("nevtrehForm"); if (нф) нф.style.display = "block";    const бф = document.getElementById("burtguulehForm"); if (бф) бф.style.display = "none";    номЖагсаалтСэргээх();    мэдэгдэл("Та амжилттай гарлаа.");  });  
const захиалгаЖагс = document.getElementById("zahialgaList");  if (захиалгаЖагс) захиалгаЖагс.addEventListener("click", э => {    const карт = э.target.closest("[data-zahialga]");    if (!карт) return;    const д = карт.querySelector(".z-details");    if (д) {      д.style.display = д.style.display === "none" ? "block" : "none";      const т = карт.querySelector(".z-toggle");      if (т) т.textContent = д.style.display === "none" ? "ном харах ▼" : "хураах ▲";    }  });  
// --- Бусад ---  
on("zohiolchHailt", "input", э => зохиолчЗурах(э.target.value));  const холбооФорм = document.getElementById("holbooForm");  if (холбооФорм) холбооФорм.addEventListener("submit", async э => {    э.preventDefault();    const нэр = ((document.getElementById("holbooNer") || {}).value || "").trim();    const мэйл = ((document.getElementById("holbooEmail") || {}).value || "").trim();    const зурвас = ((document.getElementById("holbooZurvas") || {}).value || "").trim();    if (!нэр || !мэйл || !зурвас) { мэдэгдэл("Бүх талбарыг бөглөнө үү.");; return; }    if (!имэйлЗөв(мэйл)) { мэдэгдэл("Зөв и-мэйл хаяг оруулна уу.");; return; }    const шинэЗурвас = { нэр: нэр, мэйл: мэйл, зурвас: зурвас, огноо: new Date().toISOString() };    let серверт = false;    try {      const хариу = await fetch("/api/holboo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(шинэЗурвас) });      if (хариу.ok) серверт = true;      else { const д = await хариу.json().catch(() => ({})); if (д && д.алдаа) { мэдэгдэл(д.алдаа); return; } }    } catch (e) {}    if (!серверт) {      
// Сервер ажиллаагүй үед (file:
// горим) хөтчийн хадгалалтанд түр хадгална      
let зурвасууд = [];      try { зурвасууд = JSON.parse(localStorage.getItem("holbooZurvas") || "[]"); } catch (e) {}      зурвасууд.push(шинэЗурвас);      try { localStorage.setItem("holbooZurvas", JSON.stringify(зурвасууд)); } catch (e) {}    }    try { холбооФорм.reset(); } catch (e) {}    мэдэгдэл("Таны зурвас амжилттай илгээгдлээ!");    try { админЗурвасЗурах(); } catch (e) {}  });  on("medeeTovch", "click", () => {    const мэйл = ((document.getElementById("medeeEmail") || {}).value || "").trim();    if (!имэйлЗөв(мэйл)) { мэдэгдэл("Зөв и-мэйл хаяг оруулна уу.");; return; }    let жагс = [];    try { жагс = JSON.parse(localStorage.getItem("medeeHailt") || "[]"); } catch (e) {}    if (!жагс.includes(мэйл)) жагс.push(мэйл);    try { localStorage.setItem("medeeHailt", JSON.stringify(жагс)); } catch (e) {}    const мe = document.getElementById("medeeEmail"); if (мe) мe.value = "";    мэдэгдэл("Таны бүртгэл амжилттай боллоо!");  });  document.querySelectorAll(".modal-burhus").forEach(б => б.addEventListener("click", э => {    if (э.target === б) б.classList.remove("нээлттэй");  }));  
// --- Хадгалсан админ таб сэргээх ---  
алхам(() => {    let savedTab = null;    try { savedTab = localStorage.getItem("profileTab"); } catch (e) {}    if ((savedTab === "admin" && админБайгаа()) || (savedTab === "profail" && админБайгаа())) {      const tp2 = document.getElementById("tabProfail");      if (tp2) {        ["tabZahialga", "tabSonirhol", "tabTurees", "tabAdmin"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });        tp2.classList.add("идэвхтэй");      }    } else if (savedTab === "beleg" && !админБайгаа()) {
      const тб3 = document.getElementById("tabBeleg");
      if (тб3) {
        ["tabZahialga", "tabSonirhol", "tabTurees", "tabKart", "tabProfail"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });
        тб3.classList.add("идэвхтэй");
        ["profileZahialga", "profileSonirhol", "profileTurees", "profileKart", "profileProfail"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });
        const пб3 = document.getElementById("profileBeleg");
        if (пб3) пб3.style.display = "block";
      }
    } else if ((savedTab === "kart" || savedTab === "profail") && !админБайгаа()) {      const табИд = savedTab === "kart" ? "tabKart" : "tabProfail";      const панелИд = savedTab === "kart" ? "profileKart" : "profileProfail";      const тб = document.getElementById(табИд);      if (тб) {        ["tabZahialga", "tabSonirhol", "tabTurees"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });        тб.classList.add("идэвхтэй");        ["profileZahialga", "profileSonirhol", "profileTurees"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });        const пп = document.getElementById(панелИд); if (пп) пп.style.display = "block";      }    }  });  алхам(хэрэглэгчШинэчлэх);  алхам(() => { if (админБайгаа()) админЗурах(); });  алхам(түрээсСануулгаШалгах);});
/* ============================================================   ТҮРЭЭС + АДМИН ТӨВ ТОХИРГОО (нэмэлт модуль)   Тэмдэглэл: бодит олон хэрэглэгчтэй системд эдгээр тохиргоо болон   эрхийн шалгалт backend/database дээр төвлөрөх ёстой.   ============================================================ */
const ADMIN_DEFAULTS = {
  delivery: {
    cities: [      { name: "Улаанбаатар", fee: 5000, enabled: true },      { name: "Дархан", fee: 10000, enabled: true },      { name: "Эрдэнэт", fee: 12000, enabled: true },      { name: "Бусад хот / аймаг", fee: 15000, enabled: true }    ],    freeThreshold: 80000,    freeCities: ["Улаанбаатар"]  },  rental: {
 enabled: true, durations: [7, 14, 30], daily: 1000, deposit: 20000, fine: 1000, allowExtend: true, extendDays: 7, maxDays: 60, remind: [3, 1, 0] },  site: {
 deliveryText: "{hot} хотод {bosgo}₮-өөс дээш худалдан авалтад үнэгүй хүргэлт.", termsVersion: "1.0" }};
function админТохиргооАвах() {
  try {
    const х = JSON.parse(localStorage.getItem("adminТохиргоо") || "{}") || {};
    const д = JSON.parse(JSON.stringify(ADMIN_DEFAULTS));
    if (х.delivery) {      if (Array.isArray(х.delivery.cities) && х.delivery.cities.length) {        д.delivery.cities = х.delivery.cities.filter(c => c && c.name).map(c => ({ name: String(c.name), fee: Math.max(0, Number(c.fee) || 0), enabled: c.enabled !== false }));      }      if (х.delivery.freeThreshold != null) д.delivery.freeThreshold = Math.max(0, Number(х.delivery.freeThreshold) || 0);      if (Array.isArray(х.delivery.freeCities)) д.delivery.freeCities = х.delivery.freeCities.filter(n => д.delivery.cities.some(c => c.name === n));    }    if (х.rental) {      const р = х.rental, др = д.rental;      if (р.enabled !== undefined) др.enabled = !!р.enabled;      if (Array.isArray(р.durations) && р.durations.length) др.durations = р.durations.map(Number).filter(v => v > 0).slice(0, 6);      if (!др.durations.length) др.durations = [7, 14, 30];      ["daily", "deposit", "fine"].forEach(к => { if (р[к] != null) др[к] = Math.max(0, Number(р[к]) || 0); });      if (р.allowExtend !== undefined) др.allowExtend = !!р.allowExtend;      if (р.extendDays != null) др.extendDays = Math.max(1, Number(р.extendDays) || 7);      if (р.maxDays != null) др.maxDays = Math.max(др.extendDays, Number(р.maxDays) || 60);      if (Array.isArray(р.remind)) др.remind = р.remind.map(Number).filter(v => v >= 0).slice(0, 5);    }    if (х.site) {      if (х.site.deliveryText) д.site.deliveryText = String(х.site.deliveryText);      if (х.site.termsVersion) д.site.termsVersion = String(х.site.termsVersion);    }    return д;
  } catch (e) {
 return JSON.parse(JSON.stringify(ADMIN_DEFAULTS));
 }}
function админТохиргооХадгалах(хэсэг) {
  if (!админБайгаа()) {
 мэдэгдэл("Зөвхөн админ өөрчилж болно.");
 return false;
 }  try {
    const одоо = админТохиргооАвах();
    const шинэ = Object.assign({}, одоо, хэсэг);
    localStorage.setItem("adminТохиргоо", JSON.stringify(шинэ));
    return true;
  } catch (e) {
 return false;
 }}
window.админТохиргооАвах = админТохиргооАвах;
function хотТөлбөрАвах(хот) {
  const с = админТохиргооАвах().delivery;
  const олсон = с.cities.find(c => c.name === хот && c.enabled);
  if (олсон) return {
 fee: олсон.fee, found: true };
  const бусад = с.cities.find(c => /бусад/i.test(c.name) && c.enabled);
  if (бусад) return {
 fee: бусад.fee, found: true, fallback: true };
  return {
 fee: 0, found: false };
}
function богиноМөнгө(тоо) {
  тоо = Number(тоо) || 0;
  if (тоо >= 1000 && тоо % 1000 === 0) return (тоо / 1000) + "к";
  return тоо.toLocaleString("mn-MN");
}
function хүргэлтТооцоолох(хот, дүн) {
  const с = админТохиргооАвах().delivery;
  if (!хот) return {
 ok: false, fee: 0, алдаа: "Хүргэлтийн хотоо сонгоно уу.", тайлбар: "" };
  const хт = хотТөлбөрАвах(хот);
  if (!хт.found) return {
 ok: false, fee: 0, алдаа: "«" + хот + "» хотод хүргэлт тохируулаагүй байна. Админтай холбогдоно уу.", тайлбар: "" };
  const үнэгүй = с.freeCities.includes(хот) && дүн >= с.freeThreshold;
  const fee = үнэгүй ? 0 : хт.fee;
  const тайлбар = үнэгүй    ? "Үнэгүй хүргэлт (" + богиноМөнгө(с.freeThreshold) + "+ худалдан авалт, " + хот + ")."    : "Хүргэлт: " + мөнгөТооцоо(хт.fee) + " (" + хот + ")" + (с.freeCities.includes(хот) ? " • " + богиноМөнгө(с.freeThreshold) + "+ бол үнэгүй." : ".");
  return {
 ok: true, fee: fee, үнэгүй: үнэгүй, тайлбар: тайлбар };
}
function хотСонголтДүүргэх(selectId, хадгалахҮнэ) {
  const с = document.getElementById(selectId);
  if (!с) return;
  const тохир = админТохиргооАвах().delivery;
  const идэвхтэй = тохир.cities.filter(c => c.enabled);
  const одоо = хадгалахҮнэ !== undefined ? хадгалахҮнэ : с.value;
  с.innerHTML = идэвхтэй.map(c => '<option value="' + c.name + '">' + c.name + " — " + мөнгөТооцоо(c.fee) + "</option>").join("");
  if (одоо && идэвхтэй.some(c => c.name === одоо)) с.value = одоо;
}
window.хотСонголтДүүргэх = хотСонголтДүүргэх;
window.хүргэлтТооцоолох = хүргэлтТооцоолох;
function хүргэлтМэдээлэлШинэчлэх() {
  try {
    const а = админТохиргооАвах();
    const с = а.delivery;
    const хот = с.freeCities[0] || (с.cities[0] || {}).name || "Улаанбаатар";
    const загвар = а.site.deliveryText || "{hot} хотод {bosgo}₮-өөс дээш худалдан авалтад үнэгүй хүргэлт.";
    const бүтэн = загвар.split("{hot}").join(хот).split("{bosgo}").join(Number(с.freeThreshold).toLocaleString("mn-MN"));
    const пил = document.getElementById("heroFreeShipPill");
    if (пил) пил.textContent = бүтэн;
  } catch (e) {
}}
window.хүргэлтМэдээлэлШинэчлэх = хүргэлтМэдээлэлШинэчлэх;
function хэрэглэгчТүрээсХураангуй() {
  const эл = document.getElementById("userRentalSummary");
  if (!эл) return;
  try {
    const к = админТохиргооАвах().rental;
    if (!к.enabled) { эл.textContent = "Түрээсийн үйлчилгээ түр хаагдсан байна."; return; }    эл.innerHTML = "Хугацаа: " + к.durations.map(d => d + " хоног").join(" / ") + " • Өдрийн үнэ: " + мөнгөТооцоо(к.daily) +      " • Барьцаа: " + мөнгөТооцоо(к.deposit) + " • Торгууль: " + мөнгөТооцоо(к.fine) + "/хоног • Сануулга: " + (к.remind.length ? к.remind.join(", ") + " хоногийн өмнө" : "унтраалттай");
  } catch (e) {
}}
window.хэрэглэгчТүрээсХураангуй = хэрэглэгчТүрээсХураангуй;
// ---------- Түрээс: өгөгдөл + төлөв ----------
let түрээсНомId = null;
let түрээсБаталгааLock = false;
function түрээсАвах() {
 try {
 const ж = JSON.parse(localStorage.getItem("rentals") || "[]");
 return Array.isArray(ж) ? ж : [];
 } catch (e) {
 return [];
 } }
function түрээсХадгалах(ж) {
 try {
 localStorage.setItem("rentals", JSON.stringify(ж));
 } catch (e) {
} }
function өдөрҮлдсэн(р) {
 return Math.ceil((new Date(р.дуусахОгноо).getTime() - Date.now()) / 86400000);
 }
function түрээсТөлөвБодох(р) {
  if (р.төлөвГарын === "Буцаагдсан") return "Буцаагдсан";
  if (р.төлөвГарын === "Цуцлагдсан") return "Цуцлагдсан";
  if (р.төлөвГарын === "Хүлээгдэж буй") return "Хүлээгдэж буй";
  const одоо = Date.now();
  if (isNaN(new Date(р.эхлэхОгноо).getTime()) || isNaN(new Date(р.дуусахОгноо).getTime())) return "Хүлээгдэж буй";
  if (одоо < new Date(р.эхлэхОгноо).getTime()) return "Баталгаажсан";
  if (одоо > new Date(р.дуусахОгноо).getTime()) return "Хугацаа хэтэрсэн";
  let босго = 3;
  try {
 const к = админТохиргооАвах().rental;
 босго = Math.max.apply(null, (к.remind || [3]).concat([0]));
 } catch (e) {
}  if (өдөрҮлдсэн(р) <= босго) return "Дуусах дөхсөн";
  return "Түрээслэгдсэн";
}
function түрээсИдэвхтэйЭсэх(р) {
 const т = түрээсТөлөвБодох(р);
 return т !== "Буцаагдсан" && т !== "Цуцлагдсан";
 }
function түрээсИдэвхтэйТоо(номId) {
  return түрээсАвах().filter(р => Number(р.номId) === Number(номId) && түрээсИдэвхтэйЭсэх(р)).length;
}
window.түрээсТөлөвБодох = түрээсТөлөвБодох;
// ---------- Түрээс: цонх ----------
function түрээсНээх(id) {
  if (!нэвтэрсэнБайх()) return;
  const ном = window.НомАвах(id);
  if (!ном) return;
  const к = админТохиргооАвах().rental;
  if (!к.enabled) {
 мэдэгдэл("Түрээсийн үйлчилгээ түр хаагдсан байна.");
 return;
 }  if (түрээсИдэвхтэйТоо(ном.id) >= (Number(ном.stock) || 0)) {
 мэдэгдэл("«" + ном.title + "» одоогоор түрээсэнд гарсан байна.");
 return;
 }  түрээсНомId = ном.id;
  түрээсБаталгааLock = false;
  const форм = document.getElementById("tureesForm");
  if (форм) форм.style.display = "flex";
  const амж = document.getElementById("tureesAmjilt");
  if (амж) амж.style.display = "none";
  const sb = document.getElementById("tureesSubmit");
  if (sb) sb.disabled = false;
  const медээ = document.getElementById("tureesNomMedee");
  if (медээ) медээ.innerHTML = '<div class="rent-top"><img src="' + ном.image + '" alt="' + ном.title + ' хавтас" onerror="зурагАлдаа(this, window.НомАвах(' + ном.id + '))">' +    "<div><h3>" + ном.title + "</h3><small>" + ном.author + " • Өдрийн үнэ: " + мөнгөТооцоо(к.daily) + " • Үлдэгдэл: " + ном.stock + "</small></div></div>";
  const hug = document.getElementById("tureesHugatsaa");
  if (hug) hug.innerHTML = к.durations.map(d => '<option value="' + d + '">' + d + " хоног</option>").join("");
  const эхлэх = document.getElementById("tureesEhelsen");
  if (эхлэх) {
    const өнөөдөр = new Date().toISOString().slice(0, 10);
    эхлэх.min = өнөөдөр;
    if (!эхлэх.value) эхлэх.value = өнөөдөр;
  }  try {
    const нэв = нэвтэрсэнАвах();
    if (нэв) {      const нр = document.getElementById("tureesNer");      if (нр && !нр.value && нэв.ner && нэв.role !== "admin") нр.value = нэв.ner;      const эм = document.getElementById("tureesEmail");      if (эм && !эм.value && нэв.мэйл) эм.value = нэв.мэйл;    }  } catch (e) {
}  const зв = document.getElementById("tureesZuvshuurul");
  if (зв) зв.checked = false;
  try {
 хотСонголтДүүргэх("tureesHot");
 } catch (e) {
}  түрээсТооцоолох();
  const модал = document.getElementById("tureesModal");
  if (модал) модал.classList.add("нээлттэй");
  const нм = document.getElementById("nomModal");
  if (нм) нм.classList.remove("нээлттэй");
}
window.түрээсНээх = түрээсНээх;
function түрээсТооцоолох() {
  const ном = window.НомАвах(түрээсНомId);
  if (!ном) return;
  const к = админТохиргооАвах().rental;
  const hug = document.getElementById("tureesHugatsaa");
  const хоног = Math.max(1, Number((hug || {}).value) || (к.durations[0] || 7));
  const эхлэхЭл = document.getElementById("tureesEhelsen");
  let эхлэхStr = эхлэхЭл ? эхлэхЭл.value : "";
  if (!эхлэхStr) {
 эхлэхStr = new Date().toISOString().slice(0, 10);
 if (эхлэхЭл) эхлэхЭл.value = эхлэхStr;
 }  const эхлэх = new Date(эхлэхStr + "T00:00:00");
  const дуусах = new Date(эхлэх.getTime());
  дуусах.setDate(дуусах.getDate() + хоног);
  const дуусахЭл = document.getElementById("tureesDuusah");
  if (дуусахЭл) дуусахЭл.value = дуусах.toISOString().slice(0, 10);
  const арга = (document.getElementById("tureesHurgelt") || {}).value || "хүргэлт";
  const хотМөр = document.getElementById("tureesHotМөр");
  if (хотМөр) хотМөр.style.display = арга === "хүргэлт" ? "flex" : "none";
  const түрээсТөлбөр = хоног * (Number(к.daily) || 0);
  let хүргэлт = 0, хүргэлтОк = true, хүргэлтАлдаа = "";
  if (арга === "хүргэлт") {
    const хот = (document.getElementById("tureesHot") || {}).value || "";
    const хт = хүргэлтТооцоолох(хот, 0);
    if (!хт.ok) { хүргэлтОк = false; хүргэлтАлдаа = хт.алдаа; }    else хүргэлт = хт.fee;
  }  const барьцаа = Number(к.deposit) || 0;
  const нийт = түрээсТөлбөр + хүргэлт + барьцаа;
  const set = (id, v) => {
 const e = document.getElementById(id);
 if (e) e.textContent = v;
 };
  set("tureesTulbur", мөнгөТооцоо(түрээсТөлбөр) + " (" + хоног + " хоног)");
  set("tureesHurgeltUne", арга === "хүргэлт" ? (хүргэлтОк ? мөнгөТооцоо(хүргэлт) : "—") : "Өөрөө авах (үнэгүй)");
  set("tureesBartsaa", мөнгөТооцоо(барьцаа));
  set("tureesNiit", мөнгөТооцоо(нийт));
  const анхаа = document.getElementById("tureesАнхааруулга");
  const submitBtn = document.getElementById("tureesSubmit");
  const боломжгүй = түрээсИдэвхтэйТоо(ном.id) >= (Number(ном.stock) || 0);
  if (!хүргэлтОк) {
    if (анхаа) { анхаа.textContent = "⚠ " + хүргэлтАлдаа; анхаа.style.display = "block"; }    if (submitBtn) submitBtn.disabled = true;
  } else if (боломжгүй) {
    if (анхаа) { анхаа.textContent = "⚠ «" + ном.title + "» одоогоор түрээсэнд гарсан байна."; анхаа.style.display = "block"; }    if (submitBtn) submitBtn.disabled = true;
  } else {
    if (анхаа) { анхаа.style.display = "none"; }    if (submitBtn) submitBtn.disabled = false;
  }}
window.түрээсТооцоолох = түрээсТооцоолох;
// ---------- Түрээс: баталгаажуулах ----------
function түрээсБаталгаажуулах(э) {
  if (э) э.preventDefault();
  if (түрээсБаталгааLock) return;
  const ном = window.НомАвах(түрээсНомId);
  if (!ном) {
 мэдэгдэл("Ном олдсонгүй.");
 return;
 }  const к = админТохиргооАвах().rental;
  if (!к.enabled) {
 мэдэгдэл("Түрээсийн үйлчилгээ хаагдсан байна.");
 return;
 }  const hug = document.getElementById("tureesHugatsaa");
  const хоног = Math.max(1, Number((hug || {}).value) || (к.durations[0] || 7));
  if (!к.durations.includes(хоног)) {
 мэдэгдэл("Зөвшөөрөгдсөн хугацаа сонгоно уу.");
 return;
 }  const нэр = ((document.getElementById("tureesNer") || {}).value || "").trim();
  const утас = ((document.getElementById("tureesUtas") || {}).value || "").trim();
  if (!нэр) {
 мэдэгдэл("Түрээслэгчийн нэрээ оруулна уу.");
 return;
 }  if (!/^\d{8}$/.test(утас.replace(/[\s-]/g, ""))) {
 мэдэгдэл("Зөв утасны дугаар оруулна уу.");
 return;
 }  const зв = document.getElementById("tureesZuvshuurul");
  if (!зв || !зв.checked) {
 мэдэгдэл("Түрээсийн нөхцөлийг зөвшөөрнө үү.");
 return;
 }  let эхлэхStr = ((document.getElementById("tureesEhelsen") || {}).value || "").trim();
  if (!эхлэхStr) {
 мэдэгдэл("Эхлэх огноо сонгоно уу.");
 return;
 }  const эхлэх = new Date(эхлэхStr + "T00:00:00");
  const өнөөдөр = new Date();
 өнөөдөр.setHours(0, 0, 0, 0);
  if (isNaN(эхлэх.getTime()) || эхлэх < өнөөдөр) {
 мэдэгдэл("Эхлэх огноо өнөөдрөөс өмнө байж болохгүй.");
 return;
 }  const дуусах = new Date(эхлэх.getTime());
  дуусах.setDate(дуусах.getDate() + хоног);
  const арга = (document.getElementById("tureesHurgelt") || {}).value || "хүргэлт";
  const хот = арга === "хүргэлт" ? ((document.getElementById("tureesHot") || {}).value || "") : "";
  let хүргэлт = 0;
  if (арга === "хүргэлт") {
    const хт = хүргэлтТооцоолох(хот, 0);
    if (!хт.ok) { мэдэгдэл(хт.алдаа); return; }    хүргэлт = хт.fee;
  }  if (түрээсИдэвхтэйТоо(ном.id) >= (Number(ном.stock) || 0)) {
 мэдэгдэл("«" + ном.title + "» одоогоор түрээсэнд гарсан байна.");
 return;
 }  const түрээсТөлбөр = хоног * (Number(к.daily) || 0);
  const барьцаа = Number(к.deposit) || 0;
  const нийт = түрээсТөлбөр + хүргэлт + барьцаа;
  const бүх = түрээсАвах();
  const саяхан = бүх.filter(р => р.номId === ном.id && р.төлөвГарын === "Хүлээгдэж буй" && (Date.now() - new Date(р.үүссэнОгноо).getTime()) < 60000);
  if (саяхан.length) {
 мэдэгдэл("Давхар захиалга илгээгдлээ. Түр хүлээнэ үү.");
 return;
 }  const мэйл = ((document.getElementById("tureesEmail") || {}).value || "").trim();
  if (!имэйлЗөв(мэйл)) {
 мэдэгдэл("Зөв и-мэйл хаяг оруулна уу.");;
 return;
 }  const нэвэрсэн = нэвтэрсэнАвах();
  const аккаунтМэйл = (нэвэрсэн && нэвэрсэн.мэйл) ? нэвэрсэн.мэйл : мэйл;
  түрээсБаталгааLock = true;
  const дугаар = "ТҮ-2026-" + Math.floor(100000 + Math.random() * 900000);
  const шинэ = {
    дугаар: дугаар, номId: ном.id, номTitle: ном.title, номAuthor: ном.author, номImage: ном.image,    нэр: нэр, утас: утас, мэйл: мэйл, аккаунтМэйл: аккаунтМэйл,    эхлэхОгноо: эхлэх.toISOString(), дуусахОгноо: дуусах.toISOString(), хоног: хоног,    өдрийнҮнэ: Number(к.daily) || 0, түрээсТөлбөр: түрээсТөлбөр,    арга: арга, хот: хот, хүргэлтТөлбөр: хүргэлт, барьцаа: барьцаа, нийтДүн: нийт,    төлбөрТөлөв: "хүлээгдэж буй", төлөвГарын: "Хүлээгдэж буй",    сунгасанХоног: 0, буцаасанОгноо: null, торгууль: 0, stockХассан: false,    зөвшөөрөл: { хувилбар: админТохиргооАвах().site.termsVersion || "1.0", огноо: new Date().toISOString(), хэрэглэгч: аккаунтМэйл || нэр },    үүссэнОгноо: new Date().toISOString(), шинэчлэгдсэнОгноо: new Date().toISOString()  };
  бүх.push(шинэ);
  түрээсХадгалах(бүх);
  түрээсБаталгааLock = false;
  try {
 түрээсПрофайлЗурах();
 } catch (e) {
}  if (админБайгаа()) {
 try { админТүрээсЗурах(); } catch (e) {} }  const фм = document.getElementById("tureesForm");
  if (фм) фм.style.display = "none";
  const ам = document.getElementById("tureesAmjilt");
  if (ам) ам.style.display = "block";
  const дг = document.getElementById("tureesDugaar");
  if (дг) дг.textContent = дугаар;
  мэдэгдэл("Түрээсийн хүсэлт хүлээн авлаа: " + дугаар);
}
window.түрээсБаталгаажуулах = түрээсБаталгаажуулах;
// ---------- Түрээс: хэрэглэгчийн бүртгэл ----------
function түрээсМинийх() {
  const нэв = нэвтэрсэнАвах();
  const бүх = түрээсАвах();
  if (!нэв || !нэв.мэйл) return [];
  return бүх.filter(р => р.мэйл === нэв.мэйл || р.аккаунтМэйл === нэв.мэйл);
}
function түрээсКарт(р) {
  const төлөв = түрээсТөлөвБодох(р);
  const үлд = өдөрҮлдсэн(р);
  const хэтэрсэн = төлөв === "Хугацаа хэтэрсэн";
  const к = админТохиргооАвах().rental;
  const торгуульТаамаг = хэтэрсэн ? Math.abs(үлд) * (Number(к.fine) || 0) : 0;
  let үйлдэл = "";
  if (р.төлөвГарын === "Хүлээгдэж буй") {
    үйлдэл += '<button type="button" data-rent="cancel" data-id="' + р.дугаар + '" class="saaral">Цуцлах</button>';
  } else if (түрээсИдэвхтэйЭсэх(р) && к.allowExtend && (р.хоног + (р.сунгасанХоног || 0) + к.extendDays) <= к.maxDays) {
    үйлдэл += '<button type="button" data-rent="extend" data-id="' + р.дугаар + '">Сунгах +' + к.extendDays + ' хоног</button>';
  }  return '<div class="turees-карт' + (хэтэрсэн ? " хугацаа-хэтэрсэн" : "") + '" data-rental="' + р.дугаар + '">' +    "<h4>📖 " + р.номTitle + "</h4>" +    '<div class="z-ognoo">' + р.дугаар + ' • <strong>' + төлөв + "</strong>" + (р.сунгасанХоног ? " • сунгасан +" + р.сунгасанХоног + " хоног" : "") + "</div>" +    '<div class="z-ognoo">Эхлэх: ' + new Date(р.эхлэхОгноо).toLocaleDateString("mn-MN") + " • Дуусах: " + new Date(р.дуусахОгноо).toLocaleDateString("mn-MN") + "</div>" +    '<div class="z-ognoo">Үлдсэн: <span class="turees-үлдсэн">' + (р.төлөвГарын === "Буцаагдсан" || р.төлөвГарын === "Цуцлагдсан" ? "—" : (үлд >= 0 ? үлд + " хоног" : Math.abs(үлд) + " хоног хэтэрсэн")) + "</span>" +    (хэтэрсэн ? " • Таамаг торгууль: <strong>" + мөнгөТооцоо(торгуульТаамаг) + "</strong>" : "") + "</div>" +    '<div class="z-ognoo">Төлбөр: ' + мөнгөТооцоо(р.түрээсТөлбөр) + " • Барьцаа: " + мөнгөТооцоо(р.барьцаа) + " • Нийт: <strong>" + мөнгөТооцоо(р.нийтДүн + (р.торгууль || 0)) + "</strong>" +    (р.торгууль ? " (торгууль " + мөнгөТооцоо(р.торгууль) + " орсон)" : "") + " • Төлбөр: " + р.төлбөрТөлөв + "</div>" +    (р.буцаасанОгноо ? '<div class="z-ognoo">Буцаасан: ' + new Date(р.буцаасанОгноо).toLocaleString("mn-MN") + "</div>" : "") +    (үйлдэл ? '<div class="rent-stage">' + үйлдэл + "</div>" : "") + "</div>";
}
function түрээсПрофайлЗурах() {
  const жагс = document.getElementById("tureesList");
  if (!жагс) return;
  const нэв = нэвтэрсэнАвах();
  if (!нэв) {
 жагс.innerHTML = '<p style="text-align:center;color:#8a6d5b;padding:16px;">Түрээсээ харахын тулд нэвтэрнэ үү.</p>';
 return;
 }  try {
 түрээсСануулгаШалгах();
 } catch (e) {
}  const минийх = түрээсМинийх().sort((a, b) => new Date(b.үүссэнОгноо) - new Date(a.үүссэнОгноо));
  if (!минийх.length) {
 жагс.innerHTML = '<p style="text-align:center;color:#8a6d5b;padding:16px;">Түрээс байхгүй байна. Номын дэлгэрэнгүйгээс “Түрээслэх” товчийг дарна уу.</p>';
 return;
 }  const идэвхтэй = минийх.filter(түрээсИдэвхтэйЭсэх);
  const түүх = минийх.filter(р => !түрээсИдэвхтэйЭсэх(р));
  жагс.innerHTML =    (идэвхтэй.length ? "<h4>Идэвхтэй түрээс (" + идэвхтэй.length + ")</h4>" + идэвхтэй.map(түрээсКарт).join("") : "") +    (түүх.length ? "<h4>Түрээсийн түүх (" + түүх.length + ")</h4>" + түүх.map(түрээсКарт).join("") : "") +    '<p class="tohirgoo-tailbar">Буцаах заавар: номыг бүрэн, гэмтэлгүйгээр салбар дээр 09:00–20:00 цагт авчирна уу. Хугацаа хэтэрвэл хоног тутам торгууль бодогдоно.</p>';
}
window.түрээсПрофайлЗурах = түрээсПрофайлЗурах;
function түрээсХэрэглэгчҮйлдэл(үйлдэл, дугаар) {
  const бүх = түрээсАвах();
  const р = бүх.find(x => x.дугаар === дугаар);
  if (!р) {
 мэдэгдэл("Түрээс олдсонгүй.");
 return;
 }  const нэв = нэвтэрсэнАвах();
  const минийх = (нэв && нэв.мэйл && (р.мэйл === нэв.мэйл || р.аккаунтМэйл === нэв.мэйл)) || (нэв && нэв.role === "admin");
  if (!минийх) {
 мэдэгдэл("Зөвхөн өөрийн түрээс.");
 return;
 }  const к = админТохиргооАвах().rental;
  if (үйлдэл === "cancel") {
    if (р.төлөвГарын !== "Хүлээгдэж буй") { мэдэгдэл("Зөвхөн хүлээгдэж буй түрээсийг цуцалж болно."); return; }    if (!confirm(дугаар + " түрээсийг цуцлах уу?")) return;
    р.төлөвГарын = "Цуцлагдсан";
    р.шинэчлэгдсэнОгноо = new Date().toISOString();
  } else if (үйлдэл === "extend") {
    if (!к.allowExtend) { мэдэгдэл("Сунгалт хаагдсан байна."); return; }    if (!түрээсИдэвхтэйЭсэх(р)) { мэдэгдэл("Идэвхтэй түрээс биш байна."); return; }    if ((р.хоног + (р.сунгасанХоног || 0) + к.extendDays) > к.maxDays) { мэдэгдэл("Хамгийн их сунгалт (" + к.maxDays + " хоног) хэтэрнэ."); return; }    const дуусах = new Date(р.дуусахОгноо);
    дуусах.setDate(дуусах.getDate() + к.extendDays);
    р.дуусахОгноо = дуусах.toISOString();
    р.сунгасанХоног = (р.сунгасанХоног || 0) + к.extendDays;
    р.нийтДүн = (Number(р.нийтДүн) || 0) + к.extendDays * (Number(к.daily) || 0);
    р.төлбөрТөлөв = "хүлээгдэж буй";
    р.шинэчлэгдсэнОгноо = new Date().toISOString();
    мэдэгдэл(дугаар + " +" + к.extendDays + " хоногоор сунгагдлаа.");
  } else return;
  түрээсХадгалах(бүх);
  try {
 түрээсПрофайлЗурах();
 } catch (e) {
}  if (админБайгаа()) {
 try { админТүрээсЗурах(); } catch (e) {} }}
window.түрээсХэрэглэгчҮйлдэл = түрээсХэрэглэгчҮйлдэл;
// ---------- Түрээс: сануулга ----------
function түрээсСануулгаШалгах() {
  try {
    const нэв = нэвтэрсэнАвах();
    if (!нэв || !нэв.мэйл) return;
    const т = тохиргооАвах();
    if (т.rentRemind === false) return;
    const к = админТохиргооАвах().rental;
    if (!к.enabled) return;
    const минийх = түрээсАвах().filter(р => (р.мэйл === нэв.мэйл || р.аккаунтМэйл === нэв.мэйл) && түрээсИдэвхтэйЭсэх(р));
    if (!минийх.length) return;
    const бүх = хэрэглэгчМэдэгдэлАвах();
    let нэмэгдсэн = false;
    минийх.forEach(р => {      const үлд = өдөрҮлдсэн(р);      const триггерүүд = [];      (к.remind || []).forEach(d => { if (үлд === d) триггерүүд.push("rem" + d); });      if (үлд < 0) триггерүүд.push("over" + new Date().toISOString().slice(0, 10));      триггерүүд.forEach(тр => {        const түлхүүр = "rent:" + р.дугаар + ":" + тр;        if (бүх.some(м => м.түлхүүр === түлхүүр)) return;        let текст = "";        if (тр.indexOf("over") === 0) текст = "«" + р.номTitle + "» (" + р.дугаар + ") түрээсийн хугацаа " + Math.abs(үлд) + " хоногоор хэтэрлээ. Таамаг торгууль: " + мөнгөТооцоо(Math.abs(үлд) * (Number(к.fine) || 0)) + ". (апп доторх сануулга — и-мэйл интеграц хийгдээгүй)";        else if (тр === "rem0") текст = "«" + р.номTitle + "» (" + р.дугаар + ") түрээс өнөөдөр дуусна. Салбар дээр 09:00–20:00 цагт буцаана уу. (апп доторх сануулга)";        else текст = "«" + р.номTitle + "» (" + р.дугаар + ") түрээс дуусахад " + үлд + " хоног үлдлээ. (апп доторх сануулга)";        бүх.push({ id: "n" + Date.now().toString(36) + Math.floor(Math.random() * 1e6), түлхүүр: түлхүүр, дугаар: р.дугаар, мэйл: р.мэйл || null, аккаунтМэйл: р.аккаунтМэйл || null, текст: текст, огноо: new Date().toISOString(), уншсан: false });        нэмэгдсэн = true;      });    });
    if (нэмэгдсэн) {      try { localStorage.setItem("мэдэгдэлүүд", JSON.stringify(бүх)); } catch (e) {}      try { хэрэглэгчМэдэгдэлҮзүүлэх(); } catch (e) {}    }  } catch (e) {
}}
window.түрээсСануулгаШалгах = түрээсСануулгаШалгах;
// ---------- Үйлчилгээний нөхцөл: түрээсийн журам ----------
(function түрээсЖурамНэмэх() {  try {    const бүлэг = "<h4 style='color:#c0392b;'>8. Ном түрээсийн нөхцөл (Хууль зүйн хяналт шаардлагатай)</h4>" +      "<p>8.1. Хамрах хүрээ: энэхүү бүлэг нь манай дэлгүүрээс ном түрээслэх бүх хэрэглэгчид хамаарна. Түрээс нь худалдан авалтаас тусдаа үйлчилгээ бөгөөд номын өмчлөл шилжихгүй.</p>" +      "<p>8.2. Хугацаа: түрээс эхлэх болон дуусах огноог захиалгад тодорхой тэмдэглэнэ. Хугацаа эхлэх өдрөөс дуусах өдрийг дуустал тооцогдоно. Хугацааг сунгах бол дуусахаас өмнө хүсэлт гаргана.</p>" +      "<p>8.3. Төлбөр: түрээсийн төлбөр (өдрийн үнэ × хоног), хүргэлтийн төлбөр болон барьцаанаас бүрдэнэ. Төлбөрийг банкны карт, QPay-ээр төлж болно.</p>" +      "<p>8.4. Буцаалт: номыг бүрэн, гэмтэлгүйгээр тохиролцсон хугацаанд салбар дээр (09:00–20:00) буцаана. Буцаалт хүлээн авснаар түрээс хаагдаж, барьцаа буцаагдана.</p>" +      "<p>8.5. Хугацаа хэтрэлт: хугацаа хэтэрсэн хоног тутам тогтоосон торгууль бодогдоно. Торгууль барьцаанаас суутгагдаж болно.</p>" +      "<p>8.6. Гэмтэл, үрэгдэл: ном урагдсан, гэмтсэн тохиолдолд засварын зардал, үрэгдсэн тохиолдолд номын үнэ болон тогтоосон нөхөн төлбөрийг хэрэглэгч хариуцна.</p>" +      "<p>8.7. Барьцаа: барьцаа нь ном бүрэн буцаагдсан, төлбөр тооцоо дууссан тохиолдолд бүрэн буцаагдана.</p>" +      "<p>8.8. Сунгалт: зөвшөөрөгдсөн дээд хязгаарт багтаан сунгаж болно. Сунгалтын нэмэлт төлбөр түрээсийн үнээр бодогдоно.</p>" +      "<p>8.9. Цуцлалт: баталгаажихаас өмнө үнэ төлбөргүй цуцалж болно. Баталгаажсаны дараа цуцалсан тохиолдолд бодитоор гарсан зардлыг суутгаж болно.</p>" +      "<p>8.10. Нууцлал: хэрэглэгчийн мэдээллийг зөвхөн түрээсийн үйлчилгээнд ашиглаж, гуравдагч этгээдэд дамжуулахгүй.</p>" +      "<p>8.11. Маргаан: талууд эхлээд харилцан тохиролцохыг эрмэлзэнэ. Тохиролцоонд хүрээгүй тохиолдолд Монгол Улсын хууль тогтоомжийн дагуу шийдвэрлэнэ. (Хууль зүйн хяналт шаардлагатай)</p>" +      "<p>8.12. Зөвшөөрөл: түрээс баталгаажуулахаас өмнө хэрэглэгч “Би ном түрээсийн нөхцөлтэй танилцаж, зөвшөөрч байна.” гэснийг заавал тэмдэглэнэ. Зөвшөөрсөн хувилбар, огноо болон хэрэглэгчийн бүртгэлийг түрээсийн захиалгад хадгална.</p>";    if (туслахТекст["Үйлчилгээний нөхцөл"] && туслахТекст["Үйлчилгээний нөхцөл"].indexOf("Ном түрээсийн нөхцөл") < 0) {      туслахТекст["Үйлчилгээний нөхцөл"] += бүлэг;    }  } catch (e) {}})();
// ---------- Хоёрдугаар эхлэл: шинэ модулийн холбоосууд ----------
document.addEventListener("DOMContentLoaded", () => {  
// Өнгө: загвар сонголт + захиалгат сонгогч + сэргээх  
on("tohirgooAccent", "change", () => { тохиргооХадгалахШууд(false); });  ["colorAcc1", "colorAcc2", "colorBg", "colorTx"].forEach(id => {    on(id, "input", () => {      const с = document.getElementById("tohirgooAccent");      if (с) с.value = "custom";      тохиргооХадгалахШууд(false);    });  });  on("colorResetTovch", "click", () => {    if (!confirm("Өнгийг өгөгдмөл болгох уу?")) return;    try {      const т = тохиргооАвах();      т.accent = "улбар";      т.colors = JSON.parse(JSON.stringify(DEFAULT_SETTINGS.colors));      localStorage.setItem("тохиргоо", JSON.stringify(т));    } catch (e) {}    тохиргооХэрэглэх();    мэдэгдэл("Өгөгдмөл өнгө сэргээгдлээ.");  });  
// хуучин хот/босго тохиргооны үлдэгдэл холбоосыг арилгах (элемент байхгүй бол on() чимээгүй өнгөрнө)  
// Хүргэлтийн хот өөрчлөгдөхөд тооцоо шинэчлэгдэнэ  
on("hurgeltHot", "change", () => { try { худалдахТооцоо(); } catch (e) {} });  
// Профайл: түрээсийн таб  
on("tabTurees", "click", () => {    const tt = document.getElementById("tabTurees"); if (tt) tt.classList.add("идэвхтэй");    ["tabZahialga", "tabSonirhol", "tabAdmin", "tabKart", "tabProfail", "tabBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove("идэвхтэй"); });    const пт = document.getElementById("profileTurees"); if (пт) пт.style.display = "block";    ["profileZahialga", "profileSonirhol", "profileKart", "profileProfail", "profileBeleg"].forEach(id => { const x = document.getElementById(id); if (x) x.style.display = "none"; });    try { localStorage.setItem("profileTab", "turees"); } catch (e) {}    try { түрээсПрофайлЗурах(); } catch (e) {}  });  const түрээсЖагс = document.getElementById("tureesList");  if (түрээсЖагс) түрээсЖагс.addEventListener("click", э => {    const б = э.target.closest("[data-rent]");    if (!б) return;    түрээсХэрэглэгчҮйлдэл(б.getAttribute("data-rent"), б.getAttribute("data-id"));  });  
// Түрээсийн цонх  
on("tureesModalHaah", "click", () => { const м = document.getElementById("tureesModal"); if (м) м.classList.remove("нээлттэй"); });  ["tureesHugatsaa", "tureesEhelsen", "tureesHurgelt", "tureesHot"].forEach(id => { on(id, "change", () => { try { түрээсТооцоолох(); } catch (e) {} }); on(id, "input", () => { try { түрээсТооцоолох(); } catch (e) {} }); });  on("tureesNuhTsolLink", "click", э => {    э.preventDefault();    const м = document.getElementById("tureesModal");    document.getElementById("tuslahGarchig").textContent = "Үйлчилгээний нөхцөл";    document.getElementById("tuslahTekst").innerHTML = туслахТекст["Үйлчилгээний нөхцөл"];    хуудасНээх("tuslah");    void м;  });  const түрээсФорм = document.getElementById("tureesForm");  if (түрээсФорм) түрээсФорм.addEventListener("submit", түрээсБаталгаажуулах);  on("tureesHaah", "click", () => { const м = document.getElementById("tureesModal"); if (м) м.classList.remove("нээлттэй"); });  on("tureesХарах", "click", () => {    const м = document.getElementById("tureesModal");    if (м) м.classList.remove("нээлттэй");    хэрэглэгчШинэчлэх();    хуудасНээх("nevtreh");    const tt = document.getElementById("tabTurees");    if (tt) tt.click();    else { try { түрээсПрофайлЗурах(); } catch (e) {} }  });  
  алхам(() => { try { хүргэлтМэдээлэлШинэчлэх(); } catch (e) {} });
  алхам(() => { try { хэрэглэгчТүрээсХураангуй(); } catch (e) {} });
  алхам(() => { try { түрээсСануулгаШалгах(); } catch (e) {} });
});
