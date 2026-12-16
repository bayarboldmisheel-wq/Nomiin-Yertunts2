// ============================================================
//  N4 Академи — Node.js сервер (нэмэлт framework-гүй)
//  DATABASE_URL байвал PostgreSQL, эс бөгөөс локал JSON сан.
//  Ажиллуулах:  node server.js  →  http://localhost:3000
// ============================================================
const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const crypto = require("crypto");
const store = process.env.DATABASE_URL ? require("./server/pg-store") : require("./server/store");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const COOKIE_NAME = "n4_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;
const SECURE_COOKIE_FORCED = String(process.env.N4_SECURE_COOKIE || "") === "1";
const IS_PROD = process.env.NODE_ENV === "production";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav"
};

const CSP = "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; " +
  "script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data:; connect-src 'self'; " +
  "media-src 'self' https://translate.google.com; form-action 'self'";

const ATTEMPTS = new Map();
function rateLimit(key, max, windowMs) {
  const now = Date.now();
  if (ATTEMPTS.size > 5000) {
    ATTEMPTS.forEach(function (val, k) { if (now - val.start > 15 * 60 * 1000) ATTEMPTS.delete(k); });
  }
  const entry = ATTEMPTS.get(key);
  if (!entry || now - entry.start > windowMs) {
    ATTEMPTS.set(key, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

function sendJson(res, status, payload, opts) {
  const body = JSON.stringify(payload);
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": (opts && opts.cacheControl) || "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin"
  };
  const req = res.n4Req;
  const accept = req ? String(req.headers["accept-encoding"] || "") : "";
  if (body.length > 1024 && /(^|,)\s*gzip\b/.test(accept)) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    res.writeHead(status, headers);
    res.end(zlib.gzipSync(body));
    return;
  }
  res.writeHead(status, headers);
  res.end(body);
}

function readBody(req) {
  return new Promise(function (resolve) {
    let raw = "";
    let tooLarge = false;
    req.on("data", function (chunk) {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) { tooLarge = true; req.destroy(); }
    });
    req.on("end", function () {
      if (tooLarge) return resolve(null);
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (err) { resolve(null); }
    });
    req.on("error", function () { resolve(null); });
  });
}

function parseCookies(req) {
  const out = {};
  const header = req.headers.cookie || "";
  header.split(";").forEach(function (part) {
    const idx = part.indexOf("=");
    if (idx > -1) {
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      try { out[key] = decodeURIComponent(val); } catch (e) { out[key] = val; }
    }
  });
  return out;
}

function sessionToken(req) {
  const cookies = parseCookies(req);
  if (cookies[COOKIE_NAME]) return cookies[COOKIE_NAME];
  const auth = String(req.headers.authorization || "");
  if (/^Bearer\s+/i.test(auth)) return auth.replace(/^Bearer\s+/i, "").trim();
  return "";
}

async function authUser(req) {
  const token = sessionToken(req);
  if (!token) return null;
  try { return await store.getUserByToken(token); } catch (err) { return null; }
}

function isHttps(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  return proto === "https" || !!(req.socket && req.socket.encrypted);
}

function setSessionCookie(req, res, token) {
  const parts = [
    COOKIE_NAME + "=" + encodeURIComponent(token),
    "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=" + SESSION_MAX_AGE
  ];
  if (SECURE_COOKIE_FORCED || isHttps(req) || IS_PROD) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function clearSessionCookie(req, res) {
  const parts = [COOKIE_NAME + "=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"];
  if (SECURE_COOKIE_FORCED || isHttps(req) || IS_PROD) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function clientIp(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || "unknown";
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  try { return new URL(origin).host.toLowerCase() === host; } catch (err) { return false; }
}

function cleanText(value, maxLength) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, maxLength || 500);
}
function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || "").trim());
}
function isPositiveInt(value, min, max) {
  const n = Number(value);
  return Number.isInteger(n) && n >= min && n <= max;
}

