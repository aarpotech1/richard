(function () {
  'use strict';

  var SOURCE = 'knowledge/quantum-ai-bots.md';
  var sections = [];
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
    var html = sections.map(function (s) {
      return '<h3>' + escapeHtml(s.title) + '</h3>\n' + renderMarkdown(s.body);
    }).join('\n');
    el('doc').innerHTML = html;
  }

  function renderLog() {
    var items = [
      'Ricky 2 started a study session on this device.',
      'Read study document: ' + docTitle + ' (' + sections.length + ' sections).',
      'Indexed ' + wordCount() + ' words of notes on quantum AI bots.',
      'Ready to answer questions from the study.'
    ];
    el('log').innerHTML = items.map(function (text, i) {
      var stamp = new Date(startedAt + i * 400).toLocaleTimeString();
      return '<li><span class="dot"></span><div>' + escapeHtml(text) +
        '<span class="t">' + escapeHtml(stamp) + '</span></div></li>';
    }).join('');
  }

  function wordCount() {
    return sections.reduce(function (n, s) {
      return n + (s.title + ' ' + s.body).split(/\s+/).filter(Boolean).length;
    }, 0);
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
    sections.forEach(function (s) {
      var text = (s.title + ' ' + s.body).toLowerCase();
      var score = 0;
      q.forEach(function (t) {
        var hits = text.split(t).length - 1;
        score += hits;
        if (s.title.toLowerCase().indexOf(t) !== -1) { score += 4; }
      });
      if (!best || score > best.score) { best = { section: s, score: score }; }
    });
    return best && best.score > 0 ? best : null;
  }

  function excerpt(section) {
    var lines = section.body.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    return lines.slice(0, 6).join('\n\n');
  }

  function answer(question) {
    var q = question.trim();
    var lower = q.toLowerCase();
    if (/^(hi|hello|hey|yo)\b/.test(lower)) {
      return { html: '<p>Ricky 2 online. Ask me about the quantum AI bots study.</p>', source: null };
    }
    if (/who are you|your name|what are you/.test(lower)) {
      return { html: '<p>I am Ricky 2. I studied the quantum AI bots document and answer from it.</p>', source: null };
    }
    if (/what did you study|summary|summarize|summarise|overview/.test(lower)) {
      var last = sections[sections.length - 1] || sections[0];
      return { html: renderMarkdown(last.body), source: last.title };
    }
    var best = findBest(q);
    if (!best) {
      return {
        html: '<p>I found nothing in the study on that. My notes cover: the trading scam, regulators, real quantum computing, quantum machine learning, and the small non-scam trading tools.</p>',
        source: null
      };
    }
    return { html: renderMarkdown(excerpt(best.section)), source: best.section.title };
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
    pushMessage('user', '<p>' + escapeHtml(q) + '</p>', null);
    input.value = '';
    var typing = document.createElement('div');
    typing.className = 'msg bot';
    typing.innerHTML = '<div class="who">RICKY 2</div><div class="body typing">Searching the study…</div>';
    var chat = el('chat');
    chat.appendChild(typing);
    chat.scrollTop = chat.scrollHeight;

    window.setTimeout(function () {
      chat.removeChild(typing);
      var a = answer(q);
      pushMessage('bot', a.html, a.source);
    }, 320);
  }

  function switchView(name) {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('is-on', t.getAttribute('data-view') === name);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
      v.classList.toggle('is-on', v.id === 'view-' + name);
    });
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.addEventListener('click', function () { switchView(t.getAttribute('data-view')); });
    });
    el('ask-form').addEventListener('submit', handleAsk);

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
        el('doc-meta').textContent = sections.length + ' sections · local study document';
        el('status').textContent = 'Study logged';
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
