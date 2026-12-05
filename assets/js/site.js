/* language helper: <html lang="en"> gets English UI strings, <html lang="vi"> Vietnamese (looked up by the English string) */
var EN_UI = document.documentElement.lang === 'en';
var VI_UI = document.documentElement.lang === 'vi';
var VI_T = {"Theme: dark": "Giao diện: tối", "Theme: light": "Giao diện: sáng", "Theme: system": "Giao diện: theo hệ thống", "Simplified mode: ": "Chế độ đơn giản: ", "on": "bật", "off": "tắt", "Close": "Đóng", "Menu": "Menu", "Copied": "Đã sao chép", "Selected": "Đã chọn", "Other": "Khác", "Apartment": "Căn hộ", "Visualisations": "Phối cảnh 3D", "Animation": "Phim kiến trúc", "Office": "Văn phòng", "Public space": "Không gian công cộng", "Request from aivanovarchitect.com": "Yêu cầu từ aivanovarchitect.com", "Name: ": "Tên: ", "Contact: ": "Liên hệ: ", "Property: ": "Công trình: ", "Package: ": "Gói: ", "Needed: ": "Cần gì: ", "Area: ": "Diện tích: ", " m²": " m²", "Timeline: ": "Thời hạn: ", "Task: ": "Nhiệm vụ: ", "I will send photos, plans and examples next.": "Tôi sẽ gửi ảnh, mặt bằng và ví dụ sau.", "Request built": "Đã tạo yêu cầu", "Project request": "Yêu cầu dự án", "Previous": "Trước", "Next": "Tiếp", "Previous video": "Video trước", "Next video": "Video tiếp theo", "Full screen": "Toàn màn hình", "Watch full screen and browse all videos": "Xem toàn màn hình và lướt tất cả video", "Swipe or use ← → to see the next video": "Vuốt hoặc dùng ← → để xem video tiếp theo", "Discuss a similar project": "Thảo luận dự án tương tự", "Cancel": "Hủy", "Video quality": "Chất lượng video", "🔊 Turn sound on": "🔊 Bật âm thanh", "Interior design options": "Các phương án thiết kế nội thất", "Open-Space Cell, small forms for Art. Lebedev Studio": "Open-Space Cell, kiến trúc nhỏ cho Art. Lebedev Studio", "Manezh": "Manezh", "First Butovsky": "First Butovsky", "Mountain House, vertical video": "Mountain House, video dọc", "Sketchbook, video 1": "Sổ ký họa, video 1", "Sketchbook, video 2": "Sổ ký họa, video 2", "Sketchbook, video 3": "Sổ ký họa, video 3", "Sketchbook, video 4": "Sổ ký họa, video 4", "Sketchbook, video 5": "Sổ ký họa, video 5", "Sketchbook, video 6": "Sổ ký họa, video 6", "Sketchbook, video 7": "Sổ ký họa, video 7", "Sketchbook, video 8": "Sổ ký họa, video 8", "No works in this combination yet. Try another technique, country or year.": "Chưa có tác phẩm nào phù hợp. Hãy chọn kỹ thuật, quốc gia hoặc năm khác.", "Mountain House": "Mountain House", "en-": "vi-", ".": ",", "Brief built": "Đã tạo phiếu yêu cầu", "Request": "Yêu cầu", "Total ": "Tổng ", "DETAILS": "CHI TIẾT", "other": "khác", " of ": " / ", "Private house": "Nhà riêng", "Hotel": "Khách sạn", "Residential complex": "Khu nhà ở", "Restaurant or café": "Nhà hàng hoặc quán cà phê"};
function V(en) { return VI_T.hasOwnProperty(en) ? VI_T[en] : (/^en-/.test(en) ? 'vi-' + en.slice(3) : en); }
function L(ru, en) { return VI_UI ? V(en) : EN_UI ? en : ru; }
/* Aleksei Ivanov, site scripts. No dependencies. Works in old Safari (no optional chaining). */
(function () {
  var root = document.documentElement;

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  /* --- theme: system / light / dark --- */
  var theme = store('ai-theme');
  if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
  var themeBtn = document.querySelector('[data-toggle-theme]');
  function themeLabel() {
    var t = root.getAttribute('data-theme');
    themeBtn.textContent = t === 'dark' ? L('Тема: тёмная','Theme: dark') : t === 'light' ? L('Тема: светлая','Theme: light') : L('Тема: как в системе','Theme: system');
  }
  if (themeBtn) {
    themeLabel();
    themeBtn.addEventListener('click', function () {
      var t = root.getAttribute('data-theme');
      var next = !t ? 'light' : t === 'light' ? 'dark' : null;
      if (next) root.setAttribute('data-theme', next); else root.removeAttribute('data-theme');
      store('ai-theme', next);
      themeLabel();
    });
  }

  /* --- simplified mode: no motion, quieter images --- */
  if (store('ai-simple') === '1') root.classList.add('simple');
  var simpleBtn = document.querySelector('[data-toggle-simple]');
  function simpleLabel() {
    var on = root.classList.contains('simple');
    simpleBtn.textContent = L('Упрощённый режим: ','Simplified mode: ') + (on ? L('вкл','on') : L('выкл','off'));
    simpleBtn.setAttribute('aria-pressed', String(on));
  }
  if (simpleBtn) {
    simpleLabel();
    simpleBtn.addEventListener('click', function () {
      root.classList.toggle('simple');
      store('ai-simple', root.classList.contains('simple') ? '1' : null);
      simpleLabel();
    });
  }

  /* --- grid overlay for development: open the page with #grid --- */
  if (location.hash === '#grid') root.classList.add('show-grid');

  /* --- mobile menu --- */
  var menuBtn = document.querySelector('.menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? L('Закрыть','Close') : L('Меню','Menu');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { mobileNav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = L('Меню','Menu'); }
    });
  }

  /* --- copy helper with fallback to text selection --- */
  function selectNode(node) {
    var range = document.createRange(); range.selectNodeContents(node);
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
  }
  function copy(text, node, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { selectNode(node); done(false); });
    } else { selectNode(node); done(false); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    btn.addEventListener('click', function () {
      var node = document.getElementById(btn.getAttribute('data-copy'));
      var label = btn.textContent;
      copy(node.textContent.trim(), node, function (ok) {
        btn.textContent = ok ? L('Скопировано','Copied') : L('Выделено','Selected');
        setTimeout(function () { btn.textContent = label; }, 1800);
      });
    });
  });

  /* --- service buttons preselect the brief --- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-brief-type]'), function (a) {
    a.addEventListener('click', function () {
      var want = a.getAttribute('data-brief-type');
      Array.prototype.forEach.call(document.querySelectorAll('input[name="type"]'), function (r) { r.checked = r.value === want; });
      if (window.briefSync) window.briefSync();
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-brief-scope]'), function (a) {
    a.addEventListener('click', function () {
      var want = a.getAttribute('data-brief-scope').split('|');
      Array.prototype.forEach.call(document.querySelectorAll('input[name="scope"]'), function (c) { c.checked = want.indexOf(c.value) > -1; });
      Array.prototype.forEach.call(document.querySelectorAll('input[name="type"]'), function (r) { r.checked = r.value === L('Другое','Other'); });
      if (window.briefSync) window.briefSync();
    });
  });

  /* --- brief: builds the request text; delivery is copy or e-mail.
         Later: replace sendRequest() with a Telegram bot or a form service. --- */
  var form = document.getElementById('brief-form');
  if (form) {
    var pkgField = document.getElementById('b-pkg-field');
    var isFlat = function () { var t = form.querySelector('input[name="type"]:checked'); return !!t && t.value === L('Квартира','Apartment'); };
    var scopeField = document.getElementById('b-scope-field');
    var briefKind = function () {
      if (isFlat()) return 'flat';
      var viz = Array.prototype.some.call(form.querySelectorAll('input[name="scope"]:checked'), function (c) { return c.value === L('Визуализации','Visualisations') || c.value === L('Анимация','Animation'); });
      var t = form.querySelector('input[name="type"]:checked');
      var other = !t || [L('Офис','Office'), L('Общественное пространство','Public space'), L('Другое','Other')].indexOf(t.value) > -1;
      return viz && other ? 'anim' : 'house';
    };
    window.briefSync = function () {
      if (pkgField) pkgField.hidden = !isFlat(); var pkgNote = document.getElementById('b-pkg-note'); if (pkgNote) pkgNote.hidden = !isFlat(); if (scopeField) scopeField.hidden = isFlat();
      var k = briefKind();
      Array.prototype.forEach.call(document.querySelectorAll('#b-brief-link a, #brief-full'), function (a) { a.href = a.getAttribute('href').replace(/t=\w+/, 't=' + k); });
    };
    Array.prototype.forEach.call(form.querySelectorAll('input[name="scope"]'), function (r) { r.addEventListener('change', window.briefSync); });
    Array.prototype.forEach.call(form.querySelectorAll('input[name="type"]'), function (r) { r.addEventListener('change', window.briefSync); });
    window.briefSync();
    var out = document.getElementById('brief-out');
    var after = document.getElementById('brief-after');
    var mail = document.getElementById('brief-mail');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      /* only what the visitor actually filled in, so the message stays short */
      var pick = function (n) { return (form.querySelector('input[name="' + n + '"]:checked') || {}).value || ''; };
      var line = function (label, v) { return v ? label + v : null; };
      var text = [
        L('Заявка с сайта aivanovarchitect.com','Request from aivanovarchitect.com'),
        L('Имя: ','Name: ') + f['name'].value,
        line(L('Контакт: ','Contact: '), (pick('messenger') + ' ' + f['contact'].value).trim()),
        line(L('Объект: ','Property: '), pick('type')),
        isFlat() ? line(L('Пакет: ','Package: '), pick('pkg')) : line(L('Что нужно: ','Needed: '), Array.prototype.map.call(form.querySelectorAll('input[name="scope"]:checked'), function (c) { return c.value; }).join(', ')),
        line(L('Площадь: ','Area: '), f['area'].value ? f['area'].value + L(' м²',' m²') : ''),
        line(L('Сроки: ','Timeline: '), pick('when')),
        line(L('Задача: ','Task: '), f['task'].value.trim()),
        '', L('Фото, планы и примеры пришлю следом.','I will send photos, plans and examples next.')
      ].filter(function (x) { return x !== null; }).join('\n');
      out.textContent = text;
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: L('form-submit','en-form-submit'), title: L('Заявка собрана','Request built'), event: true }); } catch (err) {}
      after.hidden = false;
      var wa = document.getElementById('brief-wa');
      if (wa) wa.href = 'https://wa.me/79175704682?text=' + encodeURIComponent(text);
      var tg = document.getElementById('brief-tg');
      if (tg) tg.href = 'https://t.me/Leonardick_on?text=' + encodeURIComponent(text);
      mail.href = 'mailto:alexeyivanovarchitect@gmail.com?subject=' + encodeURIComponent(L('Заявка на проект','Project request')) + '&body=' + encodeURIComponent(text);
      after.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
})();

