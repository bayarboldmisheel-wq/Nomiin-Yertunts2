// ============================================================
//  Дүрэм, унших, сонсох хичээлүүд
// ============================================================
import { state, icon, esc, ensureDashboard, furiganaHtml, stripFurigana } from "../core.js";
import { pageHead, sectionHead, emptyState, progressBar } from "../components.js";

function doneMark(type, id) {
  return !!(state.user && state.dashboard && state.dashboard.progressMap && state.dashboard.progressMap[type + ":" + id]);
}
function completeBtn(type, id, label) {
  if (!state.user) {
    return `<button class="btn btn-primary" data-requires-auth="Хичээлийн явцаа хадгалахын тулд бүртгүүлэх эсвэл нэвтэрнэ үү.">${icon("check")} ${label || "Хичээл дуусгах"}</button>`;
  }
  const done = doneMark(type, id);
  return `<button class="btn ${done ? "btn-done" : "btn-primary"}" data-complete-type="${esc(type)}" data-complete-id="${esc(id)}" ${done ? "disabled" : ""}>${icon("check")} ${done ? "Дууссан" : (label || "Хичээл дуусгах")}</button>`;
}
function checkQuestionsHtml(questions, prefix) {
  return questions.map(function (q, qi) {
    return `
    <div class="check-question" data-check-question data-answer="${q.answer}">
      <div class="check-q-head"><span class="check-q-num">${qi + 1}</span><p>${esc(q.prompt)}</p></div>
      <div class="check-options">
        ${q.options.map(function (opt, oi) {
          return `<button type="button" class="check-option" data-check-option data-index="${oi}"><span>${String.fromCharCode(65 + oi)}</span>${esc(opt)}</button>`;
        }).join("")}
      </div>
      <div class="check-feedback hidden">${icon("info")}<span>${esc(q.explanation)}</span></div>
    </div>`;
  }).join("");
}
function bindCheckQuestions(root) {
  root.querySelectorAll("[data-check-question]").forEach(function (qEl) {
    const correct = Number(qEl.getAttribute("data-answer"));
    const feedback = qEl.querySelector(".check-feedback");
    qEl.querySelectorAll("[data-check-option]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = Number(btn.getAttribute("data-index"));
        qEl.querySelectorAll("[data-check-option]").forEach(function (b) { b.classList.remove("is-correct", "is-wrong"); });
        btn.classList.add(chosen === correct ? "is-correct" : "is-wrong");
        if (chosen !== correct) {
          const right = qEl.querySelector('[data-index="' + correct + '"]');
          if (right) right.classList.add("is-correct");
        }
        feedback.classList.remove("hidden");
        feedback.classList.toggle("feedback-good", chosen === correct);
        feedback.classList.toggle("feedback-bad", chosen !== correct);
      });
    });
  });
}

export async function grammarPage() {
  if (state.user) { try { await ensureDashboard(); } catch (err) {} }
  const list = state.content.grammar;
  const doneCount = list.filter(function (g) { return doneMark("grammar", g.id); }).length;
  return {
    html: `
    ${pageHead({
      eyebrow: "Дүрэм · 文法",
      title: `<span class="marker marker-purple">${list.length} дүрэм</span>, бүтэц, жишээ, нийтлэг алдааны хамт.`,
      lead: "Эхлэгчдэд ойлгомжтой дарааллаар эрэмбэлсэн N4-ийн гол хэв маягууд. Дүрэм бүр монгол тайлбар, 3 жишээ, дасгалтай.",
      actions: `<a class="btn btn-primary" href="#/grammar/g1">${icon("play")} Эхний дүрэм</a>`
    })}

    ${state.user ? `<section class="toolbar compact"><div class="toolbar-meta">${doneCount}/${list.length} дүрэм дууссан</div>${progressBar(Math.round((doneCount / list.length) * 100), "purple", { thin: true, className: "toolbar-progress" })}</section>` : ""}

    <section class="grammar-list">
      ${list.map(function (g, i) {
        const done = doneMark("grammar", g.id);
        return `
        <a class="grammar-card ${done ? "done" : ""}" href="#/grammar/${g.id}">
          <div class="grammar-order">${String(i + 1).padStart(2, "0")}</div>
          <div class="grammar-card-main">
            <div class="grammar-card-top"><span class="grammar-pattern">${esc(g.pattern)}</span><span class="pill pill-purple">N4</span>${done ? `<span class="status-pill status-known">${icon("check")} Дууссан</span>` : ""}</div>
            <h3>${esc(g.title)}</h3>
            <p>${esc(g.summary)}</p>
            <div class="grammar-structure-mini">${esc(g.structure)}</div>
          </div>
          <span class="grammar-card-arrow">${icon("chevronRight")}</span>
        </a>`;
      }).join("")}
    </section>
    `
  };
}