// ---------------- Контент (шалгалтын хариултыг нуух) ----------------
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function publicQuiz(quiz) {
  return {
    id: quiz.id, title: quiz.title, jp: quiz.jp, description: quiz.description,
    category: quiz.category, color: quiz.color, time: quiz.time,
    questionCount: quiz.questions.length,
    questions: quiz.questions.map(function (q) {
      const item = { id: q.id, type: q.type, prompt: q.prompt, hint: q.hint || "" };
      if (q.options) item.options = q.options.slice();
      if (q.tokens) item.tokens = shuffleArray(q.tokens);
      return item;
    })
  };
}

function publicContent() {
  const c = store.getContent();
  return {
    version: c.version, stats: c.stats, categories: c.categories,
    vocabularyLessons: c.vocabularyLessons, kanjiLessons: c.kanjiLessons,
    kanji: c.kanji, grammar: c.grammar, reading: c.reading, listening: c.listening,
    quizzes: c.quizzes.map(publicQuiz), publicDecks: store.publicDecks()
  };
}

async function mePayload(user) {
  if (!user) return { user: null, streak: 0, dueCount: 0, today: null };
  const dash = await store.getDashboard(user.id);
  return {
    user: store.publicUser(user),
    streak: dash.streak.current,
    dueCount: dash.dueCount,
    today: dash.today
  };
}

function findLesson(type, itemId) {
  const c = store.getContent();
  if (type === "grammar") {
    const g = c.grammar.find(function (x) { return x.id === itemId; });
    return g ? { title: g.pattern + " — " + g.title } : null;
  }
  if (type === "reading") {
    const r = c.reading.find(function (x) { return x.id === itemId; });
    return r ? { title: r.title } : null;
  }
  if (type === "listening") {
    const l = c.listening.find(function (x) { return x.id === itemId; });
    return l ? { title: l.title } : null;
  }
  if (type === "vocabulary") {
    const v = c.vocabularyLessons.find(function (x) { return x.id === itemId; });
    return v ? { title: v.title } : null;
  }
  if (type === "kanjiLesson") {
    const k = c.kanjiLessons.find(function (x) { return x.id === itemId; });
    return k ? { title: k.title } : null;
  }
  return null;
}

function bad(res, status, error) { return sendJson(res, status, { ok: false, error: error }); }

