// ============================================================
//  Миний картууд: багц, карт, карт үүсгэгч
// ============================================================
import {
  state, api, icon, esc, toast, openModal, closeModal, confirmDialog,
  clearFormErrors, fieldError, speakJapanese
} from "../core.js";
import { pageHead, sectionHead, emptyState, authGate, statTile, progressBar } from "../components.js";

const CATEGORIES = ["Үгийн сан", "Ханз", "Дүрэм", "Бусад"];

function refresh() {
  window.dispatchEvent(new CustomEvent("n4:refresh"));
}

function deckModal(deck, onDone) {
  const isEdit = !!deck;
  openModal({
    title: isEdit ? "Багц засах" : "Шинэ картын багц",
    body: `
      <form id="deckForm" class="modal-form">
        <label class="field"><span>Багцын нэр <b>*</b></span><input name="name" maxlength="60" required value="${esc(deck ? deck.name : "")}" placeholder="Жишээ: Миний өдөр тутмын үгс"></label>
        <label class="field"><span>Тайлбар</span><textarea name="description" maxlength="300" rows="3" placeholder="Энэ багцад юу сурах вэ?">${esc(deck ? deck.description : "")}</textarea></label>
        <label class="field"><span>Ангилал</span><select name="category">${CATEGORIES.map(function (c) { return `<option ${deck && deck.category === c ? "selected" : ""}>${c}</option>`; }).join("")}</select></label>
        <div class="modal-form-note">${icon("info")} Нэг багцад хамгийн ихдээ 500 карт, нэг хэрэглэгч 50 багц хүртэл үүсгэх боломжтой.</div>
      </form>`,
    actions: [
      { label: "Болих", className: "btn-ghost", onClick: function () { closeModal(); } },
      {
        label: isEdit ? "Хадгалах" : "Багц үүсгэх", className: "btn-primary",
        onClick: async function (root, btn) {
          const form = root.querySelector("#deckForm");
          clearFormErrors(form);
          const name = form.querySelector('[name="name"]').value.trim();
          const description = form.querySelector('[name="description"]').value.trim();
          const category = form.querySelector('[name="category"]').value;
          if (name.length < 2) { fieldError(form, "name", "Багадаа 2 тэмдэгт оруулна уу."); return; }
          btn.disabled = true;
          try {
            if (isEdit) {
              await api("/api/decks/" + encodeURIComponent(deck.id), { method: "PATCH", body: { name: name, description: description, category: category } });
              toast("Багц шинэчлэгдлээ.", "success");
            } else {
              await api("/api/decks", { method: "POST", body: { name: name, description: description, category: category } });
              toast("Шинэ багц үүслээ.", "success");
            }
            closeModal();
            if (state.dashboard) state.dashboard = null;
            if (onDone) onDone(); else refresh();
          } catch (err) {
            toast(err.message, "error");
            btn.disabled = false;
          }
        }
      }
    ]
  });
}