export async function grammarDetailPage(grammarId) {
  const g = state.content.grammar.find(function (x) { return x.id === grammarId; });
  if (!g) {
    return `<div class="container">${emptyState({ icon: "search", title: "Дүрэм олдсонгүй", text: "Дүрмийн жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/grammar">Дүрэм руу буцах</a>' })}</div>`;
  }
  if (state.user) { try { await ensureDashboard(); } catch (err) {} }
  const list = state.content.grammar;
  const idx = list.findIndex(function (x) { return x.id === g.id; });
  const prev = list[idx - 1];
  const next = list[idx + 1];

  return {
    html: `
    <div class="container container-narrow">
      <nav class="breadcrumb"><a href="#/grammar">Дүрэм</a>${icon("chevronRight")}<span>${esc(g.pattern)}</span></nav>

      <header class="grammar-hero">
        <span class="eyebrow">${g.order}-р дүрэм · N4</span>
        <div class="grammar-hero-pattern">${esc(g.pattern)}</div>
        <h1>${esc(g.title)}</h1>
        <p>${esc(g.summary)}</p>
        <div class="grammar-hero-actions">
          ${completeBtn("grammar", g.id)}
          <a class="btn btn-outline" href="#/practice">${icon("practice")} Шалгалтаар шалгах</a>
        </div>
      </header>

      <section class="detail-section">
        <div class="explain-grid">
          <div class="explain-card explain-main">
            <h2>Тайлбар</h2>
            <p>${esc(g.explanation)}</p>
          </div>
          <div class="explain-card structure-card">
            <h3>${icon("grammar")} Бүтэц</h3>
            <code>${esc(g.structure)}</code>
          </div>
        </div>
      </section>

      <section class="detail-section">
        ${sectionHead("Хэрэглэх дүрэм")}
        <ul class="rule-list">
          ${g.rules.map(function (r) { return `<li>${icon("check")}<span>${esc(r)}</span></li>`; }).join("")}
        </ul>
      </section>

      <section class="detail-section">
        ${sectionHead("Жишээ өгүүлбэрүүд", "", "Дуудлагыг сонсоод давтан хэлж үзээрэй.")}
        <div class="example-list">
          ${g.examples.map(function (ex) {
            return `<div class="example-item">
              <button type="button" class="speaker-btn" data-speak="${esc(ex.jp)}" aria-label="Өгүүлбэр сонсох">${icon("volume")}</button>
              <div><p class="jp-example">${esc(ex.jp)}</p><p class="mn-example">${esc(ex.mn)}</p></div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="detail-section">
        ${sectionHead("Нийтлэг алдаа", "", "Эдгээр алдааг гаргахгүй байхыг анхаар.")}
        <div class="mistake-list">
          ${g.mistakes.map(function (m) {
            return `<div class="mistake-item">
              <div class="mistake-row bad"><span class="mistake-mark">${icon("x")}</span><div><small>Буруу</small><strong>${esc(m.wrong)}</strong></div></div>
              <div class="mistake-row good"><span class="mistake-mark">${icon("check")}</span><div><small>Зөв</small><strong>${esc(m.right)}</strong></div></div>
              <p class="mistake-note">${esc(m.note)}</p>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="detail-section">
        ${sectionHead("Дасгал хийх", "", "Зөв хариултаа сонгоод тайлбарыг үзээрэй.")}
        <div class="grammar-exercises">
          ${g.exercises.map(function (ex, ei) {
            return `
            <div class="grammar-exercise" data-ex-id="${esc(ex.id)}">
              <div class="check-q-head"><span class="check-q-num">${ei + 1}</span><p>${esc(ex.prompt)}</p></div>
              <div class="check-options">
                ${ex.options.map(function (opt, oi) {
                  return `<button type="button" class="check-option" data-ex-option data-index="${oi}"><span>${String.fromCharCode(65 + oi)}</span>${esc(opt)}</button>`;
                }).join("")}
              </div>
              <div class="check-feedback hidden" data-ex-feedback>${icon("info")}<span>${esc(ex.explanation)}</span></div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="lesson-complete-panel">
        <div><h2>Дүрмээ бататгах</h2><p>Дуусгасан дүрэм таны нийт явцад тооцогдоно.</p></div>
        <div class="lesson-complete-actions">${completeBtn("grammar", g.id)}</div>
      </section>

      <nav class="lesson-nav">
        ${prev ? `<a href="#/grammar/${prev.id}">${icon("arrowLeft")}<span><small>Өмнөх</small><strong>${esc(prev.pattern)}</strong></span></a>` : "<span></span>"}
        ${next ? `<a class="lesson-nav-next" href="#/grammar/${next.id}"><span><small>Дараагийн</small><strong>${esc(next.pattern)}</strong></span>${icon("arrowRight")}</a>` : "<span></span>"}
      </nav>
    </div>
    `,
    mount: function () {
      document.querySelectorAll("[data-ex-id]").forEach(function (exEl) {
        const ex = g.exercises.find(function (x) { return x.id === exEl.getAttribute("data-ex-id"); });
        if (!ex) return;
        const feedback = exEl.querySelector("[data-ex-feedback]");
        exEl.querySelectorAll("[data-ex-option]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const chosen = Number(btn.getAttribute("data-index"));
            exEl.querySelectorAll("[data-ex-option]").forEach(function (b) { b.classList.remove("is-correct", "is-wrong"); });
            btn.classList.add(chosen === ex.answer ? "is-correct" : "is-wrong");
            if (chosen !== ex.answer) {
              const right = exEl.querySelector('[data-index="' + ex.answer + '"]');
              if (right) right.classList.add("is-correct");
            }
            feedback.classList.remove("hidden");
            feedback.classList.toggle("feedback-good", chosen === ex.answer);
            feedback.classList.toggle("feedback-bad", chosen !== ex.answer);
          });
        });
      });
    }
  };
}

export async function readingPage() {
  if (state.user) { try { await ensureDashboard(); } catch (err) {} }
  const list = state.content.reading;
  return {
    html: `
    ${pageHead({
      eyebrow: "Унших дасгал · 読解",
      title: 'Богино эх, <span class="marker marker-blue">фуригана</span>, ойлголтын асуулт.',
      lead: "N4 түвшний бодит амьдралын сэдэвтэй эхнүүд. Фуригана, монгол орчуулга, үгийн тайлбар, асуултын хариултын тайлбартай.",
      actions: `<a class="btn btn-primary" href="#/reading/r1">${icon("book")} Эхний эх</a>`
    })}

    <section class="reading-grid">
      ${list.map(function (r, i) {
        const done = doneMark("reading", r.id);
        return `
        <a class="reading-card ${done ? "done" : ""}" href="#/reading/${r.id}">
          <div class="reading-card-top">
            <span class="lesson-number">${String(i + 1).padStart(2, "0")}</span>
            <span class="pill pill-blue">${icon("clock")} ${r.minutes} мин</span>
            ${done ? `<span class="status-pill status-known">${icon("check")} Дууссан</span>` : ""}
          </div>
          <div class="reading-jp">${esc(r.jp)}</div>
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.intro)}</p>
          <div class="reading-card-meta">
            <span>${icon("practice")} ${r.questions.length} асуулт</span>
            <span>${icon("book")} ${r.vocabulary.length} үг</span>
          </div>
          <span class="lesson-card-link">Унших ${icon("arrowRight")}</span>
        </a>`;
      }).join("")}
    </section>

    <section class="info-strip">
      <div>${icon("reading")}<span><strong>Фуригана</strong>Ханзны дээрх уншилтыг асаах, унтраах боломжтой.</span></div>
      <div>${icon("book")}<span><strong>Орчуулга</strong>Эхаа ойлгосны дараа монгол орчуулгатай тулгаж шалга.</span></div>
      <div>${icon("check")}<span><strong>Ойлголт</strong>Асуулт бүрийн зөв хариулт, тайлбарыг шууд үзнэ.</span></div>
    </section>
    `
  };
}

export async function readingDetailPage(readingId) {
  const r = state.content.reading.find(function (x) { return x.id === readingId; });
  if (!r) {
    return `<div class="container">${emptyState({ icon: "search", title: "Эх олдсонгүй", text: "Унших дасгалын жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/reading">Унших дасгал руу буцах</a>' })}</div>`;
  }
  if (state.user) { try { await ensureDashboard(); } catch (err) {} }
  const list = state.content.reading;
  const idx = list.findIndex(function (x) { return x.id === r.id; });
  const next = list[idx + 1];
  const prev = list[idx - 1];

  return {
    html: `
    <div class="container container-narrow">
      <nav class="breadcrumb"><a href="#/reading">Унших дасгал</a>${icon("chevronRight")}<span>${esc(r.title)}</span></nav>

      <header class="reading-hero">
        <span class="eyebrow">Унших дасгал · ${r.jp}</span>
        <h1>${esc(r.title)}</h1>
        <p>${esc(r.intro)}</p>
        <div class="reading-hero-meta">
          <span>${icon("clock")} ${r.minutes} мин</span>
          <span>${icon("practice")} ${r.questions.length} ойлголтын асуулт</span>
          <span class="pill pill-blue">N4</span>
        </div>
      </header>

      <section class="reader-card">
        <div class="reader-toolbar">
          <div class="seg-control">
            <button type="button" class="seg-btn active" data-furigana-on>Фуриганатай</button>
            <button type="button" class="seg-btn" data-furigana-off>Фуриганагүй</button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-toggle-translation>${icon("eye")} Орчуулга харах</button>
        </div>
        <div class="reading-text" id="readingText">${furiganaHtml(r.text)}</div>
        <div class="reading-translation hidden" id="readingTranslation">
          <span class="pill pill-purple">Монгол орчуулга</span>
          <p>${esc(r.translation)}</p>
        </div>
      </section>

      <section class="detail-section">
        ${sectionHead("Үгийн тайлбар", "", "Эхэд гарсан чухал үгс.")}
        <div class="vocab-table">
          ${r.vocabulary.map(function (v) {
            return `<div class="vocab-table-row">
              <div class="vocab-table-jp"><strong>${esc(v.word)}</strong><span>${esc(v.reading)}</span></div>
              <div class="vocab-table-meaning">${esc(v.meaning)}</div>
              <button type="button" class="speaker-btn" data-speak="${esc(v.word)}" aria-label="${esc(v.word)} сонсох">${icon("volume")}</button>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="detail-section">
        ${sectionHead("Ойлголтын асуултууд", "", "Хариултаа сонгоод зөв эсэхээ шалгаарай.")}
        <div class="check-questions">${checkQuestionsHtml(r.questions)}</div>
      </section>

      <section class="lesson-complete-panel">
        <div><h2>Эхээ уншиж дуусгалаа уу?</h2><p>Явцаа хадгалаад дараагийн эх рүү шилжээрэй.</p></div>
        <div class="lesson-complete-actions">${completeBtn("reading", r.id)}</div>
      </section>

      <nav class="lesson-nav">
        ${prev ? `<a href="#/reading/${prev.id}">${icon("arrowLeft")}<span><small>Өмнөх</small><strong>${esc(prev.title)}</strong></span></a>` : "<span></span>"}
        ${next ? `<a class="lesson-nav-next" href="#/reading/${next.id}"><span><small>Дараагийн</small><strong>${esc(next.title)}</strong></span>${icon("arrowRight")}</a>` : "<span></span>"}
      </nav>
    </div>
    `,
    mount: function () {
      const text = document.getElementById("readingText");
      const onBtn = document.querySelector("[data-furigana-on]");
      const offBtn = document.querySelector("[data-furigana-off]");
      const transBtn = document.querySelector("[data-toggle-translation]");
      const trans = document.getElementById("readingTranslation");
      if (onBtn && offBtn) {
        onBtn.addEventListener("click", function () {
          text.classList.remove("no-furigana");
          onBtn.classList.add("active"); offBtn.classList.remove("active");
        });
        offBtn.addEventListener("click", function () {
          text.classList.add("no-furigana");
          offBtn.classList.add("active"); onBtn.classList.remove("active");
        });
      }
      if (transBtn && trans) {
        transBtn.addEventListener("click", function () {
          const hidden = trans.classList.toggle("hidden");
          transBtn.innerHTML = icon("eye") + " " + (hidden ? "Орчуулга харах" : "Орчуулга нуух");
        });
      }
      bindCheckQuestions(document);
    }
  };
}

export async function listeningPage() {
  if (state.user) { try { await ensureDashboard(); } catch (err) {} }
  const list = state.content.listening;
  return {
    html: `
    ${pageHead({
      eyebrow: "Сонсох дасгал · 聴解",
      title: 'Яриаг сонсож, <span class="marker marker-yellow">ойлголтоо</span> шалга.',
      lead: "Бодит нөхцөл байдлын яриа, транскрипт, монгол орчуулга, үгийн тайлбар. Аудио файл орох хүртэл хөтчийн япон дуу хоолой ашиглана.",
      actions: `<a class="btn btn-primary" href="#/listening/l1">${icon("listening")} Эхний яриа</a>`
    })}

    <section class="reading-grid">
      ${list.map(function (l, i) {
        const done = doneMark("listening", l.id);
        return `
        <a class="reading-card listening-card ${done ? "done" : ""}" href="#/listening/${l.id}">
          <div class="reading-card-top">
            <span class="lesson-number">${String(i + 1).padStart(2, "0")}</span>
            <span class="pill pill-yellow">${icon("clock")} ${l.minutes} мин</span>
            ${done ? `<span class="status-pill status-known">${icon("check")} Дууссан</span>` : ""}
          </div>
          <div class="listening-wave" aria-hidden="true">
            ${Array.from({ length: 18 }).map(function (_, wi) { return `<span style="height:${20 + ((wi * 13) % 34)}%"></span>`; }).join("")}
          </div>
          <div class="reading-jp">${esc(l.jp)}</div>
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.description)}</p>
          <div class="reading-card-meta">
            <span>${icon("practice")} ${l.questions.length} асуулт</span>
            <span>${icon("listening")} ${l.audioUrl ? "Аудио" : "Хөтчийн дуу"}</span>
          </div>
          <span class="lesson-card-link">Сонсох ${icon("arrowRight")}</span>
        </a>`;
      }).join("")}
    </section>

    <section class="info-strip">
      <div>${icon("listening")}<span><strong>Дуу</strong>Аудио файл байхгүй үед хөтчийн япон TTS ашиглана. Хуурамч тоглуулагч байхгүй.</span></div>
      <div>${icon("reading")}<span><strong>Транскрипт</strong>Хэрэгтэй үед ярианы текст, орчуулгыг нээж шалга.</span></div>
      <div>${icon("info")}<span><strong>Тайлбар</strong>Чухал хэллэг, хэлбэрийг монголоор тайлбарласан.</span></div>
    </section>
    `
  };
}

export async function listeningDetailPage(listeningId) {
  const l = state.content.listening.find(function (x) { return x.id === listeningId; });
  if (!l) {
    return `<div class="container">${emptyState({ icon: "search", title: "Яриа олдсонгүй", text: "Сонсох дасгалын жагсаалтаас сонгоно уу.", action: '<a class="btn btn-primary" href="#/listening">Сонсох дасгал руу буцах</a>' })}</div>`;
  }
  if (state.user) { try { await ensureDashboard(); } catch (err) {} }
  const list = state.content.listening;
  const idx = list.findIndex(function (x) { return x.id === l.id; });
  const next = list[idx + 1];
  const prev = list[idx - 1];

  return {
    html: `
    <div class="container container-narrow">
      <nav class="breadcrumb"><a href="#/listening">Сонсох дасгал</a>${icon("chevronRight")}<span>${esc(l.title)}</span></nav>

      <header class="reading-hero listening-hero">
        <span class="eyebrow">Сонсох дасгал · ${l.jp}</span>
        <h1>${esc(l.title)}</h1>
        <p>${esc(l.description)}</p>
        <div class="reading-hero-meta">
          <span>${icon("clock")} ${l.minutes} мин</span>
          <span>${icon("practice")} ${l.questions.length} асуулт</span>
          <span class="pill pill-yellow">N4</span>
        </div>
      </header>

      <section class="audio-panel">
        <div class="audio-wave" aria-hidden="true">
          ${Array.from({ length: 32 }).map(function (_, wi) { return `<span style="height:${18 + ((wi * 17) % 52)}%"></span>`; }).join("")}
        </div>
        <div class="audio-main">
          <span class="audio-icon">${icon("listening")}</span>
          <div>
            <h2>Яриаг сонсох</h2>
            ${l.audioUrl
              ? `<audio controls preload="none" src="${esc(l.audioUrl)}" class="audio-element">Таны хөтөч аудио тоглуулахыг дэмжихгүй.</audio>`
              : `<p>Аудио файл хараахан ороогүй. Одоогоор хөтчийн япон дуу хоолойгоор сонсох боломжтой.</p>
                 <div class="audio-actions">
                   <button type="button" class="btn btn-primary" data-speak="${esc(l.transcript.replace(/\n/g, "。"))}">${icon("play")} Яриаг сонсох</button>
                   <span class="audio-note">${icon("info")} Хөтөч япон дуу хоолойг дэмжихгүй бол транскриптийг уншина уу.</span>
                 </div>`
            }
          </div>
        </div>
        <div class="audio-controls">
          <button type="button" class="btn btn-outline btn-sm" data-toggle-transcript>${icon("reading")} Транскрипт харах</button>
          <button type="button" class="btn btn-outline btn-sm" data-toggle-audio-translation>${icon("eye")} Орчуулга</button>
        </div>
        <div class="transcript-box hidden" id="transcriptBox">
          <div class="transcript-block">
            <span class="pill pill-dark">Япон транскрипт</span>
            <p>${esc(l.transcript).replace(/\n/g, "<br>")}</p>
          </div>
          <div class="transcript-block transcript-mn hidden" id="audioTranslation">
            <span class="pill pill-purple">Монгол орчуулга</span>
            <p>${esc(l.transcriptMn).replace(/\n/g, "<br>")}</p>
          </div>
        </div>
      </section>

      <section class="detail-section">
        ${sectionHead("Чухал хэллэг ба тайлбар", "", "Ярианы гол хэллэгүүдийг монголоор тайлбарлав.")}
        <ul class="notes-list">
          ${l.notes.map(function (n) { return `<li>${icon("info")}<span>${esc(n)}</span></li>`; }).join("")}
        </ul>
      </section>

      <section class="detail-section">
        ${sectionHead("Ойлголтын асуултууд", "", "Эхлээд сонсоод, дараа нь хариултаа шалгаарай.")}
        <div class="check-questions">${checkQuestionsHtml(l.questions)}</div>
      </section>

      <section class="lesson-complete-panel">
        <div><h2>Сонсож дуусгалаа уу?</h2><p>Дуусгасан дасгал таны явцад тооцогдоно.</p></div>
        <div class="lesson-complete-actions">${completeBtn("listening", l.id)}</div>
      </section>

      <nav class="lesson-nav">
        ${prev ? `<a href="#/listening/${prev.id}">${icon("arrowLeft")}<span><small>Өмнөх</small><strong>${esc(prev.title)}</strong></span></a>` : "<span></span>"}
        ${next ? `<a class="lesson-nav-next" href="#/listening/${next.id}"><span><small>Дараагийн</small><strong>${esc(next.title)}</strong></span>${icon("arrowRight")}</a>` : "<span></span>"}
      </nav>
    </div>
    `,
    mount: function () {
      const tBtn = document.querySelector("[data-toggle-transcript]");
      const box = document.getElementById("transcriptBox");
      const aBtn = document.querySelector("[data-toggle-audio-translation]");
      const trans = document.getElementById("audioTranslation");
      if (tBtn && box) {
        tBtn.addEventListener("click", function () {
          const hidden = box.classList.toggle("hidden");
          tBtn.innerHTML = icon("reading") + " " + (hidden ? "Транскрипт харах" : "Транскрипт нуух");
        });
      }
      if (aBtn && trans) {
        aBtn.addEventListener("click", function () {
          const hidden = trans.classList.toggle("hidden");
          aBtn.innerHTML = icon("eye") + " " + (hidden ? "Орчуулга" : "Орчуулга нуух");
        });
      }
      bindCheckQuestions(document);
    }
  };
}
