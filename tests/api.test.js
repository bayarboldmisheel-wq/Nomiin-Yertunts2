// Focused API integration test. Run: npm test
// Uses the local JSON store in a temporary directory; no production data is touched.
const http = require("http");
const zlib = require("zlib");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const content = require("../server/content").buildContent();

const PORT = Number(process.env.TEST_PORT) || 3199;
const BASE = "http://127.0.0.1:" + PORT;
let passed = 0;

function assert(cond, message) {
  if (!cond) throw new Error("ASSERT: " + message);
  passed += 1;
}

function request(method, urlPath, body, cookie, extraHeaders) {
  return new Promise(function (resolve, reject) {
    const payload = body === undefined || body === null ? null : JSON.stringify(body);
    const headers = Object.assign({ "Accept-Encoding": "gzip" }, extraHeaders || {});
    if (payload !== null) { headers["Content-Type"] = "application/json"; headers["Content-Length"] = Buffer.byteLength(payload); }
    if (cookie) headers["Cookie"] = cookie;
    const req = http.request({ host: "127.0.0.1", port: PORT, path: urlPath, method: method, headers: headers }, function (res) {
      const chunks = [];
      res.on("data", function (c) { chunks.push(c); });
      res.on("end", function () {
        let buf = Buffer.concat(chunks);
        if (res.headers["content-encoding"] === "gzip" && buf.length) {
          try { buf = zlib.gunzipSync(buf); } catch (e) {}
        }
        const text = buf.toString("utf8");
        let json = null;
        try { json = JSON.parse(text); } catch (e) {}
        resolve({ status: res.statusCode, headers: res.headers, json: json, text: text });
      });
    });
    req.on("error", reject);
    if (payload !== null) req.write(payload);
    req.end();
  });
}

function getCookie(res) {
  const raw = res.headers["set-cookie"];
  if (!raw) return null;
  const first = Array.isArray(raw) ? raw[0] : raw;
  return first.split(";")[0];
}

async function waitForServer() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await request("GET", "/api/health");
      if (r.status === 200) return r;
    } catch (e) {}
    await new Promise(function (r) { setTimeout(r, 100); });
  }
  throw new Error("Server did not start");
}

