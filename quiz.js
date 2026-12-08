/*
 * Interactive practice quiz for docsify.
 * Renders window.QUIZ_DATA into any element with id="quiz-root" on a page.
 * Students pick an answer, then see why the correct answer is right and why
 * each distractor is wrong. Score and topic filter included.
 */
(function () {
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Escape text, then turn `code` spans into <code> elements.
  function fmt(s) {
    return escapeHtml(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function render(root) {
    var data = window.QUIZ_DATA || [];
    var state = data.map(function () { return { answered: false, correct: false }; });
    root.innerHTML = '';

    // Toolbar: topic filter, score, reset
    var bar = el('div', 'quiz-bar');
    var label = el('label', 'quiz-filter-label', 'Show: ');
    var select = el('select', 'quiz-filter');
    select.setAttribute('aria-label', 'Filter questions by topic');
    var topics = [];
    data.forEach(function (q) { if (topics.indexOf(q.topic) === -1) topics.push(q.topic); });
    select.appendChild(new Option('All topics (' + data.length + ' questions)', ''));
    topics.forEach(function (t) { select.appendChild(new Option(t, t)); });
    label.appendChild(select);

    var score = el('div', 'quiz-score');
    score.setAttribute('aria-live', 'polite');
    var reset = el('button', 'quiz-reset', 'Reset quiz');
    reset.type = 'button';

    bar.appendChild(label);
    bar.appendChild(score);
    bar.appendChild(reset);
    root.appendChild(bar);

    var list = el('div', 'quiz-list');
    root.appendChild(list);

    function updateScore() {
      var visible = 0, answered = 0, right = 0;
      data.forEach(function (q, i) {
        if (select.value && q.topic !== select.value) return;
        visible++;
        if (state[i].answered) { answered++; if (state[i].correct) right++; }
      });
      var pct = answered ? Math.round((right / answered) * 100) : 0;
      score.innerHTML = 'Answered <strong>' + answered + '</strong> of ' + visible +
        ' &nbsp;|&nbsp; Correct <strong>' + right + '</strong>' +
        (answered ? ' (' + pct + '%)' : '');
      score.classList.toggle('quiz-score-pass', answered === visible && visible > 0 && pct >= 65);
    }

    data.forEach(function (q, qi) {
      var multi = (q.choose || 1) > 1;
      var card = el('section', 'quiz-card');
      card.dataset.topic = q.topic;

      card.appendChild(el('div', 'quiz-topic', 'Question ' + (qi + 1) + ' &middot; ' + escapeHtml(q.topic)));
      card.appendChild(el('p', 'quiz-prompt', fmt(q.prompt) +
        (multi ? ' <em class="quiz-choose">(Choose ' + q.choose + '.)</em>' : '')));
      if (q.code) {
        var pre = el('pre', 'quiz-code');
        var code = el('code', 'lang-java');
        code.textContent = q.code;
        pre.appendChild(code);
        card.appendChild(pre);
        if (window.Prism && Prism.languages.java) {
          code.innerHTML = Prism.highlight(q.code, Prism.languages.java, 'java');
        }
      }

      var opts = el('div', 'quiz-options');
      opts.setAttribute('role', multi ? 'group' : 'radiogroup');
      var buttons = [];
      var picked = [];

      var checkBtn = null;
      if (multi) {
        checkBtn = el('button', 'quiz-check', 'Check answer');
        checkBtn.type = 'button';
        checkBtn.disabled = true;
      }

      var feedback = el('div', 'quiz-feedback');
      feedback.setAttribute('aria-live', 'polite');

      function reveal() {
        var correctIdx = [];
        q.options.forEach(function (o, i) { if (o.correct) correctIdx.push(i); });
        var isRight = picked.length === correctIdx.length &&
          picked.every(function (i) { return q.options[i].correct; });

        state[qi].answered = true;
        state[qi].correct = isRight;

        buttons.forEach(function (b, i) {
          b.disabled = true;
          b.setAttribute(multi ? 'aria-pressed' : 'aria-checked', picked.indexOf(i) !== -1 ? 'true' : 'false');
          if (q.options[i].correct) b.classList.add('is-correct');
          else if (picked.indexOf(i) !== -1) b.classList.add('is-wrong');
        });
        if (checkBtn) checkBtn.style.display = 'none';

        var html = '<div class="quiz-verdict ' + (isRight ? 'right' : 'wrong') + '">' +
          (isRight ? 'Correct!' : 'Not quite. The correct answer is ' +
            correctIdx.map(function (i) { return LETTERS[i]; }).join(' and ') + '.') +
          '</div><ul class="quiz-why">';
        q.options.forEach(function (o, i) {
          var cls = o.correct ? 'why-correct' : 'why-wrong';
          var mark = o.correct ? '&#10003;' : '&#10007;';
          var you = picked.indexOf(i) !== -1 ? ' <span class="quiz-you">Your choice</span>' : '';
          html += '<li class="' + cls + '"><span class="quiz-mark" aria-hidden="true">' + mark + '</span>' +
            '<strong>' + LETTERS[i] + '. ' + fmt(o.text) + '</strong>' + you +
            '<div class="quiz-reason">' + (o.correct ? '<em>Correct:</em> ' : '<em>Incorrect:</em> ') +
            fmt(o.why) + '</div></li>';
        });
        html += '</ul>';
        feedback.innerHTML = html;
        updateScore();
      }

      q.options.forEach(function (o, i) {
        var b = el('button', 'quiz-option',
          '<span class="quiz-letter">' + LETTERS[i] + '</span><span class="quiz-text">' + fmt(o.text) + '</span>');
        b.type = 'button';
        b.setAttribute(multi ? 'aria-pressed' : 'aria-checked', 'false');
        if (!multi) b.setAttribute('role', 'radio');
        b.addEventListener('click', function () {
          if (state[qi].answered) return;
          if (!multi) {
            picked = [i];
            reveal();
            return;
          }
          var pos = picked.indexOf(i);
          if (pos === -1) {
            if (picked.length >= q.choose) return;
            picked.push(i);
            b.classList.add('is-selected');
            b.setAttribute('aria-pressed', 'true');
          } else {
            picked.splice(pos, 1);
            b.classList.remove('is-selected');
            b.setAttribute('aria-pressed', 'false');
          }
          checkBtn.disabled = picked.length !== q.choose;
        });
        buttons.push(b);
        opts.appendChild(b);
      });

      card.appendChild(opts);
      if (checkBtn) {
        checkBtn.addEventListener('click', reveal);
        card.appendChild(checkBtn);
      }
      card.appendChild(feedback);
      list.appendChild(card);
    });

    select.addEventListener('change', function () {
      Array.prototype.forEach.call(list.children, function (card) {
        card.style.display = (!select.value || card.dataset.topic === select.value) ? '' : 'none';
      });
      updateScore();
    });

    reset.addEventListener('click', function () {
      var filter = select.value;
      render(root);
      var s = root.querySelector('.quiz-filter');
      s.value = filter;
      s.dispatchEvent(new Event('change'));
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    updateScore();
  }

  function mount() {
    var root = document.getElementById('quiz-root');
    if (root) render(root);
  }

  window.renderQuiz = mount;

  // Register as a docsify plugin so the quiz renders after each page load.
  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = [].concat(window.$docsify.plugins || [], function (hook) {
    hook.doneEach(mount);
  });
})();
