// Builds multiple-choice questions from topics taught through the Teach tab.
// Pattern: pick a sentence that holds a distinctive term (not a word from the
// topic title), blank that term out, and offer three distractors of the same
// kind drawn from the wider studied vocabulary rather than from the sentence.
(function () {
  'use strict';

  var STOP = {};
  ('the a an and or of to in on for is are was were be been being it its this that those with from by as at about into can could do does did you your ' +
   'what which who how why when where not no yes if then than so such but also just very more most some any all each other there here their them they he she ' +
   'his her have has had will would should may might must too own same only over under again further once between both each few many through during before ' +
   'after above below up down out off because while until against among within without upon across behind beyond does doing done').split(/\s+/)
    .forEach(function (w) { STOP[w] = true; });

  var MAX_PER_TOPIC = 3;
  var MAX_TOTAL = 12;

  function sentencesOf(text) {
    return String(text).replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [String(text)];
  }

  function wordsOf(text) {
    return String(text)
      .replace(/[^A-Za-z0-9'\s-]+/g, ' ')
      .split(/\s+/)
      .map(function (w) { return w.replace(/^[-']+|[-']+$/g, ''); })
      .filter(function (w) { return w && /^[A-Za-z][A-Za-z'-]*$/.test(w); });
  }

  function distinctTerms(text) {
    var seen = {};
    return wordsOf(text).filter(function (w) {
      var low = w.toLowerCase();
      if (w.length < 5 || STOP[low] || seen[low]) { return false; }
      seen[low] = true;
      return true;
    });
  }

  function lowerSet(words) {
    var set = {};
    (words || []).forEach(function (w) { set[String(w).toLowerCase()] = true; });
    return set;
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  // Pick the sentence/term pair with the longest distinctive term that is not
  // part of the topic title (the title is printed in the question itself).
  function pickPair(topic, paragraph) {
    var titleTerms = lowerSet(wordsOf(topic.title));
    var sentences = sentencesOf(paragraph).map(function (s) { return s.trim(); }).filter(function (s) {
      var len = s.length;
      return len >= 30 && len <= 220;
    });
    var pair = null;
    sentences.forEach(function (sentence) {
      distinctTerms(sentence).forEach(function (term) {
        if (titleTerms[term.toLowerCase()]) { return; }
        if (!pair || term.length > pair.term.length) { pair = { sentence: sentence, term: term }; }
      });
    });
    return pair;
  }

  function pickDistractors(answer, vocab, sentenceWords) {
    var answerLow = answer.toLowerCase();
    var seen = {};
    seen[answerLow] = true;
    var picked = [];

    function take(list, checkSentence, maxGap) {
      shuffle(list).forEach(function (w) {
        if (picked.length >= 3) { return; }
        var low = w.toLowerCase();
        if (seen[low]) { return; }
        if (checkSentence && sentenceWords[low]) { return; }
        if (maxGap !== null && Math.abs(w.length - answer.length) > maxGap) { return; }
        seen[low] = true;
        picked.push(w);
      });
    }

    take(vocab, true, 4);
    if (picked.length < 3) { take(vocab, true, null); }
    if (picked.length < 3) { take(vocab, false, null); }
    return picked;
  }

  function makeQuestion(topic, paragraph, vocab) {
    if (!paragraph || paragraph.length < 40) { return null; }
    var pair = pickPair(topic, paragraph);
    if (!pair) { return null; }
    var blanked = pair.sentence.replace(new RegExp(escapeRegExp(pair.term), 'i'), '____');
    if (blanked.indexOf('____') === -1) { return null; }

    var sentenceWords = lowerSet(wordsOf(pair.sentence));
    var distractors = pickDistractors(pair.term, vocab, sentenceWords);
    if (distractors.length < 3) { return null; }

    return {
      q: 'From "' + topic.title + '": ' + blanked,
      choices: [pair.term].concat(distractors),
      answer: 0,
      explain: 'The notes say: "' + pair.sentence + '"',
      section: topic.title,
      generated: true
    };
  }

  function buildQuestions(topics, extraVocab) {
    if (!Array.isArray(topics) || !topics.length) { return []; }

    var pool = [];
    var seen = {};
    function addWords(words) {
      words.forEach(function (w) {
        var low = w.toLowerCase();
        if (seen[low] || w.length < 5 || STOP[low]) { return; }
        seen[low] = true;
        pool.push(w);
      });
    }
    if (Array.isArray(extraVocab)) { addWords(extraVocab); }
    topics.forEach(function (topic) {
      (topic.paragraphs || []).forEach(function (p) { addWords(distinctTerms(p)); });
    });

    var made = [];
    topics.forEach(function (topic) {
      var count = 0;
      (topic.paragraphs || []).forEach(function (paragraph) {
        if (count >= MAX_PER_TOPIC || made.length >= MAX_TOTAL) { return; }
        var q = makeQuestion(topic, paragraph, pool);
        if (q) {
          made.push(q);
          count++;
        }
      });
    });
    return made;
  }

  window.RickyTopicQuiz = { buildQuestions: buildQuestions };
  if (!window.PogoTopicQuiz) { window.PogoTopicQuiz = window.RickyTopicQuiz; }
})();
