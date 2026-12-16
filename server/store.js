// ============================================================
//  N4 Академи — өгөгдлийн сан ба бизнес логик
//  Node.js суурийн модуль + JSON файл. Гадаад сан шаардлагагүй.
// ============================================================
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const contentModule = require("./content");

const ROOT = path.join(__dirname, "..");
const DATA_DIR = process.env.N4_DATA_DIR ? path.resolve(process.env.N4_DATA_DIR) : path.join(ROOT, "data");
const DB_FILE = path.join(DATA_DIR, "n4-db.json");
const SESSION_TTL = 1000 * 60 * 60 * 24 * 30;

const DEFAULT_GOALS = { newWords: 10, flashcards: 15, minutes: 20 };
const MAX_DECKS = 50;
const MAX_CARDS_PER_DECK = 500;

let db = null;

function nowIso() { return new Date().toISOString(); }

function emptyDb() {
  return {
    schema: 1,
    createdAt: nowIso(),
    contentVersion: 0,
    content: null,
    users: [],
    sessions: {},
    decks: [],
    cards: [],
    reviews: {},
    progress: {},
    quizResults: [],
    bookmarks: [],
    daily: {}
  };
}

function mergeDefaults(data) {
  const base = emptyDb();
  Object.keys(base).forEach(function (key) {
    if (data[key] === undefined || data[key] === null) data[key] = base[key];
  });
  if (!Array.isArray(data.users)) data.users = [];
  if (!Array.isArray(data.decks)) data.decks = [];
  if (!Array.isArray(data.cards)) data.cards = [];
  if (!Array.isArray(data.quizResults)) data.quizResults = [];
  if (!Array.isArray(data.bookmarks)) data.bookmarks = [];
  if (!data.sessions || typeof data.sessions !== "object") data.sessions = {};
  if (!data.reviews || typeof data.reviews !== "object") data.reviews = {};
  if (!data.progress || typeof data.progress !== "object") data.progress = {};
  if (!data.daily || typeof data.daily !== "object") data.daily = {};
  return data;
}

function load() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  let data = null;
  if (fs.existsSync(DB_FILE)) {
    try {
      data = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    } catch (err) {
      const backup = DB_FILE + ".broken-" + Date.now();
      try { fs.copyFileSync(DB_FILE, backup); } catch (e) {}
      data = null;
    }
  }
  db = mergeDefaults(data || emptyDb());
  db.content = contentModule.buildContent();
  db.contentVersion = contentModule.VERSION;

  // Хугацаа дууссан сессийг цэвэрлэх
  const now = Date.now();
  Object.keys(db.sessions).forEach(function (tokenHash) {
    if (!db.sessions[tokenHash] || db.sessions[tokenHash].expiresAt < now) {
      delete db.sessions[tokenHash];
    }
  });

  save();
  return db;
}

function save() {
  if (!db) return;
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = DB_FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
    fs.renameSync(tmp, DB_FILE);
  } catch (err) {
    console.error("DB хадгалахад алдаа:", err.message);
  }
}

function getDb() {
  if (!db) load();
  return db;
}

// ---------- Огноо (Монголын цаг UTC+8) ----------
function dateKey(offsetDays) {
  const ms = Date.now() + 8 * 3600 * 1000 + (offsetDays || 0) * 86400000;
  return new Date(ms).toISOString().slice(0, 10);
}
function addDays(dateStr, days) {
  const t = Date.parse(dateStr + "T00:00:00Z") + days * 86400000;
  return new Date(t).toISOString().slice(0, 10);
}
function dayNumber(dateStr) { return Math.floor(Date.parse(dateStr + "T00:00:00Z") / 86400000); }

// ---------- Хэрэглэгч ----------
function hashPassword(password, salt) {
  return crypto.scryptSync(String(password), salt, 64).toString("hex");
}
function makeSalt() { return crypto.randomBytes(16).toString("hex"); }
function verifyPassword(user, password) {
  if (!user || !user.passwordHash || !user.salt) return false;
  const hash = hashPassword(password, user.salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(user.passwordHash, "hex");
  if (a.length !== b.length) return false;
  try { return crypto.timingSafeEqual(a, b); } catch (e) { return false; }
}
function normalizeEmail(email) { return String(email || "").trim().toLowerCase(); }
function findUserByEmail(email) {
  const target = normalizeEmail(email);
  return getDb().users.find(function (u) { return normalizeEmail(u.email) === target; }) || null;
}
function findUserByLogin(login) {
  const target = String(login || "").trim().toLowerCase();
  return getDb().users.find(function (u) {
    return normalizeEmail(u.email) === target || String(u.username).toLowerCase() === target;
  }) || null;
}
function findUserById(id) {
  return getDb().users.find(function (u) { return u.id === id; }) || null;
}
function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    createdAt: user.createdAt,
    goals: Object.assign({}, DEFAULT_GOALS, user.goals || {})
  };
}
function createUser(username, email, password) {
  const database = getDb();
  const user = {
    id: "u_" + crypto.randomBytes(9).toString("hex"),
    username: username,
    email: email,
    salt: makeSalt(),
    passwordHash: "",
    goals: Object.assign({}, DEFAULT_GOALS),
    createdAt: nowIso()
  };
  user.passwordHash = hashPassword(password, user.salt);
  database.users.push(user);
  save();
  return user;
}

