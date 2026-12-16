// ============================================================
//  Бүртгэл, нэвтрэлт, хяналтын самбар, явц, түүх, тохиргоо
// ============================================================
import {
  state, api, icon, esc, toast, navigate, refreshMe, ensureDashboard,
  formatDate, formatShortDate, formatDuration,
  parseDate, todayLabel, clearFormErrors, fieldError
} from "../core.js";
import {
  pageHead, sectionHead, statTile, progressBar, calendarHtml,
  badgePill, emptyState, authGate
} from "../components.js";

function redirectTarget() {
  const raw = state.redirectAfterAuth || "#/dashboard";
  const path = String(raw).replace(/^#/, "");
  state.redirectAfterAuth = null;
  return path || "/dashboard";
}

function authAside() {
  return `
  <aside class="auth-aside">
    <div class="auth-aside-inner">
      <span class="auth-aside-mark">語</span>
      <span class="eyebrow">N4 Академи</span>
      <h2>Өдөр бүрийн жижиг алхам —<br>том үр дүн.</h2>
      <p>Бүртгэл үнэгүй. Хувийн карт, SRS давталт, өдрийн зорилго, цуваа, шалгалтын түүх — бүгд таных.</p>
      <ul class="auth-perks">
        <li>${icon("cards")}<span><strong>Хувийн флаш карт</strong>Өөрийн үг, ханзаар багц үүсгэ.</span></li>
        <li>${icon("brain")}<span><strong>Бодит SRS</strong>Хэцүү карт зөв цагт нь эргэн ирнэ.</span></li>
        <li>${icon("chart")}<span><strong>Бодит статистик</strong>Явц, цуваа, оноогоо хяна.</span></li>
      </ul>
      <div class="auth-aside-quote">「継続は力なり」<span>Тасралтгүй байдал бол хүч.</span></div>
    </div>
  </aside>`;
}

function passwordField(name, label, placeholder, autocomplete) {
  return `
  <label class="field password-field">
    <span>${esc(label)}</span>
    <div class="password-wrap">
      <input type="password" name="${esc(name)}" required minlength="6" maxlength="128" autocomplete="${esc(autocomplete || "current-password")}" placeholder="${esc(placeholder || "")}">
      <button type="button" class="password-toggle" data-toggle-password aria-label="Нууц үг харуулах">${icon("eye")}</button>
    </div>
  </label>`;
}

function authShell(options) {
  const o = options || {};
  return `
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-form-side">
        <a class="auth-back" href="#/">${icon("arrowLeft")} Нүүр хуудас</a>
        <div class="auth-head">
          <span class="eyebrow">${esc(o.eyebrow)}</span>
          <h1>${o.title}</h1>
          <p>${o.lead}</p>
        </div>
        ${o.form}
        <div class="auth-switch">${o.switchHtml}</div>
        <div class="auth-guest-note">${icon("info")} Бүртгэлгүйгээр ч нийтийн хичээл, карт, шалгалтыг үнэгүй ашиглаж болно.</div>
      </div>
      ${authAside()}
    </div>
  </div>`;
}

function bindPasswordToggles(root) {
  root.querySelectorAll("[data-toggle-password]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const input = btn.parentElement.querySelector("input");
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = icon(show ? "eyeOff" : "eye");
      btn.setAttribute("aria-label", show ? "Нууц үг нуух" : "Нууц үг харуулах");
    });
  });
}

// ---------------- Нэвтрэх ----------------
export async function loginPage() {
  if (state.user) {
    return { html: authShell({
      eyebrow: "Аль хэдийн нэвтэрсэн",
      title: "Та аль хэдийн нэвтэрсэн байна.",
      lead: "Өөрийн самбар руу үргэлжлүүлэх эсвэл гарах боломжтой.",
      form: `<div class="auth-already">
        <a class="btn btn-primary btn-block" href="#/dashboard">${icon("grid")} Миний самбар</a>
        <a class="btn btn-outline btn-block" href="#/progress">${icon("chart")} Миний явц</a>
        <button type="button" class="btn btn-ghost btn-block" data-action="logout">${icon("logout")} Гарах</button>
      </div>`,
      switchHtml: `<a href="#/">Нүүр хуудас руу буцах</a>`
    }) };
  }
  return {
    html: authShell({
      eyebrow: "Тавтай морил",
      title: "Нэвтэрч, суралцалтаа үргэлжлүүл.",
      lead: "И-мэйл эсвэл хэрэглэгчийн нэрээрээ нэвтэрнэ үү.",
      form: `
      <form id="loginForm" class="auth-form" novalidate>
        <div class="form-error hidden" id="loginError"></div>
        <label class="field"><span>И-мэйл эсвэл хэрэглэгчийн нэр</span><input name="login" required maxlength="120" autocomplete="username" placeholder="ta@example.com"></label>
        ${passwordField("password", "Нууц үг", "••••••••", "current-password")}
        <button type="submit" class="btn btn-primary btn-lg btn-block" id="loginBtn">Нэвтрэх ${icon("arrowRight")}</button>
        <p class="auth-fineprint">${icon("lock")} Таны мэдээлэл шифрлэгдсэн нууц үгээр хамгаалагдана.</p>
      </form>`,
      switchHtml: `Бүртгэл байхгүй юу? <a href="#/register">Үнэгүй бүртгүүлэх</a>`
    }),
    mount: function (root) {
      bindPasswordToggles(root);
      const form = document.getElementById("loginForm");
      const errBox = document.getElementById("loginError");
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors(form);
        errBox.classList.add("hidden");
        const login = form.querySelector('[name="login"]').value.trim();
        const password = form.querySelector('[name="password"]').value;
        if (!login) { fieldError(form, "login", "И-мэйл эсвэл хэрэглэгчийн нэрээ оруулна уу."); return; }
        if (!password) { fieldError(form, "password", "Нууц үгээ оруулна уу."); return; }
        const btn = document.getElementById("loginBtn");
        btn.disabled = true;
        btn.innerHTML = "Нэвтэрч байна…";
        try {
          await api("/api/auth/login", { method: "POST", body: { login: login, password: password } });
          await refreshMe();
          state.dashboard = null;
          state.srs = {};
          state.bookmarks = [];
          toast("Тавтай морил, " + state.user.username + "!", "success");
          navigate(redirectTarget());
        } catch (err) {
          errBox.textContent = err.message;
          errBox.classList.remove("hidden");
          btn.disabled = false;
          btn.innerHTML = "Нэвтрэх " + icon("arrowRight");
          if (err.status === 401) fieldError(form, "password", "Мэдээлэл таарахгүй байна.");
        }
      });
    }
  };
}

