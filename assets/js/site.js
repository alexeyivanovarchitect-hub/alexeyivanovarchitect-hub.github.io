/* language helper: <html lang="en"> gets English UI strings, <html lang="vi"> Vietnamese (looked up by the English string) */
var EN_UI = document.documentElement.lang === 'en';
var VI_UI = document.documentElement.lang === 'vi';
var VI_T = { 'Best by country': 'Tác phẩm tiêu biểu theo quốc gia',"Link to":"Liên kết tới","All of “":"Toàn bộ “","What to share":"Chia sẻ gì","Home":"Trang chủ","Apartment design, prices and examples":"Thiết kế căn hộ, giá và ví dụ","Mountain House · country house": "Mountain House · nhà nghỉ ngoại ô", "Open-Space Cell · small architectural forms": "Open-Space Cell · kiến trúc nhỏ", "Mountain House · country house, Ninh Binh": "Mountain House · nhà nghỉ ngoại ô, Ninh Bình", "LEVEL GROUP · mixed-use complex": "LEVEL GROUP · tổ hợp đa năng", "Divnoye · residential quarter, facades": "Divnoye · khu dân cư, mặt tiền", "First Butovsky · residential neighbourhood": "First Butovsky · tiểu khu dân cư", "Sminex · residential neighbourhood": "Sminex · tiểu khu dân cư", "About the project →": "Về dự án →", "Open-Space Cell · Art. Lebedev Studio": "Open-Space Cell · Studio Artemy Lebedev", "“Apple” meeting pods · Alfa-Bank": "Phòng họp “Táo” · Alfa-Bank", "Mountain House · Ninh Binh": "Mountain House · Ninh Bình", "Manezh · sports complex": "Manezh · khu liên hợp thể thao", "LEVEL GROUP mixed-use complex": "Tổ hợp đa năng LEVEL GROUP", "Beskudnikovsky Boulevard, 3 · housing": "Đại lộ Beskudnikovsky, 3 · nhà ở", "Beskudnikovsky Boulevard, 3 · built in 2017": "Đại lộ Beskudnikovsky, 3 · xây xong năm 2017", "Beskudnikovsky Boulevard, 5 · housing": "Đại lộ Beskudnikovsky, 5 · nhà ở", "Dmitrovskoye Highway, 70 · housing": "Đường cao tốc Dmitrovskoye, 70 · nhà ở", "Metallurgov Street, 56 · housing": "Phố Metallurgov, 56 · nhà ở", "Metallurgov Street, 56 · built in 2024": "Phố Metallurgov, 56 · xây xong năm 2024", "Divnoye · pilot quarter": "Divnoye · khu phố thí điểm", "Art. Quarter · modular quarter": "Art. Quarter · khu phố mô-đun", "First Butovsky · neighbourhood": "First Butovsky · tiểu khu", "Sminex neighbourhood": "Tiểu khu cho Sminex", "Sheet 1. General data and set contents": "Bản vẽ 1. Thông tin chung và danh mục hồ sơ", "Sheet 2. Partitions plan": "Bản vẽ 2. Mặt bằng vách ngăn mới", "Sheet 3. Wall finishes": "Bản vẽ 3. Hoàn thiện tường", "Sheet 5. Floor plan": "Bản vẽ 5. Mặt bằng sàn", "Sheet 7. Heating layout": "Bản vẽ 7. Mặt bằng bố trí sưởi", "Sheet 9. Furniture layout": "Bản vẽ 9. Mặt bằng bố trí nội thất", "Sheet 12. Sockets and power outlets": "Bản vẽ 12. Vị trí ổ cắm và đầu chờ điện", "Sheet 14. Elevations of the hall, kitchen and living room": "Bản vẽ 14. Mặt đứng sảnh, bếp và phòng khách", "Sheet 21. Section 1-1": "Bản vẽ 21. Mặt cắt 1-1", "Sheet 24. Kitchen visualisation": "Bản vẽ 24. Phối cảnh bếp", "Sheet 25. Living-bedroom visualisation": "Bản vẽ 25. Phối cảnh phòng khách kiêm phòng ngủ", "Sheet 26. Kids room visualisation": "Bản vẽ 26. Phối cảnh phòng trẻ em", "Sheet 27. Loggia visualisation": "Bản vẽ 27. Phối cảnh lô gia", "Apartment 61 · kitchen moodboard": "Căn hộ 61 · moodboard bếp", "Apartment 61 · kids’ room materials": "Căn hộ 61 · chọn vật liệu phòng trẻ em", "Apartment 61 · project visualisation": "Căn hộ 61 · hình ảnh từ dự án", "Apartment 61 · living-bedroom option": "Căn hộ 61 · phương án phòng khách kiêm phòng ngủ", "Apartment 61 · kitchen, option 1": "Căn hộ 61 · bếp, phương án 1", "Apartment 61 · kitchen, option 2": "Căn hộ 61 · bếp, phương án 2", "Apartment 61 · kitchen, option 3": "Căn hộ 61 · bếp, phương án 3", "Hoi An, Vietnam. Works 1 to 15": "Hội An, Việt Nam. Tác phẩm 1 đến 15", "Saigon, Dalat, Mui Ne, Ninh Binh, Vietnam. Works 35 to 46": "Sài Gòn, Đà Lạt, Mũi Né, Ninh Bình, Việt Nam. Tác phẩm 35 đến 46", "Thailand, Laos, Vietnam and Bali": "Thái Lan, Lào, Việt Nam và Bali", "Pocket sketchbook. Hoi An, Hue, Ninh Binh, Tam Coc. Part 1": "Sổ ký họa bỏ túi. Hội An, Huế, Ninh Bình, Tam Cốc. Phần 1", "Pocket sketchbook. Hoi An, Hue, Ninh Binh, Tam Coc. Part 2": "Sổ ký họa bỏ túi. Hội An, Huế, Ninh Bình, Tam Cốc. Phần 2", "Bali, Indonesia. Oil on canvas": "Bali, Indonesia. Sơn dầu trên toan", "Sketchbook. Bali, Gili, Chiang Mai, Thailand. 2024": "Sổ ký họa. Bali, Gili, Chiang Mai, Thái Lan. 2024", "Sketchbook. Tam Coc, Hanoi, Vietnam. 2025": "Sổ ký họa. Tam Cốc, Hà Nội, Việt Nam. 2025", "Play": "Xem", "Tap a dot to jump to that city’s drawings": "Chạm vào một điểm để xem tranh của thành phố đó", "no drawings yet": "chưa có tranh", "See drawings": "Xem tranh", "No drawings from here yet": "Chưa có tranh từ nơi này", "By country": "Theo quốc gia", "Route order": "Theo lộ trình", "Share": "Chia sẻ", "Aleksei Ivanov": "Aleksei Ivanov", "architecture, design, drawings": "kiến trúc, thiết kế, tranh vẽ", "Point your phone camera": "Hướng camera điện thoại vào mã", "Send": "Gửi", "Copy link": "Sao chép liên kết", "Link copied": "Đã sao chép liên kết", "Save QR": "Lưu mã QR", "Theme: dark": "Giao diện: tối", "Theme: light": "Giao diện: sáng", "Theme: system": "Giao diện: theo hệ thống", "Simplified mode: ": "Chế độ đơn giản: ", "on": "bật", "off": "tắt", "Close": "Đóng", "Menu": "Menu", "Copied": "Đã sao chép", "Selected": "Đã chọn", "Other": "Khác", "Apartment": "Căn hộ", "Visualisations": "Phối cảnh 3D", "Animation": "Phim kiến trúc", "Office": "Văn phòng", "Public space": "Không gian công cộng", "Request from aivanovarchitect.com": "Yêu cầu từ aivanovarchitect.com", "Name: ": "Tên: ", "Contact: ": "Liên hệ: ", "Property: ": "Công trình: ", "Package: ": "Gói: ", "Needed: ": "Cần gì: ", "Area: ": "Diện tích: ", " m²": " m²", "Timeline: ": "Thời hạn: ", "Task: ": "Nhiệm vụ: ", "I will send photos, plans and examples next.": "Tôi sẽ gửi ảnh, mặt bằng và ví dụ sau.", "Request built": "Đã tạo yêu cầu", "Project request": "Yêu cầu dự án", "Previous": "Trước", "Next": "Tiếp", "Previous video": "Video trước", "Next video": "Video tiếp theo", "Full screen": "Toàn màn hình", "Watch full screen and browse all videos": "Xem toàn màn hình và lướt tất cả video", "Swipe or use ← → to see the next video": "Vuốt hoặc dùng ← → để xem video tiếp theo", "Discuss a similar project": "Thảo luận dự án tương tự", "Cancel": "Hủy", "Video quality": "Chất lượng video", "🔊 Turn sound on": "🔊 Bật âm thanh", "Interior design options": "Các phương án thiết kế nội thất", "Open-Space Cell, small forms for Art. Lebedev Studio": "Open-Space Cell, kiến trúc nhỏ cho Art. Lebedev Studio", "Manezh": "Manezh", "First Butovsky": "First Butovsky", "Mountain House, vertical video": "Mountain House, video dọc", "Sketchbook, video 1": "Sổ ký họa, video 1", "Sketchbook, video 2": "Sổ ký họa, video 2", "Sketchbook, video 3": "Sổ ký họa, video 3", "Sketchbook, video 4": "Sổ ký họa, video 4", "Sketchbook, video 5": "Sổ ký họa, video 5", "Sketchbook, video 6": "Sổ ký họa, video 6", "Sketchbook, video 7": "Sổ ký họa, video 7", "Sketchbook, video 8": "Sổ ký họa, video 8", "No works in this combination yet. Try another technique, country or year.": "Chưa có tác phẩm nào phù hợp. Hãy chọn kỹ thuật, quốc gia hoặc năm khác.", "Mountain House": "Mountain House", "en-": "vi-", ".": ",", "Brief built": "Đã tạo phiếu yêu cầu", "Request": "Yêu cầu", "Total ": "Tổng ", "DETAILS": "CHI TIẾT", "other": "khác", " of ": " / ", "Private house": "Nhà riêng", "Hotel": "Khách sạn", "Residential complex": "Khu nhà ở", "Restaurant or café": "Nhà hàng hoặc quán cà phê"};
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
  /* "Get a price" of the buildings service: nothing chosen in advance, the client picks the object */
  Array.prototype.forEach.call(document.querySelectorAll('[data-brief-none]'), function (a) {
    a.addEventListener('click', function () {
      Array.prototype.forEach.call(document.querySelectorAll('#brief-form input[name="type"]'), function (r) { r.checked = false; });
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
      // floors only for objects that can have several: house, hotel, residential complex (by the order of the type buttons)
      var fl = document.getElementById('b-floors-f'), tr = form.querySelectorAll('input[name="type"]');
      // floors for every object except an apartment alone
      var chk = Array.prototype.filter.call(tr, function (r) { return r.checked; });
      if (fl) fl.hidden = chk.length === 1 && (chk[0].dataset.k ? chk[0].dataset.k === 'flat' : chk[0] === tr[0]);
      if (pkgField) pkgField.hidden = !isFlat(); var pkgNote = document.getElementById('b-pkg-note'); if (pkgNote) pkgNote.hidden = !isFlat(); if (scopeField) scopeField.hidden = isFlat(); var scopeNote = document.getElementById('b-scope-note'); if (scopeNote) scopeNote.hidden = isFlat();
      if (window.conceptSync) window.conceptSync();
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
        line(L('Объект: ','Property: '), Array.prototype.map.call(form.querySelectorAll('input[name="type"]:checked'), function (c) { return c.value; }).join(', ')),
        isFlat() ? line(L('Пакет: ','Package: '), pick('pkg')) : line(L('Что нужно: ','Needed: '), Array.prototype.map.call(form.querySelectorAll('input[name="scope"]:checked'), function (c) { return c.value; }).join(', ')),
        line(L('Площадь: ','Area: '), f['area'].value ? f['area'].value + L(' м²',' m²') : ''),
        f['floors'] && !document.getElementById('b-floors-f').hidden ? line(L('Этажность: ','Floors: '), f['floors'].value.trim()) : null,
        window.conceptLine ? window.conceptLine() : null,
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
  var imgs = Array.prototype.filter.call(document.querySelectorAll('main figure img'), function (i) { return !i.closest('.index-row, .ex-strip, .hero-slides'); });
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
  function open(i) { last = document.activeElement; show(i); trackOpen(imgs[i]); box.hidden = false; document.documentElement.style.overflow = 'hidden'; box.querySelector('.lb-close').focus(); }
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
    function off(a) { return a >= 200 ? 0.9 : 1; } /* 10% off the whole area from 200 m² */
    function tot(a, r) { return Math.max(317, Math.round(a * r * off(a))); } /* minimum order, as in the terms */
    function low(a, r) { return a * r * off(a) < 317; }
    function fmt(a, r) { var loc = VI_UI ? 'vi-VN' : en ? 'en-US' : 'ru-RU', sum = tot(a, r).toLocaleString(loc), rr = r.toLocaleString(loc); return a ? (VI_UI ? 'từ ' + sum + ' $' : en ? 'from $' + sum : 'от ' + sum + ' $') : (VI_UI ? 'từ ' + rr + ' $/m²' : en ? 'from $' + rr + '/m²' : 'от ' + rr + ' $/м²'); }
    var rub = 83;
    function rubTxt(a, r) {
      if (!a) return '';
      var p = [];
      if (!en) p.push('≈ ' + (Math.round((low(a, r) ? 317 : a * r * off(a)) * rub / 100) * 100).toLocaleString('ru-RU') + ' ₽');
      if (low(a, r)) p.push(VI_UI ? 'đơn hàng tối thiểu' : en ? 'minimum order' : 'минимальный заказ');
      if (a >= 200) p.push(VI_UI ? 'đã giảm 10%' : en ? '10% discount included' : 'скидка 10% учтена');
      return p.length ? '<span class="rub">' + p.join(', ') + '</span>' : '';
    }
    function put(el, a, r) { if (el && r) el.innerHTML = fmt(a, r) + rubTxt(a, r); }
    function upd() {
      var a = Math.max(0, Math.round(parseFloat(inp.value) || 0));
      put(out, a, rate); put(out2, a, rate2); put(out3, a, rate3);
    }
    if (!en && window.fetch) fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(function (r) { return r.json(); }).then(function (d) { if (d && d.Valute && d.Valute.USD) { rub = d.Valute.USD.Value; upd(); } }).catch(function () {});
    inp.addEventListener('input', upd); upd();
  });
})();

/* --- pictures, video or both: price counter on the visualization page --- */
(function () {
  var box = document.querySelector('[data-viz-calc]'); if (!box) return;
  var D = function (k) { return parseFloat(box.getAttribute('data-' + k)); }, out = box.querySelector('[data-viz-out]'), note = box.querySelector('[data-viz-note]'), go = box.querySelector('[data-viz-order]'), n = document.getElementById('vz-n'), sec = document.getElementById('vz-sec'), rub = 83;
  var pick = function (k) { return box.querySelector('input[name="' + k + '"]:checked').value; };
  var int = function (el, a, b) { return Math.min(b, Math.max(a, Math.round(parseFloat(el.value) || 0))); };
  var T = function (ru, en, vi) { return VI_UI ? vi : EN_UI ? en : ru; };
  var usd = function (v) { return EN_UI ? '$' + v.toLocaleString('en-US') : v.toLocaleString(VI_UI ? 'vi-VN' : 'ru-RU') + ' $'; };
  var from = function (v) { return T('от ', 'from ', 'từ ') + usd(v); };
  function upd() {
    var w = pick('vz-what'), o = pick('vz-obj'), k = int(n, 1, 100), s = int(sec, 1, 600);
    Array.prototype.forEach.call(box.querySelectorAll('[data-for]'), function (e) { e.hidden = w !== 'both' && e.getAttribute('data-for') !== w; });
    var img = Math.round(D(o) + (k - 1) * D(o + '-next')), vid = Math.round(s * D('sec')), all = img + vid, sum = w === 'img' ? img : w === 'video' ? vid : Math.round(all * D('both'));
    out.innerHTML = from(sum) + (EN_UI || VI_UI ? '' : '<span class="rub">≈ ' + (Math.round(sum * rub / 100) * 100).toLocaleString('ru-RU') + ' ₽</span>');
    note.textContent = w === 'video' ? T('Точная цена зависит от сложности сцены и количества вариантов.', 'The final price depends on the complexity of the scene and the number of options.', 'Giá cuối cùng phụ thuộc vào độ phức tạp của cảnh và số phương án.')
      : w === 'both' ? T('По отдельности от ' + usd(all) + ', вместе дешевле на ' + usd(all - sum) + '.', 'Separately from ' + usd(all) + ', together you save ' + usd(all - sum) + '.', 'Đặt riêng từ ' + usd(all) + ', đặt cùng nhau tiết kiệm ' + usd(all - sum) + '.')
      : o === 'in' ? T('Первая картинка от ' + usd(D(o)) + ', следующие ракурсы той же комнаты от ' + usd(D(o + '-next')) + '.', 'First image from ' + usd(D(o)) + ', further views of the same room from ' + usd(D(o + '-next')) + '.', 'Ảnh đầu tiên từ ' + usd(D(o)) + ', các góc nhìn tiếp theo của cùng căn phòng từ ' + usd(D(o + '-next')) + '.')
      : T('Первая картинка от ' + usd(D(o)) + ', следующие ракурсы того же здания от ' + usd(D(o + '-next')) + '.', 'First image from ' + usd(D(o)) + ', further views of the same building from ' + usd(D(o + '-next')) + '.', 'Ảnh đầu tiên từ ' + usd(D(o)) + ', các góc nhìn tiếp theo của cùng tòa nhà từ ' + usd(D(o + '-next')) + '.');
    go.textContent = w === 'img' ? T('Заказать картинки →', 'Order images →', 'Đặt ảnh →') : w === 'video' ? T('Заказать видео →', 'Order a video →', 'Đặt video →') : T('Заказать картинки и видео →', 'Order images and video →', 'Đặt ảnh và video →');
    go.href = '../../index.html?viz=' + w + (w !== 'video' ? '&obj=' + o + '&n=' + k : '') + (w !== 'img' ? '&sec=' + s : '') + '&sum=' + sum + '#brief';
  }
  if (!EN_UI && !VI_UI && window.fetch) fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(function (r) { return r.json(); }).then(function (d) { if (d && d.Valute && d.Valute.USD) { rub = d.Valute.USD.Value; upd(); } }).catch(function () {});
  box.addEventListener('input', upd); box.addEventListener('change', upd); upd();
})();

