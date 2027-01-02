/* Brief forms: keep answers while filling, send in one tap, count where people stop */
(function () {
  var EN = document.documentElement.lang === 'en';
  var VI = document.documentElement.lang === 'vi';
  function each(l, f) { Array.prototype.forEach.call(l, f); }
  /* address of the Google script that mails the request and adds it to the table; empty = old behaviour, the mail app */
  var SEND_URL = 'https://script.google.com/macros/s/AKfycbzscYG-8ZKcL-fIqyDUjAV7JGZPFdTiGqvTDWgRL4iz2fGUqQ6CLY2G6w5qai4fcNY/exec';
  /* the project whose "I want the same" brought the visitor: the reply letter comes in its colours */
  var LIKED = (/[?&]like=([a-z0-9-]{1,40})/.exec(location.search) || [])[1] || '';
  try { if (LIKED) sessionStorage.setItem('aiLike', LIKED); else LIKED = sessionStorage.getItem('aiLike') || ''; } catch (e) {}
  var LIKEDN = LIKED === 'apt' ? T('Квартира 61', 'Apartment 61', 'Căn hộ 61') : '';
  try { var ln = new URLSearchParams(location.search).get('n'); if (ln) { LIKEDN = ln.slice(0, 60); sessionStorage.setItem('aiLikeN', LIKEDN); } else if (LIKED && !LIKEDN) LIKEDN = sessionStorage.getItem('aiLikeN') || ''; } catch (e) {}
  function T(ru, en, vi) { return EN ? en : VI ? vi : ru; }
  function ev(path, title) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: (EN ? 'en-' : VI ? 'vi-' : '') + path, title: title || path, event: true }); } catch (e) {} }
  [{ id: 'brief-form', key: 'aiBriefMain', after: 'brief-after', wa: 'brief-wa', tg: 'brief-tg', tag: 'form' },
   { id: 'bf-form', key: 'aiBriefFull', after: 'bf-after', wa: 'bf-wa', tg: 'bf-tg', tag: 'brief' }].forEach(function (c) {
    var form = document.getElementById(c.id); if (!form) return;
    var KEY = c.key + (EN ? '-en' : VI ? '-vi' : '');
    /* 1. autosave: answers survive a reload of the in-app browser until the request is sent */
    function save() {
      var d = {};
      each(form.querySelectorAll('input, textarea'), function (el) {
        if (!el.name || el.type === 'hidden' || el.type === 'button' || el.type === 'submit') return;
        if (el.type === 'radio' || el.type === 'checkbox') { if (el.checked) (d[el.name] = d[el.name] || []).push(el.value); else if (!(el.name in d)) d[el.name] = []; }
        else if (el.value) d[el.name] = el.value;
      });
      var more = form.querySelector('details'); if (more) d.__more = more.open;
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
    }
    var carried = false; try { carried = !!sessionStorage.getItem('briefCarry'); } catch (e) {}
    var saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (saved && !carried && !/[?&]t=/.test(location.search) && Date.now() - saved.t < 30 * 864e5) {
      var d = saved.d || {};
      each(form.querySelectorAll('input, textarea'), function (el) {
        if (!el.name || !(el.name in d)) return;
        /* the object type is never put back from an earlier visit: an old choice mixed with a new one confuses the client */
        if (c.id === 'brief-form' && el.name === 'type') return;
        if (el.type === 'radio' || el.type === 'checkbox') el.checked = d[el.name].indexOf(el.value) > -1;
        else if (!el.value) el.value = d[el.name];
      });
      var more = form.querySelector('details'); if (more && d.__more) more.open = true;
      each(form.querySelectorAll('.bf-other'), function (o) { var oc = form.querySelector('input[name="' + o.name.replace(/-other$/, '') + '"][value="__other"]'); if (oc) o.hidden = !oc.checked; });
      /* let the page scripts re-apply their logic (package or scope, detailed questions, counters) */
      var any = form.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked');
      if (any) any.dispatchEvent(new Event('change', { bubbles: true }));
      var txt = form.querySelector('textarea, input:not([type])'); if (txt) txt.dispatchEvent(new Event('input', { bubbles: true }));
      if (window.briefSync) window.briefSync();
    }
    /* a field only robots fill in: hidden from people and screen readers, the script drops such requests */
    var trap = document.createElement('input'); trap.type = 'text'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true'); trap.setAttribute('data-hp', ''); trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0'; form.appendChild(trap);
    form.addEventListener('input', save); form.addEventListener('change', save);
    /* 3. where people stop: started, opened details, opened a section, sent */
    var started = false;
    form.addEventListener('input', function () { if (!started) { started = true; ev(c.tag + '-start', 'Started filling'); } });
    form.addEventListener('change', function () { if (!started) { started = true; ev(c.tag + '-start', 'Started filling'); } });
    each(form.querySelectorAll('.bf-fold-btn'), function (b) {
      b.addEventListener('click', function () { var t = b.querySelector('.bf-fold-title'); if (b.getAttribute('aria-expanded') === 'true') ev(c.tag + '-open-' + (t ? t.textContent.trim() : 'section'), 'Section opened'); });
    });
    /* sent: the form gives way to a thank-you and one door further, so nobody wonders whether to press again */
    function thanks(name) {
      var d = document.createElement('div'); d.className = 'sent'; d.setAttribute('role', 'status'); d.tabIndex = -1;
      var h = document.createElement('p'); h.className = 'sent-title'; name = name.slice(0, 40); h.textContent = name ? T('Спасибо, ', 'Thank you, ', 'Cảm ơn, ') + name : T('Спасибо', 'Thank you', 'Cảm ơn'); d.appendChild(h);
      var t = document.createElement('p'); t.textContent = T('Заявка у меня, отвечу в течение дня.', 'I have your request and will reply within a day.', 'Tôi đã nhận được yêu cầu và sẽ trả lời trong vòng một ngày.'); d.appendChild(t);
      var a = document.createElement('a'); a.className = 'btn btn--signal'; a.href = '/p/61/' + (EN ? '?l=en' : VI ? '?l=vi' : ''); a.textContent = T('Пройтись по квартире', 'Walk through an apartment', 'Dạo quanh một căn hộ'); a.setAttribute('data-goatcounter-click', 'sent-to-pano'); d.appendChild(a);
      form.appendChild(d); form.classList.add('is-sent'); d.focus({ preventScroll: true }); d.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    /* personal data of people in Russia is never written to servers abroad (152-FZ): they copy the request and write themselves */
    function fromRussia() {
      var ct = form.querySelector('input[name="contact"], #bf-contact'), v = ct ? ct.value.trim() : '', l = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
      var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      return document.documentElement.lang === 'ru' || Array.prototype.some.call(l, function (x) { return /^ru\b/i.test(x); }) || /^(\+?7[\s(\-]*[3-9]\d{2}|8[\s(\-]*(9\d{2}|49[589]|812|800))/.test(v) || /\.(ru|su|рф)$/i.test(v) || /@(yandex|ya|mail|bk|inbox|list|rambler)\./i.test(v) ||
        /^(Europe\/(Moscow|Kaliningrad|Samara|Saratov|Ulyanovsk|Astrakhan|Volgograd|Kirov|Simferopol)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr))$/.test(tz);
    }
    /* the request is copied in one tap, the address stands next to it */
    function toMail(btn) {
      var out = document.getElementById(c.id === 'brief-form' ? 'brief-out' : 'bf-out'), text = out.textContent.trim()
        .replace(/^(Контакт: |Contact: |Liên hệ: )(?:WhatsApp|Telegram|Почта|Email) ?/m, '$1').replace(/^(?:Контакт|Contact|Liên hệ): *\n/m, '');
      if (LIKEDN) text = text.replace(/\n\n(?![\s\S]*\n\n)/, '\n' + T('Понравился проект: ', 'Project I liked: ', 'Dự án tôi thích: ') + LIKEDN + '\n\n');
      out.textContent = text;
      var box = form.querySelector('.send-state');
      if (!box) { box = document.createElement('div'); box.className = 'send-state'; box.setAttribute('role', 'status'); }
      var row = btn.closest('.bf-send'); row.parentNode.insertBefore(box, row.nextSibling);
      function say(ok) {
        box.textContent = '';
        var p = document.createElement('p'); p.textContent = ok ? T('Заявка скопирована. Вставьте её в письмо и отправьте на адрес', 'Your request is copied. Paste it into an email and send it to', 'Yêu cầu đã được sao chép. Hãy dán vào email và gửi đến') : T('Скопируйте текст заявки ниже и отправьте на адрес', 'Copy the request below and send it to', 'Hãy sao chép yêu cầu bên dưới và gửi đến'); box.appendChild(p);
        var m = document.createElement('p'); m.className = 'send-mail'; m.textContent = 'alexeyivanovarchitect@gmail.com'; box.appendChild(m);
        var act = document.createElement('div'); act.className = 'actions';
        var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--small'; b.textContent = T('Скопировать адрес', 'Copy the address', 'Sao chép địa chỉ');
        b.addEventListener('click', function () { put(m.textContent, function (k) { b.textContent = k ? T('Скопировано', 'Copied', 'Đã sao chép') : m.textContent; }); });
        var a = document.createElement('a'); a.className = 'btn btn--small'; a.textContent = T('Открыть почту', 'Open my email', 'Mở email'); a.href = 'mailto:' + m.textContent + '?subject=' + encodeURIComponent(T('Заявка на проект', 'Project request', 'Yêu cầu dự án')) + '&body=' + encodeURIComponent(text.slice(0, 1500));
        act.appendChild(b); act.appendChild(a); box.appendChild(act);
        after.hidden = !!ok; box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ev(c.tag + (ok ? '-copied' : '-copy-fail'), 'Copied for email');
      }
      put(text, say);
    }
    function put(text, done) {
      function old() { var t = document.createElement('textarea'), ok = false; t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length); try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); done(ok); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, old); else old();
    }
    /* the request goes to the author by itself: no mail app, a clear answer on screen, the text is kept if it fails */
    var busy = false;
    function direct(btn) {
      if (busy) return; busy = true;
      var out = document.getElementById(c.id === 'brief-form' ? 'brief-out' : 'bf-out');
      var text = out.textContent.replace(/^(Контакт: )Почта /m, '$1').replace(/^(Contact: |Liên hệ: )Email /m, '$1'); out.textContent = text;
      var nm = form.querySelector('input[name="name"], #bf-name'), ct = form.querySelector('input[name="contact"], #bf-contact');
      var box = form.querySelector('.send-state');
      if (!box) { box = document.createElement('p'); box.className = 'send-state'; box.setAttribute('role', 'status'); }
      /* the answer stands right under the button that was pressed */
      var row = btn.closest('.bf-send'); row.parentNode.insertBefore(box, row.nextSibling);
      var was = btn.textContent, done = false;
      after.hidden = true; btn.disabled = true; btn.textContent = T('Отправляю…', 'Sending…', 'Đang gửi…'); box.textContent = '';
      function end(ok) {
        if (done) return; done = true; busy = false; btn.disabled = false; btn.textContent = was;
        ev(c.tag + (ok ? '-sent-ok' : '-sent-fail'), ok ? 'Delivered' : 'Not delivered');
        if (ok) {
          try { localStorage.removeItem(KEY); } catch (err) {}
          thanks(nm ? nm.value.trim() : '');
          return;
        } else {
          box.textContent = T('Не получилось отправить. Скопируйте заявку и пришлите на alexeyivanovarchitect@gmail.com или в мессенджер.', 'The request was not sent. Copy it and send it to alexeyivanovarchitect@gmail.com or via a messenger.', 'Chưa gửi được. Hãy sao chép yêu cầu và gửi đến alexeyivanovarchitect@gmail.com hoặc qua ứng dụng nhắn tin.');
          var m = document.getElementById(c.id === 'brief-form' ? 'brief-mail' : 'bf-mail'); if (m) m.hidden = true;
          each(after.querySelectorAll('p.label'), function (p) { p.hidden = true; });
          after.hidden = false;
        }
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      /* the same text sent twice keeps one id, so a retry does not make a second row */
      if (!form._sid || form._stext !== text) { form._sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); form._stext = text; }
      var timer = setTimeout(function () { end(false); }, 25000);
      try {
        fetch(SEND_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ id: form._sid, name: nm ? nm.value.trim() : '', contact: ct ? ct.value.trim() : '', form: c.tag, lang: document.documentElement.lang, like: LIKED, hp: trap.value, text: text }) })
          .then(function (r) { return r.json(); }).then(function (j) { clearTimeout(timer); end(!!(j && j.ok)); }, function () { clearTimeout(timer); end(false); });
      } catch (err) { clearTimeout(timer); end(false); }
    }
    /* 2. one tap: the button itself sends to WhatsApp or Telegram */
    var after = document.getElementById(c.after);
    var msgName = c.id === 'brief-form' ? 'messenger' : 'bf-msg';
    form.addEventListener('submit', function (e) {
      if (after) after.hidden = true;
      /* the button pressed tells which channel the visitor uses, the message says so */
      var how = e.submitter && e.submitter.getAttribute('data-send');
      var ct = form.querySelector('input[name="contact"], #bf-contact');
      if (how === 'mail' && SEND_URL && ct && !fromRussia()) {
        /* sent straight from the site, so without a contact there is nobody to answer */
        ct.setCustomValidity(ct.value.trim() ? '' : T('Напишите телефон или почту для ответа', 'Add a phone number or email for the reply', 'Hãy ghi số điện thoại hoặc email để nhận trả lời'));
        if (!ct._cv) { ct._cv = 1; ct.addEventListener('input', function () { ct.setCustomValidity(''); }); }
        if (!ct.value.trim()) { e.preventDefault(); e.stopImmediatePropagation(); ct.reportValidity(); setTimeout(function () { ct.setCustomValidity(''); }, 4000); return; }
      }
      var v = how === 'tg' ? 'Telegram' : how === 'mail' ? (EN || VI ? 'Email' : 'Почта') : how === 'wa' ? 'WhatsApp' : null;
      if (v) each(form.querySelectorAll('input[name="' + msgName + '"]'), function (r) { r.checked = r.value === v; });
    }, true);
    form.addEventListener('submit', function (e) {
      var how = e.submitter && e.submitter.getAttribute('data-send'); if (!how) return;
      setTimeout(function () {
        if (!after || after.hidden) return;
        ev(c.tag + '-send-' + how, 'Sent');
        if (how === 'copy' || (how === 'mail' && fromRussia())) { toMail(e.submitter); return; }
        if (how === 'mail' && SEND_URL) { direct(e.submitter); return; }
        try { localStorage.removeItem(KEY); } catch (err) {}
        if (how === 'mail') {
          /* mail app opens with the request; the ready text, copy button and address stay on screen in case it does not */
          var m = document.getElementById(c.id === 'brief-form' ? 'brief-mail' : 'bf-mail');
          after.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (m && m.href && !/#$/.test(m.href)) location.href = m.href;
          return;
        }
        var a = document.getElementById(how === 'tg' ? c.tg : c.wa); if (!a || !a.href || /#$/.test(a.href)) return;
        /* same tab, like an ordinary link: in-app browsers hand wa.me and t.me to the app reliably this way */
        location.href = a.href;
      }, 0);
    });
  });
})();

