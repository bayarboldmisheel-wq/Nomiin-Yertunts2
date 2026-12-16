// ============================================================
//  Үгийн сан ба ханзны хуудсууд
// ============================================================
import { state, icon, esc, ensureSrs, ensureDashboard } from "../core.js";
import { pageHead, progressBar, emptyState, sectionHead, authGate } from "../components.js";

function isKnown(key) {
  const st = state.srs[key];
  return !!(st && st.knownCount > 0);
}
function reviewLabel(key) {
  const st = state.srs[key];
  if (!st) return "";
  if (st.interval >= 7) return "Эзэмшсэн";
  if (st.timesSeen > 0) return "Суралцаж байна";
  return "";
}
function completeButton(type, id) {
  if (!state.user) {
    return `<button class="btn btn-primary" data-requires-auth="Хичээлийн явцаа хадгалахын тулд бүртгүүлэх эсвэл нэвтэрнэ үү.">${icon("check")} Хичээл дуусгах</button>`;
  }
  const done = state.dashboard && state.dashboard.progressMap && state.dashboard.progressMap[type + ":" + id];
  return `<button class="btn ${done ? "btn-done" : "btn-primary"}" data-complete-type="${esc(type)}" data-complete-id="${esc(id)}" ${done ? "disabled" : ""}>${icon("check")} ${done ? "Дууссан" : "Хичээл дуусгах"}</button>`;
}

export async function vocabularyPage() {
  const c = state.content;
  if (state.user) { await Promise.all([ensureSrs(), ensureDashboard()]); }
  const lessonCards = c.vocabularyLessons.map(function (lesson, idx) {
    const learned = lesson.words.filter(function (w) { return isKnown("vocab:" + w.id); }).length;
    const p = Math.round((learned / lesson.words.length) * 100);
    return `
    <a class="vocab-lesson-card" href="#/vocabulary/${lesson.id}" data-search="${esc((lesson.title + " " + lesson.jp + " " + lesson.words.map(function (w) { return w.word + " " + w.meaning; }).join(" ")).toLowerCase())}">
      <div class="lesson-card-top">
        <span class="lesson-number">${String(idx + 1).padStart(2, "0")}</span>
        <span class="pill pill-pink">${lesson.words.length} үг</span>
      </div>
      <div class="lesson-jp">${esc(lesson.jp)}</div>
      <h3>${esc(lesson.title)}</h3>
      <p>${esc(lesson.description)}</p>
      <div class="lesson-words-preview">
        ${lesson.words.slice(0, 4).map(function (w) {
          return `<span class="word-chip"><strong>${esc(w.word)}</strong><small>${esc(w.hiragana)}</small></span>`;
        }).join("")}
      </div>
      ${state.user ? progressBar(p, "pink", { label: "Эзэмшсэн", right: learned + "/" + lesson.words.length, thin: true }) : ""}
      <span class="lesson-card-link">Хичээл үзэх ${icon("arrowRight")}</span>
    </a>`;
  }).join("");

  return {
    html: `
    ${pageHead({
      eyebrow: "Үгийн сан · 単語",
      title: `Өдөр тутмын <span class="marker">${c.stats.words} үг</span>, жишээ өгүүлбэртэй.`,
      lead: "Хичээл бүр богино үгсийн жагсаалттай. Үг, хирагана, ромажи, монгол утга, япон жишээ болон орчуулгыг нэг дор үзээрэй.",
      actions: `<a class="btn btn-outline" href="#/study/vocab-all">${icon("cards")} Бүх карт</a><a class="btn btn-primary" href="#/study/vocab-v1">${icon("play")} Эхлэх</a>`
    })}

    <section class="toolbar">
      <div class="search-box">
        ${icon("search")}
        <input type="search" id="vocabSearch" placeholder="Хичээл эсвэл үг хайх…" autocomplete="off" aria-label="Үгийн сангаас хайх">
      </div>
      <div class="toolbar-meta">${c.vocabularyLessons.length} хичээл · ${c.stats.words} үг</div>
    </section>

    <section class="lesson-grid" id="vocabLessonGrid">
      ${lessonCards}
    </section>
    <div id="vocabEmpty" class="hidden">${emptyState({ icon: "search", title: "Үр дүн олдсонгүй", text: "Өөр үг эсвэл хичээлийн нэрээр хайж үзээрэй." })}</div>

    <section class="info-strip">
      <div>${icon("brain")}<span><strong>SRS давталт</strong>Карт бүр таны хариултад тохирсон хугацаанд дахин гарч ирнэ.</span></div>
      <div>${icon("volume")}<span><strong>Дуудлага</strong>Хөтчийн япон дуу хоолойгоор үг, жишээг сонсоорой.</span></div>
      <div>${icon("bookmark")}<span><strong>Хадгалах</strong>Нэвтэрсэн хэрэглэгч дуртай картаа хадгална.</span></div>
    </section>
    `,
    mount: function () {
      const input = document.getElementById("vocabSearch");
      const grid = document.getElementById("vocabLessonGrid");
      const empty = document.getElementById("vocabEmpty");
      if (!input || !grid) return;
      input.addEventListener("input", function () {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        grid.querySelectorAll("[data-search]").forEach(function (card) {
          const match = !q || card.getAttribute("data-search").indexOf(q) > -1;
          card.classList.toggle("hidden", !match);
          if (match) shown += 1;
        });
        empty.classList.toggle("hidden", shown > 0);
      });
    }
  };
}

