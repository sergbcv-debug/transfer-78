/* «В избранное»: Chrome не даёт сайту добавлять закладки сам,
   поэтому пробуем старый API и показываем подсказку про Ctrl+D */

(function () {
  'use strict';

  var btn = document.getElementById('fav-btn');
  var hint = document.getElementById('fav-hint');
  if (!btn || !hint) return;

  var isMac = /Mac|iPhone|iPad/i.test(navigator.userAgent);
  var timer = null;

  hint.innerHTML = isMac
    ? 'Нажмите <kbd>⌘</kbd> + <kbd>D</kbd>, чтобы добавить сайт в закладки.'
    : 'Нажмите <kbd>Ctrl</kbd> + <kbd>D</kbd>, чтобы добавить сайт в закладки.';

  function close() {
    hint.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }

  function open() {
    hint.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('is-done');
    if (timer) clearTimeout(timer);
    timer = setTimeout(close, 6000);
  }

  btn.setAttribute('aria-expanded', 'false');

  btn.addEventListener('click', function () {
    // старые браузеры умели это сами
    try {
      if (window.sidebar && window.sidebar.addPanel) {
        window.sidebar.addPanel(document.title, location.href, '');
        return;
      }
      if (window.external && 'AddFavorite' in window.external) {
        window.external.AddFavorite(location.href, document.title);
        return;
      }
    } catch (e) { /* молча идём к подсказке */ }

    if (hint.hidden) open(); else close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  document.addEventListener('click', function (e) {
    if (!hint.hidden && !btn.contains(e.target) && !hint.contains(e.target)) close();
  });
})();