/* --- full-screen viewer for photos and drawings --- */
(function () {
  var imgs = Array.prototype.filter.call(document.querySelectorAll('main figure img'), function (i) { return !i.closest('.index-row'); });
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lb'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<img class="lb-img" alt=""><p class="lb-cap label"></p>' +
    '<button class="lb-btn lb-close" type="button" aria-label="' + L('Закрыть','Close') + '">×</button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="' + L('Предыдущее','Previous') + '">‹</button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="' + L('Следующее','Next') + '">›</button>';
  document.body.appendChild(box);
  var big = box.querySelector('.lb-img'), cap = box.querySelector('.lb-cap'), cur = 0, last = null;
  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    var im = imgs[cur], fc = im.closest('figure').querySelector('figcaption');
    big.src = im.currentSrc || im.src; big.alt = im.alt;
    big.className = 'lb-img' + (im.closest('.drawing, .fit') ? ' lb-paper' : '');
    cap.textContent = fc ? fc.textContent : im.alt;
  }
  function open(i) { last = document.activeElement; show(i); box.hidden = false; document.documentElement.style.overflow = 'hidden'; box.querySelector('.lb-close').focus(); }
  function close() { box.hidden = true; document.documentElement.style.overflow = ''; if (last) last.focus(); }
  imgs.forEach(function (im, i) {
    im.style.cursor = 'zoom-in'; im.setAttribute('tabindex', '0');
    im.addEventListener('click', function () { open(i); });
    im.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
  box.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
  });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
})();