// ---------------- Бүртгүүлэх ----------------
export async function registerPage() {
  if (state.user) {
    return { html: authShell({
      eyebrow: "Аль хэдийн нэвтэрсэн",
      title: "Та аль хэдийн бүртгэлтэй байна.",
      lead: "Шинэ бүртгэл үүсгэхийн өмнө одоогийн бүртгэлээс гарна уу.",
      form: `<div class="auth-already">
        <a class="btn btn-primary btn-block" href="#/dashboard">${icon("grid")} Миний самбар</a>
        <button type="button" class="btn btn-ghost btn-block" data-action="logout">${icon("logout")} Гарах</button>
      </div>`,
      switchHtml: `<a href="#/login">Нэвтрэх рүү</a>`
    }) };
  }
  return {
    html: authShell({
      eyebrow: "Үнэгүй бүртгэл",
      title: "Суралцаж эхлэх бүртгэлээ үүсгэ.",
      lead: "Зөвхөн хэрэглэгчийн нэр, и-мэйл, нууц үг. 30 секунд хангалттай.",
      form: `
      <form id="registerForm" class="auth-form" novalidate>
        <div class="form-error hidden" id="registerError"></div>
        <label class="field"><span>Хэрэглэгчийн нэр</span><input name="username" required minlength="3" maxlength="30" autocomplete="username" placeholder="batbold"></label>
        <label class="field"><span>И-мэйл</span><input type="email" name="email" required maxlength="120" autocomplete="email" placeholder="ta@example.com"></label>
        <div class="form-row">
          ${passwordField("password", "Нууц үг", "Дор хаяж 6 тэмдэгт", "new-password")}
          ${passwordField("confirm", "Нууц үг давтах", "Дахин бичнэ үү", "new-password")}
        </div>
        <label class="check-line"><input type="checkbox" name="terms" required><span>Би суралцах зорилгоор үйлчилгээг ашиглахыг зөвшөөрч байна.</span></label>
        <button type="submit" class="btn btn-primary btn-lg btn-block" id="registerBtn">Үнэгүй бүртгүүлэх ${icon("arrowRight")}</button>
        <p class="auth-fineprint">${icon("lock")} Нууц үг scrypt алгоритмаар хэшлэгдэнэ. Бид таны нууц үгийг харж чадахгүй.</p>
      </form>`,
      switchHtml: `Бүртгэлтэй юу? <a href="#/login">Нэвтрэх</a>`
    }),
    mount: function (root) {
      bindPasswordToggles(root);
      const form = document.getElementById("registerForm");
      const errBox = document.getElementById("registerError");
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors(form);
        errBox.classList.add("hidden");
        const username = form.querySelector('[name="username"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const password = form.querySelector('[name="password"]').value;
        const confirm = form.querySelector('[name="confirm"]').value;
        const terms = form.querySelector('[name="terms"]').checked;
        let bad = false;
        if (username.length < 3) { fieldError(form, "username", "3–30 тэмдэгт оруулна уу."); bad = true; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fieldError(form, "email", "Зөв и-мэйл хаяг оруулна уу."); bad = true; }
        if (password.length < 6) { fieldError(form, "password", "Дор хаяж 6 тэмдэгт оруулна уу."); bad = true; }
        if (password !== confirm) { fieldError(form, "confirm", "Нууц үг давталт таарахгүй байна."); bad = true; }
        if (!terms) { toast("Үйлчилгээний нөхцөлийг зөвшөөрнө үү.", "error"); bad = true; }
        if (bad) return;
        const btn = document.getElementById("registerBtn");
        btn.disabled = true;
        btn.innerHTML = "Бүртгэж байна…";
        try {
          await api("/api/auth/register", { method: "POST", body: { username: username, email: email, password: password, confirm: confirm } });
          await refreshMe();
          state.dashboard = null;
          state.srs = {};
          state.bookmarks = [];
          toast("Бүртгэл үүслээ. Тавтай морил!", "success");
          navigate(redirectTarget());
        } catch (err) {
          errBox.textContent = err.message;
          errBox.classList.remove("hidden");
          btn.disabled = false;
          btn.innerHTML = "Үнэгүй бүртгүүлэх " + icon("arrowRight");
        }
      });
    }
  };
}