/* --- the choice from the counter goes to the brief --- */
(function () {
  var form = document.getElementById('brief-form'), q = function (k) { var m = new RegExp('[?&]' + k + '=([^&#]+)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; };
  var w = q('viz'), T = function (ru, en, vi) { return VI_UI ? vi : EN_UI ? en : ru; }; if (!form || !w) return;
  function fill() {
    Array.prototype.forEach.call(form.querySelectorAll('input[name="type"]'), function (r) { r.checked = r.value === T('Другое', 'Other', 'Khác'); });
    Array.prototype.forEach.call(form.querySelectorAll('input[name="scope"]'), function (c) { c.checked = (w !== 'video' && c.value === T('Визуализации', 'Visualisations', 'Phối cảnh 3D')) || (w !== 'img' && c.value === T('Анимация', 'Animation', 'Phim kiến trúc')); });
    var out = q('obj') === 'out', k = parseInt(q('n'), 10) || 1, sc = parseInt(q('sec'), 10) || 30, sum = parseInt(q('sum'), 10), as = q('as'), p = [];
    if (w !== 'video') p.push(T((out ? 'экстерьер' : 'интерьер') + ', картинок ' + k, (out ? 'exterior' : 'interior') + ', images: ' + k, (out ? 'ngoại thất' : 'nội thất') + ', số ảnh: ' + k));
    if (w !== 'img') p.push(T('видео ' + sc + ' сек', 'video ' + sc + ' sec', 'video ' + sc + ' giây') + (as ? T(', как «' + as + '»', ', like “' + as + '”', ', như “' + as + '”') : ''));
    if (sum) p.push(T('от ' + sum + ' $', 'from $' + sum, 'từ ' + sum + ' $'));
    var t = document.getElementById('b-task'), s = p.join(', '); if (t && !t.value) t.value = s.charAt(0).toUpperCase() + s.slice(1);
    if (window.briefSync) window.briefSync();
  }
  fill(); window.addEventListener('pageshow', function (e) { if (!e.persisted) setTimeout(fill, 0); });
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
      if (li.classList.contains('art-intro')) { li.hidden = country !== 'all' && li.getAttribute('data-country') !== country; return; }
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
  var T = en ? { play: 'Play', close: 'Close', prev: 'Previous video', next: 'Next video', full: 'Full screen', open: 'Watch full screen and browse all videos', hint: 'Swipe or use ← → to see the next video', cta: 'Discuss a similar project', brief: '/en/index.html#brief', nextIn: 'Next', cancel: 'Cancel', proj: 'About the project →', q: 'Video quality', sound: '🔊 Turn sound on' }
             : { play: 'Смотреть', close: 'Закрыть', prev: 'Предыдущее видео', next: 'Следующее видео', full: 'На весь экран', open: 'Смотреть на весь экран и листать все видео', hint: 'Листайте пальцем или стрелками ← →', cta: 'Обсудить похожий проект', brief: '/index.html#brief', nextIn: 'Дальше', cancel: 'Отмена', proj: 'О проекте →', q: 'Качество видео', sound: '🔊 Включить звук' };
  if (VI_UI) { for (var k in T) if (T.hasOwnProperty(k)) T[k] = V(T[k]); T.brief = '/vi/index.html#brief'; }
  var GROUPS = [
    [['interior-concepts', 'Варианты интерьера кухни-столовой', 'Interior design options'],
     ['manezh', 'Манеж', 'Manezh'],
     ['lebedev', 'Open-Space Cell, малые формы для Студии Артемия Лебедева', 'Open-Space Cell, small forms for Art. Lebedev Studio'],
     ['mountain-2', 'Mountain House', 'Mountain House'],
     ['mountain-1', 'Mountain House, вертикальное видео', 'Mountain House, vertical video'],
     ['art-quarter', 'Арт. Квартал', 'Art. Quarter'],
     ['butovsky', '1-й Бутовский', 'First Butovsky']],
    [['sketch-1', 'Хойан, Вьетнам. Работы с 1 по 15', 'Hoi An, Vietnam. Works 1 to 15'], ['sketch-2', 'Сайгон, Далат, Муйне, Ниньбинь, Вьетнам. Работы с 35 по 46', 'Saigon, Dalat, Mui Ne, Ninh Binh, Vietnam. Works 35 to 46'],
     ['sketch-3', 'Таиланд, Лаос, Вьетнам и Бали', 'Thailand, Laos, Vietnam and Bali'], ['sketch-4a', 'Карманный скетчбук. Хойан, Хюэ, Ниньбинь, Тамкок. Часть 1', 'Pocket sketchbook. Hoi An, Hue, Ninh Binh, Tam Coc. Part 1'],
     ['sketch-4b', 'Карманный скетчбук. Хойан, Хюэ, Ниньбинь, Тамкок. Часть 2', 'Pocket sketchbook. Hoi An, Hue, Ninh Binh, Tam Coc. Part 2'], ['sketch-5', 'Бали, Индонезия. Масло, холст', 'Bali, Indonesia. Oil on canvas'],
     ['sketch-6', 'Скетчбук. Бали, Гили, Чиангмай, Таиланд. 2024', 'Sketchbook. Bali, Gili, Chiang Mai, Thailand. 2024'], ['sketch-7', 'Скетчбук. Тамкок, Ханой, Вьетнам. 2025', 'Sketchbook. Tam Coc, Hanoi, Vietnam. 2025']],
    [['soprovozhdenie', 'Авторское сопровождение', 'Design support']]
  ];
  // video list: what it is, what makes it special, who made it
  var NOTE = {
    ru: {
      "art-quarter": ["Арт. Квартал · модульный квартал", "Сады на крышах и мостики из дома в дом", "Архитектор Алексей Иванов"],
      "butovsky": ["1-й Бутовский · жилой микрорайон", "Дома ступенями поднимаются к башням", "Архитектор Алексей Иванов совместно с IQ Studio"],
      "mountain-2": ["Mountain House · загородный посёлок", "Деревянные дома у воды и причалы для яхт", "Архитектор Алексей Иванов"],
      "lebedev": ["Open-Space Cell · офис Студии Артемия Лебедева", "Деревянные ячейки для работы и встреч", "Архитектор Алексей Иванов совместно с ICUBE"],
      "manezh": ["Манеж · спортивный комплекс", "Корты для падел-тенниса и кафе с видом на игру", "Архитектор Алексей Иванов совместно с IQ Studio"],
      "interior-concepts": ["Квартира 61 · дизайн-проект квартиры", "Кухня-столовая в нескольких вариантах на выбор", "Архитектор Алексей Иванов"],
      "mountain-1": ["Mountain House · генплан посёлка", "От чертежа до дома у воды", "Архитектор Алексей Иванов"],
      "soprovozhdenie": ["Авторское сопровождение", "Вы присылаете видео, я сверяю с проектом стены, розетки и выводы воды", "Апартаменты 1461 · архитектор Алексей Иванов"] },
    en: {
      "art-quarter": ["Art. Quarter · modular quarter", "Rooftop gardens and bridges from house to house", "Architect Aleksei Ivanov"],
      "butovsky": ["First Butovsky · residential neighbourhood", "Buildings step up towards the towers", "Architect Aleksei Ivanov with IQ Studio"],
      "mountain-2": ["Mountain House · country village", "Timber houses by the water and piers for yachts", "Architect Aleksei Ivanov"],
      "lebedev": ["Open-Space Cell · Art. Lebedev Studio office", "Timber cells for work and meetings", "Architect Aleksei Ivanov with ICUBE"],
      "manezh": ["Manezh · sports complex", "Padel courts and a café overlooking the game", "Architect Aleksei Ivanov with IQ Studio"],
      "interior-concepts": ["Apartment 61 · apartment design project", "A kitchen-dining room in several options to choose from", "Architect Aleksei Ivanov"],
      "mountain-1": ["Mountain House · village masterplan", "From a drawing to a house by the water", "Architect Aleksei Ivanov"],
      "soprovozhdenie": ["Design support", "You send a video, I check walls, sockets and water outlets against the design", "Apartment 1461 · architect Aleksei Ivanov"] },
    vi: {
      "art-quarter": ["Art. Quarter · khu phố mô-đun", "Vườn trên mái và những cây cầu nối nhà với nhà", "Kiến trúc sư Aleksei Ivanov"],
      "butovsky": ["First Butovsky · khu dân cư", "Các tòa nhà cao dần theo bậc về phía các tòa tháp", "Kiến trúc sư Aleksei Ivanov cùng IQ Studio"],
      "mountain-2": ["Mountain House · làng nghỉ dưỡng", "Nhà gỗ bên mặt nước và bến du thuyền", "Kiến trúc sư Aleksei Ivanov"],
      "lebedev": ["Open-Space Cell · văn phòng Art. Lebedev Studio", "Khoang gỗ để làm việc và họp", "Kiến trúc sư Aleksei Ivanov cùng ICUBE"],
      "manezh": ["Manezh · khu phức hợp thể thao", "Sân padel và quán cà phê nhìn ra trận đấu", "Kiến trúc sư Aleksei Ivanov cùng IQ Studio"],
      "interior-concepts": ["Căn hộ 61 · dự án thiết kế căn hộ", "Bếp-phòng ăn với nhiều phương án để lựa chọn", "Kiến trúc sư Aleksei Ivanov"],
      "mountain-1": ["Mountain House · quy hoạch tổng thể làng nghỉ dưỡng", "Từ bản vẽ đến ngôi nhà bên mặt nước", "Kiến trúc sư Aleksei Ivanov"] } };
  // 4K copies exist for these; large screens (2560 px and more, counting pixel density) get them, phones keep 1080p
  // where each video's project lives, so a viewer can jump from the film to the project page
  var PAGE = { 'interior-concepts': 'services/apartment-design/index.html#example-2', 'lebedev': 'projects/open-space-cell/index.html', 'manezh': 'projects/manezh/index.html', 'butovsky': 'projects/butovsky/index.html', 'art-quarter': 'projects/art-quarter/index.html', 'mountain-2': 'projects/mountain-house/index.html', 'mountain-1': 'projects/mountain-house/index.html' };
  function pageOf(name) { var p = PAGE[name] || (/^sketch-/.test(name) ? 'projects/sketchbook/index.html' : ''); return p ? (VI_UI ? '/vi/' : en ? '/en/' : '/') + p : ''; }
  var HQ = { 'lebedev': 1 };
  var BASE = { 'lebedev': '/assets/video/', 'art-quarter': '/assets/video/', 'soprovozhdenie': '/assets/video/' };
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
      '<div class="vv-bottom"><div class="vv-strip" role="tablist"></div><a class="vv-proj" href="#">' + T.proj + '</a><a class="vv-cta" href="' + T.brief + '">' + T.cta + '</a></div>' +
      '<button type="button" class="vv-sound" hidden>' + T.sound + '</button>' +
      '<button type="button" class="vv-play" aria-label="' + T.play + '" title="' + T.play + '" hidden>▶</button>' +
      '<p class="vv-hint">' + T.hint + '</p>' +
      '<div class="vv-next-in" hidden><span class="vv-next-txt"></span> <button type="button" class="vv-cancel">' + T.cancel + '</button></div>';
    document.body.appendChild(box);
    vid = box.querySelector('video'); ttl = box.querySelector('.vv-title'); cnt = box.querySelector('.vv-count');
    // phones: the video's own controls already have play and full screen, no second set on top
    var dfs = document.fullscreenEnabled || document.webkitFullscreenEnabled;
    if (!dfs) box.querySelector('.vv-full').hidden = true;
    if (VI_UI) box.querySelector('.vv-cta').style.display = 'none'; box.querySelector('.vv-cta').addEventListener('click', function () { gc('video-cta/' + list[idx][0]); close(); });
    box.querySelector('.vv-proj').addEventListener('click', function () { gc('video-proj/' + list[idx][0]); close(); });
    box.querySelector('.vv-x').addEventListener('click', close);
    box.querySelector('.vv-prev').addEventListener('click', function () { go(-1); });
    box.querySelector('.vv-next').addEventListener('click', function () { go(1); });
    box.querySelector('.vv-full').addEventListener('click', toggleFull);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    vid.addEventListener('ended', function () { mark(100); if (idx < list.length - 1) countdown(); });
    vid.addEventListener('timeupdate', function () { if (vid.duration > 0) { var pc = vid.currentTime / vid.duration * 100; if (pc >= 25) mark(25); if (pc >= 50) mark(50); if (pc >= 75) mark(75); } });
    box.querySelector('.vv-cancel').addEventListener('click', stopCount);
    // while the video plays, our buttons fall asleep; a touch, the mouse or a key wakes them.
    // just woken buttons ignore taps for a moment, so the waking tap never lands on the close button
    var idleT = null, wakeT = null;
    function sleepLater() { clearTimeout(idleT); if (!vid.paused) idleT = setTimeout(function () { box.classList.add('vv-idle'); }, 1500); }
    function wake() {
      if (box.classList.contains('vv-idle')) { box.classList.remove('vv-idle'); box.classList.add('vv-wake'); clearTimeout(wakeT); wakeT = setTimeout(function () { box.classList.remove('vv-wake'); }, 400); }
      sleepLater();
    }
    function awake() { clearTimeout(idleT); box.classList.remove('vv-idle'); }
    vid.addEventListener('play', sleepLater);
    vid.addEventListener('pause', awake);
    vid.addEventListener('ended', awake);
    box.addEventListener('touchstart', wake, { passive: true, capture: true });
    box.addEventListener('mousemove', wake);
    document.addEventListener('keydown', function () { if (!box.hidden) wake(); });
    var pb = box.querySelector('.vv-play');
    pb.addEventListener('click', function () { started = true; pb.hidden = true; var q = vid.play(); if (q && q.catch) q.catch(function () {}); });
    vid.addEventListener('play', function () { started = true; pb.hidden = true; });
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
  var TOUCH = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var started = false; // nothing plays until the viewer presses play, so music in their headphones is not cut off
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
    if (!started) keepPaused = true;
    box.querySelector('.vv-play').hidden = started || TOUCH;
    var it = list[idx]; stopCount(); if (!vid.muted) box.querySelector('.vv-sound').hidden = true;
    var qb = box.querySelector('.vv-q'); qb.hidden = !HQ[it[0]]; qb.textContent = want4k() ? '4K' : 'HD';
    var pj = box.querySelector('.vv-proj'), pu = pageOf(it[0]); pj.hidden = !pu || location.pathname + location.hash === pu || location.pathname === pu.split('#')[0]; pj.href = pu || '#';
    ttl.textContent = (VI_UI ? V(it[2]) : it[en ? 2 : 1]);
    var nt = NOTE[VI_UI ? 'vi' : en ? 'en' : 'ru'][it[0]]; ttl.classList.toggle('vv-note', !!nt);
    if (nt) { ttl.textContent = ''; nt.forEach(function (x, k) { var s = document.createElement('span'); s.textContent = x; s.className = 'vv-n' + k; ttl.appendChild(s); }); }
    cnt.textContent = list.length > 1 ? (idx + 1) + ' / ' + list.length : '';
    box.classList.toggle('vv-one', list.length < 2);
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
        b.style.backgroundImage = 'url(/assets/video/' + x[0] + '-thumb.jpg)';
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
  function open(src, t, from, playing) {
    var pos = find(nameOf(src)); if (!pos) return false;
    if (!box) build();
    started = !!playing;
    list = GROUPS[pos[0]];
    var dom = Array.prototype.map.call(document.querySelectorAll('.hq-videos video'), function (v) { return nameOf(v.getAttribute('src')); });
    var ord = list.slice().sort(function (a, b) { var i = dom.indexOf(a[0]), j = dom.indexOf(b[0]); return (i < 0 ? 1e3 : i) - (j < 0 ? 1e3 : j); });
    if (pos[0] === 1 && ord.some(function (x, k) { return x !== list[k]; })) { list = ord; box.querySelector('.vv-strip').removeAttribute('data-g'); }
    last = from || null; idx = list.indexOf(GROUPS[pos[0]][pos[1]]);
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
    b.addEventListener('click', function () { var t = v.currentTime || 0, pl = !v.paused; v.pause(); open(v.getAttribute('src'), t, b, pl); });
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

/* computer: a jump to a section shows it from its first line, whatever the section's top padding, so its buttons stay on the screen */
(function () {
  var mq = window.matchMedia('(min-width: 720px)');
  function set() {
    var h = document.querySelector('header'), hh = h ? h.getBoundingClientRect().height : 64;
    document.querySelectorAll('.section[id]').forEach(function (s) {
      if (!mq.matches) { s.style.removeProperty('scroll-margin-top'); return; }
      var pt = parseFloat(getComputedStyle(s).paddingTop) || 0;
      s.style.scrollMarginTop = Math.round(hh + 20 - pt) + 'px';
    });
  }
  set(); window.addEventListener('resize', set); window.addEventListener('load', set);
})();

/* Keep anchor jumps (index.html#brief) on target while images above load (Instagram in-app browser) */
(function () {
  var id = decodeURIComponent((location.hash || '').slice(1));
  if (!id || id === 'grid') return;
  var el = document.getElementById(id); if (!el) return;
  var stop = false, t0 = Date.now();
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, function () { stop = true; }, { passive: true, once: true }); });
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
    try { sessionStorage.setItem('briefCarry', JSON.stringify({ name: v('b-name'), contact: v('b-contact'), area: v('b-area'), floors: v('b-floors'), task: v('b-task'), msg: m ? m.value : '', type: Array.prototype.map.call(document.querySelectorAll('#brief-form input[name="type"]:checked'), function (x) { return x.value; }), pkg: c('pkg'), scope: sc, when: c('when') })); } catch (e) {}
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
    var stop = false, t0 = Date.now(), my = window.__jump = (window.__jump || 0) + 1; // a newer jump cancels this one
    var off = function () { stop = true; };
    ['wheel', 'touchstart', 'keydown'].forEach(function (n) { window.addEventListener(n, off, { passive: true, once: true }); });
    function fix() { if (stop || my !== window.__jump || Date.now() - t0 > 5000) return; var m = parseFloat(getComputedStyle(el).scrollMarginTop) || 0; var top = el.getBoundingClientRect().top; if (Math.abs(top - m) > 4) el.scrollIntoView({ block: 'start' }); }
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

/* art: a place link next to the route map opens that city's drawings, clearing catalogue filters if they hide them */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.route-places a[href^="#"], .route-seq a[href^="#"]');
  if (!a) return;
  var el = document.getElementById(a.getAttribute('href').slice(1));
  if (!el) return;
  e.preventDefault();
  if (el.classList.contains('art-intro--city')) { var rv = document.querySelector('[data-route-view="route"]'); if (rv && rv.getAttribute('aria-pressed') !== 'true') rv.click(); }
  if (!el.offsetParent) ['data-art-filter', 'data-art-country', 'data-art-year'].forEach(function (k) { var b = document.querySelector('[' + k + '="all"]'); if (b) b.click(); });
  try { history.replaceState(null, '', a.getAttribute('href')); } catch (err) {}
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (el.classList.contains('art-card')) { el.classList.add('is-target'); setTimeout(function () { el.classList.remove('is-target'); }, 2200); }
});

/* Share card: QR code and link to the page you are on, so a client gets straight to this project or service (ref=share shows it in the statistics) */
(function () {
  var lang = document.querySelector('.site-header .lang');
  if (!lang || !window.HTMLDialogElement) return;
  var SEC = null, WHOLE = false;
  function currentSection() {
    var mid = window.innerHeight * 0.4, best = null;
    document.querySelectorAll('main section[id], main article[id]').forEach(function (x) { var r = x.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) best = x; });
    if (!best) return null;
    var h = best.querySelector('h2, h1'); var nm = ((h && h.textContent) || best.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    return nm ? { id: best.id, name: nm } : null;
  }
  function pageUrl() {
    var path = location.pathname.replace(/index\.html$/, '');
    var h = '';
    if (!WHOLE) h = SEC ? '#' + SEC.id : (/^#(pic-|example|sheets|apt-examples|brief)/.test(location.hash) ? location.hash : '');
    return 'https://aivanovarchitect.com' + path + '?ref=share' + h;
  }
  function pageName() { var tt = document.title.split(' · ')[0].trim(); return /Иванов|Ivanov/.test(tt) ? L('Главная', 'Home') : tt; }
  var URL = pageUrl(), imgFile = null, qrReady = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve();
    if (!qrReady) qrReady = new Promise(function (ok, no) { var sc = document.createElement('script'); sc.src = '/assets/js/qrcode.min.js?v=1'; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    return qrReady;
  }
  function qrOf(url) { var q = window.qrcode(0, 'M'); q.addData(url); q.make(); return q; }
  /* the saved picture looks like the card on the screen: same colours, logo, rounded white plate */
  function drawCard(q) {
    var S = 3, W = 380 * S, cs = window.getComputedStyle(d), bg = cs.backgroundColor, ink = cs.color, muted = window.getComputedStyle(d.querySelector('.share-hint')).color, fam = cs.fontFamily;
    var svg = d.querySelector('.share-logo svg'), vb = svg.viewBox.baseVal, lw = 150 * S, lh = Math.round(lw * vb.height / vb.width);
    var copy = svg.cloneNode(true); copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); copy.setAttribute('width', lw); copy.setAttribute('height', lh); copy.style.color = ink;
    return new Promise(function (ok) {
      var im = new Image();
      im.onload = im.onerror = function (e) {
        var plate = 268 * S, H = 36 * S + lh + 62 * S + plate + 118 * S, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        var x = cv.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, W, H); x.textAlign = 'center';
        function line(str, weight, size, color, y, sp) { size *= S; if ('letterSpacing' in x) x.letterSpacing = (sp || 0) * S + 'px'; do { x.font = weight + ' ' + size + 'px ' + fam; } while (x.measureText(str).width > W - 48 * S && --size > 24); x.fillStyle = color; x.fillText(str, W / 2, y); }
        var y = 36 * S; if (e.type === 'load') x.drawImage(im, (W - lw) / 2, y, lw, lh); y += lh;
        line(t.name, 400, 18, ink, y + 26 * S); line(t.sub, 400, 14, muted, y + 46 * S); y += 62 * S;
        var px = (W - plate) / 2, r = 14 * S; x.fillStyle = '#fff'; x.beginPath(); x.moveTo(px + r, y); x.arcTo(px + plate, y, px + plate, y + plate, r); x.arcTo(px + plate, y + plate, px, y + plate, r); x.arcTo(px, y + plate, px, y, r); x.arcTo(px, y, px + plate, y, r); x.fill();
        var n = q.getModuleCount(), cell = Math.floor((plate - 36 * S) / n), o = (plate - cell * n) / 2; x.fillStyle = '#000';
        for (var a = 0; a < n; a++) for (var c = 0; c < n; c++) if (q.isDark(a, c)) x.fillRect(Math.round(px + o) + c * cell, Math.round(y + o) + a * cell, cell, cell);
        y += plate; line(t.hint.toUpperCase(), 400, 12, muted, y + 30 * S, 1.4); line(pageName(), 400, 18, ink, y + 60 * S); line(URL.replace('https://', '').replace(/\?ref=share/, ''), 400, 14, muted, y + 84 * S);
        ok(cv);
      };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    });
  }
  function refresh() {
    URL = pageUrl();
    var u = d.querySelector('.share-url'); var o0 = d.querySelector('.share-scope'); if (o0) o0.remove(); if (u) { u.textContent = ''; var nm = document.createElement('span'); nm.className = 'share-page'; nm.textContent = pageName() + (SEC && !WHOLE ? ' · ' + SEC.name : ''); var ad = document.createElement('span'); ad.className = 'share-addr muted'; ad.textContent = URL.replace('https://', '').replace(/\?ref=share/, ''); u.appendChild(nm); u.appendChild(ad); if (SEC) {
        var sw = document.createElement('div'); sw.className = 'share-scope'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', L('Чем поделиться', 'What to share'));
        var lb = document.createElement('span'); lb.className = 'label muted'; lb.textContent = L('Ссылка на', 'Link to'); sw.appendChild(lb);
        [[SEC.name, false], [pageName(), true]].forEach(function (o) {
          var c = document.createElement('button'); c.type = 'button'; c.className = 'chip-btn' + (WHOLE === o[1] ? ' is-on' : ''); c.textContent = o[0]; c.setAttribute('aria-pressed', String(WHOLE === o[1]));
          c.addEventListener('click', function () { if (WHOLE === o[1]) return; WHOLE = o[1]; imgFile = null; refresh().catch(function () {}); });
          sw.appendChild(c);
        });
        u.parentNode.insertBefore(sw, u);
      } else { var old = d.querySelector('.share-scope'); if (old) old.remove(); } }
    return loadQR().then(function () {
      var q = qrOf(URL); d.querySelector('.share-qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 4, scalable: true });
      return new Promise(function (ok) { drawCard(q).then(function (cv) { cv.toBlob(function (bl) { imgFile = new File([bl], 'aivanovarchitect-qr.png', { type: 'image/png' }); var sv = d.querySelector('.share-save'); if (sv) sv.href = window.URL.createObjectURL(bl); ok(imgFile); }); }); });
    });
  }
  function getFile() { return imgFile ? Promise.resolve(imgFile) : refresh(); }
  var t = {
    share: L('Поделиться', 'Share'), close: L('Закрыть', 'Close'),
    name: L('Алексей Иванов', 'Aleksei Ivanov'),
    sub: L('архитектура, дизайн, рисунки', 'architecture, design, drawings'),
    hint: L('Наведите камеру телефона', 'Point your phone camera'),
    send: L('Отправить', 'Send'), copy: L('Скопировать ссылку', 'Copy link'), copied: L('Ссылка скопирована', 'Link copied'), save: L('Сохранить QR', 'Save QR')
  };
  var icon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v1M14 20h1M18 18h3v3"/></svg>';
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'share-btn'; b.title = t.share; b.setAttribute('aria-haspopup', 'dialog');
  b.innerHTML = icon + '<span class="label">' + t.share + '</span>';
  lang.insertAdjacentElement('afterend', b);
  var d = document.createElement('dialog');
  d.className = 'share-card'; d.setAttribute('aria-label', t.share);
  d.innerHTML = '<button class="share-close" type="button" aria-label="' + t.close + '">×</button>' +
    '<div class="share-logo">' + "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 912 295\" aria-hidden=\"true\" focusable=\"false\" ><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M552.3,254.2 L552.0,254.8 L552.0,272.8 L552.3,273.7 L553.8,273.8 L554.5,273.0 L554.5,260.0 L554.8,259.7 L556.0,260.2 L566.0,273.3 L566.7,273.8 L568.2,273.7 L568.7,272.5 L568.5,254.3 L566.5,254.0 L566.0,254.5 L566.2,267.2 L566.0,267.8 L565.3,268.2 L554.2,254.0ZM813.3,254.0 L812.8,254.8 L813.2,273.5 L814.7,273.8 L815.3,273.3 L815.7,263.0 L815.3,260.7 L815.8,259.8 L816.3,259.8 L826.2,272.3 L827.8,273.8 L829.3,273.7 L829.7,273.2 L829.7,254.5 L829.2,254.0 L827.2,254.3 L827.2,267.5 L826.5,268.0 L815.7,254.7 L814.8,254.0ZM753.7,253.8 L752.8,254.2 L752.5,255.2 L752.7,273.3 L754.2,274.0 L755.0,273.3 L755.2,257.0 L755.0,254.3ZM686.2,254.0 L685.7,254.7 L685.8,273.5 L686.8,274.0 L699.5,273.8 L700.0,272.5 L699.3,271.5 L689.5,271.5 L688.2,270.8 L688.0,265.7 L688.5,265.0 L697.7,264.8 L698.5,263.5 L697.2,262.5 L688.7,262.5 L688.0,261.5 L688.2,256.8 L689.0,256.0 L699.2,256.0 L699.8,255.5 L699.8,254.3 L699.2,253.8ZM648.7,254.0 L648.2,254.5 L648.2,273.5 L649.5,274.0 L658.2,273.8 L661.7,272.5 L664.0,270.8 L665.8,268.3 L666.8,264.3 L665.8,259.7 L664.7,257.8 L661.5,255.2 L658.3,254.0ZM651.5,256.0 L657.3,256.2 L660.2,257.2 L662.7,259.7 L663.8,262.0 L663.8,265.8 L662.3,268.7 L660.0,270.7 L657.5,271.5 L651.7,271.5 L651.0,270.8 L650.8,256.7ZM590.0,254.0 L589.5,254.5 L589.5,272.8 L589.8,273.7 L590.8,274.0 L599.3,273.8 L602.5,272.8 L604.3,271.7 L606.7,268.8 L607.8,265.3 L607.7,261.0 L605.8,257.5 L603.3,255.3 L600.2,254.0ZM592.8,256.2 L598.5,256.2 L601.7,257.3 L603.8,259.3 L605.0,261.8 L605.2,265.0 L604.5,267.5 L602.5,269.8 L600.8,270.8 L598.7,271.3 L592.8,271.3 L592.2,270.8 L592.0,257.5ZM524.8,254.2 L523.5,253.8 L522.0,254.7 L513.7,273.0 L514.0,273.8 L514.8,274.0 L516.0,273.3 L517.8,269.7 L518.8,268.8 L528.3,268.8 L529.5,269.8 L531.3,273.7 L533.3,273.7 L533.5,272.8ZM523.3,257.7 L523.8,257.7 L524.5,258.5 L527.3,265.7 L526.7,266.5 L520.5,266.3 L520.0,265.8 L520.0,264.8ZM781.7,254.0 L777.8,256.2 L776.2,258.0 L775.2,260.0 L774.5,264.2 L775.2,267.8 L776.3,270.0 L778.2,271.8 L782.7,273.8 L787.3,273.8 L790.5,272.8 L792.5,271.7 L792.8,271.0 L792.8,264.2 L792.2,263.5 L786.7,263.5 L785.8,264.2 L786.5,265.5 L789.2,265.3 L790.5,266.5 L790.3,269.8 L789.2,270.8 L786.5,271.7 L783.7,271.7 L781.0,270.7 L779.2,269.2 L777.8,267.2 L777.2,264.7 L777.3,262.0 L778.2,259.8 L781.0,257.0 L784.5,255.8 L787.8,256.3 L790.3,257.8 L791.3,257.7 L792.2,256.8 L792.2,256.2 L791.5,255.5 L788.7,254.0 L785.7,253.7ZM725.3,253.5 L722.5,254.0 L720.7,255.0 L718.8,257.2 L718.3,260.0 L719.2,262.0 L721.0,263.7 L728.7,266.0 L730.2,267.7 L730.2,269.5 L729.0,270.8 L727.2,271.7 L724.2,271.7 L721.3,270.8 L719.7,269.8 L718.3,270.2 L718.0,271.3 L719.7,272.7 L722.7,273.8 L727.2,274.0 L729.0,273.7 L731.0,272.7 L732.2,271.5 L733.0,269.7 L732.8,266.7 L730.5,264.0 L722.7,261.5 L721.3,260.2 L721.0,258.7 L722.3,256.8 L723.8,256.0 L727.3,256.0 L730.7,257.5 L731.8,256.7 L732.0,255.8 L731.5,255.0 L729.5,254.0ZM891.3,209.2 L890.8,209.7 L890.8,228.5 L891.5,229.0 L904.3,229.0 L905.0,227.7 L904.2,226.7 L893.8,226.7 L893.2,226.2 L893.0,220.8 L893.7,220.2 L902.5,220.0 L903.2,219.5 L903.3,218.5 L901.8,217.7 L893.8,217.7 L893.0,216.5 L893.0,212.7 L894.0,211.3 L904.3,211.3 L904.8,210.8 L904.8,209.5 L904.2,209.0ZM855.5,209.2 L855.0,209.8 L855.2,228.7 L856.8,229.0 L857.7,228.3 L857.8,223.5 L858.5,222.5 L863.2,222.3 L864.8,223.8 L868.3,228.8 L870.3,229.0 L870.8,228.3 L867.0,222.8 L867.0,222.0 L869.8,219.7 L870.8,217.8 L870.8,213.7 L869.7,211.7 L868.0,210.2 L865.2,209.2ZM858.5,211.3 L863.0,211.3 L866.0,211.8 L867.7,213.2 L868.2,214.7 L868.2,216.8 L867.7,218.2 L865.2,220.0 L858.3,220.0 L857.8,219.2 L857.8,212.5ZM818.3,209.2 L817.8,210.0 L818.0,223.7 L819.2,226.2 L821.3,228.2 L824.5,229.2 L828.7,229.0 L831.5,227.7 L833.7,225.3 L834.7,222.3 L834.8,210.3 L834.5,209.5 L832.8,209.0 L832.0,209.7 L832.0,222.2 L831.7,223.3 L830.8,224.7 L828.5,226.5 L825.0,226.8 L822.7,225.8 L821.0,224.0 L820.5,221.8 L820.7,210.2 L819.5,209.0ZM784.7,209.0 L783.7,210.0 L784.3,211.3 L789.5,211.3 L790.7,212.5 L790.7,228.3 L791.3,229.0 L792.3,229.0 L793.2,228.2 L793.3,212.2 L794.3,211.3 L799.2,211.3 L799.8,210.8 L799.8,209.8 L799.2,209.2ZM755.8,209.3 L752.7,211.0 L750.3,213.7 L749.3,215.8 L749.0,219.5 L750.0,223.5 L752.3,226.7 L755.7,228.7 L757.7,229.2 L761.3,229.2 L763.3,228.7 L766.7,226.5 L766.8,225.7 L766.3,225.0 L765.3,224.7 L762.2,226.3 L760.3,226.8 L757.3,226.7 L755.7,225.8 L753.8,224.3 L752.2,221.8 L752.0,217.5 L753.3,214.5 L756.2,212.0 L758.5,211.3 L760.7,211.3 L763.0,212.0 L764.8,213.3 L765.7,213.3 L766.7,212.7 L766.7,211.5 L764.7,210.0 L762.2,209.0ZM717.3,209.2 L716.7,210.5 L716.7,227.8 L717.0,228.7 L717.5,229.0 L730.5,229.0 L731.0,228.3 L731.0,227.3 L730.3,226.7 L720.0,226.5 L719.2,225.5 L719.2,221.2 L720.3,220.0 L728.8,220.0 L729.5,219.5 L729.7,218.7 L728.8,217.8 L720.0,217.7 L719.3,216.8 L719.3,212.5 L720.3,211.3 L730.3,211.3 L731.0,210.5 L730.7,209.3 L730.0,209.0ZM682.5,209.2 L682.0,209.7 L682.3,211.3 L687.5,211.5 L688.8,212.3 L689.0,228.5 L690.5,229.0 L691.5,227.8 L691.5,212.7 L692.8,211.5 L697.7,211.5 L698.2,210.8 L698.2,209.8 L697.3,209.0ZM661.7,209.0 L661.0,209.5 L660.8,227.8 L661.5,229.0 L662.5,229.0 L663.3,228.5 L663.7,227.7 L663.7,210.2 L663.0,209.2ZM624.3,209.0 L623.7,209.8 L623.7,228.5 L624.3,229.2 L625.2,229.2 L626.0,228.5 L626.0,220.7 L626.5,220.2 L636.5,220.0 L637.7,221.2 L637.5,227.8 L638.2,228.8 L639.3,228.8 L640.0,227.7 L640.0,210.2 L639.7,209.3 L638.5,209.0 L637.7,209.8 L637.7,216.8 L637.2,217.5 L636.3,217.8 L627.2,217.8 L626.0,216.8 L626.0,210.2 L625.5,209.2ZM593.0,209.3 L589.7,211.2 L587.2,214.7 L586.5,218.0 L587.2,223.3 L588.0,225.0 L589.8,227.0 L592.8,228.7 L595.3,229.2 L600.5,228.7 L604.0,226.3 L603.5,224.8 L602.2,224.7 L597.8,226.8 L594.2,226.5 L592.5,225.7 L590.2,223.3 L589.2,221.2 L589.0,217.8 L590.0,215.0 L591.8,213.0 L593.7,211.8 L597.8,211.3 L600.0,212.0 L602.5,213.7 L603.8,212.8 L604.0,211.8 L602.2,210.2 L599.8,209.2 L594.5,209.0ZM552.3,210.0 L552.5,228.5 L553.2,229.0 L554.7,228.5 L555.0,227.3 L554.8,223.8 L555.5,222.7 L560.3,222.5 L561.7,223.3 L565.7,228.8 L567.5,229.0 L568.0,228.5 L567.8,227.7 L564.0,222.7 L564.0,222.2 L567.0,219.7 L568.0,217.7 L568.0,214.3 L566.8,211.8 L565.0,210.2 L562.2,209.2 L553.2,209.0ZM555.2,212.0 L556.0,211.3 L561.2,211.3 L563.7,212.2 L564.8,213.5 L565.5,215.3 L565.5,216.5 L564.8,218.2 L562.2,220.0 L555.7,220.0 L555.0,219.2ZM522.5,209.3 L514.0,227.2 L513.8,228.7 L514.3,229.0 L515.7,228.8 L516.7,227.8 L518.0,224.5 L518.8,223.8 L527.7,223.7 L529.3,224.7 L530.5,227.5 L531.5,228.8 L532.3,229.2 L533.5,228.8 L533.7,227.8 L526.0,211.8 L525.8,210.8 L524.3,209.0ZM523.3,213.2 L524.5,213.7 L526.2,218.3 L527.3,220.2 L527.3,221.0 L526.7,221.5 L520.8,221.5 L520.0,220.7ZM822.3,106.7 L821.8,107.8 L827.8,120.0 L838.0,143.0 L840.8,148.3 L841.0,149.5 L847.2,163.2 L848.0,163.7 L851.3,163.7 L852.8,162.0 L862.0,141.0 L862.8,139.8 L863.0,138.7 L875.8,111.8 L876.0,110.7 L877.8,107.5 L877.3,106.7 L873.7,106.7 L872.2,107.8 L870.8,111.3 L870.0,112.3 L869.8,113.5 L864.0,125.3 L861.8,131.0 L858.2,138.3 L855.8,144.7 L851.0,154.3 L850.8,155.5 L849.5,156.5 L839.0,133.8 L833.8,121.5 L831.0,116.7 L827.7,108.2 L826.2,106.7ZM631.3,107.0 L623.0,122.8 L612.7,144.0 L603.2,161.8 L603.0,163.0 L603.5,163.5 L607.2,163.5 L608.5,162.3 L614.0,151.0 L616.8,146.2 L621.2,136.8 L624.8,130.3 L625.0,129.3 L630.0,119.2 L633.0,113.8 L633.7,113.5 L634.8,115.0 L635.0,116.0 L637.8,121.2 L639.0,124.5 L652.8,152.2 L657.3,162.5 L658.7,163.7 L662.5,163.5 L662.8,162.2 L662.2,161.5 L654.7,145.5 L653.0,142.8 L648.8,133.3 L648.0,132.3 L643.8,123.2 L640.0,116.2 L635.8,107.3 L634.8,106.7ZM729.3,106.7 L725.8,106.5 L725.0,107.2 L725.0,153.7 L724.3,154.3 L721.0,150.7 L711.8,138.7 L686.5,107.7 L685.3,106.7 L682.2,106.7 L681.3,107.3 L681.5,162.3 L682.2,163.3 L685.3,163.5 L686.0,162.2 L685.8,116.5 L686.3,115.5 L687.8,116.5 L688.8,118.2 L692.0,121.7 L724.2,162.5 L726.0,163.7 L728.8,163.7 L729.5,163.3 L729.8,162.7 L729.8,107.3ZM540.3,106.8 L540.2,107.7 L552.0,132.3 L565.2,162.5 L566.7,163.7 L570.7,163.2 L592.7,115.7 L595.0,109.8 L596.3,107.7 L596.2,106.8 L595.7,106.5 L592.0,106.5 L591.0,107.2 L571.8,150.0 L568.8,156.2 L568.3,156.5 L567.3,155.5 L555.7,128.8 L550.0,117.5 L545.8,107.7 L544.3,106.5 L541.0,106.5ZM516.8,106.5 L515.7,107.5 L515.7,162.7 L516.5,163.5 L519.3,163.7 L520.3,162.5 L520.5,107.7 L519.5,106.5ZM777.7,106.0 L771.7,107.0 L766.5,109.2 L761.7,112.2 L757.0,116.7 L754.0,120.8 L752.2,124.8 L750.5,132.8 L750.5,138.3 L751.3,143.3 L753.3,148.5 L756.0,152.8 L760.3,157.5 L764.5,160.5 L769.2,162.7 L773.7,163.8 L781.5,164.3 L787.0,163.7 L792.3,161.8 L798.0,158.5 L802.0,154.8 L805.7,149.7 L807.8,145.0 L809.0,139.7 L809.2,132.0 L808.7,128.2 L805.5,120.3 L803.5,117.2 L799.5,113.0 L793.5,109.0 L788.0,107.0 L781.8,106.0ZM773.7,111.0 L781.7,110.5 L786.0,111.0 L791.7,113.0 L796.5,116.3 L799.8,120.0 L802.0,123.7 L803.7,128.3 L804.5,134.2 L804.5,137.2 L803.7,142.0 L801.5,147.3 L798.7,151.5 L796.3,153.8 L792.2,156.8 L787.8,158.8 L782.0,160.0 L775.8,159.8 L771.7,158.8 L767.0,156.7 L763.3,154.0 L760.0,150.3 L757.8,146.8 L756.2,142.3 L755.3,137.5 L755.3,133.2 L756.2,128.5 L759.2,121.7 L761.8,118.2 L765.5,115.0 L768.8,113.0ZM903.5,20.7 L902.3,21.8 L902.5,77.3 L903.7,78.3 L906.3,78.3 L907.2,77.3 L907.2,21.5 L906.3,20.7ZM708.3,20.8 L708.0,21.2 L708.2,77.7 L708.8,78.2 L712.2,78.2 L712.8,77.7 L713.0,60.5 L718.3,55.0 L725.0,49.0 L725.7,48.8 L750.2,77.8 L751.0,78.2 L755.5,78.2 L755.8,77.3 L729.3,45.7 L729.3,45.0 L734.5,39.8 L753.8,22.0 L754.2,21.0 L753.7,20.7 L749.2,20.7 L747.7,21.2 L713.3,53.8 L712.8,53.2 L712.8,21.2 L712.2,20.7ZM642.5,20.7 L641.8,21.8 L642.0,77.8 L643.0,78.5 L683.0,78.2 L683.7,77.5 L683.7,74.8 L682.7,74.0 L647.5,74.0 L646.8,73.2 L646.8,52.2 L647.5,51.0 L677.2,51.0 L678.0,50.0 L678.0,47.8 L677.2,46.7 L647.3,46.7 L646.8,45.8 L647.0,25.3 L647.5,24.8 L682.3,24.8 L682.8,24.3 L682.8,21.0 L682.5,20.7ZM585.3,20.8 L584.8,21.5 L585.2,77.8 L586.5,78.3 L621.8,78.3 L622.8,77.5 L622.8,75.0 L622.2,74.2 L621.2,74.0 L590.7,74.2 L589.7,73.3 L589.8,21.7 L588.8,20.7ZM533.7,21.0 L509.0,69.7 L505.5,77.7 L506.2,78.2 L509.3,78.2 L510.7,77.2 L531.8,34.7 L534.5,28.8 L535.5,28.2 L537.8,32.2 L559.0,77.0 L560.3,78.2 L564.2,78.0 L564.5,77.0 L557.0,62.2 L550.8,48.7 L547.2,41.8 L537.8,21.7 L536.5,20.7ZM837.2,20.8 L836.8,21.7 L837.0,77.8 L837.5,78.3 L877.5,78.2 L878.2,77.2 L878.2,75.0 L877.2,74.0 L850.5,74.2 L842.5,74.0 L841.8,73.3 L841.8,51.8 L842.5,51.0 L872.7,51.0 L873.5,50.2 L873.5,47.8 L872.7,46.8 L842.3,46.7 L841.8,45.8 L841.8,25.7 L842.5,24.8 L876.8,24.8 L877.8,23.8 L877.7,21.0 L877.2,20.7 L869.2,20.5ZM789.5,20.3 L786.2,21.0 L782.8,22.3 L780.0,24.0 L776.7,27.3 L775.0,30.2 L774.0,33.8 L774.2,38.5 L775.0,41.2 L776.0,43.0 L777.8,45.0 L782.3,47.8 L791.0,50.8 L793.5,51.0 L795.3,51.8 L797.5,52.0 L799.2,52.8 L800.8,53.0 L806.8,56.0 L809.8,59.5 L810.7,62.2 L810.7,64.5 L809.8,67.3 L806.3,71.3 L804.2,72.7 L800.5,74.0 L795.5,74.7 L788.0,74.0 L784.3,72.8 L779.5,70.0 L775.0,65.7 L774.3,65.7 L772.2,68.3 L772.0,69.7 L775.3,72.8 L777.8,74.5 L784.8,77.7 L792.0,78.8 L800.0,78.5 L803.7,77.7 L808.0,75.7 L810.3,74.0 L812.8,71.3 L814.7,67.7 L815.2,65.2 L815.2,61.0 L814.5,57.8 L812.7,54.7 L810.8,52.8 L804.8,49.2 L797.3,47.0 L795.2,46.8 L793.3,46.0 L791.0,45.8 L787.2,44.7 L783.2,42.8 L780.3,40.3 L779.3,38.7 L778.8,36.7 L779.2,32.7 L781.2,29.2 L783.3,27.2 L787.7,25.0 L793.2,24.0 L800.2,24.8 L803.0,25.8 L805.5,27.2 L810.2,30.8 L812.8,28.5 L813.0,27.3 L809.7,24.2 L805.5,22.0 L802.3,21.0 L796.5,20.0ZM317.8,269.2 L282.2,208.7 L279.7,203.8 L276.2,198.5 L243.2,142.5 L231.8,122.5 L229.2,118.7 L218.7,100.3 L203.2,74.8 L199.8,68.5 L179.0,33.5 L169.7,17.2 L168.5,17.0 L112.8,103.7 L106.2,113.3 L97.8,126.7 L74.2,162.3 L63.0,180.2 L42.2,211.3 L14.8,254.2 L11.0,259.5 L5.0,269.0 L5.0,269.8 L5.3,270.2 L28.7,270.3 L29.7,270.0 L30.7,269.0 L131.2,114.7 L136.7,107.0 L154.0,79.8 L160.8,70.0 L167.0,60.2 L167.8,59.5 L168.7,59.8 L207.0,124.5 L210.8,130.3 L216.2,140.0 L230.8,164.5 L231.0,165.3 L233.8,169.5 L246.0,190.7 L272.7,235.2 L276.0,241.5 L280.8,249.2 L292.2,269.0 L293.3,270.2 L317.3,270.3ZM345.5,16.7 L344.3,17.3 L344.2,26.7 L344.3,269.5 L345.5,270.3 L367.5,270.3 L368.3,269.3 L368.5,263.0 L368.3,17.5 L367.2,16.7ZM446.3,4.3 L445.8,5.2 L445.7,265.3 L445.8,289.3 L446.7,290.0 L447.7,289.2 L447.8,264.3 L447.2,106.8 L447.3,5.5 L447.0,4.5Z\"/></svg>" + '</div>' +
    '<p class="share-name">' + t.name + '<br><span class="muted">' + t.sub + '</span></p>' +
    '<div class="share-qr">' + "<svg class=\"qr\" viewBox=\"0 0 41 41\" role=\"img\" aria-label=\"QR aivanovarchitect.com\" shape-rendering=\"crispEdges\"><rect width=\"41\" height=\"41\" fill=\"#fff\"/><path d=\"M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM18 5h1v1h-1zM20 5h1v1h-1zM21 5h1v1h-1zM24 5h1v1h-1zM27 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM22 7h1v1h-1zM25 7h1v1h-1zM27 7h1v1h-1zM28 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM33 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM27 8h1v1h-1zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM16 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM25 9h1v1h-1zM27 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM26 11h1v1h-1zM28 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM15 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM27 12h1v1h-1zM30 12h1v1h-1zM33 12h1v1h-1zM35 12h1v1h-1zM36 12h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM8 13h1v1h-1zM13 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM33 13h1v1h-1zM34 13h1v1h-1zM35 13h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM20 14h1v1h-1zM22 14h1v1h-1zM25 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM30 14h1v1h-1zM31 14h1v1h-1zM32 14h1v1h-1zM33 14h1v1h-1zM35 14h1v1h-1zM36 14h1v1h-1zM4 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM26 15h1v1h-1zM30 15h1v1h-1zM31 15h1v1h-1zM33 15h1v1h-1zM4 16h1v1h-1zM10 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM18 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM31 16h1v1h-1zM32 16h1v1h-1zM33 16h1v1h-1zM35 16h1v1h-1zM36 16h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM6 17h1v1h-1zM7 17h1v1h-1zM11 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM18 17h1v1h-1zM21 17h1v1h-1zM24 17h1v1h-1zM27 17h1v1h-1zM31 17h1v1h-1zM34 17h1v1h-1zM35 17h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM25 18h1v1h-1zM30 18h1v1h-1zM33 18h1v1h-1zM34 18h1v1h-1zM4 19h1v1h-1zM7 19h1v1h-1zM12 19h1v1h-1zM19 19h1v1h-1zM25 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM29 19h1v1h-1zM30 19h1v1h-1zM31 19h1v1h-1zM33 19h1v1h-1zM34 19h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM22 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM27 20h1v1h-1zM29 20h1v1h-1zM30 20h1v1h-1zM32 20h1v1h-1zM34 20h1v1h-1zM7 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM19 21h1v1h-1zM22 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM29 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM33 21h1v1h-1zM35 21h1v1h-1zM36 21h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM28 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM34 22h1v1h-1zM35 22h1v1h-1zM5 23h1v1h-1zM6 23h1v1h-1zM11 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM21 23h1v1h-1zM22 23h1v1h-1zM24 23h1v1h-1zM26 23h1v1h-1zM28 23h1v1h-1zM29 23h1v1h-1zM30 23h1v1h-1zM32 23h1v1h-1zM36 23h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM26 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM31 24h1v1h-1zM33 24h1v1h-1zM34 24h1v1h-1zM4 25h1v1h-1zM5 25h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM14 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM18 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM27 25h1v1h-1zM29 25h1v1h-1zM30 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM7 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM12 26h1v1h-1zM16 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM21 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM27 26h1v1h-1zM28 26h1v1h-1zM30 26h1v1h-1zM31 26h1v1h-1zM34 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM5 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM11 27h1v1h-1zM12 27h1v1h-1zM18 27h1v1h-1zM19 27h1v1h-1zM24 27h1v1h-1zM31 27h1v1h-1zM32 27h1v1h-1zM33 27h1v1h-1zM36 27h1v1h-1zM4 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM14 28h1v1h-1zM15 28h1v1h-1zM18 28h1v1h-1zM21 28h1v1h-1zM22 28h1v1h-1zM23 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM36 28h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM23 29h1v1h-1zM25 29h1v1h-1zM26 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM33 29h1v1h-1zM35 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM12 30h1v1h-1zM13 30h1v1h-1zM14 30h1v1h-1zM15 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM23 30h1v1h-1zM24 30h1v1h-1zM25 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM13 31h1v1h-1zM14 31h1v1h-1zM16 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM23 31h1v1h-1zM27 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM35 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM13 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM17 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM21 32h1v1h-1zM22 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM35 32h1v1h-1zM36 32h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h1v1h-1zM16 33h1v1h-1zM18 33h1v1h-1zM20 33h1v1h-1zM21 33h1v1h-1zM23 33h1v1h-1zM26 33h1v1h-1zM27 33h1v1h-1zM31 33h1v1h-1zM33 33h1v1h-1zM34 33h1v1h-1zM35 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM12 34h1v1h-1zM13 34h1v1h-1zM14 34h1v1h-1zM19 34h1v1h-1zM20 34h1v1h-1zM21 34h1v1h-1zM24 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM33 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h1v1h-1zM14 35h1v1h-1zM15 35h1v1h-1zM16 35h1v1h-1zM17 35h1v1h-1zM21 35h1v1h-1zM24 35h1v1h-1zM28 35h1v1h-1zM29 35h1v1h-1zM31 35h1v1h-1zM32 35h1v1h-1zM36 35h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM9 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM14 36h1v1h-1zM20 36h1v1h-1zM21 36h1v1h-1zM22 36h1v1h-1zM23 36h1v1h-1zM25 36h1v1h-1zM27 36h1v1h-1zM32 36h1v1h-1zM33 36h1v1h-1zM34 36h1v1h-1z\" fill=\"#121212\"/></svg>" + '</div>' +
    '<p class="share-hint label muted">' + t.hint + '</p><p class="share-url">aivanovarchitect.com</p>' +
    '<div class="share-actions"><button class="btn btn--signal share-send" type="button">' + t.send + '</button><a class="btn share-save" href="#" download="aivanovarchitect-qr.png">' + t.save + '</a><button class="btn share-copy" type="button">' + t.copy + '</button></div>';
  document.body.appendChild(d);
  b.addEventListener('click', function () { SEC = currentSection(); WHOLE = false; imgFile = null; refresh().catch(function () {}); d.showModal(); });
  var mb = document.querySelector('.menu-btn');
  if (mb) {
    var b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'btn btn--small share-btn-m'; b2.title = t.share; b2.setAttribute('aria-label', t.share); b2.setAttribute('aria-haspopup', 'dialog');
    b2.innerHTML = icon; mb.parentNode.insertBefore(b2, mb);
    var fit = function () { var h = mb.offsetHeight; if (h) { b2.style.height = h + 'px'; b2.style.width = h + 'px'; } }; fit(); window.addEventListener('resize', fit);
    b2.addEventListener('click', function () { SEC = currentSection(); WHOLE = false; imgFile = null; refresh().catch(function () {}); d.showModal(); });
  }
  var mn = document.getElementById('mobile-nav');
  if (mn) {
    var a = document.createElement('a');
    a.href = '#share'; a.className = 'share-menu-link'; a.innerHTML = icon + ' ' + t.share;
    a.addEventListener('click', function (e) { e.preventDefault(); SEC = currentSection(); WHOLE = false; imgFile = null; refresh().catch(function () {}); d.showModal(); });
    mn.appendChild(a);
  }
  d.querySelector('.share-close').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  var s = d.querySelector('.share-send');
  if (!navigator.share) s.hidden = true;
  function canFile() { return imgFile && navigator.canShare && navigator.canShare({ files: [imgFile] }); }
  s.addEventListener('click', function () {
    if (canFile()) navigator.share({ files: [imgFile], title: t.name, text: t.name + ' ' + URL }).catch(function () {});
    else navigator.share({ title: t.name, url: URL }).catch(function () {});
  });
  d.querySelector('.share-save').addEventListener('click', function (e) {
    if (canFile()) { e.preventDefault(); navigator.share({ files: [imgFile] }).catch(function () {}); }
  });
  var c = d.querySelector('.share-copy');
  c.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(URL).then(function () { c.textContent = t.copied; }); });
})();

/* art: the place list under the route map switches between countries and the order of the journey */
(function () {
  var box = document.querySelector('.route-places');
  if (!box) return;
  var items = [];
  box.querySelectorAll('.route-country').forEach(function (c) {
    var country = (c.querySelector('.label') || {}).textContent || '';
    c.querySelectorAll('li').forEach(function (li) {
      var n = parseInt((li.querySelector('.route-num') || {}).textContent, 10);
      if (n) items.push({ n: n, li: li, country: country });
    });
  });
  if (!items.length) return;
  items.sort(function (a, b) { return a.n - b.n; });
  var seq = document.createElement('ol');
  seq.className = 'route-seq'; seq.hidden = true;
  items.forEach(function (it) {
    var li = it.li.cloneNode(true);
    var tag = document.createElement('span');
    tag.className = 'route-tag'; tag.textContent = it.country;
    li.appendChild(tag);
    seq.appendChild(li);
  });
  box.insertAdjacentElement('afterend', seq);
  var bar = document.createElement('div');
  bar.className = 'actions route-view'; bar.setAttribute('role', 'group');
  bar.innerHTML = '<button class="btn btn--small" type="button" data-route-view="country" aria-pressed="true">' + L('По странам', 'By country') + '</button>' +
    '<button class="btn btn--small" type="button" data-route-view="route" aria-pressed="false">' + L('По маршруту', 'Route order') + '</button>' +
    (document.getElementById('best') ? '<button class="btn btn--small" type="button" data-route-view="best" aria-pressed="false">' + L('Лучшее по странам', 'Best by country') + '</button>' : '');
  box.insertAdjacentElement('beforebegin', bar);
  var grid = document.querySelector('.art-grid[data-art]');
  var all = grid ? Array.prototype.slice.call(grid.children) : [];
  var intros = all.filter(function (el) { return el.classList.contains('art-intro'); });
  var orig = [];
  all.forEach(function (el) {
    if (el.classList.contains('art-intro')) return;
    if (el.classList.contains('art-group')) intros.forEach(function (x) { if (x.getAttribute('data-before') === el.id) orig.push(x); });
    orig.push(el);
  });
  intros.forEach(function (x) { if (orig.indexOf(x) < 0) orig.push(x); });
  var keyed = [];
  (function () {
    var groups = [], cur = null;
    orig.forEach(function (el, i) {
      if (el.classList.contains('art-intro')) return;
      if (el.classList.contains('art-group')) { cur = { el: el, min: 999, items: [] }; groups.push(cur); return; }
      var r = parseFloat(el.getAttribute('data-route'));
      if (!cur) { cur = { el: null, min: 999, items: [] }; groups.push(cur); }
      if (!isNaN(r) && r < cur.min) cur.min = r;
      cur.items.push({ el: el, r: isNaN(r) ? 999 : r, i: i });
    });
    groups.forEach(function (g) {
      if (g.el) keyed.push({ el: g.el, k: [g.min, -1, 0] });
      g.items.forEach(function (it) { keyed.push({ el: it.el, k: [g.min, it.r, it.i] }); });
    });
    intros.forEach(function (x) { keyed.push({ el: x, k: [parseFloat(x.getAttribute('data-g')), parseFloat(x.getAttribute('data-r')), 0] }); });
    keyed.sort(function (a, b) { return a.k[0] - b.k[0] || a.k[1] - b.k[1] || a.k[2] - b.k[2]; });
  })();
  // sketchbook videos follow the trip too: by year of the drawings, inside a year by the route; the pocket sketchbook (2025 to 2026) closes the list
  var VK = { 'sketch-3': 1, 'sketch-5': 2, 'sketch-6': 3, 'sketch-7': 4, 'sketch-1': 5, 'sketch-2': 6, 'sketch-4a': 7, 'sketch-4b': 8 };
  var vwrap = null, vorig = [];
  document.querySelectorAll('.hq-videos').forEach(function (w) { if (!vwrap && w.querySelector('video[src*="sketch-"]')) vwrap = w; });
  if (vwrap) vorig = Array.prototype.slice.call(vwrap.children);
  function vkey(f) { var v = f.querySelector('video'), m = v && /(sketch-[\w]+)\.mp4/.exec(v.getAttribute('src') || ''); return m && VK[m[1]] != null ? VK[m[1]] : 99; }
  function order(r) {
    if (!grid) return;
    (r ? keyed.map(function (x) { return x.el; }) : orig).forEach(function (el) { grid.appendChild(el); });
    grid.setAttribute('data-view', r ? 'route' : 'country');
    if (vwrap) (r ? vorig.slice().sort(function (a, b) { return vkey(a) - vkey(b); }) : vorig).forEach(function (el) { vwrap.appendChild(el); });
  }
  // a third layout: only the country ribbons with the author's photo and the country stories; the catalogue and the videos step aside
  var best = document.getElementById('best'), hideInBest = [];
  if (best) {
    document.querySelectorAll('main section').forEach(function (sec) { if (sec !== best && (sec.querySelector('[data-art]') || sec.querySelector('video[src*="sketch-"]'))) hideInBest.push(sec); });
    best.hidden = true;
    best.addEventListener('click', function (e) {
      var a = e.target.closest('a.best-item'), fig = e.target.closest('.best-slides'), id = null;
      if (a) id = a.getAttribute('href').slice(1);
      else if (fig) { var on = fig.querySelector('.hero-slide.is-on'), h = on && on.getAttribute('data-href'); if (h) id = h.slice(1); }
      if (!id) return; e.preventDefault();
      set('country');
      var t = document.getElementById(id); if (!t) return;
      setTimeout(function () {
        t.scrollIntoView({ behavior: 'smooth', block: 'center' });
        t.classList.add('is-found'); setTimeout(function () { t.classList.remove('is-found'); }, 2400);
        try { history.replaceState(null, '', '#' + id); } catch (e2) {}
      }, 60);
    });
  }
  function set(v) {
    var b3 = v === 'best' && !!best, r = v === 'route';
    box.hidden = r || b3; seq.hidden = !r || b3;
    if (best) { best.hidden = !b3; hideInBest.forEach(function (sec) { sec.hidden = b3; }); }
    order(r);
    bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-route-view') === v)); });
    try { localStorage.setItem('route-view', v); } catch (e) {}
  }
  order(false);
  bar.addEventListener('click', function (e) { var b = e.target.closest('[data-route-view]'); if (b) set(b.getAttribute('data-route-view')); });
  var saved = null; try { saved = localStorage.getItem('route-view'); } catch (e) {}
  if (saved === 'route' || (saved === 'best' && best)) set(saved);
})();

/* art: place pictograms next to the numbers in the place lists */
(function () {
  var lists = document.querySelectorAll('.route-places li, .route-seq li');
  if (!lists.length) return;
  var NS = 'http://www.w3.org/2000/svg';
  lists.forEach(function (li) {
    var num = li.querySelector('.route-num');
    if (!num || li.querySelector('.route-ico')) return;
    var n = ('0' + parseInt(num.textContent, 10)).slice(-2);
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'route-ico'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('viewBox', '0 0 64 64');
    var use = document.createElementNS(NS, 'use');
    use.setAttribute('href', '/assets/img/places/places.svg?v=1#p' + n);
    svg.appendChild(use);
    num.insertAdjacentElement('afterend', svg);
  });
})();

/* statistics for promotion, sent to GoatCounter as events: which drawing or picture is opened full screen,
   which city is chosen on the route map, which city's drawings are looked at for 2 seconds, and on which page a visit starts */
function gcLater(path, title) {
  var n = 0; (function go() {
    if (window.goatcounter && window.goatcounter.count) { try { window.goatcounter.count({ path: path, title: title || path, event: true }); } catch (e) {} return; }
    if (++n < 40) setTimeout(go, 250);
  })();
}
function gcPre() { return (typeof EN_UI !== 'undefined' && EN_UI) ? 'en-' : (typeof VI_UI !== 'undefined' && VI_UI) ? 'vi-' : ''; }
function gcPage() { return location.pathname.replace(/^\/(en|vi)\//, '/').replace(/index\.html$/, '').replace(/\/$/, '') || '/'; }
function trackOpen(im) {
  if (!im) return;
  var fig = im.closest('figure'), card = im.closest('.art-card');
  if (card) {
    var cap = card.querySelector('figcaption'), m = cap && cap.textContent.match(/(?:№|No\.|Số)\s*(\d+)/), t = card.querySelector('.art-title');
    gcLater(gcPre() + 'art-open/' + (m ? m[1] : '0'), t ? t.textContent.trim() : 'art-open'); return;
  }
  var f = (im.currentSrc || im.src || '').split('/').pop().replace(/\.(webp|jpe?g|png)$/i, '').replace(/-\d+w$/, '');
  gcLater(gcPre() + 'img-open' + gcPage() + '/' + f, (fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent.trim() : im.alt) || f);
}
document.addEventListener('click', function (e) {
  var x = e.target.closest && e.target.closest('.ex-strip .ex-item');
  if (x) { var im = x.querySelector('img'); gcLater(gcPre() + 'ex-open/' + (im ? (im.getAttribute('src') || '').split('/').pop().replace(/\.\w+$/, '') : '0'), x.textContent.trim()); }
}, true);
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.route-places a[href^="#"], .route-seq a[href^="#"]');
  if (!a) return;
  var li = a.closest('li'), n = li && li.querySelector('.route-num'); gcLater(gcPre() + 'art-city/' + (n ? n.textContent.trim() : a.getAttribute('href').slice(1)), a.textContent.trim());
}, true);
(function () {
  if (!('IntersectionObserver' in window)) return;
  var cards = document.querySelectorAll('.art-card[data-route]'); if (!cards.length) return;
  var names = {}; document.querySelectorAll('.route-places li').forEach(function (li) { var n = li.querySelector('.route-num'), a = li.querySelector('a, span:not(.route-num)'); if (n && a) names[parseInt(n.textContent, 10)] = a.textContent.trim(); });
  var done = {}, tm = new Map();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var r = parseInt(e.target.getAttribute('data-route'), 10);
      if (done[r]) { io.unobserve(e.target); return; }
      if (e.isIntersecting) tm.set(e.target, setTimeout(function () { if (done[r]) return; done[r] = 1; gcLater(gcPre() + 'art-seen/' + (r < 10 ? '0' : '') + r, names[r] || String(r)); }, 2000));
      else { clearTimeout(tm.get(e.target)); }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  cards.forEach(function (x) { io.observe(x); });
})();
(function () {
  try {
    if (sessionStorage.getItem('ai-entered')) return; sessionStorage.setItem('ai-entered', '1');
    var r = document.referrer, own = false; try { own = r && new URL(r).host === location.host; } catch (e) {}
    if (!own) gcLater(gcPre() + 'enter' + gcPage(), 'Вход на сайт');
  } catch (e) {}
})();

/* route map: dots grow into a pill with pictogram and name; capitals marked on wide screens */
(function () {
  var img = document.querySelector('img[src*="route-map"]');
  var list = document.querySelector('.route-places');
  if (!img || !list) return;
  var P = {"1":[9.19,66.78],"2":[6.78,65.07],"3":[21.78,65.89],"4":[14.5,57.11],"5":[16.16,44.24],"6":[24.97,38.19],"7":[23.41,34.74],"8":[22.16,30.23],"9":[18.5,7.73],"10":[20.12,6.45],"11":[19.19,11.41],"12":[24.38,15.3],"13":[23.53,28.62],"14":[62.56,52.3],"15":[68.97,38.36],"16":[68.47,35.16],"17":[67.62,31.97],"18":[78.78,28.22],"19":[79.22,30.76],"20":[82.53,27.8],"21":[85.91,43.72],"22":[86.28,46.18],"23":[88.97,57.34],"24":[86.69,58.29],"25":[86.22,61.71],"26":[81.16,62.04],"27":[21.47,83.95],"28":[27.03,83.85],"29":[57.97,35.62],"30":[60.53,31.94],"31":[56.28,33.75],"32":[72.78,53.65],"33":[75.97,59.61],"34":[84.09,43.39],"35":[82.47,29.87],"36":[72.72,23.85]};
  var CAP = { "7": [20.82, 35.22], "14": [59.83, 49.89], "15": [67.38, 41.27], "18": [78.78, 25.06], "33": [79.63, 56.91] };
  var fig = img.closest('figure'); if (!fig) return;
  var box = document.createElement('div'); box.className = 'rmap';
  var a = img.closest('a') || img.closest('picture');
  a.parentNode.insertBefore(box, a); box.appendChild(a);
  var hint = document.createElement('p'); hint.className = 'label muted rmap-hint';
  hint.textContent = L('Нажмите на точку, чтобы перейти к рисункам города', 'Tap a dot to jump to that city’s drawings');
  fig.appendChild(hint);
  var canHover = !!(window.matchMedia && matchMedia('(hover: hover)').matches);
  var pill = null, cur = null, pinned = false, tmr = 0;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function info(n) {
    var li = null;
    list.querySelectorAll('li').forEach(function (x) { var s = x.querySelector('.route-num'); if (s && parseInt(s.textContent, 10) === n) li = x; });
    if (!li) return null;
    var link = li.querySelector('a[href^="#"]');
    return { name: (link || li.querySelector('span:not(.route-num)') || li).textContent.trim(), link: link };
  }
  function close() {
    clearTimeout(tmr);
    if (pill) { pill.remove(); pill = null; }
    if (cur) cur.setAttribute('aria-expanded', 'false');
    cur = null; pinned = false; box.classList.remove('has-hot');
  }
  function soon() { clearTimeout(tmr); tmr = setTimeout(function () { if (!pinned) close(); }, 120); }
  function show(b, n, d) {
    clearTimeout(tmr);
    if (cur === b && pill) return;
    close();
    var nn = pad(n);
    var el = document.createElement(d.link ? 'a' : 'div');
    el.className = 'rmap-pill' + (d.link ? '' : ' is-empty');
    if (d.link) el.href = d.link.getAttribute('href');
    el.innerHTML = '<span class="rmap-pill-body"><svg class="rmap-ico" aria-hidden="true" viewBox="0 0 64 64"><use href="/assets/img/places/places.svg?v=1#p' + nn + '"></use></svg>' +
      '<span class="rmap-name">' + d.name + (d.link && !/^#intro-/.test(d.link.getAttribute('href')) ? '' : '<span class="rmap-none">' + L('рисунков пока нет', 'no drawings yet') + '</span>') + '</span>' +
      (d.link ? '<span class="rmap-arrow" aria-hidden="true">→</span>' : '') + '</span><span class="rmap-pill-dot">' + nn + '</span>';
    box.appendChild(el);
    var D = el.querySelector('.rmap-pill-dot').offsetWidth, full = D + el.querySelector('.rmap-pill-body').scrollWidth;
    var W = box.clientWidth, H = box.clientHeight, px = P[n][0] / 100 * W, py = P[n][1] / 100 * H;
    var left = px - full + D / 2 >= 4 && !(px - D / 2 + full <= W - 4 && P[n][0] < 50);
    el.classList.add(left ? 'is-left' : 'is-right');
    el.style.top = (py - D / 2) + 'px';
    if (left) el.style.right = (W - px - D / 2) + 'px'; else el.style.left = (px - D / 2) + 'px';
    el.style.width = D + 'px';
    el.getBoundingClientRect();
    el.style.width = full + 'px'; el.classList.add('is-open');
    el.addEventListener('mouseenter', function () { clearTimeout(tmr); });
    el.addEventListener('mouseleave', soon);
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (d.link) { close(); d.link.click(); } });
    pill = el; cur = b; b.setAttribute('aria-expanded', 'true'); box.classList.add('has-hot');
  }
  Object.keys(P).forEach(function (k) {
    var n = parseInt(k, 10), d = info(n); if (!d) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rmap-pin';
    b.style.left = P[k][0] + '%'; b.style.top = P[k][1] + '%';
    b.setAttribute('aria-label', pad(n) + ' ' + d.name); b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (cur === b && pinned) { close(); return; }
      show(b, n, d); pinned = true;
    });
    if (canHover) {
      b.addEventListener('mouseenter', function () { if (!pinned) show(b, n, d); });
      b.addEventListener('mouseleave', soon);
      if (d.link) { d.link.addEventListener('mouseenter', function () { if (!pinned) show(b, n, d); }); d.link.addEventListener('mouseleave', soon); }
    }
    box.appendChild(b);
    if (CAP[k]) {
      var c = document.createElement('span'); c.className = 'rmap-cap'; c.setAttribute('aria-hidden', 'true');
      c.style.left = CAP[k][0] + '%'; c.style.top = CAP[k][1] + '%';
      c.innerHTML = '<svg viewBox="0 0 64 64"><use href="/assets/img/places/places.svg?v=1#p' + pad(n) + '"></use></svg>';
      box.appendChild(c);
    }
  });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
  box.addEventListener('click', function (e) { if (pill && !e.target.closest('.rmap-pin,.rmap-pill')) { e.preventDefault(); close(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  if ('IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { box.classList.add('is-hinting'); setTimeout(function () { box.classList.remove('is-hinting'); }, 1800); io.disconnect(); } }); }, { threshold: 0.5 });
    io.observe(box);
  }
})();

/* project pages: the hero picture becomes a slideshow of the project's renders, and a set of drawings gets its own slideshow above the gallery; a tap scrolls to that picture below */
(function () {
  var SVC = /\/services\/(apartment-design|visualization|buildings)\//.test(location.pathname);
  if (!/\/projects\/[^/]+\//.test(location.pathname) && !SVC) return;
  function capOf(fig, img) { var c = fig && fig.querySelector('figcaption'); if (c && c.querySelector('.cap-arch')) { c = c.cloneNode(true); c.querySelector('.cap-arch').remove(); } return ((c && c.textContent) || img.getAttribute('alt') || '').trim(); }
  function slideOf(pic, target, on) {
    var p = pic.cloneNode(true); p.className = 'hero-slide' + (on ? ' is-on' : '');
    var im = p.querySelector('img'); if (im) { im.removeAttribute('width'); im.removeAttribute('height'); im.loading = on ? 'eager' : 'lazy'; }
    p.__target = target; return p;
  }
  function build(fig, pics, caps, cls) {
    fig.classList.add("hero-slides", "js-built"); if (cls) fig.classList.add(cls);
    fig.setAttribute('data-caps', caps.join('|'));
    var box = fig.querySelector('div') || fig; box.innerHTML = '';
    pics.forEach(function (x, k) { var sl = slideOf(x.pic, x.target, k === 0); sl.__go = x.go;
      if (x.other) { var t = document.createElement('span'); t.className = 'hs-name label'; t.textContent = caps[k]; sl.classList.add('is-other'); sl.appendChild(t); }
      box.appendChild(sl); });
    var fc = fig.querySelector('figcaption'); if (!fc) { fc = document.createElement('figcaption'); fc.className = 'credit label muted'; fig.appendChild(fc); }
    fc.textContent = caps[0];
  }
  // 1. hero: renders of the project (drawings excluded)
  var hero = document.querySelector('article.hero figure');
  if (SVC) {
    // service pages: the slideshow opens the page, like on the home page, made of every example picture below
    var grid = document.querySelector('article.hero .grid');
    if (!hero || !hero.querySelector('picture')) { hero = document.createElement('figure'); hero.innerHTML = '<div class="ratio-std"></div>'; hero.__empty = true; }
    hero.className = 's-12'; if (grid) grid.insertBefore(hero, grid.firstChild);
    var art = document.querySelector('article.hero'); if (art) art.classList.add('has-top-slides');
  }
  if (hero && (hero.querySelector('picture') || hero.__empty)) {
    var list = hero.__empty ? [] : [{ pic: hero.querySelector('picture'), target: null }], caps = hero.__empty ? [] : [capOf(hero, hero.querySelector('img'))];
    document.querySelectorAll('main figure:not(.drawing)').forEach(function (f) {
      if (f === hero || f.closest('article.hero') || f.closest('.hero-slides') || f.classList.contains('hq-video')) return;
      var pc = f.querySelector('picture'); if (!pc || !pc.querySelector('img')) return;
      var hi = hero.querySelector && hero.querySelector('img'); if (hi && hi.getAttribute('src') === pc.querySelector('img').getAttribute('src')) return; // the same picture is not shown twice in one slideshow
      if (SVC && /alfabank/i.test(pc.querySelector('img').getAttribute('src') || '')) return; // Alfa-Bank stays out of the service slideshows, as the author asked
      list.push({ pic: pc, target: f }); caps.push(capOf(f, pc.querySelector('img')));
    });
    // after this project come the others of the same kind in order of views (23.11.2026-02.01.2027, without Vietnam); the caption leads to the project; on phones the name of another house also stands above its picture
    if (!SVC) {
      var FAM = [
        [['metallurgov-56', 'metal56-full', 'Улица Металлургов, 56', 'Metallurgov Street, 56'], ['beskudnikovsky-3', 'beskud3-hero', 'Бескудниковский бульвар, 3', 'Beskudnikovsky Boulevard, 3'], ['dmitrovskoe-70', 'dmitr70-hero', 'Дмитровское шоссе, 70', 'Dmitrovskoye Highway, 70'], ['beskudnikovsky-5', 'beskud5-street', 'Бескудниковский бульвар, 5', 'Beskudnikovsky Boulevard, 5']],
        [['mountain-house', 'mountain-closeup', 'Mountain House', 'Mountain House', '?v=2'], ['sminex', 'sminex', 'Микрорайон для Sminex', 'Sminex Neighbourhood'], ['art-quarter', 'art-quarter-axo-level2', 'Арт. Квартал', 'Art. Quarter'], ['divnoye', 'divnoye-facade', 'Дивное', 'Divnoye'], ['butovsky', 'butovsky-night', '1-й Бутовский', 'First Butovsky']],
        [['manezh', 'manezh', 'Манеж', 'Manezh'], ['level-mfc', 'level-facade', 'МФК для LEVEL GROUP', 'LEVEL GROUP Mixed-Use Complex']],
        [['apartment', 'apt2-viz-kitchen-32', 'Квартира 61', 'Apartment 61', '?v=3'], ['open-space-cell', 'lebedev-final-2', 'Open-Space Cell', 'Open-Space Cell'], ['open-space-alfabank', '', 'Open-Space для Альфа-Банка', 'Open-Space for Alfa-Bank']]
      ];
      var ALSO = {'metallurgov-56': 'metal56-facade', 'beskudnikovsky-3': 'beskud3-winter', 'dmitrovskoe-70': 'dmitr70-balconies', 'beskudnikovsky-5': 'beskud5-corner'};
      var FAM_VI = {'metallurgov-56': 'Phố Metallurgov, 56', 'beskudnikovsky-3': 'Đại lộ Beskudnikovsky, 3', 'dmitrovskoe-70': 'Đường cao tốc Dmitrovskoye, 70', 'beskudnikovsky-5': 'Đại lộ Beskudnikovsky, 5', 'sminex': 'Khu dân cư Sminex', 'level-mfc': 'Tổ hợp đa chức năng LEVEL GROUP', 'apartment': 'Căn hộ 61'};
      var me = (/\/projects\/([^/]+)\//.exec(location.pathname) || [])[1], pre = VI_UI ? '/vi' : EN_UI ? '/en' : '';
      FAM.forEach(function (fam, fi) {
        var own = fam.some(function (x) { return x[0] === me; }), all = fi === 0 && me === 'renovation';
        if (!own && !all) return;
        fam.forEach(function (x, k) {
          if (x[0] === me || !x[1]) return; // Alfa-Bank is not shown inside other slideshows, as the author asked
          var go = pre + (x[0] === 'apartment' ? '/services/apartment-design/index.html' : '/projects/' + x[0] + '/index.html');
          // the Renovation page shows two pictures of every house, the whole house first, then a detail
          (all ? [x[1], ALSO[x[0]]] : [x[1]]).forEach(function (file, n) {
          if (all && k === 0 && n === 0) { list[0].go = go; return; }
          var pc = document.createElement('picture'), v = x[4] || '', src = '/assets/img/projects/' + file, nm = VI_UI ? FAM_VI[x[0]] || x[3] : EN_UI ? x[3] : x[2];
          pc.innerHTML = '<source type="image/webp" data-srcset="' + src + '.webp' + v + '"><img data-src="' + src + '.jpg' + v + '" alt="" decoding="async">';
          pc.querySelector('img').alt = nm;
          list.push({ pic: pc, target: null, go: go, other: !all && fi === 0 }); caps.push(nm + (fi !== 0 ? '' : VI_UI ? ' · tái thiết nhà ở' : EN_UI ? ' · housing renewal' : ' · реновация'));
          });
        });
      });
    }
    // a picture chosen in the home slideshow (#pic-name) opens this slideshow on that same picture
    var pm = /^#pic-([\w-]+)$/.exec(location.hash), at = -1;
    if (pm) list.forEach(function (x, k) { var im = x.pic.querySelector('img'); if (at < 0 && im && (im.getAttribute('src') || '').indexOf('/' + pm[1] + '.') > -1) at = k; });
    if (at > 0) { list = list.slice(at).concat(list.slice(0, at)); caps = caps.slice(at).concat(caps.slice(0, at)); }
    if (list.length > 1) { var d = hero.querySelector('div'); if (d) d.className = 'ratio-std'; build(hero, list, caps, 'proj-slides'); if (at > -1) hero.__picHere = true; }
  }
  // 2. drawings: a slideshow above each gallery that holds two or more drawings
  document.querySelectorAll('main .jgallery').forEach(function (g) {
    if (g.hasAttribute('data-no-sheets')) return; // the author turned the drawings slideshow off for this gallery
    var dr = g.querySelectorAll('figure.drawing'); if (dr.length < 2) return;
    var pv = g.previousElementSibling; if (pv && pv.classList.contains('sheet-slides')) return;
    var fig = document.createElement('figure'); fig.innerHTML = '<div class="ratio-std"></div>';
    var l = [], c = [];
    dr.forEach(function (f) { var pc = f.querySelector('picture'); if (pc) { l.push({ pic: pc, target: f }); c.push(capOf(f, pc.querySelector('img'))); } });
    build(fig, l, c, 'sheet-slides'); g.parentNode.insertBefore(fig, g);
  });
})();

(function () { var hd = document.querySelector('header'); if (hd) document.documentElement.style.setProperty('--hdr-h', hd.offsetHeight + 'px'); })();
/* slideshow on the whole screen: opens by a tap, or by itself when the phone is turned sideways while the slideshow is on screen; turning the phone back closes it */
function fullView(fig, slides, caps, load, now, set, byTap) {
  var box = null, k = 0, n = slides.length, turned = false, seen = false, side = window.matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 560px)');
  function build() {
    box = document.createElement('div'); box.className = 'lb lb-full'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<img class="lb-img" alt=""><p class="lb-cap label"></p><button class="lb-btn lb-close" type="button" aria-label="' + L('Закрыть', 'Close') + '">×</button><button class="lb-btn lb-prev" type="button" aria-label="' + L('Предыдущее', 'Previous') + '">‹</button><button class="lb-btn lb-next" type="button" aria-label="' + L('Следующее', 'Next') + '">›</button>';
    document.body.appendChild(box);
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { put(k - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { put(k + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) put(k + (dx < 0 ? 1 : -1)); });
    document.addEventListener('keydown', function (e) { if (box.hidden) return; if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') put(k - 1); else if (e.key === 'ArrowRight') put(k + 1); });
  }
  function put(x) {
    k = (x + n) % n; load(slides[k]); load(slides[(k + 1) % n]);
    var im = slides[k].querySelector('img'), big = box.querySelector('.lb-img');
    big.src = im.currentSrc || im.src; big.alt = im.alt;
    var c = box.querySelector('.lb-cap'), t = document.createElement('span'); t.className = 'lb-text'; t.textContent = caps[k] ? (document.documentElement.lang === 'vi' ? V(caps[k]) : caps[k]) + ' · ' : '';
    c.textContent = ''; c.appendChild(t); c.appendChild(document.createTextNode((k + 1) + '\u00a0/\u00a0' + n));
  }
  function open(t) { if (!box) build(); if (!box.hidden) return; turned = t; put(now()); box.hidden = false; fig.classList.add('is-paused'); document.documentElement.style.overflow = 'hidden'; }
  function close() { if (!box || box.hidden) return; box.hidden = true; document.documentElement.style.overflow = ''; fig.classList.remove('is-paused'); set(k); }
  if (byTap) { fig.style.cursor = 'zoom-in'; fig.addEventListener('click', function (e) { if (!e.target.closest('figcaption, a, button')) open(false); }); }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].intersectionRatio > 0.6; }, { threshold: [0, 0.6, 1] }).observe(fig.querySelector('.ratio-std') || fig);
  var turn = function () { if (side.matches) { if (seen && !document.querySelector('.lb:not([hidden]), .vv:not([hidden])')) open(true); } else if (turned) close(); };
  if (side.addEventListener) side.addEventListener('change', turn); else if (side.addListener) side.addListener(turn);
}

/* hero slideshow: a new picture every 5 seconds with a 1 second cross-fade; a thin line under the picture fills up until the next one, with the number of the picture beside it; pauses while the tab is hidden or the mouse is over it */
(function () {
  document.querySelectorAll('.hero-slides').forEach(function (fig) {
    var slides = fig.querySelectorAll('.hero-slide'); if (slides.length < 2) return;
    var caps = (fig.getAttribute('data-caps') || '').split('|'), cap = fig.querySelector('figcaption');
    var i = 0, n = slides.length;
    // only the picture on screen and the next one are loaded, the rest wait for their turn
    function load(x) { x.querySelectorAll('[data-srcset],[data-src]').forEach(function (e) { ['srcset', 'src'].forEach(function (k) { var v = e.getAttribute('data-' + k); if (v) { e.setAttribute(k, v); e.removeAttribute('data-' + k); } }); }); var im = x.querySelector('img'); if (im) im.loading = 'eager'; }
    var meta = document.createElement('div'); meta.className = 'hs-meta'; meta.setAttribute('aria-hidden', 'true');
    meta.innerHTML = '<span class="hs-bar"><span class="hs-fill"></span></span><span class="hs-count label"></span>';
    var fill = meta.querySelector('.hs-fill'), count = meta.querySelector('.hs-count');
    var box = fig.querySelector('.ratio-std'); (box || slides[0]).insertAdjacentElement('afterend', meta);
    if (fig.closest('#apartment') && !VI_UI) {
      var dn = document.createElement('a'); dn.className = 'hs-down label'; dn.href = '#apartment-offer';
      dn.innerHTML = '<span>' + L('Дизайн-проект квартиры, цены и примеры', 'Apartment design, prices and examples') + '</span><span aria-hidden="true">↓</span>';
      fig.appendChild(dn);
      dn.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); var h = document.querySelector('#apartment h1'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    }
    var fitBox = box && (fig.id === '' || true) && (fig.closest('#apartment') || fig.classList.contains('proj-slides')) ? function () {
      box.style.removeProperty('height'); return; // the frame has fixed edges now, its height no longer follows the picture
      var im = slides[i].querySelector('img'); if (!im) return;
      var go = function () { var h = slides[i].offsetHeight; if (h) box.style.setProperty('height', h + 'px', 'important'); };
      if (im.complete && im.naturalWidth) go(); else im.addEventListener('load', go, { once: true });
    } : function () {};
    window.addEventListener('resize', function () { fitBox(); });
    // drawings: the frame takes the proportion of the sheet on screen, so a sheet never gets white fields at its sides
    function sheetFit() {
      if (!fig.classList.contains('sheet-slides')) return;
      var im = slides[i].querySelector('img'); if (!im) return;
      var set = function () { var w = im.naturalWidth || +im.getAttribute('width'), h = im.naturalHeight || +im.getAttribute('height'); if (w && h) fig.style.setProperty('--r', (w / h).toFixed(4)); };
      set(); if (!im.naturalWidth) im.addEventListener('load', set, { once: true });
    }
    function show() { fig.classList.toggle('is-go', !!slides[i].__go); sheetFit(); count.textContent = (i + 1) + ' / ' + n; fitBox(); fill.classList.remove('is-run'); void fill.offsetWidth; fill.classList.add('is-run'); }
    function step() {
      var old = slides[i]; slides.forEach(function (x) { x.classList.remove('is-prev'); });
      old.classList.add('is-prev'); old.classList.remove('is-on'); i = (i + 1) % n; slides[i].classList.add('is-on');
      setTimeout(function () { if (!old.classList.contains('is-on')) old.classList.remove('is-prev'); }, 1600);
      load(slides[(i + 1) % n]);
      if (cap && caps[i]) { cap.style.opacity = 0; setTimeout(function () { cap.textContent = document.documentElement.lang === 'vi' ? V(caps[i]) : caps[i]; cap.style.opacity = 1; }, 400); }
      show();
    }
    fill.addEventListener('animationend', step);
    fig.addEventListener('click', function (e) {
      // a tap on the picture opens it on the whole screen, a tap on the caption goes to that picture on the page
      var fc = e.target.closest('figcaption'), tg = fc ? slides[i].__target : null, h = (fc && slides[i].__go) || slides[i].getAttribute('data-href');
      if (typeof gcLater === 'function') gcLater(gcPre() + 'hero-tap' + gcPage().replace(/^\/$/, '/home') + '/' + (i + 1), caps[i] || ('slide ' + (i + 1)));
      if (tg) { tg.scrollIntoView({ behavior: 'smooth', block: 'center' }); tg.classList.add('is-target'); setTimeout(function () { tg.classList.remove('is-target'); }, 3200); }
      else if (h) location.href = h;
    });
    if (slides[0].getAttribute('data-href')) fig.style.cursor = 'pointer';
    if ((slides[1].__target || slides[1].__go) && cap) cap.style.cursor = 'pointer';
    fullView(fig, slides, caps, load, function () { return i; }, function (k) {
      slides.forEach(function (x) { x.classList.remove('is-prev', 'is-on'); }); i = k; load(slides[i]); load(slides[(i + 1) % n]); slides[i].classList.add('is-on');
      if (cap && caps[i]) cap.textContent = document.documentElement.lang === 'vi' ? V(caps[i]) : caps[i];
      show();
    }, !slides[0].getAttribute('data-href'));
    load(slides[1]);
    document.addEventListener('visibilitychange', function () { fig.classList.toggle('is-paused', document.hidden); });
    if (window.matchMedia && matchMedia('(hover: hover)').matches) { fig.addEventListener('mouseenter', function () { fig.classList.add('is-paused'); }); fig.addEventListener('mouseleave', function () { fig.classList.remove('is-paused'); }); }
    show();
  });
})();

/* a picture link from the home slideshow (#pic-name): scroll to that picture on the page and mark it for a moment */
(function () {
  var m;
  function go() {
    m = /^#pic-([\w-]+)$/.exec(location.hash); if (!m) return;
    var ph = document.querySelector('.proj-slides');
    if (ph && ph.__picHere) { window.scrollTo(0, 0); return; } // the project slideshow at the top already shows it
    var img = null;
    document.querySelectorAll('img').forEach(function (i) { if (!img && (i.getAttribute('src') || '').indexOf('/' + m[1] + '.') > -1 && !i.closest('.hero-slides')) img = i; });
    if (!img) return;
    var box = img.closest('figure') || img;
    img.loading = 'eager';
    // pictures above may still be loading and push the target down, so aim again a few times until the reader scrolls
    var stop = false, cancel = function () { stop = true; };
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, cancel, { once: true, passive: true }); });
    [0, 250, 700, 1300, 2200].forEach(function (ms) { setTimeout(function () { if (!stop) box.scrollIntoView({ block: 'center' }); }, ms); });
    box.classList.add('is-target'); setTimeout(function () { box.classList.remove('is-target'); }, 3200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('hashchange', go); // links inside the same page, such as the scope list
})();

/* computer: the project slideshow frame takes the proportions of its first picture (not narrower than 4:3), so that picture fills the full text width and its edges line up with the title and the pictogram */
(function () {
  var box = document.querySelector('#main .proj-slides .ratio-std'); if (!box) return;
  var img = box.querySelector('img'); if (!img) return;
  var set = function () {
    if (!window.matchMedia('(min-width: 720px)').matches) { box.style.removeProperty('aspect-ratio'); return; }
    var w = img.naturalWidth, h = img.naturalHeight; if (!w || !h) return;
    box.style.setProperty('aspect-ratio', String(Math.max(w / h, 4 / 3)), 'important');
  };
  if (img.complete) set(); else img.addEventListener('load', set);
  window.addEventListener('resize', set);
})();

/* art: best by country, arrows beside each ribbon so it is clear that it scrolls sideways; they hide when there is nothing more to show */
(function () {
  var strips = document.querySelectorAll('.best .best-strip'); if (!strips.length) return;
  var en = /^en/.test(document.documentElement.lang);
  strips.forEach(function (st) {
    var nav = document.createElement('div'); nav.className = 'best-nav';
    var prev = document.createElement('button'), next = document.createElement('button');
    prev.type = next.type = 'button'; prev.className = next.className = 'btn btn--small best-arrow';
    prev.textContent = '←'; next.textContent = '→';
    prev.setAttribute('aria-label', en ? 'Previous works' : 'Предыдущие работы'); next.setAttribute('aria-label', en ? 'More works' : 'Ещё работы');
    nav.appendChild(prev); nav.appendChild(next);
    st.parentNode.querySelector('.best-text').appendChild(nav);
    function step(d) { st.scrollBy({ left: d * st.clientWidth * 0.8, behavior: 'smooth' }); }
    prev.addEventListener('click', function () { step(-1); }); next.addEventListener('click', function () { step(1); });
    function upd() { var max = st.scrollWidth - st.clientWidth - 2; prev.disabled = st.scrollLeft <= 2; next.disabled = st.scrollLeft >= max; nav.hidden = max <= 0; }
    st.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); window.addEventListener('load', upd); upd();
  });
})();

/* art, best by country on a computer: the author's photo frame ends exactly on the line where the drawings frame ends; if the story is too long for that, the photo simply follows the story */
(function () {
  var best = document.getElementById('best'); if (!best) return;
  function fit() {
    var wide = window.matchMedia('(min-width: 1200px)').matches;
    best.querySelectorAll('.best-country').forEach(function (c) {
      var ph = c.querySelector('.best-text > .best-photo-slides, .best-text > .best-photo'), sf = c.querySelector('.best-slides .ratio-std'), tx = c.querySelector('.best-text');
      if (!ph || !sf) return;
      ph.style.removeProperty('margin-top'); ph.style.removeProperty('width'); ph.style.removeProperty('max-width');
      if (!wide || best.hidden) return;
      var pf = ph.querySelector('.ratio-std') || ph.querySelector('img'); if (!pf) return;
      var last = ph.previousElementSibling; while (last && last.offsetHeight === 0) last = last.previousElementSibling;
      var textEnd = last ? last.getBoundingClientRect().bottom : tx.getBoundingClientRect().top;
      var target = sf.getBoundingClientRect().bottom, colW = tx.getBoundingClientRect().width;
      var ratio = pf.offsetWidth ? pf.offsetHeight / pf.offsetWidth : 1;
      var room = target - textEnd - 20; if (room < 120) return;
      var w = Math.min(colW, room / ratio);
      ph.style.setProperty('width', w + 'px', 'important'); ph.style.setProperty('max-width', 'none', 'important');
      var h = w * ratio;
      ph.style.setProperty('margin-top', (target - h - textEnd) + 'px', 'important');
    });
  }
  window.addEventListener('resize', fit); window.addEventListener('load', fit);
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(best);
  document.addEventListener('click', function (e) { if (e.target.closest('[data-route-view]')) setTimeout(fit, 30); });
  fit();
})();

/* brief forms: under the object type, the projects of that type on the site, so the client can see an example */
(function () {
  var lang = document.documentElement.lang, pre = lang === 'en' ? '/en' : lang === 'vi' ? '/vi' : '';
  var NAMES = {
    'mountain-house': ['Mountain House', 'Mountain House'],
    'open-space-cell': ['Open-Space Cell', 'Open-Space Cell'],
    'open-space-alfabank': ['Open-Space для Альфа-Банка', 'Open-Space for Alfa-Bank', 'Open-Space cho Alfa-Bank'],
    'butovsky': ['1-й Бутовский', 'First Butovsky'],
    'sminex': ['Микрорайон для Sminex', 'Sminex Neighbourhood', 'Khu dân cư Sminex'],
    'level-mfc': ['МФК для LEVEL GROUP', 'LEVEL GROUP Mixed-Use Complex', 'Tổ hợp đa chức năng LEVEL GROUP'],
    'divnoye': ['Дивное', 'Divnoye'],
    'art-quarter': ['Арт. Квартал', 'Art. Quarter'],
    'manezh': ['Манеж', 'Manezh'],
    'beskudnikovsky-3': ['Бескудниковский бульвар, 3', 'Beskudnikovsky Boulevard, 3', 'Đại lộ Beskudnikovsky, 3'],
    'beskudnikovsky-5': ['Бескудниковский бульвар, 5', 'Beskudnikovsky Boulevard, 5', 'Đại lộ Beskudnikovsky, 5'],
    'dmitrovskoe-70': ['Дмитровское шоссе, 70', 'Dmitrovskoye Highway, 70', 'Đường cao tốc Dmitrovskoye, 70'],
    'metallurgov-56': ['Улица Металлургов, 56', 'Metallurgov Street, 56', 'Phố Metallurgov, 56']
  };
  // the project the client came from ("I want the same") goes first and is marked
  var LIKE = (/[?&]like=([^&#]+)/.exec(location.search) || [])[1] || '';
  // hotel: LEVEL, facade concept and hotel layouts (approved by the author 25.12.2026)
  // by the order of the type buttons: apartment, house, hotel, restaurant, office, residential complex, other
  var BY = [['apt', 'apt1461'], ['mountain-house'], ['level-mfc'], ['art-quarter', 'manezh'], ['open-space-cell', 'level-mfc', 'open-space-alfabank'], ['beskudnikovsky-3', 'mountain-house', 'beskudnikovsky-5', 'dmitrovskoe-70', 'metallurgov-56', 'butovsky', 'divnoye', 'sminex'], ['all']];
  // where the type buttons carry a key (several types can be chosen), the examples go by key
  var BYK = { flat: BY[0], house: BY[1], hotel: BY[2], cafe: BY[3], office: BY[4], resid: BY[5], landscape: ['mountain-house', 'art-quarter', 'manezh'], sport: ['manezh'], other: BY[6] };
  var TXT = { ru: 'Похожие проекты на сайте', en: 'Similar projects on the site', vi: 'Các dự án tương tự trên trang' };
  var APT = { ru: 'Квартира 61', en: 'Apartment 61', vi: 'Căn hộ 61' }, ALL = { ru: 'Все проекты', en: 'All projects', vi: 'Tất cả dự án' };
  var lk = lang === 'en' ? 'en' : lang === 'vi' ? 'vi' : 'ru';
  [['type', 'b-type-ex'], ['e-type', 'e-type-ex']].forEach(function (p) {
    var radios = document.querySelectorAll('input[name="' + p[0] + '"]'); if (!radios.length) return;
    var field = radios[0].closest('fieldset'); if (!field) return;
    var box = document.createElement('p'); box.className = 'muted bf-req type-ex'; box.id = p[1]; box.hidden = true;
    field.insertAdjacentElement('afterend', box);
    function upd() {
      var list = [];
      Array.prototype.forEach.call(radios, function (r, i) { if (!r.checked) return; (r.dataset.k ? BYK[r.dataset.k] : BY[i] || []).forEach(function (k) { if (list.indexOf(k) < 0) list.push(k); }); });
      if (list.length > 1 && list.indexOf('all') > -1) list.splice(list.indexOf('all'), 1);
      if (LIKE && list.indexOf(LIKE) > -1) { list.splice(list.indexOf(LIKE), 1); list.unshift(LIKE); }
      box.innerHTML = '';
      if (!list.length) { box.hidden = true; return; }
      var t = document.createElement('span'); t.textContent = TXT[lk]; box.appendChild(t);
      var row = document.createElement('span'); row.className = 'type-ex-row'; box.appendChild(row);
      list.forEach(function (k) {
        var a = document.createElement('a'); a.className = 'btn btn--small';
        if (k === 'apt') { a.href = pre + '/services/apartment-design/index.html#example-2'; a.textContent = APT[lk]; }
        else if (k === 'apt1461') { a.href = pre + '/services/apartment-design/index.html#example'; a.textContent = { ru: 'Апартаменты 1461', en: 'Apartment 1461', vi: 'Căn hộ 1461' }[lk]; }
        else if (k === 'all') { a.href = pre + '/index.html#projects'; a.textContent = ALL[lk]; }
        else { a.href = pre + '/projects/' + k + '/index.html'; a.textContent = lk === 'ru' ? NAMES[k][0] : lk === 'vi' ? (NAMES[k][2] || NAMES[k][1]) : NAMES[k][1]; }
        if (k === LIKE) { a.className = 'btn btn--small btn--signal'; a.setAttribute('aria-current', 'true'); }
        a.setAttribute('data-goatcounter-click', 'brief-example/' + k);
        row.appendChild(a);
      });
      box.hidden = false;
    }
    Array.prototype.forEach.call(radios, function (r) { r.addEventListener('change', upd); });
    upd(); setTimeout(upd, 300);
    // buttons elsewhere on the page choose the type from code, without a change event
    if (p[0] === 'type' && window.briefSync) { var bs = window.briefSync; window.briefSync = function () { bs.apply(this, arguments); upd(); }; }
  });
})();

/* "Хочу так же" on a project page: the brief on the home page opens with the fields that fit this project already chosen; the client can change any of them */
(function () {
  var pm = /\/projects\/([^/]+)\//.exec(location.pathname);
  if (pm) {
    var h1 = document.querySelector('main h1'), nm = h1 ? h1.textContent.trim() : '';
    document.querySelectorAll('a[href*="#brief"]').forEach(function (a) {
      var h = a.getAttribute('href'); if (/[?&]like=/.test(h)) return;
      a.setAttribute('href', h.replace('#brief', '?like=' + pm[1] + '&n=' + encodeURIComponent(nm) + '#brief'));
    });
    return;
  }
  var q = new URLSearchParams(location.search), slug = q.get('like'); if (!slug) return;
  var form = document.getElementById('brief-form'); if (!form) return;
  // object types of each project (several where the project has them); pages without keyed buttons take the first one by order
  var POS = ['flat', 'house', 'hotel', 'cafe', 'office', 'resid', 'other'];
  // classification by the portfolio: every type the object has
  var MAP = {
    'mountain-house': ['house', 'landscape'], 'manezh': ['sport', 'public', 'landscape'], 'open-space-cell': ['office'], 'open-space-alfabank': ['office'],
    'level-mfc': ['office', 'hotel', 'public'], 'art-quarter': ['office', 'cafe', 'public', 'landscape'], 'butovsky': ['resid'], 'sminex': ['resid'], 'divnoye': ['resid'],
    'beskudnikovsky-3': ['resid'], 'beskudnikovsky-5': ['resid'], 'dmitrovskoe-70': ['resid'], 'metallurgov-56': ['resid']
  };
  var m = MAP[slug]; if (!m) return;
  // the browser must not put back what was chosen on an earlier visit over these types
  var lang = document.documentElement.lang, nm = q.get('n') || '';
  var types = form.querySelectorAll('input[name="type"]'), keyed = types[0] && types[0].dataset.k;
  Array.prototype.forEach.call(types, function (r) { r.setAttribute('autocomplete', 'off'); });
  function applyLike() {
    Array.prototype.forEach.call(types, function (r, i) {
      var k = keyed ? r.dataset.k : POS[i];
      // one request is one object: only the project's main type is chosen, the client can pick another himself
    var on = k === m[0] || (k === 'landscape' && m.indexOf('landscape') > -1);
      r.checked = on;
    });
    if (types[0]) { var ev = document.createEvent('Event'); ev.initEvent('change', true, true); types[0].dispatchEvent(ev); }
  }
  applyLike();
  // browsers restore old form state after scripts run (reload, back, cached page): set the types again then
  window.addEventListener('load', function () { setTimeout(applyLike, 50); });
  window.addEventListener('pageshow', function () { setTimeout(applyLike, 50); });
  setTimeout(applyLike, 700);
  // what to get (concept, visualisation, project) the client chooses himself: only the object type is set
  var task = document.getElementById('b-task');
  if (task && !task.value) task.value = lang === 'en' ? 'I want the same' : lang === 'vi' ? 'Tôi muốn giống như vậy' : 'Хочу так же';
  if (typeof gcLater === 'function') gcLater('brief-like/' + slug, 'Хочу так же: ' + slug);
})();


/* brief: one object per request; landscaping alone or together with one building (an apartment has none).
   A chosen building can be clicked again to leave landscaping alone. Same rule in the short and the detailed brief. */
[['brief-form', 'b-type-', 'type'], ['bf-form', 'e-type-', 'e-type']].forEach(function (c) {
  var form = document.getElementById(c[0]); if (!form) return;
  var land = document.getElementById(c[1] + '7'), flat = document.getElementById(c[1] + '0'); if (!land) return;
  var radios = form.querySelectorAll('input[name="' + c[2] + '"][type="radio"]');
  function fire(el) { var ev = document.createEvent('Event'); ev.initEvent('change', true, true); el.dispatchEvent(ev); }
  Array.prototype.forEach.call(radios, function (r) {
    var was = false;
    r.addEventListener('mousedown', function () { was = r.checked; });
    r.parentNode.addEventListener('mousedown', function () { was = r.checked; });
    r.addEventListener('click', function () {
      if (was && land.checked) { r.checked = false; was = false; fire(r); return; }
      if (r === flat && land.checked) { land.checked = false; fire(land); }
    });
  });
  land.addEventListener('change', function () {
    if (land.checked && flat && flat.checked) { flat.checked = false; fire(flat); }
  });
});

/* brief: "not sure yet" and the other options exclude each other */
document.addEventListener('change', function (e) {
  var t = e.target;
  if (!t || t.type !== 'checkbox' || !/^(e-)?scope$/.test(t.name) || !t.checked) return;
  var isNone = function (c) { return /-scope-6$/.test(c.id); }, none = isNone(t); // option 6 is "not sure yet" in every language
  Array.prototype.forEach.call(document.querySelectorAll('input[type="checkbox"][name="' + t.name + '"]'), function (c) {
    if (c !== t && (none || isNone(c))) c.checked = false;
  });
}, true); // capture: runs before the scripts that read the choice

/* brief: price of a concept by object type and area; types are matched by the number in the button id */
(function () {
  var pre = document.getElementById('b-concept-note') ? 'b' : document.getElementById('e-concept-note') ? 'e' : ''; if (!pre) return;
  var note = document.getElementById(pre + '-concept-note'), area = document.getElementById(pre === 'b' ? 'b-area' : 'bf-area');
  var tn = pre === 'b' ? 'type' : 'e-type', MAX = 1000, rub = 83, RU = !EN_UI && !VI_UI;
  var T = function (ru, en, vi) { return VI_UI ? vi : EN_UI ? en : ru; };
  /* type number: [label, $ per m², minimum $, 10% off the whole area from 200 m²]; 1 house, 2 hotel, 3 café, 4 office */
  var P = { 1: [[T('Дом', 'House', 'Nhà'), 15, 1000, true], [T('Интерьер', 'Interior', 'Nội thất'), 12, 317, true]], 2: [['', 10, 1000]], 3: [['', 12, 317, true]],
    4: [[T('Интерьер', 'Interior', 'Nội thất'), 12, 317, true], [T('Здание', 'Building', 'Tòa nhà'), 10, 1000]] };
  function n(v) { return v.toLocaleString(T('ru-RU', 'en-US', 'vi-VN')); }
  function usd(v) { return EN_UI ? '$' + n(v) : n(v) + ' $'; }
  function from(v) { return T('от ', 'from ', 'từ ') + usd(v); }
  function calc() {
    var c = document.getElementById(pre + '-scope-0'), t = Array.prototype.map.call(document.querySelectorAll('input[name="' + tn + '"]:checked'), function (x) { return +x.id.replace(/\D+/g, ''); });
    if (!c || !c.checked || t.indexOf(0) > -1) return null;
    var land = t.indexOf(7) > -1, main = t.filter(function (x) { return x !== 7; })[0], a = parseFloat(String(area ? area.value : '').replace(/\s/g, '').replace(',', '.')) || 0;
    var rows = P[main]; if (!rows || a > MAX) return { brief: true };
    return { land: land, rows: rows.map(function (r) { var d = !!r[3] && a >= 200; return { label: r[0], rate: r[1], min: r[2], can: !!r[3], off: d, sum: a > 0 ? Math.max(r[2], Math.round(a * r[1] * (d ? 0.9 : 1))) : 0 }; }) };
  }
  var OFF = T('скидка 10% учтена', '10% discount included', 'đã giảm 10%');
  window.conceptSync = function () {
    var r = calc(); note.hidden = !r; if (!r) return;
    var h = '<p class="label">' + T('Концепция', 'Concept', 'Ý tưởng') + '</p>';
    if (r.brief) h += '<p class="concept-sum">' + T('Цена после брифа', 'Price after the brief', 'Giá sau khi có phiếu yêu cầu') + '</p>';
    else r.rows.forEach(function (x) {
      var sub = x.sum ? [RU ? '≈ ' + n(Math.round(x.sum * rub / 100) * 100) + ' ₽' : '', x.sum === x.min ? T('минимальный заказ', 'minimum order', 'đơn hàng tối thiểu') : '', x.off ? OFF : '']
        : [T('минимальный заказ ', 'minimum order ', 'đơn hàng tối thiểu ') + usd(x.min), x.can ? T('от 200 м² скидка 10%', '10% off from 200 m²', 'giảm 10% từ 200 m²') : ''];
      sub = sub.filter(function (y) { return y; }).join(', ');
      h += '<p class="concept-sum">' + (x.label ? x.label + ' ' : '') + (x.sum ? from(x.sum) : from(x.rate) + T('/м²', '/m²', '/m²')) + (sub ? '<span class="rub">' + sub + '</span>' : '') + '</p>';
    });
    if (r.land) h += '<p class="muted">' + T('Благоустройство посчитаю после брифа.', 'I will price the landscaping after the brief.', 'Phần cảnh quan tôi sẽ báo giá sau khi có phiếu yêu cầu.') + '</p>';
    if (!r.brief) h += '<p class="muted">' + T('До 2 вариантов планировки, 3D‑модель, 3 картинки, до 3 раундов правок.', 'Up to 2 layout options, a 3D model, 3 images, up to 3 rounds of revisions.', 'Tối đa 2 phương án mặt bằng, mô hình 3D, 3 ảnh phối cảnh, tối đa 3 lần chỉnh sửa.') + '</p>';
    h += '<p class="muted">' + (r.brief ? T('Срок зависит от площади и сложности объекта, назову его после брифа.', 'The timeline depends on the area and complexity of the project, I will name it after the brief.', 'Thời gian phụ thuộc vào diện tích và độ phức tạp của công trình, tôi sẽ báo sau khi có phiếu yêu cầu.')
      : T('От 3–4 недель с начала работы. Точный срок зависит от площади и сложности объекта, назову его после брифа.', 'From 3–4 weeks after work starts. The exact timeline depends on the area and complexity of the project, I will name it after the brief.', 'Từ 3–4 tuần kể từ khi bắt đầu làm việc. Thời gian chính xác phụ thuộc vào diện tích và độ phức tạp của công trình, tôi sẽ báo sau khi có phiếu yêu cầu.')) + '</p>';
    h += '<p class="muted">' + T('Если в течение 3 месяцев закажете полный проект, вычту из его цены 50% стоимости концепции.', 'If you order the full project within 3 months, I will deduct 50% of the concept price from it.', 'Nếu Quý khách đặt dự án đầy đủ trong vòng 3 tháng, tôi sẽ trừ 50% giá ý tưởng vào giá dự án.') + '</p>';
    note.innerHTML = h;
  };
  window.conceptLine = function () {
    var r = calc(); if (!r || r.brief || !r.rows[0].sum) return null;
    return T('Концепция, расчёт на сайте: ', 'Concept, estimate on the site: ', 'Ý tưởng, giá tính trên trang: ') + r.rows.map(function (x) { return (x.label ? x.label.toLowerCase() + ' ' : '') + from(x.sum) + (x.off ? ' (' + OFF + ')' : ''); }).join(', ');
  };
  document.addEventListener('change', window.conceptSync);
  if (area) area.addEventListener('input', window.conceptSync);
  if (RU && window.fetch) fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(function (r) { return r.json(); }).then(function (d) { if (d && d.Valute && d.Valute.USD) { rub = d.Valute.USD.Value; window.conceptSync(); } }).catch(function () {});
  window.conceptSync();
})();

/* what clients look for, sent to GoatCounter as events: calculators touched, object type, service, package, area range,
   concept price shown, request sent. Only choices are counted, never names, contacts or texts. One count per visit for each choice */
(function () {
  var TYPE = { 0: ['flat', 'Квартира'], 1: ['house', 'Частный дом'], 2: ['hotel', 'Гостиница'], 3: ['cafe', 'Ресторан или кафе'], 4: ['office', 'Офис'], 5: ['resid', 'Жилой комплекс'], 7: ['landscape', 'Благоустройство'], 8: ['other', 'Другое'], 9: ['sport', 'Спортивный объект'] };
  var SCOPE = { 0: ['concept', 'Концепция'], 1: ['project', 'Проект'], 3: ['viz', 'Визуализации'], 4: ['anim', 'Анимация'], 6: ['unsure', 'Пока не знаю'] };
  var PKG = { 0: ['idea', 'Идея'], 1: ['picture', 'Картинка'], 2: ['instructions', 'Инструкция'], 3: ['unsure', 'Пока не знаю'] };
  var memo = {};
  function once(path, title) {
    var k = 'gc:' + path; if (memo[k]) return; memo[k] = 1;
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    gcLater(gcPre() + path, title);
  }
  function num(v) { return parseFloat(String(v || '').replace(/\s/g, '').replace(',', '.')) || 0; }
  function band(a) { return a < 60 ? ['0-59', 'до 60 м²'] : a < 100 ? ['60-99', '60–99 м²'] : a < 200 ? ['100-199', '100–199 м²'] : a <= 1000 ? ['200-1000', '200–1000 м²'] : ['1000plus', 'больше 1000 м²']; }
  function later(fn) { var t; return function () { clearTimeout(t); t = setTimeout(fn, 1500); }; }
  function each(l, f) { Array.prototype.forEach.call(l, f); }

  each(document.querySelectorAll('[data-calc]'), function (box) {
    var inp = box.querySelector('input'); if (!inp) return;
    var send = later(function () { var a = num(inp.value); if (a) { var b = band(a); once('calc/flat/' + b[0], 'Калькулятор квартиры, ' + b[1]); } });
    inp.addEventListener('input', function (e) { if (e.isTrusted) send(); });
  });
  each(document.querySelectorAll('[data-viz-calc]'), function (box) {
    ['input', 'change', 'click'].forEach(function (n) { box.addEventListener(n, function (e) { if (e.isTrusted && e.target.closest('input, button, select, label')) once('calc/viz', 'Калькулятор визуализаций'); }); });
  });

  [['brief-form', 'b', '', 'b-area'], ['bf-form', 'e', 'e-', 'bf-area']].forEach(function (c) {
    var form = document.getElementById(c[0]); if (!form) return;
    function chosen(name, map) {
      var r = []; each(form.querySelectorAll('input[name="' + c[2] + name + '"]:checked'), function (x) { var m = map[+x.id.replace(/\D+/g, '')]; if (x.id && m) r.push(m); }); return r;
    }
    function types() { return chosen('type', TYPE); }
    function area() { var el = document.getElementById(c[3]); return el ? num(el.value) : 0; }
    function price() {
      if (!window.conceptLine || !window.conceptLine()) return;
      types().forEach(function (t) { if (t[0] !== 'landscape') once('want/price-seen/' + t[0], 'Увидел цену концепции, ' + t[1]); });
    }
    var areaSend = later(function () { var a = area(); if (a) { var b = band(a); once('want/area/' + b[0], 'Площадь в брифе, ' + b[1]); } price(); });
    function touch(e) {
      if (!e.isTrusted) return;
      var n = e.target.name || '';
      types().forEach(function (t) { once('want/type/' + t[0], 'Объект, ' + t[1]); });
      if (n === c[2] + 'scope') chosen('scope', SCOPE).forEach(function (s) { once('want/service/' + s[0], 'Услуга, ' + s[1]); });
      if (n === c[2] + 'pkg') chosen('pkg', PKG).forEach(function (s) { once('want/package/' + s[0], 'Пакет, ' + s[1]); });
      if (e.target.id === c[3]) areaSend(); else price();
    }
    form.addEventListener('change', touch); form.addEventListener('input', function (e) { if (e.target.id === c[3] || e.target.tagName === 'TEXTAREA') touch(e); });
    form.addEventListener('submit', function (e) {
      if (!(e.submitter && e.submitter.getAttribute('data-send'))) return;
      var t = types(), flat = t.length && t[0][0] === 'flat', s = flat ? chosen('pkg', PKG) : chosen('scope', SCOPE);
      t.forEach(function (x) {
        (s.length ? s : [['none', 'услуга не выбрана']]).forEach(function (y) { once('want/sent/' + x[0] + '/' + y[0], 'Отправка, ' + x[1] + ', ' + y[1]); });
      });
    });
  });
})();

/* messages from colleagues: sent straight from the site (English version), never for people in Russia (152-FZ), and never written to a table */
window.__collab = {
  url: 'https://script.google.com/macros/s/AKfycbzscYG-8ZKcL-fIqyDUjAV7JGZPFdTiGqvTDWgRL4iz2fGUqQ6CLY2G6w5qai4fcNY/exec',
  mail: 'alexeyivanovarchitect@gmail.com',
  russia: function (v) {
    var l = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''], tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return /^ru/.test(document.documentElement.lang) || [].some.call(l, function (x) { return /^ru\b/i.test(x); }) || /\.(ru|su|рф)$/i.test(v) || /@(yandex|ya|mail|bk|inbox|list|rambler)\./i.test(v) ||
      /^(Europe\/(Moscow|Kaliningrad|Samara|Saratov|Ulyanovsk|Astrakhan|Volgograd|Kirov|Simferopol)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr))$/.test(tz);
  },
  /* form: element with the fields; get() gives {subject, body, data}; the same text keeps one id, so a retry does not arrive twice */
  wire: function (form, btn, T, get) {
    var name = form.querySelector('[name="c-name"]'), mail = form.querySelector('[name="c-mail"]'), hp = form.querySelector('[name="c-site"]'), state = form.querySelector('.cb-state'), busy = false, me = this, sid, was;
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (busy) return;
      var g = get(), to = 'mailto:' + me.mail + '?subject=' + encodeURIComponent(g.subject) + '&body=' + encodeURIComponent(g.body);
      if (me.russia(mail.value.trim())) { location.href = to; if (T.open) state.textContent = T.open; return; }
      busy = true; btn.disabled = true; was = btn.textContent; btn.textContent = T.wait; state.textContent = '';
      var d = g.data, done = false; d.form = 'collab'; d.name = name.value.trim(); d.contact = mail.value.trim(); d.lang = document.documentElement.lang; d.hp = hp.value;
      var sign = JSON.stringify(d); if (!sid || sid[0] !== sign) sid = [sign, Date.now().toString(36) + Math.random().toString(36).slice(2, 8)]; d.id = sid[1];
      function end(ok) {
        if (done) return; done = true; busy = false; btn.disabled = false; btn.textContent = was;
        if (ok === 'need') { T.need(); state.textContent = T.again; return; }
        if (ok) { var h = document.createElement('div'), a = document.createElement('p'), b = document.createElement('p'); h.className = 'cb-done'; h.tabIndex = -1; a.className = 'cb-thanks'; a.textContent = d.name ? T.thanks + d.name.slice(0, 40) + '.' : T.thanks.replace(/, $/, '.'); b.textContent = T.got; h.appendChild(a); h.appendChild(b); form.parentNode.replaceChild(h, form); h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'center' }); }
        else { var l = document.createElement('a'); l.href = to; l.textContent = T.write; state.textContent = T.fail; state.appendChild(l); }
      }
      var timer = setTimeout(function () { end(false); }, 25000);
      fetch(me.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(timer); end(j && j.ok === 'need' && T.need ? 'need' : !!(j && j.ok === true)); }, function () { clearTimeout(timer); end(false); });
    });
  }
};

