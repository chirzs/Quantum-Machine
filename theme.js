// QUANTUM MACHINE — colour themes + a moving black hole
//
// Four palettes: red (default), purple, white and orange. The choice is saved
// and applied before the first paint by a tiny inline script in each <head>.
// The black hole and the extra star decorations take their colour from the same
// CSS variables, so they follow whichever theme is picked.

(function () {
  var STORAGE_KEY = "qm-theme";

  var THEMES = [
    { id: "red", label: "Red" },
    { id: "purple", label: "Purple" },
    { id: "white", label: "White" },
    { id: "orange", label: "Orange" }
  ];

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var smallScreen = window.matchMedia("(max-width: 700px)");

  function isValid(id) {
    return THEMES.some(function (theme) {
      return theme.id === id;
    });
  }

  function stored() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return isValid(value) ? value : "red";
    } catch (err) {
      return "red";
    }
  }

  function apply(id, remember) {
    var theme = isValid(id) ? id : "red";

    root.setAttribute("data-theme", theme);

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-theme-set]"),
      function (dot) {
        dot.setAttribute(
          "aria-pressed",
          String(dot.getAttribute("data-theme-set") === theme)
        );
      }
    );

    if (remember) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (err) {
        // Private mode: the theme still applies for this page view.
      }
    }
  }

  // --- Swatches in the header ---
  function buildSwitcher() {
    var nav = document.querySelector("header nav");
    if (!nav) return null;

    var group = document.createElement("div");
    group.className = "theme-switch";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Colour theme");

    THEMES.forEach(function (theme) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "theme-dot";
      button.setAttribute("data-theme-set", theme.id);
      button.setAttribute("aria-label", theme.label + " theme");
      button.title = theme.label + " theme";
      button.setAttribute("aria-pressed", "false");
      group.appendChild(button);
    });

    group.addEventListener("click", function (event) {
      if (!(event.target instanceof Element)) return;
      var dot = event.target.closest("[data-theme-set]");
      if (!dot) return;
      apply(dot.getAttribute("data-theme-set"), true);
    });

    // On phones the swatches float above the page instead of crowding the
    // header. They live in <body> there because the glass header's filter
    // would otherwise become the containing block for position: fixed.
    placeSwitcher(group);

    smallScreen.addEventListener("change", function () {
      placeSwitcher(group);
    });

    return group;
  }

  function placeSwitcher(group) {
    var host = smallScreen.matches
      ? document.body
      : document.querySelector("header nav") || document.body;

    if (group.parentNode !== host) host.appendChild(group);
  }

  // --- The black hole: disc, lensing ring, dark core and orbiting sparks ---
  function buildBlackHole() {
    var host = document.querySelector(".parallax") || document.body;

    var hole = document.createElement("div");
    hole.className = "blackhole";
    hole.setAttribute("aria-hidden", "true");
    hole.innerHTML =
      '<div class="bh-drift">' +
      '<div class="bh-halo"></div>' +
      '<div class="bh-disk bh-disk-back"></div>' +
      '<div class="bh-disk bh-disk-front"></div>' +
      '<div class="bh-lens"></div>' +
      '<div class="bh-core"></div>' +
      '<div class="bh-orbit bh-orbit-a"><span class="bh-spark"></span></div>' +
      '<div class="bh-orbit bh-orbit-b">' +
      '<span class="bh-spark"></span>' +
      '<span class="bh-spark bh-spark-two"></span>' +
      "</div>" +
      "</div>";

    host.appendChild(hole);
    return hole;
  }

  // --- Extra decoration: floating stars and two shooting stars ---
  function buildDecoration() {
    var host = document.querySelector(".parallax") || document.body;

    var deco = document.createElement("div");
    deco.className = "deco";
    deco.setAttribute("aria-hidden", "true");
    deco.innerHTML =
      '<span class="deco-star deco-star-a"></span>' +
      '<span class="deco-star deco-star-b"></span>' +
      '<span class="deco-star deco-star-c"></span>' +
      '<span class="deco-star deco-star-d"></span>' +
      '<span class="deco-shoot deco-shoot-a"></span>' +
      '<span class="deco-shoot deco-shoot-b"></span>';

    host.appendChild(deco);
  }

  // --- The hole leans a little towards the pointer ---
  function followPointer(hole) {
    if (!hole || reduceMotion.matches) return;

    var ticking = false;
    var x = 0;
    var y = 0;

    function paint() {
      ticking = false;
      hole.style.setProperty("--bh-x", x.toFixed(1) + "px");
      hole.style.setProperty("--bh-y", y.toFixed(1) + "px");
    }

    window.addEventListener(
      "pointermove",
      function (event) {
        var reach = smallScreen.matches ? 0.012 : 0.028;

        x = (event.clientX - window.innerWidth / 2) * reach;
        y = (event.clientY - window.innerHeight / 2) * reach;

        if (ticking) return;
        ticking = true;
        requestAnimationFrame(paint);
      },
      { passive: true }
    );
  }

  buildSwitcher();
  apply(stored(), false);

  var hole = buildBlackHole();
  buildDecoration();
  followPointer(hole);
})();
