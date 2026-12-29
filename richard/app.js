(function () {
  'use strict';

  var history = [];
  var busy = false;
  var THEME_KEY = 'richard.theme';

  function el(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMarkdown(src) {
    var out = escapeHtml(src || '')
      .replace(/```([\s\S]*?)```/g, function (_, code) { return '<pre><code>' + code.trim() + '</code></pre>'; })
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/^#{1,3}\s+(.*)$/gm, '<strong>$1</strong>');
    var parts = out.split(/\n{2,}/).map(function (p) {
      return '<p>' + p.replace(/\n/g, '<br>') + '</p>';
    });
    return parts.join('');
  }

  function switchView(name) {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('is-on', t.getAttribute('data-view') === name);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
      v.classList.toggle('is-on', v.id === 'view-' + name);
    });
  }

  function addMessage(who, bodyHtml, sources, notes) {
    var msg = document.createElement('div');
    msg.className = 'msg ' + (who === 'you' ? 'user' : 'bot');
    var label = document.createElement('div');
    label.className = 'who';
    label.textContent = who === 'you' ? 'CAPTAIN' : 'RICHARD';
    var body = document.createElement('div');
    body.className = 'body';
    body.innerHTML = bodyHtml;
    msg.appendChild(label);
    msg.appendChild(body);
    if (sources && sources.length) {
      var src = document.createElement('div');
      src.className = 'sources';
      src.textContent = 'From: ' + sources.join(' · ');
      msg.appendChild(src);
    }
    if (notes && notes.length) {
      var note = document.createElement('div');
      note.className = 'note';
      note.textContent = notes.join(' ');
      msg.appendChild(note);
    }
    el('chat').appendChild(msg);
    msg.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }

  function ask(message) {
    if (busy || !message) { return; }
    busy = true;
    el('status').textContent = 'Thinking…';
    addMessage('you', renderMarkdown(message));
    el('hint').textContent = '';
    fetch('/richard/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: message, history: history })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.error) { throw new Error(data.error); }
        addMessage('bot', renderMarkdown(data.answer), data.sources, data.notes);
        history.push({ role: 'user', text: message });
        history.push({ role: 'assistant', text: data.answer });
        if (history.length > 24) { history = history.slice(-24); }
        el('status').textContent = data.mode === 'reasoner'
          ? 'Reasoner connected'
          : 'Library Mode — no reasoning key connected';
      })
      .catch(function (err) {
        addMessage('bot', renderMarkdown('I could not answer just now: ' + err.message));
        el('status').textContent = 'Something went wrong';
      })
      .then(function () { busy = false; });
  }

  function searchLibrary(query) {
    var box = el('lib-results');
    box.innerHTML = '<p class="muted">Searching…</p>';
    fetch('/richard/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: query })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data.results || !data.results.length) {
          box.innerHTML = '<p class="muted">No passage in the library matches that.</p>';
          return;
        }
        box.innerHTML = '';
        data.results.forEach(function (r) {
          var card = document.createElement('article');
          card.className = 'result';
          var head = document.createElement('div');
          head.className = 'result-source';
          head.textContent = r.source;
          var text = document.createElement('div');
          text.className = 'result-text';
          text.textContent = r.text.slice(0, 900);
          card.appendChild(head);
          card.appendChild(text);
          box.appendChild(card);
        });
      })
      .catch(function () { box.innerHTML = '<p class="muted">Search failed. Try again.</p>'; });
  }

  function loadCurriculum() {
    var box = el('course-list');
    box.innerHTML = '<p class="muted">Loading courses…</p>';
    fetch('/richard/api/curriculum')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data.courses || !data.courses.length) {
          box.innerHTML = '<p class="muted">No courses yet.</p>';
          return;
        }
        box.innerHTML = '';
        data.courses.forEach(function (course) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'course-item';
          btn.textContent = course.title;
          btn.addEventListener('click', function () { openCourse(course.path); });
          box.appendChild(btn);
        });
      })
      .catch(function () { box.innerHTML = '<p class="muted">Could not load the curriculum.</p>'; });
  }

  function openCourse(path) {
    var reader = el('course-reader');
    reader.hidden = false;
    reader.innerHTML = '<p class="muted">Opening…</p>';
    fetch('/richard/api/curriculum/read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: path })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.error) { throw new Error(data.error); }
        reader.innerHTML = renderMarkdown(data.text);
        reader.scrollIntoView({ block: 'start', behavior: 'smooth' });
      })
      .catch(function (err) {
        reader.innerHTML = '<p class="muted">Could not open that course: ' + escapeHtml(err.message) + '</p>';
      });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { window.localStorage.setItem(THEME_KEY, theme); } catch (e) { /* session only */ }
    el('theme-toggle').setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.addEventListener('click', function () { switchView(t.getAttribute('data-view')); });
    });
    el('ask-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = el('ask-input');
      var message = input.value.trim();
      if (!message) { return; }
      input.value = '';
      ask(message);
    });
    el('lib-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = el('lib-input').value.trim();
      if (q) { searchLibrary(q); }
    });
    loadCurriculum();
    el('theme-toggle').addEventListener('click', function () {
      var now = document.documentElement.getAttribute('data-theme');
      setTheme(now === 'light' ? 'dark' : 'light');
    });
    var saved = null;
    try { saved = window.localStorage.getItem(THEME_KEY); } catch (e) { saved = null; }
    setTheme(saved === 'light' ? 'light' : 'dark');

    fetch('/richard/api/status')
      .then(function (r) { return r.json(); })
      .then(function (s) {
        el('status').textContent = (s.keyConnected ? 'Reasoner connected' : 'Library Mode — no reasoning key connected')
          + ' · ' + s.library.files + ' files, ' + s.library.passages + ' passages';
      })
      .catch(function () { el('status').textContent = 'Offline from the server'; });
  }

  boot();
})();