export async function vocabularyLessonPage(lessonId) {
  const lesson = state.content.vocabularyLessons.find(function (l) { return l.id === lessonId; });
  if (!lesson) {
    return `<div class="container">${emptyState({ icon: "search", title: "Хичээл олдсонгүй", text: "Буцаад хичээлийн жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/vocabulary">Үгийн сан руу буцах</a>' })}</div>`;
  }
  if (state.user) { await Promise.all([ensureSrs(), ensureDashboard()]); }
  const learned = lesson.words.filter(function (w) { return isKnown("vocab:" + w.id); }).length;
  const p = Math.round((learned / lesson.words.length) * 100);
  const idx = state.content.vocabularyLessons.findIndex(function (l) { return l.id === lesson.id; });
  const next = state.content.vocabularyLessons[idx + 1];
  const prev = state.content.vocabularyLessons[idx - 1];

  return {
    html: `
    <div class="container container-narrow">
      <nav class="breadcrumb" aria-label="Замын зураглал">
        <a href="#/vocabulary">Үгийн сан</a>${icon("chevronRight")}<span>${esc(lesson.title)}</span>
      </nav>

      <header class="lesson-hero lesson-hero-pink">
        <div>
          <span class="eyebrow">Үгийн сан · ${idx + 1}-р хичээл</span>
          <h1>${esc(lesson.title)}</h1>
          <p class="lesson-jp-title">${esc(lesson.jp)}</p>
          <p>${esc(lesson.description)}</p>
          <div class="lesson-hero-meta">
            <span>${icon("vocab")} ${lesson.words.length} үг</span>
            <span>${icon("clock")} 10–15 мин</span>
            <span>${icon("cards")} SRS карт</span>
          </div>
        </div>
        <div class="lesson-hero-side">
          <div class="lesson-progress-circle" style="--pct:${state.user ? p : 0}">
            <div><strong>${state.user ? p + "%" : "—"}</strong><small>${state.user ? learned + "/" + lesson.words.length : "Зочин"}</small></div>
          </div>
          <a class="btn btn-dark" href="#/study/vocab-${lesson.id}">${icon("play")} Картаар давтах</a>
        </div>
      </header>

      <section class="vocab-list">
        ${lesson.words.map(function (w, i) {
          const known = isKnown("vocab:" + w.id);
          const label = reviewLabel("vocab:" + w.id);
          return `
          <article class="vocab-row ${known ? "known" : ""}" data-word-search="${esc((w.word + " " + w.hiragana + " " + w.romaji + " " + w.meaning).toLowerCase())}">
            <div class="vocab-index">${String(i + 1).padStart(2, "0")}</div>
            <div class="vocab-content">
              <div class="vocab-topline">
                <span class="vocab-word">${esc(w.word)}</span>
                <span class="vocab-reading">${esc(w.hiragana)}</span>
                <span class="vocab-romaji">${esc(w.romaji)}</span>
                <button type="button" class="speaker-btn" data-speak="${esc(w.word)}" aria-label="${esc(w.word)} дуудлага сонсох">${icon("volume")}</button>
                ${label ? `<span class="status-pill ${known ? "status-known" : "status-learning"}">${icon(known ? "check" : "clock")} ${label}</span>` : ""}
              </div>
              <div class="vocab-meaning">${esc(w.meaning)}</div>
              <div class="vocab-example">
                <button type="button" class="speaker-btn speaker-small" data-speak="${esc(w.example)}" aria-label="Жишээ өгүүлбэр сонсох">${icon("volume")}</button>
                <div><strong>${esc(w.example)}</strong><span>${esc(w.exampleMn)}</span></div>
              </div>
            </div>
          </article>`;
        }).join("")}
      </section>

      <section class="lesson-complete-panel">
        <div>
          <h2>Хичээлээ дуусгах</h2>
          <p>${state.user ? "Дуусгасан хичээл таны явц, өдрийн зорилгод бодитоор тооцогдоно." : "Зочноор үзэж болно. Явцаа хадгалахын тулд үнэгүй бүртгүүлээрэй."}</p>
        </div>
        <div class="lesson-complete-actions">
          ${completeButton("vocabulary", lesson.id)}
          <a class="btn btn-outline" href="#/study/vocab-${lesson.id}">${icon("cards")} Картаар дахин давтах</a>
        </div>
      </section>

      <nav class="lesson-nav">
        ${prev ? `<a href="#/vocabulary/${prev.id}">${icon("arrowLeft")}<span><small>Өмнөх</small><strong>${esc(prev.title)}</strong></span></a>` : "<span></span>"}
        ${next ? `<a class="lesson-nav-next" href="#/vocabulary/${next.id}"><span><small>Дараагийн</small><strong>${esc(next.title)}</strong></span>${icon("arrowRight")}</a>` : "<span></span>"}
      </nav>
    </div>
    `
  };
}

