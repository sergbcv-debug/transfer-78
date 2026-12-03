/* Квиз первого экрана → переносит выбранную марку в калькулятор */

(function () {
  'use strict';

  var next = document.getElementById('hq-next');
  if (!next) return;

  next.addEventListener('click', function () {
    var picked = document.querySelector('.hq-tile input:checked');
    if (!picked) return;
    var target = document.querySelector('.calc input[name="model"][value="' + picked.value + '"]');
    if (!target) return;
    target.checked = true;
    target.dispatchEvent(new Event('change', { bubbles: true }));
  });
})();