// ---------- Сесс ----------
function tokenHash(token) { return crypto.createHash("sha256").update(String(token)).digest("hex"); }
function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const h = tokenHash(token);
  getDb().sessions[h] = { userId: userId, createdAt: Date.now(), expiresAt: Date.now() + SESSION_TTL };
  save();
  return token;
}
function getUserByToken(token) {
  if (!token) return null;
  const h = tokenHash(token);
  const session = getDb().sessions[h];
  if (!session) return null;
  if (session.expiresAt < Date.now()) { delete getDb().sessions[h]; save(); return null; }
  return findUserById(session.userId);
}
function destroySession(token) {
  if (!token) return;
  const h = tokenHash(token);
  if (getDb().sessions[h]) { delete getDb().sessions[h]; save(); }
}
function userSessionCount(userId) {
  return Object.keys(getDb().sessions).filter(function (h) { return getDb().sessions[h].userId === userId; }).length;
}

// ---------- Өдөр тутмын идэвх ----------
function dailyFor(userId, date) {
  const database = getDb();
  if (!database.daily[userId]) database.daily[userId] = {};
  if (!database.daily[userId][date]) {
    database.daily[userId][date] = {
      date: date, seconds: 0, flashcards: 0, correct: 0, incorrect: 0,
      lessons: 0, quizzes: 0, newWords: 0, newKanji: 0,
      createdAt: nowIso(), updatedAt: nowIso()
    };
  }
  return database.daily[userId][date];
}
function recordActivity(userId, patch, dateOverride) {
  if (!userId) return null;
  const date = dateOverride || dateKey(0);
  const rec = dailyFor(userId, date);
  ["seconds", "flashcards", "correct", "incorrect", "lessons", "quizzes", "newWords", "newKanji"].forEach(function (key) {
    if (patch[key]) rec[key] = Number(rec[key] || 0) + Number(patch[key]);
  });
  rec.updatedAt = nowIso();
  save();
  return rec;
}
function isActiveDay(rec) {
  return !!(rec && (rec.seconds >= 60 || rec.flashcards > 0 || rec.lessons > 0 || rec.quizzes > 0));
}
function computeStreak(userId) {
  const days = getDb().daily[userId] || {};
  const today = dateKey(0);
  const yesterday = dateKey(-1);
  let start = null;
  if (isActiveDay(days[today])) start = today;
  else if (isActiveDay(days[yesterday])) start = yesterday;
  let current = 0;
  if (start) {
    let cursor = start;
    while (isActiveDay(days[cursor])) { current += 1; cursor = addDays(cursor, -1); }
  }
  const activeDates = Object.keys(days).filter(function (d) { return isActiveDay(days[d]); }).sort();
  let longest = 0, run = 0, prev = null;
  activeDates.forEach(function (d) {
    if (prev && dayNumber(d) === dayNumber(prev) + 1) run += 1;
    else run = 1;
    if (run > longest) longest = run;
    prev = d;
  });
  return { current: current, longest: longest, activeToday: isActiveDay(days[today]) };
}

// ---------- Карт ----------
function flattenVocabulary() {
  const out = [];
  getDb().content.vocabularyLessons.forEach(function (lesson) {
    lesson.words.forEach(function (w) {
      out.push({ lesson: lesson, word: w });
    });
  });
  return out;
}

