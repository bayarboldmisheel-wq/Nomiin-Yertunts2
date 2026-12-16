// ============================================================
//  N4 Академи — нийтлэг компонентууд
// ============================================================
import { state, icon, esc, formatDate, formatDuration, pct } from "./core.js";

function activeClass(path, href) {
  if (href === "/") return path === "/" ? "active" : "";
  if (href === "/my-cards") return path.indexOf("/my-cards") === 0 || path.indexOf("/decks") === 0 ? "active" : "";
  if (href === "/progress") return path.indexOf("/progress") === 0 || path.indexOf("/history") === 0 ? "active" : "";
  return path.indexOf(href) === 0 ? "active" : "";
}

function navLink(path, href, label, extra) {
  return `<a class="nav-link ${activeClass(path, href)} ${extra || ""}" href="#${href}">${label}</a>`;
}

export function headerHtml(path) {
  const user = state.user;
  const streak = state.me.streak || 0;
  const stats = (state.content && state.content.stats) || { words: 0, kanji: 0, grammar: 0, questions: 0 };
  const vocabLessons = (state.content && state.content.vocabularyLessons.length) || 0;
  const kanjiLessons = (state.content && state.content.kanjiLessons.length) || 0;
  return `
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="#/" aria-label="N4 Академи — нүүр">
        <span class="brand-mark" aria-hidden="true">語</span>
        <span class="brand-text">
          <strong>N4 Академи</strong>
          <small>日本語 · Монгол</small>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="Үндсэн цэс">
        ${navLink(path, "/", "Нүүр")}
        <div class="nav-drop">
          <a class="nav-link ${path.indexOf("/courses") === 0 || path.indexOf("/vocabulary") === 0 || path.indexOf("/kanji") === 0 || path.indexOf("/grammar") === 0 || path.indexOf("/reading") === 0 || path.indexOf("/listening") === 0 ? "active" : ""}" href="#/courses">
            Сургалтууд ${icon("chevronDown", "nav-caret")}
          </a>
          <div class="nav-drop-menu">
            <a href="#/vocabulary">${icon("vocab")}<span><strong>Үгийн сан</strong><small>${stats.words} үг, ${vocabLessons} хичээл</small></span></a>
            <a href="#/kanji">${icon("kanji")}<span><strong>Ханз</strong><small>${stats.kanji} ханз, ${kanjiLessons} хичээл</small></span></a>
            <a href="#/grammar">${icon("grammar")}<span><strong>Дүрэм</strong><small>${stats.grammar} дүрэм</small></span></a>
            <a href="#/reading">${icon("reading")}<span><strong>Унших дасгал</strong><small>Фуриганатай эх</small></span></a>
            <a href="#/listening">${icon("listening")}<span><strong>Сонсох дасгал</strong><small>Транскрипт + дуу</small></span></a>
            <a href="#/practice">${icon("practice")}<span><strong>Дасгал, шалгалт</strong><small>${stats.questions} асуулт</small></span></a>
          </div>
        </div>
        ${navLink(path, "/vocabulary", "Үгийн сан")}
        ${navLink(path, "/kanji", "Ханз")}
        ${navLink(path, "/grammar", "Дүрэм")}
        ${navLink(path, "/practice", "Дасгал")}
        ${user ? navLink(path, "/my-cards", "Миний картууд") : ""}
        ${user ? navLink(path, "/progress", "Миний явц") : ""}
      </nav>

      <div class="header-actions">
        ${user ? `
          <a class="streak-pill" href="#/progress" title="Одоогийн цуваа">
            ${icon("flame")} <strong>${streak}</strong><span>өдөр</span>
          </a>
          <div class="user-menu">
            <button type="button" class="user-btn" data-user-toggle aria-haspopup="true" aria-expanded="false">
              <span class="avatar">${esc((user.username || "?").slice(0, 1).toUpperCase())}</span>
              <span class="user-btn-name">${esc(user.username)}</span>
              ${icon("chevronDown", "nav-caret")}
            </button>
            <div class="user-drop">
              <div class="user-drop-head">
                <span class="avatar avatar-lg">${esc((user.username || "?").slice(0, 1).toUpperCase())}</span>
                <div><strong>${esc(user.username)}</strong><small>${esc(user.email)}</small></div>
              </div>
              <a href="#/dashboard">${icon("grid")} Миний самбар</a>
              <a href="#/progress">${icon("chart")} Миний явц</a>
              <a href="#/history">${icon("calendar")} Сургалтын түүх</a>
              <a href="#/my-cards">${icon("cards")} Миний картууд</a>
              <a href="#/settings">${icon("settings")} Тохиргоо</a>
              <button type="button" data-action="logout" class="user-logout">${icon("logout")} Гарах</button>
            </div>
          </div>
        ` : `
          <a class="btn btn-ghost btn-sm header-login" href="#/login">Нэвтрэх</a>
          <a class="btn btn-primary btn-sm header-register" href="#/register">Бүртгүүлэх</a>
        `}
        <button type="button" class="icon-btn mobile-toggle" data-mobile-toggle aria-label="Цэс нээх" aria-expanded="false">
          ${icon("menu")}
        </button>
      </div>
    </div>

    <div class="mobile-nav" id="mobileNav">
      <div class="mobile-nav-inner">
        <div class="mobile-nav-top">
          ${user ? `<div class="mobile-user"><span class="avatar">${esc((user.username || "?").slice(0, 1).toUpperCase())}</span><div><strong>${esc(user.username)}</strong><small>${icon("flame")} ${streak} өдрийн цуваа</small></div></div>` : `<div class="mobile-guest-note">${icon("info")} Зочноор суралцаж болно. Явцаа хадгалахын тулд нэвтэрнэ үү.</div>`}
        </div>
        <div class="mobile-links">
          <a class="${activeClass(path, "/")}" href="#/">${icon("home")} Нүүр</a>
          <a class="${path.indexOf("/courses") === 0 ? "active" : ""}" href="#/courses">${icon("courses")} Сургалтууд</a>
          <a class="${activeClass(path, "/vocabulary")}" href="#/vocabulary">${icon("vocab")} Үгийн сан</a>
          <a class="${activeClass(path, "/kanji")}" href="#/kanji">${icon("kanji")} Ханз</a>
          <a class="${activeClass(path, "/grammar")}" href="#/grammar">${icon("grammar")} Дүрэм</a>
          <a class="${activeClass(path, "/reading")}" href="#/reading">${icon("reading")} Унших</a>
          <a class="${activeClass(path, "/listening")}" href="#/listening">${icon("listening")} Сонсох</a>
          <a class="${activeClass(path, "/practice")}" href="#/practice">${icon("practice")} Дасгал, шалгалт</a>
          ${user ? `<a class="${activeClass(path, "/my-cards")}" href="#/my-cards">${icon("cards")} Миний картууд</a>
          <a class="${activeClass(path, "/progress")}" href="#/progress">${icon("chart")} Миний явц</a>
          <a class="${activeClass(path, "/dashboard")}" href="#/dashboard">${icon("grid")} Миний самбар</a>` : ""}
        </div>
        <div class="mobile-auth">
          ${user ? `<a class="btn btn-outline btn-block" href="#/settings">${icon("settings")} Тохиргоо</a>
          <button class="btn btn-ghost btn-block" data-action="logout">${icon("logout")} Гарах</button>` : `<a class="btn btn-primary btn-block" href="#/register">Үнэгүй бүртгүүлэх</a>
          <a class="btn btn-outline btn-block" href="#/login">Нэвтрэх</a>`}
        </div>
      </div>
    </div>
  </header>`;
}

