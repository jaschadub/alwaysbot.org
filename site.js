// alwaysbot.org: the color theme chooser, the download button and the
// back-to-top button.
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

  // The download button names the visitor's system. Read in this browser
  // only; nothing is sent. Without JavaScript, or on any other system, it
  // stays "Download for Linux, Mac & Windows".
  var dl = document.getElementById("download");
  var note = document.getElementById("download-note");
  if (dl && note) {
    var ua = navigator.userAgent || "";
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform || "";
    var mobile = /Android|iPhone|iPad|iPod/i.test(ua) ||
      (navigator.maxTouchPoints > 1 && /Mac/i.test(platform));
    var winDocs = "https://docs.alwaysbot.org/install/#windows";
    var macDocs = "https://docs.alwaysbot.org/install/#experimental-mac-test-build";
    if (!mobile && /Mac/i.test(platform)) {
      dl.textContent = "Download for Mac";
      note.innerHTML = 'Mac: .dmg for Apple silicon, experimental and not signed by Apple, ' +
        '<a href="' + macDocs + '" target="_blank" rel="noopener">how to open it</a> · ' +
        'Also for <a href="https://github.com/jaschadub/AlwaysBot/releases/latest">Linux and Windows</a> · Apache 2.0';
    } else if (!mobile && /Win/i.test(platform)) {
      dl.textContent = "Download for Windows";
      note.innerHTML = 'Windows 11, 64-bit Intel or AMD: get the -setup.exe. Not signed with a Windows certificate yet, ' +
        '<a href="' + winDocs + '" target="_blank" rel="noopener">how to open it</a> · ' +
        'Also for <a href="https://github.com/jaschadub/AlwaysBot/releases/latest">Linux and Mac</a> · Apache 2.0';
    } else if (!mobile && /Linux|X11/i.test(platform + " " + ua) && !/CrOS/i.test(ua)) {
      dl.textContent = "Download for Linux";
      note.innerHTML = 'Signed .deb, .rpm and AppImage · Also for Mac: ' +
        '<a href="' + macDocs + '" target="_blank" rel="noopener">.dmg for Apple silicon, experimental</a> · ' +
        '<a href="' + winDocs + '" target="_blank" rel="noopener">Windows 11</a> · ' +
        'Apache 2.0';
    }
  }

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
