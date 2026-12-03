/* Квиз первого экрана:
   шаг 1 — марка, шаг 2 — направление, шаг 3 — работы этого направления,
   дальше заявка: список выбранного и переход к записи.
   Цены читаются из таблиц блока «Услуги и цены», второй копии нет. */

(function () {
  'use strict';

  var quiz = document.querySelector('.hero-quiz');
  if (!quiz) return;

  var grid = quiz.querySelector('.hq-grid');
  var step2 = quiz.querySelector('.hq-step2');
  var works = quiz.querySelector('.hq-works');
  var cart = quiz.querySelector('.hq-cart');
  var back2 = quiz.querySelector('#hq-back');
  var backWorks = quiz.querySelector('#hq-works-back');
  var worksTitle = quiz.querySelector('#hq-works-title');
  var worksList = quiz.querySelector('.hq-works-list');
  var addBtn = quiz.querySelector('#hq-add');
  var moreBtn = quiz.querySelector('#hq-more');
  var cartText = quiz.querySelector('#hq-cart-text');
  var goBtn = quiz.querySelector('#hq-go');
  var cartBack = quiz.querySelector('#hq-cart-back');
  var stepLabel = quiz.querySelector('.hq-step');
  var sub = quiz.querySelector('.hq-sub');
  if (!grid || !step2 || !works) return;

  var services = document.getElementById('services');
  var items = services ? services.querySelectorAll('details.service-item') : [];
  var picks = [];
  var askOnly = false;

  function input() { return quiz.querySelector('input[name="hq-model"]:checked'); }
  function modelKey() { return input() ? input().value : ''; }
  function tileName() {
    var t = input() ? input().closest('.hq-tile') : null;
    var b = t ? t.querySelector('b') : null;
    return b ? b.textContent.trim() : '';
  }

  function num(text) {
    var m = /([\d\u00a0\s]{1,12})\s*₽/.exec(text || '');
    if (!m) return null;
    var n = Number(m[1].replace(/[\s\u00a0]/g, ''));
    return isFinite(n) ? n : null;
  }

  function money(n) {
    return n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₽';
  }

  function rowsOf(groupIndex) {
    var item = items[groupIndex];
    if (!item) return [];
    var out = [];
    var rows = item.querySelectorAll('tbody tr');
    for (var i = 0; i < rows.length; i++) {
      var th = rows[i].querySelector('th');
      var td = rows[i].querySelector('[data-model="' + modelKey() + '"]');
      if (!th || !td) continue;
      var price = td.textContent.trim();
      out.push({ name: th.textContent.trim(), price: price, value: num(price) });
    }
    return out;
  }

  function show(el) {
    [grid, step2, works, cart].forEach(function (n) { if (n) n.hidden = true; });
    if (el) el.hidden = false;
  }

  function toStep1() {
    show(grid);
    stepLabel.textContent = 'Шаг 1 из 4';
    sub.textContent = 'Выберите машину';
    var t = input() ? input().closest('.hq-tile') : null;
    if (t) t.focus();
  }

  function toStep2() {
    askOnly = false;
    if (moreBtn) moreBtn.hidden = false;
    if (cartBack) cartBack.hidden = true;
    show(step2);
    stepLabel.textContent = 'Шаг 2 из 4';
    sub.textContent = 'Что нужно сделать? ' + tileName();
    var first = step2.querySelector('.hq-cat');
    if (first) first.focus();
  }

  function toWorks(groupIndex) {
    var item = items[groupIndex];
    var rows = rowsOf(groupIndex);
    var title = item ? item.querySelector('.service-name').textContent.trim() : '';

    worksTitle.textContent = title + ' · ' + tileName();
    worksList.innerHTML = '';

    if (!rows.length) {
      rows = [{ name: title + ' — все работы направления', price: 'по запросу', value: null, ask: true }];
    }

    {
      addBtn.disabled = true;
      rows.forEach(function (r) {
        var label = document.createElement('label');
        label.className = 'hq-work';
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.dataset.name = r.name;
        box.dataset.value = r.value === null ? '' : String(r.value);
        box.disabled = r.value === null && !r.ask;
        var span = document.createElement('span');
        span.className = 'hq-work-name';
        span.textContent = r.name;
        var price = document.createElement('b');
        price.className = 'hq-work-price';
        price.textContent = r.price;
        label.appendChild(box);
        label.appendChild(span);
        label.appendChild(price);
        worksList.appendChild(label);
      });
    }

    works.dataset.group = String(groupIndex);
    show(works);
    stepLabel.textContent = 'Шаг 3 из 4';
    sub.textContent = 'Отметьте работы';
  }

  function isAskModel() {
    var m = modelKey();
    return m === 'gazelle' || m === 'other';
  }

  function toAsk() {
    picks = [];
    askOnly = true;
    show(cart);
    stepLabel.textContent = 'Заявка';
    sub.textContent = tileName();
    cartText.textContent = tileName() + ' — цены по запросу, оставьте заявку.';
    if (moreBtn) moreBtn.hidden = true;
    if (cartBack) cartBack.hidden = false;
  }

  function cartSum() {
    var sum = 0, priced = 0;
    picks.forEach(function (p) { if (p.value !== null) { sum += p.value; priced++; } });
    return { sum: sum, priced: priced, total: picks.length };
  }

  function toCart() {
    var s = cartSum();
    var head = 'В заявке: ' + s.total + ' ' + (s.total % 10 === 1 && s.total % 100 !== 11 ? 'работа' : 'работы') + ' · ';
    if (s.priced === 0) head += 'цена по запросу';
    else if (s.priced < s.total) head += money(s.sum) + ' (часть — по запросу)';
    else head += money(s.sum);
    cartText.textContent = head;
    show(cart);
    stepLabel.textContent = 'Шаг 4 из 4';
    sub.textContent = tileName();
    if (moreBtn) moreBtn.focus();
  }

  function fillComment() {
    var ta = document.getElementById('comment');
    if (!ta) return;
    if (askOnly || !picks.length) {
      ta.value = tileName() + '\nЦены по запросу, оставьте заявку.';
      return;
    }
    var s = cartSum();
    var lines = picks.map(function (p) { return '— ' + p.name + ' (' + p.price + ')'; });
    ta.value = tileName() + '\n' + lines.join('\n') + '\nИтого: ' + (s.priced === 0 ? 'по запросу' : money(s.sum));
  }

  if (back2) back2.addEventListener('click', toStep1);

  // шаг 2 → 3
  var cats = step2.querySelectorAll('.hq-cat');
  Array.prototype.forEach.call(cats, function (btn) {
    btn.addEventListener('click', function () {
      toWorks(Number(btn.getAttribute('data-group')));
    });
  });

  // шаг 3: отметки работ
  worksList.addEventListener('change', function (e) {
    var boxes = worksList.querySelectorAll('input[type="checkbox"]:checked');
    addBtn.disabled = boxes.length === 0;
  });

  if (backWorks) backWorks.addEventListener('click', toStep2);

  addBtn.addEventListener('click', function () {
    var boxes = worksList.querySelectorAll('input[type="checkbox"]:checked');
    Array.prototype.forEach.call(boxes, function (b) {
      var name = b.dataset.name;
      var exists = picks.some(function (p) { return p.name === name; });
      if (!exists) {
        picks.push({ name: name, price: b.dataset.value === '' ? 'по запросу' : (Number(b.dataset.value)).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₽', value: b.dataset.value === '' ? null : Number(b.dataset.value) });
      }
    });
    toCart();
  });

  if (moreBtn) moreBtn.addEventListener('click', toStep2);

  if (goBtn) goBtn.addEventListener('click', fillComment);
  if (cartBack) cartBack.addEventListener('click', function () { askOnly = false; toStep1(); });

  // клик по машине сразу открывает направления (шаг 2)
  var radios = quiz.querySelectorAll('input[name="hq-model"]');
  Array.prototype.forEach.call(radios, function (r) {
    r.addEventListener('change', function () {
      picks = [];
      if (isAskModel()) toAsk(); else toStep2();
    });
  });
  Array.prototype.forEach.call(quiz.querySelectorAll('.hq-tile'), function (tile) {
    tile.addEventListener('click', function () {
      var r = tile.querySelector('input[name="hq-model"]');
      if (!r || r.checked !== true) return;
      picks = [];
      if (isAskModel()) toAsk(); else toStep2();
    });
  });
})();
