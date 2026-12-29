(function () {
  'use strict';

  var SOURCE = 'knowledge/quantum-ai-bots.md';
  var QUIZ_SOURCE = 'knowledge/quiz.json';
  var STORAGE_KEY = 'ricky2.topics';
  var sections = [];
  var topics = [];
  var entries = [];
  var quizBank = null;
  var quiz = { questions: [], index: 0, score: 0, answered: 0, active: false, chosen: null };
  var docTitle = 'Study: Quantum AI Bots';
  var startedAt = Date.now();

  function el(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Minimal markdown renderer for the shapes the study uses.
  function renderMarkdown(src) {
    var lines = src.split(/\r?\n/);
    var out = [];
    var listType = null;

    function inline(t) {
      return escapeHtml(t)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    }
    function closeList() {
      if (listType) { out.push('</' + listType + '>'); listType = null; }
    }
    function openList(type) {
      if (listType !== type) {
        closeList();
        out.push('<' + type + '>');
        listType = type;
      }
    }

    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line) { closeList(); return; }
      if (line.charAt(0) === '#') {
        closeList();
        var level = line.match(/^#+/)[0].length;
        var text = line.replace(/^#+\s*/, '');
        if (level === 1) { return; }
        if (level === 2) { out.push('<h3>' + inline(text) + '</h3>'); return; }
        out.push('<h4>' + inline(text) + '</h4>');
        return;
      }
      var ul = line.match(/^[-*]\s+(.*)$/);
      if (ul) { openList('ul'); out.push('<li>' + inline(ul[1]) + '</li>'); return; }
      var ol = line.match(/^\d+\.\s+(.*)$/);
      if (ol) { openList('ol'); out.push('<li>' + inline(ol[1]) + '</li>'); return; }
      closeList();
      out.push('<p>' + inline(line) + '</p>');
    });

    closeList();
    return out.join('\n');
  }

  function parseSections(md) {
    var blocks = md.split(/\n(?=## )/);
    var result = [];
    blocks.forEach(function (block) {
      var trimmed = block.trim();
      if (!trimmed) { return; }
      if (trimmed.indexOf('## ') === 0) {
        var nl = trimmed.indexOf('\n');
        var body = nl === -1 ? '' : trimmed.slice(nl + 1).trim();
        var title = trimmed.slice(3, nl === -1 ? trimmed.length : nl).trim();
        result.push({ title: title, body: body });
      } else {
        result.push({ title: 'Overview', body: trimmed });
      }
    });
    return result;
  }

  function renderDoc() {
    var base = sections.map(function (s) {
      return '<h3>' + escapeHtml(s.title) + '</h3>\n' + renderMarkdown(s.body);
    }).join('\n');
    var taught = '';
    if (topics.length) {
      taught = '<div class="topics-head"><h2>Taught by the Captain</h2></div>' +
        topics.map(function (t) {
          return '<div class="topic"><span class="topic-meta">Added ' + escapeHtml(t.addedAt) + '</span>' +
            '<h3>' + escapeHtml(t.title) + '</h3>\n' +
            t.paragraphs.map(function (p) { return renderMarkdown(p); }).join('\n') +
            '</div>';
        }).join('\n');
    }
    el('doc').innerHTML = base + taught;
    el('doc-meta').textContent = sections.length + ' sections' +
      (topics.length ? ' · ' + topics.length + ' topic' + (topics.length === 1 ? '' : 's') + ' taught' : '') +
      ' · local study document';
  }

  // Split pasted material into searchable paragraphs.
  function topicParagraphs(text) {
    return String(text)
      .replace(/\r/g, '')
      .split(/\n\s*\n/)
      .map(function (p) { return p.trim(); })
      .filter(Boolean);
  }

  function loadTopics() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        topics = parsed.filter(function (t) {
          return t && typeof t.title === 'string' && Array.isArray(t.paragraphs) && t.paragraphs.length;
        });
      }
    } catch (e) {
      topics = [];
    }
  }

  function saveTopics() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
      return true;
    } catch (e) {
      return false;
    }
  }

  function buildIndex() {
    entries = [];
    sections.forEach(function (s) {
      entries.push({ title: s.title, body: s.body, source: s.title, base: true });
    });
    topics.forEach(function (t) {
      t.paragraphs.forEach(function (p) {
        entries.push({ title: t.title, body: p, source: t.title + ' (taught)', base: false });
      });
    });
  }

  function renderLog() {
    var items = [
      'Ricky 2 started a study session on this device.',
      'Read study document: ' + docTitle + ' (' + sections.length + ' sections).',
      'Indexed ' + wordCount() + ' words of notes on quantum AI bots.'
    ];
    topics.forEach(function (t) {
      items.push('Studied topic taught by the Captain: "' + t.title + '" (' + t.paragraphs.length + ' paragraphs).');
    });
    items.push('Ready to answer questions from everything studied.');
    el('log').innerHTML = items.map(function (text, i) {
      var stamp = new Date(startedAt + i * 400).toLocaleTimeString();
      return '<li><span class="dot"></span><div>' + escapeHtml(text) +
        '<span class="t">' + escapeHtml(stamp) + '</span></div></li>';
    }).join('');
  }

  function wordCount() {
    var base = sections.reduce(function (n, s) {
      return n + (s.title + ' ' + s.body).split(/\s+/).filter(Boolean).length;
    }, 0);
    return topics.reduce(function (n, t) {
      return n + t.paragraphs.reduce(function (m, p) {
        return m + (t.title + ' ' + p).split(/\s+/).filter(Boolean).length;
      }, 0);
    }, base);
  }

  var STOP = ('the a an and or of to in on for is are was were be been being it its this that these those with from by as at about into can could do does did you your i me my we our what which who whom how why when where not no yes if then than so such but also just very more most some any all each other there here their them they he she his her have has had will would should may might must than too own same only over under again further once'.split(' '));

  function terms(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(function (w) {
      return w.length > 2 && STOP.indexOf(w) === -1;
    });
  }

  function findBest(question) {
    var q = terms(question);
    if (!q.length) { return null; }
    var best = null;
    entries.forEach(function (entry) {
      var text = (entry.title + ' ' + entry.body).toLowerCase();
      var score = 0;
      q.forEach(function (t) {
        var hits = text.split(t).length - 1;
        score += hits;
        if (entry.title.toLowerCase().indexOf(t) !== -1) { score += 4; }
      });
      if (!best || score > best.score) { best = { entry: entry, score: score }; }
    });
    return best && best.score > 0 ? best : null;
  }

  function excerpt(entry) {
    if (!entry.base) { return entry.body; }
    var lines = entry.body.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    return lines.slice(0, 6).join('\n\n');
  }

  function answer(question) {
    var q = question.trim();
    var lower = q.toLowerCase();
    if (/^(hi|hello|hey|yo)\b/.test(lower)) {
      return { html: '<p>Ricky 2 online. Ask me about anything I have studied.</p>', source: null };
    }
    if (/who are you|your name|what are you/.test(lower)) {
      return { html: '<p>I am Ricky 2. I study the documents I am given and answer from them.</p>', source: null };
    }
    if (/what did you study|summary|summarize|summarise|overview/.test(lower)) {
      var last = sections[sections.length - 1] || sections[0];
      var intro = '<p>I have studied the quantum AI bots document and ' + topics.length +
        ' topic' + (topics.length === 1 ? '' : 's') + ' taught to me' +
        (topics.length ? ': ' + topics.map(function (t) { return escapeHtml(t.title); }).join(', ') + '.' : '.') + '</p>';
      return { html: intro + renderMarkdown(last.body), source: last.title };
    }
    var best = findBest(q);
    if (!best) {
      return {
        html: '<p>I found nothing in my notes on that. I can be taught new topics on the Teach tab.</p>',
        source: null
      };
    }
    return { html: renderMarkdown(excerpt(best.entry)), source: best.entry.source };
  }

  function pushMessage(role, html, source) {
    var wrap = document.createElement('div');
    wrap.className = 'msg ' + role;
    var inner = '';
    if (role === 'bot') { inner += '<div class="who">RICKY 2</div>'; }
    inner += '<div class="body">' + html + '</div>';
    if (source) { inner += '<div class="src">From: ' + escapeHtml(source) + '</div>'; }
    wrap.innerHTML = inner;
    var chat = el('chat');
    chat.appendChild(wrap);
    chat.scrollTop = chat.scrollHeight;
  }

  function handleAsk(e) {
    e.preventDefault();
    var input = el('ask-input');
    var q = input.value.trim();
    if (!q) { return; }
    input.value = '';
    setVoiceHint('');
    askQuestion(q, false);
  }

  function askQuestion(q, viaVoice) {
    pushMessage('user', '<p>' + escapeHtml(q) + '</p>', null);
    stopSpeaking();
    var typing = document.createElement('div');
    typing.className = 'msg bot';
    typing.innerHTML = '<div class="who">RICKY 2</div><div class="body typing">Searching my notes…</div>';
    var chat = el('chat');
    chat.appendChild(typing);
    chat.scrollTop = chat.scrollHeight;

    window.setTimeout(function () {
      chat.removeChild(typing);
      var a = answer(q);
      pushMessage('bot', a.html, a.source);
      if (viaVoice && !speak(plainText(a.html))) {
        setVoiceHint('Read-aloud is not available here — the answer is on screen.');
      }
    }, 320);
  }

  // ---- Voice ----

  function setVoiceHint(text, isError) {
    var hint = el('voice-hint');
    if (!hint) { return; }
    hint.textContent = text || '';
    hint.classList.toggle('is-error', !!isError);
  }

  function plainText(html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent.replace(/\s+/g, ' ').trim();
  }

  function stopSpeaking() {
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function speak(text) {
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') {
      return false;
    }
    try {
      stopSpeaking();
      var utter = new window.SpeechSynthesisUtterance(text);
      utter.lang = navigator.language || 'en-US';
      utter.rate = 1;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      return false;
    }
  }

  function setupVoice() {
    var mic = el('ask-mic');
    if (!mic) { return; }
    var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      mic.classList.add('is-hidden');
      setVoiceHint('Voice questions are not available in this browser — type your question instead.');
      return;
    }

    var recognition = new Recognition();
    recognition.lang = navigator.language || 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    var listening = false;

    function setListening(on) {
      listening = on;
      mic.classList.toggle('is-listening', on);
      mic.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    recognition.onstart = function () {
      setListening(true);
      setVoiceHint('Listening… tap the microphone again to stop.');
    };

    recognition.onresult = function (event) {
      var transcript = '';
      var isFinal = false;
      for (var i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
        if (event.results[i].isFinal) { isFinal = true; }
      }
      transcript = transcript.trim();
      if (transcript) { el('ask-input').value = transcript; }
      if (isFinal && transcript) {
        el('ask-input').value = '';
        setVoiceHint('Heard: "' + transcript + '"');
        askQuestion(transcript, true);
      }
    };

    recognition.onerror = function (event) {
      var code = event && event.error ? event.error : '';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        setVoiceHint('Microphone not allowed — type your question instead.', true);
      } else if (code === 'no-speech') {
        setVoiceHint('I did not hear anything. Tap the microphone and try again, or type your question.');
      } else if (code === 'aborted') {
        setVoiceHint('');
      } else {
        setVoiceHint('Voice input had a problem — type your question instead.', true);
      }
    };

    recognition.onend = function () {
      setListening(false);
    };

    mic.addEventListener('click', function () {
      if (listening) {
        try { recognition.stop(); } catch (e) {}
        setVoiceHint('');
        return;
      }
      stopSpeaking();
      try {
        recognition.start();
      } catch (e) {
        setListening(false);
        setVoiceHint('Voice input could not start — type your question instead.', true);
      }
    });
  }

  function switchView(name) {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('is-on', t.getAttribute('data-view') === name);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
      v.classList.toggle('is-on', v.id === 'view-' + name);
    });
  }

  // ---- Quiz ----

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

  function loadQuiz() {
    return fetch(QUIZ_SOURCE, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) { throw new Error('HTTP ' + r.status); }
        return r.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) { throw new Error('bad bank'); }
        quizBank = data.filter(function (item) {
          return item && typeof item.q === 'string' &&
            Array.isArray(item.choices) && item.choices.length >= 2 &&
            typeof item.answer === 'number' && item.answer >= 0 && item.answer < item.choices.length &&
            typeof item.explain === 'string';
        });
      })
      .catch(function () { quizBank = []; });
  }

  function updateScore() {
    el('quiz-score').textContent = quiz.score + ' / ' + quiz.answered;
  }

  function startQuiz() {
    quiz.questions = shuffle(quizBank).map(function (item) {
      var choices = item.choices.map(function (text, i) {
        return { text: text, correct: i === item.answer };
      });
      return {
        q: item.q,
        choices: shuffle(choices),
        explain: item.explain,
        section: item.section || ''
      };
    });
    quiz.index = 0;
    quiz.score = 0;
    quiz.answered = 0;
    quiz.chosen = null;
    quiz.active = true;
    updateScore();
    renderQuiz();
  }

  function correctIndex(item) {
    for (var i = 0; i < item.choices.length; i++) {
      if (item.choices[i].correct) { return i; }
    }
    return 0;
  }

  function chooseAnswer(picked) {
    if (quiz.chosen !== null) { return; }
    var item = quiz.questions[quiz.index];
    var right = correctIndex(item);
    quiz.chosen = picked;
    quiz.answered++;
    var correct = picked === right;
    if (correct) { quiz.score++; }
    updateScore();

    var buttons = document.querySelectorAll('#quiz-body .choice');
    Array.prototype.forEach.call(buttons, function (b, i) {
      b.disabled = true;
      if (i === right) { b.classList.add('is-right'); }
      else if (i === picked) { b.classList.add('is-wrong'); }
      else { b.classList.add('is-dim'); }
    });

    var feedback = el('quiz-feedback');
    var last = quiz.index + 1 >= quiz.questions.length;
    feedback.innerHTML =
      '<div class="explain">' +
        '<div class="verdict ' + (correct ? 'good' : 'bad') + '">' +
          (correct ? 'Correct' : 'Not quite — the answer is: ' + escapeHtml(item.choices[right].text)) +
        '</div>' +
        '<p>' + escapeHtml(item.explain) + '</p>' +
        (item.section ? '<div class="src">From: ' + escapeHtml(item.section) + '</div>' : '') +
        '<div class="quiz-actions"><button class="btn" id="quiz-next">' +
          (last ? 'See results' : 'Next question') +
        '</button></div>' +
      '</div>';
    el('quiz-next').addEventListener('click', function () {
      quiz.index++;
      quiz.chosen = null;
      renderQuiz();
    });
  }

  function renderQuiz() {
    var body = el('quiz-body');
    if (!body) { return; }

    if (quizBank === null) {
      body.innerHTML = '<p class="muted">Loading the questions…</p>';
      return;
    }

    if (!quizBank.length) {
      body.innerHTML = '<p class="muted">Quiz unavailable — the question bank could not be loaded.</p>';
      return;
    }

    if (!quiz.active) {
      body.innerHTML =
        '<div class="quiz-intro">' +
          '<p class="muted">' + quizBank.length + ' multiple-choice questions drawn from Ricky 2\'s notes on quantum AI bots. ' +
          'Every answer is checked and explained.</p>' +
        '</div>' +
        '<div class="quiz-actions"><button class="btn" id="quiz-start">Start quiz</button></div>';
      el('quiz-start').addEventListener('click', startQuiz);
      return;
    }

    if (quiz.index >= quiz.questions.length) {
      var total = quiz.questions.length;
      var pct = Math.round((quiz.score / total) * 100);
      var verdict = pct === 100 ? 'Perfect — you know the study cold.'
        : pct >= 75 ? 'Strong score. The notes cover the rest.'
        : pct >= 50 ? 'A fair start. A re-read of the study will lift this.'
        : 'Worth another pass through the study notes.';
      body.innerHTML =
        '<div class="quiz-result">' +
          '<p class="muted">Quiz complete</p>' +
          '<div class="big">' + quiz.score + ' / ' + total + '</div>' +
          '<p class="muted">' + verdict + '</p>' +
        '</div>' +
        '<div class="quiz-actions"><button class="btn" id="quiz-again">Play again</button></div>';
      el('quiz-again').addEventListener('click', startQuiz);
      return;
    }

    var item = quiz.questions[quiz.index];
    var pctDone = Math.round((quiz.index / quiz.questions.length) * 100);
    body.innerHTML =
      '<div class="quiz-bar"><span style="width:' + pctDone + '%"></span></div>' +
      '<div class="quiz-card">' +
        '<div class="qnum">Question ' + (quiz.index + 1) + ' of ' + quiz.questions.length + '</div>' +
        '<div class="question">' + escapeHtml(item.q) + '</div>' +
        '<div class="choices">' +
          item.choices.map(function (c, i) {
            return '<button class="choice" data-i="' + i + '">' + escapeHtml(c.text) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="quiz-feedback"></div>' +
      '</div>';

    Array.prototype.forEach.call(body.querySelectorAll('.choice'), function (b, i) {
      b.addEventListener('click', function () { chooseAnswer(i); });
    });
  }

  function handleTeach(e) {
    e.preventDefault();
    var titleEl = el('teach-title');
    var textEl = el('teach-text');
    var status = el('teach-status');
    var title = titleEl.value.trim();
    var paragraphs = topicParagraphs(textEl.value.trim());
    if (!title) {
      status.textContent = 'Give the topic a title first.';
      titleEl.focus();
      return;
    }
    if (!paragraphs.length) {
      status.textContent = 'Paste the material for Ricky 2 to study.';
      textEl.focus();
      return;
    }
    topics.push({
      title: title,
      paragraphs: paragraphs,
      addedAt: new Date().toLocaleDateString()
    });
    var saved = saveTopics();
    buildIndex();
    renderDoc();
    renderLog();
    titleEl.value = '';
    textEl.value = '';
    status.textContent = saved
      ? 'Studied "' + title + '". Ask Ricky 2 about it on the Ask tab.'
      : 'Studied "' + title + '" for this session only (this browser blocked local storage).';
    el('status').textContent = 'Studied ' + topics.length + ' taught topic' + (topics.length === 1 ? '' : 's');
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.addEventListener('click', function () { switchView(t.getAttribute('data-view')); });
    });
    el('ask-form').addEventListener('submit', handleAsk);
    el('teach-form').addEventListener('submit', handleTeach);
    setupVoice();
    loadTopics();
    renderQuiz();
    loadQuiz().then(renderQuiz);

    fetch(SOURCE, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) { throw new Error('HTTP ' + r.status); }
        return r.text();
      })
      .then(function (md) {
        var titleMatch = md.match(/^#\s+(.*)$/m);
        if (titleMatch) { docTitle = titleMatch[1].trim(); }
        sections = parseSections(md);
        el('doc-title').textContent = docTitle;
        buildIndex();
        el('status').textContent = topics.length ? 'Studied ' + topics.length + ' taught topic' + (topics.length === 1 ? '' : 's') : 'Study logged';
        renderDoc();
        renderLog();
      })
      .catch(function (err) {
        el('doc-title').textContent = 'Study unavailable';
        el('doc').innerHTML = '<p class="muted">Could not load ' + escapeHtml(SOURCE) + ' (' + escapeHtml(err.message) + ').</p>';
        el('status').textContent = 'Study load failed';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
