// ============================================================
//  Флаш карт: багц сонголт + SRS суралцах интерфейс
// ============================================================
import {
  state, api, icon, esc, toast, authPrompt, ensureSrs, ensureBookmarks,
  shuffle, formatDuration, syncHeaderStreak
} from "../core.js";
import { pageHead, sectionHead, emptyState, statTile, authGate, progressBar } from "../components.js";

function categoryLabel(card) {
  if (card.type === "kanji") {
    const lesson = state.content.kanjiLessons.find(function (l) { return l.id === card.lessonId; });
    return lesson ? lesson.title : "Ханз";
  }
  if (card.type === "custom") return "Миний карт";
  return card.extra && card.extra.lesson ? card.extra.lesson : "Үгийн сан";
}
function reviewStateFor(key) {
  if (state.user) return state.srs[key] || null;
  return state.guest.reviews[key] || null;
}
function masteredCount(keys) {
  return keys.filter(function (k) {
    const s = reviewStateFor(k);
    return s && s.interval >= 7;
  }).length;
}
function publicDeckKeys(deck) {
  if (deck.key === "vocab-all") return state.content.vocabularyLessons.reduce(function (acc, l) {
    return acc.concat(l.words.map(function (w) { return "vocab:" + w.id; }));
  }, []);
  if (deck.key.indexOf("vocab-") === 0) {
    const l = state.content.vocabularyLessons.find(function (x) { return x.id === deck.key.slice(6); });
    return l ? l.words.map(function (w) { return "vocab:" + w.id; }) : [];
  }
  if (deck.key === "kanji-all") return state.content.kanji.map(function (k) { return "kanji:" + k.id; });
  if (deck.key.indexOf("kanji-") === 0) {
    return state.content.kanji.filter(function (k) { return k.lessonId === deck.key.slice(6); }).map(function (k) { return "kanji:" + k.id; });
  }
  return [];
}