(function () {
  Array.prototype.forEach.call(document.querySelectorAll('[data-calc]'), function (box) {
    var inp = box.querySelector('input'), out = box.querySelector('[data-calc-out]'), out2 = box.querySelector('[data-calc-out2]'), out3 = box.querySelector('[data-calc-out3]'), rate3 = parseFloat(box.getAttribute('data-rate3')) || 0;
    var rate = parseFloat(box.getAttribute('data-rate')) || 10, rate2 = parseFloat(box.getAttribute('data-rate2')) || 0, en = box.getAttribute('data-lang') === 'en';
    function fmt(a, r) { var loc = VI_UI ? 'vi-VN' : en ? 'en-US' : 'ru-RU', sum = Math.round(a * r).toLocaleString(loc), rr = r.toLocaleString(loc); return a ? (VI_UI ? 'từ ' + sum + ' $' : en ? 'from $' + sum : 'от ' + sum + ' $') : (VI_UI ? 'từ ' + rr + ' $/m²' : en ? 'from $' + rr + '/m²' : 'от ' + rr + ' $/м²'); }
    var rub = 83;
    function rubTxt(a, r) { return a && !en ? '<span class="rub">≈ ' + (Math.round(a * r * rub / 100) * 100).toLocaleString('ru-RU') + ' ₽</span>' : ''; }
    function put(el, a, r) { if (el && r) el.innerHTML = fmt(a, r) + rubTxt(a, r); }
    function upd() {
      var a = Math.max(0, Math.round(parseFloat(inp.value) || 0));
      put(out, a, rate); put(out2, a, rate2); put(out3, a, rate3);
    }
    if (!en && window.fetch) fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(function (r) { return r.json(); }).then(function (d) { if (d && d.Valute && d.Valute.USD) { rub = d.Valute.USD.Value; upd(); } }).catch(function () {});
    inp.addEventListener('input', upd); upd();
  });
})();

