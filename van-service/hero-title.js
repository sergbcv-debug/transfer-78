/* Появление заголовка первого экрана по словам — через GSAP SplitText.
   Правила:
   - без JS (или если GSAP не загрузился) остаётся прежняя CSS-анимация блока;
   - при reduced-motion заголовок просто виден, никакого деления и анимации;
   - текст остаётся одним h1, слова — только визуальное оформление.
   Замеры и решение — DESIGN.md, «Первый экран: движение». */
(function () {
  var title = document.getElementById('hero-title');
  var root = document.documentElement;

  // страховка: нет библиотек — возвращаем CSS-анимацию и уходим
  if (!title || !window.gsap || !window.SplitText) {
    root.classList.remove('js-split');
    return;
  }

  // сначала показываем текст, потом анимируем: если что-то сорвётся,
  // заголовок всё равно читается
  title.classList.add('split-done');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    gsap.registerPlugin(SplitText);
    var split = new SplitText(title, { type: 'words', wordsClass: 'hero-word' });
    gsap.from(split.words, {
      opacity: 0,
      yPercent: 18,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.045,
      clearProps: 'transform'
    });
  } catch (e) {
    // если разбивка сломалась — снимаем блокировку и оставляем текст как есть
    title.classList.add('split-done');
    root.classList.remove('js-split');
  }
}());
