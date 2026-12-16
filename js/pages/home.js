// ============================================================
//  Нүүр хуудас ба сургалтын тойм
// ============================================================
import { state, icon, esc, ensureDashboard, pct } from "../core.js";
import { categoryCard, progressBar, statTile, sectionHead, pageHead, emptyState } from "../components.js";

function todayGoalsHtml(dash) {
  const g = dash.goalProgress;
  return `
  <div class="goal-grid">
    <div class="goal-item">
      <div class="goal-ring" style="--pct:${g.minutes.pct}"><span>${g.minutes.done}</span><small>/${g.minutes.goal}</small></div>
      <div><strong>Минут</strong><span>Өнөөдрийн суралцсан цаг</span></div>
    </div>
    <div class="goal-item">
      <div class="goal-ring ring-teal" style="--pct:${g.flashcards.pct}"><span>${g.flashcards.done}</span><small>/${g.flashcards.goal}</small></div>
      <div><strong>Флаш карт</strong><span>Давтсан картын тоо</span></div>
    </div>
    <div class="goal-item">
      <div class="goal-ring ring-purple" style="--pct:${g.newWords.pct}"><span>${g.newWords.done}</span><small>/${g.newWords.goal}</small></div>
      <div><strong>Шинэ үг</strong><span>Анх удаа үзсэн үг</span></div>
    </div>
  </div>`;
}

function dayPanel(dash) {
  if (!state.user) {
    return `
    <section class="today-panel guest-panel">
      <div class="today-copy">
        <span class="eyebrow">Өнөөдрөөс эхэл</span>
        <h2>Өдөр бүрийн жижиг алхам — том үр дүн</h2>
        <p>Бүртгүүлснээр зорилго, цуваа, суралцсан түүхээ хадгалж, хаанаас зогссоноосоо үргэлжлүүлж суралцана.</p>
        <div class="today-actions">
          <a class="btn btn-primary" href="#/register">Үнэгүй бүртгүүлэх</a>
          <a class="btn btn-outline" href="#/flashcards">Зочноор карт үзэх</a>
        </div>
      </div>
      <div class="guest-perks">
        <div>${icon("check")}<span><strong>Үнэгүй, бүрэн хандалт</strong>Бүх нийтийн хичээл, карт, шалгалт нээлттэй.</span></div>
        <div>${icon("check")}<span><strong>Хувийн карт</strong>Өөрийн үг, ханзаар багц үүсгэ.</span></div>
        <div>${icon("check")}<span><strong>Бодит статистик</strong>Зорилго, цуваа, явцаа хяна.</span></div>
      </div>
    </section>`;
  }
  if (!dash) {
    return `
    <section class="today-panel">
      <div class="today-head">
        <div>
          <span class="eyebrow">Миний өнөөдөр</span>
          <h2>Сайн уу, ${esc(state.user.username)}!</h2>
          <p>Таны явцын мэдээллийг ачаалж чадсангүй. Дахин оролдоно уу.</p>
        </div>
      </div>
      <div class="today-foot">
        <a class="btn btn-primary" href="#/dashboard">${icon("grid")} Самбар нээх</a>
        <a class="btn btn-outline" href="#/flashcards">${icon("play")} Карт судлах</a>
      </div>
    </section>`;
  }
  const d = dash;
  return `
  <section class="today-panel">
    <div class="today-head">
      <div>
        <span class="eyebrow">Миний өнөөдөр</span>
        <h2>Сайн уу, ${esc(state.user.username)}!</h2>
        <p>${d.today.flashcards > 0 || d.today.lessons > 0 ? "Өнөөдрийн суралцалт үргэлжилж байна. Зорилгоо бүрдүүлээрэй." : "Өнөөдрийн эхний алхмаа хийгээрэй. 15 карт хангалттай!"}</p>
      </div>
      <div class="streak-badge">
        <span class="streak-flame">${icon("flame")}</span>
        <strong>${d.streak.current}</strong>
        <span>өдрийн цуваа</span>
      </div>
    </div>
    ${todayGoalsHtml(d)}
    <div class="today-foot">
      <a class="btn btn-primary" href="${esc(d.continueItem ? d.continueItem.href : "#/courses")}">${icon("play")} Үргэлжлүүлэх</a>
      <a class="btn btn-outline" href="#/dashboard">Бүрэн самбар</a>
      <span class="today-due">${d.dueCount ? `<strong>${d.dueCount}</strong> карт давтахад бэлэн` : "Давтах карт байхгүй — шинэ карт эхлүүлээрэй."}</span>
    </div>
  </section>`;
}