export async function flashcardsPage() {
  if (state.user) {
    try { await Promise.all([ensureSrs(), ensureBookmarks()]); } catch (err) {}
  }
  let myDecks = [];
  if (state.user) {
    try {
      const res = await api("/api/decks");
      myDecks = res.decks || [];
    } catch (err) { myDecks = []; }
  }
  const publicDecks = state.content.publicDecks;
  const totalMastered = Object.keys(state.srs).filter(function (k) { return reviewStateFor(k) && reviewStateFor(k).interval >= 7; }).length;
  const favorites = state.bookmarks.length;

  return {
    html: `
    ${pageHead({
      eyebrow: "Флаш карт · 単語カード",
      title: 'Картаар давтаж, <span class="marker">санах ойгоо</span> бэхжүүл.',
      lead: "SRS (spaced repetition) систем: мэддэг карт сийрэг, хэцүү карт ойр ойрхон гарна. Зочид бүх нийтийн картыг үнэгүй үзэж болно.",
      actions: `<a class="btn btn-primary" href="#/study/vocab-all">${icon("play")} Бүх үгээр эхлэх</a>`
    })}

    <section class="flashcard-overview">
      ${statTile({ label: "Нийт карт", value: state.content.stats.words + state.content.stats.kanji, sub: "үг + ханз", icon: "cards", color: "pink" })}
      ${statTile({ label: "Эзэмшсэн", value: totalMastered, sub: "7+ хоногийн давталт", icon: "brain", color: "teal" })}
      ${statTile({ label: "Хадгалсан", value: favorites, sub: state.user ? "Таны дуртай карт" : "Нэвтэрч хадгална", icon: "bookmark", color: "purple" })}
      ${statTile({ label: "Миний багц", value: myDecks.length, sub: state.user ? "Хувийн картууд" : "Бүртгүүлсний дараа", icon: "layers", color: "yellow" })}
    </section>

    <section class="section">
      ${sectionHead(state.user ? "Миний картууд" : "Хувийн карт — бүртгэлтэй хэрэглэгчдэд", state.user ? '<a class="link-arrow" href="#/my-cards">Бүх багц ' + icon("arrowRight") + "</a>" : "")}
      ${state.user ? `
        <div class="deck-grid">
          ${myDecks.length ? myDecks.map(function (deck) {
            return `<a class="deck-card deck-purple" href="#/study/deck-${deck.id}">
              <div class="deck-top"><span class="deck-icon">${icon("layers")}</span><span class="pill pill-light">${deck.cardCount} карт</span></div>
              <h3>${esc(deck.name)}</h3>
              <p>${esc(deck.description || "Хувийн флаш картын багц")}</p>
              <div class="deck-meta"><span>${deck.mastered} эзэмшсэн</span><span>${esc(deck.category)}</span></div>
              <span class="deck-link">Суралцах ${icon("arrowRight")}</span>
            </a>`;
          }).join("") : `<a class="deck-card deck-add" href="#/my-cards"><span class="deck-add-icon">${icon("plus")}</span><strong>Эхний багцаа үүсгэ</strong><p>Өөрийн үг, ханзаар карт хийж, нийтийн картын адил SRS-ээр давт.</p></a>`}
        </div>` : `
        <div class="guest-banner">
          <div class="guest-banner-icon">${icon("lock")}</div>
          <div><h3>Миний картууд — зөвхөн бүртгэлтэй хэрэглэгчдэд</h3><p>Өөрийн үг, ханз, жишээгээр багц үүсгэж, хувийн SRS-ээр суралцаарай.</p></div>
          <div class="guest-banner-actions"><a class="btn btn-primary" href="#/register">Бүртгүүлэх</a><a class="btn btn-outline" href="#/login">Нэвтрэх</a></div>
        </div>`}
    </section>

    <section class="section">
      ${sectionHead("Нийтийн картын багцууд", "", "Зочин ч нээж суралцах боломжтой. Явц зөвхөн нэвтэрсэн үед хадгалагдана.")}
      <div class="deck-grid">
        ${state.user ? `<a class="deck-card deck-fav" href="#/study/favorites">
          <div class="deck-top"><span class="deck-icon">${icon("bookmarkFilled")}</span><span class="pill pill-light">${favorites} карт</span></div>
          <h3>Хадгалсан картууд</h3>
          <p>Таны дуртай гэж тэмдэглэсэн нийтийн картууд.</p>
          <div class="deck-meta"><span>Дуртай</span><span>${favorites ? "Суралцахад бэлэн" : "Одоогоор хоосон"}</span></div>
          <span class="deck-link">Суралцах ${icon("arrowRight")}</span>
        </a>` : ""}
        ${publicDecks.map(function (deck) {
          const keys = publicDeckKeys(deck);
          const mastered = masteredCount(keys);
          return `<a class="deck-card deck-${esc(deck.color)}" href="#/study/${esc(deck.key)}">
            <div class="deck-top"><span class="deck-icon">${icon(deck.type === "kanji" ? "kanji" : "vocab")}</span><span class="pill pill-light">${deck.count} карт</span></div>
            <h3>${esc(deck.title)}</h3>
            <p>${esc(deck.description)}</p>
            <div class="deck-meta"><span>${esc(deck.category)}</span><span>${state.user && keys.length ? mastered + " эзэмшсэн" : "SRS"}</span></div>
            <span class="deck-link">Суралцах ${icon("arrowRight")}</span>
          </a>`;
        }).join("")}
      </div>
    </section>

    <section class="how-srs">
      <div class="how-srs-copy">
        <span class="eyebrow">Хэрхэн ажилладаг вэ?</span>
        <h2>Мэддэг карт сийрэг, хэцүү карт ойрхон</h2>
        <p>Карт бүрийг «Дахин», «Хэцүү», «Мэднэ» гэж үнэлэхэд систем дараагийн давталтын хугацааг тооцно. Нэвтэрсэн бол энэ төлөв серверт хадгалагдаж, хаанаас зогссоноос үргэлжлүүлнэ.</p>
      </div>
      <div class="srs-steps">
        <div><span class="srs-step">1</span><strong>Үнэл</strong><small>Мэдэх, хэцүү, дахин</small></div>
        <div><span class="srs-step">2</span><strong>Хуваарь</strong><small>1 → 3 → 7+ хоног</small></div>
        <div><span class="srs-step">3</span><strong>Давт</strong><small>Зөв цагт нь эргэн ирнэ</small></div>
      </div>
    </section>
    `
  };
}