function vocabCard(lesson, w) {
  return {
    key: "vocab:" + w.id, id: w.id, type: "vocab",
    front: w.word, reading: w.hiragana, romaji: w.romaji,
    back: w.meaning, example: w.example, exampleMn: w.exampleMn,
    note: lesson.title, lessonId: lesson.id,
    extra: { lesson: lesson.title, lessonJp: lesson.jp }
  };
}
function kanjiCard(k) {
  return {
    key: "kanji:" + k.id, id: k.id, type: "kanji",
    front: k.character, reading: [k.onyomi, k.kunyomi].filter(function (x) { return x && x !== "—"; }).join(" · "),
    romaji: "",
    back: k.meaning, example: k.example, exampleMn: k.exampleMn,
    note: "Он: " + k.onyomi + " · Кун: " + k.kunyomi,
    lessonId: k.lessonId,
    extra: { strokes: k.strokes, vocabulary: k.vocabulary, onyomi: k.onyomi, kunyomi: k.kunyomi }
  };
}
function customCard(c) {
  return {
    key: "custom:" + c.id, id: c.id, type: "custom",
    front: c.japanese, reading: c.hiragana, romaji: c.romaji,
    back: c.meaning, example: c.example, exampleMn: c.exampleTranslation,
    note: c.notes || "", deckId: c.deckId,
    extra: { category: c.category || "" }
  };
}
function resolveCard(cardKey, userId) {
  if (!cardKey || typeof cardKey !== "string") return null;
  const idx = cardKey.indexOf(":");
  if (idx <= 0) return null;
  const kind = cardKey.slice(0, idx);
  const id = cardKey.slice(idx + 1);
  if (kind === "vocab") {
    const all = flattenVocabulary();
    for (let i = 0; i < all.length; i++) if (all[i].word.id === id) return vocabCard(all[i].lesson, all[i].word);
    return null;
  }
  if (kind === "kanji") {
    const k = getDb().content.kanji.find(function (x) { return x.id === id; });
    return k ? kanjiCard(k) : null;
  }
  if (kind === "custom" && userId) {
    const c = getDb().cards.find(function (x) { return x.id === id && x.userId === userId; });
    return c ? customCard(c) : null;
  }
  return null;
}

function publicDecks() {
  const database = getDb();
  const decks = [];
  const totalWords = flattenVocabulary().length;
  decks.push({
    key: "vocab-all", type: "vocab", title: "Бүх үгийн сан",
    description: "N4-ийн бүх " + totalWords + " үгийг SRS системээр давт.",
    category: "Үгийн сан", color: "pink", count: totalWords, guest: true
  });
  database.content.vocabularyLessons.forEach(function (lesson) {
    decks.push({
      key: "vocab-" + lesson.id, type: "vocab", title: lesson.title,
      description: lesson.description, category: "Үгийн сан", color: "pink",
      count: lesson.words.length, guest: true, lessonId: lesson.id
    });
  });
  decks.push({
    key: "kanji-all", type: "kanji", title: "Бүх ханз",
    description: "N4-ийн " + database.content.kanji.length + " ханзыг утга, уншилтын хамт цээжил.",
    category: "Ханз", color: "teal", count: database.content.kanji.length, guest: true
  });
  database.content.kanjiLessons.forEach(function (lesson) {
    const count = database.content.kanji.filter(function (k) { return k.lessonId === lesson.id; }).length;
    decks.push({
      key: "kanji-" + lesson.id, type: "kanji", title: lesson.title,
      description: lesson.description, category: "Ханз", color: "teal",
      count: count, guest: true, lessonId: lesson.id
    });
  });
  return decks;
}

function deckCards(key, userId) {
  const database = getDb();
  if (!key) return [];
  if (key === "vocab-all") {
    return flattenVocabulary().map(function (x) { return vocabCard(x.lesson, x.word); });
  }
  if (key.indexOf("vocab-") === 0) {
    const lessonId = key.slice(6);
    const lesson = database.content.vocabularyLessons.find(function (l) { return l.id === lessonId; });
    if (!lesson) return [];
    return lesson.words.map(function (w) { return vocabCard(lesson, w); });
  }
  if (key === "kanji-all") {
    return database.content.kanji.map(kanjiCard);
  }
  if (key.indexOf("kanji-") === 0) {
    const lessonId = key.slice(6);
    return database.content.kanji.filter(function (k) { return k.lessonId === lessonId; }).map(kanjiCard);
  }
  if (key === "favorites") {
    if (!userId) return [];
    return database.bookmarks.filter(function (b) { return b.userId === userId; }).map(function (b) {
      return resolveCard(b.cardKey, userId);
    }).filter(Boolean);
  }
  return [];
}

