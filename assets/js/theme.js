// Theme toggle. The class is set before first paint by the inline script in <head>;
// this only flips it and remembers the choice.
(function () {
  var button = document.getElementById('theme-toggle');
  if (!button) return;
  var label = function () {
    button.setAttribute('aria-label',
      document.documentElement.classList.contains('dark') ? 'Switch to light theme' : 'Switch to dark theme');
  };
  label();
  button.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    label();
  });
})();
