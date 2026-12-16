// ============================================================
//  N4 Академи — аппын эхлэл, чиглүүлэгч, глобал үйлдлүүд
// ============================================================
import {
  state, api, icon, esc, toast, navigate, getRoute, loadContent, refreshMe,
  ensureDashboard, clearUserState, speakJapanese, authPrompt, closeModal,
  syncHeaderStreak, debounce
} from "./core.js";
import { layout, authGate, emptyState, pageErrorBlock } from "./components.js";

import { homePage, coursesPage } from "./pages/home.js";
import { vocabularyPage, vocabularyLessonPage, kanjiPage, kanjiDetailPage } from "./pages/learn.js";
import { grammarPage, grammarDetailPage, readingPage, readingDetailPage, listeningPage, listeningDetailPage } from "./pages/lessons.js";
import { flashcardsPage, studyPage } from "./pages/flashcards.js";
import { practicePage, quizPage } from "./pages/quizzes.js";
import { myCardsPage, deckDetailPage, cardEditorPage } from "./pages/mycards.js";
import { loginPage, registerPage, dashboardPage, progressPage, historyPage, settingsPage } from "./pages/account.js";

const app = document.getElementById("app");
let cleanup = null;
let renderToken = 0;
let pageStartedAt = Date.now();
let lastPath = "/";

const PROTECTED = {
  "/my-cards": { title: "Миний картууд", message: "Өөрийн флаш карт үүсгэж, хувийн SRS-ээр суралцахын тулд нэвтэрнэ үү." },
  "/dashboard": { title: "Хяналтын самбар", message: "Өөрийн явц, зорилго, статистикийг харахын тулд нэвтэрнэ үү." },
  "/progress": { title: "Миний явц", message: "Явц, статистик, шалгалтын түүхээ харахын тулд нэвтэрнэ үү." },
  "/history": { title: "Сургалтын түүх", message: "Өдөр тутмын идэвх, шалгалтын түүхээ харахын тулд нэвтэрнэ үү." },
  "/settings": { title: "Тохиргоо", message: "Бүртгэлийн тохиргоог өөрчлөхийн тулд нэвтэрнэ үү." }
};

const TITLES = {
  "/": "N4 Академи — Япон хэлийг монгол хэлээр сур",
  "/courses": "Сургалтууд — N4 Академи",
  "/vocabulary": "Үгийн сан — N4 Академи",
  "/kanji": "Ханз — N4 Академи",
  "/grammar": "Дүрэм — N4 Академи",
  "/reading": "Унших дасгал — N4 Академи",
  "/listening": "Сонсох дасгал — N4 Академи",
  "/flashcards": "Флаш карт — N4 Академи",
  "/practice": "Дасгал, шалгалт — N4 Академи",
  "/my-cards": "Миний картууд — N4 Академи",
  "/dashboard": "Миний самбар — N4 Академи",
  "/progress": "Миний явц — N4 Академи",
  "/history": "Сургалтын түүх — N4 Академи",
  "/settings": "Тохиргоо — N4 Академи",
  "/login": "Нэвтрэх — N4 Академи",
  "/register": "Бүртгүүлэх — N4 Академи"
};

function lookupTitle(path) {
  if (TITLES[path]) return TITLES[path];
  if (path.indexOf("/vocabulary/") === 0) return "Үгийн хичээл — N4 Академи";
  if (path.indexOf("/kanji/") === 0) return "Ханзны дэлгэрэнгүй — N4 Академи";
  if (path.indexOf("/grammar/") === 0) return "Дүрэм — N4 Академи";
  if (path.indexOf("/reading/") === 0) return "Унших дасгал — N4 Академи";
  if (path.indexOf("/listening/") === 0) return "Сонсох дасгал — N4 Академи";
  if (path.indexOf("/study/") === 0) return "Карт судлах — N4 Академи";
  if (path.indexOf("/quiz/") === 0) return "Шалгалт — N4 Академи";
  if (path.indexOf("/decks/") === 0) return "Миний багц — N4 Академи";
  return "N4 Академи";
}

function notFoundHtml() {
  return `<div class="container container-narrow">${emptyState({
    icon: "search",
    title: "Хуудас олдсонгүй",
    text: "Хаяг буруу эсвэл хуудас шилжсэн байна. Нүүр хуудаснаас эхлээрэй.",
    action: '<a class="btn btn-primary" href="#/">Нүүр хуудас</a><a class="btn btn-outline" href="#/courses">Сургалтууд</a>'
  })}</div>`;
}

