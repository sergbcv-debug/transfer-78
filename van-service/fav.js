/* «Поделиться»: браузер не даёт сайту добавлять закладки сам, поэтому
   кнопка делает то, что действительно возможно — отправляет ссылку через
   системное окно «Поделиться», а если его нет — копирует адрес в буфер.
   Подсказка про Ctrl+D / ⌘D остаётся последним запасным вариантом. */

(function () {
  'use strict';

  var btn = document.getElementById('fav-btn');
  var hint = document.getElementById('fav-hint');
  if (!btn || !hint) return;

  var isMac = /Mac|iPhone|iPad/i.test(navigator.userAgent);
  var timer = null;
  var shortcut = isMac
    ? 'Нажмите <kbd>⌘</kbd> + <kbd>D</kbd>, чтобы добавить сайт в закладки.'
    : 'Нажмите <kbd>Ctrl</kbd> + <kbd>D</kbd>, чтобы добавить сайт в закладки.';

  function say(text) {
    hint.innerHTML = text;
    hint.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('is-done');
    if (timer) clearTimeout(timer);
    timer = setTimeout(close, 6000);
  }

  function close() {
    hint.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.setAttribute('aria-expanded', 'false');

  btn.addEventListener('click', function () {
    var url = location.href;
    var title = document.title;

    if (navigator.share) {
      navigator.share({ title: title, url: url }).then(function () {
        say('Ссылка отправлена.');
      }).catch(function (e) {
        if (e && e.name === 'AbortError') return;
        copy();
      });
      return;
    }

    copy();

    function copy() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          say('Ссылка скопирована — вставьте её в сообщение или в закладки.');
        }).catch(function () {
          say(shortcut);
        });
        return;
      }
      say(shortcut);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  document.addEventListener('click', function (e) {
    if (!hint.hidden && !btn.contains(e.target) && !hint.contains(e.target)) close();
  });
})();
