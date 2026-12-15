// Shrink the header and its logo once the page has scrolled.
// The class is applied immediately on load so a restored scroll position does not
// flash the full-size logo first.
(function () {
  var bar = document.getElementById('site-header');
  if (!bar) return;
  var apply = function () {
    bar.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  apply();
  window.addEventListener('scroll', apply, { passive: true });
})();