export async function studyPage(deckKey) {
  let cards = [];
  let deck = null;
  let title = "";
  let description = "";
  let isCustom = false;

  if (deckKey.indexOf("deck-") === 0) {
    if (!state.user) return { html: authGate({ title: "Хувийн багцаа судлахын тулд нэвтэрнэ үү", message: "Энэ багц зөвхөн танд харьяалагдана. Нэвтэрч үргэлжлүүлээрэй." }), guest: true };
    try {
      const res = await api("/api/decks/" + encodeURIComponent(deckKey.slice(5)));
      deck = res.deck;
      cards = res.cards || [];
      title = deck.name;
      description = deck.description || "Хувийн флаш картын багц";
      isCustom = true;
    } catch (err) {
      return { html: `<div class="container">${emptyState({ icon: "alert", title: "Багц олдсонгүй", text: err.message, action: '<a class="btn btn-primary" href="#/my-cards">Миний картууд</a>' })}</div>` };
    }
  } else if (deckKey === "favorites") {
    if (!state.user) return { html: authGate({ title: "Хадгалсан картуудаа судлахын тулд нэвтэрнэ үү", message: "Хадгалсан картууд таны бүртгэлтэй холбоотой." }), guest: true };
    try {
      const res = await api("/api/public-decks/favorites/cards");
      cards = res.cards || [];
      title = "Хадгалсан картууд";
      description = "Таны дуртай гэж тэмдэглэсэн картууд.";
    } catch (err) {
      return { html: `<div class="container">${emptyState({ icon: "alert", title: "Карт ачаалсангүй", text: err.message })}</div>` };
    }
  } else {
    deck = state.content.publicDecks.find(function (d) { return d.key === deckKey; });
    if (!deck) {
      return { html: `<div class="container">${emptyState({ icon: "search", title: "Багц олдсонгүй", text: "Флаш картын жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/flashcards">Багцууд руу буцах</a>' })}</div>` };
    }
    try {
      const res = await api("/api/public-decks/" + encodeURIComponent(deckKey) + "/cards");
      cards = res.cards || [];
      title = deck.title;
      description = deck.description;
    } catch (err) {
      return { html: `<div class="container">${emptyState({ icon: "alert", title: "Карт ачаалсангүй", text: err.message })}</div>` };
    }
  }

  if (state.user) {
    try { await Promise.all([ensureSrs(true), ensureBookmarks(true)]); } catch (err) {}
  }

  if (!cards.length) {
    return {
      html: `<div class="container container-narrow">${emptyState({
        icon: "cards", title: "Энэ багцад карт байхгүй",
        text: isCustom ? "Багцдаа карт нэмээд суралцаж эхлээрэй." : "Одоогоор карт байхгүй байна.",
        action: isCustom ? `<a class="btn btn-primary" href="#/decks/${deckKey.slice(5)}">Карт нэмэх</a>` : '<a class="btn btn-primary" href="#/flashcards">Багц сонгох</a>'
      })}</div>`
    };
  }

  const categorySet = [];
  cards.forEach(function (c) {
    const label = categoryLabel(c);
    if (categorySet.indexOf(label) === -1) categorySet.push(label);
  });

  return {
    html: `
    <section class="study-page">
      <div class="study-top">
        <a class="back-link" href="#/flashcards">${icon("arrowLeft")} Бүх багц</a>
        <div class="study-top-copy">
          <span class="eyebrow">${isCustom ? "Миний карт" : "Нийтийн карт"}</span>
          <h1>${esc(title)}</h1>
          <p>${esc(description)}</p>
        </div>
        <div class="study-top-actions">
          ${isCustom ? `<a class="btn btn-outline btn-sm" href="#/decks/${esc(deckKey.slice(5))}">${icon("edit")} Багц засах</a>` : ""}
          ${state.user ? `<a class="btn btn-outline btn-sm" href="#/progress">${icon("chart")} Миний явц</a>` : `<a class="btn btn-primary btn-sm" href="#/register">Явцаа хадгалах</a>`}
        </div>
      </div>
      <div id="studyApp" class="study-app"></div>
    </section>
    `,
    mount: function (root) {
      const app = document.getElementById("studyApp");
      if (!app) return;
      let allCards = cards.slice();
      let queue = allCards.slice();
      let position = 0;
      let flipped = false;
      let hideMastered = false;
      let category = "";
      let reviewed = new Set();
      let difficult = new Set();
      let busy = false;
      let finished = false;
      let sessionStarted = Date.now();
      let lastAction = Date.now();
      let sessionOnly = false;

      function isMastered(card) {
        const s = reviewStateFor(card.key);
        return !!(s && s.interval >= 7);
      }
      function isBookmarked(card) {
        return state.bookmarks.indexOf(card.key) > -1;
      }
      function filteredCards() {
        return allCards.filter(function (c) {
          if (hideMastered && isMastered(c)) return false;
          if (category && categoryLabel(c) !== category) return false;
          return true;
        });
      }
      function currentCard() {
        return queue[position] || null;
      }
      function buildQueue(resetReviewed) {
        queue = filteredCards();
        position = 0;
        flipped = false;
        finished = false;
        if (resetReviewed) reviewed = new Set();
      }
      function stats() {
        const total = queue.length || allCards.length;
        const mastered = allCards.filter(isMastered).length;
        const inProgress = allCards.filter(function (c) {
          const s = reviewStateFor(c.key);
          return s && s.timesSeen > 0 && !isMastered(c);
        }).length;
        const notStarted = Math.max(0, allCards.length - mastered - inProgress);
        return { total: total, mastered: mastered, inProgress: inProgress, notStarted: notStarted };
      }
      function optionsHtml() {
        return `<option value="">Бүх ангилал</option>` + categorySet.map(function (c) {
          return `<option value="${esc(c)}" ${category === c ? "selected" : ""}>${esc(c)}</option>`;
        }).join("");
      }
      function cardHtml(card) {
        if (!card) return "";
        const s = reviewStateFor(card.key);
        return `
        <div class="flashcard ${flipped ? "flipped" : ""} fc-${esc(card.type)}" data-study-action="flip" role="button" tabindex="0" aria-label="Картыг эргүүлэх">
          <div class="flashcard-inner">
            <div class="flashcard-face flashcard-front">
              <div class="fc-top">
                <span class="fc-category">${esc(categoryLabel(card))}</span>
                <button type="button" class="icon-btn fc-bookmark ${isBookmarked(card) ? "active" : ""}" data-study-action="bookmark" aria-label="Карт хадгалах">${icon(isBookmarked(card) ? "bookmarkFilled" : "bookmark")}</button>
              </div>
              <div class="fc-main">
                <div class="fc-jp">${esc(card.front)}</div>
                ${card.reading ? `<div class="fc-reading">${esc(card.reading)}</div>` : ""}
                ${card.romaji ? `<div class="fc-romaji">${esc(card.romaji)}</div>` : ""}
                <button type="button" class="speaker-btn fc-speak" data-speak="${esc(card.front)}" aria-label="Дуудлага сонсох">${icon("volume")} Сонсох</button>
              </div>
              <div class="fc-bottom">
                <span class="fc-hint">Хариултыг харахын тулд дарна уу ${icon("flip")}</span>
                <div class="fc-progress"><span style="width:${Math.round((reviewed.size / Math.max(1, queue.length)) * 100)}%"></span></div>
                <div class="fc-meta"><span>${reviewed.size}/${queue.length} үнэлсэн</span><span>${s && s.interval >= 7 ? "Эзэмшсэн" : (s ? "Суралцаж байна" : "Шинэ")}</span></div>
              </div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div class="fc-top">
                <span class="fc-category">Хариулт</span>
                <span class="fc-check">${icon("check")}</span>
              </div>
              <div class="fc-main fc-main-back">
                <div class="fc-meaning">${esc(card.back)}</div>
                ${card.reading ? `<div class="fc-back-reading">${esc(card.reading)} ${card.romaji ? "· " + esc(card.romaji) : ""}</div>` : ""}
                ${card.example ? `<div class="fc-example"><button type="button" class="speaker-btn speaker-small" data-speak="${esc(card.example)}" aria-label="Жишээ сонсох">${icon("volume")}</button><div><strong>${esc(card.example)}</strong>${card.exampleMn ? `<span>${esc(card.exampleMn)}</span>` : ""}</div></div>` : ""}
                ${card.note ? `<div class="fc-note">${esc(card.note)}</div>` : ""}
                ${card.extra && card.extra.vocabulary ? `<div class="fc-vocab-extra">${card.extra.vocabulary.map(function (v) { return `<span>${esc(v.word)} <small>${esc(v.reading)}</small> — ${esc(v.meaning)}</span>`; }).join("")}</div>` : ""}
              </div>
              <div class="fc-bottom"><span class="fc-hint">Эргүүлэх ${icon("flip")}</span></div>
            </div>
          </div>
        </div>`;
      }
      function summaryHtml() {
        const today = state.me.today || {};
        return `
        <div class="study-summary">
          <div class="summary-icon">${icon("trophy")}</div>
          <span class="eyebrow">Суралцах сесс дууслаа</span>
          <h2>Гайхалтай! Та ${reviewed.size} картыг үнэллээ.</h2>
          <p>${state.user ? "Явц тань серверт хадгалагдлаа. Маргааш SRS хуваарийн дагуу дахин эргэн ирнэ." : "Зочноор суралцсан явц зөвхөн энэ хуудсанд хадгалагдана. Бүртгүүлбэл явцаа үүрд хадгална."}</p>
          <div class="summary-stats">
            <div><strong>${reviewed.size}</strong><span>Үнэлсэн карт</span></div>
            <div><strong>${difficult.size}</strong><span>Хэцүү карт</span></div>
            <div><strong>${formatDuration((Date.now() - sessionStarted) / 1000)}</strong><span>Хугацаа</span></div>
            ${state.user ? `<div><strong>${today.flashcards || 0}</strong><span>Өнөөдөр</span></div>` : ""}
          </div>
          <div class="summary-actions">
            ${difficult.size ? `<button class="btn btn-primary" data-study-action="repeat-difficult">${icon("refresh")} Хэцүү картуудыг давтах</button>` : ""}
            <button class="btn btn-outline" data-study-action="restart">${icon("refresh")} Дахин эхлэх</button>
            <a class="btn btn-ghost" href="#/flashcards">Багц солих</a>
          </div>
          ${!state.user ? `<div class="summary-cta"><strong>Явцаа хадгалах уу?</strong><span>Үнэгүй бүртгүүлээд SRS төлөв, өдрийн зорилго, цуваагаа хадгал.</span><a class="btn btn-primary" href="#/register">Бүртгүүлэх</a></div>` : ""}
        </div>`;
      }
      function renderStudy() {
        const card = currentCard();
        const st = stats();
        const guestBanner = state.user ? "" : `
          <div class="study-guest-note">${icon("info")} <span>Зочноор суралцаж байна. Явц хуудсаа сэргээхэд хадгалагдахгүй. <a href="#/register">Үнэгүй бүртгүүлэх</a></span></div>`;
        return `
        ${guestBanner}
        <div class="study-toolbar">
          <div class="study-filters">
            <label class="select-wrap">${icon("filter")}
              <select data-study-select="category" aria-label="Ангилал">${optionsHtml()}</select>
            </label>
            <label class="check-label"><input type="checkbox" data-study-check="hide-mastered" ${hideMastered ? "checked" : ""}><span>Эзэмшсэнийг нуух</span></label>
          </div>
          <div class="study-tools">
            <button class="btn btn-outline btn-sm" data-study-action="shuffle">${icon("shuffle")} Холих</button>
            <button class="btn btn-outline btn-sm" data-study-action="repeat-difficult" ${difficult.size ? "" : "disabled"}>${icon("refresh")} Хэцүүг давтах ${difficult.size ? "(" + difficult.size + ")" : ""}</button>
          </div>
        </div>

        <div class="study-layout">
          <div class="study-main">
            ${!queue.length ? `
            <div class="study-empty">
              ${emptyState({
                icon: "filter",
                title: "Шүүлтэд тохирох карт олдсонгүй",
                text: "«Эзэмшсэнийг нуух» эсвэл ангиллын шүүлтээ өөрчилж үзээрэй.",
                action: '<button class="btn btn-primary" data-study-action="clear-filters">Шүүлт цэвэрлэх</button>'
              })}
            </div>` : finished ? summaryHtml() : `
            <div class="study-stage">
              ${cardHtml(card)}
              <div class="study-rate">
                <button class="rate-btn rate-again" data-study-action="rate" data-rating="again">${icon("refresh")} <span><strong>Дахин</strong><small>10 мин дараа</small></span></button>
                <button class="rate-btn rate-hard" data-study-action="rate" data-rating="hard">${icon("alert")} <span><strong>Хэцүү</strong><small>Удахгүй давтана</small></span></button>
                <button class="rate-btn rate-good" data-study-action="rate" data-rating="good">${icon("check")} <span><strong>Мэднэ</strong><small>Сийнээ давтана</small></span></button>
              </div>
              <div class="study-hint">${icon("info")} Эхлээд картыг эргүүлж хариултаа хараад үнэлээрэй. ${state.user ? "SRS төлөв автоматаар хадгалагдана." : "Зочинд зөвхөн энэ хуудсанд хадгалагдана."}</div>
            </div>
            <div class="study-bottom">
              <button class="btn btn-outline" data-study-action="prev" ${position <= 0 ? "disabled" : ""}>${icon("chevronLeft")} Өмнөх</button>
              <span class="study-counter">Карт ${position + 1} / ${queue.length}</span>
              <button class="btn btn-outline" data-study-action="next" ${position >= queue.length - 1 ? "disabled" : ""}>Дараагийн ${icon("chevronRight")}</button>
            </div>`}
          </div>

          <aside class="study-side">
            <div class="study-side-card">
              <div class="study-side-head"><h3>Суралцах статистик</h3><span class="live-dot">${icon("sparkle")}</span></div>
              ${statTile({ label: "Нийт карт", value: st.total, icon: "layers", color: "blue" })}
              ${statTile({ label: "Эзэмшсэн", value: st.mastered, icon: "brain", color: "teal" })}
              ${statTile({ label: "Суралцаж байна", value: st.inProgress, icon: "book", color: "pink" })}
              ${statTile({ label: "Эхлээгүй", value: st.notStarted, icon: "inbox", color: "purple" })}
            </div>
            ${state.user ? `
            <div class="study-side-card side-progress">
              <h3>Өнөөдрийн зорилго</h3>
              <div class="side-goal"><span>Флаш карт</span><strong>${state.me.today ? state.me.today.flashcards : 0}</strong></div>
              ${progressBar(Math.min(100, Math.round(((state.me.today ? state.me.today.flashcards : 0) / Math.max(1, (state.user.goals && state.user.goals.flashcards) || 15)) * 100)), "teal", { thin: true, label: "Зорилго", right: (state.me.today ? state.me.today.flashcards : 0) + "/" + ((state.user.goals && state.user.goals.flashcards) || 15) })}
              <a class="link-arrow" href="#/dashboard">Самбар харах ${icon("arrowRight")}</a>
            </div>` : `
            <div class="study-side-card side-cta">
              <span class="side-spark">${icon("sparkle")}</span>
              <h3>Явцаа хадгалах уу?</h3>
              <p>Бүртгүүлбэл хэцүү картыг санаж, зөв цагт нь эргүүлж өгнө.</p>
              <a class="btn btn-primary btn-block" href="#/register">Үнэгүй бүртгүүлэх</a>
            </div>`}
            <div class="study-side-card side-tip">
              <h3>${icon("info")} Зөвлөмж</h3>
              <p>Өдөр бүр 10–15 минут давтвал санах ойд илүү бат бөх үлддэг. «Мэднэ» гэж худлаа бүү дар — SRS таны бодит мэдлэгт тохирно.</p>
            </div>
          </aside>
        </div>`;
      }
      function paint() {
        app.innerHTML = renderStudy();
      }

      async function rate(value) {
        const card = currentCard();
        if (!card || busy) return;
        if (!flipped) {
          flipped = true;
          paint();
          toast("Эхлээд хариултыг харна уу. Дараа нь үнэлгээгээ дар.", "info");
          return;
        }
        busy = true;
        const seconds = Math.max(0, Math.min(120, (Date.now() - lastAction) / 1000));
        lastAction = Date.now();
        if (state.user) {
          try {
            const res = await api("/api/reviews", {
              method: "POST",
              body: { cardKey: card.key, rating: value, seconds: seconds, deckKey: deckKey }
            });
            state.srs[card.key] = res.state;
            if (res.today) state.me.today = res.today;
            if (typeof res.streak === "number") state.me.streak = res.streak;
            if (typeof res.dueCount === "number") state.me.dueCount = res.dueCount;
            syncHeaderStreak();
            state.dashboard = null;
          } catch (err) {
            toast(err.message, "error");
            busy = false;
            return;
          }
        } else {
          const prev = state.guest.reviews[card.key];
          const prevInterval = prev && typeof prev === "object" ? Number(prev.interval) || 0 : 0;
          const prevTimes = prev && typeof prev === "object" ? Number(prev.timesSeen) || 0 : 0;
          const prevKnown = prev && typeof prev === "object" ? Number(prev.knownCount) || 0 : 0;
          const nextInterval = value === "good" ? (prevInterval ? Math.min(7, prevInterval + 3) : 1) : 0;
          state.guest.reviews[card.key] = {
            interval: nextInterval,
            timesSeen: prevTimes + 1,
            knownCount: prevKnown + (value === "good" ? 1 : 0),
            lastRating: value
          };
        }
        reviewed.add(card.key);
        if (value === "hard" || value === "again") difficult.add(card.key);
        if (value === "good") difficult.delete(card.key);
        if (value === "again") {
          const insertAt = Math.min(queue.length, position + 3);
          queue.splice(insertAt, 0, card);
        }
        busy = false;
        if (reviewed.size >= queue.length && position >= queue.length - 1) {
          finished = true;
          paint();
          return;
        }
        if (position < queue.length - 1) {
          position += 1;
          flipped = false;
          paint();
        } else {
          finished = true;
          paint();
        }
      }

      async function bookmark() {
        const card = currentCard();
        if (!card) return;
        if (!state.user) {
          authPrompt("Карт хадгалахын тулд бүртгүүлэх эсвэл нэвтэрнэ үү.", "Карт хадгалах");
          return;
        }
        if (card.type === "custom") { toast("Хувийн карт автоматаар танд харьяалагдана.", "info"); return; }
        const active = isBookmarked(card);
        try {
          if (active) {
            await api("/api/bookmarks/" + encodeURIComponent(card.key), { method: "DELETE" });
            state.bookmarks = state.bookmarks.filter(function (k) { return k !== card.key; });
            toast("Картыг хадгалснаас хаслаа.", "info");
          } else {
            await api("/api/bookmarks", { method: "POST", body: { cardKey: card.key } });
            state.bookmarks.push(card.key);
            toast("Карт хадгалагдлаа.", "success");
          }
          paint();
        } catch (err) {
          toast(err.message, "error");
        }
      }

      async function onClick(e) {
        const actionEl = e.target.closest("[data-study-action]");
        if (e.target.closest("[data-speak]")) return;
        if (!actionEl) return;
        const action = actionEl.getAttribute("data-study-action");
        if (action === "flip") {
          if (e.target.closest("button")) return;
          flipped = !flipped;
          paint();
          return;
        }
        if (action === "rate") return rate(actionEl.getAttribute("data-rating"));
        if (action === "bookmark") return bookmark();
        if (action === "shuffle") {
          queue = shuffle(queue);
          position = 0;
          flipped = false;
          finished = false;
          paint();
          return;
        }
        if (action === "clear-filters") {
          category = "";
          hideMastered = false;
          buildQueue(false);
          paint();
          return;
        }
        if (action === "repeat-difficult") {
          const list = difficult.size ? allCards.filter(function (c) { return difficult.has(c.key); }) : [];
          if (!list.length) { toast("Хэцүү гэж тэмдэглэсэн карт байхгүй.", "info"); return; }
          queue = list;
          position = 0;
          reviewed = new Set();
          flipped = false;
          finished = false;
          sessionOnly = true;
          paint();
          return;
        }
        if (action === "restart") {
          buildQueue(true);
          paint();
          return;
        }
        if (action === "prev") {
          if (position > 0) { position -= 1; flipped = false; finished = false; paint(); }
          return;
        }
        if (action === "next") {
          if (position < queue.length - 1) {
            position += 1;
            flipped = false;
            finished = false;
            paint();
          } else {
            finished = true;
            paint();
          }
          return;
        }
      }
      app.addEventListener("click", onClick);
      app.addEventListener("change", function (e) {
        if (e.target.matches('[data-study-select="category"]')) {
          category = e.target.value;
          buildQueue(false);
          paint();
        }
        if (e.target.matches('[data-study-check="hide-mastered"]')) {
          hideMastered = e.target.checked;
          buildQueue(false);
          paint();
        }
      });
      function onKey(e) {
        if (!document.getElementById("studyApp")) return;
        if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        if (finished || !queue.length) return;
        if (e.code === "Space") { e.preventDefault(); flipped = !flipped; paint(); }
        if (e.code === "ArrowLeft" && position > 0) { position -= 1; flipped = false; paint(); }
        if (e.code === "ArrowRight" && position < queue.length - 1) { position += 1; flipped = false; paint(); }
      }
      document.addEventListener("keydown", onKey);

      paint();
      return function cleanup() {
        document.removeEventListener("keydown", onKey);
      };
    }
  };
}
