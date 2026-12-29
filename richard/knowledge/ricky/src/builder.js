(function () {
  'use strict';

  // Ricky 2's Build tab: he builds a project from a build order he has studied.
  // A build order is a Markdown document with one section per file:
  //
  //   ## file: path/to/file.py
  //   ```python
  //   ...the file, whole...
  //   ```
  //
  // He takes every file out, checks it (empty? conflict markers? brackets balanced
  // in Python? valid JSON?) and counts the result. With no file sections he falls
  // back to skeleton modules named in a design. No model, no network: everything
  // he builds comes from what he studied, checked and counted.

  var FILE_HEAD = /^##\s+file:\s*(.+?)\s*$/;

  function guessLang(path) {
    if (/\.py$/.test(path)) { return 'python'; }
    if (/\.json$/.test(path)) { return 'json'; }
    if (/\.md$/.test(path)) { return 'markdown'; }
    if (/\.txt$/.test(path)) { return 'text'; }
    return '';
  }

  function parseBuildOrder(raw) {
    var lines = String(raw).replace(/\r/g, '').split('\n');
    var files = [];
    var i = 0;
    while (i < lines.length) {
      var m = lines[i].trim().match(FILE_HEAD);
      if (!m) { i++; continue; }
      var path = m[1];
      i++;
      var start = -1;
      while (i < lines.length) {
        var probe = lines[i].trim();
        if (/^`{3,}/.test(probe)) { start = i; break; }
        if (probe.indexOf('## ') === 0) { break; }
        i++;
      }
      if (start === -1) { continue; }
      var fence = lines[start].trim().match(/^`+/)[0];
      var lang = lines[start].trim().slice(fence.length).trim();
      i = start + 1;
      var body = [];
      var closed = false;
      while (i < lines.length) {
        var line = lines[i].trim();
        if (/^`+$/.test(line) && line.length >= fence.length) { closed = true; i++; break; }
        body.push(lines[i]);
        i++;
      }
      files.push({
        path: path,
        lang: lang || guessLang(path),
        content: body.join('\n'),
        closed: closed
      });
    }
    return files;
  }

  // Bracket balance for Python, skipping comments and string literals (triple
  // quoted included). Deliberately simple: it catches a truncated or mangled
  // file, it does not pretend to be a compiler.
  function bracketProblems(source) {
    var stack = [];
    var pairs = { ')': '(', ']': '[', '}': '{' };
    var i = 0;
    var n = source.length;
    while (i < n) {
      var ch = source.charAt(i);
      var three = source.substr(i, 3);
      if (ch === '#') {
        while (i < n && source.charAt(i) !== '\n') { i++; }
        continue;
      }
      if (three === '"""' || three === "'''") {
        i += 3;
        while (i < n && source.substr(i, 3) !== three) {
          if (source.charAt(i) === '\\') { i += 2; } else { i++; }
        }
        i += 3;
        continue;
      }
      if (ch === '"' || ch === "'") {
        var q = ch;
        i++;
        while (i < n && source.charAt(i) !== q && source.charAt(i) !== '\n') {
          if (source.charAt(i) === '\\') { i += 2; } else { i++; }
        }
        i++;
        continue;
      }
      if (ch === '(' || ch === '[' || ch === '{') { stack.push(ch); }
      else if (ch === ')' || ch === ']' || ch === '}') {
        if (!stack.length || stack[stack.length - 1] !== pairs[ch]) {
          return 'closing ' + ch + ' with nothing open to match';
        }
        stack.pop();
      }
      i++;
    }
    if (stack.length) { return 'unclosed ' + stack[stack.length - 1]; }
    return null;
  }

  function checkFile(file) {
    var problems = [];
    var content = file.content;
    if (!content || !content.trim()) { return ['empty file']; }
    if (!file.closed) { problems.push('code block was never closed'); }
    if (/^(<<<<<<<|=======|>>>>>>>)/m.test(content)) { problems.push('leftover conflict marker'); }
    if (content.indexOf('```') !== -1) { problems.push('contains a code fence'); }
    if (/\.py$/.test(file.path)) {
      var problem = bracketProblems(content);
      if (problem) { problems.push('brackets: ' + problem); }
    }
    if (/\.json$/.test(file.path)) {
      try { JSON.parse(content); } catch (e) { problems.push('not valid JSON'); }
    }
    return problems;
  }

  // No file sections in the order: build a skeleton per Python module named in
  // the design, with every bullet step kept as a TODO string in STEPS.
  function skeletonFromDesign(title, raw) {
    var text = String(raw);
    var names = [];
    var re = /([A-Za-z0-9_][A-Za-z0-9_.-]*\.py)\b/g;
    var m;
    while ((m = re.exec(text))) {
      if (names.indexOf(m[1]) === -1) { names.push(m[1]); }
    }
    var steps = text.split(/\r?\n/).map(function (l) { return l.trim(); })
      .filter(function (l) { return /^([-*]|\d+\.)\s+/.test(l); })
      .map(function (l) { return l.replace(/^([-*]|\d+\.)\s+/, ''); });

    var files = [];
    names.forEach(function (name) {
      var content = '"""' + title + ' — ' + name + '\n\n' +
        'Skeleton built by Ricky 2 from the design notes. Fill in each step listed in STEPS.\n"""\n\n' +
        'STEPS = [\n' + steps.map(function (s) { return '    ' + JSON.stringify(s) + ','; }).join('\n') +
        '\n]\n\n\nif __name__ == "__main__":\n    raise SystemExit("Not built yet — the steps are listed in STEPS.")\n';
      files.push({ path: name, lang: 'python', content: content, closed: true });
    });
    if (!files.length) {
      var plan = '# ' + title + ' — build plan\n\nRicky 2 found no files or modules named in this design. The steps he found:\n\n' +
        steps.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n') + '\n';
      files.push({ path: 'BUILD-PLAN.md', lang: 'markdown', content: plan, closed: true });
    }
    return files;
  }

  function build(title, raw) {
    var files = parseBuildOrder(raw);
    var mode = 'order';
    if (!files.length) {
      files = skeletonFromDesign(title, raw);
      mode = 'skeleton';
    }
    var report = { files: [], passed: 0, failed: 0 };
    files.forEach(function (file) {
      var problems = checkFile(file);
      file.problems = problems;
      file.lines = file.content.split('\n').length;
      if (problems.length) { report.failed++; } else { report.passed++; }
      report.files.push({
        path: file.path,
        lines: file.lines,
        bytes: file.content.length,
        problems: problems
      });
    });
    return {
      title: title,
      mode: mode,
      at: new Date().toLocaleString(),
      files: files,
      report: report
    };
  }

  function bundle(result) {
    var lines = [];
    lines.push('# ' + result.title + ' — built by Ricky 2');
    lines.push('');
    lines.push('Built ' + result.at + ' from ' + result.files.length + ' file' +
      (result.files.length === 1 ? '' : 's') + ' in the studied order (' +
      result.report.passed + ' checked clean' +
      (result.report.failed ? ', ' + result.report.failed + ' with notes' : '') + ').');
    lines.push('');
    result.files.forEach(function (file) {
      lines.push('## ' + file.path);
      lines.push('');
      lines.push('```' + (file.lang || ''));
      lines.push(file.content.replace(/\n$/, ''));
      lines.push('```');
      lines.push('');
    });
    return lines.join('\n');
  }

  window.RickyBuilder = {
    parse: parseBuildOrder,
    check: checkFile,
    skeleton: skeletonFromDesign,
    build: build,
    bundle: bundle
  };
})();