// ---------------- API ----------
async function handleApi(req, res, pathname, query) {
  const method = req.method;
  await store.init();

  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, service: "n4-academy", storage: store.backend, time: new Date().toISOString() });
  }

  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS" && !sameOrigin(req)) {
    return bad(res, 403, "Хүсэлтийн эх сурвалж зөвшөөрөгдөхгүй байна.");
  }

  // --- Нэвтрэлт ---
  if (pathname === "/api/auth/me" && method === "GET") {
    const user = await authUser(req);
    return sendJson(res, 200, Object.assign({ ok: true }, await mePayload(user)));
  }

  if (pathname === "/api/auth/register" && method === "POST") {
    if (rateLimit("register:" + clientIp(req), 8, 10 * 60 * 1000)) {
      return bad(res, 429, "Хэт олон оролдлого. 10 минутын дараа дахин оролдоно уу.");
    }
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт илгээгдлээ.");
    const username = cleanText(body.username, 30);
    const email = store.normalizeEmail(cleanText(body.email, 120));
    const password = String(body.password || "");
    const confirm = String(body.confirm || "");
    if (username.length < 3 || username.length > 30) {
      return bad(res, 400, "Хэрэглэгчийн нэр 3–30 тэмдэгт байх ёстой.");
    }
    if (!/^[\p{L}\p{N}_. -]+$/u.test(username)) {
      return bad(res, 400, "Хэрэглэгчийн нэрэнд зөвхөн үсэг, тоо, зай, цэг, зураас, доогуур зураас хэрэглэж болно.");
    }
    if (!isEmail(email)) return bad(res, 400, "Зөв и-мэйл хаяг оруулна уу.");
    if (password.length < 6) return bad(res, 400, "Нууц үг дор хаяж 6 тэмдэгт байх ёстой.");
    if (password.length > 128) return bad(res, 400, "Нууц үг хэт урт байна.");
    if (password !== confirm) return bad(res, 400, "Нууц үг давталт таарахгүй байна.");
    if (await store.findUserByEmail(email)) return bad(res, 409, "Энэ и-мэйл хаягаар бүртгэл үүссэн байна.");
    const existing = await store.findUserByLogin(username);
    if (existing && String(existing.username).toLowerCase() === username.toLowerCase()) {
      return bad(res, 409, "Энэ хэрэглэгчийн нэр аль хэдийн ашиглагдсан байна.");
    }
    let user;
    try {
      user = await store.createUser(username, email, password);
    } catch (err) {
      if (err && err.code === "DUPLICATE") return bad(res, 409, "Энэ и-мэйл эсвэл хэрэглэгчийн нэр аль хэдийн бүртгэгдсэн байна.");
      throw err;
    }
    const token = await store.createSession(user.id);
    setSessionCookie(req, res, token);
    return sendJson(res, 201, Object.assign({ ok: true }, await mePayload(user)));
  }

  if (pathname === "/api/auth/login" && method === "POST") {
    if (rateLimit("login:" + clientIp(req), 15, 10 * 60 * 1000)) {
      return bad(res, 429, "Хэт олон оролдлого. 10 минутын дараа дахин оролдоно уу.");
    }
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт илгээгдлээ.");
    const login = cleanText(body.login || body.email, 120);
    const password = String(body.password || "");
    const user = await store.findUserByLogin(login);
    if (!user || !store.verifyPassword(user, password)) {
      return bad(res, 401, "И-мэйл эсвэл нууц үг буруу байна.");
    }
    const token = await store.createSession(user.id);
    setSessionCookie(req, res, token);
    return sendJson(res, 200, Object.assign({ ok: true }, await mePayload(user)));
  }

  if (pathname === "/api/auth/logout" && method === "POST") {
    const token = sessionToken(req);
    await store.destroySession(token);
    clearSessionCookie(req, res);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/auth/profile" && method === "PATCH") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const username = cleanText(body.username, 30);
    const email = store.normalizeEmail(cleanText(body.email, 120));
    if (username.length < 3 || username.length > 30) return bad(res, 400, "Хэрэглэгчийн нэр 3–30 тэмдэгт байх ёстой.");
    if (!/^[\p{L}\p{N}_. -]+$/u.test(username)) return bad(res, 400, "Хэрэглэгчийн нэрэнд хориотой тэмдэгт байна.");
    if (!isEmail(email)) return bad(res, 400, "Зөв и-мэйл хаяг оруулна уу.");
    const byEmail = await store.findUserByEmail(email);
    if (byEmail && byEmail.id !== user.id) return bad(res, 409, "Энэ и-мэйл өөр хэрэглэгчид бүртгэгдсэн байна.");
    const byName = await store.findUserByLogin(username);
    if (byName && byName.id !== user.id && String(byName.username).toLowerCase() === username.toLowerCase()) {
      return bad(res, 409, "Энэ хэрэглэгчийн нэр өөр хэрэглэгчид бүртгэгдсэн байна.");
    }
    try {
      const updated = await store.updateProfile(user.id, username, email);
      return sendJson(res, 200, { ok: true, user: store.publicUser(updated) });
    } catch (err) {
      if (err && err.code === "DUPLICATE") return bad(res, 409, "Энэ мэдээлэл аль хэдийн бүртгэгдсэн байна.");
      throw err;
    }
  }

  if (pathname === "/api/auth/password" && method === "POST") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const current = String(body.currentPassword || "");
    const next = String(body.newPassword || "");
    const confirm = String(body.confirm || "");
    if (!store.verifyPassword(user, current)) return bad(res, 400, "Одоогийн нууц үг буруу байна.");
    if (next.length < 6 || next.length > 128) return bad(res, 400, "Шинэ нууц үг 6–128 тэмдэгт байх ёстой.");
    if (next !== confirm) return bad(res, 400, "Шинэ нууц үгийн давталт таарахгүй байна.");
    await store.updatePassword(user.id, next);
    await store.destroyUserSessions(user.id);
    const token = await store.createSession(user.id);
    setSessionCookie(req, res, token);
    return sendJson(res, 200, { ok: true, message: "Нууц үг амжилттай солигдлоо." });
  }

  // --- Нийтийн контент ---
  if (pathname === "/api/content" && method === "GET") {
    return sendJson(res, 200, { ok: true, content: publicContent() }, { cacheControl: "public, max-age=60, stale-while-revalidate=300" });
  }

  if (pathname === "/api/public-decks" && method === "GET") {
    return sendJson(res, 200, { ok: true, decks: store.publicDecks() }, { cacheControl: "public, max-age=300" });
  }

  const publicCardsMatch = pathname.match(/^\/api\/public-decks\/([^/]+)\/cards$/);
  if (publicCardsMatch && method === "GET") {
    const key = publicCardsMatch[1];
    if (key === "favorites") {
      const user = await authUser(req);
      if (!user) return bad(res, 401, "Хадгалсан картуудыг үзэхийн тулд нэвтэрнэ үү.");
      return sendJson(res, 200, { ok: true, cards: await store.deckCards("favorites", user.id), srs: await store.srsForUser(user.id), favorites: true });
    }
    const known = store.publicDecks().some(function (d) { return d.key === key; });
    if (!known) return bad(res, 404, "Картын багц олдсонгүй.");
    return sendJson(res, 200, { ok: true, cards: await store.deckCards(key, null), srs: {}, favorites: false });
  }

  // --- SRS / давталт ---
  if (pathname === "/api/srs" && method === "GET") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    return sendJson(res, 200, { ok: true, srs: await store.srsForUser(user.id), dueCount: await store.dueCount(user.id) });
  }

  if (pathname === "/api/reviews" && method === "POST") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Явцаа хадгалахын тулд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const cardKey = cleanText(body.cardKey, 120);
    const rating = String(body.rating || "");
    if (["again", "hard", "good"].indexOf(rating) === -1) return bad(res, 400, "Үнэлгээ буруу байна.");
    const card = await store.resolveCard(cardKey, user.id);
    if (!card) return bad(res, 404, "Карт олдсонгүй эсвэл танд хандах эрх байхгүй.");
    const previous = await store.getReview(user.id, cardKey);
    const saved = await store.saveReview(user.id, cardKey, card.type, rating, cleanText(body.deckKey, 80));
    const seconds = Math.max(0, Math.min(120, Number(body.seconds) || 0));
    await store.recordActivity(user.id, {
      flashcards: 1, seconds: seconds,
      newWords: !previous && card.type === "vocab" ? 1 : 0,
      newKanji: !previous && card.type === "kanji" ? 1 : 0
    });
    const snapshot = await mePayload(user);
    return sendJson(res, 200, {
      ok: true, state: saved.state, isNew: saved.isNew,
      streak: snapshot.streak, today: snapshot.today, dueCount: snapshot.dueCount
    });
  }

  // --- Хадгалсан карт ---
  if (pathname === "/api/bookmarks" && method === "GET") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const list = await store.listBookmarks(user.id);
    return sendJson(res, 200, { ok: true, bookmarks: list, count: list.length });
  }
  if (pathname === "/api/bookmarks" && method === "POST") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Карт хадгалахын тулд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const cardKey = cleanText(body.cardKey, 120);
    if (!/^(vocab|kanji):/.test(cardKey)) return bad(res, 400, "Зөвхөн нийтийн картыг хадгалах боломжтой.");
    if (!(await store.resolveCard(cardKey, user.id))) return bad(res, 404, "Карт олдсонгүй.");
    const added = await store.addBookmark(user.id, cardKey);
    return sendJson(res, 200, { ok: true, bookmarked: true, added: added });
  }
  const bookmarkDeleteMatch = pathname.match(/^\/api\/bookmarks\/(.+)$/);
  if (bookmarkDeleteMatch && method === "DELETE") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    await store.removeBookmark(user.id, bookmarkDeleteMatch[1]);
    return sendJson(res, 200, { ok: true, bookmarked: false });
  }

  // --- Миний картууд ---
  if (pathname === "/api/decks" && method === "GET") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Миний картуудыг үзэхийн тулд нэвтэрнэ үү.");
    return sendJson(res, 200, { ok: true, decks: await store.getUserDecks(user.id) });
  }
  if (pathname === "/api/decks" && method === "POST") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const name = cleanText(body.name, 60);
    const description = cleanText(body.description, 300);
    const category = cleanText(body.category, 30) || "Бусад";
    if (name.length < 2) return bad(res, 400, "Багцын нэр дор хаяж 2 тэмдэгт байх ёстой.");
    const existing = await store.getUserDecks(user.id);
    if (existing.length >= store.MAX_DECKS) return bad(res, 400, "Нэг хэрэглэгч хамгийн ихдээ " + store.MAX_DECKS + " багц үүсгэх боломжтой.");
    const deck = await store.createDeck(user.id, { name: name, description: description, category: category });
    return sendJson(res, 201, { ok: true, deck: await store.deckWithCount(deck) });
  }

  const deckMatch = pathname.match(/^\/api\/decks\/([^/]+)$/);
  if (deckMatch) {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const deck = await store.getDeck(user.id, deckMatch[1]);
    if (!deck) return bad(res, 404, "Багц олдсонгүй.");
    if (method === "GET") {
      return sendJson(res, 200, { ok: true, deck: await store.deckWithCount(deck), cards: await store.getDeckCards(user.id, deck.id), srs: await store.srsForUser(user.id) });
    }
    if (method === "PATCH") {
      const body = await readBody(req);
      if (!body) return bad(res, 400, "Буруу хүсэлт.");
      const fields = { name: deck.name, description: deck.description, category: deck.category };
      if (body.name !== undefined) {
        fields.name = cleanText(body.name, 60);
        if (fields.name.length < 2) return bad(res, 400, "Багцын нэр хэт богино байна.");
      }
      if (body.description !== undefined) fields.description = cleanText(body.description, 300);
      if (body.category !== undefined) fields.category = cleanText(body.category, 30) || "Бусад";
      const updated = await store.updateDeck(user.id, deck.id, fields);
      return sendJson(res, 200, { ok: true, deck: await store.deckWithCount(updated) });
    }
    if (method === "DELETE") {
      await store.deleteDeck(user.id, deck.id);
      return sendJson(res, 200, { ok: true, deleted: true });
    }
    return bad(res, 405, "Арга дэмжигдэхгүй.");
  }

  const deckCardsMatch = pathname.match(/^\/api\/decks\/([^/]+)\/cards$/);
  if (deckCardsMatch) {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const deck = await store.getDeck(user.id, deckCardsMatch[1]);
    if (!deck) return bad(res, 404, "Багц олдсонгүй.");
    if (method === "GET") {
      return sendJson(res, 200, { ok: true, cards: await store.getDeckCards(user.id, deck.id), deck: await store.deckWithCount(deck) });
    }
    if (method === "POST") {
      const body = await readBody(req);
      if (!body) return bad(res, 400, "Буруу хүсэлт.");
      const fields = {
        japanese: cleanText(body.japanese, 120), hiragana: cleanText(body.hiragana, 120),
        romaji: cleanText(body.romaji, 120), meaning: cleanText(body.meaning, 300),
        example: cleanText(body.example, 300), exampleTranslation: cleanText(body.exampleTranslation, 300),
        notes: cleanText(body.notes, 500)
      };
      if (!fields.japanese) return bad(res, 400, "Япон үг эсвэл хэллэг заавал байна.");
      if (!fields.meaning) return bad(res, 400, "Монгол утга заавал байна.");
      if ((await store.countDeckCards(user.id, deck.id)) >= store.MAX_CARDS_PER_DECK) {
        return bad(res, 400, "Нэг багцад хамгийн ихдээ " + store.MAX_CARDS_PER_DECK + " карт байж болно.");
      }
      const card = await store.createCard(user.id, deck.id, fields);
      return sendJson(res, 201, { ok: true, card: card, deck: await store.deckWithCount(deck) });
    }
    return bad(res, 405, "Арга дэмжигдэхгүй.");
  }

  const cardMatch = pathname.match(/^\/api\/cards\/([^/]+)$/);
  if (cardMatch) {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const card = await store.getCard(user.id, cardMatch[1]);
    if (!card) return bad(res, 404, "Карт олдсонгүй.");
    if (method === "PATCH") {
      const body = await readBody(req);
      if (!body) return bad(res, 400, "Буруу хүсэлт.");
      const fields = {
        japanese: cleanText(body.japanese, 120), hiragana: cleanText(body.hiragana, 120),
        romaji: cleanText(body.romaji, 120), meaning: cleanText(body.meaning, 300),
        example: cleanText(body.example, 300), exampleTranslation: cleanText(body.exampleTranslation, 300),
        notes: cleanText(body.notes, 500)
      };
      if (!fields.japanese || !fields.meaning) return bad(res, 400, "Япон үг болон монгол утга заавал байна.");
      const updated = await store.updateCard(user.id, card.id, fields);
      return sendJson(res, 200, { ok: true, card: updated });
    }
    if (method === "DELETE") {
      await store.deleteCard(user.id, card.id);
      return sendJson(res, 200, { ok: true, deleted: true });
    }
    return bad(res, 405, "Арга дэмжигдэхгүй.");
  }

  // --- Явц / хяналтын самбар ---
  if (pathname === "/api/dashboard" && method === "GET") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Хяналтын самбарыг үзэхийн тулд нэвтэрнэ үү.");
    return sendJson(res, 200, { ok: true, dashboard: await store.getDashboard(user.id), user: store.publicUser(user) });
  }

  if (pathname === "/api/goals" && method === "PUT") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const newWords = Number(body.newWords);
    const flashcards = Number(body.flashcards);
    const minutes = Number(body.minutes);
    if (!isPositiveInt(newWords, 1, 200)) return bad(res, 400, "Шинэ үгийн зорилго 1–200 байх ёстой.");
    if (!isPositiveInt(flashcards, 1, 500)) return bad(res, 400, "Картын зорилго 1–500 байх ёстой.");
    if (!isPositiveInt(minutes, 5, 600)) return bad(res, 400, "Минутын зорилго 5–600 байх ёстой.");
    const updated = await store.updateGoals(user.id, { newWords: newWords, flashcards: flashcards, minutes: minutes });
    return sendJson(res, 200, { ok: true, goals: updated.goals, dashboard: await store.getDashboard(user.id) });
  }

  if (pathname === "/api/progress" && method === "POST") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Явцаа хадгалахын тулд нэвтэрнэ үү.");
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const type = cleanText(body.type, 30);
    const itemId = cleanText(body.itemId, 60);
    const allowed = ["grammar", "reading", "listening", "vocabulary", "kanjiLesson"];
    if (allowed.indexOf(type) === -1) return bad(res, 400, "Хичээлийн төрөл буруу.");
    const lesson = findLesson(type, itemId);
    if (!lesson) return bad(res, 404, "Хичээл олдсонгүй.");
    const seconds = Math.max(0, Math.min(1800, Number(body.seconds) || 0));
    const result = await store.completeLesson(user.id, type, itemId, lesson.title, seconds);
    const snapshot = await mePayload(user);
    return sendJson(res, 200, {
      ok: true, alreadyDone: result.alreadyDone, completed: result.record,
      today: snapshot.today, streak: snapshot.streak, dueCount: snapshot.dueCount
    });
  }

  if (pathname === "/api/history" && method === "GET") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Түүхээ үзэхийн тулд нэвтэрнэ үү.");
    const days = query.get("days") || 30;
    const records = await store.getHistory(user.id, days);
    const quizzes = await store.listQuizResults(user.id);
    const dash = await store.getDashboard(user.id);
    return sendJson(res, 200, { ok: true, days: records, quizzes: quizzes, streak: dash.streak });
  }

  if (pathname === "/api/quiz-results" && method === "GET") {
    const user = await authUser(req);
    if (!user) return bad(res, 401, "Эхлээд нэвтэрнэ үү.");
    return sendJson(res, 200, { ok: true, results: await store.listQuizResults(user.id) });
  }

  // --- Шалгалт (зочид ч өгч болно, харин хадгалагдахгүй) ---
  const quizSubmitMatch = pathname.match(/^\/api\/quiz\/([^/]+)\/submit$/);
  if (quizSubmitMatch && method === "POST") {
    const user = await authUser(req);
    const body = await readBody(req);
    if (!body) return bad(res, 400, "Буруу хүсэлт.");
    const quiz = store.getContent().quizzes.find(function (q) { return q.id === quizSubmitMatch[1]; });
    if (!quiz) return bad(res, 404, "Шалгалт олдсонгүй.");
    const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
    const result = await store.finishQuiz(user ? user.id : null, quiz.id, answers, body.durationSec);
    if (user) {
      const snapshot = await mePayload(user);
      return sendJson(res, 200, {
        ok: true, result: result, saved: true,
        streak: snapshot.streak, today: snapshot.today, dueCount: snapshot.dueCount
      });
    }
    return sendJson(res, 200, { ok: true, result: result, saved: false });
  }

  return bad(res, 404, "API зам олдсонгүй.");
}

