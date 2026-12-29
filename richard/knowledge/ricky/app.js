(function () {
  'use strict';

  var DOCS = [
    { path: 'knowledge/quantum-ai-bots.md' },
    { path: 'docs/DESIGN.md' },
    { path: 'knowledge/ledger-handshake-build.md' },
    { path: 'knowledge/ledger-handshake-build-2.md' },
    { path: 'knowledge/ledger-handshake-build-3.md' }
  ];
  var QUIZ_SOURCE = 'knowledge/quiz.json';
  var TOPIC_KEY = 'ricky2.topics';
  var PROGRESS_KEY = 'ricky2.progress';
  var THEME_KEY = 'ricky2.theme';

  var studies = [];
  var sections = [];
  var topics = [];
  var entries = [];
  var docFreq = {};
  var quizBank = null;
  var progress = {};
  var quiz = { questions: [], index: 0, score: 0, answered: 0, active: false, chosen: null };
  var startedAt = Date.now();

  function el(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---- Safe storage ----

  function readStore(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  // ---- Markdown ----

  function renderMarkdown(src) {
    var lines = src.split(/\r?\n/);
    var out = [];
    var listType = null;
    var table = null;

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
    function cellsOf(line) {
      return line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); });
    }
    function closeTable() {
      if (!table) { return; }
      out.push('<tbody>' + table.rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table>');
      table = null;
    }

    lines.forEach(function (raw) {
      var line = raw.trim();

      if (line.charAt(0) === '|' && line.charAt(line.length - 1) === '|') {
        closeList();
        var cells = cellsOf(line);
        var isRule = cells.every(function (c) { return /^:?-{2,}:?$/.test(c); });
        if (isRule) { return; }
        if (!table) {
          table = { head: cells, rows: [] };
          out.push('<table><thead><tr>' + cells.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead>');
        } else {
          table.rows.push(cells);
        }
        return;
      }
      closeTable();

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
    closeTable();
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

  // ---- Rendering: Study ----

  function renderDoc() {
    var html = studies.map(function (study) {
      var body = study.sections.map(function (s) {
        return '<h3>' + escapeHtml(s.title) + '</h3>\n' + renderMarkdown(s.body);
      }).join('\n');
      return '<div class="study-block"><div class="study-label">' + escapeHtml(study.title) + '</div>\n' + body + '</div>';
    }).join('\n');

    if (topics.length) {
      html += '<div class="topics-head"><h2>Taught by the Captain</h2></div>' +
        topics.map(function (t) {
          return '<div class="topic"><span class="topic-meta">Added ' + escapeHtml(t.addedAt) + '</span>' +
            '<h3>' + escapeHtml(t.title) + '</h3>\n' +
            t.paragraphs.map(function (p) { return renderMarkdown(p); }).join('\n') +
            '</div>';
        }).join('\n');
    }
    el('doc').innerHTML = html;
    el('doc-meta').textContent = sections.length + ' sections from ' + studies.length + ' studies' +
      (topics.length ? ' · ' + topics.length + ' topic' + (topics.length === 1 ? '' : 's') + ' taught' : '');
  }

  function renderLog() {
    var items = [
      'Ricky 2 started a study session on this device.'
    ];
    studies.forEach(function (study) {
      items.push('Read study document: "' + study.title + '" (' + study.sections.length + ' sections).');
    });
    items.push('Indexed ' + wordCount() + ' words of notes.');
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

  // ---- Taught topics ----

  function topicParagraphs(text) {
    return String(text)
      .replace(/\r/g, '')
      .split(/\n\s*\n/)
      .map(function (p) { return p.trim(); })
      .filter(Boolean);
  }

  function loadTopics() {
    var parsed = null;
    try { parsed = JSON.parse(readStore(TOPIC_KEY) || '[]'); } catch (e) { parsed = []; }
    topics = Array.isArray(parsed) ? parsed.filter(function (t) {
      return t && typeof t.title === 'string' && Array.isArray(t.paragraphs) && t.paragraphs.length;
    }) : [];
  }

  function saveTopics() {
    return writeStore(TOPIC_KEY, JSON.stringify(topics));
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

    var df = {};
    entries.forEach(function (entry) {
      entry.bodyCounts = stemCounts(entry.body);
      entry.titleCounts = stemCounts(entry.title);
      var keys = {};
      Object.keys(entry.bodyCounts).forEach(function (k) { keys[k] = true; });
      Object.keys(entry.titleCounts).forEach(function (k) { keys[k] = true; });
      Object.keys(keys).forEach(function (k) { df[k] = (df[k] || 0) + 1; });
    });
    docFreq = df;
  }

  // ---- Quiz progress ----

  function loadProgress() {
    var parsed = null;
    try { parsed = JSON.parse(readStore(PROGRESS_KEY) || '{}'); } catch (e) { parsed = {}; }
    progress = (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  }

  function saveProgress() {
    return writeStore(PROGRESS_KEY, JSON.stringify(progress));
  }

  function recordResult(label, correct) {
    if (!label) { return; }
    var stat = progress[label] || { answered: 0, correct: 0 };
    stat.answered += 1;
    if (correct) { stat.correct += 1; }
    progress[label] = stat;
    saveProgress();
    renderProgress();
  }

  function renderProgress() {
    var host = el('progress-list');
    if (!host) { return; }
    var labels = Object.keys(progress).filter(function (k) {
      return progress[k] && progress[k].answered > 0;
    });
    if (!labels.length) {
      host.innerHTML = '<p class="muted">No quiz answers yet. Take a quiz and your mastery for each topic shows up here.</p>';
      return;
    }
    labels.sort(function (a, b) {
      var pa = progress[a].correct / progress[a].answered;
      var pb = progress[b].correct / progress[b].answered;
      return pa - pb;
    });
    host.innerHTML = labels.map(function (label) {
      var stat = progress[label];
      var pct = Math.round((stat.correct / stat.answered) * 100);
      return '<div class="prog">' +
        '<div class="prog-top"><span class="prog-name">' + escapeHtml(label) + '</span>' +
        '<span class="prog-pct">' + pct + '%</span></div>' +
        '<div class="prog-bar"><span style="width:' + pct + '%"></span></div>' +
        '<div class="prog-sub">' + stat.correct + ' of ' + stat.answered + ' right</div>' +
        '</div>';
    }).join('');
  }

  // ---- Themes ----

  function applyTheme(theme) {
    var t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    var btn = el('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
      btn.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) { meta.setAttribute('content', t === 'light' ? '#f2f6ff' : '#070b14'); }
  }

  function initTheme() {
    applyTheme(readStore(THEME_KEY) === 'light' ? 'light' : 'dark');
    var btn = el('theme-toggle');
    if (!btn) { return; }
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      writeStore(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // ---- Backup ----

  function backupMarkdown() {
    var payload = {
      app: 'AI Ricky',
      app_version: 1,
      exportedAt: new Date().toISOString(),
      topics: topics,
      progress: progress
    };
    var lines = [];
    lines.push('# AI Ricky backup');
    lines.push('');
    lines.push('Exported ' + payload.exportedAt + '.');
    lines.push('');
    lines.push('## Taught topics');
    lines.push('');
    if (topics.length) {
      topics.forEach(function (t) {
        lines.push('### ' + t.title + ' (' + t.addedAt + ')');
        lines.push('');
        t.paragraphs.forEach(function (p) { lines.push(p); lines.push(''); });
      });
    } else {
      lines.push('None.');
      lines.push('');
    }
    lines.push('## Quiz progress');
    lines.push('');
    var labels = Object.keys(progress);
    if (labels.length) {
      labels.forEach(function (k) {
        lines.push('- ' + k + ': ' + progress[k].correct + ' of ' + progress[k].answered + ' right');
      });
    } else {
      lines.push('No quiz answers yet.');
    }
    lines.push('');
    lines.push('## Restore data');
    lines.push('');
    lines.push('```json');
    lines.push(JSON.stringify(payload, null, 2));
    lines.push('```');
    lines.push('');
    return lines.join('\n');
  }

  function handleExport() {
    var md = backupMarkdown();
    var blob = new Blob([md], { type: 'text/markdown' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'ai-ricky-backup-' + new Date().toISOString().slice(0, 10) + '.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    el('backup-status').textContent = 'Backup exported: ' + topics.length + ' taught topic' +
      (topics.length === 1 ? '' : 's') + ', quiz results for ' + Object.keys(progress).length + ' topic' +
      (Object.keys(progress).length === 1 ? '' : 's') + '.';
  }

  function restoreBackup(text) {
    var jsonMatch = String(text).match(/```json\s*([\s\S]*?)```/);
    var raw = jsonMatch ? jsonMatch[1] : String(text);
    var data = JSON.parse(raw);
    if (!data || typeof data !== 'object') { throw new Error('not a backup'); }
    if (data.app && data.app !== 'AI Ricky') { throw new Error('not an AI Ricky backup'); }

    var nextTopics = [];
    if (Array.isArray(data.topics)) {
      nextTopics = data.topics.filter(function (t) {
        return t && typeof t.title === 'string' && Array.isArray(t.paragraphs);
      }).map(function (t) {
        return {
          title: t.title,
          paragraphs: t.paragraphs.map(String).filter(Boolean),
          addedAt: typeof t.addedAt === 'string' ? t.addedAt : new Date().toLocaleDateString()
        };
      }).filter(function (t) { return t.paragraphs.length; });
    }

    var nextProgress = {};
    if (data.progress && typeof data.progress === 'object' && !Array.isArray(data.progress)) {
      Object.keys(data.progress).forEach(function (k) {
        var p = data.progress[k];
        if (p && typeof p.answered === 'number' && typeof p.correct === 'number' && p.answered > 0) {
          nextProgress[k] = {
            answered: p.answered,
            correct: Math.max(0, Math.min(p.correct, p.answered))
          };
        }
      });
    }

    topics = nextTopics;
    progress = nextProgress;
    saveTopics();
    saveProgress();
    buildIndex();
    renderDoc();
    renderLog();
    renderProgress();
    refreshBuildSources();
    return { topics: topics.length, progress: Object.keys(progress).length };
  }

  function handleImportFile(file) {
    if (!file) { return; }
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var r = restoreBackup(reader.result);
        el('backup-status').textContent = 'Restored ' + r.topics + ' taught topic' +
          (r.topics === 1 ? '' : 's') + ' and quiz results for ' + r.progress + ' topic' +
          (r.progress === 1 ? '' : 's') + '.';
        el('status').textContent = 'Backup restored';
      } catch (err) {
        el('backup-status').textContent = 'That file could not be read as an AI Ricky backup. Nothing was changed.';
      }
    };
    reader.onerror = function () {
      el('backup-status').textContent = 'That file could not be read.';
    };
    reader.readAsText(file);
  }

  // ---- Answering ----

  var STOP_SET = null;
  var STOP = ('the a an and or of to in on for is are was were be been being it its this that these those with from by as at about into can could do does did you your i me my we our what which who whom how why when where not no yes if then than so such but also just very more most some any all each other there here their them they he she his her have has had will would should may might must too own same only over under again further once'.split(' '));

  // Light suffix stripping so "regulates", "regulatory" and "regulation" meet
  // at the same root. Deliberately simple: it only has to be consistent.
  function stem(word) {
    var w = String(word).toLowerCase();
    if (w.length <= 3) { return w; }
    if (/sses$/.test(w)) { return w.slice(0, -2); }
    if (/ies$/.test(w)) { return w.slice(0, -3) + 'y'; }
    if (/s$/.test(w) && !/ss$/.test(w)) { w = w.slice(0, -1); }
    if (/ing$/.test(w) && w.length > 5) { w = w.slice(0, -3); }
    else if (/ed$/.test(w) && w.length > 4) { w = w.slice(0, -2); }
    else if (/ly$/.test(w) && w.length > 5) { w = w.slice(0, -2); }
    else if (/ator$/.test(w) && w.length > 6) { w = w.slice(0, -2); }
    else if (/(ory|ery)$/.test(w) && w.length > 6) { w = w.slice(0, -3); }
    else if (/ion$/.test(w) && w.length > 5) { w = w.slice(0, -3); }
    else if (/(or|er)$/.test(w) && w.length > 5) { w = w.slice(0, -2); }
    if (/e$/.test(w) && w.length > 4) { w = w.slice(0, -1); }
    return w;
  }

  function stopSet() {
    if (!STOP_SET) {
      STOP_SET = {};
      STOP.forEach(function (w) { STOP_SET[w] = true; });
    }
    return STOP_SET;
  }

  function wordsOf(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
      .map(function (w) { return w.replace(/^-+|-+$/g, ''); })
      .filter(function (w) {
        return w.length > 2 && !stopSet()[w];
      });
  }

  function stemsOf(text) {
    var seen = {};
    var out = [];
    wordsOf(text).forEach(function (w) {
      var s = stem(w);
      if (s.length < 3 || seen[s]) { return; }
      seen[s] = true;
      out.push(s);
    });
    return out;
  }

  function stemCounts(text) {
    var counts = {};
    wordsOf(text).forEach(function (w) {
      var s = stem(w);
      if (s.length < 3) { return; }
      counts[s] = (counts[s] || 0) + 1;
    });
    return counts;
  }

  // Score every entry by the query's stems, weighting rare stems higher so a
  // common title word cannot drown out the word that carries the question.
  // Entries that match fewer than half the query's stems are ignored, which is
  // what sends off-topic questions to the honest fallback.
  function findBest(question) {
    var qStems = stemsOf(question);
    if (!qStems.length || !entries.length) { return null; }
    var total = entries.length;
    var weights = {};
    qStems.forEach(function (s) {
      weights[s] = Math.log(1 + total / (1 + (docFreq[s] || 0)));
    });
    var need = Math.max(1, Math.ceil(qStems.length * 0.5));
    var best = null;
    entries.forEach(function (entry) {
      var matched = 0;
      var score = 0;
      qStems.forEach(function (s) {
        var inBody = entry.bodyCounts[s] || 0;
        var inTitle = entry.titleCounts[s] || 0;
        if (inBody || inTitle) { matched += 1; }
        if (inBody) { score += weights[s] * Math.min(inBody, 3); }
        if (inTitle) { score += weights[s] * 2; }
      });
      if (matched < need) { return; }
      if (!best || score > best.score) { best = { entry: entry, score: score, stems: qStems, weights: weights }; }
    });
    return best;
  }

  // Show the paragraph of the section that actually matched, so a question
  // about one part of a long section does not dump the whole thing. Paragraphs
  // are scored with the same rarity weights as the search, so a rare word like
  // "regulators" beats a paragraph that merely says "quantum" repeatedly, and a
  // bulleted list that continues the matching paragraph comes along with it.
  function excerpt(entry, stems, weights) {
    if (!entry.base) { return entry.body; }
    var paras = entry.body.split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (paras.length <= 1) { return entry.body; }
    var bestIndex = 0;
    var bestScore = 0;
    paras.forEach(function (p, i) {
      var counts = stemCounts(p);
      var score = 0;
      (stems || []).forEach(function (s) {
        if (counts[s]) { score += (weights && weights[s] ? weights[s] : 1) * Math.min(counts[s], 3); }
      });
      if (score > bestScore) { bestScore = score; bestIndex = i; }
    });
    var out = paras[bestIndex];
    var next = paras[bestIndex + 1];
    if (next && /^([-*]|\d+\.)\s/.test(next)) { out += '\n\n' + next; }
    return out;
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
      var names = studies.map(function (s) { return s.title; }).join(', ');
      var intro = '<p>I have studied ' + studies.length + ' study documents (' + escapeHtml(names) + ') and ' +
        topics.length + ' topic' + (topics.length === 1 ? '' : 's') + ' taught to me' +
        (topics.length ? ': ' + topics.map(function (t) { return escapeHtml(t.title); }).join(', ') + '.' : '.') + '</p>';
      return { html: intro, source: null };
    }
    var best = findBest(q);
    if (!best) {
      return {
        html: '<p>I found nothing in my notes on that. I can be taught new topics on the Teach tab.</p>',
        source: null
      };
    }
    return { html: renderMarkdown(excerpt(best.entry, best.stems, best.weights)), source: best.entry.source };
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

  // Words from everything studied, used as distractors for generated questions.
  function vocabulary() {
    var seen = {};
    var out = [];
    entries.forEach(function (entry) {
      (entry.title + ' ' + entry.body).replace(/[^A-Za-z'\s-]+/g, ' ').split(/\s+/).forEach(function (w) {
        var word = w.replace(/^-+|-+$/g, '');
        var low = word.toLowerCase();
        if (word.length < 5 || !/^[A-Za-z][A-Za-z'-]*$/.test(word) || stopSet()[low] || seen[low]) { return; }
        seen[low] = true;
        out.push(word);
      });
    });
    return out;
  }

  function questionPool() {
    var items = quizBank ? quizBank.slice() : [];
    if (window.RickyTopicQuiz) {
      items = items.concat(window.RickyTopicQuiz.buildQuestions(topics, vocabulary()));
    }
    return items;
  }

  function updateScore() {
    if (!quiz.active) {
      el('quiz-score').textContent = '—';
      return;
    }
    el('quiz-score').textContent = quiz.score + ' / ' + quiz.questions.length;
  }

  function startQuiz() {
    quiz.questions = shuffle(questionPool()).map(function (item) {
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
    recordResult(item.section, correct);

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

    if (!quiz.active) {
      var total = questionPool().length;
      if (!total) {
        body.innerHTML = '<p class="muted">Nothing to quiz yet — the question bank did not load and no topics have been taught.</p>';
        return;
      }
      body.innerHTML =
        '<div class="quiz-intro">' +
          '<p class="muted">' + total + ' multiple-choice questions drawn from Ricky 2\'s studied notes' +
          (topics.length ? ' and the ' + topics.length + ' topic' + (topics.length === 1 ? '' : 's') + ' taught to him' : '') +
          '. Every answer is checked and explained.</p>' +
        '</div>' +
        '<div class="quiz-actions"><button class="btn" id="quiz-start">Start quiz</button></div>';
      el('quiz-start').addEventListener('click', startQuiz);
      return;
    }

    if (quiz.index >= quiz.questions.length) {
      var qtotal = quiz.questions.length;
      var pct = Math.round((quiz.score / qtotal) * 100);
      var verdict = pct === 100 ? 'Perfect — you know the study cold.'
        : pct >= 75 ? 'Strong score. The notes cover the rest.'
        : pct >= 50 ? 'A fair start. A re-read of the study will lift this.'
        : 'Worth another pass through the study notes.';
      body.innerHTML =
        '<div class="quiz-result">' +
          '<p class="muted">Quiz complete</p>' +
          '<div class="big">' + quiz.score + ' / ' + qtotal + '</div>' +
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

  // ---- Teaching ----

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
    refreshBuildSources();
    if (!quiz.active) { renderQuiz(); }
    titleEl.value = '';
    textEl.value = '';
    status.textContent = saved
      ? 'Studied "' + title + '". Ask Ricky 2 about it on the Ask tab, or quiz it on the Quiz tab.'
      : 'Studied "' + title + '" for this session only (this browser blocked local storage).';
    el('status').textContent = 'Studied ' + topics.length + ' taught topic' + (topics.length === 1 ? '' : 's');
  }

  // ---- Build ----

  function buildSources() {
    var list = studies.map(function (s) { return { title: s.title, raw: s.raw || '' }; });
    topics.forEach(function (t) {
      list.push({ title: t.title + ' (taught)', raw: t.paragraphs.join('\n\n') });
    });
    return list;
  }

  function refreshBuildSources() {
    var select = el('build-source');
    if (!select) { return; }
    var previous = select.value;
    var sources = buildSources();
    select.innerHTML = sources.map(function (s, i) {
      return '<option value="' + i + '">' + escapeHtml(s.title) + '</option>';
    }).join('');
    if (previous && sources[Number(previous)]) { select.value = previous; }
  }

  function safeName(path) {
    var parts = String(path).split('/');
    return parts[parts.length - 1] || 'file.txt';
  }

  function downloadText(name, text) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function handleBuild() {
    var select = el('build-source');
    var status = el('build-status');
    if (!select || !window.RickyBuilder) { return; }
    var source = buildSources()[Number(select.value)];
    if (!source) {
      status.textContent = 'Teach Ricky 2 a build order first.';
      return;
    }
    var result = window.RickyBuilder.build(source.title, source.raw);
    status.textContent = 'Built ' + result.files.length + ' file' +
      (result.files.length === 1 ? '' : 's') + ' from "' + source.title + '": ' +
      result.report.passed + ' checked clean' +
      (result.report.failed ? ', ' + result.report.failed + ' with notes' : '') +
      (result.mode === 'skeleton' ? ' (skeletons from the design — no file sections in that order)' : '') + '.';
    el('status').textContent = 'Built ' + result.files.length + ' file' + (result.files.length === 1 ? '' : 's');
    renderBuildResult(result);
  }

  function renderBuildResult(result) {
    var host = el('build-out');
    if (!host) { return; }
    if (!result.files.length) {
      host.innerHTML = '<p class="muted">Ricky 2 found nothing to build in that order.</p>';
      return;
    }
    var html = '<div class="quiz-actions"><button class="btn" id="build-package" type="button">Download the whole build</button></div>';
    html += result.files.map(function (file, i) {
      var ok = !file.problems.length;
      return '<div class="quiz-card build-file">' +
        '<div class="build-head"><strong>' + escapeHtml(file.path) + '</strong>' +
        '<span class="build-meta">' + file.lines + ' lines · ' + file.content.length + ' chars</span></div>' +
        '<div class="build-check ' + (ok ? 'good' : 'bad') + '">' +
          (ok ? 'Checked clean' : 'Notes: ' + escapeHtml(file.problems.join('; '))) + '</div>' +
        '<div class="quiz-actions"><button class="btn ghost" data-file="' + i + '" type="button">Download ' +
          escapeHtml(safeName(file.path)) + '</button></div>' +
        '</div>';
    }).join('');
    host.innerHTML = html;
    el('build-package').addEventListener('click', function () {
      downloadText('ricky-build-' + new Date().toISOString().slice(0, 10) + '.md', window.RickyBuilder.bundle(result));
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-file]'), function (btn) {
      btn.addEventListener('click', function () {
        var file = result.files[Number(btn.getAttribute('data-file'))];
        downloadText(safeName(file.path), file.content + (/\n$/.test(file.content) ? '' : '\n'));
      });
    });
  }

  // ---- Views ----

  function switchView(name) {
    var active = document.activeElement;
    if (active && active.classList && active.classList.contains('tab')) { active.blur(); }
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('is-on', t.getAttribute('data-view') === name);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
      v.classList.toggle('is-on', v.id === 'view-' + name);
    });
  }

  // ---- Boot ----

  function loadStudy(path) {
    return fetch(path, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) { throw new Error('HTTP ' + r.status); }
        return r.text();
      })
      .then(function (md) {
        var titleMatch = md.match(/^#\s+(.*)$/m);
        var title = titleMatch ? titleMatch[1].trim() : path;
        return { title: title, sections: parseSections(md), raw: md };
      });
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.addEventListener('click', function () { switchView(t.getAttribute('data-view')); });
    });
    el('ask-form').addEventListener('submit', handleAsk);
    el('teach-form').addEventListener('submit', handleTeach);
    el('backup-export').addEventListener('click', handleExport);
    el('backup-import-btn').addEventListener('click', function () {
      el('backup-import').click();
    });
    el('backup-import').addEventListener('change', function (e) {
      var input = e.target;
      var file = input.files && input.files[0];
      handleImportFile(file);
      input.value = '';
    });
    if (el('build-run')) { el('build-run').addEventListener('click', handleBuild); }

    initTheme();
    setupVoice();
    loadTopics();
    loadProgress();
    renderProgress();
    updateScore();
    renderQuiz();
    loadQuiz().then(renderQuiz);

    el('doc').innerHTML = '<p class="muted">Loading studies…</p>';
    el('doc-meta').textContent = 'Reading the study files…';

    Promise.all(DOCS.map(function (doc) {
      return loadStudy(doc.path).catch(function () { return null; });
    })).then(function (loaded) {
      studies = loaded.filter(Boolean);
      sections = studies.reduce(function (all, study) {
        return all.concat(study.sections);
      }, []);
      buildIndex();

      if (!studies.length) {
        el('doc').innerHTML = '<p class="muted">Ricky 2 could not load his study files.</p>';
        el('status').textContent = 'Study load failed';
      } else {
        el('status').textContent = topics.length
          ? 'Studied ' + topics.length + ' taught topic' + (topics.length === 1 ? '' : 's')
          : 'Study logged';
      }
      renderDoc();
      renderLog();
      renderQuiz();
      refreshBuildSources();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