export async function myCardsPage() {
  if (!state.user) {
    return { html: authGate({ title: "Миний картууд", message: "Өөрийн флаш карт үүсгэж, хувийн SRS-ээр суралцахын тулд нэвтэрнэ үү." }) };
  }
  let decks = [];
  try {
    const res = await api("/api/decks");
    decks = res.decks || [];
  } catch (err) {
    return { html: `<div class="container">${emptyState({ icon: "alert", title: "Багц ачаалсангүй", text: err.message })}</div>` };
  }
  const totalCards = decks.reduce(function (s, d) { return s + d.cardCount; }, 0);
  const mastered = decks.reduce(function (s, d) { return s + d.mastered; }, 0);

  return {
    html: `
    ${pageHead({
      eyebrow: "Миний картууд · 私のカード",
      title: 'Өөрийн <span class="marker marker-purple">карт</span> — өөрийн хурдаар.',
      lead: "Япон үг, ханз, жишээ өгүүлбэрээ оруулаад хувийн багц үүсгэ. Нийтийн картын адил SRS интерфейсээр суралцаарай.",
      actions: `<button class="btn btn-primary" id="newDeckBtn">${icon("plus")} Шинэ багц</button>`
    })}

    <section class="flashcard-overview">
      ${statTile({ label: "Миний багц", value: decks.length, sub: "Хувийн", icon: "layers", color: "purple" })}
      ${statTile({ label: "Миний карт", value: totalCards, sub: "Нийт", icon: "cards", color: "pink" })}
      ${statTile({ label: "Эзэмшсэн", value: mastered, sub: "7+ хоног", icon: "brain", color: "teal" })}
      ${statTile({ label: "Хязгаар", value: "500", sub: "Нэг багцад", icon: "info", color: "yellow" })}
    </section>

    <section class="mycards-layout">
      <div class="mycards-main">
        ${decks.length ? `
        <div class="mydeck-grid">
          ${decks.map(function (deck) {
            const p = deck.cardCount ? Math.round((deck.mastered / deck.cardCount) * 100) : 0;
            return `
            <div class="mydeck-card">
              <div class="mydeck-top">
                <span class="mydeck-icon">${icon(deck.category === "Ханз" ? "kanji" : "layers")}</span>
                <span class="pill pill-purple">${esc(deck.category)}</span>
              </div>
              <h3>${esc(deck.name)}</h3>
              <p>${esc(deck.description || "Тайлбаргүй багц")}</p>
              <div class="mydeck-stats"><span>${deck.cardCount} карт</span><span>${deck.mastered} эзэмшсэн</span></div>
              ${progressBar(p, "purple", { thin: true })}
              <div class="mydeck-actions">
                <a class="btn btn-dark btn-sm" href="#/study/deck-${deck.id}">${icon("play")} Суралцах</a>
                <a class="btn btn-outline btn-sm" href="#/decks/${deck.id}">${icon("edit")} Нээх</a>
              </div>
            </div>`;
          }).join("")}
        </div>` : emptyState({
          icon: "layers", title: "Эхний багцаа үүсгээрэй",
          text: "Өөрийн сурахыг хүссэн үг, ханзаар багц үүсгээд, SRS-ээр давтаж эхэл.",
          action: '<button class="btn btn-primary" id="emptyNewDeckBtn">' + icon("plus") + " Шинэ багц үүсгэх</button>"
        })}
      </div>
      <aside class="mycards-side">
        <div class="side-maker-card">
          <span class="side-maker-icon">${icon("sparkle")}</span>
          <h3>Карт үүсгэгч</h3>
          <p>Япон үг, хирагана, ромажи, монгол утга, жишээ өгүүлбэр, тэмдэглэл — бүгдийг нэг картад.</p>
          <ul class="mini-list">
            <li>${icon("check")} Багц тутамд 500 карт хүртэл</li>
            <li>${icon("check")} Багц бүр тусдаа SRS</li>
            <li>${icon("check")} Зөвхөн танд харагдана</li>
          </ul>
          ${decks.length
            ? `<a class="btn btn-primary btn-block" href="#/decks/${decks[0].id}/new">${icon("edit")} Карт бичих</a>`
            : `<button type="button" class="btn btn-primary btn-block" id="sideNewDeckBtn">${icon("plus")} Эхлээд багц үүсгэх</button>`}
          <small class="side-fineprint">* Багц тус бүр 500 карт хүртэл.</small>
        </div>
        <div class="side-tip-card">
          <h3>${icon("info")} Зөвлөмж</h3>
          <p>Нэг картад нэг л утга оруул. Жишээ өгүүлбэртэй карт илүү хурдан цээжигддэг.</p>
        </div>
      </aside>
    </section>
    `,
    mount: function () {
      const open = function () { deckModal(null); };
      const a = document.getElementById("newDeckBtn");
      const b = document.getElementById("emptyNewDeckBtn");
      const c = document.getElementById("sideNewDeckBtn");
      if (a) a.addEventListener("click", open);
      if (b) b.addEventListener("click", open);
      if (c) c.addEventListener("click", open);
    }
  };
}