/* --- package chosen on the service page prefills the brief --- */
(function () {
  var form = document.getElementById('brief-form'); if (!form) return;
  var m = /[?&]pkg=([^&#]+)/.exec(location.search); if (!m) return;
  var pkg = decodeURIComponent(m[1]), en = EN_UI || VI_UI;
  var t = form.querySelector('input[name="type"][value="' + L('Квартира', 'Apartment') + '"]'); if (t) t.checked = true;
  var r = form.querySelector('input[name="pkg"][value="' + pkg + '"]'); if (r) r.checked = true;
  if (window.briefSync) window.briefSync();
})();

/* package cards: tap or click highlights the card */
(function () {
  var cards = document.querySelectorAll('.pkg-card');
  cards.forEach(function (c) {
    c.addEventListener('click', function () {
      cards.forEach(function (o) { o.classList.toggle('is-active', o === c); });
    });
  });
})();

/* --- art catalogue filter: technique, country and year --- */
(function () {
  var grid = document.querySelector('[data-art]'); if (!grid) return;
  var tBtns = document.querySelectorAll('[data-art-filter]'), cBtns = document.querySelectorAll('[data-art-country]'), yBtns = document.querySelectorAll('[data-art-year]');
  var links = document.querySelectorAll('.art-places [data-country]');
  var type = 'all', country = 'all', year = 'all', empty = null;
  function apply() {
    var head = null, seen = false;
    Array.prototype.forEach.call(grid.children, function (li) {
      if (li.classList.contains('art-group')) { if (head) head.hidden = !seen; head = li; seen = false; return; }
      li.hidden = (type !== 'all' && li.getAttribute('data-type') !== type) || (country !== 'all' && li.getAttribute('data-country') !== country) || (year !== 'all' && li.getAttribute('data-year') !== year);
      if (!li.hidden) seen = true;
    });
    if (head) head.hidden = !seen;
    var any = Array.prototype.some.call(grid.children, function (li) { return li.classList.contains('art-card') && !li.hidden; });
    if (!empty) {
      empty = document.createElement('p'); empty.className = 'muted art-empty';
      empty.textContent = VI_UI ? V('No works in this combination yet. Try another technique, country or year.') : /^en/.test(document.documentElement.lang) ? 'No works in this combination yet. Try another technique, country or year.' : 'Таких работ пока нет. Выберите другую технику, страну или год.';
      grid.parentNode.insertBefore(empty, grid.nextSibling);
    }
    empty.hidden = any;
    Array.prototype.forEach.call(links, function (a) {
      var g = document.getElementById(a.getAttribute('href').slice(1));
      a.hidden = !g || g.hidden;
    });
  }
  function bind(btns, attr, set) {
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        set(b.getAttribute(attr));
        Array.prototype.forEach.call(btns, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        apply();
      });
    });
  }
  bind(tBtns, 'data-art-filter', function (v) { type = v; });
  bind(cBtns, 'data-art-country', function (v) { country = v; });
  bind(yBtns, 'data-art-year', function (v) { year = v; });
})();

/* --- art: ruble prices by the Central Bank of Russia rate --- */
(function () {
  var spans = document.querySelectorAll('[data-usd]'); if (!spans.length || !window.fetch) return;
  fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(function (r) { return r.json(); }).then(function (d) {
    var rate = d && d.Valute && d.Valute.USD && d.Valute.USD.Value; if (!rate) return;
    Array.prototype.forEach.call(spans, function (s) {
      var v = Math.round(parseFloat(s.getAttribute('data-usd')) * rate / 100) * 100;
      s.textContent = '≈ ' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
    });
    var dt = new Date(d.Date), el = document.querySelector('[data-rub-date]');
    if (el && !isNaN(dt)) el.textContent = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'][dt.getMonth()] + ' ' + dt.getFullYear();
  }).catch(function () {});
})();

/* --- art: keep the sketchbook badge on the drawing's own bottom right corner --- */
(function () {
  var badges = document.querySelectorAll('.art-sb-badge'); if (!badges.length) return;
  function place() {
    Array.prototype.forEach.call(badges, function (b) {
      var img = b.parentNode.querySelector('img'); if (!img || !img.naturalWidth) return;
      var bw = img.clientWidth, bh = img.clientHeight, r = img.naturalWidth / img.naturalHeight;
      var w = Math.min(bw, bh * r), h = Math.min(bh, bw / r);
      b.style.right = (bw - w + 8) + 'px'; b.style.bottom = '8px';
    });
  }
  Array.prototype.forEach.call(badges, function (b) { var i = b.parentNode.querySelector('img'); if (i) i.addEventListener('load', place); });
  window.addEventListener('resize', place); place();
})();