// ---------- SRS ----------
function reviewKey(userId, cardKey) { return userId + "|" + cardKey; }
function getReview(userId, cardKey) {
  return getDb().reviews[reviewKey(userId, cardKey)] || null;
}
function saveReview(userId, cardKey, cardType, rating, deckKey) {
  const database = getDb();
  const key = reviewKey(userId, cardKey);
  const prev = database.reviews[key];
  const now = Date.now();
  const isNew = !prev;
  let interval = prev ? Number(prev.interval || 0) : 0;
  let ease = prev ? Number(prev.ease || 2.3) : 2.3;
  let dueAt = now + 10 * 60 * 1000;
  let knownCount = prev ? Number(prev.knownCount || 0) : 0;

  if (rating === "again") {
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    dueAt = now + 10 * 60 * 1000;
  } else if (rating === "hard") {
    interval = Math.max(1, Math.round(interval * 1.2));
    ease = Math.max(1.3, ease - 0.05);
    dueAt = now + Math.max(8, interval * 18) * 3600 * 1000;
  } else {
    interval = interval ? Math.max(2, Math.round(interval * ease)) : 1;
    ease = Math.min(3.2, ease + 0.1);
    dueAt = now + interval * 86400000;
    knownCount += 1;
  }

  const state = {
    userId: userId,
    cardKey: cardKey,
    cardType: cardType || (prev ? prev.cardType : "vocab"),
    deckKey: deckKey || (prev ? prev.deckKey : ""),
    interval: interval,
    ease: Math.round(ease * 100) / 100,
    dueAt: dueAt,
    timesSeen: (prev ? prev.timesSeen : 0) + 1,
    knownCount: knownCount,
    lastRating: rating,
    lastReviewedAt: nowIso(),
    firstSeenAt: prev ? prev.firstSeenAt : nowIso(),
    mastered: interval >= 7
  };
  database.reviews[key] = state;
  save();
  return { state: state, isNew: isNew };
}
function srsForUser(userId) {
  const out = {};
  const all = getDb().reviews;
  Object.keys(all).forEach(function (key) {
    if (all[key].userId === userId) out[all[key].cardKey] = all[key];
  });
  return out;
}
function dueCount(userId) {
  const now = Date.now();
  return Object.keys(getDb().reviews).filter(function (key) {
    const r = getDb().reviews[key];
    return r.userId === userId && r.dueAt <= now;
  }).length;
}

// ---------- Явц ----------
function progressKey(userId, type, itemId) { return userId + "|" + type + "|" + itemId; }
function completeLesson(userId, type, itemId, title, seconds) {
  const database = getDb();
  const key = progressKey(userId, type, itemId);
  const exists = !!database.progress[key];
  if (!exists) {
    database.progress[key] = {
      userId: userId, type: type, itemId: itemId,
      title: title || "", completedAt: nowIso()
    };
    save();
    recordActivity(userId, { lessons: 1, seconds: Math.min(1800, Math.max(0, Number(seconds) || 0)) });
  } else if (seconds) {
    recordActivity(userId, { seconds: Math.min(1800, Math.max(0, Number(seconds) || 0)) });
  }
  return { alreadyDone: exists, record: database.progress[key] };
}
function getProgressMap(userId) {
  const out = {};
  const all = getDb().progress;
  Object.keys(all).forEach(function (key) {
    if (all[key].userId === userId) out[all[key].type + ":" + all[key].itemId] = all[key];
  });
  return out;
}

// ---------- Хадгалсан карт ----------
function bookmarkKey(userId, cardKey) { return userId + "|" + cardKey; }
function isBookmarked(userId, cardKey) {
  return getDb().bookmarks.some(function (b) { return b.userId === userId && b.cardKey === cardKey; });
}
function addBookmark(userId, cardKey) {
  if (isBookmarked(userId, cardKey)) return false;
  getDb().bookmarks.push({ userId: userId, cardKey: cardKey, createdAt: nowIso() });
  save();
  return true;
}
function removeBookmark(userId, cardKey) {
  const before = getDb().bookmarks.length;
  getDb().bookmarks = getDb().bookmarks.filter(function (b) { return !(b.userId === userId && b.cardKey === cardKey); });
  if (getDb().bookmarks.length !== before) { save(); return true; }
  return false;
}

