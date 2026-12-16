// ============================================================
//  N4 Академи — PostgreSQL (Neon / Supabase / Render) сан
//  DATABASE_URL орчны хувьсагч байвал энэ сан ашиглагдана.
// ============================================================
const crypto = require("crypto");
const { Pool } = require("pg");
const contentModule = require("./content");
const { SCHEMA_SQL } = require("./schema");

const SESSION_TTL = 1000 * 60 * 60 * 24 * 30;
const DEFAULT_GOALS = { newWords: 10, flashcards: 15, minutes: 20 };
const MAX_DECKS = 50;
const MAX_CARDS_PER_DECK = 500;
const DAY_MS = 86400000;

let pool = null;
let schemaPromise = null;
let contentCache = null;

function getPool() {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    const local = /localhost|127\.0\.0\.1/.test(connectionString || "");
    const noSsl = String(process.env.PGSSLMODE || "").toLowerCase() === "disable";
    pool = new Pool({
      connectionString: connectionString,
      ssl: local || noSsl ? false : { rejectUnauthorized: false },
      max: Math.max(1, Number(process.env.PG_POOL_MAX) || 5),
      idleTimeoutMillis: 15000,
      connectionTimeoutMillis: 12000
    });
    pool.on("error", function (err) { console.error("PostgreSQL pool алдаа:", err.message); });
  }
  return pool;
}

async function init() {
  if (!schemaPromise) {
    schemaPromise = (async function () {
      const client = await getPool().connect();
      try {
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(728391042)");
        await client.query(SCHEMA_SQL);
        await client.query("COMMIT");
        await client.query("DELETE FROM sessions WHERE expires_at < now()");
      } catch (err) {
        try { await client.query("ROLLBACK"); } catch (e) {}
        schemaPromise = null;
        throw err;
      } finally {
        client.release();
      }
    })();
  }
  return schemaPromise;
}

async function close() {
  if (pool) { const p = pool; pool = null; schemaPromise = null; await p.end(); }
}

async function q(text, params) { await init(); return getPool().query(text, params); }

async function withTransaction(fn) {
  await init();
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    try { await client.query("ROLLBACK"); } catch (e) {}
    throw err;
  } finally {
    client.release();
  }
}

// ---------- Огноо (Монголын цагаар UTC+8) ----------
function dateKey(offsetDays) {
  const ms = Date.now() + 8 * 3600 * 1000 + (offsetDays || 0) * DAY_MS;
  return new Date(ms).toISOString().slice(0, 10);
}
function addDays(dateStr, days) {
  return new Date(Date.parse(dateStr + "T00:00:00Z") + days * DAY_MS).toISOString().slice(0, 10);
}
function dayNumber(dateStr) { return Math.floor(Date.parse(dateStr + "T00:00:00Z") / DAY_MS); }
function toIso(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  const d = new Date(value);
  return isNaN(d.getTime()) ? String(value) : d.toISOString();
}

