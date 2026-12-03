(function () {
  var img = document.getElementById('hero-img');
  if (!img) return;

  var shots = [
    { src: 'assets/photos/hero-transit.webp?v=20261203d', alt: 'Синий микроавтобус в тёмной студии' },
    { src: 'assets/photos/hero-sprinter.webp?v=20261203d', alt: 'Чёрный Mercedes Sprinter в тёмной студии' },
    { src: 'assets/photos/hero-master.webp?v=20261203d', alt: 'Красный Renault Master в тёмной студии' },
    { src: 'assets/photos/hero-jumper.webp?v=20261203d', alt: 'Белый Citroen Jumper в тёмной студии' },
    { src: 'assets/photos/hero-boxer.webp?v=20261203d', alt: 'Белый Peugeot Boxer в тёмной студии' },
    { src: 'assets/photos/hero-iveco.webp?v=20261203d', alt: 'Белый IVECO Daily в тёмной студии' },
    { src: 'assets/photos/hero-ducato.webp?v=20261203d', alt: 'Бордовый Fiat Ducato в тёмной студии' },
    { src: 'assets/photos/hero-gazelle.webp?v=20261203d', alt: 'Белая ГАЗ Газель в тёмной студии' }
  ];

  var i = 0;

  // ручной выбор для проверки: ?hero=jumper
  var hero = new URLSearchParams(location.search).get('hero');
  if (hero) {
    var want = hero.toLowerCase();
    for (var k = 0; k < shots.length; k++) {
      if (shots[k].src.indexOf('hero-' + want) !== -1) { i = k; break; }
    }
  } else {
    i = Math.floor(Math.random() * shots.length);
    try {
      var prev = sessionStorage.getItem('hero-shot');
      if (prev !== null && shots.length > 1) {
        var p = parseInt(prev, 10);
        if (p === i) i = (i + 1) % shots.length;
      }
      sessionStorage.setItem('hero-shot', String(i));
    } catch (e) {}
  }

  img.src = shots[i].src;
  img.alt = shots[i].alt;
})();