export function footerHtml() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <a class="brand" href="#/">
          <span class="brand-mark" aria-hidden="true">語</span>
          <span class="brand-text"><strong>N4 Академи</strong><small>日本語 · Монгол</small></span>
        </a>
        <p>Монгол хэлээр япон хэл сурах орчин. JLPT N4-д бодитоор бэлдэж, өдөр бүр урдаа алхаарай.</p>
        <div class="footer-badges"><span>JLPT N4</span><span>Монгол хэлээр</span><span>Үнэгүй эхлэх</span></div>
      </div>
      <div class="footer-col">
        <h4>Сургалт</h4>
        <a href="#/vocabulary">Үгийн сан</a>
        <a href="#/kanji">Ханз</a>
        <a href="#/grammar">Дүрэм</a>
        <a href="#/reading">Унших дасгал</a>
        <a href="#/listening">Сонсох дасгал</a>
      </div>
      <div class="footer-col">
        <h4>Дасгал</h4>
        <a href="#/flashcards">Флэш карт</a>
        <a href="#/practice">Шалгалтууд</a>
        <a href="#/my-cards">Миний картууд</a>
        <a href="#/progress">Миний явц</a>
        <a href="#/dashboard">Хяналтын самбар</a>
      </div>
      <div class="footer-col">
        <h4>Тусламж</h4>
        <a href="#/courses">Хэрхэн сурах вэ</a>
        <a href="#/register">Бүртгүүлэх</a>
        <a href="#/login">Нэвтрэх</a>
        <a href="#/settings">Тохиргоо</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} N4 Академи. Монгол хэлээр JLPT N4 бэлтгэл.</span>
      <span>Япон хэл · 日本語 · 頑張ってください！</span>
    </div>
  </footer>`;
}

export function layout(content, path) {
  return headerHtml(path) + `<main id="main" class="page-main">${content}</main>` + footerHtml();
}

export function pageHead(options) {
  const o = options || {};
  return `
  <section class="page-head ${o.compact ? "page-head-compact" : ""}">
    <div class="page-head-copy">
      ${o.eyebrow ? `<span class="eyebrow">${esc(o.eyebrow)}</span>` : ""}
      <h1>${o.title || ""}</h1>
      ${o.lead ? `<p class="lead">${o.lead}</p>` : ""}
    </div>
    ${o.actions ? `<div class="page-head-actions">${o.actions}</div>` : ""}
  </section>`;
}

export function categoryCard(cat) {
  return `
  <a class="category-card cat-${esc(cat.color)}" href="${esc(cat.href)}">
    <div class="cat-top">
      <span class="cat-icon">${icon(cat.icon)}</span>
      <span class="cat-count">${esc(cat.countLabel)}</span>
    </div>
    <div class="cat-jp">${esc(cat.jp)}</div>
    <h3>${esc(cat.title)}</h3>
    <p>${esc(cat.description)}</p>
    <div class="cat-foot">
      <span>${esc(cat.meta || "")}</span>
      <span class="cat-arrow">${icon("arrowRight")}</span>
    </div>
  </a>`;
}

export function progressBar(value, color, options) {
  const o = options || {};
  const v = Math.max(0, Math.min(100, Number(value) || 0));
  return `
  <div class="progress-wrap ${o.className || ""}">
    ${o.label || o.right ? `<div class="progress-meta"><span>${esc(o.label || "")}</span><span>${o.right || v + "%"}</span></div>` : ""}
    <div class="progress-track ${o.thin ? "thin" : ""}" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-fill bg-${esc(color || "pink")}" style="width:${v}%"></div>
    </div>
  </div>`;
}

export function statTile(options) {
  const o = options || {};
  return `
  <div class="stat-tile stat-${esc(o.color || "pink")}">
    <div class="stat-tile-text">
      <span>${esc(o.label)}</span>
      <strong>${o.value}</strong>
      ${o.sub ? `<small>${esc(o.sub)}</small>` : ""}
    </div>
    <div class="stat-tile-icon">${icon(o.icon || "star")}</div>
  </div>`;
}

export function sectionHead(title, action, subtitle) {
  return `
  <div class="section-head">
    <div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div>
    ${action ? `<div class="section-action">${action}</div>` : ""}
  </div>`;
}

export function emptyState(options) {
  const o = options || {};
  return `
  <div class="empty-state">
    <div class="empty-icon">${icon(o.icon || "inbox")}</div>
    <h3>${esc(o.title || "Одоогоор хоосон байна")}</h3>
    <p>${esc(o.text || "")}</p>
    ${o.action || ""}
  </div>`;
}

export function authGate(options) {
  const o = options || {};
  return `
  <div class="auth-gate">
    <div class="auth-gate-card">
      <div class="auth-gate-icon">${icon("lock")}</div>
      <span class="eyebrow">Зөвхөн бүртгэлтэй хэрэглэгч</span>
      <h1>${esc(o.title || "Энэ хэсэг нэвтрэх шаардлагатай")}</h1>
      <p>${esc(o.message || "Энэ хуудсыг үзэхийн тулд үнэгүй бүртгүүлэх эсвэл нэвтэрнэ үү.")}</p>
      <div class="auth-gate-actions">
        <a class="btn btn-primary" href="#/register">Үнэгүй бүртгүүлэх</a>
        <a class="btn btn-outline" href="#/login">Нэвтрэх</a>
      </div>
      <div class="auth-gate-note">${icon("info")} Зочноор бүх нийтийн хичээл, карт, шалгалтыг үнэгүй ашиглах боломжтой.</div>
    </div>
  </div>`;
}

export function calendarHtml(calendar, options) {
  const o = options || {};
  const items = calendar || [];
  const weekdays = ["Да", "Мя", "Лх", "Пү", "Ба", "Бя", "Ня"];
  const cells = items.map(function (d) {
    const date = new Date(d.date + "T00:00:00");
    return `<div class="cal-cell ${d.active ? "active" : ""} ${d.isToday ? "today" : ""}" title="${esc(formatDate(d.date))}${d.active ? " — идэвхтэй" : ""}">
      <span>${date.getDate()}</span>
    </div>`;
  }).join("");
  return `
  <div class="mini-calendar ${o.className || ""}">
    <div class="cal-weekdays">${weekdays.map(function (w) { return `<span>${w}</span>`; }).join("")}</div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i class="dot active"></i> Идэвхтэй өдөр</span><span><i class="dot today"></i> Өнөөдөр</span></div>
  </div>`;
}

export function badgePill(badge) {
  return `<span class="achievement ${badge.unlocked ? "unlocked" : ""}">${icon(badge.icon || "star")}<span>${esc(badge.label)}</span></span>`;
}

export function loadingBlock(text) {
  return `<div class="loading-block"><span class="spinner"></span><p>${esc(text || "Ачаалж байна…")}</p></div>`;
}

export function pageErrorBlock(error) {
  return `<div class="error-block">${icon("alert")}<h3>Алдаа гарлаа</h3><p>${esc(error && error.message ? error.message : "Дахин оролдоно уу.")}</p><button class="btn btn-primary" data-action="reload-page">Дахин ачаалах</button></div>`;
}
