// ============================================================
//  Шалгалтууд: жагсаалт + асуулт хариулах + үр дүн
// ============================================================
import { state, api, icon, esc, toast, confirmDialog, ensureDashboard } from "../core.js";
import { pageHead, sectionHead, emptyState, progressBar, statTile } from "../components.js";

function typeLabel(type) {
  const map = {
    choice: "Утга сонгох",
    "mn-jp": "Монгол → Япон",
    kanji: "Ханз таних",
    grammar: "Дүрэм сонгох",
    fill: "Нөхөх",
    order: "Өгүүлбэр эрэмбэлэх"
  };
  return map[type] || "Асуулт";
}

export async function practicePage() {
  const quizzes = state.content.quizzes;
  let dash = null;
  if (state.user) { try { dash = await ensureDashboard(); } catch (err) {} }
  const totalQuestions = quizzes.reduce(function (sum, q) { return sum + q.questions.length; }, 0);
  return {
    html: `
    ${pageHead({
      eyebrow: "Дасгал ба шалгалт · 練習",
      title: 'Мэдлэгээ <span class="marker marker-orange">бодитоор</span> шалга.',
      lead: "6 төрлийн асуулт: утга сонгох, орчуулах, нөхөх, ханз таних, дүрэм сонгох, өгүүлбэр эрэмбэлэх. Оноо, тайлбар, давтах хичээлийн зөвлөмжтэй.",
      actions: state.user ? `<a class="btn btn-outline" href="#/progress">${icon("chart")} Шалгалтын түүх</a>` : `<a class="btn btn-primary" href="#/register">Оноогоо хадгалах</a>`
    })}

    ${dash ? `<section class="flashcard-overview">
      ${statTile({ label: "Өгсөн шалгалт", value: dash.quiz.count, sub: "Нийт", icon: "practice", color: "orange" })}
      ${statTile({ label: "Дундаж оноо", value: dash.quiz.average + "%", sub: "Бүх шалгалт", icon: "target", color: "teal" })}
      ${statTile({ label: "Хамгийн сайн", value: dash.quiz.best + "%", sub: "Дээд амжилт", icon: "trophy", color: "yellow" })}
      ${statTile({ label: "Нийт асуулт", value: totalQuestions, sub: quizzes.length + " шалгалт", icon: "practice", color: "purple" })}
    </section>` : `<section class="flashcard-overview">
      ${statTile({ label: "Шалгалт", value: quizzes.length, sub: "Үнэгүй", icon: "practice", color: "orange" })}
      ${statTile({ label: "Асуулт", value: totalQuestions, sub: "6 төрөл", icon: "practice", color: "teal" })}
      ${statTile({ label: "Үр дүн", value: "Шууд", sub: "Тайлбартай", icon: "check", color: "yellow" })}
      ${statTile({ label: "Зочин", value: "Боломжтой", sub: "Оноо хадгалахгүй", icon: "info", color: "purple" })}
    </section>`}

    <section class="quiz-grid">
      ${quizzes.map(function (q, i) {
        const color = q.color || "pink";
        return `
        <a class="quiz-card quiz-${esc(color)}" href="#/quiz/${q.id}">
          <div class="quiz-card-top">
            <span class="quiz-number">${String(i + 1).padStart(2, "0")}</span>
            <span class="pill pill-light">${esc(q.category)}</span>
          </div>
          <div class="quiz-jp">${esc(q.jp)}</div>
          <h3>${esc(q.title)}</h3>
          <p>${esc(q.description)}</p>
          <div class="quiz-meta"><span>${icon("practice")} ${q.questions.length} асуулт</span><span>${icon("clock")} ${q.time} мин</span></div>
          <span class="quiz-start">Эхлэх ${icon("arrowRight")}</span>
        </a>`;
      }).join("")}
    </section>

    <section class="section">
      ${sectionHead("Асуултын төрлүүд", "", "Шалгалт бүр хэд хэдэн төрлийн асуултыг хослуулна.")}
      <div class="question-types">
        <div>${icon("check")}<strong>Олон сонголт</strong><span>Утга, орчуулга, дүрэм</span></div>
        <div>${icon("kanji")}<strong>Ханз таних</strong><span>Утга ба уншилт</span></div>
        <div>${icon("edit")}<strong>Нөхөх</strong><span>Хариултаа бичих</span></div>
        <div>${icon("order") || icon("list")}<strong>Эрэмбэлэх</strong><span>Өгүүлбэр зохиох</span></div>
      </div>
    </section>

    <section class="info-strip">
      <div>${icon("chart")}<span><strong>Бодит оноо</strong>Зөв, буруу хариулт, нарийвчлалын хувийг шууд тооцно.</span></div>
      <div>${icon("info")}<span><strong>Тайлбар</strong>Буруу асуулт бүрийн зөв хариулт, тайлбарыг үзнэ.</span></div>
      <div>${icon("book")}<span><strong>Зөвлөмж</strong>Алдсан сэдвээр давтах хичээлийн холбоос гарна.</span></div>
    </section>
    `
  };
}