// ---------------- Хяналтын самбар ----------------
function goalRing(item, label, sub, cls) {
  return `
  <div class="goal-item">
    <div class="goal-ring ${cls || ""}" style="--pct:${item.pct}"><span>${item.done}</span><small>/${item.goal}</small></div>
    <div><strong>${esc(label)}</strong><span>${esc(sub)}</span></div>
  </div>`;
}

function badgeRow(badges) {
  const list = badges && badges.length ? badges : [];
  if (!list.length) {
    return `<div class="badge-empty">${icon("star")} Эхний давталтаа хийж, эхний тэмдэгээ нээгээрэй.</div>`;
  }
  return `<div class="badge-row">${list.map(badgePill).join("")}</div>`;
}

function quizRecentHtml(quiz) {
  const recent = (quiz.recent || []).slice().reverse().slice(0, 5);
  if (!recent.length) {
    return `<div class="mini-empty">${icon("practice")} <span>Шалгалт өгөөгүй байна. <a href="#/practice">Эхний шалгалтаа өгөөрэй.</a></span></div>`;
  }
  return `<div class="mini-table">${recent.map(function (r) {
    return `<a class="mini-row" href="#/practice">
      <span class="mini-row-main"><strong>${esc(r.title)}</strong><small>${formatDate(r.createdAt)} · ${esc(formatDuration(r.durationSec))}</small></span>
      <span class="mini-score ${r.accuracy >= 80 ? "good" : r.accuracy >= 60 ? "mid" : "low"}">${r.score}/${r.total} · ${r.accuracy}%</span>
    </a>`;
  }).join("")}</div>`;
}