function protectedPageFor(path) {
  if (PROTECTED[path]) return PROTECTED[path];
  if (path.indexOf("/decks") === 0) return { title: "Миний багц", message: "Хувийн багцаа үзэхийн тулд нэвтэрнэ үү." };
  if (path.indexOf("/study/deck-") === 0) return { title: "Хувийн багц", message: "Энэ багц зөвхөн танд харьяалагдана. Нэвтэрч үргэлжлүүлээрэй." };
  if (path === "/study/favorites") return { title: "Хадгалсан картууд", message: "Хадгалсан картуудаа судлахын тулд нэвтэрнэ үү." };
  return null;
}

async function resolveRoute(path, query) {
  const parts = path.split("/").filter(Boolean);

  if (path === "/") return homePage();
  if (path === "/courses") return coursesPage();

  if (parts[0] === "vocabulary") {
    return parts[1] ? vocabularyLessonPage(decodeURIComponent(parts[1])) : vocabularyPage();
  }
  if (parts[0] === "kanji") {
    return parts[1] ? kanjiDetailPage(decodeURIComponent(parts[1])) : kanjiPage();
  }
  if (parts[0] === "grammar") {
    return parts[1] ? grammarDetailPage(decodeURIComponent(parts[1])) : grammarPage();
  }
  if (parts[0] === "reading") {
    return parts[1] ? readingDetailPage(decodeURIComponent(parts[1])) : readingPage();
  }
  if (parts[0] === "listening") {
    return parts[1] ? listeningDetailPage(decodeURIComponent(parts[1])) : listeningPage();
  }
  if (path === "/flashcards") return flashcardsPage();
  if (parts[0] === "study" && parts[1]) return studyPage(decodeURIComponent(parts.slice(1).join("/")));
  if (path === "/practice") return practicePage();
  if (parts[0] === "quiz" && parts[1]) return quizPage(decodeURIComponent(parts[1]));

  if (path === "/my-cards") return myCardsPage();
  if (parts[0] === "decks" && parts[1]) {
    const deckId = decodeURIComponent(parts[1]);
    if (parts[2] === "new") return cardEditorPage(deckId, null);
    if (parts[2] === "edit" && parts[3]) return cardEditorPage(deckId, decodeURIComponent(parts[3]));
    return deckDetailPage(deckId);
  }

  if (path === "/login") return loginPage();
  if (path === "/register") return registerPage();
  if (path === "/dashboard") return dashboardPage();
  if (path === "/progress") return progressPage();
  if (path === "/history") return historyPage(query);
  if (path === "/settings") return settingsPage();

  return { html: notFoundHtml() };
}

function closeMenus() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector("[data-mobile-toggle]");
  const userBtn = document.querySelector("[data-user-toggle]");
  if (header) header.classList.remove("mobile-open");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
  if (userBtn) {
    userBtn.setAttribute("aria-expanded", "false");
    const menu = userBtn.closest(".user-menu");
    if (menu) menu.classList.remove("open");
  }
}

function runCleanup() {
  if (typeof cleanup === "function") {
    try { cleanup(); } catch (err) { console.error("Cleanup алдаа:", err); }
  }
  cleanup = null;
}

async function renderRoute() {
  const token = ++renderToken;
  const route = getRoute();
  const path = route.path;
  lastPath = path;
  pageStartedAt = Date.now();

  runCleanup();
  closeMenus();
  closeModal();

  let page;
  const gate = protectedPageFor(path);
  if (gate && !state.user) {
    page = { html: authGate({ title: gate.title, message: gate.message }) };
  } else {
    try {
      page = await resolveRoute(path, route.query);
    } catch (err) {
      console.error("Хуудас ачаалахад алдаа:", err);
      page = { html: `<div class="container">${pageErrorBlock(err)}</div>` };
    }
  }

  if (token !== renderToken) return;
  if (!page) page = { html: notFoundHtml() };
  const html = typeof page === "string" ? page : page.html;

  app.innerHTML = layout(html, path);
  document.title = lookupTitle(path);

  if (page && typeof page.mount === "function") {
    try {
      const result = page.mount(app);
      if (typeof result === "function") cleanup = result;
      else if (result && typeof result.cleanup === "function") cleanup = result.cleanup;
    } catch (err) {
      console.error("Mount алдаа:", err);
      toast("Хуудсыг бүрэн ачаалж чадсангүй.", "error");
    }
  }

  window.scrollTo(0, 0);
}

const refreshRoute = debounce(function () { renderRoute(); }, 80);

