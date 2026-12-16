// Контентын нэгдсэн модуль
const vocabularyLessons = require("./vocabulary");
const kanjiData = require("./kanji");
const grammar = require("./grammar");
const reading = require("./reading");
const listening = require("./listening");
const quizzes = require("./quizzes");

const VERSION = 1;

function buildContent() {
  const words = vocabularyLessons.reduce(function (sum, lesson) { return sum + lesson.words.length; }, 0);
  const grammarExercises = grammar.reduce(function (sum, lesson) { return sum + lesson.exercises.length; }, 0);
  const questionCount = quizzes.reduce(function (sum, quiz) { return sum + quiz.questions.length; }, 0);

  const categories = [
    {
      id: "vocabulary", title: "Үгийн сан", jp: "単語", icon: "vocab", color: "pink",
      description: "N4-ийн өдөр тутмын " + words + " чухал үгийг жишээ өгүүлбэр, дуудлагын хамт сур.",
      href: "#/vocabulary", count: words, countLabel: words + " үг", unit: "үг",
      meta: vocabularyLessons.length + " хичээл"
    },
    {
      id: "kanji", title: "Ханз", jp: "漢字", icon: "kanji", color: "teal",
      description: kanjiData.kanji.length + " гол ханз, уншилт, утга, тэдгээрээр бүрдсэн үгсийг цээжил.",
      href: "#/kanji", count: kanjiData.kanji.length, countLabel: kanjiData.kanji.length + " ханз", unit: "ханз",
      meta: kanjiData.kanjiLessons.length + " хичээл"
    },
    {
      id: "grammar", title: "Дүрэм", jp: "文法", icon: "grammar", color: "purple",
      description: "N4-ийн " + grammar.length + " чухал дүрмийг бүтэц, жишээ, нийтлэг алдааны хамт ойлго.",
      href: "#/grammar", count: grammar.length, countLabel: grammar.length + " дүрэм", unit: "дүрэм",
      meta: grammarExercises + " дасгал"
    },
    {
      id: "reading", title: "Унших дасгал", jp: "読解", icon: "reading", color: "blue",
      description: "Фуриганатай богино эх, монгол орчуулга, ойлголтын асуултууд.",
      href: "#/reading", count: reading.length, countLabel: reading.length + " эх", unit: "эх",
      meta: reading.reduce(function (s, r) { return s + r.questions.length; }, 0) + " асуулт"
    },
    {
      id: "listening", title: "Сонсох дасгал", jp: "聴解", icon: "listening", color: "yellow",
      description: "Хөтчийн япон дуу хоолой, транскрипт, монгол тайлбар бүхий дасгал.",
      href: "#/listening", count: listening.length, countLabel: listening.length + " яриа", unit: "яриа",
      meta: listening.reduce(function (s, l) { return s + l.questions.length; }, 0) + " асуулт"
    },
    {
      id: "practice", title: "Дасгал, шалгалт", jp: "練習", icon: "practice", color: "orange",
      description: questionCount + " асуулттай " + quizzes.length + " шалгалтаар мэдлэгээ бодитоор шалга.",
      href: "#/practice", count: quizzes.length, countLabel: quizzes.length + " шалгалт", unit: "шалгалт",
      meta: questionCount + " асуулт"
    }
  ];

  return {
    version: VERSION,
    categories: categories,
    vocabularyLessons: vocabularyLessons,
    kanjiLessons: kanjiData.kanjiLessons,
    kanji: kanjiData.kanji,
    grammar: grammar,
    reading: reading,
    listening: listening,
    quizzes: quizzes,
    stats: {
      words: words,
      kanji: kanjiData.kanji.length,
      grammar: grammar.length,
      grammarExercises: grammarExercises,
      reading: reading.length,
      listening: listening.length,
      quizzes: quizzes.length,
      questions: questionCount
    }
  };
}

module.exports = { buildContent: buildContent, VERSION: VERSION };
