(function () {
  var form = document.getElementById('calc-form');
  if (!form) return;

  var result = document.getElementById('calc-result');
  var note = document.getElementById('calc-note');

  /* Демонстрационные расценки: коэффициенты по марке и базовые суммы по работам.
     Заменяются на реальный прайс — здесь единственное место с числами. */
  var MODELS = {
    ducato: { label: 'Fiat Ducato', k: 1 },
    transit: { label: 'Ford Transit', k: 1 },
    sprinter: { label: 'Mercedes Sprinter', k: 1.15 },
    master: { label: 'Renault Master', k: 1 },
    boxer: { label: 'Peugeot Boxer', k: 1 },
    jumper: { label: 'Citroen Jumper', k: 1 },
    iveco: { label: 'IVECO Daily', k: 1.1 },
    gazelle: { label: 'ГАЗ Газель', k: 0.9 },
    other: { label: 'Другая модель', k: 1.05 }
  };

  var WORKS = {
    to: { label: 'ТО и расходники', base: 6000, days: 1 },
    brakes: { label: 'Тормозная система', base: 9000, days: 1 },
    suspension: { label: 'Подвеска и рулевое', base: 12000, days: 2 },
    engine: { label: 'Двигатель', base: 15000, days: 3 },
    electric: { label: 'Электрика', base: 5000, days: 1 },
    body: { label: 'Кузов и покраска', base: 18000, days: 4 },
    diag: { label: 'Диагностика', base: 2000, days: 0.5 }
  };

  function money(n) {
    return n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  }

  function roundTo(n, step) {
    return Math.round(n / step) * step;
  }

  function plural(n, one, few, many) {
    var a = Math.abs(n) % 100;
    var b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  }

  function chosenModel() {
    var el = form.querySelector('input[name="model"]:checked');
    return el ? MODELS[el.value] : MODELS.ducato;
  }

  function chosenWorks() {
    var out = [];
    var boxes = form.querySelectorAll('input[name="work"]:checked');
    for (var i = 0; i < boxes.length; i++) {
      var w = WORKS[boxes[i].value];
      if (w) out.push(w);
    }
    return out;
  }

  function goStep(n) {
    var steps = form.querySelectorAll('.calc-step');
    for (var i = 0; i < steps.length; i++) {
      steps[i].hidden = steps[i].getAttribute('data-step') !== String(n);
    }
    var legend = form.querySelector('.calc-step[data-step="' + n + '"] .calc-legend');
    if (legend) legend.setAttribute('tabindex', '-1');
  }

  function showError(text) {
    result.hidden = false;
    result.innerHTML = '<p class="calc-error">' + text + '</p>';
    result.focus();
  }

  function render() {
    var model = chosenModel();
    var works = chosenWorks();
    if (!works.length) {
      showError('Отметьте хотя бы одну работу — иначе считать нечего.');
      return;
    }

    var total = 0;
    var days = 0;
    var items = '';
    for (var i = 0; i < works.length; i++) {
      total += works[i].base * model.k;
      days += works[i].days * model.k;
      items += '<li>' + works[i].label + '</li>';
    }

    var low = roundTo(total * 0.85, 500);
    var high = roundTo(total * 1.2, 500);
    var dLow = Math.max(1, Math.round(days * 0.8));
    var dHigh = Math.max(dLow + 1, Math.round(days * 1.3));

    result.hidden = false;
    result.innerHTML =
      '<p class="calc-sum">' + money(low) + ' – ' + money(high) + ' ₽</p>' +
      '<p class="calc-term">' + model.label + ' · срок ' + dLow + '–' + dHigh + ' ' +
        plural(dHigh, 'день', 'дня', 'дней') + '</p>' +
      '<ul class="calc-list">' + items + '</ul>' +
      '<div class="calc-actions">' +
        '<button type="button" class="btn" id="calc-book">Записаться с этим расчётом</button>' +
        '<button type="button" class="btn btn-ghost" id="calc-again">Изменить выбор</button>' +
      '</div>';

    if (note) note.hidden = false;

    var again = document.getElementById('calc-again');
    if (again) {
      again.addEventListener('click', function () {
        result.hidden = true;
        goStep(2);
        var first = form.querySelector('input[name="work"]');
        if (first) first.focus();
      });
    }

    var book = document.getElementById('calc-book');
    if (book) {
      book.addEventListener('click', function () {
        var car = document.getElementById('car');
        var comment = document.getElementById('comment');
        var labels = [];
        for (var j = 0; j < works.length; j++) labels.push(works[j].label);

        if (car) {
          var opts = car.options;
          for (var k = 0; k < opts.length; k++) {
            if (opts[k].text === model.label) { car.selectedIndex = k; break; }
          }
        }
        if (comment) {
          comment.value = 'Расчёт с сайта: ' + model.label + '. Работы: ' + labels.join(', ') +
            '. Ориентир ' + money(low) + '–' + money(high) + ' ₽, срок ' + dLow + '–' + dHigh + ' ' +
            plural(dHigh, 'день', 'дня', 'дней') + '.';
        }
        var booking = document.getElementById('booking');
        if (booking) {
          booking.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var name = document.getElementById('name');
          if (name) name.focus({ preventScroll: true });
        }
      });
    }

    result.setAttribute('tabindex', '-1');
    result.focus({ preventScroll: false });
  }

  var next = form.querySelector('.calc-next');
  if (next) {
    next.addEventListener('click', function () {
      result.hidden = true;
      goStep(2);
      var first = form.querySelector('input[name="work"]');
      if (first) first.focus();
    });
  }

  var back = form.querySelector('.calc-back');
  if (back) {
    back.addEventListener('click', function () {
      result.hidden = true;
      goStep(1);
      var first = form.querySelector('input[name="model"]');
      if (first) first.focus();
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    render();
  });
})();
