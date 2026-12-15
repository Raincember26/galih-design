// A small tooltip that follows the cursor, for any element carrying data-tooltip.
// Used by the project cards that have no case-study page yet.
(function () {
  var cards = document.querySelectorAll("[data-tooltip]");
  if (!cards.length) return;

  var tip = document.createElement("div");
  tip.setAttribute("role", "tooltip");
  tip.className =
    "pointer-events-none fixed left-0 top-0 z-50 flex max-w-xs items-center gap-1.5 rounded-xl " +
    "bg-gray-800 dark:bg-gray-100 px-4 py-2 text-sm font-medium text-white dark:text-gray-900 opacity-0 transition-opacity duration-150";
  tip.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 shrink-0" aria-hidden="true">' +
    '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>' +
    '<path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg><span></span>';
  var label = tip.querySelector("span");
  document.body.appendChild(tip);

  var OFFSET_X = 14, OFFSET_Y = 18, EDGE = 12;

  function place(e) {
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var x = e.clientX + OFFSET_X;
    var y = e.clientY + OFFSET_Y;
    if (x + w + EDGE > window.innerWidth) x = e.clientX - w - OFFSET_X;
    if (y + h + EDGE > window.innerHeight) y = e.clientY - h - OFFSET_Y;
    tip.style.transform = "translate3d(" + x + "px," + y + "px,0)";
  }

  cards.forEach(function (card) {
    card.addEventListener("mouseenter", function (e) {
      label.textContent = card.getAttribute("data-tooltip");
      place(e);
      tip.style.opacity = "1";
    });
    card.addEventListener("mousemove", place);
    card.addEventListener("mouseleave", function () {
      tip.style.opacity = "0";
    });
  });
})();
