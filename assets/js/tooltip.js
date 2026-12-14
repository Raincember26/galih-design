// A small tooltip that follows the cursor, for any element carrying data-tooltip.
// Used by the project cards that have no case-study page yet.
(function () {
  var cards = document.querySelectorAll("[data-tooltip]");
  if (!cards.length) return;

  var tip = document.createElement("div");
  tip.setAttribute("role", "tooltip");
  tip.className =
    "pointer-events-none fixed left-0 top-0 z-50 max-w-xs rounded-xl bg-gray-800 px-4 py-2 " +
    "text-base font-medium text-white opacity-0 transition-opacity duration-150";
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
      tip.textContent = card.getAttribute("data-tooltip");
      place(e);
      tip.style.opacity = "1";
    });
    card.addEventListener("mousemove", place);
    card.addEventListener("mouseleave", function () {
      tip.style.opacity = "0";
    });
  });
})();