export async function homePage() {
  const c = state.content;
  let dash = null;
  if (state.user) {
    try { dash = await ensureDashboard(); } catch (err) { dash = null; }
  }
  const featuredVocab = c.vocabularyLessons.slice(0, 3);
  const featuredGrammar = c.grammar.slice(0, 3);
  const featuredQuiz = c.quizzes.find(function (q) { return q.id === "quiz-mixed"; }) || c.quizzes[0];
  const heroWord = c.vocabularyLessons[0] && c.vocabularyLessons[0].words[0];

  return {
    html: `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon("sparkle")} JLPT N4 · Монголд зориулсан</span>
        <h1>Япон хэлийг <span class="highlight">өдөр бүр</span> сур. <span class="n4-badge">N4</span>-өө даваарай.</h1>
        <p class="hero-lead">Үгийн сан, ханз, дүрэм, унших, сонсох — бүгд нэг дор. Монгол хэлээр тайлбарласан ${c.stats.words} үг, ${c.stats.kanji} ханз, ${c.stats.grammar} дүрэм, ${c.stats.questions} шалгалтын асуулт.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="#/courses">Үнэгүй эхлэх ${icon("arrowRight")}</a>
          <a class="btn btn-outline btn-lg" href="#/flashcards">${icon("cards")} Флаш карт үзэх</a>
        </div>
        <div class="hero-trust">
          <span>${icon("check")} Бүртгэлгүйгээр</span>
          <span>${icon("check")} Утас, таблет, компьютерт</span>
          <span>${icon("check")} Явц автоматаар хадгалагдана</span>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-deco hero-deco-1">${icon("sparkle")}</div>
        <div class="hero-deco hero-deco-2">${icon("star")}</div>
        <div class="hero-card" id="heroCard" role="button" tabindex="0" aria-label="Жишээ флаш карт. Эргүүлэхийн тулд дарна уу.">
          <div class="hero-card-inner">
            <div class="hero-face hero-front">
              <div class="hero-card-top">
                <span class="pill pill-light">Үгийн сан</span>
                <button type="button" class="speaker-btn" data-speak="${esc(heroWord ? heroWord.word : "経験")}" aria-label="Дуудлага сонсох">${icon("volume")}</button>
              </div>
              <div class="hero-word-jp">${esc(heroWord ? heroWord.word : "経験")}</div>
              <div class="hero-word-reading">${esc(heroWord ? heroWord.hiragana : "けいけん")}</div>
              <p class="hero-card-hint">Хариултыг харахын тулд дарна уу ${icon("flip")}</p>
              <div class="hero-card-meta"><span>Жишээ карт · ${esc(heroWord ? heroWord.hiragana : "けいけん")}</span><span>${icon("sparkle")} N4</span></div>
            </div>
            <div class="hero-face hero-back">
              <div class="hero-card-top">
                <span class="pill pill-dark">Хариулт</span>
                <span class="hero-check">${icon("check")}</span>
              </div>
              <div class="hero-answer">${esc(heroWord ? heroWord.meaning : "туршлага")}</div>
              <p class="hero-example">${esc(heroWord ? heroWord.example : "日本で働いた経験があります。")}</p>
              <p class="hero-example-mn">${esc(heroWord ? heroWord.exampleMn : "Би Японд ажилласан туршлагатай.")}</p>
              <p class="hero-card-hint">Эргүүлэх ${icon("flip")}</p>
            </div>
          </div>
        </div>
        <div class="hero-float hero-float-a">
          <span class="float-icon">${icon("kanji")}</span>
          <div><strong>${c.stats.kanji}</strong><small>ханз</small></div>
        </div>
        <div class="hero-float hero-float-b">
          <span class="float-icon float-teal">${icon("practice")}</span>
          <div><strong>${c.stats.questions}</strong><small>шалгалтын асуулт</small></div>
        </div>
      </div>
    </section>

    <section class="stat-band">
      ${statTile({ label: "Үгийн сан", value: c.stats.words, sub: c.vocabularyLessons.length + " хичээл", icon: "vocab", color: "pink" })}
      ${statTile({ label: "Ханз", value: c.stats.kanji, sub: c.kanjiLessons.length + " хичээл", icon: "kanji", color: "teal" })}
      ${statTile({ label: "Дүрэм", value: c.stats.grammar, sub: c.stats.grammarExercises + " дасгал", icon: "grammar", color: "purple" })}
      ${statTile({ label: "Шалгалтын асуулт", value: c.stats.questions, sub: c.stats.quizzes + " шалгалт", icon: "practice", color: "yellow" })}
    </section>

    <section class="section">
      ${sectionHead("Юу сурах вэ?", '<a class="link-arrow" href="#/courses">Бүх сургалт ' + icon("arrowRight") + "</a>", "Зургаан чиглэлээр N4-ийн мэдлэгээ бүрэн бүрдүүл.")}
      <div class="category-grid">${c.categories.map(categoryCard).join("")}</div>
    </section>

    ${dash ? dayPanel(dash) : dayPanel(null)}

    <section class="section">
      ${sectionHead("Хэрхэн ажилладаг вэ?", "", "Дуолингогийн тоглоомон мэдрэмж, Анкигийн давталтын систем, орчин үеийн самбарын нэгдэл.")}
      <div class="steps-grid">
        <div class="step-card">
          <span class="step-num">01</span>
          <span class="step-icon">${icon("graduation")}</span>
          <h3>Хичээлээ сур</h3>
          <p>Монгол хэлээр тайлбарласан богино хичээлээр үг, ханз, дүрмийг ойлго.</p>
        </div>
        <div class="step-card">
          <span class="step-num">02</span>
          <span class="step-icon step-teal">${icon("cards")}</span>
          <h3>Флаш картаар давт</h3>
          <p>SRS систем хэцүү картыг ойр ойрхон, мэддэг картыг сийрэг давтуулна.</p>
        </div>
        <div class="step-card">
          <span class="step-num">03</span>
          <span class="step-icon step-purple">${icon("chart")}</span>
          <h3>Явцаа хяна</h3>
          <p>Өдрийн зорилго, цуваа, шалгалтын оноогоо бодит өгөгдлөөр хяна.</p>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("Онцлох хичээлүүд", '<a class="link-arrow" href="#/vocabulary">Бүгдийг үзэх ' + icon("arrowRight") + "</a>")}
      <div class="featured-grid">
        <div class="featured-panel">
          <div class="panel-head"><span class="pill pill-pink">Үгийн сан</span><span class="panel-count">${c.stats.words} үг</span></div>
          <div class="featured-list">
            ${featuredVocab.map(function (lesson) {
              return `<a class="featured-row" href="#/vocabulary/${lesson.id}">
                <span class="featured-jp">${esc(lesson.words[0].word)}</span>
                <span class="featured-text"><strong>${esc(lesson.title)}</strong><small>${lesson.words.length} үг · ${esc(lesson.words.slice(0, 3).map(function (w) { return w.word; }).join(" · "))}</small></span>
                ${icon("chevronRight")}
              </a>`;
            }).join("")}
          </div>
          <a class="btn btn-outline btn-block" href="#/study/vocab-v1">${icon("play")} 1-р хичээлийн картууд</a>
        </div>
        <div class="featured-panel">
          <div class="panel-head"><span class="pill pill-purple">Дүрэм</span><span class="panel-count">${c.stats.grammar} дүрэм</span></div>
          <div class="featured-list">
            ${featuredGrammar.map(function (g) {
              return `<a class="featured-row" href="#/grammar/${g.id}">
                <span class="featured-jp featured-pattern">${esc(g.pattern)}</span>
                <span class="featured-text"><strong>${esc(g.title)}</strong><small>${esc(g.summary)}</small></span>
                ${icon("chevronRight")}
              </a>`;
            }).join("")}
          </div>
          <a class="btn btn-outline btn-block" href="#/grammar">${icon("book")} Бүх дүрмийг үзэх</a>
        </div>
      </div>
    </section>

    <section class="quiz-promo">
      <div class="quiz-promo-copy">
        <span class="eyebrow">Өөрийгөө шалга</span>
        <h2>${esc(featuredQuiz.title)}</h2>
        <p>${esc(featuredQuiz.description)} Бодит оноо, буруу хариултын тайлбар, давтах хичээлийн зөвлөмжтэй.</p>
        <div class="quiz-promo-meta">
          <span>${icon("practice")} ${featuredQuiz.questions.length} асуулт</span>
          <span>${icon("clock")} ${featuredQuiz.time} мин</span>
          <span>${icon("check")} Шууд үр дүн</span>
        </div>
        <a class="btn btn-dark btn-lg" href="#/quiz/${featuredQuiz.id}">Шалгалт эхлэх ${icon("arrowRight")}</a>
      </div>
      <div class="quiz-promo-visual">
        <div class="promo-card">
          <span class="promo-badge">N4</span>
          <div class="promo-question">「経験」の<br>意味は？</div>
          <div class="promo-options">
            <span class="correct">туршлага</span>
            <span>бэлтгэл</span>
            <span>аялал</span>
          </div>
        </div>
        <div class="promo-spark">${icon("sparkle")}</div>
      </div>
    </section>

    <section class="cta-band">
      <div>
        <span class="eyebrow">Өнөөдөр эхэл</span>
        <h2>Дараагийн N4 түвшин тань энд эхэлнэ.</h2>
        <p>Бүртгэл үнэгүй. Өөрийн хурдаар суралцаж, өдөр бүрийн явцаа хадгал.</p>
      </div>
      <div class="cta-actions">
        ${state.user ? `<a class="btn btn-dark btn-lg" href="#/dashboard">Миний самбар ${icon("arrowRight")}</a>` : `<a class="btn btn-dark btn-lg" href="#/register">Үнэгүй бүртгүүлэх ${icon("arrowRight")}</a>
        <a class="btn btn-cream btn-lg" href="#/login">Нэвтрэх</a>`}
      </div>
      <span class="cta-jp" aria-hidden="true">頑張って！</span>
    </section>
    `,
    mount: function () {
      const card = document.getElementById("heroCard");
      if (!card) return;
      function flip() { card.classList.toggle("flipped"); }
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-speak]")) return;
        flip();
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
      });
    }
  };
}