export async function kanjiPage() {
  const c = state.content;
  if (state.user) { await Promise.all([ensureSrs(), ensureDashboard()]); }
  const learnedCount = c.kanji.filter(function (k) { return isKnown("kanji:" + k.id); }).length;
  return {
    html: `
    ${pageHead({
      eyebrow: "Ханз · 漢字",
      title: `${c.stats.kanji} ханз — <span class="marker marker-teal">утга, уншилт, хэрэглээ</span> хамт.`,
      lead: "Он, кун уншилт, монгол утга, түгээмэл үг, жишээ өгүүлбэр, цохилтын тоо. Ханз бүрийг картаар давтаж болно.",
      actions: `<a class="btn btn-outline" href="#/study/kanji-all">${icon("cards")} Бүх ханз</a><a class="btn btn-primary" href="#/study/kanji-k1">${icon("play")} Эхлэх</a>`
    })}

    <section class="toolbar">
      <div class="search-box">
        ${icon("search")}
        <input type="search" id="kanjiSearch" placeholder="Ханз, утга, уншилтаар хайх…" autocomplete="off" aria-label="Ханзаас хайх">
      </div>
      <div class="toolbar-meta">${c.kanji.length} ханз · ${c.kanjiLessons.length} хичээл${state.user ? " · " + learnedCount + " эзэмшсэн" : ""}</div>
    </section>

    ${c.kanjiLessons.map(function (lesson, li) {
      const list = c.kanji.filter(function (k) { return k.lessonId === lesson.id; });
      return `
      <section class="kanji-section" data-kanji-section>
        <div class="kanji-section-head">
          <div>
            <span class="eyebrow">${li + 1}-р хэсэг</span>
            <h2>${esc(lesson.title)}</h2>
            <p>${esc(lesson.description)}</p>
          </div>
          <a class="btn btn-outline btn-sm" href="#/study/kanji-${lesson.id}">${icon("cards")} Картаар үзэх</a>
        </div>
        <div class="kanji-grid">
          ${list.map(function (k) {
            const known = isKnown("kanji:" + k.id);
            return `
            <a class="kanji-tile ${known ? "known" : ""}" href="#/kanji/${k.id}" data-kanji-search="${esc((k.character + " " + k.onyomi + " " + k.kunyomi + " " + k.meaning).toLowerCase())}">
              <div class="kanji-tile-top">
                <span class="kanji-char">${esc(k.character)}</span>
                ${known ? `<span class="kanji-known">${icon("check")}</span>` : ""}
              </div>
              <div class="kanji-meaning">${esc(k.meaning)}</div>
              <div class="kanji-readings"><span>${esc(k.onyomi)}</span><span>${esc(k.kunyomi)}</span></div>
              <div class="kanji-strokes">${k.strokes} цохилт</div>
            </a>`;
          }).join("")}
        </div>
      </section>`;
    }).join("")}
    <div id="kanjiEmpty" class="hidden">${emptyState({ icon: "search", title: "Ханз олдсонгүй", text: "Өөр ханз, утга эсвэл уншилтаар хайж үзээрэй." })}</div>

    <section class="info-strip">
      <div>${icon("kanji")}<span><strong>Он ба кун</strong>Хятад гаралтай уншилт (он) ба япон уншилт (кун) хоёуланг үзнэ.</span></div>
      <div>${icon("cards")}<span><strong>Хэрэглээ</strong>Ханз бүрийн түгээмэл үг, жишээ өгүүлбэрийг цээжил.</span></div>
      <div>${icon("brain")}<span><strong>Давталт</strong>Хэцүү ханз SRS системээр илүү ойр давтагдана.</span></div>
    </section>
    `,
    mount: function () {
      const input = document.getElementById("kanjiSearch");
      const empty = document.getElementById("kanjiEmpty");
      if (!input) return;
      input.addEventListener("input", function () {
        const q = input.value.trim().toLowerCase();
        let total = 0;
        document.querySelectorAll("[data-kanji-section]").forEach(function (section) {
          let shown = 0;
          section.querySelectorAll("[data-kanji-search]").forEach(function (tile) {
            const match = !q || tile.getAttribute("data-kanji-search").indexOf(q) > -1;
            tile.classList.toggle("hidden", !match);
            if (match) shown += 1;
          });
          section.classList.toggle("hidden", shown === 0);
          total += shown;
        });
        empty.classList.toggle("hidden", total > 0);
      });
    }
  };
}