/* --- video viewer: open any site video full screen and page through the rest (arrows, keys, swipe) --- */
(function () {
  var en = EN_UI || VI_UI;
  var T = en ? { close: 'Close', prev: 'Previous video', next: 'Next video', full: 'Full screen', open: 'Watch full screen and browse all videos', hint: 'Swipe or use ← → to see the next video', cta: 'Discuss a similar project', brief: '/en/index.html#brief', nextIn: 'Next', cancel: 'Cancel', q: 'Video quality', sound: '🔊 Turn sound on' }
             : { close: 'Закрыть', prev: 'Предыдущее видео', next: 'Следующее видео', full: 'На весь экран', open: 'Смотреть на весь экран и листать все видео', hint: 'Листайте пальцем или стрелками ← →', cta: 'Обсудить похожий проект', brief: '/index.html#brief', nextIn: 'Дальше', cancel: 'Отмена', q: 'Качество видео', sound: '🔊 Включить звук' };
  if (VI_UI) { for (var k in T) if (T.hasOwnProperty(k)) T[k] = V(T[k]); T.brief = '/vi/index.html#brief'; }
  var GROUPS = [
    [['interior-concepts', 'Варианты интерьера кухни-столовой', 'Interior design options'],
     ['lebedev', 'Open-Space Cell, малые формы для Студии Артемия Лебедева', 'Open-Space Cell, small forms for Art. Lebedev Studio'],
     ['manezh', 'Манеж', 'Manezh'],
     ['butovsky', '1-й Бутовский', 'First Butovsky'],
     ['mountain-2', 'Mountain House', 'Mountain House'],
     ['mountain-1', 'Mountain House, вертикальное видео', 'Mountain House, vertical video']],
    [['sketch-1', 'Скетчбук, видео 1', 'Sketchbook, video 1'], ['sketch-2', 'Скетчбук, видео 2', 'Sketchbook, video 2'],
     ['sketch-3', 'Скетчбук, видео 3', 'Sketchbook, video 3'], ['sketch-4a', 'Скетчбук, видео 4', 'Sketchbook, video 4'],
     ['sketch-4b', 'Скетчбук, видео 5', 'Sketchbook, video 5'], ['sketch-5', 'Скетчбук, видео 6', 'Sketchbook, video 6'],
     ['sketch-6', 'Скетчбук, видео 7', 'Sketchbook, video 7'], ['sketch-7', 'Скетчбук, видео 8', 'Sketchbook, video 8']]
  ];
  // 4K copies exist for these; large screens (2560 px and more, counting pixel density) get them, phones keep 1080p
  var HQ = { 'lebedev': 1 };
  var BASE = { 'lebedev': '/assets/video/' };
  function big() { var d = window.devicePixelRatio || 1, c = navigator.connection; if (c && c.saveData) return false; return Math.max(screen.width, screen.height) * d >= 2560; }
  var qPref = null; try { qPref = localStorage.getItem('vv-q'); } catch (e) {}
  function want4k() { return qPref ? qPref === '4k' : big(); }
  function file(name, inline) { return (BASE[name] || '/video/') + name + (HQ[name] && (inline ? big() : want4k()) ? '-4k' : '') + '.mp4'; }
  function nameOf(src) { var m = /\/video\/([\w-]+?)(?:-4k)?\.mp4/.exec(src || ''); return m ? m[1] : null; }
  function find(name) { for (var g = 0; g < GROUPS.length; g++) for (var k = 0; k < GROUPS[g].length; k++) if (GROUPS[g][k][0] === name) return [g, k]; return null; }

  var box, vid, ttl, cnt, list, idx, last;
  function build() {
    box = document.createElement('div'); box.className = 'vv'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.hidden = true;
    box.innerHTML = '<div class="vv-top"><span class="vv-title"></span><span class="vv-count num"></span>' +
      '<button class="vv-btn vv-q" type="button" aria-label="' + T.q + '" title="' + T.q + '" hidden></button>' +
      '<button class="vv-btn vv-full" type="button" aria-label="' + T.full + '" title="' + T.full + '">⤢</button>' +
      '<button class="vv-btn vv-x" type="button" aria-label="' + T.close + '" title="' + T.close + '">×</button></div>' +
      '<video class="vv-video" controls playsinline preload="auto"></video>' +
      '<button class="vv-nav vv-prev" type="button" aria-label="' + T.prev + '">‹</button>' +
      '<button class="vv-nav vv-next" type="button" aria-label="' + T.next + '">›</button>' +
      '<div class="vv-bottom"><div class="vv-strip" role="tablist"></div><a class="vv-cta" href="' + T.brief + '">' + T.cta + '</a></div>' +
      '<button type="button" class="vv-sound" hidden>' + T.sound + '</button>' +
      '<p class="vv-hint">' + T.hint + '</p>' +
      '<div class="vv-next-in" hidden><span class="vv-next-txt"></span> <button type="button" class="vv-cancel">' + T.cancel + '</button></div>';
    document.body.appendChild(box);
    vid = box.querySelector('video'); ttl = box.querySelector('.vv-title'); cnt = box.querySelector('.vv-count');
    box.querySelector('.vv-cta').addEventListener('click', function () { gc('video-cta/' + list[idx][0]); close(); });
    box.querySelector('.vv-x').addEventListener('click', close);
    box.querySelector('.vv-prev').addEventListener('click', function () { go(-1); });
    box.querySelector('.vv-next').addEventListener('click', function () { go(1); });
    box.querySelector('.vv-full').addEventListener('click', toggleFull);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    vid.addEventListener('ended', function () { mark(100); if (idx < list.length - 1) countdown(); });
    vid.addEventListener('timeupdate', function () { if (vid.duration > 0) { var pc = vid.currentTime / vid.duration * 100; if (pc >= 25) mark(25); if (pc >= 50) mark(50); if (pc >= 75) mark(75); } });
    box.querySelector('.vv-cancel').addEventListener('click', stopCount);
    var sb = box.querySelector('.vv-sound');
    sb.addEventListener('click', function () { vid.muted = false; sb.hidden = true; var q = vid.play(); if (q && q.catch) q.catch(function () {}); });
    vid.addEventListener('volumechange', function () { if (!vid.muted) sb.hidden = true; });
    var mq = window.matchMedia('(orientation: landscape) and (pointer: coarse)');
    var onRot = function () { if (box.hidden || !mq.matches || vid.paused) return; var d = document; if (d.fullscreenElement || d.webkitFullscreenElement) return; enterFull(); };
    if (mq.addEventListener) mq.addEventListener('change', onRot); else if (mq.addListener) mq.addListener(onRot);
    box.querySelector('.vv-q').addEventListener('click', function () {
      qPref = /-4k\.mp4/.test(vid.currentSrc || vid.src) ? 'hd' : '4k'; try { localStorage.setItem('vv-q', qPref); } catch (e) {}
      var t = vid.currentTime || 0, wasPaused = vid.paused; show(t, wasPaused);
    });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape' && !document.fullscreenElement) close();
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var x0 = null, y0 = 0;
    box.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && t.clientY < window.innerHeight - 70) go(dx < 0 ? 1 : -1);
      else if (dy > 110 && dy > Math.abs(dx) * 1.5 && y0 < window.innerHeight * 0.6) close();
    }, { passive: true });
  }
  function gc(path) { if (window.goatcounter && goatcounter.count) try { goatcounter.count({ path: path, title: path, event: true }); } catch (e) {} }
  var seen = {};
  var timer = null;
  var ctaOn = false;
  function showCta() { ctaOn = true; if (box) box.querySelector('.vv-cta').hidden = list !== GROUPS[0]; }
  function mark(p) { if (p >= 75 && !ctaOn) showCta(); var k = list[idx][0] + '/' + p; if (seen[k]) return; seen[k] = 1; gc('video-watch/' + k); }
  function stopCount() { if (timer) clearInterval(timer); timer = null; box.querySelector('.vv-next-in').hidden = true; }
  function countdown() {
    stopCount(); var n = 3, el = box.querySelector('.vv-next-in'), tx = box.querySelector('.vv-next-txt');
    var nx = (VI_UI ? V(list[idx + 1][2]) : list[idx + 1][en ? 2 : 1]);
    function tick() { tx.textContent = T.nextIn + ': ' + nx + ' · ' + n; if (n-- <= 0) { stopCount(); go(1); } }
    el.hidden = false; tick(); timer = setInterval(tick, 1000);
  }
  function lockLandscape(on) {
    try {
      var o = screen.orientation; if (!o) return;
      if (on && vid.videoWidth > vid.videoHeight && window.matchMedia('(pointer: coarse)').matches) { var q = o.lock('landscape'); if (q && q.catch) q.catch(function () {}); }
      else if (!on && o.unlock) o.unlock();
    } catch (e) {}
  }
  document.addEventListener('fullscreenchange', function () { if (box) lockLandscape(!!document.fullscreenElement); });
  function videoFull() { if (vid.webkitEnterFullscreen) try { vid.webkitEnterFullscreen(); } catch (e) {} }
  function enterFull() {
    var d = document, ok = d.fullscreenEnabled || d.webkitFullscreenEnabled, r = box.requestFullscreen || box.webkitRequestFullscreen;
    if (!ok || !r) { videoFull(); return; }
    try { var q = r.call(box); if (q && q.catch) q.catch(videoFull); } catch (e) { videoFull(); }
  }
  function toggleFull() {
    var d = document, fe = d.fullscreenElement || d.webkitFullscreenElement;
    if (fe) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    enterFull();
  }
  function show(t, keepPaused) {
    var it = list[idx]; stopCount(); if (!vid.muted) box.querySelector('.vv-sound').hidden = true;
    var qb = box.querySelector('.vv-q'); qb.hidden = !HQ[it[0]]; qb.textContent = want4k() ? '4K' : 'HD';
    ttl.textContent = (VI_UI ? V(it[2]) : it[en ? 2 : 1]); cnt.textContent = (idx + 1) + ' / ' + list.length;
    box.querySelector('.vv-prev').hidden = idx === 0; box.querySelector('.vv-next').hidden = idx === list.length - 1;
    vid.poster = '/assets/video/' + it[0] + '-poster.jpg';
    vid.src = file(it[0]) + (t ? '#t=' + t : '');
    vid.addEventListener('loadedmetadata', function f() {
      vid.removeEventListener('loadedmetadata', f); if (t) { try { vid.currentTime = t; } catch (e) {} }
      if (keepPaused) return;
      var q = vid.play(); if (q && q.catch) q.catch(function () { vid.muted = true; box.querySelector('.vv-sound').hidden = false; var q2 = vid.play(); if (q2 && q2.catch) q2.catch(function () {}); });
    });
    box.querySelector('.vv-cta').hidden = !ctaOn || list !== GROUPS[0];
    var strip = box.querySelector('.vv-strip');
    if (strip.getAttribute('data-g') !== String(GROUPS.indexOf(list))) {
      strip.setAttribute('data-g', String(GROUPS.indexOf(list))); strip.innerHTML = '';
      list.forEach(function (x, k) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'vv-thumb'; b.setAttribute('role', 'tab'); b.title = (VI_UI ? V(x[2]) : x[en ? 2 : 1]); b.setAttribute('aria-label', (VI_UI ? V(x[2]) : x[en ? 2 : 1]));
        b.style.backgroundImage = 'url(/assets/video/' + x[0] + '-poster.jpg)';
        b.addEventListener('click', function () { if (k !== idx) { vid.pause(); idx = k; show(0); } });
        strip.appendChild(b);
      });
    }
    Array.prototype.forEach.call(strip.children, function (b, k) { b.classList.toggle('on', k === idx); b.setAttribute('aria-selected', k === idx ? 'true' : 'false'); if (k === idx && b.scrollIntoView) try { b.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} });
    if (list[idx + 1]) { var pre = new Image(); pre.src = '/assets/video/' + list[idx + 1][0] + '-poster.jpg'; }
    try { history.replaceState(null, '', location.pathname + location.search + '#video=' + it[0]); } catch (e) {}
    gc('video-open/' + it[0]);
  }
  function go(d) { var n = idx + d; if (n < 0 || n >= list.length) return; vid.pause(); idx = n; box.classList.add('vv-used'); show(0); }
  function open(src, t, from) {
    var pos = find(nameOf(src)); if (!pos) return false;
    if (!box) build();
    last = from || null; list = GROUPS[pos[0]]; idx = pos[1];
    box.hidden = false; document.body.style.overflow = 'hidden';
    show(t || 0); box.querySelector('.vv-x').focus();
    return true;
  }
  function close() {
    if (!box || box.hidden) return;
    var d = document; if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    stopCount(); vid.pause(); vid.removeAttribute('src'); vid.load(); box.hidden = true; document.body.style.overflow = '';
    if (/^#video=/.test(location.hash)) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (last) last.focus();
  }
  // art: sketchbook links open at the moment of the work
  Array.prototype.forEach.call(document.querySelectorAll('[data-sb]'), function (a) {
    a.addEventListener('click', function (e) { if (open(a.getAttribute('data-sb'), parseFloat(a.getAttribute('data-t')) || 0, a)) e.preventDefault(); });
  });
  // inline videos: a full screen button that opens the viewer, the browser's own full screen is replaced by it
  Array.prototype.forEach.call(document.querySelectorAll('video[src^="/video/"], video[src^="/assets/video/"]'), function (v) {
    if (v.closest('.vv') || !find(nameOf(v.getAttribute('src')))) return;
    v.setAttribute('controlslist', 'nofullscreen');
    var nm = nameOf(v.getAttribute('src')); if (HQ[nm] && big()) v.setAttribute('src', file(nm, true));
    var wrap = document.createElement('div'); wrap.className = 'vv-wrap';
    if (/margin-inline/.test(v.getAttribute('style') || '')) { wrap.style.width = 'fit-content'; wrap.style.maxWidth = '100%'; wrap.style.marginInline = 'auto'; }
    v.parentNode.insertBefore(wrap, v); wrap.appendChild(v);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'vv-open'; b.setAttribute('aria-label', T.open); b.title = T.open; b.textContent = '⤢';
    wrap.appendChild(b);
    b.addEventListener('click', function () { var t = v.currentTime || 0; v.pause(); open(v.getAttribute('src'), t, b); });
  });
  // a shared link like page#video=manezh opens that video in the viewer
  // "Watch all videos": opens the viewer at the first project video, the strip shows the rest
  Array.prototype.forEach.call(document.querySelectorAll('[data-vv-all]'), function (b) {
    var pos = find(b.getAttribute('data-vv-all')); if (!pos) return;
    b.appendChild(document.createTextNode(' · ' + GROUPS[pos[0]].length));
    b.addEventListener('click', function () { open('/video/' + b.getAttribute('data-vv-all') + '.mp4', 0, b); });
  });
  function fromHash() { var mm = /^#video=([\w-]+)$/.exec(location.hash); if (mm && find(mm[1]) && (!box || box.hidden)) open('/video/' + mm[1] + '.mp4', 0, null); }
  fromHash(); window.addEventListener('hashchange', fromHash);
})();