/* package note follows the chosen package */
(function () {
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = document.documentElement.lang === 'vi' ? {
    "Ý tưởng": "Gói cơ bản “Ý tưởng”. Tối đa 2 phương án mặt bằng gồm tháo dỡ, vách ngăn và bố trí nội thất, phác thảo AI cho từng phòng, tối đa 3 lần chỉnh sửa. Từ 10,6 $/m², 1–2 tuần.",
    "Hình ảnh": "Gói tiêu chuẩn “Hình ảnh”. Tối đa 3 phương án mặt bằng, phác thảo AI và phối cảnh 2 góc nhìn, 2 ý tưởng, toàn cảnh 360° từng phòng, hoàn thiện không gồm kỹ thuật, tối đa 3 lần chỉnh sửa. Từ 16,2 $/m², 2–3 tuần.",
    "Hướng dẫn": "Gói đầy đủ “Hướng dẫn”. Tối đa 5 phương án mặt bằng, phác thảo AI và phối cảnh 3–4 góc nhìn, 3 ý tưởng, toàn cảnh 360° từng phòng, hoàn thiện, kỹ thuật (sưởi sàn, cấp thoát nước, thiết bị, ổ cắm, nhóm chiếu sáng) và bản vẽ cho nhà thầu, tối đa 5 lần chỉnh sửa. Các dự án căn hộ trên trang được làm theo gói này. Từ 21,2 $/m², 4–5 tuần.",
    "Chưa biết": "Không sao. Tôi sẽ tính giá cả ba gói và gợi ý gói phù hợp."
  } : en ? {
    'Idea': 'Basic “Idea”. Up to 2 layout options with demolition, partitions and furniture placement, an AI sketch of every room, up to 3 rounds of revisions. From $10.6/m², 1–2 weeks.',
    'Picture': 'Standard “Picture”. Up to 3 layout options, AI sketches and visualisations in 2 views and 2 concepts, 360° panoramas of every room, finishes without engineering, up to 3 rounds of revisions. From $16.2/m², 2–3 weeks.',
    'Instructions': 'Full “Instructions”. Up to 5 layout options, AI sketches and visualisations in 3–4 views and 3 concepts, 360° panoramas of every room, finishes, engineering (underfloor heating, plumbing, equipment, sockets, lighting groups) and sheets for the contractor, up to 5 rounds of revisions, design support during renovation by photo and video. The apartment projects on the site are made in this package. From $21.2/m², 4–5 weeks.',
    'Not sure yet': 'No problem. I will price all three packages and suggest the one that fits.'
  } : {
    'Идея': 'Базовый «Идея». Планировка до 2 вариантов с демонтажом, перегородками и расстановкой мебели, AI-эскиз каждого помещения, до 3 раундов правок. От 10,6 $/м², 1–2 недели.',
    'Картинка': 'Средний «Картинка». Планировка до 3 вариантов, AI-эскизы и визуализации в 2 ракурсах и 2 концепциях, панорамы 360° каждого помещения, отделка без инженерии, до 3 раундов правок. От 16,2 $/м², 2–3 недели.',
    'Инструкция': 'Полный «Инструкция». Планировка до 5 вариантов, AI-эскизы и визуализации в 3–4 ракурсах и 3 концепциях, панорамы 360° каждого помещения, отделка, инженерия (тёплый пол, сантехника, оборудование, розетки, группы управления) и листы для подрядчика, до 5 раундов правок, авторское сопровождение ремонта по фото и видео. Проекты квартир на сайте сделаны в этом пакете. От 21,2 $/м², 4–5 недель.',
    'Пока не знаю': 'Не страшно. Посчитаю все три пакета и подскажу, какой подходит.'
  };
  [['pkg', 'b-pkg-note'], ['e-pkg', 'e-pkg-note']].forEach(function (p) {
    var note = document.getElementById(p[1]); if (!note) return;
    var base = note.textContent;
    function upd() { var c = document.querySelector('input[name="' + p[0] + '"]:checked'); note.textContent = (c && T[c.value]) || base; }
    document.addEventListener('change', function (e) { if (e.target && e.target.name === p[0]) upd(); });
    upd();
  });
})();