export async function coursesPage() {
  const c = state.content;
  let dash = null;
  if (state.user) { try { dash = await ensureDashboard(); } catch (err) {} }
  return {
    html: `
    ${pageHead({
      eyebrow: "Сургалтын хөтөлбөр",
      title: 'N4-ийн бүх зүйл <span class="marker">нэг дор</span>.',
      lead: "Үгийн сангаас эхлээд шалгалт хүртэл — алхам алхмаар эрэмбэлсэн хөтөлбөр. Хичээл бүр монгол тайлбар, япон жишээтэй.",
      actions: state.user ? `<a class="btn btn-primary" href="#/dashboard">Миний явц</a>` : `<a class="btn btn-primary" href="#/register">Үнэгүй эхлэх</a>`
    })}

    ${dash ? `
    <section class="course-progress-panel">
      <div class="course-ring" style="--pct:${dash.overall.completion}">
        <div><strong>${dash.overall.completion}%</strong><small>Нийт</small></div>
      </div>
      <div class="course-progress-copy">
        <h2>Таны сургалтын явц</h2>
        <p>${dash.overall.vocabLearned} үг, ${dash.overall.kanjiLearned} ханз, ${dash.overall.grammarDone} дүрэм эзэмшсэн.</p>
        <div class="course-bars">
          ${dash.overall.categories.map(function (cat) {
            return `<div class="course-bar-row"><span>${esc(cat.label)}</span>${progressBar(cat.pct, cat.color, { thin: true })}<strong>${cat.pct}%</strong></div>`;
          }).join("")}
        </div>
      </div>
      <a class="btn btn-outline" href="#/progress">Дэлгэрэнгүй</a>
    </section>` : ""}

    <section class="section">
      ${sectionHead("Сургалтын чиглэлүүд", "", "Зургаан чиглэл тус бүр өөрийн хичээл, дасгал, картын багцтай.")}
      <div class="category-grid">${c.categories.map(categoryCard).join("")}</div>
    </section>

    <section class="section">
      ${sectionHead("Сурах зам", "", "Эхлэгчээс N4 хүртэлх алхмуудыг дарааллаар нь дага.")}
      <div class="path-timeline">
        <div class="path-item"><span class="path-dot dot-pink">1</span><div><h3>Үгийн сан ба ханз</h3><p>Өдөр тутмын ${c.stats.words} үг, ${c.stats.kanji} ханзыг утга, уншилт, жишээний хамт цээжил.</p><a href="#/vocabulary">Үгийн сан эхлэх ${icon("arrowRight")}</a></div></div>
        <div class="path-item"><span class="path-dot dot-teal">2</span><div><h3>Дүрмийн суурь</h3><p>〜ながら, 〜てみる, 〜てしまう зэрэг ${c.stats.grammar} чухал хэв маягийг бүтэцтэйгээр ойлго.</p><a href="#/grammar">Дүрэм сурах ${icon("arrowRight")}</a></div></div>
        <div class="path-item"><span class="path-dot dot-purple">3</span><div><h3>Унших ба сонсох</h3><p>Фуриганатай эх, хөтчийн япон дуу хоолой, транскриптаар ойлголтоо хөгжүүл.</p><a href="#/reading">Унших дасгал ${icon("arrowRight")}</a></div></div>
        <div class="path-item"><span class="path-dot dot-yellow">4</span><div><h3>Флаш картаар давтах</h3><p>SRS системээр хэцүү картыг ойр ойрхон давтаж, мэддэг картыг сийрэг үз.</p><a href="#/flashcards">Карт судлах ${icon("arrowRight")}</a></div></div>
        <div class="path-item"><span class="path-dot dot-orange">5</span><div><h3>Шалгалтаар баталгаажуулах</h3><p>${c.stats.questions} асуулттай ${c.stats.quizzes} шалгалтаар мэдлэгээ бодитоор шалга, оноогоо хадгал.</p><a href="#/practice">Шалгалт өгөх ${icon("arrowRight")}</a></div></div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("Яагаад N4 Академи вэ?", "")}
      <div class="feature-grid">
        <div class="feature-card">${icon("vocab")}<h3>Монгол тайлбар</h3><p>Бүх дүрэм, утга, зөвлөмж монгол хэлээр — ойлгоход хялбар.</p></div>
        <div class="feature-card">${icon("brain")}<h3>Бодит SRS</h3><p>Карт бүрийн давталтын хугацаа таны хариултад тохирч автоматаар тохилогдоно.</p></div>
        <div class="feature-card">${icon("chart")}<h3>Бодит өгөгдөл</h3><p>Хуурамч тоо биш — таны бодит суралцалтаас тооцсон статистик.</p></div>
        <div class="feature-card">${icon("cards")}<h3>Хувийн картууд</h3><p>Өөрийн үг, ханз, жишээгээр багц үүсгэж, нийтийн картын адил суралц.</p></div>
      </div>
    </section>

    <section class="cta-band cta-soft">
      <div><span class="eyebrow">Үнэгүй</span><h2>Бүртгэлгүйгээр ч сурч болно.</h2><p>Харин бүртгүүлбэл явц, цуваа, хувийн карт тань хадгалагдана.</p></div>
      <div class="cta-actions">
        <a class="btn btn-dark btn-lg" href="#/vocabulary">Хичээл эхлэх</a>
        ${state.user ? `<a class="btn btn-cream btn-lg" href="#/my-cards">Миний картууд</a>` : `<a class="btn btn-cream btn-lg" href="#/register">Бүртгүүлэх</a>`}
      </div>
    </section>
    `
  };
}