/* Keep anchor jumps (index.html#brief) on target while images above load (Instagram in-app browser) */
(function () {
  var id = decodeURIComponent((location.hash || '').slice(1));
  if (!id || id === 'grid') return;
  var el = document.getElementById(id); if (!el) return;
  var stop = false, t0 = Date.now();
  ['wheel', 'touchstart', 'keydown'].forEach(function (e) { window.addEventListener(e, function () { stop = true; }, { passive: true, once: true }); });
  function fix() { if (stop || Date.now() - t0 > 6000) return; var top = el.getBoundingClientRect().top; var off = parseFloat(getComputedStyle(el).scrollMarginTop) || 0; if (Math.abs(top - off) > 4) el.scrollIntoView({ block: 'start' }); }
  [100, 400, 900, 1600, 2600, 4000].forEach(function (ms) { setTimeout(fix, ms); });
  window.addEventListener('load', fix);
  document.querySelectorAll('img').forEach(function (i) { if (!i.complete) i.addEventListener('load', fix, { once: true }); });
})();

/* 2-minute form -> "Tell me more": carry the answers to the brief page */
(function () {
  var links = document.querySelectorAll('#b-brief-link a, #brief-full'); if (!links.length) return;
  Array.prototype.forEach.call(links, function (a) { a.addEventListener('click', function () {
    var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var m = document.querySelector('#brief-form input[name="messenger"]:checked');
    var c = function (n) { var r = document.querySelector('#brief-form input[name="' + n + '"]:checked'); return r ? r.value : ''; };
    var sc = Array.prototype.map.call(document.querySelectorAll('#brief-form input[name="scope"]:checked'), function (x) { return x.value; });
    try { sessionStorage.setItem('briefCarry', JSON.stringify({ name: v('b-name'), contact: v('b-contact'), area: v('b-area'), task: v('b-task'), msg: m ? m.value : '', type: c('type'), pkg: c('pkg'), scope: sc, when: c('when') })); } catch (e) {}
  }); });
})();