// ---------- Шалгалт ----------
function finishQuiz(userId, quizId, answers, durationSec) {
  const quiz = getDb().content.quizzes.find(function (q) { return q.id === quizId; });
  if (!quiz) return null;
  const results = [];
  let correct = 0;
  quiz.questions.forEach(function (q) {
    const given = answers && answers[q.id] !== undefined ? answers[q.id] : null;
    let ok = false;
    if (q.type === "order") {
      const arr = Array.isArray(given) ? given : [];
      ok = arr.length === q.answer.length && arr.every(function (v, i) { return String(v) === String(q.answer[i]); });
    } else if (q.type === "fill") {
      const norm = normalizeAnswer(given);
      const accepted = [q.answer].concat(q.accept || []);
      ok = accepted.some(function (a) { return normalizeAnswer(a) === norm; });
    } else {
      ok = Number(given) === Number(q.answer);
    }
    if (ok) correct += 1;
    results.push({
      id: q.id, type: q.type, prompt: q.prompt, given: given,
      correctAnswer: q.type === "order" ? q.answer.join("") : (q.type === "fill" ? q.answer : q.options[q.answer]),
      correctOption: q.type === "order" || q.type === "fill" ? null : q.answer,
      options: q.options || null, isCorrect: ok, explanation: q.explanation, lesson: q.lesson || null
    });
  });
  const total = quiz.questions.length;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  const wrongLessons = [];
  results.forEach(function (r) {
    if (!r.isCorrect && r.lesson) {
      const exists = wrongLessons.some(function (l) { return l.id === r.lesson.id && l.type === r.lesson.type; });
      if (!exists) wrongLessons.push(r.lesson);
    }
  });
  const payload = {
    id: "qr_" + crypto.randomBytes(8).toString("hex"),
    quizId: quiz.id, title: quiz.title, score: correct, total: total,
    accuracy: accuracy, results: results, recommendations: wrongLessons,
    durationSec: Math.min(7200, Math.max(0, Number(durationSec) || 0)),
    createdAt: nowIso(), userId: userId || null
  };
  if (userId) {
    getDb().quizResults.push(payload);
    save();
    const seconds = Math.min(3600, Math.max(0, Number(durationSec) || 0));
    recordActivity(userId, { quizzes: 1, correct: correct, incorrect: total - correct, seconds: seconds });
  }
  return payload;
}
function normalizeAnswer(value) {
  return String(value === null || value === undefined ? "" : value)
    .trim().toLowerCase()
    .replace(/[\s\u3000]/g, "")
    .replace(/[。、．，.!?！？]/g, "");
}

