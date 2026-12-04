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
  // A procedural WebGL accretion disk with gravitational lensing, turbulent
  // plasma and a thin photon ring. Its palette is read from CSS variables so
  // it follows the same saved theme as the rest of the site.
  function buildBlackHole() {
    var host = document.querySelector(".parallax") || document.body;

    var hole = document.createElement("div");
    hole.className = "blackhole";
    hole.setAttribute("aria-hidden", "true");
    var canvas = document.createElement("canvas");
    canvas.className = "bh-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hole.appendChild(canvas);

    host.appendChild(hole);

    var gl;
    try {
      gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" }) ||
        canvas.getContext("experimental-webgl");
    } catch (err) {}
    if (!gl) {
      hole.classList.add("bh-fallback");
      return hole;
    }

    var vertexSource =
      "attribute vec2 aPosition; varying vec2 vUv;" +
      "void main(){ vUv=aPosition*0.5+0.5; gl_Position=vec4(aPosition,0.0,1.0); }";
    var fragmentSource = [
      "precision highp float;",
      "varying vec2 vUv; uniform vec2 uResolution; uniform float uTime;",
      "uniform vec3 uAccent; uniform vec3 uBright; uniform vec3 uDeep; uniform vec3 uBlue;",
      "float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }",
      "float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);",
      "return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }",
      "float fbm(vec2 p){ return noise(p)*.56+noise(p*2.03)*.28+noise(p*4.11)*.12+noise(p*8.2)*.04; }",
      "void main(){",
      "vec2 p=(vUv-.5)*2.0; p.x*=uResolution.x/uResolution.y;",
      "float t=uTime; float r=length(p); float a=atan(p.y,p.x);",
      // Differential rotation shears the plasma faster near the event horizon.
      "float orbit=t*(.10+.24/(r+.16));",
      "float field=fbm(vec2(a*7.0-orbit*2.0, r*24.0-t*.72));",
      "float swirl=fbm(vec2(p.x*12.0-t*.42, p.y*34.0+sin(p.x*11.0-t*.5)*2.4));",
      "float shadowR=.225; float shadow=1.0-smoothstep(shadowR-.007,shadowR+.009,r);",
      "float photon=exp(-pow((r-.237)/.009,2.0));",
      "float photonEcho=exp(-pow((r-.251)/.006,2.0))*.19;",
      "float halo=exp(-pow((r-.255)/.045,2.0))*.34;",
      // The distant side of the disk bends over and under the event horizon.
      "float ellipse=length(vec2(p.x/.73,(abs(p.y)-.285)/.205));",
      "float arc=exp(-pow((ellipse-1.0)/(.034+field*.026),2.0));",
      "float arcFine=exp(-pow((ellipse-1.13)/(.018+field*.012),2.0));",
      "float arcMask=smoothstep(.17,.34,abs(p.x))*(1.0-smoothstep(.69,.77,abs(p.x)));",
      "float diskY=sin(p.x*11.0-t*.65)*(.006+swirl*.012);",
      "float inner=smoothstep(.235,.30,abs(p.x)); float outer=1.0-smoothstep(.67,.83,abs(p.x));",
      "float diskWidth=.012+swirl*.031;",
      "float stripe=exp(-pow((p.y-diskY)/diskWidth,2.0))*inner*outer;",
      // Layered turbulence gives the disk fine filaments and broader hot knots.
      "float turbulent=fbm(vec2(p.x*31.0-orbit*3.0,p.y*52.0+t*.35));",
      "float filaments=fbm(vec2(a*18.0-orbit*4.0,r*75.0-t*1.2));",
      "float hotspot=exp(-pow(length(p-vec2(cos(t*.42)*.39,sin(t*.42)*.095))/.055,2.0));",
      "float emissive=arc*arcMask*(.36+turbulent*.92)+arcFine*arcMask*.26+stripe*(.48+turbulent*.92);",
      "emissive*=.76+filaments*.55; emissive+=hotspot*.62;",
      // Relativistic beaming makes the approaching (left) side much brighter.
      "float doppler=.42+1.0*smoothstep(-.78,.30,-p.x);",
      "vec3 hot=mix(uAccent,uBright,smoothstep(.48,.93,turbulent));",
      "hot=mix(hot,vec3(1.0,.86,.67),pow(turbulent,4.0)*.78);",
      "vec3 diskColor=mix(uDeep,hot,smoothstep(.03,.75,emissive))*doppler;",
      "float glow=exp(-r*3.2)*.085;",
      "vec3 color=uAccent*glow + diskColor*emissive*1.75;",
      "color+=uBlue*(halo*.30+arc*arcMask*.13);",
      // Black shadow, rim brightening, then the narrow white photon ring.
      "color=mix(color,vec3(.001,.002,.006),shadow);",
      "color+=uBright*(photon*.65+photonEcho*.28)+vec3(1.0,.91,.76)*photon*.82;",
      "float vignette=1.0-smoothstep(.55,1.15,r); color*=vignette;",
      "color=pow(max(color,0.0),vec3(.82));",
      "gl_FragColor=vec4(color,clamp(max(max(color.r,color.g),color.b)*1.8,0.0,.96));",
      "}"
    ].join("\n");

    function compile(type, source) {
      var shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    var vertex = compile(gl.VERTEX_SHADER, vertexSource);
    var fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) {
      hole.classList.add("bh-fallback");
      return hole;
    }

    var program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      hole.classList.add("bh-fallback");
      return hole;
    }
    gl.useProgram(program);

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    var position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    var resolution = gl.getUniformLocation(program, "uResolution");
    var time = gl.getUniformLocation(program, "uTime");
    var accent = gl.getUniformLocation(program, "uAccent");
    var bright = gl.getUniformLocation(program, "uBright");
    var deep = gl.getUniformLocation(program, "uDeep");
    var blue = gl.getUniformLocation(program, "uBlue");

    function cssColor(name, fallback) {
      var value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      var channels = value.split(",").map(Number);
      return channels.length === 3 && channels.every(Number.isFinite)
        ? channels.map(function (channel) { return channel / 255; })
        : fallback;
    }

    function updatePalette() {
      gl.useProgram(program);
      gl.uniform3fv(accent, cssColor("--accent-rgb", [1,.14,.3]));
      gl.uniform3fv(bright, cssColor("--accent-bright-rgb", [1,.42,.54]));
      gl.uniform3fv(deep, cssColor("--accent-deep-rgb", [.69,.05,.19]));
      gl.uniform3fv(blue, cssColor("--accent-2-rgb", [.03,.49,1]));
    }
    updatePalette();

    var paletteObserver = new MutationObserver(updatePalette);
    paletteObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    var reduced = reduceMotion.matches;
    var visible = true;
    var start = performance.now();
    var frame = 0;
    // Keep the procedural effect light enough for phones while retaining a
    // crisp result on high-density screens.
    var pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
    var lastRender = 0;

    function resize() {
      var rect = hole.getBoundingClientRect();
      var w = Math.max(1, Math.min(512, Math.round(rect.width * pixelRatio)));
      var h = Math.max(1, Math.min(512, Math.round(rect.height * pixelRatio)));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(resolution, w, h);
      }
    }

    function draw(now) {
      frame = 0;
      if (!visible || document.hidden || gl.isContextLost()) return;
      if (!reduced && now - lastRender < 1000 / 30) {
        frame = requestAnimationFrame(draw);
        return;
      }
      lastRender = now;
      resize();
      gl.uniform1f(time, reduced ? 0 : (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduced) frame = requestAnimationFrame(draw);
    }

    function startDrawing() {
      if (!frame && visible && !document.hidden && !reduced) frame = requestAnimationFrame(draw);
      else if (reduced && visible && !document.hidden) draw(performance.now());
    }

    if ("IntersectionObserver" in window) {
      var visibility = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (!visible && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
        if (visible) startDrawing();
      });
      visibility.observe(hole);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      else startDrawing();
    });
    window.addEventListener("resize", function () {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      resize();
    }, { passive: true });

    if (reduced) draw(performance.now());
    else startDrawing();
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