/* after the request is built, the "Tell me more" button below replaces the link above */
(function () {
  var f = document.getElementById('brief-form'), l = document.getElementById('b-brief-link'), a = document.getElementById('brief-after');
  if (!f || !l || !a) return;
  f.addEventListener('submit', function () { setTimeout(function () { if (!a.hidden) l.hidden = true; }, 0); });
})();

/* Same-page links (#brief, menu): jump straight to the section and keep it there while images above load */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    var u; try { u = new URL(a.href, location.href); } catch (err) { return; }
    var same = function (x) { return x.replace(/index\.html$/, ''); };
    if (u.origin !== location.origin || same(u.pathname) !== same(location.pathname)) return;
    var id = decodeURIComponent(u.hash.slice(1)); if (!id || id === 'grid') return;
    var el = document.getElementById(id); if (!el) return;
    e.preventDefault();
    if (history.pushState) history.pushState(null, '', '#' + id);
    var stop = false, t0 = Date.now();
    var off = function () { stop = true; };
    ['wheel', 'touchstart', 'keydown'].forEach(function (n) { window.addEventListener(n, off, { passive: true, once: true }); });
    function fix() { if (stop || Date.now() - t0 > 5000) return; var m = parseFloat(getComputedStyle(el).scrollMarginTop) || 0; var top = el.getBoundingClientRect().top; if (Math.abs(top - m) > 4) el.scrollIntoView({ block: 'start' }); }
    fix(); [150, 500, 1000, 1800, 3000].forEach(function (ms) { setTimeout(fix, ms); });
  });
})();