export async function dashboardPage() {
  if (!state.user) {
    return { html: authGate({ title: "Хяналтын самбар", message: "Өөрийн явц, зорилго, статистикийг харахын тулд нэвтэрнэ үү." }) };
  }
  let dash;
  try {
    dash = await ensureDashboard(true);
  } catch (err) {
    return { html: `<div class="container">${emptyState({ icon: "alert", title: "Самбар ачаалсангүй", text: err.message, action: '<a class="btn btn-primary" href="#/dashboard">Дахин оролдох</a>' })}</div>` };
  }
  const g = dash.goalProgress;
  const todayEmpty = !dash.today.flashcards && !dash.today.lessons && !dash.today.quizzes;
  return {
    html: `
    <div class="container dashboard-page">
      <section class="dash-hero">
        <div class="dash-hero-copy">
          <span class="eyebrow">${icon("sparkle")} ${esc(todayLabel())}</span>
          <h1>Сайн уу, <span class="marker">${esc(state.user.username)}</span>!</h1>
          <p>${todayEmpty ? "Өнөөдрийн эхний алхмаа хийгээрэй — 10 карт хангалттай." : "Өнөөдрийн суралцалт үргэлжилж байна. Зорилгоо бүрдүүлээрэй."}</p>
          <div class="dash-hero-actions">
            <a class="btn btn-primary" href="#/flashcards">${icon("play")} Үргэлжлүүлэх</a>
            <a class="btn btn-outline" href="#/practice">${icon("practice")} Шалгалт өгөх</a>
          </div>
        </div>
        <div class="dash-streak">
          <span class="dash-streak-flame">${icon("flame")}</span>
          <strong>${dash.streak.current}</strong>
          <span>өдрийн цуваа</span>
          <small>Дээд амжилт: ${dash.streak.longest} өдөр</small>
        </div>
      </section>

      <section class="flashcard-overview">
        ${statTile({ label: "Өнөөдрийн минут", value: dash.today.minutes, sub: dash.goals.minutes + " мин зорилго", icon: "clock", color: "yellow" })}
        ${statTile({ label: "Давтсан карт", value: dash.today.flashcards, sub: dash.goals.flashcards + " картын зорилго", icon: "cards", color: "pink" })}
        ${statTile({ label: "Эзэмшсэн карт", value: dash.overall.mastered, sub: "7+ хоногийн давталт", icon: "brain", color: "teal" })}
        ${statTile({ label: "Давтах карт", value: dash.dueCount, sub: dash.dueCount ? "Одоо бэлэн" : "Бүгд хуваарьтаа", icon: "refresh", color: "purple" })}
      </section>

      <div class="dash-grid">
        <section class="dash-main">
          <div class="dash-panel">
            ${sectionHead("Өнөөдрийн зорилго", `<a class="link-arrow" href="#/settings">Зорилго өөрчлөх ${icon("arrowRight")}</a>`, "Бодит үйлдлээс тооцсон өнөөдрийн явц.")}
            <div class="goal-grid">
              ${goalRing(g.minutes, "Минут", "Суралцсан цаг")}
              ${goalRing(g.flashcards, "Флаш карт", "Давтсан карт", "ring-teal")}
              ${goalRing(g.newWords, "Шинэ үг", "Анх үзсэн үг", "ring-purple")}
            </div>
            ${dash.continueItem ? `<a class="continue-card" href="${esc(dash.continueItem.href)}">
              <span class="continue-icon">${icon("play")}</span>
              <span><small>Үргэлжлүүлэх</small><strong>${esc(dash.continueItem.title)}</strong></span>
              ${icon("arrowRight")}
            </a>` : ""}
          </div>

          <div class="dash-panel">
            ${sectionHead("Нийт явц", `<a class="link-arrow" href="#/progress">Дэлгэрэнгүй ${icon("arrowRight")}</a>`, "Таны бодит суралцалтаас тооцсон.")}
            <div class="overall-line">
              <div class="overall-ring" style="--pct:${dash.overall.completion}"><div><strong>${dash.overall.completion}%</strong><small>Нийт</small></div></div>
              <div class="overall-copy">
                <strong>${dash.overall.vocabLearned} үг, ${dash.overall.kanjiLearned} ханз, ${dash.overall.grammarDone} дүрэм</strong>
                <span>${dash.overall.totalReviewed} удаагийн давталт · ${dash.quiz.count} шалгалт</span>
              </div>
            </div>
            <div class="course-bars">
              ${dash.overall.categories.map(function (cat) {
                return `<div class="course-bar-row"><span>${esc(cat.label)}</span>${progressBar(cat.pct, cat.color, { thin: true })}<strong>${cat.pct}%</strong></div>`;
              }).join("")}
            </div>
          </div>

          <div class="dash-panel">
            ${sectionHead("Сүүлийн шалгалтууд", `<a class="link-arrow" href="#/history">Бүх түүх ${icon("arrowRight")}</a>`)}
            <div class="quiz-mini-stats">
              <div><span>Өгсөн</span><strong>${dash.quiz.count}</strong></div>
              <div><span>Дундаж</span><strong>${dash.quiz.average}%</strong></div>
              <div><span>Хамгийн сайн</span><strong>${dash.quiz.best}%</strong></div>
            </div>
            ${quizRecentHtml(dash.quiz)}
          </div>
        </section>

        <aside class="dash-side">
          <div class="dash-panel">
            ${sectionHead("Идэвх", "", "Сүүлийн 5 долоо хоног.")}
            ${calendarHtml(dash.calendar)}
          </div>
          <div class="dash-panel">
            ${sectionHead("Өдрийн зуршил", "", "Сүүлийн 7 идэвхтэй өдөр.")}
            ${dash.recentDays && dash.recentDays.length ? `<div class="recent-days">
              ${dash.recentDays.map(function (d) {
                return `<div class="recent-day">
                  <span>${formatShortDate(d.date)}</span>
                  <div><strong>${d.flashcards} карт</strong><small>${Math.round((d.seconds || 0) / 60)} мин · ${d.lessons || 0} хичээл</small></div>
                </div>`;
              }).join("")}
            </div>` : `<div class="mini-empty">${icon("calendar")} <span>Одоогоор идэвхтэй өдөр байхгүй.</span></div>`}
          </div>
          <div class="dash-panel">
            ${sectionHead("Амжилтууд", "", "Суралцсаар шинэ тэмдэг нээгдэнэ.")}
            ${badgeRow(dash.badges)}
          </div>
        </aside>
      </div>
    </div>
    `
  };
}

