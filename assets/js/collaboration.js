/* collaboration brief: four optional questions, every one with "Other"; sent like the short form, nothing is written to a table */
(function () {
  var root = document.getElementById('cb');
  if (!root) return;
  var ru = /^ru/.test(document.documentElement.lang), O = ru ? 'Другое' : 'Other', T = ru ? {
    q: [['Кто вы?', ['Архитектор', 'Дизайнер', 'Визуализатор', 'Инженер', 'Подрядчик']], ['Что вам ближе?', ['Интерьер', 'Частный дом', 'Общественное здание', 'Жилой комплекс']],
      ['О чём поговорим?', ['Обмен опытом', 'Общий проект', 'Нужен совет', 'BIM и ИИ']], ['В каких программах работаете?', ['ArchiCAD', 'Revit', 'AutoCAD', 'SketchUp', '3ds Max']]],
    own: 'Напишите своё', link: 'Где посмотреть ваши работы', say: 'О себе, своими словами', ok: 'Можно сохранить мой контакт', name: 'Ваше имя', mail: 'Почта для ответа', go: 'Написать', copy: 'Скопировать ответы', copied: 'Скопировано. Вставьте в письмо на alexeyivanovarchitect@gmail.com', open: 'Если письмо не открылось, скопируйте ответы кнопкой ниже.', i: ['Чем занимаюсь', 'Мне ближе', 'Хочу поговорить', 'Работаю в'], me: 'О себе', wait: 'Отправляю…', hi: 'Здравствуйте, Алексей!', subj: 'Знакомство', works: 'Мои работы', keep: 'Можете сохранить мой контакт.'
  } : {
    q: [['What is the project?', ['Interior', 'Private house', 'Public building', 'Residential complex']], ['What stage is it at?', ['Idea', 'Concept', 'Working drawings', 'Construction']],
      ['Which part would you take on?', ['Floor plans', 'Visualisations', 'Drawings', 'Engineering systems', 'Construction']], ['Which software do you use?', ['ArchiCAD', 'Revit', 'AutoCAD', 'SketchUp', '3ds Max']]],
    own: 'Write your own', link: 'Where I can see your work', say: 'About you, in your own words', ok: 'You may keep my contact for shared projects', name: 'Your name', mail: 'Email for the reply', go: 'Send', wait: 'Sending…', thanks: 'Thank you, ', got: 'I have your answers and will reply within a day.', fail: 'The answers were not sent. ', write: 'Write an email', again: 'Add your name and email so that I can reply.', hi: 'Hello, Aleksei!', subj: 'Shared project', works: 'My work', keep: 'You may keep my contact for shared projects.'
  };
  function el(t, c, s) { var x = document.createElement(t); if (c) x.className = c; if (s) x.textContent = s; return x; }
  function field(label, tag) { var d = el('div', 'field'), l = el('label', 'label', label), i = el(tag); i.id = 'cb-' + (++n); l.htmlFor = i.id; d.appendChild(l); d.appendChild(i); return { d: d, i: i }; }
  var n = 0, ask = [], go = el('button', 'btn cb-go', T.go);
  T.q.forEach(function (x, qi) {
    var f = el('fieldset', 'cb-q'), g = el('legend', 'label', x[0]), r = el('div', 'cb-grid'), own = el('input'), list = x[1].concat(O), on = [];
    own.type = 'text'; own.hidden = true; own.placeholder = T.own; own.setAttribute('aria-label', x[0] + ' ' + O);
    list.forEach(function (v, i) {
      var b = el('button', 'btn btn--small', v); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { var at = on.indexOf(i); if (at > -1) on.splice(at, 1); else on.push(i); b.setAttribute('aria-pressed', String(at < 0)); if (v === O) { own.hidden = at > -1; if (at < 0) own.focus(); } });
      r.appendChild(b);
    });
    f.appendChild(g); f.appendChild(r); var w = el('div', 'field'); w.appendChild(own); f.appendChild(w); root.appendChild(f);
    ask.push(function () { var a = on.slice().sort(function (p, q) { return p - q; }).map(function (i) { return i === list.length - 1 ? own.value.trim() || O : list[i]; }); return a.length ? [T.i ? T.i[qi] : x[0], a.join(', ')] : null; });
  });
  var works = field(T.link, 'input'), say = field(T.say, 'textarea'), k = el('label', 'cb-ok'), kb = el('input');
  works.i.type = 'text'; works.i.inputMode = 'url'; works.i.autocapitalize = 'none'; works.i.maxLength = 300; works.i.placeholder = 'behance.net/…'; kb.type = 'checkbox'; k.appendChild(kb); k.appendChild(el('span', '', T.ok));
  var nm = field(T.name, 'input'), ml = field(T.mail, 'input'), trap = el('input', 'cb-trap'), st = el('p', 'cb-state');
  nm.i.name = 'c-name'; nm.i.required = true; nm.i.maxLength = 60; nm.i.autocomplete = 'name'; ml.i.name = 'c-mail'; ml.i.type = 'email'; ml.i.required = true; ml.i.maxLength = 120; ml.i.autocomplete = 'email';
  trap.name = 'c-site'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true'); st.setAttribute('role', 'status'); go.type = 'submit';
  [say.d, works.d, nm.d, ml.d, k, trap, go, st].forEach(function (x) { root.appendChild(x); });
  /* Russian page: the letter goes from the person's own mailbox, so the email is not asked; the answers can also be copied */
  if (ru) { ml.d.hidden = true; ml.i.required = false; }
  /* opened from the letter: the key stands for the name and email, so they are not asked twice; it works for six hours */
  var key = (/^#k=([0-9a-f-]{36})$/.exec(location.hash) || [])[1] || '';
  function asked(on) { [nm, ml].forEach(function (x) { x.d.hidden = !on; x.i.required = on; }); }
  if (key) { asked(false); try { history.replaceState(null, '', location.pathname); } catch (e) {} }
  T.need = function () { key = ''; asked(true); nm.i.focus(); };
  function get() {
    var rows = ask.map(function (f) { return f(); }).filter(Boolean);
    if (say.i.value.trim()) rows.push([T.me || T.say, say.i.value.trim().slice(0, 2000)]);
    if (works.i.value.trim()) rows.push([T.works, works.i.value.trim()]);
    return { subject: T.subj, body: [T.hi].concat(rows.map(function (r) { return r.join('\r\n'); }), kb.checked ? T.keep : [], nm.i.value.trim()).join('\r\n\r\n'), data: { part: 'full', key: key, rows: rows, keep: kb.checked, text: T.subj } };
  }
  if (ru) {
    var cp = el('button', 'btn cb-copy', T.copy); cp.type = 'button'; root.appendChild(cp);
    cp.addEventListener('click', function () { var t = get().body; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { st.textContent = T.copied; }, function () { st.textContent = t; }); });
  }
  window.__collab.wire(root, go, T, get);
})();