function bindGlobalEvents() {
  document.addEventListener("click", async function (e) {
    const reloadEl = e.target.closest('[data-action="reload-page"]');
    if (reloadEl) {
      e.preventDefault();
      location.reload();
      return;
    }

    const speakEl = e.target.closest("[data-speak]");
    if (speakEl) {
      e.preventDefault();
      speakJapanese(speakEl.getAttribute("data-speak"));
      return;
    }

    const completeEl = e.target.closest("[data-complete-type]");
    if (completeEl) {
      e.preventDefault();
      if (!state.user) {
        authPrompt("Хичээлийн явцаа хадгалахын тулд бүртгүүлэх эсвэл нэвтэрнэ үү.", "Хичээлийн явц");
        return;
      }
      const type = completeEl.getAttribute("data-complete-type");
      const id = completeEl.getAttribute("data-complete-id");
      if (!type || !id || completeEl.disabled) return;
      completeEl.disabled = true;
      const original = completeEl.innerHTML;
      completeEl.innerHTML = "Хадгалж байна…";
      try {
        const seconds = Math.max(0, Math.min(1800, Math.round((Date.now() - pageStartedAt) / 1000)));
        const res = await api("/api/progress", { method: "POST", body: { type: type, itemId: id, seconds: seconds } });
        state.dashboard = null;
        if (res.today) state.me.today = res.today;
        if (typeof res.streak === "number") state.me.streak = res.streak;
        if (typeof res.dueCount === "number") state.me.dueCount = res.dueCount;
        syncHeaderStreak();
        document.querySelectorAll('[data-complete-type="' + type + '"][data-complete-id="' + id + '"]').forEach(function (btn) {
          btn.disabled = true;
          btn.classList.remove("btn-primary");
          btn.classList.add("btn-done");
          btn.innerHTML = icon("check") + " Дууссан";
        });
        toast("Хичээл дууссан гэж бүртгэгдлээ.", "success");
        try { await ensureDashboard(true); } catch (err) {}
      } catch (err) {
        toast(err.message, "error");
        completeEl.disabled = false;
        completeEl.innerHTML = original;
      }
      return;
    }

    const requiresAuth = e.target.closest("[data-requires-auth]");
    if (requiresAuth) {
      e.preventDefault();
      if (!state.user) {
        authPrompt(requiresAuth.getAttribute("data-requires-auth") || "Энэ боломжийг ашиглахын тулд нэвтэрнэ үү.", "Бүртгэл");
      }
      return;
    }

    const logoutEl = e.target.closest('[data-action="logout"]');
    if (logoutEl) {
      e.preventDefault();
      logoutEl.disabled = true;
      try {
        await api("/api/auth/logout", { method: "POST" });
      } catch (err) {
        // Сесс сервер дээр байхгүй байсан ч локал төлөвийг цэвэрлэнэ.
      }
      clearUserState();
      closeMenus();
      toast("Та гарлаа. Дахин уулзацгаая!", "info");
      navigate("/");
      if (location.hash === "#/" || location.hash === "") renderRoute();
      return;
    }

    const mobileToggle = e.target.closest("[data-mobile-toggle]");
    if (mobileToggle) {
      e.preventDefault();
      const header = document.querySelector(".site-header");
      if (!header) return;
      const open = header.classList.toggle("mobile-open");
      mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
      return;
    }

    const userToggle = e.target.closest("[data-user-toggle]");
    if (userToggle) {
      e.preventDefault();
      const menu = userToggle.closest(".user-menu");
      if (!menu) return;
      const open = menu.classList.toggle("open");
      userToggle.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }

    if (!e.target.closest(".user-menu")) {
      const openMenu = document.querySelector(".user-menu.open");
      if (openMenu) {
        openMenu.classList.remove("open");
        const btn = openMenu.querySelector("[data-user-toggle]");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    }

    const navLink = e.target.closest(".mobile-nav a, .user-drop a");
    if (navLink) closeMenus();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenus();
    }
  });

  window.addEventListener("hashchange", function () {
    renderRoute();
  });

  window.addEventListener("n4:refresh", function () {
    refreshRoute();
  });
}

async function boot() {
  bindGlobalEvents();
  try {
    await loadContent();
  } catch (err) {
    app.innerHTML = `<div class="boot-error">
      <div class="boot-logo">語</div>
      <h1>Сайт ачаалж чадсангүй</h1>
      <p>${esc(err.message)}</p>
      <button class="btn btn-primary" data-action="reload-page">Дахин ачаалах</button>
    </div>`;
    const retry = app.querySelector('[data-action="reload-page"]');
    if (retry) retry.addEventListener("click", function () { location.reload(); });
    return;
  }
  await refreshMe();
  renderRoute();
}

boot();