// ---------- Криптограф ----------
function nowIso() { return new Date().toISOString(); }
function normalizeEmail(email) { return String(email || "").trim().toLowerCase(); }
function makeSalt() { return crypto.randomBytes(16).toString("hex"); }
function hashPassword(password, salt) {
  return crypto.scryptSync(String(password), salt, 64).toString("hex");
}
function verifyPassword(user, password) {
  if (!user || !user.passwordHash || !user.salt) return false;
  const hash = hashPassword(password, user.salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(user.passwordHash, "hex");
  if (a.length !== b.length) return false;
  try { return crypto.timingSafeEqual(a, b); } catch (e) { return false; }
}
function tokenHash(token) { return crypto.createHash("sha256").update(String(token)).digest("hex"); }
function newId(prefix, bytes) { return prefix + "_" + crypto.randomBytes(bytes || 9).toString("hex"); }

// ---------- Хэрэглэгч ----------
function mapUser(row) {
  if (!row) return null;
  return {
    id: row.id, username: row.username, email: row.email,
    salt: row.salt, passwordHash: row.password_hash,
    goals: {
      newWords: Number(row.goal_new_words), flashcards: Number(row.goal_flashcards), minutes: Number(row.goal_minutes)
    },
    createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at)
  };
}
function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id, username: user.username, email: user.email,
    createdAt: user.createdAt,
    goals: Object.assign({}, DEFAULT_GOALS, user.goals || {})
  };
}
function duplicateError(err) {
  const e = new Error("Энэ утга аль хэдийн бүртгэгдсэн байна.");
  e.code = err && err.code === "23505" ? "DUPLICATE" : (err && err.code) || "DB_ERROR";
  return e;
}
async function findUserByEmail(email) {
  const res = await q("SELECT * FROM users WHERE email_lower = $1 LIMIT 1", [normalizeEmail(email)]);
  return mapUser(res.rows[0]);
}
async function findUserByLogin(login) {
  const target = String(login || "").trim().toLowerCase();
  const res = await q("SELECT * FROM users WHERE email_lower = $1 OR username_lower = $1 LIMIT 1", [target]);
  return mapUser(res.rows[0]);
}
async function findUserById(id) {
  const res = await q("SELECT * FROM users WHERE id = $1 LIMIT 1", [id]);
  return mapUser(res.rows[0]);
}
async function createUser(username, email, password) {
  const id = newId("u");
  const salt = makeSalt();
  const passwordHash = hashPassword(password, salt);
  try {
    const res = await q(
      `INSERT INTO users (id, username, username_lower, email, email_lower, salt, password_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [id, username, username.toLowerCase(), email, normalizeEmail(email), salt, passwordHash]
    );
    return mapUser(res.rows[0]);
  } catch (err) { throw duplicateError(err); }
}
async function updateProfile(userId, username, email) {
  try {
    const res = await q(
      `UPDATE users SET username = $2, username_lower = $3, email = $4, email_lower = $5, updated_at = now()
       WHERE id = $1 RETURNING *`,
      [userId, username, username.toLowerCase(), email, normalizeEmail(email)]
    );
    return mapUser(res.rows[0]);
  } catch (err) { throw duplicateError(err); }
}
async function updatePassword(userId, newPassword) {
  const salt = makeSalt();
  const passwordHash = hashPassword(newPassword, salt);
  await q("UPDATE users SET salt = $2, password_hash = $3, updated_at = now() WHERE id = $1", [userId, salt, passwordHash]);
}
async function updateGoals(userId, goals) {
  const res = await q(
    `UPDATE users SET goal_new_words = $2, goal_flashcards = $3, goal_minutes = $4, updated_at = now()
     WHERE id = $1 RETURNING *`,
    [userId, goals.newWords, goals.flashcards, goals.minutes]
  );
  return mapUser(res.rows[0]);
}

// ---------- Сесс ----------
async function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL);
  await q("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)", [tokenHash(token), userId, expiresAt]);
  return token;
}
async function getUserByToken(token) {
  if (!token) return null;
  const h = tokenHash(token);
  const res = await q(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now() LIMIT 1`, [h]
  );
  if (!res.rows.length) {
    await q("DELETE FROM sessions WHERE token_hash = $1 AND expires_at <= now()", [h]).catch(function () {});
    return null;
  }
  return mapUser(res.rows[0]);
}
async function destroySession(token) {
  if (!token) return;
  await q("DELETE FROM sessions WHERE token_hash = $1", [tokenHash(token)]);
}
async function destroyUserSessions(userId) {
  await q("DELETE FROM sessions WHERE user_id = $1", [userId]);
}
async function userSessionCount(userId) {
  const res = await q("SELECT count(*)::int AS n FROM sessions WHERE user_id = $1 AND expires_at > now()", [userId]);
  return res.rows[0] ? res.rows[0].n : 0;
}

// ---------- Контент (статик хичээлүүд) ----------
function getContent() {
  if (!contentCache) contentCache = contentModule.buildContent();
  return contentCache;
}
function flattenVocabulary() {
  const out = [];
  getContent().vocabularyLessons.forEach(function (lesson) {
    lesson.words.forEach(function (word) { out.push({ lesson: lesson, word: word }); });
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
    romaji: "", back: k.meaning, example: k.example, exampleMn: k.exampleMn,
    note: "Он: " + k.onyomi + " · Кун: " + k.kunyomi, lessonId: k.lessonId,
    extra: { strokes: k.strokes, vocabulary: k.vocabulary, onyomi: k.onyomi, kunyomi: k.kunyomi }
  };
}
function customCard(c) {
  return {
    key: "custom:" + c.id, id: c.id, type: "custom",
    front: c.japanese, reading: c.hiragana, romaji: c.romaji,
    back: c.meaning, example: c.example, exampleMn: c.example_translation,
    note: c.notes || "", deckId: c.deck_id,
    extra: { category: c.category || "" }
  };
}
function publicDecks() {
  const c = getContent();
  const decks = [];
  const totalWords = flattenVocabulary().length;
  decks.push({
    key: "vocab-all", type: "vocab", title: "Бүх үгийн сан",
    description: "N4-ийн бүх " + totalWords + " үгийг SRS системээр давт.",
    category: "Үгийн сан", color: "pink", count: totalWords, guest: true
  });
  c.vocabularyLessons.forEach(function (lesson) {
    decks.push({
      key: "vocab-" + lesson.id, type: "vocab", title: lesson.title,
      description: lesson.description, category: "Үгийн сан", color: "pink",
      count: lesson.words.length, guest: true, lessonId: lesson.id
    });
  });
  decks.push({
    key: "kanji-all", type: "kanji", title: "Бүх ханз",
    description: "N4-ийн " + c.kanji.length + " ханзыг утга, уншлын хамт цээжил.",
    category: "Ханз", color: "teal", count: c.kanji.length, guest: true
  });
  c.kanjiLessons.forEach(function (lesson) {
    const count = c.kanji.filter(function (k) { return k.lessonId === lesson.id; }).length;
    decks.push({
      key: "kanji-" + lesson.id, type: "kanji", title: lesson.title,
      description: lesson.description, category: "Ханз", color: "teal",
      count: count, guest: true, lessonId: lesson.id
    });
  });
  return decks;
}
function publicDeckCards(key) {
  const c = getContent();
  if (key === "vocab-all") return flattenVocabulary().map(function (x) { return vocabCard(x.lesson, x.word); });
  if (key.indexOf("vocab-") === 0) {
    const lesson = c.vocabularyLessons.find(function (l) { return l.id === key.slice(6); });
    return lesson ? lesson.words.map(function (w) { return vocabCard(lesson, w); }) : [];
  }
  if (key === "kanji-all") return c.kanji.map(kanjiCard);
  if (key.indexOf("kanji-") === 0) {
    const lessonId = key.slice(6);
    return c.kanji.filter(function (k) { return k.lessonId === lessonId; }).map(kanjiCard);
  }
  return [];
}
async function resolveCard(cardKey, userId) {
  if (!cardKey || typeof cardKey !== "string") return null;
  const idx = cardKey.indexOf(":");
  if (idx <= 0) return null;
  const kind = cardKey.slice(0, idx);
  const id = cardKey.slice(idx + 1);
  const c = getContent();
  if (kind === "vocab") {
    const all = flattenVocabulary();
    for (let i = 0; i < all.length; i++) {
      if (all[i].word.id === id) return vocabCard(all[i].lesson, all[i].word);
    }
    return null;
  }
  if (kind === "kanji") {
    const k = c.kanji.find(function (x) { return x.id === id; });
    return k ? kanjiCard(k) : null;
  }
  if (kind === "custom" && userId) {
    const res = await q("SELECT * FROM cards WHERE id = $1 AND user_id = $2 LIMIT 1", [id, userId]);
    return res.rows[0] ? customCard(res.rows[0]) : null;
  }
  return null;
}
async function deckCards(key, userId) {
  if (!key) return [];
  if (key === "favorites") {
    if (!userId) return [];
    const keys = await listBookmarks(userId);
    const out = [];
    for (let i = 0; i < keys.length; i++) {
      const card = await resolveCard(keys[i], userId);
      if (card) out.push(card);
    }
    return out;
  }
  if (key.indexOf("custom:") === 0) return [];
  return publicDeckCards(key);
}

// ---------- SRS ----------
function mapReview(row) {
  if (!row) return null;
  return {
    userId: row.user_id, cardKey: row.card_key, cardType: row.card_type, deckKey: row.deck_key,
    interval: Number(row.interval_days), ease: Number(row.ease),
    dueAt: row.due_at instanceof Date ? row.due_at.getTime() : new Date(row.due_at).getTime(),
    timesSeen: Number(row.times_seen), knownCount: Number(row.known_count),
    lastRating: row.last_rating, lastReviewedAt: toIso(row.last_reviewed_at),
    firstSeenAt: toIso(row.first_seen_at), mastered: Number(row.interval_days) >= 7
  };
}
async function getReview(userId, cardKey) {
  const res = await q("SELECT * FROM reviews WHERE user_id = $1 AND card_key = $2 LIMIT 1", [userId, cardKey]);
  return mapReview(res.rows[0]);
}
async function saveReview(userId, cardKey, cardType, rating, deckKey) {
  return withTransaction(async function (client) {
    await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", ["review:" + userId + "|" + cardKey]);
    const prevRes = await client.query("SELECT * FROM reviews WHERE user_id = $1 AND card_key = $2 FOR UPDATE", [userId, cardKey]);
    const prev = prevRes.rows[0] || null;
    const now = Date.now();
    const isNew = !prev;
    let interval = prev ? Number(prev.interval_days || 0) : 0;
    let ease = prev ? Number(prev.ease || 2.3) : 2.3;
    let dueAt = now + 10 * 60 * 1000;
    let knownCount = prev ? Number(prev.known_count || 0) : 0;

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
      ease = Math.min(3.2, round2(ease + 0.1));
      dueAt = now + interval * DAY_MS;
      knownCount += 1;
    }
    ease = round2(ease);
    const type = cardType || (prev ? prev.card_type : "vocab");
    const deck = deckKey || (prev ? prev.deck_key : "");
    const firstSeen = prev ? prev.first_seen_at : new Date(now);
    const res = await client.query(
      `INSERT INTO reviews (user_id, card_key, card_type, deck_key, interval_days, ease, due_at,
          times_seen, known_count, last_rating, last_reviewed_at, first_seen_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ON CONFLICT (user_id, card_key) DO UPDATE SET
          card_type = EXCLUDED.card_type, deck_key = EXCLUDED.deck_key,
          interval_days = EXCLUDED.interval_days, ease = EXCLUDED.ease, due_at = EXCLUDED.due_at,
          times_seen = EXCLUDED.times_seen, known_count = EXCLUDED.known_count,
          last_rating = EXCLUDED.last_rating, last_reviewed_at = EXCLUDED.last_reviewed_at
       RETURNING *`,
      [userId, cardKey, type, deck, interval, ease, new Date(dueAt),
        (prev ? Number(prev.times_seen) : 0) + 1, knownCount, rating, new Date(now), firstSeen]
    );
    return { state: mapReview(res.rows[0]), isNew: isNew };
  });
}
function round2(n) { return Math.round(n * 100) / 100; }
async function srsForUser(userId) {
  const res = await q("SELECT * FROM reviews WHERE user_id = $1", [userId]);
  const out = {};
  res.rows.forEach(function (row) { const s = mapReview(row); out[s.cardKey] = s; });
  return out;
}
async function dueCount(userId) {
  const res = await q("SELECT count(*)::int AS n FROM reviews WHERE user_id = $1 AND due_at <= now()", [userId]);
  return res.rows[0] ? res.rows[0].n : 0;
}

// ---------- Өдөр тутмын идэвх ----------
function mapDaily(row) {
  if (!row) return null;
  return {
    date: row.activity_date, seconds: Number(row.seconds), flashcards: Number(row.flashcards),
    correct: Number(row.correct), incorrect: Number(row.incorrect), lessons: Number(row.lessons),
    quizzes: Number(row.quizzes), newWords: Number(row.new_words), newKanji: Number(row.new_kanji),
    createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at)
  };
}
function isActiveDay(rec) {
  return !!(rec && (rec.seconds >= 60 || rec.flashcards > 0 || rec.lessons > 0 || rec.quizzes > 0));
}
async function recordActivityWith(client, userId, patch, dateOverride) {
  if (!userId) return null;
  const p = patch || {};
  const num = function (key) { return Math.max(0, Math.round(Number(p[key]) || 0)); };
  const vals = [num("seconds"), num("flashcards"), num("correct"), num("incorrect"), num("lessons"), num("quizzes"), num("newWords"), num("newKanji")];
  const res = await client.query(
    `INSERT INTO daily_activity (user_id, activity_date, seconds, flashcards, correct, incorrect, lessons, quizzes, new_words, new_kanji)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     ON CONFLICT (user_id, activity_date) DO UPDATE SET
       seconds = daily_activity.seconds + EXCLUDED.seconds,
       flashcards = daily_activity.flashcards + EXCLUDED.flashcards,
       correct = daily_activity.correct + EXCLUDED.correct,
       incorrect = daily_activity.incorrect + EXCLUDED.incorrect,
       lessons = daily_activity.lessons + EXCLUDED.lessons,
       quizzes = daily_activity.quizzes + EXCLUDED.quizzes,
       new_words = daily_activity.new_words + EXCLUDED.new_words,
       new_kanji = daily_activity.new_kanji + EXCLUDED.new_kanji,
       updated_at = now()
     RETURNING *`,
    [userId, dateOverride || dateKey(0)].concat(vals)
  );
  return mapDaily(res.rows[0]);
}
async function recordActivity(userId, patch, dateOverride) {
  await init();
  return recordActivityWith(getPool(), userId, patch, dateOverride);
}
function computeStreakFromMap(days) {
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

// ---------- Явц ----------
function mapProgress(row) {
  return { userId: row.user_id, type: row.type, itemId: row.item_id, title: row.title, completedAt: toIso(row.completed_at) };
}
async function completeLesson(userId, type, itemId, title, seconds) {
  const sec = Math.min(1800, Math.max(0, Number(seconds) || 0));
  return withTransaction(async function (client) {
    const ins = await client.query(
      `INSERT INTO progress (user_id, type, item_id, title) VALUES ($1,$2,$3,$4)
       ON CONFLICT (user_id, type, item_id) DO NOTHING RETURNING *`,
      [userId, type, itemId, title || ""]
    );
    if (ins.rowCount) {
      await recordActivityWith(client, userId, { lessons: 1, seconds: sec });
      return { alreadyDone: false, record: mapProgress(ins.rows[0]) };
    }
    if (sec) await recordActivityWith(client, userId, { seconds: sec });
    const ex = await client.query("SELECT * FROM progress WHERE user_id = $1 AND type = $2 AND item_id = $3", [userId, type, itemId]);
    return { alreadyDone: true, record: mapProgress(ex.rows[0]) };
  });
}

// ---------- Хадгалсан карт ----------
async function listBookmarks(userId) {
  const res = await q("SELECT card_key FROM bookmarks WHERE user_id = $1 ORDER BY created_at ASC", [userId]);
  return res.rows.map(function (r) { return r.card_key; });
}
async function isBookmarked(userId, cardKey) {
  const res = await q("SELECT 1 FROM bookmarks WHERE user_id = $1 AND card_key = $2", [userId, cardKey]);
  return res.rowCount > 0;
}
async function addBookmark(userId, cardKey) {
  const res = await q(
    "INSERT INTO bookmarks (user_id, card_key) VALUES ($1, $2) ON CONFLICT (user_id, card_key) DO NOTHING RETURNING card_key",
    [userId, cardKey]
  );
  return res.rowCount > 0;
}
async function removeBookmark(userId, cardKey) {
  const res = await q("DELETE FROM bookmarks WHERE user_id = $1 AND card_key = $2", [userId, cardKey]);
  return res.rowCount > 0;
}

// ---------- Шалгалт ----------
function normalizeAnswer(value) {
  return String(value === null || value === undefined ? "" : value)
    .trim().toLowerCase()
    .replace(/[\s\u3000]/g, "")
    .replace(/[。、．，.!?！？]/g, "");
}
function mapQuizResult(row) {
  return {
    id: row.id, quizId: row.quiz_id, title: row.title, score: Number(row.score), total: Number(row.total),
    accuracy: Number(row.accuracy), results: row.results || [], recommendations: row.recommendations || [],
    durationSec: Number(row.duration_sec), createdAt: toIso(row.created_at), userId: row.user_id
  };
}
async function finishQuiz(userId, quizId, answers, durationSec) {
  const quiz = getContent().quizzes.find(function (x) { return x.id === quizId; });
  if (!quiz) return null;
  const results = [];
  let correct = 0;
  quiz.questions.forEach(function (qq) {
    const given = answers && answers[qq.id] !== undefined ? answers[qq.id] : null;
    let ok = false;
    if (qq.type === "order") {
      const arr = Array.isArray(given) ? given : [];
      ok = arr.length === qq.answer.length && arr.every(function (v, i) { return String(v) === String(qq.answer[i]); });
    } else if (qq.type === "fill") {
      const norm = normalizeAnswer(given);
      const accepted = [qq.answer].concat(qq.accept || []);
      ok = accepted.some(function (a) { return normalizeAnswer(a) === norm; });
    } else {
      ok = Number(given) === Number(qq.answer);
    }
    if (ok) correct += 1;
    results.push({
      id: qq.id, type: qq.type, prompt: qq.prompt, given: given,
      correctAnswer: qq.type === "order" ? qq.answer.join("") : (qq.type === "fill" ? qq.answer : qq.options[qq.answer]),
      correctOption: qq.type === "order" || qq.type === "fill" ? null : qq.answer,
      options: qq.options || null, isCorrect: ok, explanation: qq.explanation, lesson: qq.lesson || null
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
  const created = new Date();
  const dur = Math.min(7200, Math.max(0, Math.round(Number(durationSec) || 0)));
  const payload = {
    id: newId("qr", 8), quizId: quiz.id, title: quiz.title, score: correct, total: total,
    accuracy: accuracy, results: results, recommendations: wrongLessons,
    durationSec: dur, createdAt: created.toISOString(), userId: userId || null
  };
  if (userId) {
    await withTransaction(async function (client) {
      await client.query(
        `INSERT INTO quiz_results (id, user_id, quiz_id, title, score, total, accuracy, results, recommendations, duration_sec, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb,$10,$11)`,
        [payload.id, userId, quiz.id, quiz.title, correct, total, accuracy,
          JSON.stringify(results), JSON.stringify(wrongLessons), dur, created]
      );
      await recordActivityWith(client, userId, {
        quizzes: 1, correct: correct, incorrect: total - correct, seconds: Math.min(3600, dur)
      });
    });
  }
  return payload;
}
async function listQuizResults(userId) {
  const res = await q("SELECT * FROM quiz_results WHERE user_id = $1 ORDER BY created_at DESC", [userId]);
  return res.rows.map(mapQuizResult);
}

// ---------- Хяналтын самбар ----------
async function touchContinueHref(row) {
  const map = { grammar: "#/grammar/", reading: "#/reading/", listening: "#/listening/", vocabulary: "#/vocabulary/", kanjiLesson: "#/kanji" };
  return { title: row.title, type: row.type, href: (map[row.type] || "#/courses") + (row.type === "kanjiLesson" ? "" : row.item_id) };
}
async function getDashboard(userId) {
  const c = getContent();
  const user = await findUserById(userId);
  const states = await srsForUser(userId);
  const [progressRes, dailyRes, quizRes, countsRes] = await Promise.all([
    q("SELECT * FROM progress WHERE user_id = $1 ORDER BY completed_at DESC", [userId]),
    q("SELECT * FROM daily_activity WHERE user_id = $1 ORDER BY activity_date ASC", [userId]),
    q("SELECT * FROM quiz_results WHERE user_id = $1 ORDER BY created_at ASC", [userId]),
    q(`SELECT (SELECT count(*)::int FROM decks WHERE user_id = $1) AS decks,
              (SELECT count(*)::int FROM cards WHERE user_id = $1) AS cards,
              (SELECT count(*)::int FROM bookmarks WHERE user_id = $1) AS bookmarks`, [userId])
  ]);

  const dailyMap = {};
  dailyRes.rows.forEach(function (row) { const d = mapDaily(row); dailyMap[d.date] = d; });
  const todayKey = dateKey(0);
  const todayRec = dailyMap[todayKey] || {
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

  const progressList = progressRes.rows.map(mapProgress);
  const progressMap = {};
  progressList.forEach(function (p) { progressMap[p.type + ":" + p.itemId] = p; });
  const countType = function (type) { return progressList.filter(function (p) { return p.type === type; }).length; };
  const grammarDone = countType("grammar");
  const readingDone = countType("reading");
  const listeningDone = countType("listening");
  const vocabLessonsDone = countType("vocabulary");
  const kanjiLessonsDone = countType("kanjiLesson");

  const vocabTotal = flattenVocabulary().length;
  const kanjiTotal = c.kanji.length;
  const cats = [
    { id: "vocabulary", label: "Үгийн сан", done: vocabLearned, total: vocabTotal, color: "pink", href: "#/vocabulary" },
    { id: "kanji", label: "Ханз", done: kanjiLearned, total: kanjiTotal, color: "teal", href: "#/kanji" },
    { id: "grammar", label: "Дүрэм", done: grammarDone, total: c.grammar.length, color: "purple", href: "#/grammar" },
    { id: "reading", label: "Унших", done: readingDone, total: c.reading.length, color: "blue", href: "#/reading" },
    { id: "listening", label: "Сонсох", done: listeningDone, total: c.listening.length, color: "yellow", href: "#/listening" }
  ];
  cats.forEach(function (cat) { cat.pct = cat.total ? Math.min(100, Math.round((cat.done / cat.total) * 100)) : 0; });
  const completion = Math.round(cats.reduce(function (sum, cat) { return sum + cat.pct; }, 0) / cats.length);

  const quizzes = quizRes.rows.map(mapQuizResult);
  const quizCount = quizzes.length;
  const quizAvg = quizCount ? Math.round(quizzes.reduce(function (s, r) { return s + r.accuracy; }, 0) / quizCount) : 0;
  const quizBest = quizCount ? Math.max.apply(null, quizzes.map(function (r) { return r.accuracy; })) : 0;
  const quizRecent = quizzes.slice().sort(function (a, b) { return new Date(a.createdAt) - new Date(b.createdAt); }).slice(-10);

  const streak = computeStreakFromMap(dailyMap);
  const calendar = [];
  for (let i = 34; i >= 0; i--) {
    const d = dateKey(-i);
    const rec = dailyMap[d];
    calendar.push({
      date: d, active: isActiveDay(rec), isToday: i === 0,
      seconds: rec ? rec.seconds : 0, flashcards: rec ? rec.flashcards : 0
    });
  }
  const recentDays = Object.keys(dailyMap).sort().reverse().slice(0, 7).map(function (d) { return dailyMap[d]; });

  let continueItem = null;
  if (progressList.length) {
    continueItem = await touchContinueHref(progressList[0]);
  } else if (c.grammar[0]) {
    const g = c.grammar[0];
    continueItem = { title: g.pattern + " — " + g.title, type: "grammar", href: "#/grammar/" + g.id };
  }

  const badges = [];
  if (totalReviewed > 0) badges.push({ id: "first-review", label: "Анхны давталт", icon: "sparkle", unlocked: true });
  if (vocabLearned >= 10) badges.push({ id: "words10", label: "10 үг эзэмшсэн", icon: "vocab", unlocked: true });
  if (kanjiLearned >= 10) badges.push({ id: "kanji10", label: "10 ханз эзэмшсэн", icon: "kanji", unlocked: true });
  if (streak.current >= 3) badges.push({ id: "streak3", label: "3 өдрийн цуваа", icon: "flame", unlocked: true });
  if (streak.current >= 7) badges.push({ id: "streak7", label: "7 өдрийн цуваа", icon: "flame", unlocked: true });
  if (quizCount >= 5) badges.push({ id: "quiz5", label: "5 шалгалт", icon: "practice", unlocked: true });
  if (grammarDone >= 5) badges.push({ id: "grammar5", label: "5 дүрэм", icon: "grammar", unlocked: true });

  const todaySeconds = Number(todayRec.seconds || 0);
  const dueNow = Object.keys(states).filter(function (key) { return states[key].dueAt <= Date.now(); }).length;

  return {
    today: {
      date: todayKey, minutes: Math.round(todaySeconds / 60), seconds: todaySeconds,
      flashcards: todayRec.flashcards || 0, correct: todayRec.correct || 0, incorrect: todayRec.incorrect || 0,
      lessons: todayRec.lessons || 0, quizzes: todayRec.quizzes || 0,
      newWords: todayRec.newWords || 0, newKanji: todayRec.newKanji || 0
    },
    goals: goals,
    goalProgress: {
      newWords: { done: todayRec.newWords || 0, goal: goals.newWords, pct: goals.newWords ? Math.min(100, Math.round(((todayRec.newWords || 0) / goals.newWords) * 100)) : 0 },
      flashcards: { done: todayRec.flashcards || 0, goal: goals.flashcards, pct: goals.flashcards ? Math.min(100, Math.round(((todayRec.flashcards || 0) / goals.flashcards) * 100)) : 0 },
      minutes: { done: Math.round(todaySeconds / 60), goal: goals.minutes, pct: goals.minutes ? Math.min(100, Math.round(((todaySeconds / 60) / goals.minutes) * 100)) : 0 }
    },
    streak: streak,
    calendar: calendar,
    overall: {
      vocabLearned: vocabLearned, vocabTotal: vocabTotal,
      kanjiLearned: kanjiLearned, kanjiTotal: kanjiTotal,
      grammarDone: grammarDone, grammarTotal: c.grammar.length,
      readingDone: readingDone, readingTotal: c.reading.length,
      listeningDone: listeningDone, listeningTotal: c.listening.length,
      vocabLessonsDone: vocabLessonsDone, vocabLessonsTotal: c.vocabularyLessons.length,
      kanjiLessonsDone: kanjiLessonsDone, kanjiLessonsTotal: c.kanjiLessons.length,
      totalReviewed: totalReviewed, mastered: mastered, inProgress: inProgress,
      customCards: countsRes.rows[0].cards, decks: countsRes.rows[0].decks, bookmarks: countsRes.rows[0].bookmarks,
      completion: completion, categories: cats
    },
    quiz: { count: quizCount, average: quizAvg, best: quizBest, recent: quizRecent },
    recentDays: recentDays,
    continueItem: continueItem,
    dueCount: dueNow,
    progressMap: progressMap,
    badges: badges
  };
}
async function getHistory(userId, days) {
  const limit = Math.max(1, Math.min(365, Number(days) || 30));
  const res = await q("SELECT * FROM daily_activity WHERE user_id = $1", [userId]);
  const map = {};
  res.rows.forEach(function (row) { const d = mapDaily(row); map[d.date] = d; });
  const out = [];
  for (let i = 0; i < limit; i++) {
    const d = dateKey(-i);
    if (map[d] && isActiveDay(map[d])) out.push(map[d]);
  }
  return out;
}

// ---------- Багц ба карт ----------
function mapDeck(row) {
  if (!row) return null;
  return {
    id: row.id, userId: row.user_id, name: row.name, description: row.description,
    category: row.category, createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at)
  };
}
function mapCardRow(row) {
  return {
    id: row.id, deckId: row.deck_id, userId: row.user_id, japanese: row.japanese,
    hiragana: row.hiragana, romaji: row.romaji, meaning: row.meaning, example: row.example,
    exampleTranslation: row.example_translation, notes: row.notes, category: row.category,
    createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at)
  };
}
async function getUserDecks(userId) {
  const res = await q(
    `SELECT d.*, count(c.id)::int AS card_count,
            count(c.id) FILTER (WHERE r.interval_days >= 7)::int AS mastered
     FROM decks d
     LEFT JOIN cards c ON c.deck_id = d.id
     LEFT JOIN reviews r ON r.user_id = d.user_id AND r.card_key = 'custom:' || c.id
     WHERE d.user_id = $1
     GROUP BY d.id ORDER BY d.created_at DESC`, [userId]
  );
  return res.rows.map(function (row) { return deckApi(row); });
}
function deckApi(row, deckId) {
  return {
    id: deckId || row.id, name: row.name, description: row.description, category: row.category,
    createdAt: toIso(row.created_at), cardCount: row.card_count === undefined ? 0 : Number(row.card_count),
    mastered: row.mastered === undefined ? 0 : Number(row.mastered)
  };
}
async function deckWithCount(deck) {
  const res = await q(
    `SELECT d.*, count(c.id)::int AS card_count,
            count(c.id) FILTER (WHERE r.interval_days >= 7)::int AS mastered
     FROM decks d
     LEFT JOIN cards c ON c.deck_id = d.id
     LEFT JOIN reviews r ON r.user_id = d.user_id AND r.card_key = 'custom:' || c.id
     WHERE d.id = $1 GROUP BY d.id`, [deck.id]
  );
  return res.rows[0] ? deckApi(res.rows[0]) : deckApi({ name: deck.name, description: deck.description, category: deck.category, created_at: new Date(), card_count: 0, mastered: 0 }, deck.id);
}
async function getDeck(userId, deckId) {
  const res = await q("SELECT * FROM decks WHERE id = $1 AND user_id = $2 LIMIT 1", [deckId, userId]);
  return mapDeck(res.rows[0]);
}
async function createDeck(userId, fields) {
  const id = newId("deck", 8);
  const res = await q(
    `INSERT INTO decks (id, user_id, name, description, category) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [id, userId, fields.name, fields.description || "", fields.category || "Бусад"]
  );
  return mapDeck(res.rows[0]);
}
async function updateDeck(userId, deckId, fields) {
  const res = await q(
    `UPDATE decks SET name = $3, description = $4, category = $5, updated_at = now()
     WHERE id = $1 AND user_id = $2 RETURNING *`,
    [deckId, userId, fields.name, fields.description || "", fields.category || "Бусад"]
  );
  return mapDeck(res.rows[0]);
}
async function deleteDeck(userId, deckId) {
  return withTransaction(async function (client) {
    const own = await client.query("SELECT id FROM decks WHERE id = $1 AND user_id = $2 FOR UPDATE", [deckId, userId]);
    if (!own.rowCount) return false;
    const cards = await client.query("SELECT id FROM cards WHERE deck_id = $1 AND user_id = $2", [deckId, userId]);
    if (cards.rows.length) {
      const keys = cards.rows.map(function (r) { return "custom:" + r.id; });
      await client.query("DELETE FROM reviews WHERE user_id = $1 AND card_key = ANY($2::text[])", [userId, keys]);
      await client.query("DELETE FROM bookmarks WHERE user_id = $1 AND card_key = ANY($2::text[])", [userId, keys]);
    }
    await client.query("DELETE FROM decks WHERE id = $1 AND user_id = $2", [deckId, userId]);
    return true;
  });
}
async function getDeckCards(userId, deckId) {
  const res = await q(
    `SELECT c.* FROM cards c JOIN decks d ON d.id = c.deck_id
     WHERE c.deck_id = $1 AND d.user_id = $2 AND c.user_id = $2 ORDER BY c.created_at ASC`,
    [deckId, userId]
  );
  return res.rows.map(customCard);
}
async function countDeckCards(userId, deckId) {
  const res = await q("SELECT count(*)::int AS n FROM cards WHERE deck_id = $1 AND user_id = $2", [deckId, userId]);
  return res.rows[0].n;
}
async function createCard(userId, deckId, fields) {
  return withTransaction(async function (client) {
    const deck = await client.query("SELECT * FROM decks WHERE id = $1 AND user_id = $2 FOR UPDATE", [deckId, userId]);
    if (!deck.rowCount) { const e = new Error("Багц олдсонгүй."); e.code = "NOT_FOUND"; throw e; }
    const countRes = await client.query("SELECT count(*)::int AS n FROM cards WHERE deck_id = $1", [deckId]);
    if (countRes.rows[0].n >= MAX_CARDS_PER_DECK) { const e = new Error("LIMIT"); e.code = "LIMIT"; throw e; }
    const id = newId("card", 8);
    const res = await client.query(
      `INSERT INTO cards (id, deck_id, user_id, japanese, hiragana, romaji, meaning, example, example_translation, notes, category)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [id, deckId, userId, fields.japanese, fields.hiragana || "", fields.romaji || "", fields.meaning,
        fields.example || "", fields.exampleTranslation || "", fields.notes || "", deck.category || ""]
    );
    return mapCardRow(res.rows[0]);
  });
}
async function getCard(userId, cardId) {
  const res = await q("SELECT * FROM cards WHERE id = $1 AND user_id = $2 LIMIT 1", [cardId, userId]);
  return res.rows[0] ? mapCardRow(res.rows[0]) : null;
}
async function updateCard(userId, cardId, fields) {
  const res = await q(
    `UPDATE cards SET japanese = $3, hiragana = $4, romaji = $5, meaning = $6,
        example = $7, example_translation = $8, notes = $9, updated_at = now()
     WHERE id = $1 AND user_id = $2 RETURNING *`,
    [cardId, userId, fields.japanese, fields.hiragana || "", fields.romaji || "", fields.meaning,
      fields.example || "", fields.exampleTranslation || "", fields.notes || ""]
  );
  return res.rows[0] ? mapCardRow(res.rows[0]) : null;
}
async function deleteCard(userId, cardId) {
  return withTransaction(async function (client) {
    const own = await client.query("SELECT id FROM cards WHERE id = $1 AND user_id = $2 FOR UPDATE", [cardId, userId]);
    if (!own.rowCount) return false;
    const key = "custom:" + cardId;
    await client.query("DELETE FROM reviews WHERE user_id = $1 AND card_key = $2", [userId, key]);
    await client.query("DELETE FROM bookmarks WHERE user_id = $1 AND card_key = $2", [userId, key]);
    await client.query("DELETE FROM cards WHERE id = $1 AND user_id = $2", [cardId, userId]);
    return true;
  });
}

module.exports = {
  backend: "postgres",
  init: init, close: close, save: async function () {},
  dateKey: dateKey, addDays: addDays,
  DEFAULT_GOALS: DEFAULT_GOALS, MAX_DECKS: MAX_DECKS, MAX_CARDS_PER_DECK: MAX_CARDS_PER_DECK,
  hashPassword: hashPassword, verifyPassword: verifyPassword, makeSalt: makeSalt,
  normalizeEmail: normalizeEmail, findUserByEmail: findUserByEmail, findUserByLogin: findUserByLogin,
  findUserById: findUserById, publicUser: publicUser, createUser: createUser,
  updateProfile: updateProfile, updatePassword: updatePassword, updateGoals: updateGoals,
  createSession: createSession, getUserByToken: getUserByToken, destroySession: destroySession,
  destroyUserSessions: destroyUserSessions, userSessionCount: userSessionCount,
  getContent: getContent, publicDecks: publicDecks, deckCards: deckCards, resolveCard: resolveCard,
  flattenVocabulary: flattenVocabulary,
  // legacy-compatible no-op hooks
  recordActivity: recordActivity, isActiveDay: isActiveDay,
  getReview: getReview, saveReview: saveReview, srsForUser: srsForUser, dueCount: dueCount,
  completeLesson: completeLesson, isBookmarked: isBookmarked, addBookmark: addBookmark, removeBookmark: removeBookmark,
  listBookmarks: listBookmarks, finishQuiz: finishQuiz, normalizeAnswer: normalizeAnswer,
  getDashboard: getDashboard, getHistory: getHistory, listQuizResults: listQuizResults,
  getUserDecks: getUserDecks, getDeck: getDeck, getDeckCards: getDeckCards, getCard: getCard,
  deckWithCount: deckWithCount, createDeck: createDeck, updateDeck: updateDeck, deleteDeck: deleteDeck,
  createCard: createCard, updateCard: updateCard, deleteCard: deleteCard, countDeckCards: countDeckCards
};