// ---------------- Статик файл ----------------
const STATIC_CACHE = new Map();
function isPublicAsset(rel) {
  if (rel === "index.html") return true;
  return /^(css|js|assets|images|audio)\/[A-Za-z0-9_\-./]+$/.test(rel) ||
    rel === "favicon.ico" || rel === "manifest.webmanifest" || rel === "robots.txt";
}

function serveStatic(req, res, decoded) {
  const cleanPath = decoded === "/" ? "/index.html" : decoded;
  let filePath = path.normalize(path.join(ROOT, cleanPath));
  if (filePath.indexOf(ROOT + path.sep) !== 0) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Хориотой");
  }
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  if (rel.indexOf("..") === 0 || rel.indexOf("server/") === 0 || rel.indexOf("data/") === 0 || rel.indexOf("legacy-") === 0) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Олдсонгүй");
  }
  fs.stat(filePath, function (err, stat) {
    if (err || !stat.isFile()) {
      if (path.extname(cleanPath) === "" && req.method === "GET") {
        const indexPath = path.join(ROOT, "index.html");
        return sendFile(req, res, indexPath, stat);
      }
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Олдсонгүй");
    }
    if (!isPublicAsset(rel)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Олдсонгүй");
    }
    sendFile(req, res, filePath, stat);
  });
}

