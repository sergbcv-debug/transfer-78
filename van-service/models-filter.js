/* Выбор марки: прайс только для этой модели */

(function () {
  'use strict';

  var services = document.getElementById('services');
  var panel = document.getElementById('services-filter');
  if (!services || !panel) return;

  var tables = services.querySelectorAll('.service-table');
  var items = services.querySelectorAll('details.service-item');

  function clearMarks() {
    for (var i = 0; i < tables.length; i++) {
      var cells = tables[i].querySelectorAll('.is-col');
      for (var j = 0; j < cells.length; j++) cells[j].classList.remove('is-col');
    }
  }

  function makeReset() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'services-filter-reset';
    btn.textContent = 'Показать все марки';
    btn.addEventListener('click', reset);
    return btn;
  }

  function reset() {
    clearMarks();
    services.classList.remove('has-filter');
    services.removeAttribute('data-model');
    panel.hidden = true;
    panel.textContent = '';
  }

  /**
   * model — ключ колонки (ducato, transit, …)
   * name  — подпись для панели
   * group — необязательно: индекс направления, которое раскрыть; остальные закрыть
   */
  function apply(model, name, group) {
    if (model === 'gazelle') {
      clearMarks();
      services.classList.remove('has-filter');
      panel.hidden = false;
      panel.textContent = '';
      var t = document.createElement('span');
      t.className = 'services-filter-text';
      t.textContent = name + ' — цены по запросу, оставьте заявку.';
      panel.appendChild(t);
      panel.appendChild(makeReset());
      return;
    }

    clearMarks();
    for (var i = 0; i < tables.length; i++) {
      var cells = tables[i].querySelectorAll('[data-model="' + model + '"]');
      for (var j = 0; j < cells.length; j++) cells[j].classList.add('is-col');
    }

    services.classList.add('has-filter');
    services.setAttribute('data-model', model);

    panel.hidden = false;
    panel.textContent = '';
    var text = document.createElement('span');
    text.className = 'services-filter-text';
    text.innerHTML = 'Показаны цены для: <b></b>';
    text.querySelector('b').textContent = name;
    panel.appendChild(text);
    panel.appendChild(makeReset());

    for (var k = 0; k < items.length; k++) {
      if (typeof group === 'number') items[k].open = k === group;
      else items[k].open = true;
    }
  }

  var links = document.querySelectorAll('.model-link[data-model]');
  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      apply(link.getAttribute('data-model'), link.getAttribute('data-name'));
      services.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // доступно квизу первого экрана
  window.RB = { apply: apply, reset: reset };
})();