export async function quizPage(quizId) {
  const quiz = state.content.quizzes.find(function (q) { return q.id === quizId; });
  if (!quiz) {
    return `<div class="container">${emptyState({ icon: "search", title: "Шалгалт олдсонгүй", text: "Шалгалтын жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/practice">Дасгал руу буцах</a>' })}</div>`;
  }

  const answers = {};
  const orderState = {};
  quiz.questions.forEach(function (q) {
    if (q.type === "order") {
      orderState[q.id] = { bank: (q.tokens || []).map(function (t, i) { return { text: t, id: i }; }), selected: [] };
    }
  });
  let index = 0;
  let result = null;
  let submitting = false;
  let timerEl = null;
  let startedAt = Date.now();

  function resetQuiz() {
    Object.keys(answers).forEach(function (key) { delete answers[key]; });
    Object.keys(orderState).forEach(function (key) { delete orderState[key]; });
    quiz.questions.forEach(function (q) {
      if (q.type === "order") {
        orderState[q.id] = { bank: (q.tokens || []).map(function (t, i) { return { text: t, id: i }; }), selected: [] };
      }
    });
    index = 0;
    result = null;
    submitting = false;
    startedAt = Date.now();
  }

  function answeredCount() {
    return quiz.questions.filter(function (q) {
      const a = answers[q.id];
      if (q.type === "order") return Array.isArray(a) && a.length > 0;
      if (q.type === "fill") return String(a || "").trim().length > 0;
      return a !== undefined && a !== null;
    }).length;
  }

  function optionState(q, oi) {
    return answers[q.id] === oi ? "selected" : "";
  }

  function questionHtml() {
    const q = quiz.questions[index];
    const answer = answers[q.id];
    return `
    <div class="quiz-question-card" data-quiz-question="${esc(q.id)}">
      <div class="quiz-q-top">
        <span class="pill pill-dark">${esc(typeLabel(q.type))}</span>
        <span class="quiz-q-count">Асуулт ${index + 1} / ${quiz.questions.length}</span>
      </div>
      <h2 class="quiz-prompt">${esc(q.prompt)}</h2>
      ${q.hint ? `<p class="quiz-hint">${icon("info")} ${esc(q.hint)}</p>` : ""}
      ${q.type === "fill" ? `
        <div class="fill-wrap">
          <input type="text" class="quiz-fill-input" data-quiz-fill="${esc(q.id)}" value="${esc(answer || "")}" placeholder="Хариултаа энд бичнэ үү…" autocomplete="off">
          <span class="fill-note">${icon("edit")} Япон үсэг, ханз эсвэл хираганаар бичиж болно.</span>
        </div>` : ""}
      ${q.type === "order" ? `
        <div class="order-wrap">
          <div class="order-answer" id="orderAnswer">
            ${orderState[q.id].selected.length ? orderState[q.id].selected.map(function (t, ti) {
              return `<button type="button" class="order-token selected" data-order-remove="${ti}">${esc(t.text)}</button>`;
            }).join("") : `<span class="order-placeholder">Үгсийг дарааллаар нь дарж өгүүлбэр зохио…</span>`}
          </div>
          <div class="order-bank">
            ${orderState[q.id].bank.map(function (t, bi) {
              return `<button type="button" class="order-token" data-order-add="${bi}">${esc(t.text)}</button>`;
            }).join("")}
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-quiz-action="clear-order">${icon("refresh")} Цэвэрлэх</button>
        </div>` : ""}
      ${q.options ? `
        <div class="quiz-options">
          ${q.options.map(function (opt, oi) {
            return `<button type="button" class="quiz-option ${optionState(q, oi)}" data-quiz-option="${oi}"><span class="quiz-option-letter">${String.fromCharCode(65 + oi)}</span><span>${esc(opt)}</span></button>`;
          }).join("")}
        </div>` : ""}
      <div class="quiz-nav-row">
        <button class="btn btn-outline" data-quiz-action="prev" ${index === 0 ? "disabled" : ""}>${icon("chevronLeft")} Өмнөх</button>
        ${index < quiz.questions.length - 1
          ? `<button class="btn btn-primary" data-quiz-action="next">Дараагийн ${icon("chevronRight")}</button>`
          : `<button class="btn btn-primary" data-quiz-action="submit" ${submitting ? "disabled" : ""}>${submitting ? "Илгээж байна…" : "Шалгалт дуусгах"} ${icon("check")}</button>`}
      </div>
    </div>`;
  }

  function sideHtml() {
    return `
    <div class="quiz-side-card">
      <h3>${esc(quiz.title)}</h3>
      <p>${esc(quiz.description)}</p>
      <div class="quiz-side-meta">
        <div><span>Асуулт</span><strong>${quiz.questions.length}</strong></div>
        <div><span>Хугацаа</span><strong id="quizTimer">00:00</strong></div>
        <div><span>Хариулсан</span><strong>${answeredCount()}/${quiz.questions.length}</strong></div>
      </div>
      ${progressBar(Math.round((answeredCount() / quiz.questions.length) * 100), quiz.color || "pink", { thin: true })}
      <div class="quiz-question-dots">
        ${quiz.questions.map(function (q, qi) {
          const ans = answers[q.id];
          const done = q.type === "order" ? Array.isArray(ans) && ans.length : (q.type === "fill" ? String(ans || "").trim() : ans !== undefined);
          return `<button type="button" class="qdot ${qi === index ? "current" : ""} ${done ? "done" : ""}" data-quiz-jump="${qi}" aria-label="${qi + 1}-р асуулт">${qi + 1}</button>`;
        }).join("")}
      </div>
      <div class="quiz-side-note">${icon("info")} Зочин бол үр дүн хадгалагдахгүй. Нэвтэрсэн бол оноо автоматаар хадгалагдана.</div>
    </div>`;
  }

  function runnerHtml() {
    return `
    <div class="quiz-runner-head">
      <a class="back-link" href="#/practice">${icon("arrowLeft")} Бүх шалгалт</a>
      <div class="quiz-runner-title"><span class="eyebrow">${esc(quiz.category)} · ${esc(quiz.jp)}</span><h1>${esc(quiz.title)}</h1></div>
      <div class="quiz-runner-progress">${progressBar(Math.round(((index + 1) / quiz.questions.length) * 100), quiz.color || "pink", { thin: true })}</div>
    </div>
    <div class="quiz-layout">
      <div class="quiz-main">${questionHtml()}</div>
      <aside class="quiz-side">${sideHtml()}</aside>
    </div>`;
  }

  function formatGiven(q, given) {
    if (given === undefined || given === null || given === "") return "Хариулаагүй";
    if (q.type === "order") return Array.isArray(given) ? given.join("") : String(given);
    if (q.options && typeof given === "number") return q.options[given] || "—";
    return String(given);
  }

  function resultHtml(res) {
    const saved = state.user;
    const scoreColor = res.accuracy >= 80 ? "teal" : res.accuracy >= 60 ? "yellow" : "pink";
    return `
    <div class="quiz-result">
      <div class="result-hero result-${scoreColor}">
        <div class="result-ring" style="--pct:${res.accuracy}"><div><strong>${res.accuracy}%</strong><span>Нарийвчлал</span></div></div>
        <div class="result-copy">
          <span class="eyebrow">Шалгалт дууслаа</span>
          <h1>${res.accuracy >= 80 ? "Гайхалтай!" : res.accuracy >= 60 ? "Сайн байна!" : "Дахин давтах хэрэгтэй"}</h1>
          <p>${esc(res.title)} — ${res.score}/${res.total} зөв. ${saved ? "Оноо таны бүртгэлд хадгалагдлаа." : "Зочноор өгсөн тул оноо хадгалагдаагүй."}</p>
          <div class="result-stats">
            <div><strong>${res.score}</strong><span>Зөв</span></div>
            <div><strong>${res.total - res.score}</strong><span>Буруу</span></div>
            <div><strong>${res.accuracy}%</strong><span>Оноо</span></div>
            <div><strong>${res.durationSec ? Math.max(1, Math.round(res.durationSec / 60)) : 0}</strong><span>Минут</span></div>
          </div>
        </div>
      </div>

      ${!saved ? `<div class="result-guest-cta">${icon("info")} <span>Оноогоо хадгалж, явцаа хянахыг хүсвэл үнэгүй бүртгүүлээрэй.</span><a class="btn btn-primary btn-sm" href="#/register">Бүртгүүлэх</a></div>` : ""}

      ${res.recommendations && res.recommendations.length ? `
      <div class="result-recommend">
        <h3>${icon("book")} Давтах зөвлөмж</h3>
        <p>Эдгээр хичээлийг дахин үзэх нь алдсан асуултуудад тусална.</p>
        <div class="recommend-links">${res.recommendations.map(function (l) { return `<a class="btn btn-outline btn-sm" href="${esc(l.href)}">${icon("arrowRight")} ${esc(l.title)}</a>`; }).join("")}</div>
      </div>` : ""}

      <div class="result-review">
        <h2>Асуултын дэлгэрэнгүй</h2>
        ${res.results.map(function (r, ri) {
          const givenText = r.type === "order" ? formatGiven({ type: "order" }, r.given) : (r.options && typeof r.given === "number" ? r.options[r.given] : formatGiven({ type: r.type, options: r.options }, r.given));
          return `<div class="review-item ${r.isCorrect ? "correct" : "wrong"}">
            <div class="review-head"><span class="review-num">${ri + 1}</span><span class="review-status">${icon(r.isCorrect ? "check" : "x")}</span><p>${esc(r.prompt)}</p></div>
            <div class="review-answers">
              <div><small>Таны хариулт</small><strong class="${r.isCorrect ? "text-good" : "text-bad"}">${esc(givenText)}</strong></div>
              ${!r.isCorrect ? `<div><small>Зөв хариулт</small><strong class="text-good">${esc(r.correctAnswer)}</strong></div>` : ""}
            </div>
            <div class="review-explain">${icon("info")} ${esc(r.explanation)}</div>
          </div>`;
        }).join("")}
      </div>

      <div class="result-actions">
        <button class="btn btn-primary" data-quiz-action="retry">${icon("refresh")} Дахин өгөх</button>
        <a class="btn btn-outline" href="#/practice">Бусад шалгалт</a>
        ${saved ? `<a class="btn btn-ghost" href="#/progress">Миний явц</a>` : `<a class="btn btn-ghost" href="#/register">Бүртгүүлэх</a>`}
      </div>
    </div>`;
  }

  function paint() {
    const app = document.getElementById("quizApp");
    if (!app) return;
    app.innerHTML = result ? resultHtml(result) : runnerHtml();
    const fill = app.querySelector("[data-quiz-fill]");
    if (fill) {
      fill.addEventListener("input", function () {
        answers[quiz.questions[index].id] = fill.value;
        const side = app.querySelector(".quiz-side");
        if (side) side.innerHTML = sideHtml();
      });
    }
  }

  async function doSubmit() {
    if (submitting) return;
    const unanswered = quiz.questions.length - answeredCount();
    if (unanswered > 0) {
      const ok = await confirmDialog({
        title: "Дутуу асуулт байна",
        message: unanswered + " асуултад хариулаагүй байна. Илгээх үү?",
        confirmText: "Илгээх",
        cancelText: "Буцах"
      });
      if (!ok) return;
    }
    submitting = true;
    paint();
    try {
      const durationSec = Math.round((Date.now() - startedAt) / 1000);
      const res = await api("/api/quiz/" + encodeURIComponent(quiz.id) + "/submit", {
        method: "POST",
        body: { answers: answers, durationSec: durationSec }
      });
      result = res.result;
      if (state.user) { state.dashboard = null; toast("Шалгалтын үр дүн хадгалагдлаа.", "success"); }
      else toast("Зочноор шалгалт өглөө. Оноо хадгалагдаагүй.", "info");
    } catch (err) {
      toast(err.message, "error");
    }
    submitting = false;
    paint();
  }

  function onRootClick(e) {
    const app = document.getElementById("quizApp");
    if (!app) return;
    if (e.target.closest("[data-quiz-action='retry']")) {
      resetQuiz();
      paint();
      return;
    }
    if (result) return;
    const jump = e.target.closest("[data-quiz-jump]");
    if (jump) {
      index = Number(jump.getAttribute("data-quiz-jump"));
      paint();
      return;
    }
    const option = e.target.closest("[data-quiz-option]");
    if (option) {
      const q = quiz.questions[index];
      answers[q.id] = Number(option.getAttribute("data-quiz-option"));
      paint();
      return;
    }
    const add = e.target.closest("[data-order-add]");
    if (add) {
      const q = quiz.questions[index];
      const bi = Number(add.getAttribute("data-order-add"));
      const item = orderState[q.id].bank.splice(bi, 1)[0];
      orderState[q.id].selected.push(item);
      answers[q.id] = orderState[q.id].selected.map(function (t) { return t.text; });
      paint();
      return;
    }
    const remove = e.target.closest("[data-order-remove]");
    if (remove) {
      const q = quiz.questions[index];
      const si = Number(remove.getAttribute("data-order-remove"));
      const item = orderState[q.id].selected.splice(si, 1)[0];
      orderState[q.id].bank.push(item);
      answers[q.id] = orderState[q.id].selected.map(function (t) { return t.text; });
      paint();
      return;
    }
    const action = e.target.closest("[data-quiz-action]");
    if (!action) return;
    const val = action.getAttribute("data-quiz-action");
    if (val === "clear-order") {
      const q = quiz.questions[index];
      orderState[q.id].bank = orderState[q.id].bank.concat(orderState[q.id].selected).sort(function (a, b) { return a.id - b.id; });
      orderState[q.id].selected = [];
      answers[q.id] = [];
      paint();
    } else if (val === "prev") {
      if (index > 0) { index -= 1; paint(); }
    } else if (val === "next") {
      if (index < quiz.questions.length - 1) { index += 1; paint(); }
    } else if (val === "submit") {
      doSubmit();
    }
  }

  return {
    html: `
    <section class="quiz-page">
      <div id="quizApp"></div>
    </section>
    `,
    mount: function () {
      const app = document.getElementById("quizApp");
      if (!app) return;
      app.addEventListener("click", onRootClick);
      paint();
      timerEl = setInterval(function () {
        const el = document.getElementById("quizTimer");
        if (!el) return;
        const sec = Math.round((Date.now() - startedAt) / 1000);
        el.textContent = String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
      }, 1000);
      return function cleanup() { clearInterval(timerEl); };
    }
  };
}