/* art catalogue: count clicks on the buy buttons (Telegram, WhatsApp, email) with the work number */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.art-card .actions a[href]');
  if (!a || !window.goatcounter || !window.goatcounter.count) return;
  var card = a.closest('.art-card'), cap = card.querySelector('figcaption');
  var m = cap && cap.textContent.match(/(?:№|No\.|Số)\s*(\d+)/);
  var h = a.getAttribute('href'), ch = /t\.me\//.test(h) ? 'telegram' : /wa\.me\//.test(h) ? 'whatsapp' : /^mailto:/.test(h) ? 'email' : 'other';
  var t = card.querySelector('.art-title');
  try { window.goatcounter.count({ path: (EN_UI ? 'en-' : VI_UI ? 'vi-' : '') + 'art-buy/' + (m ? m[1] : '0') + '/' + ch, title: t ? t.textContent.trim() : 'art-buy', event: true }); } catch (err) {}
});

/* art: a place link next to the route map clears the catalogue filters if they hide that place */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.route-places a[href^="#place-"]');
  if (!a) return;
  var g = document.getElementById(a.getAttribute('href').slice(1));
  if (g && g.hidden) ['data-art-filter', 'data-art-country', 'data-art-year'].forEach(function (k) { var b = document.querySelector('[' + k + '="all"]'); if (b) b.click(); });
});
