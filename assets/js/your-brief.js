/* read-only copy of a sent request: the letter carries a key, the answers come from the author's table, without name and contact */
(function () {
  var box = document.getElementById('yb'), date = document.getElementById('yb-date'); if (!box) return;
  var PK = { 'Idea': 'Basic “Idea”', 'Picture': 'Standard “Picture”', 'Instructions': 'Full “Instructions”' };
  function el(tag, text, css) { var e = document.createElement(tag); if (text) e.textContent = text; if (css) e.style.cssText = css; return e; }
  function fail() { box.textContent = ''; box.appendChild(el('p', 'The brief did not open. Your letter has the same answers.')); }
  var m = /^#b=([0-9a-f-]{36})$/.exec(location.hash); if (!m || !window.fetch) { fail(); return; }
  var url = 'https://script.google.com/macros/s/AKfycbzscYG-8ZKcL-fIqyDUjAV7JGZPFdTiGqvTDWgRL4iz2fGUqQ6CLY2G6w5qai4fcNY/exec?b=' + m[1];
  function show(o) {
    if (!o || !o.ok) { fail(); return; }
    date.textContent = o.date; box.textContent = '';
    var text = o.text.replace(/\n\nI will send photos, plans and examples next\.\s*$/, '');
    var t = /(?:^|\n)Task: ([\s\S]*?)(?=\n\nDETAILS · |$)/.exec(text), dl = null;
    if (t && t[1].trim()) box.appendChild(el('p', t[1].trim(), 'font-size:1.3em;line-height:1.45;white-space:pre-line;margin:0 0 24px'));
    var rest = t ? text.slice(0, t.index) + text.slice(t.index + t[0].length) : text;
    function row(q, a) {
      if (!dl) { dl = el('dl', '', 'margin:0 0 32px'); box.appendChild(dl); }
      var r = el('div', '', 'border-top:1px solid currentColor;border-color:color-mix(in srgb,currentColor 22%,transparent);padding:12px 0');
      r.appendChild(el('dt', q, 'opacity:.65;font-size:.9em')); r.appendChild(el('dd', a, 'margin:2px 0 0;white-space:pre-line')); dl.appendChild(r);
    }
    rest.split('\n').forEach(function (l) {
      l = l.trim(); if (!l) return;
      var x;
      if (/^DETAILS · /.test(l)) return;
      if ((x = /^\d+\.\s+([A-Z0-9][^a-z•]*)$/.exec(l))) { dl = null; var h = x[1]; box.appendChild(el('h2', h.charAt(0) + h.slice(1).toLowerCase(), 'font-size:1.3em;margin:0 0 12px')); return; }
      if ((x = /^(?:•\s*)?(.+?[?:])\s+(.+)$/.exec(l))) { var q = x[1].replace(/:$/, ''); row(q, q === 'Package' && PK[x[2]] || x[2]); return; }
      if (dl) { var d = dl.lastChild.lastChild; d.textContent += '\n' + l; } else row('', l);
    });
  }
  fetch(url).then(function (r) { return r.json(); }).then(show, fail).catch(fail);
})();
