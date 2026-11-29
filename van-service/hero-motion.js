/* Свет под курсором на первом экране — одно движение, тихое.
   Не создаётся на сенсорных экранах и при reduced-motion: там нет смысла
   и незачем тратить кадры. Подключается без defer-логики: скрипт ставится
   в конец body, элемент .hero-sixt-media к этому моменту уже есть. */
(function () {
  var media = document.querySelector('.hero-sixt-media');
  if (!media) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var light = document.createElement('div');
  light.className = 'hero-light';
  light.setAttribute('aria-hidden', 'true');
  media.appendChild(light);

  var frame = 0;
  var x = media.clientWidth * 0.32;
  var y = media.clientHeight * 0.62;

  function place() {
    frame = 0;
    light.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }

  place();

  media.addEventListener('pointermove', function (event) {
    var box = media.getBoundingClientRect();
    x = event.clientX - box.left;
    y = event.clientY - box.top;
    if (!frame) frame = window.requestAnimationFrame(place);
  }, { passive: true });
}());
