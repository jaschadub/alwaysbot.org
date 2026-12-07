// alwaysbot.org: the colour theme chooser and the back-to-top button.
// The choice stays in this browser (localStorage); nothing is sent anywhere.
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-theme]");

  function current() {
    return root.dataset.theme || "system";
  }

  function show() {
    var now = current();
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setTheme === now));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var choice = b.dataset.setTheme;
      if (choice === "system") {
        delete root.dataset.theme;
      } else {
        root.dataset.theme = choice;
      }
      try {
        if (choice === "system") localStorage.removeItem("theme");
        else localStorage.setItem("theme", choice);
      } catch (e) {}
      show();
    });
  });
  show();

  // Back to top: shown once the visitor is a screen or so down the page.
  var top = document.querySelector(".totop");
  if (top) {
    var tick = false;
    var update = function () {
      tick = false;
      top.classList.toggle("is-shown", window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", function () {
      if (!tick) { tick = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
    top.addEventListener("click", function (e) {
      e.preventDefault();
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
      var bar = document.getElementById("top");
      if (bar) bar.querySelector("a").focus({ preventScroll: true });
    });
  }
})();
