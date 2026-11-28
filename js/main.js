/* Vanity slider: the dots switch the star-shaped photo, and the photos
   also advance automatically (dot order: left -> middle -> right -> left ...). */
(function () {
  var imgs = document.querySelectorAll('.star-img');
  var dots = document.querySelectorAll('.dot');
  if (!imgs.length || !dots.length) return;

  var INTERVAL = 4500;           // ms between automatic changes
  var current = 0;
  imgs.forEach(function (img, i) { if (img.classList.contains('is-active')) current = i; });
  var timer = null;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(n) {
    current = n;
    imgs.forEach(function (img, i) { img.classList.toggle('is-active', i === n); });
    dots.forEach(function (dot, i) {
      var on = i === n;
      dot.classList.toggle('is-active', on);
      if (on) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
    });
  }

  function start() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () { show((current + 1) % imgs.length); }, INTERVAL);
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { show(i); restart(); });
    dot.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % dots.length;
      if (e.key === 'ArrowLeft') next = (i - 1 + dots.length) % dots.length;
      if (next !== null) { show(next); dots[next].focus(); restart(); e.preventDefault(); }
    });
  });

  // Don't run in a hidden tab.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  start();
})();
