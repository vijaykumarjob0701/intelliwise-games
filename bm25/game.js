/* BM25: term-frequency saturation, then score a tiny corpus. */
(function () {
  var k1 = 1.2, b = 0.75, len = 1;
  var host = document.getElementById("toy");
  var docs = [
    { id: "d1", text: "You can carry over up to five days of annual leave into the next year." },
    { id: "d2", text: "Annual leave requests go to your manager. Leave is approved in the HR system." },
    { id: "d3", text: "Parental leave: you can take up to 26 weeks. Tell your manager six weeks before. Leave, leave, leave: this long policy repeats the word leave many many times to look important, but it is mostly about parental leave and forms." },
    { id: "d4", text: "Sick days: call your manager before 10am. A doctor's note is needed after three days." },
  ];
  host.innerHTML =
    '<div class="panel"><div class="step-head"><span class="n">1</span><h3>Why the tenth repeat adds almost nothing</h3></div>' +
    '<div class="row"><label class="sl">k1 (how fast it saturates) <output id="kv"></output><input type="range" id="k" min="0.2" max="3" step="0.1" value="1.2"></label>' +
    '<label class="sl">b (length penalty) <output id="bv"></output><input type="range" id="b" min="0" max="1" step="0.05" value="0.75"></label>' +
    '<label class="sl">doc length / average <output id="lv"></output><input type="range" id="l" min="0.25" max="3" step="0.05" value="1"></label></div>' +
    '<svg class="plot" id="g" viewBox="0 0 340 230" role="img" aria-label="BM25 term weight against term count"></svg><p class="formula" id="f"></p><p class="feedback" id="fb"></p></div>' +
    '<div class="panel"><div class="step-head"><span class="n">2</span><h3>Now score real documents</h3></div>' +
    '<label class="sl">Your search <input type="text" id="q" value="carry over leave"></label>' +
    '<table class="grid" id="tab"></table><p class="feedback" id="fb2"></p></div>';
  function local(tf, L) { return (k1 + 1) * tf / (tf + k1 * ((1 - b) + b * L)); }
  function curve() {
    host.querySelector("#kv").textContent = k1.toFixed(1); host.querySelector("#bv").textContent = b.toFixed(2); host.querySelector("#lv").textContent = len.toFixed(2);
    var X = function (t) { return 40 + t * 14.5; }, Y = function (w) { return 200 - w * 45; };
    var s = '<line x1="40" y1="200" x2="330" y2="200" stroke="currentColor" opacity=".5"/><line x1="40" y1="20" x2="40" y2="200" stroke="currentColor" opacity=".5"/>';
    for (var t = 0; t <= 20; t += 5) s += '<text x="' + (X(t) - 4) + '" y="215" font-size="11" fill="currentColor">' + t + '</text>';
    for (var w = 0; w <= 4; w++) s += '<text x="22" y="' + (Y(w) + 4) + '" font-size="11" fill="currentColor">' + w + '</text>';
    s += '<line x1="40" x2="330" y1="' + Y(k1 + 1) + '" y2="' + Y(k1 + 1) + '" stroke="#b45309" stroke-dasharray="5 4"/><text x="230" y="' + (Y(k1 + 1) - 5) + '" font-size="11" fill="#b45309">ceiling k1+1 = ' + (k1 + 1).toFixed(1) + '</text>';
    var p = ""; for (var tf = 0; tf <= 20; tf += 0.25) p += (tf ? "L" : "M") + X(tf).toFixed(1) + "," + Y(local(tf, len)).toFixed(1);
    s += '<path d="' + p + '" fill="none" stroke="currentColor" stroke-width="3"/><text x="140" y="228" font-size="11" fill="currentColor">times the word appears</text>';
    var g = host.querySelector("#g"); g.style.color = "var(--accent)"; g.innerHTML = s;
    host.querySelector("#f").textContent = "weight(tf) = (k1+1)·tf / (tf + k1·(1 − b + b·len)).  1× → " + local(1, len).toFixed(2) + ",  5× → " + local(5, len).toFixed(2) + ",  20× → " + local(20, len).toFixed(2);
    host.querySelector("#fb").textContent = b === 0 ? "b = 0: no length penalty. Long and short documents are treated the same."
      : len > 1 ? "Longer than average: the curve is pushed down. Long documents repeat words just because they are long."
      : len < 1 ? "Shorter than average: the curve is pushed up." : "Average length. The first few repeats count the most, then it flattens.";
  }
  function tok(s) { return (s.toLowerCase().match(/[a-z0-9']+/g) || []); }
  function score() {
    var terms = tok(host.querySelector("#q").value).filter(function (t, i, a) { return a.indexOf(t) === i; });
    var D = docs.map(function (d) { return tok(d.text); });
    var avg = D.reduce(function (a, d) { return a + d.length; }, 0) / D.length, N = D.length;
    var rows = docs.map(function (d, i) {
      var parts = terms.map(function (t) {
        var df = D.filter(function (x) { return x.indexOf(t) >= 0; }).length;
        var tf = D[i].filter(function (x) { return x === t; }).length;
        var idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        return { t: t, tf: tf, v: tf ? idf * local(tf, D[i].length / avg) : 0 };
      });
      return { d: d, len: D[i].length, parts: parts, total: parts.reduce(function (a, p) { return a + p.v; }, 0) };
    }).sort(function (a, b2) { return b2.total - a.total; });
    host.querySelector("#tab").innerHTML = '<tr><th>Doc</th><th>Text</th>' + terms.map(function (t) { return '<th class="num">' + IW.esc(t) + '</th>'; }).join("") + '<th class="num">Score</th></tr>' +
      rows.map(function (r) { return '<tr><td><b>' + r.d.id + '</b></td><td style="font-size:.82rem;color:var(--muted)">' + IW.esc(r.d.text.slice(0, 70)) + '…</td>' + r.parts.map(function (p) { return '<td class="num">' + (p.tf ? p.v.toFixed(2) + ' <small>(' + p.tf + '×)</small>' : '–') + '</td>'; }).join("") + '<td class="num"><b>' + r.total.toFixed(2) + '</b></td></tr>'; }).join("");
    host.querySelector("#fb2").textContent = "Try: “leave” alone (in every doc, so it is worth little), then “carry”, then set b to 0 and watch d3 climb.";
  }
  ["k", "b", "l"].forEach(function (id) {
    host.querySelector("#" + id).oninput = function (e) { var v = +e.target.value; if (id === "k") k1 = v; if (id === "b") b = v; if (id === "l") len = v; curve(); score(); };
  });
  host.querySelector("#q").oninput = score;
  curve(); score();

  IW.challenge(document.getElementById("quiz"), [
    { q: "A word appears in every document. How much does it help ranking?", choices: [["Almost nothing, its idf is close to zero", true], ["A lot, it is very common", false], ["It doubles every score", false]],
      why: "idf rewards rare words. A word in every document does not tell documents apart." },
    { q: "What does k1 control?", choices: [["How quickly repeats of a word stop adding score", true], ["How many documents are returned", false], ["The length penalty", false]],
      why: "k1 sets the saturation. The weight can never go above k1 + 1, however many times the word repeats." },
    { q: "You set b = 0. What changes?", choices: [["Long documents are no longer penalised for being long", true], ["Rare words stop counting", false], ["All scores become zero", false]],
      why: "b scales the length normalisation. With b = 0, document length is ignored." },
    { q: "Why does BM25 still beat vector search for a query like “error E1043”?", choices: [["It matches the exact rare token", true], ["It understands meaning better", false], ["It is always faster on GPUs", false]],
      why: "Codes, IDs and names are rare exact tokens. Keyword scoring finds them directly; embeddings can blur them." },
  ], { slug: "bm25" });
  IW.mountSim(document.getElementById("sim"), "bm25");
})();
