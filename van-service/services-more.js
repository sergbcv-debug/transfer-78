/* «Ещё» у направлений: раскрывает текст под абзацем, кнопка остаётся в конце строки */

(function () {
  'use strict';

  var buttons = document.querySelectorAll('.service-more-btn');

  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('aria-controls');
      var box = id ? document.getElementById(id) : null;
      if (!box) return;

      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      box.hidden = isOpen;
      btn.textContent = isOpen ? 'Ещё' : 'Свернуть';
    });
  });
})();