// ---------- Хяналтын самбар ----------
function getDashboard(userId) {
  const database = getDb();
  const user = findUserById(userId);
  const content = database.content;
  const states = srsForUser(userId);
  const progress = getProgressMap(userId);
  const todayKey = dateKey(0);
  const todayRec = (database.daily[userId] || {})[todayKey] || {
    date: todayKey, seconds: 0, flashcards: 0, correct: 0, incorrect: 0,
    lessons: 0, quizzes: 0, newWords: 0, newKanji: 0
  };
  const goals = Object.assign({}, DEFAULT_GOALS, user ? user.goals : {});

  let vocabLearned = 0, kanjiLearned = 0, totalReviewed = 0, mastered = 0, inProgress = 0;
  Object.keys(states).forEach(function (key) {
    const s = states[key];
    totalReviewed += Number(s.timesSeen || 0);
    if (s.cardType === "vocab" && s.knownCount > 0) vocabLearned += 1;
    if (s.cardType === "kanji" && s.knownCount > 0) kanjiLearned += 1;
    if (s.interval >= 7) mastered += 1;
    else inProgress += 1;
  });

  const grammarDone = Object.keys(progress).filter(function (k) { return k.indexOf("grammar:") === 0; }).length;
  const readingDone = Object.keys(progress).filter(function (k) { return k.indexOf("reading:") === 0; }).length;
  const listeningDone = Object.keys(progress).filter(function (k) { return k.indexOf("listening:") === 0; }).length;
  const vocabLessonsDone = Object.keys(progress).filter(function (k) { return k.indexOf("vocabulary:") === 0; }).length;
  const kanjiLessonsDone = Object.keys(progress).filter(function (k) { return k.indexOf("kanjiLesson:") === 0; }).length;

  const vocabTotal = flattenVocabulary().length;
  const kanjiTotal = content.kanji.length;
  const cats = [
    { id: "vocabulary", label: "Үгийн сан", done: vocabLearned, total: vocabTotal, color: "pink", href: "#/vocabulary" },
    { id: "kanji", label: "Ханз", done: kanjiLearned, total: kanjiTotal, color: "teal", href: "#/kanji" },
    { id: "grammar", label: "Дүрэм", done: grammarDone, total: content.grammar.length, color: "purple", href: "#/grammar" },
    { id: "reading", label: "Унших", done: readingDone, total: content.reading.length, color: "blue", href: "#/reading" },
    { id: "listening", label: "Сонсох", done: listeningDone, total: content.listening.length, color: "yellow", href: "#/listening" }
  ];
  cats.forEach(function (c) { c.pct = c.total ? Math.min(100, Math.round((c.done / c.total) * 100)) : 0; });
  const completion = Math.round(cats.reduce(function (sum, c) { return sum + c.pct; }, 0) / cats.length);

  const quizzes = database.quizResults.filter(function (r) { return r.userId === userId; });
  const quizCount = quizzes.length;
  const quizAvg = quizCount ? Math.round(quizzes.reduce(function (s, r) { return s + r.accuracy; }, 0) / quizCount) : 0;
  const quizBest = quizCount ? Math.max.apply(null, quizzes.map(function (r) { return r.accuracy; })) : 0;
  const quizRecent = quizzes.slice().sort(function (a, b) { return new Date(a.createdAt) - new Date(b.createdAt); }).slice(-10);

  const streak = computeStreak(userId);
  const calendar = [];
  for (let i = 34; i >= 0; i--) {
    const d = dateKey(-i);
    const rec = (database.daily[userId] || {})[d];
    calendar.push({ date: d, active: isActiveDay(rec), isToday: i === 0, seconds: rec ? rec.seconds : 0, flashcards: rec ? rec.flashcards : 0 });
  }

  const recentDays = Object.keys(database.daily[userId] || {}).sort().reverse().slice(0, 7).map(function (d) {
    return database.daily[userId][d];
  });

  const decks = database.decks.filter(function (d) { return d.userId === userId; });
  const customCards = database.cards.filter(function (c) { return c.userId === userId; });
  const bookmarks = database.bookmarks.filter(function (b) { return b.userId === userId; });

  const progressRecords = Object.keys(progress).map(function (k) { return progress[k]; }).sort(function (a, b) {
    return new Date(b.completedAt) - new Date(a.completedAt);
  });
  let continueItem = null;
  if (progressRecords.length) {
    const last = progressRecords[0];
    const map = { grammar: "#/grammar/", reading: "#/reading/", listening: "#/listening/", vocabulary: "#/vocabulary/", kanjiLesson: "#/kanji" };
    continueItem = { title: last.title, type: last.type, href: (map[last.type] || "#/courses") + (last.type === "kanjiLesson" ? "" : last.itemId) };
  } else {
    const g = content.grammar[0];
    if (g) continueItem = { title: g.pattern + " — " + g.title, type: "grammar", href: "#/grammar/" + g.id };
  }

  const badges = [];
  if (totalReviewed > 0) badges.push({ id: "first-review", label: "Анхны давталт", icon: "spark", unlocked: true });
  if (vocabLearned >= 10) badges.push({ id: "words10", label: "10 үг эзэмшсэн", icon: "vocab", unlocked: true });
  if (kanjiLearned >= 10) badges.push({ id: "kanji10", label: "10 ханз эзэмшсэн", icon: "kanji", unlocked: true });
  if (streak.current >= 3) badges.push({ id: "streak3", label: "3 өдрийн цуваа", icon: "flame", unlocked: true });
  if (streak.current >= 7) badges.push({ id: "streak7", label: "7 өдрийн цуваа", icon: "flame", unlocked: true });
  if (quizCount >= 5) badges.push({ id: "quiz5", label: "5 шалгалт", icon: "quiz", unlocked: true });
  if (grammarDone >= 5) badges.push({ id: "grammar5", label: "5 дүрэм", icon: "grammar", unlocked: true });

  return {
    today: {
      date: todayKey,
      minutes: Math.round((todayRec.seconds || 0) / 60),
      seconds: todayRec.seconds || 0,
      flashcards: todayRec.flashcards || 0,
      correct: todayRec.correct || 0,
      incorrect: todayRec.incorrect || 0,
      lessons: todayRec.lessons || 0,
      quizzes: todayRec.quizzes || 0,
      newWords: todayRec.newWords || 0,
      newKanji: todayRec.newKanji || 0
    },
    goals: goals,
    goalProgress: {
      newWords: { done: todayRec.newWords || 0, goal: goals.newWords, pct: goals.newWords ? Math.min(100, Math.round(((todayRec.newWords || 0) / goals.newWords) * 100)) : 0 },
      flashcards: { done: todayRec.flashcards || 0, goal: goals.flashcards, pct: goals.flashcards ? Math.min(100, Math.round(((todayRec.flashcards || 0) / goals.flashcards) * 100)) : 0 },
      minutes: { done: Math.round((todayRec.seconds || 0) / 60), goal: goals.minutes, pct: goals.minutes ? Math.min(100, Math.round((((todayRec.seconds || 0) / 60) / goals.minutes) * 100)) : 0 }
    },
    streak: streak,
    calendar: calendar,
    overall: {
      vocabLearned: vocabLearned, vocabTotal: vocabTotal,
      kanjiLearned: kanjiLearned, kanjiTotal: kanjiTotal,
      grammarDone: grammarDone, grammarTotal: content.grammar.length,
      readingDone: readingDone, readingTotal: content.reading.length,
      listeningDone: listeningDone, listeningTotal: content.listening.length,
      vocabLessonsDone: vocabLessonsDone, vocabLessonsTotal: content.vocabularyLessons.length,
      kanjiLessonsDone: kanjiLessonsDone, kanjiLessonsTotal: content.kanjiLessons.length,
      totalReviewed: totalReviewed, mastered: mastered, inProgress: inProgress,
      customCards: customCards.length, decks: decks.length, bookmarks: bookmarks.length,
      completion: completion, categories: cats
    },
    quiz: { count: quizCount, average: quizAvg, best: quizBest, recent: quizRecent },
    recentDays: recentDays,
    continueItem: continueItem,
    dueCount: dueCount(userId),
    progressMap: progress,
    badges: badges
  };
}