/* contacts: the collaboration button opens a short form, two optional questions, a name and an email */
(function () {
  var a = document.querySelector('[data-collab]');
  if (!a) return;
  var ru = /^ru/.test(document.documentElement.lang), T = ru ? {
    who: 'Кто вы? По желанию', w: ['Архитектор', 'Дизайнер', 'Визуализатор', 'Инженер', 'Подрядчик', 'Другое'], why: 'Что интересно?', y: ['Общий проект', 'Обмен опытом'],
    name: 'Ваше имя', mail: 'Почта для ответа', say: 'Сообщение', go: 'Открыть письмо', open: 'Если письмо не открылось, напишите на адрес выше.', wait: 'Отправляю…', hi: 'Здравствуйте, Алексей!', thanks: 'Спасибо, ', got: 'Письмо у меня, отвечу в течение дня.', fail: 'Не получилось отправить. ', write: 'Написать на почту'
  } : {
    who: 'Who are you? Optional', w: ['Architect', 'Designer', 'Visualiser', 'Engineer', 'Contractor', 'Other'], why: 'What interests you?', y: ['Shared project', 'Experience'],
    name: 'Your name', mail: 'Email for the reply', say: 'Message', go: 'Send', wait: 'Sending…', hi: 'Hello, Aleksei!', thanks: 'Thank you, ', got: 'I have your message and will reply within a day.', fail: 'The message was not sent. ', write: 'Write an email'
  };
  var subj = a.textContent.trim(), box = document.createElement('form'), who = '', why = '';
  box.className = 'collab'; box.id = 'collab'; box.hidden = true;
  function ask(id, title, list, set) {
    var p = document.createElement('p'), r = document.createElement('div'), on = -1;
    p.className = 'label'; p.id = 'collab-' + id; p.textContent = title;
    r.className = 'contact-line'; r.setAttribute('role', 'group'); r.setAttribute('aria-labelledby', p.id);
    list.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--small'; b.textContent = x; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { on = on === i ? -1 : i; [].forEach.call(r.children, function (c, k) { c.setAttribute('aria-pressed', String(k === on)); }); set(on < 0 ? '' : list[on]); });
      r.appendChild(b);
    });
    box.appendChild(p); box.appendChild(r);
  }
  ask('who', T.who, T.w, function (v) { who = v; }); ask('why', T.why, T.y, function (v) { why = v; });
  var f = document.createElement('div'); f.className = 'cb-fields';
  f.innerHTML = '<label class="label" for="cb-name"></label><input id="cb-name" name="c-name" type="text" required maxlength="60" autocomplete="name"><label class="label" for="cb-mail"></label><input id="cb-mail" name="c-mail" type="email" required maxlength="120" autocomplete="email"><label class="label" for="cb-say"></label><textarea id="cb-say" name="c-say" rows="3" maxlength="2000"></textarea><input class="cb-trap" name="c-site" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--small collab-go" type="submit"></button><p class="cb-state" role="status"></p>';
  [].forEach.call(f.querySelectorAll('label'), function (l, i) { l.textContent = [T.name, T.mail, T.say][i]; });
  /* Russian version: the letter goes from the person's own mailbox, so the name and email are not asked */
  if (ru) ['cb-name', 'cb-mail'].forEach(function (id) { var i = f.querySelector('#' + id), l = f.querySelector('label[for="' + id + '"]'); i.required = false; i.hidden = true; l.hidden = true; });
  var go = f.querySelector('button'); go.textContent = T.go; box.appendChild(f);
  a.parentNode.parentNode.insertBefore(box, a.parentNode.nextSibling);
  window.__collab.wire(box, go, T, function () {
    var say = f.querySelector('textarea').value.trim();
    return { subject: [subj, who, why].filter(Boolean).join(' · '), body: [T.hi, [who, why].filter(Boolean).join(', '), say, f.querySelector('input').value.trim()].filter(Boolean).join('\r\n\r\n'), data: { part: 'short', who: who, why: why, text: say } };
  });
  a.setAttribute('role', 'button'); a.setAttribute('aria-expanded', 'false'); a.setAttribute('aria-controls', 'collab');
  function toggle(e) { e.preventDefault(); var b = document.getElementById('collab'); if (!b) return; b.hidden = !b.hidden; a.setAttribute('aria-expanded', String(!b.hidden)); }
  a.addEventListener('click', toggle);
  a.addEventListener('keydown', function (e) { if (e.key === ' ') toggle(e); });
})();
