// Builds multiple-choice questions from topics taught through the Teach tab.
// Pattern: pick the longest distinctive term in a paragraph, blank it out of the
// sentence that holds it, and offer three same-sized distractors from the other
// studied material.
(function () {
  'use strict';

  var STOP = {};
  ('the a an and or of to in on for is are was were be been being it its this that those with from by as at about into can could do does did you your ' +
   'what which who how why when where not no yes if then than so such but also just very more most some any all each other there here their them they he she ' +
   'his her have has had will would should may might must too own same only over under again further once such being between both each few many such through ' +
   'into during before after above below up down out off again because while until against among within without upon across behind beyond does doing done').split(/\s+/)
    .forEach(function (w) { STOP[w] = true; });

  var MAX_PER_TOPIC = 3;
  var MAX_TOTAL = 12;

  function sentencesOf(text) {
    return String(text).replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [String(text)];
  }

  function termsOf(text) {
    var seen = {};
    return String(text)
      .replace(/[^A-Za-z0-9'\s-]+/g, ' ')
      .split(/\s+/)
      .map(function (w) { return w.replace(/^[-']+|[-']+$/g, ''); })
      .filter(function (w) {
        var low = w.toLowerCase();
        if (w.length < 5 || STOP[low] || seen[low]) { return false; }
        if (!/^[A-Za-z][A-Za-z'-]*$/.test(w)) { return false; }
        seen[low] = true;
        return true;
      });
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function pickSentence(paragraph, answer) {
    var sentences = sentencesOf(paragraph);
    var hits = sentences.filter(function (s) {
      return s.toLowerCase().indexOf(answer.toLowerCase()) !== -1;
    });
    var pool = hits.length ? hits : sentences;
    var best = null;
    pool.forEach(function (s) {
      var len = s.trim().length;
      if (len < 30 || len > 220) { return; }
      if (!best || len < best.length) { best = s.trim(); }
    });
    return best || (pool.length ? pool[0].trim() : null);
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

  function pickDistractors(answer, pool) {
    var answerLow = answer.toLowerCase();
    var candidates = pool.filter(function (w) {
      return w.toLowerCase() !== answerLow && Math.abs(w.length - answer.length) <= 6;
    });
    var picked = [];
    var seen = {};
    seen[answerLow] = true;
    shuffle(candidates).forEach(function (w) {
      if (picked.length >= 3) { return; }
      var low = w.toLowerCase();
      if (seen[low]) { return; }
      seen[low] = true;
      picked.push(w);
    });
    if (picked.length < 3) {
      shuffle(pool).forEach(function (w) {
        if (picked.length >= 3) { return; }
        var low = w.toLowerCase();
        if (seen[low]) { return; }
        seen[low] = true;
        picked.push(w);
      });
    }
    return picked;
  }

  function makeQuestion(topic, paragraph, termPool) {
    if (!paragraph || paragraph.length < 40) { return null; }
    var terms = termsOf(paragraph);
    if (!terms.length) { return null; }
    var answer = terms.slice().sort(function (a, b) { return b.length - a.length; })[0];
    var sentence = pickSentence(paragraph, answer);
    if (!sentence) { return null; }
    var blanked = sentence.replace(new RegExp(escapeRegExp(answer), 'i'), '____');
    if (blanked.indexOf('____') === -1) { return null; }
    var distractors = pickDistractors(answer, termPool);
    if (distractors.length < 3) { return null; }
    return {
      q: 'From "' + topic.title + '": ' + blanked,
      choices: [answer].concat(distractors),
      answer: 0,
      explain: 'The notes say: "' + sentence + '"',
      section: topic.title,
      generated: true
    };
  }

  function buildQuestions(topics) {
    if (!Array.isArray(topics) || !topics.length) { return []; }
    var termPool = [];
    topics.forEach(function (topic) {
      (topic.paragraphs || []).forEach(function (p) {
        termPool = termPool.concat(termsOf(p));
      });
    });

    var made = [];
    topics.forEach(function (topic) {
      var count = 0;
      (topic.paragraphs || []).forEach(function (paragraph) {
        if (count >= MAX_PER_TOPIC || made.length >= MAX_TOTAL) { return; }
        var q = makeQuestion(topic, paragraph, termPool);
        if (q) {
          made.push(q);
          count++;
        }
      });
    });
    return made;
  }

  window.RickyTopicQuiz = { buildQuestions: buildQuestions };
})();