function getHistory(userId, days) {
  const limit = Math.max(1, Math.min(365, Number(days) || 30));
  const database = getDb();
  const map = database.daily[userId] || {};
  const out = [];
  for (let i = 0; i < limit; i++) {
    const d = dateKey(-i);
    if (map[d] && isActiveDay(map[d])) out.push(map[d]);
  }
  return out;
}

// ---------- Миний картууд ----------
function deckWithCount(deck) {
  const cards = getDb().cards.filter(function (c) { return c.deckId === deck.id; });
  const states = srsForUser(deck.userId);
  let mastered = 0;
  cards.forEach(function (c) {
    const st = states["custom:" + c.id];
    if (st && st.interval >= 7) mastered += 1;
  });
  return {
    id: deck.id, name: deck.name, description: deck.description, category: deck.category,
    createdAt: deck.createdAt, cardCount: cards.length, mastered: mastered
  };
}
function getUserDecks(userId) {
  return getDb().decks.filter(function (d) { return d.userId === userId; })
    .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); })
    .map(deckWithCount);
}
function getDeck(userId, deckId) {
  const deck = getDb().decks.find(function (d) { return d.id === deckId && d.userId === userId; });
  return deck || null;
}
function getDeckCards(userId, deckId) {
  return getDb().cards.filter(function (c) { return c.deckId === deckId && c.userId === userId; }).map(customCard);
}
function getCard(userId, cardId) {
  return getDb().cards.find(function (c) { return c.id === cardId && c.userId === userId; }) || null;
}