// ---------------- Миний явц ----------------
export async function progressPage() {
  if (!state.user) {
    return { html: authGate({ title: "Миний явц", message: "Явц, статистик, шалгалтын түүхээ харахын тулд нэвтэрнэ үү." }) };
  }
  let dash;
  let history = null;
  try {
    dash = await ensureDashboard(true);
    history = await api("/api/history?days=30");
  } catch (err) {
    return { html: `<div class="container">${emptyState({ icon: "alert", title: "Явц ачаалсангүй", text: err.message, action: '<a class="btn btn-primary" href="#/progress">Дахин оролдох</a>' })}</div>` };
  }
  const cards = dash.overall;
  const srsTotal = cards.mastered + cards.inProgress;
  const historyDays = history.days || [];
  return {
    html: `
    <div class="container progress-page">
      ${pageHead({
        eyebrow: "Миний явц · 学習進捗",
        title: 'Таны <span class="marker marker-teal">бодит</span> суралцалт.',
        lead: "Бүх тоо таны үйлдлээс шууд тооцогдоно. Хуурамч явц, хуурамч оноо байхгүй.",
        actions: `<a class="btn btn-outline" href="#/history">${icon("calendar")} Бүрэн түүх</a><a class="btn btn-primary" href="#/flashcards">${icon("play")} Үргэлжлүүлэх</a>`
      })}

      <section class="flashcard-overview">
        ${statTile({ label: "Нийт явц", value: cards.completion + "%", sub: "5 чиглэлийн дундаж", icon: "target", color: "yellow" })}
        ${statTile({ label: "Давталт", value: cards.totalReviewed, sub: "Нийт картын үнэлгээ", icon: "refresh", color: "pink" })}
        ${statTile({ label: "Эзэмшсэн", value: cards.mastered, sub: srsTotal + " картаас", icon: "brain", color: "teal" })}
        ${statTile({ label: "Одоогийн цуваа", value: dash.streak.current, sub: "Дээд: " + dash.streak.longest + " өдөр", icon: "flame", color: "purple" })}
      </section>

      <div class="progress-grid">
        <section class="progress-main">
          <div class="dash-panel">
            ${sectionHead("Чиглэл тус бүрийн явц", "", "Хичээл, картын бодит гүйцэтгэл.")}
            <div class="category-progress-list">
              ${cards.categories.map(function (cat) {
                return `<a class="category-progress-row" href="${esc(cat.href)}">
                  <span class="cat-dot cat-${esc(cat.color)}"></span>
                  <span class="cp-name">${esc(cat.label)}</span>
                  <span class="cp-numbers"><strong>${cat.done}</strong> / ${cat.total}</span>
                  ${progressBar(cat.pct, cat.color, { thin: true })}
                  <span class="cp-pct">${cat.pct}%</span>
                </a>`;
              }).join("")}
            </div>
          </div>

          <div class="dash-panel">
            ${sectionHead("Хичээлийн гүйцэтгэл", "", "Дуусгасан хичээлийн бодит тоо.")}
            <div class="done-grid">
              <div class="done-tile done-pink"><span>${icon("vocab")}</span><strong>${cards.vocabLessonsDone}/${cards.vocabLessonsTotal}</strong><small>Үгийн сан</small></div>
              <div class="done-tile done-teal"><span>${icon("kanji")}</span><strong>${cards.kanjiLessonsDone}/${cards.kanjiLessonsTotal}</strong><small>Ханз</small></div>
              <div class="done-tile done-purple"><span>${icon("grammar")}</span><strong>${cards.grammarDone}/${cards.grammarTotal}</strong><small>Дүрэм</small></div>
              <div class="done-tile done-blue"><span>${icon("reading")}</span><strong>${cards.readingDone}/${cards.readingTotal}</strong><small>Унших</small></div>
              <div class="done-tile done-yellow"><span>${icon("listening")}</span><strong>${cards.listeningDone}/${cards.listeningTotal}</strong><small>Сонсох</small></div>
              <div class="done-tile done-orange"><span>${icon("cards")}</span><strong>${cards.customCards}</strong><small>Миний карт</small></div>
            </div>
          </div>

          <div class="dash-panel">
            ${sectionHead("Шалгалтын үр дүн", `<a class="link-arrow" href="#/history">Бүх түүх ${icon("arrowRight")}</a>`, "Сүүлийн 10 оролдлого.")}
            <div class="quiz-mini-stats">
              <div><span>Нийт өгсөн</span><strong>${dash.quiz.count}</strong></div>
              <div><span>Дундаж оноо</span><strong>${dash.quiz.average}%</strong></div>
              <div><span>Хамгийн сайн</span><strong>${dash.quiz.best}%</strong></div>
            </div>
            ${quizRecentHtml(dash.quiz)}
          </div>

          <div class="dash-panel">
            ${sectionHead("Өдөр тутмын идэвх", "", "Сүүлийн 30 хоногийн идэвхтэй өдрүүд.")}
            ${historyDays.length ? `<div class="history-strip">
              ${historyDays.slice().reverse().map(function (d) {
                return `<div class="history-cell ${d.flashcards ? "has-cards" : ""}" title="${esc(formatDate(d.date))}">
                  <span>${parseDate(d.date).getDate()}</span>
                  <i style="height:${Math.min(100, 20 + d.flashcards * 6)}%"></i>
                </div>`;
              }).join("")}
            </div>` : `<div class="mini-empty">${icon("calendar")} <span>Одоогоор бүртгэгдсэн идэвх байхгүй.</span></div>`}
          </div>
        </section>

        <aside class="progress-side">
          <div class="dash-panel">
            ${sectionHead("Картын төлөв", "", "SRS системийн бодит хуваарилалт.")}
            <div class="srs-donut" style="--pct:${srsTotal ? Math.round((cards.mastered / srsTotal) * 100) : 0}">
              <div><strong>${srsTotal ? Math.round((cards.mastered / srsTotal) * 100) : 0}%</strong><small>Эзэмшсэн</small></div>
            </div>
            <div class="srs-legend">
              <span><i class="dot mastered"></i> Эзэмшсэн <strong>${cards.mastered}</strong></span>
              <span><i class="dot learning"></i> Суралцаж байна <strong>${cards.inProgress}</strong></span>
            </div>
          </div>
          <div class="dash-panel">
            ${sectionHead("Өнөөдөр", "", "Зорилгын гүйцэтгэл.")}
            <div class="goal-stack">
              ${goalRing(dash.goalProgress.minutes, "Минут", "Суралцсан цаг")}
              ${goalRing(dash.goalProgress.flashcards, "Флаш карт", "Давтсан карт", "ring-teal")}
              ${goalRing(dash.goalProgress.newWords, "Шинэ үг", "Анх үзсэн үг", "ring-purple")}
            </div>
          </div>
          <div class="dash-panel">
            ${sectionHead("Амжилтууд", "", "")}
            ${badgeRow(dash.badges)}
          </div>
        </aside>
      </div>
    </div>
    `
  };
}