function sendFile(req, res, filePath, statArg) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const ext = path.extname(filePath).toLowerCase();
  const headers = {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
  };
  if (ext === ".html") headers["Content-Security-Policy"] = CSP;
  if (isHttps(req)) headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
  if (ext === ".html") headers["Cache-Control"] = "no-cache";
  else if (ext === ".css" || ext === ".js" || ext === ".webmanifest") headers["Cache-Control"] = "public, max-age=300, stale-while-revalidate=86400";
  else headers["Cache-Control"] = "public, max-age=86400";

  const finish = function (stat) {
    const cacheKey = filePath;
    const cached = STATIC_CACHE.get(cacheKey);
    let entry = cached && stat && cached.mtimeMs === stat.mtimeMs ? cached : null;
    const respond = function (buf) {
      const accept = String(req.headers["accept-encoding"] || "");
      const compressible = /^(\.html|\.css|\.js|\.mjs|\.svg|\.json|\.txt|\.webmanifest)$/.test(ext);
      if (compressible && buf.length > 1024 && /\bgzip\b/.test(accept)) {
        if (!entry.gz) entry.gz = zlib.gzipSync(buf, { level: 6 });
        headers["Content-Encoding"] = "gzip";
        headers["Content-Length"] = entry.gz.length;
        headers["Vary"] = "Accept-Encoding";
        res.writeHead(200, headers);
        res.end(req.method === "HEAD" ? undefined : entry.gz);
      } else {
        headers["Content-Length"] = buf.length;
        if (compressible) headers["Vary"] = "Accept-Encoding";
        res.writeHead(200, headers);
        res.end(req.method === "HEAD" ? undefined : buf);
      }
    };
    if (entry) return respond(entry.raw);
    fs.readFile(filePath, function (err, data) {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Олдсонгүй");
      }
      entry = { mtimeMs: stat ? stat.mtimeMs : Date.now(), raw: data, gz: null };
      if (STATIC_CACHE.size > 200) STATIC_CACHE.clear();
      STATIC_CACHE.set(cacheKey, entry);
      respond(data);
    });
  };

  if (statArg) return finish(statArg);
  fs.stat(filePath, function (err, stat) { finish(err ? null : stat); });
}

