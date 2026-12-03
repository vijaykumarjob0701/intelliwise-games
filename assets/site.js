/* The Intelliwise Games: header, footer, theme, scores and the round-based challenge engine.
   Plain JS, no build step. Each page sets <body data-slug="..." data-tier="free|pro-preview|hub">. */
(function () {
  var IW = (window.IW = window.IW || {});
  var dark = matchMedia("(prefers-color-scheme: dark)");
  function theme() { document.documentElement.dataset.theme = dark.matches ? "dark" : "light"; }
  theme(); dark.addEventListener("change", theme);

  var MARK = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="13"/><path d="M14.8 10.8 8.6 16l6.2 5.2"/><path d="M18.6 10.8 13.8 21.2"/><path d="M19.4 10.8 23.6 16l-4.2 5.2"/></g></svg>';
  IW.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  function chrome() {
    var b = document.body;
    var h = document.createElement("header"); h.className = "top";
    h.innerHTML = '<div class="wrap bar"><a class="brand" href="/">' + MARK + 'Games <small>· The Intelliwise</small></a>' +
      '<nav class="mini" aria-label="Main"><a href="/">All games</a><a href="/labs/">Labs</a><a href="/pro/">Pro</a>' +
      '<a class="far" href="https://theintelliwise.com/">Home</a></nav></div>';
    b.insertBefore(h, b.firstChild);
    var f = document.createElement("footer"); f.className = "foot";
    f.innerHTML = '<div class="wrap"><div><a href="https://theintelliwise.com/">The Intelliwise</a><a href="https://blogs.theintelliwise.com/">Blogs</a>' +
      '<a href="https://ai-skills.theintelliwise.com/">AI Skills</a><a href="https://explorer.theintelliwise.com/">Explorer</a><a href="https://courses.theintelliwise.com/">Courses</a></div>' +
      '<div>Made by Vijay Kumar, Dublin · learning toys, not production code</div></div>';
    b.appendChild(f);
  }

  // ---------- best scores (this browser only)
  var KEY = "iw.games.best";
  IW.best = function (slug) { try { return (JSON.parse(localStorage.getItem(KEY)) || {})[slug]; } catch (e) { return null; } };
  IW.saveBest = function (slug, score, total) {
    try {
      var all = JSON.parse(localStorage.getItem(KEY)) || {};
      var old = all[slug];
      if (!old || score / total > old.score / old.total) { all[slug] = { score: score, total: total, at: new Date().toISOString() }; localStorage.setItem(KEY, JSON.stringify(all)); }
    } catch (e) { /* private mode */ }
  };
  IW.track = function (name, params) { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); };

  // ---------- animated walk-through (sim.js, ES module)
  IW.mountSim = function (host, id) {
    host.classList.add("sim-scope");
    host.innerHTML = '<p class="feedback">Loading the walk-through…</p>';
    Promise.all([import("/assets/sim.js"), fetch("/sims/" + id + ".json").then(function (r) { return r.json(); })])
      .then(function (res) { host.innerHTML = ""; res[0].mountSim(host, res[1]); })
      .catch(function () { host.innerHTML = '<p class="feedback bad">Could not load the walk-through.</p>'; });
  };

  // ---------- challenge engine: rounds of "pick the right answer, read why"
  // round: { q, code?, choices: [[text, isRight], ...], why }
  // opts: { slug, locked: { title, points: [] } }  -> preview mode stops after the given rounds
  IW.challenge = function (host, rounds, opts) {
    opts = opts || {};
    var i = 0, score = 0;
    function shuffle(a) { a = a.slice(); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } return a; }
    function end() {
      var total = rounds.length;
      if (opts.locked) {
        host.innerHTML = '<div class="feedback' + (score ? ' ok' : '') + '">You got ' + score + ' of ' + total + ' in the free round.</div>' + lockHtml(opts.locked);
        IW.track("pro_preview_end", { game_slug: opts.slug, score: score });
        return;
      }
      IW.saveBest(opts.slug, score, total);
      IW.track("game_complete", { game_slug: opts.slug, score: score, total: total });
      var pct = Math.round(100 * score / total);
      host.innerHTML = '<div class="ch-q">Done: ' + score + ' of ' + total + ' (' + pct + '%)</div>' +
        '<p class="feedback ' + (pct >= 70 ? "ok" : "") + '">' + (pct >= 90 ? "Very strong. You know this well." : pct >= 70 ? "Good. Read the ones you missed once more." : "Fair start. Play again, the order changes each time.") + '</p>' +
        '<div class="row" style="margin-top:.8rem"><button class="btn primary" id="again">Play again</button><a class="btn" href="/">More games</a></div>';
      host.querySelector("#again").onclick = function () { i = 0; score = 0; render(); };
    }
    function render() {
      if (i >= rounds.length) return end();
      var r = rounds[i], answered = false;
      var total = opts.locked ? opts.locked.total || rounds.length : rounds.length;
      host.innerHTML = '<div class="ch-top"><span>Round ' + (i + 1) + ' of ' + total + '</span><span class="ch-prog"><i style="width:' + (100 * i / total) + '%"></i></span><span>Score ' + score + '</span></div>' +
        '<div class="ch-q">' + r.q + '</div>' + (r.code ? '<pre class="code">' + IW.esc(r.code) + '</pre>' : "") +
        '<div class="choices"></div><p class="feedback" hidden aria-live="polite"></p><div class="row" style="margin-top:.7rem"><button class="btn primary" hidden>Next</button></div>';
      var box = host.querySelector(".choices"), fb = host.querySelector(".feedback"), next = host.querySelector("button.btn");
      shuffle(r.choices).forEach(function (c) {
        var b = document.createElement("button"); b.type = "button"; b.className = "choice"; b.textContent = c[0];
        b.onclick = function () {
          if (answered) return; answered = true;
          Array.prototype.forEach.call(box.children, function (x, k) { x.disabled = true; });
          if (c[1]) { score++; b.classList.add("ok"); fb.className = "feedback ok"; fb.textContent = "Right. " + r.why; }
          else {
            b.classList.add("bad"); fb.className = "feedback bad"; fb.textContent = "Not quite. " + r.why;
            Array.prototype.forEach.call(box.children, function (x) { r.choices.forEach(function (y) { if (y[1] && y[0] === x.textContent) x.classList.add("ok"); }); });
          }
          fb.hidden = false; next.hidden = false; next.textContent = i < rounds.length - 1 ? "Next" : "See score"; next.focus();
        };
        box.appendChild(b);
      });
      next.onclick = function () { i++; render(); };
    }
    render();
  };

  function lockHtml(l) {
    return '<div class="lock"><span class="badge pro">Pro</span><h3>' + IW.esc(l.title) + '</h3><p>The free round ends here. The full game has:</p><ul>' +
      l.points.map(function (p) { return "<li>" + IW.esc(p) + "</li>"; }).join("") +
      '</ul><div class="row"><a class="btn primary" href="/pro/">See what Pro has</a><span class="feedback" style="margin:0">Pro opens soon.</span></div></div>';
  }
  IW.lockHtml = lockHtml;

  document.addEventListener("DOMContentLoaded", function () {
    chrome();
    var slug = document.body.dataset.slug;
    if (slug) IW.track("game_view", { game_slug: slug, game_tier: document.body.dataset.tier || "" });
  });
})();
