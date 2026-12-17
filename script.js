/* Renders the page from data.js and wires the slider, viewer, video and menu. */
(function () {
  "use strict";
  var data = window.PORTFOLIO || { projects: [], studies: [], films: [] };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var shown = function (list) {
    return (list || []).filter(function (x) { return x.visible !== false; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  };

  /* ---------- Building blocks ---------- */
  function picture(img, sizes, eager) {
    var full = img.full || img.src;
    var srcset = img.full && img.full !== img.src && !img.fw ? ' srcset="' + esc(img.src) + ' 720w, ' + esc(img.full) + ' ' + img.w + 'w" sizes="' + sizes + '"' : "";
    return '<button class="zoomable" type="button" data-full="' + esc(full) + '" data-fw="' + (img.fw || img.w) + '" data-fh="' + (img.fh || img.h) +
      '" aria-label="View full image: ' + esc(img.alt) + '">' +
      '<img src="' + esc(img.src) + '"' + srcset + ' width="' + img.w + '" height="' + img.h + '" alt="' + esc(img.alt) + '"' +
      (eager ? "" : ' loading="lazy"') + ' decoding="async"></button>';
  }
  function frame(img, left, right, sizes, extra) {
    return '<figure class="frame' + (img.surface === "cutout" ? " frame--cutout" : "") + '"' + (extra || "") + ">" +
      '<p class="label"><b>' + esc(left) + "</b><span>" + esc(right || "") + "</span></p>" + picture(img, sizes) + "</figure>";
  }
  function info(p) {
    var rows = '<div><dt>Materials</dt><dd>' + esc(p.materials) + "</dd></div>" +
      '<div><dt>Challenge</dt><dd>' + esc(p.challenge) + "</dd></div>";
    if (p.status) rows += '<div class="status"><dt>Status</dt><dd>' + esc(p.status) + "</dd></div>";
    return '<dl class="info">' + rows + "</dl>";
  }
  function slider(p) {
    var s = p.slider;
    return '<div class="project-slider"><p class="label" style="display:flex;justify-content:space-between;padding-bottom:8px"><b style="color:var(--ink);font-weight:500">Before / After</b><span>Matched crop</span></p>' +
      '<div class="cmp" style="aspect-ratio:' + s.after.w + "/" + s.after.h + '">' +
      '<img src="' + esc(s.after.src) + '" width="' + s.after.w + '" height="' + s.after.h + '" alt="' + esc(s.alt) + '" loading="lazy" decoding="async">' +
      '<img class="cmp-before" src="' + esc(s.before.src) + '" width="' + s.before.w + '" height="' + s.before.h + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cmp-tag is-before">Before</span><span class="cmp-tag is-after">After</span>' +
      '<input type="range" min="0" max="100" step="1" value="50" id="cmp-' + esc(p.id) + '" aria-label="Before and after position for ' + esc(p.title) + '">' +
      '<span class="cmp-handle" aria-hidden="true"></span></div>' +
      '<p class="cmp-caption">' + esc(s.caption) + "</p></div>";
  }

  var films = shown(data.films);
  var filmById = {};
  films.forEach(function (f) { filmById[f.id] = f; });
  function filmFrame(f, i) {
    return '<button class="film-frame zoomable" type="button" style="--i:' + i + '" data-video="' + esc(f.src) + '" data-poster="' + esc(f.poster) +
      '" data-fw="' + f.w + '" data-fh="' + f.h + '" aria-label="View film with sound controls: ' + esc(f.title) + '">' +
      '<video data-auto muted loop playsinline preload="metadata" poster="' + esc(f.poster) + '" src="' + esc(f.loop || f.src) +
      '" width="' + f.w + '" height="' + f.h + '" tabindex="-1" aria-hidden="true"></video></button>';
  }
  var wall = films.slice(0, 5);
  var wallEl = $("films");
  wallEl.innerHTML = wall.map(function (f, i) {
    return '<button class="wall-panel zoomable' + (f.featured ? " is-active" : "") + '" type="button" style="--i:' + i + (f.focus ? ";--focus:" + esc(f.focus) : "") +
      '" data-video="' + esc(f.src) + '" data-poster="' + esc(f.poster) + '" data-fw="' + f.w + '" data-fh="' + f.h +
      '" aria-label="Film ' + pad(i + 1) + ": " + esc(f.title) + '. Press to open with sound controls.">' +
      '<video data-auto muted loop playsinline preload="metadata" poster="' + esc(f.poster) + '" src="' + esc(f.loop || f.src) +
      '" width="' + f.w + '" height="' + f.h + '" tabindex="-1" aria-hidden="true"></video>' +
      '<span class="wall-n" aria-hidden="true">' + pad(i + 1) + "</span>" +
      '<span class="wall-cap" aria-hidden="true"><span><small>Film ' + pad(i + 1) + "</small><b>" + esc(f.title) + "</b>" +
      (f.note ? "<u>" + esc(f.note) + "</u>" : "") + "</span><i>Open film</i></span></button>";
  }).join("");
  var panels = [].slice.call(wallEl.querySelectorAll(".wall-panel"));
  if (panels.length && !wallEl.querySelector(".is-active")) panels[Math.floor(panels.length / 2)].classList.add("is-active");
  function activate(p) { panels.forEach(function (o) { o.classList.toggle("is-active", o === p); }); }
  /* The open film shows its full 9:16 frame; the others share what is left. */
  function sizeWall() {
    var n = panels.length; if (n < 2) return;
    var W = wallEl.clientWidth - (n - 1) * 2, H = wallEl.clientHeight;
    var open = Math.min(H * 9 / 16, W * 0.62);
    wallEl.style.setProperty("--grow", (open / ((W - open) / (n - 1))).toFixed(3));
  }
  sizeWall();
  window.addEventListener("resize", sizeWall);
  panels.forEach(function (p) {
    p.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") activate(p); });
    p.addEventListener("focus", function () { activate(p); });
  });

  /* ---------- Projects ---------- */
  var projects = shown(data.projects);
  var flip = false;
  $("projects").innerHTML = projects.map(function (p, i) {
    var isSlider = p.comparison === "slider" && p.slider;
    var cls = "project " + (isSlider ? "project--slider" : "project--sbs");
    if (!isSlider) { if (flip) cls += " is-flipped"; flip = !flip; }
    var refSizes = "(max-width: 699px) 68vw, 30vw";
    var refs = '<div class="refs">' + p.references.map(function (r, k) {
      return frame(r, p.references.length > 1 ? "Reference " + pad(k + 1) : "Reference", "Original photograph", refSizes);
    }).join("") + "</div>";
    var result = '<div class="project-result">' + p.results.map(function (r) {
      return frame(r, "Result", "Generated in " + p.tool, "(max-width: 699px) 92vw, (max-width: 999px) 56vw, 40vw");
    }).join("") + "</div>";
    var mf = p.motion && filmById[p.motion];
    var motion = mf ? '<figure class="project-motion motion-clip frame"><p class="label"><b>Motion</b><span>' + esc(p.tool) + "</span></p>" +
      filmFrame(mf, 0) + '<p class="hint">The same scene in motion. Open to play with sound.</p></figure>' : "";
    return '<article class="' + cls + '" id="' + esc(p.id) + '">' +
      '<header class="project-head grid"><p class="project-n">' + pad(i + 1) + " / " + pad(projects.length) + "</p><h3>" + esc(p.title) +
      '</h3><p class="project-cat">' + esc(p.category) + "</p></header>" +
      '<div class="project-body grid">' + (isSlider ? slider(p) : "") +
      (isSlider ? '<div class="project-right">' + result + '<div class="project-side">' + refs + motion.replace("project-motion ", "") + "</div>" + '<div class="project-info-wide">' + info(p) + "</div></div>"
        : '<div class="project-side">' + refs + info(p) + "</div>" + result + motion) +
      "</div></article>";
  }).join("");

  /* ---------- Material studies ---------- */
  $("studies").innerHTML = shown(data.studies).map(function (s) {
    return '<article class="study" style="--span:' + (s.span || 6) + '"><div class="study-frames">' + s.frames.map(function (f) {
      return frame(f, f.label, "", "(max-width: 699px) 46vw, 30vw", ' style="max-width:' + f.w + 'px"');
    }).join("") + '</div><div class="study-text"><h3>' + esc(s.title) + "</h3><p>" + esc(s.caption) + "</p></div></article>";
  }).join("");

  /* ---------- Films ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var auto = [].slice.call(document.querySelectorAll("video[data-auto]"));
  auto.forEach(function (v) { v.muted = true; });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); }
        else e.target.pause();
      });
    }, { threshold: 0.2 });
    auto.forEach(function (v) { io.observe(v); });
  }

  /* ---------- Comparison slider ---------- */
  [].forEach.call(document.querySelectorAll(".cmp"), function (cmp) {
    var input = cmp.querySelector("input");
    var set = function () { cmp.style.setProperty("--pos", input.value + "%"); };
    input.addEventListener("input", set);
    set();
  });

  /* ---------- Menu ---------- */
  var toggle = $("nav-toggle"), links = $("nav-links");
  var closeMenu = function () { links.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "Menu"; };
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });

  /* ---------- Full-screen viewer with zoom ---------- */
  var lb = $("lightbox"), stage = $("lb-stage"), img = $("lb-img"), count = $("lb-count"), zoomBtn = $("lb-zoom"), vid = $("lb-video");
  var items = [], at = 0, lastFocus = null;

  function setZoom(on, point) {
    stage.classList.toggle("is-zoomed", on);
    zoomBtn.setAttribute("aria-pressed", String(on));
    zoomBtn.textContent = on ? "Fit to screen" : "Zoom to 100%";
    if (on) {
      var fx = point ? point.x : 0.5, fy = point ? point.y : 0.5;
      stage.scrollLeft = Math.max(0, img.offsetWidth * fx + 20 - stage.clientWidth / 2);
      stage.scrollTop = Math.max(0, img.offsetHeight * fy + 20 - stage.clientHeight / 2);
    }
  }
  function show(i) {
    at = (i + items.length) % items.length;
    var b = items[at];
    setZoom(false);
    var isFilm = !!b.dataset.video;
    stage.classList.toggle("is-film", isFilm);
    img.hidden = isFilm; vid.hidden = !isFilm; zoomBtn.hidden = isFilm;
    vid.pause();
    if (isFilm) {
      img.removeAttribute("src");
      vid.poster = b.dataset.poster || ""; vid.src = b.dataset.video; vid.muted = true;
      vid.style.aspectRatio = b.dataset.fw + " / " + b.dataset.fh;
      var pl = vid.play(); if (pl && pl.catch) pl.catch(function () {});
    } else {
      vid.removeAttribute("src"); vid.load();
      img.src = b.dataset.full;
      img.width = +b.dataset.fw; img.height = +b.dataset.fh;
      img.alt = (b.querySelector("img") || {}).alt || "";
    }
    count.textContent = pad(at + 1) + " / " + pad(items.length);
  }
  function open(btn) {
    items = [].slice.call(document.querySelectorAll(".zoomable"));
    lastFocus = btn;
    lb.hidden = false;
    document.body.classList.add("is-locked");
    show(items.indexOf(btn));
    $("lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    document.body.classList.remove("is-locked");
    img.removeAttribute("src");
    vid.pause(); vid.removeAttribute("src"); vid.load();
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".zoomable");
    if (!b) return;
    if (b.classList.contains("wall-panel") && !b.classList.contains("is-active")) return activate(b);
    open(b);
  });
  $("lb-close").addEventListener("click", close);
  $("lb-prev").addEventListener("click", function () { show(at - 1); });
  $("lb-next").addEventListener("click", function () { show(at + 1); });
  zoomBtn.addEventListener("click", function () { setZoom(!stage.classList.contains("is-zoomed")); });

  var drag = null, moved = false;
  stage.addEventListener("pointerdown", function (e) {
    moved = false;
    if (e.pointerType === "mouse" && stage.classList.contains("is-zoomed")) {
      drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop };
      stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    }
  });
  stage.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    stage.scrollLeft = drag.l - dx; stage.scrollTop = drag.t - dy;
  });
  var endDrag = function () { drag = null; stage.classList.remove("is-dragging"); };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("click", function (e) {
    if (moved || stage.classList.contains("is-film")) return;
    var zoomed = stage.classList.contains("is-zoomed");
    if (zoomed) return setZoom(false);
    var r = img.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    setZoom(true, inside ? { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height } : null);
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) { if (e.key === "Escape") closeMenu(); return; }
    if (e.target === vid && e.key !== "Escape") return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(at - 1);
    else if (e.key === "ArrowRight") show(at + 1);
    else if ((e.key === "z" || e.key === "Z") && !stage.classList.contains("is-film")) setZoom(!stage.classList.contains("is-zoomed"));
    else if (e.key === "Tab") {
      var f = [].slice.call(lb.querySelectorAll("button, [tabindex]"));
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