async function requestHandler(req, res) {
  res.n4Req = req;
  let url;
  try { url = new URL(req.url, "http://" + (req.headers.host || "localhost")); }
  catch (err) { return sendJson(res, 400, { ok: false, error: "Буруу хүсэлт." }); }

  let pathname;
  const rawPath = url.pathname;
  try { pathname = decodeURIComponent(rawPath); }
  catch (err) { pathname = rawPath; }

  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Allow": "GET,POST,PATCH,PUT,DELETE,OPTIONS" });
    return res.end();
  }

  if (pathname.indexOf("/api/") === 0) {
    try {
      await handleApi(req, res, pathname, url.searchParams);
    } catch (err) {
      console.error("API алдаа:", err && err.message ? err.message : err);
      if (!res.headersSent) bad(res, 500, "Серверт алдаа гарлаа. Дахин оролдоно уу.");
      else if (!res.writableEnded) res.end();
    }
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Арга дэмжигдэхгүй");
  }
  serveStatic(req, res, pathname === rawPath ? pathname : pathname);
}

if (require.main === module) {
  store.init().then(function () {
    const server = http.createServer(requestHandler);
    server.listen(PORT, function () {
      console.log("");
      console.log("  N4 Академи ажиллаж байна:  http://localhost:" + PORT);
      console.log("  Сан: " + (store.backend === "postgres" ? "PostgreSQL (DATABASE_URL)" : "локал data/n4-db.json"));
      console.log("");
    });
    const shutdown = function () {
      server.close(function () { store.close().then(function () { process.exit(0); }, function () { process.exit(0); }); });
      setTimeout(function () { process.exit(0); }, 5000).unref();
    };
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  }).catch(function (err) {
    console.error("Сервер эхлэхэд алдаа гарлаа:", err.message);
    process.exit(1);
  });
}

module.exports = { requestHandler: requestHandler };