// ---------- Серверийн нэгдсэн интерфейс ----------
function getContent() { return getDb().content; }
function updateProfile(userId, username, email) {
  const user = findUserById(userId);
  if (!user) return null;
  user.username = username;
  user.email = email;
  user.updatedAt = nowIso();
  save();
  return user;
}
function updatePassword(userId, newPassword) {
  const user = findUserById(userId);
  if (!user) return false;
  user.salt = makeSalt();
  user.passwordHash = hashPassword(newPassword, user.salt);
  user.updatedAt = nowIso();
  save();
  return true;
}
function destroyUserSessions(userId) {
  const sessions = getDb().sessions;
  Object.keys(sessions).forEach(function (h) { if (sessions[h].userId === userId) delete sessions[h]; });
  save();
}
function updateGoals(userId, goals) {
  const user = findUserById(userId);
  if (!user) return null;
  user.goals = { newWords: goals.newWords, flashcards: goals.flashcards, minutes: goals.minutes };
  user.updatedAt = nowIso();
  save();
  return user;
}
function listBookmarks(userId) {
  return getDb().bookmarks.filter(function (b) { return b.userId === userId; }).map(function (b) { return b.cardKey; });
}
function listQuizResults(userId) {
  return getDb().quizResults.filter(function (r) { return r.userId === userId; })
    .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
}
function createDeck(userId, fields) {
  const deck = {
    id: "deck_" + crypto.randomBytes(8).toString("hex"),
    userId: userId, name: fields.name, description: fields.description || "",
    category: fields.category || "Бусад", createdAt: nowIso(), updatedAt: nowIso()
  };
  getDb().decks.push(deck);
  save();
  return deck;
}
function updateDeck(userId, deckId, fields) {
  const deck = getDeck(userId, deckId);
  if (!deck) return null;
  deck.name = fields.name;
  deck.description = fields.description || "";
  deck.category = fields.category || "Бусад";
  deck.updatedAt = nowIso();
  save();
  return deck;
}
function deleteDeck(userId, deckId) {
  const database = getDb();
  const deck = getDeck(userId, deckId);
  if (!deck) return false;
  const cardIds = database.cards.filter(function (c) { return c.deckId === deck.id; }).map(function (c) { return c.id; });
  database.cards = database.cards.filter(function (c) { return c.deckId !== deck.id; });
  database.decks = database.decks.filter(function (d) { return d.id !== deck.id; });
  cardIds.forEach(function (id) { delete database.reviews[userId + "|custom:" + id]; });
  const keys = cardIds.map(function (id) { return "custom:" + id; });
  database.bookmarks = database.bookmarks.filter(function (b) { return !(b.userId === userId && keys.indexOf(b.cardKey) > -1); });
  save();
  return true;
}
function countDeckCards(userId, deckId) {
  return getDb().cards.filter(function (c) { return c.deckId === deckId && c.userId === userId; }).length;
}
function createCard(userId, deckId, fields) {
  const database = getDb();
  const deck = getDeck(userId, deckId);
  if (!deck) return null;
  const card = {
    id: "card_" + crypto.randomBytes(8).toString("hex"),
    deckId: deck.id, userId: userId, japanese: fields.japanese, hiragana: fields.hiragana || "",
    romaji: fields.romaji || "", meaning: fields.meaning, example: fields.example || "",
    exampleTranslation: fields.exampleTranslation || "", notes: fields.notes || "",
    category: deck.category, createdAt: nowIso(), updatedAt: nowIso()
  };
  database.cards.push(card);
  save();
  return card;
}
function updateCard(userId, cardId, fields) {
  const card = getCard(userId, cardId);
  if (!card) return null;
  card.japanese = fields.japanese;
  card.hiragana = fields.hiragana || "";
  card.romaji = fields.romaji || "";
  card.meaning = fields.meaning;
  card.example = fields.example || "";
  card.exampleTranslation = fields.exampleTranslation || "";
  card.notes = fields.notes || "";
  card.updatedAt = nowIso();
  save();
  return card;
}
function deleteCard(userId, cardId) {
  const database = getDb();
  const card = getCard(userId, cardId);
  if (!card) return false;
  database.cards = database.cards.filter(function (c) { return c.id !== card.id; });
  delete database.reviews[userId + "|custom:" + card.id];
  database.bookmarks = database.bookmarks.filter(function (b) { return !(b.userId === userId && b.cardKey === "custom:" + card.id); });
  save();
  return true;
}

module.exports = {
  backend: "json",
  init: function () { load(); return Promise.resolve(); }, close: function () { return Promise.resolve(); },
  getContent: getContent, updateProfile: updateProfile, updatePassword: updatePassword,
  destroyUserSessions: destroyUserSessions, updateGoals: updateGoals, listBookmarks: listBookmarks, listQuizResults: listQuizResults,
  createDeck: createDeck, updateDeck: updateDeck, deleteDeck: deleteDeck, countDeckCards: countDeckCards,
  createCard: createCard, updateCard: updateCard, deleteCard: deleteCard,
  load: load, save: save, getDb: getDb,
  dateKey: dateKey, addDays: addDays,
  DEFAULT_GOALS: DEFAULT_GOALS, MAX_DECKS: MAX_DECKS, MAX_CARDS_PER_DECK: MAX_CARDS_PER_DECK,
  hashPassword: hashPassword, verifyPassword: verifyPassword, makeSalt: makeSalt,
  normalizeEmail: normalizeEmail, findUserByEmail: findUserByEmail, findUserByLogin: findUserByLogin,
  findUserById: findUserById, publicUser: publicUser, createUser: createUser,
  createSession: createSession, getUserByToken: getUserByToken, destroySession: destroySession,
  userSessionCount: userSessionCount,
  recordActivity: recordActivity, dailyFor: dailyFor, isActiveDay: isActiveDay, computeStreak: computeStreak,
  resolveCard: resolveCard, publicDecks: publicDecks, deckCards: deckCards,
  flattenVocabulary: flattenVocabulary,
  getReview: getReview, saveReview: saveReview, srsForUser: srsForUser, dueCount: dueCount,
  completeLesson: completeLesson, getProgressMap: getProgressMap,
  isBookmarked: isBookmarked, addBookmark: addBookmark, removeBookmark: removeBookmark,
  finishQuiz: finishQuiz, normalizeAnswer: normalizeAnswer,
  getDashboard: getDashboard, getHistory: getHistory,
  getUserDecks: getUserDecks, getDeck: getDeck, getDeckCards: getDeckCards, getCard: getCard, deckWithCount: deckWithCount
};