async function run() {
  const firstWord = content.vocabularyLessons[0].words[0];
  const firstKanji = content.kanji[0];
  const firstGrammar = content.grammar[0];
  const quiz = content.quizzes[0];
  const fullAnswers = {};
  quiz.questions.forEach(function (q) { fullAnswers[q.id] = q.answer; });

  // --- Public content & health ---
  const health = await request("GET", "/api/health");
  assert(health.status === 200 && health.json.ok, "health ok");
  const home = await request("GET", "/");
  assert(home.status === 200 && /N4/.test(home.text), "home page served");
  assert(/content-security-policy/i.test(Object.keys(home.headers).join(",")) || home.headers["content-security-policy"], "CSP header present");
  const contentRes = await request("GET", "/api/content");
  assert(contentRes.status === 200 && contentRes.json.content.stats.words > 0, "content loads");
  assert(contentRes.json.content.quizzes[0].questions[0].answer === undefined, "quiz answers are hidden");
  assert(contentRes.headers["content-encoding"] === "gzip", "API response gzip");
  const pubDeck = await request("GET", "/api/public-decks/vocab-all/cards");
  assert(pubDeck.status === 200 && pubDeck.json.cards.length === contentRes.json.content.stats.words, "guest can load public cards");
  const blocked1 = await request("GET", "/server/store.js");
  assert(blocked1.status === 404, "server source is not public");
  const blocked2 = await request("GET", "/package.json");
  assert(blocked2.status === 404, "package.json is not public");
  const blocked3 = await request("GET", "/data/n4-db.json");
  assert(blocked3.status === 404, "database file is not public");

  // --- Protected endpoints reject guests ---
  for (const p of ["/api/dashboard", "/api/decks", "/api/srs", "/api/bookmarks", "/api/history", "/api/quiz-results"]) {
    const r = await request("GET", p);
    assert(r.status === 401, "guest blocked from " + p);
  }
  const guestFav = await request("GET", "/api/public-decks/favorites/cards");
  assert(guestFav.status === 401, "guest blocked from favorites");
  const guestReview = await request("POST", "/api/reviews", { cardKey: "vocab:" + firstWord.id, rating: "good" });
  assert(guestReview.status === 401, "guest cannot save reviews");

  // --- Registration / validation ---
  const badReg = await request("POST", "/api/auth/register", { username: "ab", email: "bad", password: "123", confirm: "123" });
  assert(badReg.status === 400, "weak registration rejected");
  const mismatch = await request("POST", "/api/auth/register", { username: "alice", email: "alice@example.com", password: "secret12", confirm: "secret13" });
  assert(mismatch.status === 400, "password mismatch rejected");
  const regA = await request("POST", "/api/auth/register", { username: "alice", email: "Alice@Example.com", password: "secret12", confirm: "secret12" });
  assert(regA.status === 201 && regA.json.user.username === "alice" && regA.json.user.email === "alice@example.com", "alice registered");
  assert(!/password/i.test(JSON.stringify(regA.json)), "no password hash leaked");
  const cookieA = getCookie(regA);
  assert(cookieA && /HttpOnly/.test(regA.headers["set-cookie"][0]), "session cookie is HttpOnly");
  const dupReg = await request("POST", "/api/auth/register", { username: "alice2", email: "alice@example.com", password: "secret12", confirm: "secret12" });
  assert(dupReg.status === 409, "duplicate email rejected");
  const dupName = await request("POST", "/api/auth/register", { username: "alice", email: "alice2@example.com", password: "secret12", confirm: "secret12" });
  assert(dupName.status === 409, "duplicate username rejected");
  const csrf = await request("POST", "/api/auth/login", { login: "alice@example.com", password: "secret12" }, null, { Origin: "https://evil.example" });
  assert(csrf.status === 403, "cross-origin mutation rejected");
  const meA = await request("GET", "/api/auth/me", null, cookieA);
  assert(meA.status === 200 && meA.json.user.username === "alice" && meA.json.streak === 0, "me works for alice");
  const badLogin = await request("POST", "/api/auth/login", { login: "alice@example.com", password: "wrongpass" });
  assert(badLogin.status === 401, "wrong password rejected");
  const loginA = await request("POST", "/api/auth/login", { login: "alice@example.com", password: "secret12" });
  assert(loginA.status === 200, "login with email works");
  const loginName = await request("POST", "/api/auth/login", { login: "ALICE", password: "secret12" });
  assert(loginName.status === 200, "login with username works");
  const cookieA2 = getCookie(loginName);

  // --- Second user for ownership checks ---
  const regB = await request("POST", "/api/auth/register", { username: "bob", email: "bob@example.com", password: "secret34", confirm: "secret34" });
  assert(regB.status === 201, "bob registered");
  const cookieB = getCookie(regB);
  const bobId = regB.json.user.id;

  // --- Decks and cards CRUD + isolation ---
  const deckA = await request("POST", "/api/decks", { name: "Миний N4 багц", description: "Туршилтын багц", category: "Үгийн сан" }, cookieA2);
  assert(deckA.status === 201 && deckA.json.deck.cardCount === 0, "alice creates deck");
  const deckId = deckA.json.deck.id;
  const badDeck = await request("POST", "/api/decks", { name: "x" }, cookieA2);
  assert(badDeck.status === 400, "short deck name rejected");
  const patchDeck = await request("PATCH", "/api/decks/" + deckId, { name: "Шинэчлэгдсэн багц", description: "Тайлбар", category: "Ханз" }, cookieA2);
  assert(patchDeck.status === 200 && patchDeck.json.deck.name === "Шинэчлэгдсэн багц", "alice updates deck");
  const cardPayload = { japanese: "新幹線", hiragana: "しんかんせん", romaji: "shinkansen", meaning: "хурдны галт тэрэг", example: "新幹線で大阪へ行きます。", exampleTranslation: "Хурдны галт тэргээр Осака руу явна.", notes: "Тэмдэглэл" };
  const noMeaning = await request("POST", "/api/decks/" + deckId + "/cards", { japanese: "新幹線" }, cookieA2);
  assert(noMeaning.status === 400, "card requires meaning");
  const cardA = await request("POST", "/api/decks/" + deckId + "/cards", cardPayload, cookieA2);
  assert(cardA.status === 201 && cardA.json.card.japanese === "新幹線", "alice adds card");
  const cardId = cardA.json.card.id;
  const listDeck = await request("GET", "/api/decks/" + deckId, null, cookieA2);
  assert(listDeck.status === 200 && listDeck.json.cards.length === 1 && listDeck.json.cards[0].front === "新幹線", "deck cards returned in study format");
  const patchCard = await request("PATCH", "/api/cards/" + cardId, Object.assign({}, cardPayload, { meaning: "хурдны галт тэрэг (шинэ)" }), cookieA2);
  assert(patchCard.status === 200 && patchCard.json.card.meaning === "хурдны галт тэрэг (шинэ)", "alice edits card");
  const bobGetDeck = await request("GET", "/api/decks/" + deckId, null, cookieB);
  assert(bobGetDeck.status === 404, "bob cannot read alice deck");
  const bobPatchDeck = await request("PATCH", "/api/decks/" + deckId, { name: "Хакердсан" }, cookieB);
  assert(bobPatchDeck.status === 404, "bob cannot edit alice deck");
  const bobDeleteDeck = await request("DELETE", "/api/decks/" + deckId, null, cookieB);
  assert(bobDeleteDeck.status === 404, "bob cannot delete alice deck");
  const bobAddCard = await request("POST", "/api/decks/" + deckId + "/cards", cardPayload, cookieB);
  assert(bobAddCard.status === 404, "bob cannot add cards to alice deck");
  const bobEditCard = await request("PATCH", "/api/cards/" + cardId, cardPayload, cookieB);
  assert(bobEditCard.status === 404, "bob cannot edit alice card");
  const bobDeleteCard = await request("DELETE", "/api/cards/" + cardId, null, cookieB);
  assert(bobDeleteCard.status === 404, "bob cannot delete alice card");
  const bobReview = await request("POST", "/api/reviews", { cardKey: "custom:" + cardId, rating: "good" }, cookieB);
  assert(bobReview.status === 404, "bob cannot review alice custom card");
  const bobDecks = await request("GET", "/api/decks", null, cookieB);
  assert(bobDecks.status === 200 && bobDecks.json.decks.length === 0, "bob deck list is empty");

  // --- Bookmarks ---
  const bm = await request("POST", "/api/bookmarks", { cardKey: "vocab:" + firstWord.id }, cookieA2);
  assert(bm.status === 200 && bm.json.added === true, "bookmark public card");
  const bmDup = await request("POST", "/api/bookmarks", { cardKey: "vocab:" + firstWord.id }, cookieA2);
  assert(bmDup.status === 200 && bmDup.json.added === false, "duplicate bookmark ignored");
  const bmCustom = await request("POST", "/api/bookmarks", { cardKey: "custom:" + cardId }, cookieA2);
  assert(bmCustom.status === 400, "custom card cannot be bookmarked as public");
  const bmList = await request("GET", "/api/bookmarks", null, cookieA2);
  assert(bmList.status === 200 && bmList.json.bookmarks.length === 1, "bookmark list");
  const favCards = await request("GET", "/api/public-decks/favorites/cards", null, cookieA2);
  assert(favCards.status === 200 && favCards.json.cards.length === 1 && favCards.json.cards[0].id === firstWord.id, "favorites deck loads bookmarked cards");
  const bobBm = await request("GET", "/api/bookmarks", null, cookieB);
  assert(bobBm.json.bookmarks.length === 0, "bookmarks are per user");

  // --- Reviews + SRS + activity ---
  const rv1 = await request("POST", "/api/reviews", { cardKey: "vocab:" + firstWord.id, rating: "good", seconds: 75, deckKey: "vocab-all" }, cookieA2);
  assert(rv1.status === 200 && rv1.json.state.interval === 1 && rv1.json.isNew === true, "first review schedules 1 day");
  assert(rv1.json.today.flashcards === 1 && rv1.json.today.newWords === 1, "review updates today activity");
  const rv2 = await request("POST", "/api/reviews", { cardKey: "vocab:" + firstWord.id, rating: "hard", seconds: 160, deckKey: "vocab-all" }, cookieA2);
  assert(rv2.status === 200 && rv2.json.state.interval === 1 && rv2.json.isNew === false, "hard review updates SRS");
  const rv3 = await request("POST", "/api/reviews", { cardKey: "kanji:" + firstKanji.id, rating: "good", seconds: 100, deckKey: "kanji-all" }, cookieA2);
  assert(rv3.status === 200 && rv3.json.today.newKanji === 1, "kanji review counted");
  const rv4 = await request("POST", "/api/reviews", { cardKey: "custom:" + cardId, rating: "good", seconds: 50, deckKey: "deck-" + deckId }, cookieA2);
  assert(rv4.status === 200 && rv4.json.state.cardType === "custom", "custom card can be reviewed");
  const badReview = await request("POST", "/api/reviews", { cardKey: "vocab:" + firstWord.id, rating: "awesome" }, cookieA2);
  assert(badReview.status === 400, "invalid rating rejected");
  const srs = await request("GET", "/api/srs", null, cookieA2);
  assert(srs.status === 200 && Object.keys(srs.json.srs).length === 3, "srs states saved");

  // --- Progress ---
  const prog1 = await request("POST", "/api/progress", { type: "grammar", itemId: firstGrammar.id, seconds: 95 }, cookieA2);
  assert(prog1.status === 200 && prog1.json.alreadyDone === false && prog1.json.today.lessons === 1, "lesson completion recorded");
  const prog2 = await request("POST", "/api/progress", { type: "grammar", itemId: firstGrammar.id, seconds: 30 }, cookieA2);
  assert(prog2.status === 200 && prog2.json.alreadyDone === true, "duplicate lesson not double counted");
  const progBad = await request("POST", "/api/progress", { type: "grammar", itemId: "does-not-exist", seconds: 10 }, cookieA2);
  assert(progBad.status === 404, "unknown lesson rejected");
  const progType = await request("POST", "/api/progress", { type: "hack", itemId: "x" }, cookieA2);
  assert(progType.status === 400, "invalid lesson type rejected");

  // --- Quiz: guest and authenticated ---
  const guestQuiz = await request("POST", "/api/quiz/" + quiz.id + "/submit", { answers: fullAnswers, durationSec: 80 });
  assert(guestQuiz.status === 200 && guestQuiz.json.saved === false && guestQuiz.json.result.accuracy === 100, "guest quiz graded, not saved");
  assert(guestQuiz.json.result.recommendations.length === 0, "perfect quiz has no recommendations");
  const wrongAnswers = Object.assign({}, fullAnswers);
  const firstQ = quiz.questions[0];
  wrongAnswers[firstQ.id] = typeof firstQ.answer === "number" ? (firstQ.answer + 1) % firstQ.options.length : "буруу";
  const bobQuiz = await request("POST", "/api/quiz/" + quiz.id + "/submit", { answers: wrongAnswers, durationSec: 55 }, cookieB);
  assert(bobQuiz.status === 200 && bobQuiz.json.saved === true && bobQuiz.json.result.score === quiz.questions.length - 1, "authenticated quiz saved");
  assert(bobQuiz.json.result.recommendations.length >= 1 && bobQuiz.json.result.results.some(function (x) { return !x.isCorrect && x.explanation; }), "wrong answers include explanations and recommendations");
  const aQuiz = await request("POST", "/api/quiz/" + quiz.id + "/submit", { answers: fullAnswers, durationSec: 60 }, cookieA2);
  assert(aQuiz.status === 200 && aQuiz.json.result.accuracy === 100, "alice quiz saved");
  const quizList = await request("GET", "/api/quiz-results", null, cookieA2);
  assert(quizList.status === 200 && quizList.json.results.length === 1, "alice quiz history only");
  const bobQuizList = await request("GET", "/api/quiz-results", null, cookieB);
  assert(bobQuizList.json.results.length === 1 && bobQuizList.json.results[0].id !== quizList.json.results[0].id, "quiz results isolated per user");

  // --- Dashboard ---
  const dashA = await request("GET", "/api/dashboard", null, cookieA2);
  assert(dashA.status === 200, "dashboard loads");
  const d = dashA.json.dashboard;
  assert(d.today.flashcards === 4, "today flashcards from real activity");
  assert(d.today.quizzes === 1 && d.quiz.count === 1 && d.quiz.average === 100, "quiz stats from real activity");
  assert(d.overall.vocabLearned === 1 && d.overall.kanjiLearned === 1 && d.overall.grammarDone === 1, "overall progress from real activity");
  assert(d.overall.totalReviewed === 4 && d.overall.customCards === 1 && d.overall.decks === 1 && d.overall.bookmarks === 1, "totals match recorded activity");
  assert(d.streak.current === 1 && d.streak.longest === 1 && d.streak.activeToday === true, "streak computed from activity");
  assert(d.goalProgress.flashcards.done === 4 && d.goalProgress.flashcards.goal === 15, "goal progress from real activity");
  assert(d.calendar.length === 35 && d.calendar[34].active === true, "calendar reflects today");
  assert(d.continueItem && d.continueItem.type === "grammar", "continue learning points to last lesson");
  const dashB = await request("GET", "/api/dashboard", null, cookieB);
  assert(dashB.json.dashboard.today.flashcards === 0 && dashB.json.dashboard.overall.customCards === 0, "bob dashboard is independent");

  // --- Goals, profile, password ---
  const goalsBad = await request("PUT", "/api/goals", { newWords: 0, flashcards: 20, minutes: 3 }, cookieA2);
  assert(goalsBad.status === 400, "invalid goals rejected");
  const goalsOk = await request("PUT", "/api/goals", { newWords: 5, flashcards: 10, minutes: 15 }, cookieA2);
  assert(goalsOk.status === 200 && goalsOk.json.goals.flashcards === 10 && goalsOk.json.dashboard.goals.newWords === 5, "goals updated");
  const profileBad = await request("PATCH", "/api/auth/profile", { username: "alice", email: "bob@example.com" }, cookieA2);
  assert(profileBad.status === 409, "cannot take another user's email");
  const profileOk = await request("PATCH", "/api/auth/profile", { username: "alice_n4", email: "alice@example.com" }, cookieA2);
  assert(profileOk.status === 200 && profileOk.json.user.username === "alice_n4", "profile updated");
  const pwBad = await request("POST", "/api/auth/password", { currentPassword: "wrong", newPassword: "newsecret1", confirm: "newsecret1" }, cookieA2);
  assert(pwBad.status === 400, "wrong current password rejected");
  const pwOk = await request("POST", "/api/auth/password", { currentPassword: "secret12", newPassword: "newsecret1", confirm: "newsecret1" }, cookieA2);
  assert(pwOk.status === 200, "password changed");
  const newCookieA = getCookie(pwOk);
  const oldSession = await request("GET", "/api/auth/me", null, cookieA2);
  assert(oldSession.json.user === null, "old sessions invalidated after password change");
  const newSession = await request("GET", "/api/auth/me", null, newCookieA);
  assert(newSession.json.user && newSession.json.user.username === "alice_n4", "new session valid");
  const oldLogin = await request("POST", "/api/auth/login", { login: "alice@example.com", password: "secret12" });
  assert(oldLogin.status === 401, "old password no longer works");
  const newLogin = await request("POST", "/api/auth/login", { login: "alice@example.com", password: "newsecret1" });
  assert(newLogin.status === 200, "new password login works on another device");

  // --- History ---
  const hist = await request("GET", "/api/history?days=30", null, getCookie(newLogin));
  assert(hist.status === 200 && hist.json.days.length === 1 && hist.json.days[0].flashcards === 4 && hist.json.quizzes.length === 1, "history matches activity");
  const bobHist = await request("GET", "/api/history?days=30", null, cookieB);
  assert(bobHist.status === 200 && bobHist.json.days[0].quizzes === 1 && bobHist.json.days[0].flashcards === 0, "history isolated");

  // --- Delete card/deck cleanup ---
  const deckA2 = await request("POST", "/api/decks", { name: "Устгах багц", description: "", category: "Бусад" }, getCookie(newLogin));
  const deckId2 = deckA2.json.deck.id;
  const card2 = await request("POST", "/api/decks/" + deckId2 + "/cards", cardPayload, getCookie(newLogin));
  const c2id = card2.json.card.id;
  const delCard = await request("DELETE", "/api/cards/" + c2id, null, getCookie(newLogin));
  assert(delCard.status === 200 && delCard.json.deleted, "card deleted");
  const deckAfterDel = await request("GET", "/api/decks/" + deckId2, null, getCookie(newLogin));
  assert(deckAfterDel.json.cards.length === 0, "deleted card is gone");
  const delDeck = await request("DELETE", "/api/decks/" + deckId2, null, getCookie(newLogin));
  assert(delDeck.status === 200, "deck deleted");
  const getDeleted = await request("GET", "/api/decks/" + deckId2, null, getCookie(newLogin));
  assert(getDeleted.status === 404, "deleted deck cannot be read");

  // --- Logout ---
  const logout = await request("POST", "/api/auth/logout", {}, cookieB);
  assert(logout.status === 200, "logout succeeds");
  const bobAfterLogout = await request("GET", "/api/auth/me", null, cookieB);
  assert(bobAfterLogout.json.user === null, "logged out session is invalid");
  const unauthDecks = await request("GET", "/api/decks", null, cookieB);
  assert(unauthDecks.status === 401, "logged out user cannot access decks");
}

(async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "n4-test-"));
  let child = null;
  if (!process.env.TEST_EXTERNAL) {
    child = spawn(process.execPath, [path.join(__dirname, "..", "server.js")], {
      env: Object.assign({}, process.env, { PORT: String(PORT), N4_DATA_DIR: tmpDir, NODE_ENV: "test" }),
      stdio: ["ignore", "pipe", "pipe"]
    });
    let errOut = "";
    child.stderr.on("data", function (d) { errOut += d.toString(); });
    child.on("exit", function (code) { if (code && code !== 0) console.error("Server exited", code, errOut); });
  }
  try {
    const h = await waitForServer();
    console.log("Server ready:", h.json.storage);
    await run();
    console.log("PASS — " + passed + " assertions");
  } catch (err) {
    console.error("FAIL:", err.message);
    process.exitCode = 1;
  } finally {
    if (child) child.kill();
    try {
      if (fs.rmSync) fs.rmSync(tmpDir, { recursive: true, force: true });
      else fs.rmdirSync(tmpDir, { recursive: true });
    } catch (e) {}
  }
})();