// ---------------- Сургалтын түүх ----------------
export async function historyPage(query) {
  if (!state.user) {
    return { html: authGate({ title: "Сургалтын түүх", message: "Өдөр тутмын идэвх, шалгалтын түүхээ харахын тулд нэвтэрнэ үү." }) };
  }
  const daysParam = query && query.get ? Number(query.get("days")) : 30;
  const days = [30, 90, 365].indexOf(daysParam) > -1 ? daysParam : 30;
  let data;
  try {
    data = await api("/api/history?days=" + days);
  } catch (err) {
    return { html: `<div class="container">${emptyState({ icon: "alert", title: "Түүх ачаалсангүй", text: err.message, action: '<a class="btn btn-primary" href="#/history">Дахин оролдох</a>' })}</div>` };
  }
  const records = data.days || [];
  const quizzes = data.quizzes || [];
  const totals = records.reduce(function (acc, d) {
    acc.flashcards += d.flashcards || 0;
    acc.seconds += d.seconds || 0;
    acc.lessons += d.lessons || 0;
    acc.quizzes += d.quizzes || 0;
    return acc;
  }, { flashcards: 0, seconds: 0, lessons: 0, quizzes: 0 });
  return {
    html: `
    <div class="container history-page">
      ${pageHead({
        eyebrow: "Сургалтын түүх · 学習履歴",
        title: 'Өдөр бүрийн <span class="marker marker-purple">бодит</span> түүх.',
        lead: "Хэзээ, хэр их суралцсан, ямар оноо авсан — бүгд бүртгэгдэнэ.",
        actions: `<a class="btn btn-primary" href="#/dashboard">${icon("grid")} Самбар</a>`
      })}

      <section class="history-summary">
        <div><span>Идэвхтэй өдөр</span><strong>${records.length}</strong><small>Сүүлийн ${days} хоногт</small></div>
        <div><span>Нийт карт</span><strong>${totals.flashcards}</strong><small>Үнэлсэн</small></div>
        <div><span>Нийт хугацаа</span><strong>${esc(formatDuration(totals.seconds))}</strong><small>Суралцсан</small></div>
        <div><span>Шалгалт</span><strong>${totals.quizzes}</strong><small>Өгсөн</small></div>
      </section>

      <div class="history-filter">
        <span>Хугацаа:</span>
        <div class="seg-control">
          <a class="seg-btn ${days === 30 ? "active" : ""}" href="#/history?days=30">30 хоног</a>
          <a class="seg-btn ${days === 90 ? "active" : ""}" href="#/history?days=90">90 хоног</a>
          <a class="seg-btn ${days === 365 ? "active" : ""}" href="#/history?days=365">1 жил</a>
        </div>
        <span class="history-streak">${icon("flame")} Одоогийн цуваа: <strong>${data.streak.current}</strong> өдөр</span>
      </div>

      <div class="history-layout">
        <section class="history-main">
          <div class="dash-panel">
            ${sectionHead("Өдөр тутмын идэвх", "", "Идэвхтэй өдрүүд, хамгийн сүүлийнхээс эхлэн.")}
            ${records.length ? `<div class="timeline">
              ${records.map(function (d) {
                return `<div class="timeline-item">
                  <div class="timeline-marker"><span>${parseDate(d.date).getDate()}</span><small>${parseDate(d.date).getMonth() + 1}-р сар</small></div>
                  <div class="timeline-card">
                    <div class="timeline-head">
                      <strong>${formatDate(d.date, true)}</strong>
                      <span>${esc(formatDuration(d.seconds))}</span>
                    </div>
                    <div class="timeline-stats">
                      <span>${icon("cards")} <strong>${d.flashcards || 0}</strong> карт</span>
                      <span>${icon("book")} <strong>${d.lessons || 0}</strong> хичээл</span>
                      <span>${icon("practice")} <strong>${d.quizzes || 0}</strong> шалгалт</span>
                      <span class="tl-score">${icon("check")} ${d.correct || 0} зөв / ${d.incorrect || 0} буруу</span>
                    </div>
                    ${d.newWords || d.newKanji ? `<div class="timeline-extra">Шинэ: ${d.newWords || 0} үг · ${d.newKanji || 0} ханз</div>` : ""}
                  </div>
                </div>`;
              }).join("")}
            </div>` : emptyState({ icon: "calendar", title: "Одоогоор түүх байхгүй", text: "Эхний картаа үнэлж эхэлбэл энд өдрийн түүх харагдана.", action: '<a class="btn btn-primary" href="#/flashcards">Карт судлах</a>' })}
          </div>
        </section>

        <aside class="history-side">
          <div class="dash-panel">
            ${sectionHead("Шалгалтын түүх", "", "Бүх оролдлого, сүүлийнхээс эхлэн.")}
            ${quizzes.length ? `<div class="quiz-history-list">
              ${quizzes.map(function (r) {
                return `<div class="quiz-history-item">
                  <div class="qh-top"><strong>${esc(r.title)}</strong><span class="mini-score ${r.accuracy >= 80 ? "good" : r.accuracy >= 60 ? "mid" : "low"}">${r.accuracy}%</span></div>
                  <div class="qh-bar">${progressBar(r.accuracy, r.accuracy >= 80 ? "teal" : r.accuracy >= 60 ? "yellow" : "pink", { thin: true })}</div>
                  <div class="qh-meta"><span>${r.score}/${r.total} зөв</span><span>${formatDate(r.createdAt)}</span></div>
                </div>`;
              }).join("")}
            </div>` : `<div class="mini-empty">${icon("practice")} <span>Шалгалтын түүх байхгүй. <a href="#/practice">Эхний шалгалтаа өгөөрэй.</a></span></div>`}
          </div>
        </aside>
      </div>
    </div>
    `
  };
}

