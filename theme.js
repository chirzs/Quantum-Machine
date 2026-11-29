// QUANTUM MACHINE — settings, colour themes, black hole and constellations
//
// A gear button beside the navigation opens the settings panel. The site
// identity is a dual accent: electric blue (#087dff) and crimson (#ff244d)
// used independently, with violet (#923dff) appearing only where the two
// overlap or hand off to each other. Further palettes (orange + blue, pink,
// white, green, electric blue) keep the same two-accent structure.
// The choice is saved and applied before the first paint by a tiny inline
// script in each <head>. The black hole, its event horizon, the nav glass and
// the constellations all take their colour from the same CSS variables.

(function () {
  var STORAGE_KEY = "qm-theme";

  var THEMES = [
    { id: "red", label: "Blue + Crimson" },
    { id: "orangeblue", label: "Orange + Blue" },
    { id: "darkblue", label: "Dark Blue" },
    { id: "gold", label: "Gold" },
    { id: "crimson", label: "Crimson" },
    { id: "pink", label: "Pink" },
    { id: "white", label: "White" },
    { id: "green", label: "Green" },
    { id: "navy", label: "Electric blue" }
  ];

  var TIKTOK_URL = "https://www.tiktok.com/@chirzss?_r=1&_t=ZS-9BnfjKmx2py";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
      function (option) {
        var active = option.getAttribute("data-theme-set") === theme;
        option.setAttribute("aria-pressed", String(active));
        option.classList.toggle("is-active", active);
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

  // --- Gear button + settings panel ---
  var GEAR_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="12" r="3.2"/>' +
    '<path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 ' +
    '1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 ' +
    '2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 ' +
    '0 4.6 8.86a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.5h.08A1.7 1.7 ' +
    '0 0 0 10.1 3V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 ' +
    '2.83l-.06.06A1.7 1.7 0 0 0 19.5 9v.08a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 ' +
    '15Z"/></svg>';

  var settings = { toggle: null, panel: null, backdrop: null, lastFocus: null };

  function buildSettings() {
    var nav = document.querySelector("header nav");
    if (!nav) return;

    // The gear sits right beside the navigation links.
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "settings-toggle";
    toggle.id = "settings-toggle";
    toggle.setAttribute("aria-label", "Open settings");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "qm-settings");
    toggle.title = "Settings";
    toggle.innerHTML = GEAR_ICON;
    nav.appendChild(toggle);

    // The panel and its backdrop live in <body>: the glass header's
    // backdrop-filter would otherwise trap position: fixed inside it.
    var backdrop = document.createElement("div");
    backdrop.className = "settings-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    var panel = document.createElement("section");
    panel.className = "settings-panel";
    panel.id = "qm-settings";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "qm-settings-title");
    panel.setAttribute("aria-hidden", "true");

    var options = THEMES.map(function (theme) {
      return (
        '<button type="button" class="theme-option" data-theme-set="' +
        theme.id +
        '" aria-pressed="false">' +
        '<span class="theme-swatch swatch-' +
        theme.id +
        '" aria-hidden="true"></span>' +
        "<span>" +
        theme.label +
        "</span></button>"
      );
    }).join("");

    panel.innerHTML =
      '<div class="settings-head">' +
      '<h2 id="qm-settings-title">Settings</h2>' +
      '<button type="button" class="settings-close" aria-label="Close settings">' +
      '<span aria-hidden="true">×</span></button>' +
      "</div>" +
      '<p class="settings-note">Colour of the site, the black hole and the constellations. Saved on this device.</p>' +
      '<p class="settings-label" id="qm-settings-theme">Accent colour</p>' +
      '<div class="theme-grid" role="group" aria-labelledby="qm-settings-theme">' +
      options +
      "</div>" +
      '<a class="settings-cta" href="' + TIKTOK_URL + '" target="_blank" rel="noopener noreferrer">' +
      "Creator's TikTok account</a>" +
      '<p class="settings-hint">Blue + Crimson and Orange + Blue blend only at their seam; Dark Blue, Gold, Crimson, Pink, White and Green stay single.</p>' +
      '<div class="settings-foot"><span class="settings-dot" aria-hidden="true"></span>Quantum Machine</div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(panel);

    settings.toggle = toggle;
    settings.panel = panel;
    settings.backdrop = backdrop;

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open);
    });

    panel.addEventListener("click", function (event) {
      if (!(event.target instanceof Element)) return;

      var option = event.target.closest("[data-theme-set]");
      if (option) {
        apply(option.getAttribute("data-theme-set"), true);
        return;
      }

      if (event.target.closest(".settings-close")) setOpen(false);
    });

    backdrop.addEventListener("click", function () {
      setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (!panel.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        setOpen(false);
        if (settings.toggle) settings.toggle.focus();
        return;
      }

      // Keep Tab inside the open panel: it wraps from the last control
      // back to the first, and backwards from the first to the last.
      if (event.key !== "Tab") return;

      var focusable = panel.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;

      if (!panel.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    });

    setOpen(false);
  }

  function setOpen(open) {
    var panel = settings.panel;
    var toggle = settings.toggle;
    if (!panel || !toggle) return;

    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("settings-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close settings" : "Open settings");
    panel.setAttribute("aria-hidden", String(!open));
    if ("inert" in panel) panel.inert = !open;

    if (open) {
      settings.lastFocus = document.activeElement;
      var close = panel.querySelector(".settings-close");
      // Wait a beat: the browser restores focus to the button that was
      // clicked right after this handler finishes.
      window.setTimeout(function () {
        if (close && panel.classList.contains("is-open")) close.focus();
      }, 60);
    } else if (settings.lastFocus && settings.lastFocus.focus) {
      settings.lastFocus.focus();
      settings.lastFocus = null;
    }
  }

  // --- The black hole ---
  //
  // A Gargantua-style visualization drawn as one SVG: the accretion disk
  // sits almost edge-on, is lensed up over the top of the shadow and under
  // it (both light arcs), and a thin, continuous white-gold photon ring
  // hugs the completely black event horizon. Everything tinted with the
  // accent variables follows the chosen colour theme.
  function buildBlackHole() {
    var host = document.querySelector(".parallax") || document.body;

    var hole = document.createElement("div");
    hole.className = "blackhole";
    hole.setAttribute("aria-hidden", "true");
    hole.innerHTML =
      '<div class="bh-drift">' +
      '<svg class="bh-art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">' +
      "<defs>" +
      '<radialGradient id="bhAura">' +
      '<stop offset="0" class="bh-stop-accent" stop-opacity="0.5"/>' +
      '<stop offset="0.42" class="bh-stop-accent" stop-opacity="0.13"/>' +
      '<stop offset="1" class="bh-stop-fade" stop-opacity="0"/>' +
      "</radialGradient>" +
      '<linearGradient id="bhDisk" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" class="bh-stop-fade"/>' +
      '<stop offset="0.08" class="bh-stop-deep"/>' +
      '<stop offset="0.26" class="bh-stop-accent"/>' +
      '<stop offset="0.42" class="bh-stop-bright"/>' +
      '<stop offset="0.5" class="bh-stop-hot"/>' +
      '<stop offset="0.58" class="bh-stop-bright"/>' +
      '<stop offset="0.74" class="bh-stop-accent"/>' +
      '<stop offset="0.92" class="bh-stop-deep"/>' +
      '<stop offset="1" class="bh-stop-fade"/>' +
      "</linearGradient>" +
      '<linearGradient id="bhHotArc" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" class="bh-stop-fade"/>' +
      '<stop offset="0.2" class="bh-stop-bright"/>' +
      '<stop offset="0.5" class="bh-stop-hot"/>' +
      '<stop offset="0.8" class="bh-stop-bright"/>' +
      '<stop offset="1" class="bh-stop-fade"/>' +
      "</linearGradient>" +
      '<filter id="bhSoft" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feGaussianBlur stdDeviation="7"/>' +
      "</filter>" +
      '<filter id="bhSoftWide" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feGaussianBlur stdDeviation="16"/>' +
      "</filter>" +
      '<filter id="bhHalation" x="-50%" y="-50%" width="200%" height="200%">' +
      '<feGaussianBlur stdDeviation="3.4" result="glow"/>' +
      "<feMerge>" +
      '<feMergeNode in="glow"/><feMergeNode in="glow"/>' +
      '<feMergeNode in="SourceGraphic"/>' +
      "</feMerge>" +
      "</filter>" +
      "</defs>" +
      // Ambient gravity glow
      '<circle class="bh-glow" cx="200" cy="200" r="190" fill="url(#bhAura)"/>' +
      // Far side of the disk, lensed up over the top of the shadow
      '<g class="bh-arc-far">' +
      '<path d="M 16 212 C 40 96 116 42 200 42 C 284 42 360 96 384 212" fill="none" ' +
      'class="bh-stroke-accent" stroke-width="32" stroke-linecap="round" filter="url(#bhSoftWide)" opacity="0.6"/>' +
      '<path d="M 30 208 C 52 110 122 58 200 58 C 278 58 348 110 370 208" fill="none" ' +
      'stroke="url(#bhDisk)" stroke-width="13" stroke-linecap="round" filter="url(#bhSoft)" opacity="0.92"/>' +
      '<path d="M 78 204 C 96 106 144 66 200 66 C 256 66 304 106 322 204" fill="none" ' +
      'stroke="url(#bhDisk)" stroke-width="16" stroke-linecap="round" filter="url(#bhSoft)" opacity="0.55"/>' +
      '<path d="M 92 202 C 106 122 148 88 200 88 C 252 88 294 122 308 202" fill="none" ' +
      'stroke="url(#bhHotArc)" stroke-width="7" stroke-linecap="round" filter="url(#bhHalation)"/>' +
      "</g>" +
      // The far half of the disk plane, seen edge-on
      '<path d="M 22 200 A 178 30 0 0 1 378 200" fill="none" stroke="url(#bhDisk)" ' +
      'stroke-width="44" stroke-linecap="round" filter="url(#bhSoftWide)" opacity="0.5"/>' +
      '<path d="M 30 200 A 170 26 0 0 1 370 200" fill="none" stroke="url(#bhDisk)" ' +
      'stroke-width="10" stroke-linecap="round" opacity="0.8"/>' +
      // Doppler beaming: the approaching side burns brighter
      '<ellipse cx="118" cy="200" rx="76" ry="17" fill="url(#bhHotArc)" filter="url(#bhSoft)" opacity="0.45"/>' +
      // Completely black event horizon
      '<circle cx="200" cy="200" r="90" fill="#000000"/>' +
      // The near half of the disk, wrapping in front of the bottom of the shadow
      '<g class="bh-arc-near">' +
      '<path d="M 22 200 A 178 30 0 0 0 378 200" fill="none" stroke="url(#bhDisk)" ' +
      'stroke-width="40" stroke-linecap="round" filter="url(#bhSoftWide)" opacity="0.6"/>' +
      '<path d="M 30 200 A 170 26 0 0 0 370 200" fill="none" stroke="url(#bhDisk)" ' +
      'stroke-width="7" stroke-linecap="round" opacity="0.92"/>' +
      '<path d="M 96 200 C 112 270 152 304 200 304 C 248 304 288 270 304 200" fill="none" ' +
      'stroke="url(#bhHotArc)" stroke-width="4.5" stroke-linecap="round" filter="url(#bhHalation)" opacity="0.9"/>' +
      "</g>" +
      // The photon ring: thin, continuous, brightest, drawn last so the
      // disk and the shadow can never hide or swallow it
      '<g class="bh-photon">' +
      '<circle cx="200" cy="200" r="93" fill="none" class="bh-stroke-halo" stroke-width="16" ' +
      'filter="url(#bhSoft)" opacity="0.6"/>' +
      '<circle cx="200" cy="200" r="92" fill="none" stroke="#fff8e6" stroke-width="2.6" ' +
      'filter="url(#bhHalation)"/>' +
      '<circle cx="200" cy="200" r="91" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.95"/>' +
      "</g>" +
      "</svg>" +
      "</div>";

    host.appendChild(hole);
    return hole;
  }

  // --- Constellations drawn as tiny star maps ---
  var CONSTELLATIONS = [
    {
      cls: "c-a",
      stars: [[18, 58], [56, 34], [96, 50], [112, 88], [152, 100], [184, 74]],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]
    },
    {
      cls: "c-b",
      stars: [[26, 54], [66, 28], [104, 60], [142, 30], [176, 58]],
      links: [[0, 1], [1, 2], [2, 3], [3, 4]]
    },
    {
      cls: "c-c",
      stars: [[40, 18], [40, 122], [152, 28], [152, 112], [70, 72], [122, 66]],
      links: [[0, 4], [1, 4], [0, 2], [1, 3], [4, 5], [2, 5], [3, 5]]
    },
    {
      cls: "c-d",
      stars: [[30, 112], [70, 80], [110, 96], [150, 54], [186, 70]],
      links: [[0, 1], [1, 2], [2, 3], [3, 4]]
    }
  ];

  function buildConstellations() {
    var host = document.querySelector(".parallax") || document.body;

    var wrap = document.createElement("div");
    wrap.className = "constellations";
    wrap.setAttribute("aria-hidden", "true");

    CONSTELLATIONS.forEach(function (map) {
      var el = document.createElement("div");
      el.className = "constellation " + map.cls;

      var lines = map.links
        .map(function (pair) {
          var a = map.stars[pair[0]];
          var b = map.stars[pair[1]];
          return (
            '<line class="c-line" x1="' + a[0] + '" y1="' + a[1] +
            '" x2="' + b[0] + '" y2="' + b[1] + '"/>'
          );
        })
        .join("");

      var dots = map.stars
        .map(function (star, index) {
          return (
            '<circle class="c-star' +
            (index % 3 === 0 ? " c-star--accent" : index % 3 === 1 ? " c-star--blue" : "") +
            '" cx="' + star[0] + '" cy="' + star[1] +
            '" r="' + (index % 3 === 0 ? 2 : 1.5) + '"/>'
          );
        })
        .join("");

      el.innerHTML =
        '<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid meet">' +
        lines +
        dots +
        "</svg>";

      wrap.appendChild(el);
    });

    host.appendChild(wrap);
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
        var reach = window.innerWidth < 700 ? 0.012 : 0.028;

        x = (event.clientX - window.innerWidth / 2) * reach;
        y = (event.clientY - window.innerHeight / 2) * reach;

        if (ticking) return;
        ticking = true;
        requestAnimationFrame(paint);
      },
      { passive: true }
    );
  }

  buildSettings();
  apply(stored(), false);

  var hole = buildBlackHole();
  buildConstellations();
  buildDecoration();
  followPointer(hole);
})();
