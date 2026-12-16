// ============================================================
//  N4 Академи — цөм туслах функцууд
// ============================================================

export const state = {
  user: null,
  me: { streak: 0, dueCount: 0, today: null },
  content: null,
  dashboard: null,
  srs: {},
  bookmarks: [],
  guest: { done: new Set(), difficult: new Set(), reviews: {} },
  redirectAfterAuth: null,
  mobileOpen: false,
  userMenuOpen: false
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function api(path, options) {
  const opts = Object.assign({ method: "GET", credentials: "same-origin", headers: {} }, options || {});
  if (opts.body && typeof opts.body !== "string") {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(opts.body);
  }
  let res;
  try {
    res = await fetch(path, opts);
  } catch (err) {
    throw new ApiError("Сүлжээний алдаа. Интернэт холболтоо шалгана уу.", 0);
  }
  let data = null;
  try { data = await res.json(); } catch (err) { data = null; }
  if (!res.ok || (data && data.ok === false)) {
    const message = (data && (data.error || data.алдаа)) || "Алдаа гарлаа. Дахин оролдоно уу.";
    throw new ApiError(message, res.status);
  }
  return data || {};
}

export async function loadContent() {
  if (state.content) return state.content;
  const res = await api("/api/content");
  state.content = res.content;
  return state.content;
}

export async function refreshMe() {
  try {
    const res = await api("/api/auth/me");
    state.user = res.user || null;
    state.me = { streak: res.streak || 0, dueCount: res.dueCount || 0, today: res.today || null };
    return res;
  } catch (err) {
    state.user = null;
    state.me = { streak: 0, dueCount: 0, today: null };
    return null;
  }
}

export async function ensureSrs(force) {
  if (!state.user) return {};
  if (state.srs && Object.keys(state.srs).length && !force) return state.srs;
  try {
    const res = await api("/api/srs");
    state.srs = res.srs || {};
    state.me.dueCount = res.dueCount || 0;
  } catch (err) {
    state.srs = {};
  }
  return state.srs;
}

export async function ensureBookmarks(force) {
  if (!state.user) { state.bookmarks = []; return []; }
  if (state.bookmarks.length && !force) return state.bookmarks;
  try {
    const res = await api("/api/bookmarks");
    state.bookmarks = res.bookmarks || [];
  } catch (err) {
    state.bookmarks = [];
  }
  return state.bookmarks;
}

export async function ensureDashboard(force) {
  if (!state.user) return null;
  if (state.dashboard && !force) return state.dashboard;
  const res = await api("/api/dashboard");
  state.dashboard = res.dashboard;
  return res.dashboard;
}

export function clearUserState() {
  state.user = null;
  state.me = { streak: 0, dueCount: 0, today: null };
  state.dashboard = null;
  state.srs = {};
  state.bookmarks = [];
}

export function syncHeaderStreak() {
  const streak = Number(state.me && state.me.streak) || 0;
  const pill = document.querySelector(".streak-pill strong");
  if (pill) pill.textContent = String(streak);
  const mobile = document.querySelector(".mobile-user small");
  if (mobile) mobile.innerHTML = icon("flame") + " " + streak + " өдрийн цуваа";
}

// ---------- HTML escaping ----------
export function esc(value) {
  return String(value === null || value === undefined ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
export const escapeAttr = esc;

// ---------- Дүрснүүд ----------
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  courses: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  vocab: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v14H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/><path d="M9 8h7M9 12h5"/>',
  kanji: '<path d="M4 4h16M4 20h16"/><path d="M7 4v4M17 4v4M7 16v4M17 16v4"/><path d="M9 9h6v6H9z"/>',
  grammar: '<path d="M4 4h16v16H4z" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  reading: '<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 22.5z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H13v17h5.5a2.5 2.5 0 1 1 2.5 2.5z"/>',
  listening: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2z"/><path d="M20 14a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2z"/>',
  practice: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
  cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/><path d="M7 11h5M7 15h4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 5a4 4 0 0 1 0 7M18 21a7 7 0 0 0-3-5.7"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  flame: '<path d="M12 22c4 0 7-2.8 7-6.8 0-3.1-1.7-5.1-3.4-7.2C14 6.3 12.7 4.3 12.4 2c-1 1.9-1.6 3.8-1.6 5.6 0 1.4.4 2.4 1 3.2-2-.4-3.1-1.8-3.6-3.4-.8 1.6-1.2 3.4-1.2 5.1C7 17.4 8.6 22 12 22z"/><path d="M12 22c-1.8 0-3-1.4-3-3.1 0-1.5.9-2.5 1.8-3.6.6-.7 1.1-1.5 1.2-2.5 1.3 1.3 2.9 2.8 2.9 5.1 0 1.7-1 4.1-2.9 4.1z"/>',
  sparkle: '<path d="m12 2 2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  x: '<path d="m5 5 14 14M19 5 5 19"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6"/><path d="M10 11v5M14 11v5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.4-4.4"/>',
  shuffle: '<path d="M16 3h5v5M4 20l17-17M21 16v5h-5M4 4l5 5M15 15l6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  play: '<path d="m7 4 13 8-13 8z"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="m3 3 18 18"/><path d="M10.6 5.2A11.8 11.8 0 0 1 12 5c6.5 0 10 7 10 7a17.7 17.7 0 0 1-3.2 4.1M6.6 6.6A17.4 17.4 0 0 0 2 12s3.5 7 10 7a10.6 10.6 0 0 0 5.4-1.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9M16 3l4 4M14 5l3 3"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  bookmarkFilled: '<path d="M6 3h12v18l-6-4.5L6 21z" fill="currentColor"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
  inbox: '<path d="M4 4h16v16H4z" rx="2"/><path d="M4 14h5l2 2h2l2-2h5"/>',
  filter: '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
  alert: '<path d="M12 3 2 21h20z"/><path d="M12 9v5M12 18h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  external: '<path d="M14 3h7v7M21 3 10 14"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
  flip: '<path d="M3 8a3 3 0 0 1 3-3h9"/><path d="m12 2 3 3-3 3"/><path d="M21 16a3 3 0 0 1-3 3H9"/><path d="m12 22-3-3 3-3"/>',
  brain: '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 6 17a3 3 0 0 0 3 4 3 3 0 0 0 3-3V3z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2A3 3 0 0 1 18 17a3 3 0 0 1-3 4 3 3 0 0 1-3-3V3z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  flag: '<path d="M4 22V3h12l-2 4 2 4H4"/>',
  graduation: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>'
};

export function icon(name, cls) {
  const path = ICONS[name] || ICONS.info;
  return `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

// ---------- Мэдэгдэл ----------
export function toast(message, type) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = "toast toast-" + (type || "info");
  const iconName = type === "success" ? "check" : type === "error" ? "alert" : "info";
  el.innerHTML = icon(iconName) + "<span></span>";
  el.querySelector("span").textContent = message;
  root.appendChild(el);
  requestAnimationFrame(function () { el.classList.add("show"); });
  setTimeout(function () {
    el.classList.remove("show");
    setTimeout(function () { el.remove(); }, 250);
  }, 4200);
}

// ---------- Модал ----------
let escHandler = null;

export function closeModal() {
  const root = document.getElementById("modal-root");
  if (root) root.innerHTML = "";
  document.body.classList.remove("modal-open");
  if (escHandler) { document.removeEventListener("keydown", escHandler); escHandler = null; }
}

export function openModal(options) {
  const root = document.getElementById("modal-root");
  if (!root) return null;
  closeModal();
  const opts = options || {};
  const actions = (opts.actions || []).map(function (a, i) {
    return `<button type="button" class="btn ${a.className || "btn-outline"}" data-modal-action="${i}">${a.label}</button>`;
  }).join("");
  root.innerHTML = `
    <div class="modal-backdrop" data-modal-backdrop>
      <div class="modal ${opts.className || ""}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <h2 id="modal-title">${esc(opts.title || "")}</h2>
          <button type="button" class="icon-btn" data-modal-close aria-label="Хаах">${icon("close")}</button>
        </div>
        <div class="modal-body">${opts.body || ""}</div>
        ${actions ? `<div class="modal-actions">${actions}</div>` : ""}
      </div>
    </div>`;
  document.body.classList.add("modal-open");
  const backdrop = root.querySelector("[data-modal-backdrop]");
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeModal();
    if (e.target.closest("[data-modal-close]")) closeModal();
  });
  const actionButtons = root.querySelectorAll("[data-modal-action]");
  actionButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = Number(btn.getAttribute("data-modal-action"));
      const action = (opts.actions || [])[idx];
      if (action && typeof action.onClick === "function") action.onClick(root, btn);
      else closeModal();
    });
  });
  escHandler = function (e) { if (e.key === "Escape") closeModal(); };
  document.addEventListener("keydown", escHandler);
  const first = root.querySelector(".modal input, .modal textarea, .modal select, .modal button");
  if (first) setTimeout(function () { first.focus(); }, 60);
  if (typeof opts.onMount === "function") opts.onMount(root);
  return root.querySelector(".modal");
}

export function confirmDialog(options) {
  const opts = options || {};
  return new Promise(function (resolve) {
    let settled = false;
    openModal({
      title: opts.title || "Баталгаажуулах",
      body: `<p class="modal-text">${esc(opts.message || "Та үргэлжлүүлэхдээ итгэлтэй байна уу?")}</p>`,
      actions: [
        { label: opts.cancelText || "Болих", className: "btn-ghost", onClick: function () { if (!settled) { settled = true; resolve(false); } closeModal(); } },
        { label: opts.confirmText || "Тийм", className: opts.danger ? "btn-danger" : "btn-primary", onClick: function () { if (!settled) { settled = true; resolve(true); } closeModal(); } }
      ]
    });
    const root = document.getElementById("modal-root");
    if (root) {
      root.addEventListener("click", function (e) {
        if (e.target.closest("[data-modal-close]") || e.target.hasAttribute("data-modal-backdrop")) {
          if (!settled) { settled = true; resolve(false); }
        }
      });
    }
  });
}

export function authPrompt(message, feature) {
  state.redirectAfterAuth = location.hash || "#/dashboard";
  const title = feature ? feature + " — бүртгэл шаардлагатай" : "Бүртгэл эсвэл нэвтрэлт шаардлагатай";
  openModal({
    title: title,
    body: `
      <div class="auth-prompt">
        <div class="auth-prompt-icon">${icon("lock")}</div>
        <p>${esc(message || "Энэ боломжийг ашиглахын тулд үнэгүй бүртгүүлэх эсвэл нэвтэрнэ үү. Таны карт, явц, статистик зөвхөн танд харагдана.")}</p>
        <ul class="mini-list">
          <li>${icon("check")} Хувийн флаш карт үүсгэх</li>
          <li>${icon("check")} Явц, цуваа, зорилгоо хадгалах</li>
          <li>${icon("check")} Статистик, түүхээ харах</li>
        </ul>
      </div>`,
    actions: [
      { label: "Нэвтрэх", className: "btn-outline", onClick: function () { closeModal(); navigate("/login"); } },
      { label: "Үнэгүй бүртгүүлэх", className: "btn-primary", onClick: function () { closeModal(); navigate("/register"); } }
    ]
  });
}

// ---------- Навигаци ----------
export function getRoute() {
  let hash = location.hash || "#/";
  if (hash === "#" || hash === "") hash = "#/";
  let raw = hash.replace(/^#/, "");
  if (!raw.startsWith("/")) raw = "/" + raw;
  const qIndex = raw.indexOf("?");
  let query = new URLSearchParams();
  if (qIndex > -1) {
    query = new URLSearchParams(raw.slice(qIndex + 1));
    raw = raw.slice(0, qIndex);
  }
  return { path: raw.replace(/\/+$/, "") || "/", query: query };
}

export function navigate(path) {
  const target = "#" + (path.startsWith("/") ? path : "/" + path);
  if (location.hash === target) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    location.hash = target;
  }
}

// ---------- Огноо ----------
const MONTHS = ["1-р сар", "2-р сар", "3-р сар", "4-р сар", "5-р сар", "6-р сар", "7-р сар", "8-р сар", "9-р сар", "10-р сар", "11-р сар", "12-р сар"];
const WEEKDAYS = ["Ням", "Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба"];

export function parseDate(value) {
  if (value instanceof Date) return value;
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return new Date(value + "T00:00:00");
  return new Date(value);
}
export function formatDate(value, withWeekday) {
  const d = parseDate(value);
  if (isNaN(d.getTime())) return "";
  const base = d.getFullYear() + " оны " + MONTHS[d.getMonth()] + "ын " + d.getDate();
  return withWeekday ? base + ", " + WEEKDAYS[d.getDay()] : base;
}
export function formatShortDate(value) {
  const d = parseDate(value);
  if (isNaN(d.getTime())) return "";
  return String(d.getMonth() + 1).padStart(2, "0") + "." + String(d.getDate()).padStart(2, "0");
}
export function formatTime(value) {
  const d = parseDate(value);
  if (isNaN(d.getTime())) return "";
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
export function weekdayShort(value) {
  const d = parseDate(value);
  return WEEKDAYS[d.getDay()];
}
export function daysBetweenWords(dateStr) {
  const d = parseDate(dateStr);
  const today = new Date();
  const diff = Math.floor((today.setHours(0, 0, 0, 0) - d.setHours(0, 0, 0, 0)) / 86400000);
  if (diff === 0) return "Өнөөдөр";
  if (diff === 1) return "Өчигдөр";
  return diff + " өдрийн өмнө";
}
export function formatDuration(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  if (s < 60) return s + " сек";
  const m = Math.round(s / 60);
  if (m < 60) return m + " мин";
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return h + " цаг" + (rest ? " " + rest + " мин" : "");
}
export function todayLabel() {
  return formatDate(new Date(), true);
}

// ---------- Бусад ----------
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
export function pct(done, total) {
  if (!total) return 0;
  return Math.min(100, Math.round((Number(done) / Number(total)) * 100));
}
export function furiganaHtml(text) {
  return esc(text).replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g, function (m, base, reading) {
    return "<ruby>" + base + "<rt>" + reading + "</rt></ruby>";
  });
}
export function stripFurigana(text) {
  return String(text || "").replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g, "$1");
}
export function findVocabById(id) {
  if (!state.content) return null;
  for (const lesson of state.content.vocabularyLessons) {
    const word = lesson.words.find(function (w) { return w.id === id; });
    if (word) return { lesson: lesson, word: word };
  }
  return null;
}
export function findKanjiById(id) {
  if (!state.content) return null;
  return state.content.kanji.find(function (k) { return k.id === id; }) || null;
}
export function hasJapaneseVoice() {
  if (!("speechSynthesis" in window)) return false;
  return speechSynthesis.getVoices().some(function (v) { return String(v.lang || "").toLowerCase().indexOf("ja") === 0; });
}
export function speakJapanese(text) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    toast("Таны хөтөч дуу ярих боломжгүй байна. Аудио файл удахгүй нэмэгдэнэ.", "info");
    return false;
  }
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(String(text || ""));
    utterance.lang = "ja-JP";
    utterance.rate = 0.82;
    utterance.pitch = 1;
    const voices = speechSynthesis.getVoices();
    const jaVoice = voices.find(function (v) { return String(v.lang || "").toLowerCase().indexOf("ja") === 0; });
    if (jaVoice) utterance.voice = jaVoice;
    speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    toast("Дуу тоглуулахад алдаа гарлаа.", "error");
    return false;
  }
}
export function debounce(fn, wait) {
  let timer = null;
  return function () {
    const args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function () { fn.apply(null, args); }, wait || 200);
  };
}
export function fieldError(form, name, message) {
  const field = form.querySelector(`[name="${name}"]`);
  if (!field) return;
  field.classList.add("invalid");
  let note = field.parentElement.querySelector(".field-error");
  if (!note) {
    note = document.createElement("span");
    note.className = "field-error";
    field.parentElement.appendChild(note);
  }
  note.textContent = message;
}
export function clearFormErrors(form) {
  form.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
  form.querySelectorAll(".field-error").forEach(function (el) { el.remove(); });
}