export async function deckDetailPage(deckId) {
  if (!state.user) {
    return { html: authGate({ title: "Багцаа үзэхийн тулд нэвтэрнэ үү", message: "Энэ багц зөвхөн танд харьяалагдана." }) };
  }
  let deck = null;
  let cards = [];
  try {
    const res = await api("/api/decks/" + encodeURIComponent(deckId));
    deck = res.deck;
    cards = res.cards || [];
  } catch (err) {
    return { html: `<div class="container">${emptyState({ icon: "search", title: "Багц олдсонгүй", text: err.message, action: '<a class="btn btn-primary" href="#/my-cards">Миний картууд</a>' })}</div>` };
  }
  return {
    html: `
    <div class="container">
      <nav class="breadcrumb"><a href="#/my-cards">Миний картууд</a>${icon("chevronRight")}<span>${esc(deck.name)}</span></nav>
      <header class="deck-detail-hero">
        <div>
          <span class="eyebrow">${esc(deck.category)} · Хувийн багц</span>
          <h1>${esc(deck.name)}</h1>
          <p>${esc(deck.description || "Тайлбаргүй багц")}</p>
          <div class="deck-detail-meta">
            <span>${icon("cards")} ${deck.cardCount} карт</span>
            <span>${icon("brain")} ${deck.mastered} эзэмшсэн</span>
            <span>${icon("calendar")} ${new Date(deck.createdAt).toLocaleDateString("mn-MN")}</span>
          </div>
        </div>
        <div class="deck-detail-actions">
          <a class="btn btn-dark" href="#/study/deck-${deck.id}">${icon("play")} Суралцах</a>
          <button class="btn btn-outline" id="editDeckBtn">${icon("edit")} Засах</button>
          <button class="btn btn-danger-ghost" id="deleteDeckBtn">${icon("trash")} Устгах</button>
        </div>
      </header>

      <section class="deck-toolbar">
        <div class="search-box">${icon("search")}<input type="search" id="deckSearch" placeholder="Картаас хайх…" autocomplete="off"></div>
        <a class="btn btn-primary" href="#/decks/${deck.id}/new">${icon("plus")} Шинэ карт</a>
      </section>

      ${cards.length ? `
      <section class="deck-card-list" id="deckCardList">
        ${cards.map(function (c) {
          return `<article class="deck-card-row" data-card-search="${esc((c.front + " " + c.reading + " " + c.back + " " + (c.example || "")).toLowerCase())}">
            <div class="deck-card-jp">
              <strong>${esc(c.front)}</strong>
              <span>${esc(c.reading)} ${c.romaji ? "· " + esc(c.romaji) : ""}</span>
            </div>
            <div class="deck-card-meaning">${esc(c.back)}</div>
            <div class="deck-card-example">${c.example ? esc(c.example) : ""}${c.exampleMn ? `<span>${esc(c.exampleMn)}</span>` : ""}</div>
            <div class="deck-card-actions">
              <button type="button" class="icon-btn" data-speak="${esc(c.front)}" aria-label="Дуудлага">${icon("volume")}</button>
              <a class="icon-btn" href="#/decks/${deck.id}/edit/${c.id}" aria-label="Засах">${icon("edit")}</a>
              <button type="button" class="icon-btn icon-danger" data-delete-card="${c.id}" aria-label="Устгах">${icon("trash")}</button>
            </div>
          </article>`;
        }).join("")}
      </section>
      <div id="deckEmptySearch" class="hidden">${emptyState({ icon: "search", title: "Карт олдсонгүй", text: "Өөр үгээр хайж үзээрэй." })}</div>
      ` : emptyState({
        icon: "cards", title: "Багц хоосон байна",
        text: "Эхний картаа нэмээд суралцаж эхэл.",
        action: `<a class="btn btn-primary" href="#/decks/${deck.id}/new">${icon("plus")} Эхний карт нэмэх</a>`
      })}

      <nav class="lesson-nav">
        <a href="#/my-cards">${icon("arrowLeft")}<span><small>Буцах</small><strong>Миний картууд</strong></span></a>
        <a class="lesson-nav-next" href="#/study/deck-${deck.id}"><span><small>Суралцах</small><strong>${esc(deck.name)}</strong></span>${icon("arrowRight")}</a>
      </nav>
    </div>
    `,
    mount: function () {
      const editBtn = document.getElementById("editDeckBtn");
      const delBtn = document.getElementById("deleteDeckBtn");
      const search = document.getElementById("deckSearch");
      const list = document.getElementById("deckCardList");
      const emptySearch = document.getElementById("deckEmptySearch");
      if (editBtn) editBtn.addEventListener("click", function () { deckModal(deck); });
      if (delBtn) delBtn.addEventListener("click", async function () {
        const ok = await confirmDialog({
          title: "Багцыг устгах уу?",
          message: "«" + deck.name + "» багц болон доторх " + deck.cardCount + " карт бүрэн устах болно. Энэ үйлдлийг буцаах боломжгүй.",
          confirmText: "Тийм, устгах", danger: true
        });
        if (!ok) return;
        try {
          await api("/api/decks/" + encodeURIComponent(deck.id), { method: "DELETE" });
          state.dashboard = null;
          toast("Багц устгагдлаа.", "success");
          location.hash = "#/my-cards";
          refresh();
        } catch (err) { toast(err.message, "error"); }
      });
      if (search && list) {
        search.addEventListener("input", function () {
          const q = search.value.trim().toLowerCase();
          let shown = 0;
          list.querySelectorAll("[data-card-search]").forEach(function (row) {
            const match = !q || row.getAttribute("data-card-search").indexOf(q) > -1;
            row.classList.toggle("hidden", !match);
            if (match) shown += 1;
          });
          if (emptySearch) emptySearch.classList.toggle("hidden", shown > 0);
        });
      }
      document.querySelectorAll("[data-delete-card]").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          const id = btn.getAttribute("data-delete-card");
          const ok = await confirmDialog({ title: "Карт устгах уу?", message: "Энэ карт багцаас бүрэн устах болно.", confirmText: "Устгах", danger: true });
          if (!ok) return;
          try {
            await api("/api/cards/" + encodeURIComponent(id), { method: "DELETE" });
            toast("Карт устгагдлаа.", "success");
            refresh();
          } catch (err) { toast(err.message, "error"); }
        });
      });
    }
  };
}