export async function kanjiDetailPage(kanjiId) {
  const k = state.content.kanji.find(function (x) { return x.id === kanjiId; });
  if (!k) {
    return `<div class="container">${emptyState({ icon: "search", title: "Ханз олдсонгүй", text: "Ханзны жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/kanji">Ханз руу буцах</a>' })}</div>`;
  }
  if (state.user) { await Promise.all([ensureSrs(), ensureDashboard()]); }
  const lesson = state.content.kanjiLessons.find(function (l) { return l.id === k.lessonId; });
  const related = state.content.kanji.filter(function (x) { return x.lessonId === k.lessonId && x.id !== k.id; });
  const known = isKnown("kanji:" + k.id);
  const st = state.srs["kanji:" + k.id];

  return {
    html: `
    <div class="container container-narrow">
      <nav class="breadcrumb"><a href="#/kanji">Ханз</a>${icon("chevronRight")}<span>${esc(k.character)}</span></nav>

      <header class="kanji-detail-hero">
        <div class="kanji-big-card">
          <div class="kanji-big-top">
            <span class="pill pill-dark">${esc(lesson ? lesson.title : "Ханз")}</span>
            <button type="button" class="speaker-btn speaker-light" data-speak="${esc(k.character)}" aria-label="Ханзны дуудлага">${icon("volume")}</button>
          </div>
          <div class="kanji-big-char">${esc(k.character)}</div>
          <div class="kanji-big-strokes">${k.strokes} цохилт</div>
          <div class="kanji-big-status">${known ? `<span class="status-pill status-known">${icon("check")} Эзэмшсэн</span>` : `<span class="status-pill">${icon("clock")} ${st ? "Суралцаж байна" : "Шинэ ханз"}</span>`}</div>
        </div>
        <div class="kanji-detail-copy">
          <span class="eyebrow">Ханзны дэлгэрэнгүй</span>
          <h1>${esc(k.character)} — ${esc(k.meaning)}</h1>
          <div class="reading-grid">
            <div><span>Он уншилт</span><strong>${esc(k.onyomi)}</strong></div>
            <div><span>Кун уншилт</span><strong>${esc(k.kunyomi)}</strong></div>
            <div><span>Цохилт</span><strong>${k.strokes}</strong></div>
            <div><span>Хичээл</span><strong>${esc(lesson ? lesson.title : "—")}</strong></div>
          </div>
          <div class="kanji-example-box">
            <div class="example-top"><span class="pill pill-teal">Жишээ</span><button type="button" class="speaker-btn" data-speak="${esc(k.example)}" aria-label="Жишээ сонсох">${icon("volume")}</button></div>
            <p class="jp-example">${esc(k.example)}</p>
            <p class="mn-example">${esc(k.exampleMn)}</p>
          </div>
          <div class="kanji-actions">
            <a class="btn btn-primary" href="#/study/kanji-${k.lessonId}">${icon("cards")} Энэ хичээлийн картууд</a>
            ${completeButton("kanjiLesson", k.lessonId)}
          </div>
        </div>
      </header>

      <section class="detail-section">
        ${sectionHead("Энэ ханзтай үгс", "", "Ханзыг ашигладаг түгээмэл N4 үгс.")}
        <div class="vocab-table">
          ${k.vocabulary.map(function (v) {
            return `<div class="vocab-table-row">
              <div class="vocab-table-jp"><strong>${esc(v.word)}</strong><span>${esc(v.reading)}</span></div>
              <div class="vocab-table-meaning">${esc(v.meaning)}</div>
              <button type="button" class="speaker-btn" data-speak="${esc(v.word)}" aria-label="${esc(v.word)} сонсох">${icon("volume")}</button>
            </div>`;
          }).join("")}
        </div>
      </section>

      ${related.length ? `
      <section class="detail-section">
        ${sectionHead("Ижил хичээлийн ханзнууд", `<a class="link-arrow" href="#/kanji">Бүгдийг үзэх ${icon("arrowRight")}</a>`)}
        <div class="related-kanji">
          ${related.map(function (r) {
            return `<a class="related-kanji-tile" href="#/kanji/${r.id}"><span>${esc(r.character)}</span><small>${esc(r.meaning)}</small></a>`;
          }).join("")}
        </div>
      </section>` : ""}

      <nav class="lesson-nav">
        <a href="#/kanji">${icon("arrowLeft")}<span><small>Буцах</small><strong>Бүх ханз</strong></span></a>
        <a class="lesson-nav-next" href="#/study/kanji-${k.lessonId}"><span><small>Дараагийн алхам</small><strong>Ханзны картууд</strong></span>${icon("arrowRight")}</a>
      </nav>
    </div>
    `
  };
}
