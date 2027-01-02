/* collaboration brief: four optional questions, every one with "Other"; the answers only go into the visitor's own email, the site keeps nothing */
(function () {
  var root = document.getElementById('cb');
  if (!root) return;
  var ru = /^ru/.test(document.documentElement.lang), O = ru ? 'Другое' : 'Other', T = ru ? {
    q: [['Что за проект?', ['Интерьер', 'Частный дом', 'Общественное здание', 'Жилой комплекс']], ['На какой стадии?', ['Идея', 'Концепция', 'Рабочие чертежи', 'Стройка']],
      ['Какую часть возьмёте на себя?', ['Планировки', 'Визуализации', 'Чертежи', 'Инженерные системы', 'Стройка']], ['В каких программах работаете?', ['ArchiCAD', 'Revit', 'AutoCAD', 'SketchUp', '3ds Max']]],
    own: 'Напишите своё', link: 'Где посмотреть ваши работы', say: 'Что добавить', ok: 'Можно сохранить мой контакт для общих проектов', go: 'Написать письмо', hi: 'Здравствуйте, Алексей!', subj: 'Общий проект', works: 'Мои работы', keep: 'Можете сохранить мой контакт для общих проектов.'
  } : {
    q: [['What is the project?', ['Interior', 'Private house', 'Public building', 'Residential complex']], ['What stage is it at?', ['Idea', 'Concept', 'Working drawings', 'Construction']],
      ['Which part would you take on?', ['Floor plans', 'Visualisations', 'Drawings', 'Engineering systems', 'Construction']], ['Which software do you use?', ['ArchiCAD', 'Revit', 'AutoCAD', 'SketchUp', '3ds Max']]],
    own: 'Write your own', link: 'Where I can see your work', say: 'Anything to add', ok: 'You may keep my contact for shared projects', go: 'Write an email', hi: 'Hello, Aleksei!', subj: 'Shared project', works: 'My work', keep: 'You may keep my contact for shared projects.'
  };
  function el(t, c, s) { var x = document.createElement(t); if (c) x.className = c; if (s) x.textContent = s; return x; }
  function field(label, tag) { var d = el('div', 'field'), l = el('label', 'label', label), i = el(tag); i.id = 'cb-' + (++n); l.htmlFor = i.id; i.addEventListener('input', link); d.appendChild(l); d.appendChild(i); return { d: d, i: i }; }
  var n = 0, ask = [], go = el('a', 'btn btn--signal cb-go', T.go);
  T.q.forEach(function (x) {
    var f = el('fieldset', 'cb-q'), g = el('legend', 'label', x[0]), r = el('div', 'cb-grid'), own = el('input'), list = x[1].concat(O), on = [];
    own.type = 'text'; own.hidden = true; own.placeholder = T.own; own.setAttribute('aria-label', x[0] + ' ' + O); own.addEventListener('input', link);
    list.forEach(function (v, i) {
      var b = el('button', 'btn btn--small', v); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { var at = on.indexOf(i); if (at > -1) on.splice(at, 1); else on.push(i); b.setAttribute('aria-pressed', String(at < 0)); if (v === O) { own.hidden = at > -1; if (at < 0) own.focus(); } link(); });
      r.appendChild(b);
    });
    f.appendChild(g); f.appendChild(r); var w = el('div', 'field'); w.appendChild(own); f.appendChild(w); root.appendChild(f);
    ask.push(function () { var a = on.slice().sort(function (p, q) { return p - q; }).map(function (i) { return i === list.length - 1 ? own.value.trim() || O : list[i]; }); return a.length ? x[0] + '\r\n' + a.join(', ') : ''; });
  });
  var works = field(T.link, 'input'), say = field(T.say, 'textarea'), k = el('label', 'cb-ok'), kb = el('input');
  works.i.type = 'url'; works.i.placeholder = 'https://'; kb.type = 'checkbox'; kb.addEventListener('change', link); k.appendChild(kb); k.appendChild(el('span', '', T.ok));
  [works.d, say.d, k, go].forEach(function (x) { root.appendChild(x); });
  function link() {
    var t = [T.hi].concat(ask.map(function (f) { return f(); })); if (works.i.value.trim()) t.push(T.works + '\r\n' + works.i.value.trim()); if (say.i.value.trim()) t.push(say.i.value.trim()); if (kb.checked) t.push(T.keep);
    go.href = 'mailto:alexeyivanovarchitect@gmail.com?subject=' + encodeURIComponent(T.subj) + '&body=' + encodeURIComponent(t.filter(Boolean).join('\r\n\r\n') + '\r\n\r\n');
  }
  link();
})();