export async function cardEditorPage(deckId, cardId) {
  if (!state.user) {
    return { html: authGate({ title: "Карт үүсгэхийн тулд нэвтэрнэ үү", message: "Хувийн карт зөвхөн таны бүртгэлд хадгалагдана." }) };
  }
  let deck = null;
  let card = null;
  try {
    const res = await api("/api/decks/" + encodeURIComponent(deckId));
    deck = res.deck;
    if (cardId) card = (res.cards || []).find(function (c) { return c.id === cardId; });
  } catch (err) {
    return { html: `<div class="container">${emptyState({ icon: "alert", title: "Багц олдсонгүй", text: err.message, action: '<a class="btn btn-primary" href="#/my-cards">Миний картууд</a>' })}</div>` };
  }
  if (cardId && !card) {
    return { html: `<div class="container">${emptyState({ icon: "search", title: "Карт олдсонгүй", action: `<a class="btn btn-primary" href="#/decks/${deck.id}">Багц руу буцах</a>` })}</div>` };
  }
  const isEdit = !!card;

  return {
    html: `
    <div class="container">
      <nav class="breadcrumb"><a href="#/my-cards">Миний картууд</a>${icon("chevronRight")}<a href="#/decks/${deck.id}">${esc(deck.name)}</a>${icon("chevronRight")}<span>${isEdit ? "Карт засах" : "Шинэ карт"}</span></nav>

      <div class="maker-layout">
        <section class="maker-form-panel">
          <span class="eyebrow">Карт үүсгэгч · カード作成</span>
          <h1>${isEdit ? "Карт засах" : "Шинэ карт үүсгэх"}</h1>
          <p class="maker-lead">${esc(deck.name)} багцад карт нэмэх.</p>
          <form id="cardForm" class="maker-form" novalidate>
            <label class="field"><span>Япон үг эсвэл хэллэг <b>*</b></span><input name="japanese" maxlength="120" required value="${esc(card ? card.front : "")}" placeholder="例：経験"></label>
            <div class="form-row">
              <label class="field"><span>Хирагана</span><input name="hiragana" maxlength="120" value="${esc(card ? card.reading : "")}" placeholder="けいけん"></label>
              <label class="field"><span>Ромажи (заавал бус)</span><input name="romaji" maxlength="120" value="${esc(card ? card.romaji : "")}" placeholder="keiken"></label>
            </div>
            <label class="field"><span>Монгол утга <b>*</b></span><input name="meaning" maxlength="300" required value="${esc(card ? card.back : "")}" placeholder="туршлага"></label>
            <label class="field"><span>Жишээ өгүүлбэр</span><textarea name="example" maxlength="300" rows="2" placeholder="日本で働いた経験があります。">${esc(card ? card.example : "")}</textarea></label>
            <label class="field"><span>Жишээ өгүүлбэрийн орчуулга</span><textarea name="exampleTranslation" maxlength="300" rows="2" placeholder="Би Японд ажилласан туршлагатай.">${esc(card ? card.exampleMn : "")}</textarea></label>
            <label class="field"><span>Нэмэлт тэмдэглэл</span><textarea name="notes" maxlength="500" rows="2" placeholder="Санах ойлголт, ялгаа, анхаарах зүйл…">${esc(card ? card.note : "")}</textarea></label>
            <div class="maker-actions">
              <button type="submit" class="btn btn-primary btn-lg" id="saveCardBtn">${isEdit ? "Өөрчлөлтийг хадгалах" : "Карт үүсгэх"} ${icon("check")}</button>
              <a class="btn btn-ghost" href="#/decks/${deck.id}">Болих</a>
            </div>
            <div class="maker-note">${icon("lock")} Энэ карт зөвхөн танд харагдана. Хязгаар: багц тутамд 500 карт.</div>
          </form>
        </section>

        <aside class="maker-preview">
          <div class="preview-label">${icon("eye")} Урьдчилан харах</div>
          <div class="preview-card" id="previewCard" role="button" tabindex="0" aria-label="Урьдчилан харах картыг эргүүлэх">
            <div class="preview-inner">
              <div class="preview-face preview-front">
                <div class="preview-top"><span>Асуулт</span><button type="button" class="icon-btn" id="previewSpeak" aria-label="Дуудлага">${icon("volume")}</button></div>
                <div class="preview-word" id="previewWord">${esc(card ? card.front : "経験")}</div>
                <div class="preview-reading" id="previewReading">${esc(card ? card.reading : "けいけん")}</div>
                <div class="preview-hint">Дарж хариултыг харах ${icon("flip")}</div>
              </div>
              <div class="preview-face preview-back">
                <div class="preview-top"><span>Хариулт</span><span class="preview-check">${icon("check")}</span></div>
                <div class="preview-meaning" id="previewMeaning">${esc(card ? card.back : "туршлага")}</div>
                <div class="preview-example" id="previewExample">${esc(card ? card.example : "日本で働いた経験があります。")}</div>
                <div class="preview-example-mn" id="previewExampleMn">${esc(card ? card.exampleMn : "Би Японд ажилласан туршлагатай.")}</div>
              </div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-block" id="flipPreview">${icon("flip")} Картыг эргүүлэх</button>
          <div class="preview-tip">${icon("info")} Энэ бол таны картын бодит урьдчилан харагдац. Хадгалсны дараа SRS суралцах интерфейст гарна.</div>
        </aside>
      </div>
    </div>
    `,
    mount: function () {
      const form = document.getElementById("cardForm");
      const preview = document.getElementById("previewCard");
      const word = document.getElementById("previewWord");
      const reading = document.getElementById("previewReading");
      const meaning = document.getElementById("previewMeaning");
      const example = document.getElementById("previewExample");
      const exampleMn = document.getElementById("previewExampleMn");
      const speakBtn = document.getElementById("previewSpeak");
      const jpInput = form.querySelector('[name="japanese"]');
      const hiraInput = form.querySelector('[name="hiragana"]');
      const meaningInput = form.querySelector('[name="meaning"]');
      const exampleInput = form.querySelector('[name="example"]');
      const exampleMnInput = form.querySelector('[name="exampleTranslation"]');
      function update() {
        word.textContent = jpInput.value || "経験";
        reading.textContent = hiraInput.value || "";
        meaning.textContent = meaningInput.value || "Монгол утга";
        example.textContent = exampleInput.value || "";
        exampleMn.textContent = exampleMnInput.value || "";
      }
      [jpInput, hiraInput, meaningInput, exampleInput, exampleMnInput].forEach(function (el) { el.addEventListener("input", update); });
      function flip() { preview.classList.toggle("flipped"); }
      preview.addEventListener("click", function (e) { if (!e.target.closest("button")) flip(); });
      preview.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      document.getElementById("flipPreview").addEventListener("click", flip);
      speakBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const text = jpInput.value.trim();
        if (text) speakJapanese(text);
      });
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors(form);
        const data = {
          japanese: jpInput.value.trim(),
          hiragana: hiraInput.value.trim(),
          romaji: form.querySelector('[name="romaji"]').value.trim(),
          meaning: meaningInput.value.trim(),
          example: exampleInput.value.trim(),
          exampleTranslation: exampleMnInput.value.trim(),
          notes: form.querySelector('[name="notes"]').value.trim()
        };
        let hasError = false;
        if (!data.japanese) { fieldError(form, "japanese", "Япон үг эсвэл хэллэг оруулна уу."); hasError = true; }
        if (!data.meaning) { fieldError(form, "meaning", "Монгол утга оруулна уу."); hasError = true; }
        if (hasError) return;
        const btn = document.getElementById("saveCardBtn");
        btn.disabled = true;
        btn.innerHTML = "Хадгалж байна…";
        try {
          if (isEdit) {
            await api("/api/cards/" + encodeURIComponent(card.id), { method: "PATCH", body: data });
            toast("Карт шинэчлэгдлээ.", "success");
          } else {
            await api("/api/decks/" + encodeURIComponent(deck.id) + "/cards", { method: "POST", body: data });
            toast("Шинэ карт үүслээ.", "success");
          }
          state.dashboard = null;
          location.hash = "#/decks/" + deck.id;
          refresh();
        } catch (err) {
          toast(err.message, "error");
          btn.disabled = false;
          btn.innerHTML = (isEdit ? "Өөрчлөлтийг хадгалах" : "Карт үүсгэх") + icon("check");
        }
      });
    }
  };
}
