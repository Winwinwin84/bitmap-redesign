/* ------------------------------------------------------------------
   Hero application slideshow.
   Data: window.BITMAP_HERO (assets/data/hero.js), overridden by the
   Image Manager's localStorage copy ("bitmap-hero").
   Behaviour: crossfade + Ken Burns, caption chip, progress bar,
   dots, pause button. Auto-advance pauses off-screen / hidden tab.
   prefers-reduced-motion: no auto-advance, no Ken Burns — dots only.
   ------------------------------------------------------------------ */
(function () {
  var fig = document.getElementById("hero-showcase");
  if (!fig) return;
  var stage = document.getElementById("showcase-stage");
  var capEl = document.getElementById("showcase-caption");
  var bar = fig.querySelector(".showcase__bar");
  var prog = document.getElementById("showcase-progress");
  var dotsEl = document.getElementById("showcase-dots");
  var pauseBtn = document.getElementById("showcase-pause");
  if (!stage || !capEl || !dotsEl || !pauseBtn) return;

  var data = { interval: 5200, images: [] };
  try { data = Object.assign(data, window.BITMAP_HERO || {}); } catch (e) { /* ignore */ }
  try {
    var ov = JSON.parse(localStorage.getItem("bitmap-hero") || "null");
    if (ov && Array.isArray(ov.images) && ov.images.length) data = ov;
  } catch (e) { /* ignore */ }

  var images = (data.images || []).filter(function (im) { return im && im.src; });
  if (!images.length) {
    stage.innerHTML = '<div class="showcase__fallback">SHOWCASE IMAGES NOT CONFIGURED<br>ADD THEM IN IMAGE-MANAGER.HTML</div>';
    bar.style.display = "none";
    dotsEl.style.display = "none";
    pauseBtn.style.display = "none";
    return;
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var interval = Math.max(2500, Number(data.interval) || 5200);
  var n = images.length;
  var cur = -1;
  var timer = null;
  var paused = false;
  var inView = true;

  /* clear first so the Image Manager can re-run this script for live preview */
  stage.innerHTML = "";
  dotsEl.innerHTML = "";
  if (capEl) capEl.classList.remove("is-visible");

  /* build slides + dots */
  var slides = images.map(function (im, i) {
    var d = document.createElement("div");
    d.className = "showcase__slide";
    var img = document.createElement("img");
    img.src = im.src;
    img.alt = im.caption || "Machine vision application " + (i + 1);
    if (i > 0) img.loading = "lazy";
    if (i === 0) img.fetchPriority = "high";
    d.appendChild(img);
    stage.appendChild(d);
    return d;
  });
  var dots = images.map(function (im, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show application " + (i + 1) + " of " + n);
    b.addEventListener("click", function () { show(i); restart(); });
    dotsEl.appendChild(b);
    return b;
  });

  if (n < 2) { pauseBtn.style.display = "none"; bar.style.display = "none"; }

  function show(i) {
    if (i === cur) return;
    cur = i;
    slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
    dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
    var cap = images[i].caption || "";
    if (cap) {
      capEl.textContent = cap;
      capEl.classList.add("is-visible");
    } else {
      capEl.classList.remove("is-visible");
    }
    /* restart progress animation */
    if (prog && bar && bar.style.display !== "none") {
      prog.classList.remove("is-running");
      void prog.offsetWidth;
      if (!paused && !reduce && n > 1) {
        prog.style.setProperty("--showcase-dur", interval + "ms");
        prog.classList.add("is-running");
      }
    }
  }

  function tick() { show((cur + 1) % n); }
  function restart() {
    if (timer) { clearInterval(timer); timer = null; }
    if (!reduce && n > 1 && !paused && inView && !document.hidden) timer = setInterval(tick, interval);
  }
  function setPaused(p) {
    paused = p;
    pauseBtn.textContent = p ? "Play" : "Pause";
    pauseBtn.setAttribute("aria-pressed", p ? "true" : "false");
    if (p) { if (timer) { clearInterval(timer); timer = null; } if (prog) prog.classList.remove("is-running"); }
    else restart();
  }
  pauseBtn.addEventListener("click", function () { setPaused(!paused); });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (timer) { clearInterval(timer); timer = null; } }
    else restart();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      restart();
    }, { threshold: 0.15 }).observe(fig);
  }

  show(0);
  restart();
})();
