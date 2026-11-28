// QUANTUM MACHINE — lightweight motion layer
// Parallax layers + scroll depth + page transitions + button ripples.
// No libraries, rAF-throttled, and disabled when the user asks for reduced motion.

(function () {
  var root = document.documentElement;
  var body = document.body;

  // Mark that JS is available before any styles depend on it.
  root.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = window.matchMedia("(max-width: 700px)").matches;

  // Let the page fade in after the first paint.
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      body.classList.add("page-ready");
    });
  });

  try {
    // --- Page exit: fade out, then follow the link ---
    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var target = event.target;
      if (!(target instanceof Element)) return;

      var link = target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }

      if (url.origin !== window.location.origin) return;

      // Same page, same query: let the browser scroll to the anchor.
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      event.preventDefault();
      body.classList.add("is-leaving");

      window.setTimeout(function () {
        window.location.href = link.href;
      }, reduce ? 0 : 300);
    });

    // --- Ripples on buttons ---
    document.addEventListener("pointerdown", function (event) {
      if (reduce) return;

      var target = event.target;
      if (!(target instanceof Element)) return;

      var button = target.closest(".btn");
      if (!button) return;

      var rect = button.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 2.2;
      var ripple = document.createElement("span");

      ripple.className = "ripple";
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = event.clientX - rect.left - size / 2 + "px";
      ripple.style.top = event.clientY - rect.top - size / 2 + "px";
      button.appendChild(ripple);

      window.setTimeout(function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 700);
    });

    // --- Parallax background layers + hero depth ---
    var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    var depth = document.querySelector("[data-depth]");
    var speedScale = small ? 0.55 : 1;
    var ticking = false;

    function clamp(value, min, max) {
      return value < min ? min : value > max ? max : value;
    }

    function render() {
      ticking = false;

      var y = window.pageYOffset || window.scrollY || 0;

      for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        var speed = parseFloat(layer.getAttribute("data-parallax")) || 0;
        layer.style.transform = "translate3d(0," + (y * speed * speedScale).toFixed(1) + "px,0)";
      }

      if (depth) {
        var viewport = window.innerHeight || 800;
        var progress = clamp(y / viewport, 0, 1);

        depth.style.transform =
          "perspective(1200px) translate3d(0," +
          (progress * 70).toFixed(1) +
          "px," +
          (-progress * 160).toFixed(1) +
          "px) rotateX(" +
          (progress * 7).toFixed(2) +
          "deg)";
        depth.style.opacity = String(clamp(1 - progress * 1.15, 0, 1));
      }
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(render);
    }

    if (!reduce && layers.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      render();
    }

    // --- Reveal blocks as they scroll into view ---
    var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

    if (!reduce && "IntersectionObserver" in window && revealEls.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  } catch (err) {
    // Motion is decoration: never let it block the page.
    console.warn("Quantum motion layer skipped:", err);
    body.classList.add("page-ready");
  }
})();