// ---------------- Тохиргоо ----------------
export async function settingsPage() {
  if (!state.user) {
    return { html: authGate({ title: "Тохиргоо", message: "Бүртгэлийн тохиргоог өөрчлөхийн тулд нэвтэрнэ үү." }) };
  }
  let dash = null;
  try { dash = await ensureDashboard(true); } catch (err) {}
  const goals = dash ? dash.goals : (state.user.goals || { newWords: 10, flashcards: 15, minutes: 20 });
  return {
    html: `
    <div class="container settings-page">
      ${pageHead({
        eyebrow: "Тохиргоо · 設定",
        title: 'Бүртгэл, зорилго, <span class="marker marker-blue">нууц үг</span>.',
        lead: "Хувийн мэдээлэл, өдрийн зорилго, аюулгүй байдлаа эндээс удирдана.",
        actions: `<a class="btn btn-outline" href="#/dashboard">${icon("grid")} Самбар</a>`
      })}

      <div class="settings-grid">
        <section class="settings-main">
          <div class="settings-card">
            <div class="settings-card-head">
              <span class="settings-icon">${icon("user")}</span>
              <div><h2>Хувийн мэдээлэл</h2><p>Нэр, и-мэйл хаягаа шинэчилнэ үү.</p></div>
            </div>
            <form id="profileForm" class="settings-form" novalidate>
              <div class="form-row">
                <label class="field"><span>Хэрэглэгчийн нэр</span><input name="username" required minlength="3" maxlength="30" value="${esc(state.user.username)}" autocomplete="username"></label>
                <label class="field"><span>И-мэйл</span><input type="email" name="email" required maxlength="120" value="${esc(state.user.email)}" autocomplete="email"></label>
              </div>
              <button type="submit" class="btn btn-primary" id="saveProfileBtn">${icon("check")} Хадгалах</button>
            </form>
          </div>

          <div class="settings-card">
            <div class="settings-card-head">
              <span class="settings-icon settings-icon-teal">${icon("target")}</span>
              <div><h2>Өдрийн зорилго</h2><p>Өдөр бүрийн бодит зорилгоо тогтоо. 1–200 үг, 1–500 карт, 5–600 минут.</p></div>
            </div>
            <form id="goalsForm" class="settings-form" novalidate>
              <div class="goal-form-grid">
                <label class="field"><span>Шинэ үг / өдөр</span><input type="number" name="newWords" min="1" max="200" required value="${goals.newWords}"></label>
                <label class="field"><span>Флаш карт / өдөр</span><input type="number" name="flashcards" min="1" max="500" required value="${goals.flashcards}"></label>
                <label class="field"><span>Минут / өдөр</span><input type="number" name="minutes" min="5" max="600" required value="${goals.minutes}"></label>
              </div>
              <button type="submit" class="btn btn-primary" id="saveGoalsBtn">${icon("check")} Зорилго хадгалах</button>
            </form>
          </div>

          <div class="settings-card">
            <div class="settings-card-head">
              <span class="settings-icon settings-icon-purple">${icon("lock")}</span>
              <div><h2>Нууц үг солих</h2><p>Одоогийн нууц үгээ баталж, шинэ нууц үг тогтоо. Бусад төхөөрөмжөөс автоматаар гарна.</p></div>
            </div>
            <form id="passwordForm" class="settings-form" novalidate>
              <label class="field"><span>Одоогийн нууц үг</span><input type="password" name="currentPassword" required autocomplete="current-password"></label>
              <div class="form-row">
                <label class="field"><span>Шинэ нууц үг</span><input type="password" name="newPassword" required minlength="6" maxlength="128" autocomplete="new-password"></label>
                <label class="field"><span>Шинэ нууц үг давтах</span><input type="password" name="confirm" required minlength="6" maxlength="128" autocomplete="new-password"></label>
              </div>
              <button type="submit" class="btn btn-dark" id="savePasswordBtn">${icon("key")} Нууц үг солих</button>
            </form>
          </div>
        </section>

        <aside class="settings-side">
          <div class="profile-card">
            <span class="profile-avatar">${esc((state.user.username || "?").slice(0, 1).toUpperCase())}</span>
            <h2>${esc(state.user.username)}</h2>
            <p>${esc(state.user.email)}</p>
            <div class="profile-meta"><span>${icon("calendar")} Бүртгүүлсэн</span><strong>${formatDate(state.user.createdAt)}</strong></div>
            <div class="profile-meta"><span>${icon("flame")} Одоогийн цуваа</span><strong>${dash ? dash.streak.current : 0} өдөр</strong></div>
            <div class="profile-meta"><span>${icon("brain")} Эзэмшсэн</span><strong>${dash ? dash.overall.mastered : 0} карт</strong></div>
            <button type="button" class="btn btn-outline btn-block" data-action="logout">${icon("logout")} Гарах</button>
          </div>
          <div class="dash-panel settings-note">
            <h3>${icon("info")} Сануулга</h3>
            <p>Нэг и-мэйлээр зөвхөн нэг бүртгэл үүсгэх боломжтой. Нууц үгээ мартвал одоогийн нууц үгээрээ сольж болно.</p>
            <a class="link-arrow" href="#/history">Сургалтын түүхээ харах ${icon("arrowRight")}</a>
          </div>
        </aside>
      </div>
    </div>
    `,
    mount: function (root) {
      bindPasswordToggles(root);

      const profileForm = document.getElementById("profileForm");
      profileForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors(profileForm);
        const username = profileForm.querySelector('[name="username"]').value.trim();
        const email = profileForm.querySelector('[name="email"]').value.trim();
        if (username.length < 3) { fieldError(profileForm, "username", "3–30 тэмдэгт оруулна уу."); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fieldError(profileForm, "email", "Зөв и-мэйл оруулна уу."); return; }
        const btn = document.getElementById("saveProfileBtn");
        btn.disabled = true;
        try {
          const res = await api("/api/auth/profile", { method: "PATCH", body: { username: username, email: email } });
          state.user = res.user;
          toast("Хувийн мэдээлэл шинэчлэгдлээ.", "success");
          window.dispatchEvent(new CustomEvent("n4:refresh"));
        } catch (err) {
          toast(err.message, "error");
          btn.disabled = false;
        }
      });

      const goalsForm = document.getElementById("goalsForm");
      goalsForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors(goalsForm);
        const newWords = Number(goalsForm.querySelector('[name="newWords"]').value);
        const flashcards = Number(goalsForm.querySelector('[name="flashcards"]').value);
        const minutes = Number(goalsForm.querySelector('[name="minutes"]').value);
        if (!(newWords >= 1 && newWords <= 200)) { fieldError(goalsForm, "newWords", "1–200 хооронд байна."); return; }
        if (!(flashcards >= 1 && flashcards <= 500)) { fieldError(goalsForm, "flashcards", "1–500 хооронд байна."); return; }
        if (!(minutes >= 5 && minutes <= 600)) { fieldError(goalsForm, "minutes", "5–600 хооронд байна."); return; }
        const btn = document.getElementById("saveGoalsBtn");
        btn.disabled = true;
        try {
          const res = await api("/api/goals", { method: "PUT", body: { newWords: newWords, flashcards: flashcards, minutes: minutes } });
          if (state.user) state.user.goals = res.goals;
          state.dashboard = res.dashboard;
          toast("Өдрийн зорилго хадгалагдлаа.", "success");
          btn.disabled = false;
        } catch (err) {
          toast(err.message, "error");
          btn.disabled = false;
        }
      });

      const passwordForm = document.getElementById("passwordForm");
      passwordForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors(passwordForm);
        const current = passwordForm.querySelector('[name="currentPassword"]').value;
        const next = passwordForm.querySelector('[name="newPassword"]').value;
        const confirm = passwordForm.querySelector('[name="confirm"]').value;
        if (!current) { fieldError(passwordForm, "currentPassword", "Одоогийн нууц үгээ оруулна уу."); return; }
        if (next.length < 6) { fieldError(passwordForm, "newPassword", "Дор хаяж 6 тэмдэгт оруулна уу."); return; }
        if (next !== confirm) { fieldError(passwordForm, "confirm", "Нууц үг давталт таарахгүй байна."); return; }
        const btn = document.getElementById("savePasswordBtn");
        btn.disabled = true;
        try {
          await api("/api/auth/password", { method: "POST", body: { currentPassword: current, newPassword: next, confirm: confirm } });
          toast("Нууц үг амжилттай солигдлоо.", "success");
          passwordForm.reset();
        } catch (err) {
          toast(err.message, "error");
        }
        btn.disabled = false;
      });
    }
  };
}
