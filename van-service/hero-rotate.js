(function () {
  var img = document.getElementById('hero-img');
  if (!img) return;

  var shots = [
    { src: 'assets/photos/hero-transit.jpg', alt: 'Синий микроавтобус в тёмной студии' },
    { src: 'assets/photos/hero-sprinter.jpg', alt: 'Чёрный Mercedes Sprinter в тёмной студии' },
    { src: 'assets/photos/hero-master.jpg', alt: 'Красный Renault Master в тёмной студии' },
    { src: 'assets/photos/hero-jumper.jpg', alt: 'Белый Citroen Jumper в тёмной студии' },
    { src: 'assets/photos/hero-boxer.jpg', alt: 'Белый Peugeot Boxer в тёмной студии' },
    { src: 'assets/photos/hero-iveco.jpg', alt: 'Белый IVECO Daily в тёмной студии' },
    { src: 'assets/photos/hero-ducato.jpg', alt: 'Бордовый Fiat Ducato в тёмной студии' },
    { src: 'assets/photos/hero-gazelle.jpg', alt: 'Белая ГАЗ Газель в тёмной студии' }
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
