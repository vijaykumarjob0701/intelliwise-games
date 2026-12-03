/* Cosine, dot product and L2 distance on a 2-D plane. */
(function () {
  var A = { ang: 30, len: 3 }, B = { ang: 75, len: 2 };
  var host = document.getElementById("toy");
  host.innerHTML =
    '<div class="panel"><div class="step-head"><span class="n">1</span><h3>Move two vectors. Watch three scores.</h3></div>' +
    '<div class="row"><label class="sl">A angle <output id="aav"></output><input type="range" id="aa" min="0" max="360" value="30"></label>' +
    '<label class="sl">A length <output id="alv"></output><input type="range" id="al" min="0.5" max="4" step="0.1" value="3"></label>' +
    '<label class="sl">B angle <output id="bav"></output><input type="range" id="ba" min="0" max="360" value="75"></label>' +
    '<label class="sl">B length <output id="blv"></output><input type="range" id="bl" min="0.5" max="4" step="0.1" value="2"></label></div>' +
    '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1rem;align-items:start;margin-top:.6rem" id="g2">' +
    '<svg class="plot" id="p" viewBox="-5 -5 10 10" role="img" aria-label="Vectors A and B"></svg><div><table class="grid" id="t"></table><p class="feedback" id="fb"></p>' +
    '<div class="row"><button class="btn" id="same">Same direction, different length</button><button class="btn" id="opp">Opposite</button><button class="btn" id="ortho">At 90°</button></div></div></div></div>';
  var mq = matchMedia("(max-width:640px)"); function lay() { host.querySelector("#g2").style.gridTemplateColumns = mq.matches ? "1fr" : "minmax(0,1fr) minmax(0,1fr)"; } lay(); mq.addEventListener("change", lay);
  function xy(v) { var r = v.ang * Math.PI / 180; return [v.len * Math.cos(r), v.len * Math.sin(r)]; }
  function draw() {
    ["aa", "al", "ba", "bl"].forEach(function (id) { var v = id[0] === "a" ? A : B, k = id[1] === "a" ? "ang" : "len"; host.querySelector("#" + id).value = v[k]; host.querySelector("#" + id + "v").textContent = k === "ang" ? Math.round(v[k]) + "°" : (+v[k]).toFixed(1); });
    var a = xy(A), b = xy(B), dot = a[0] * b[0] + a[1] * b[1], cos = dot / (A.len * B.len), l2 = Math.hypot(a[0] - b[0], a[1] - b[1]);
    var s = '<g stroke="currentColor" stroke-width=".02" opacity=".35"><line x1="-5" y1="0" x2="5" y2="0"/><line x1="0" y1="-5" x2="0" y2="5"/><circle r="1" fill="none"/></g>' +
      '<line x1="' + a[0] + '" y1="' + -a[1] + '" x2="' + b[0] + '" y2="' + -b[1] + '" stroke="#b4262c" stroke-width=".05" stroke-dasharray=".15 .1"/>' +
      '<line x1="0" y1="0" x2="' + a[0] + '" y2="' + -a[1] + '" stroke="currentColor" stroke-width=".12" stroke-linecap="round"/>' +
      '<line x1="0" y1="0" x2="' + b[0] + '" y2="' + -b[1] + '" stroke="#b45309" stroke-width=".12" stroke-linecap="round"/>' +
      '<text x="' + a[0] * 1.12 + '" y="' + -a[1] * 1.12 + '" font-size=".5" fill="currentColor">A</text><text x="' + b[0] * 1.12 + '" y="' + -b[1] * 1.12 + '" font-size=".5" fill="#b45309">B</text>';
    var p = host.querySelector("#p"); p.style.color = "var(--accent)"; p.innerHTML = s;
    host.querySelector("#t").innerHTML = '<tr><th>Score</th><th class="num">Value</th><th>Looks at</th></tr>' +
      '<tr><td>Cosine similarity</td><td class="num"><b>' + cos.toFixed(3) + '</b></td><td>angle only</td></tr>' +
      '<tr><td>Dot product</td><td class="num"><b>' + dot.toFixed(2) + '</b></td><td>angle × both lengths</td></tr>' +
      '<tr><td>L2 distance</td><td class="num"><b>' + l2.toFixed(2) + '</b></td><td>straight-line gap (red)</td></tr>';
    host.querySelector("#fb").textContent = Math.abs(cos) > 0.999 && cos > 0 ? "Cosine is 1 even though the lengths differ. Cosine ignores length; L2 does not."
      : cos < -0.99 ? "Opposite directions: cosine is −1 and the dot product is negative."
      : Math.abs(cos) < 0.02 ? "At 90° the dot product is 0. The two vectors share nothing."
      : "Tip: if all your vectors have length 1, cosine and dot product give the same ranking.";
  }
  [["aa", A, "ang"], ["al", A, "len"], ["ba", B, "ang"], ["bl", B, "len"]].forEach(function (c) { host.querySelector("#" + c[0]).oninput = function (e) { c[1][c[2]] = +e.target.value; draw(); }; });
  host.querySelector("#same").onclick = function () { B.ang = A.ang; B.len = A.len > 2 ? 1 : 3.5; draw(); };
  host.querySelector("#opp").onclick = function () { B.ang = (A.ang + 180) % 360; draw(); };
  host.querySelector("#ortho").onclick = function () { B.ang = (A.ang + 90) % 360; draw(); };
  draw();

  IW.challenge(document.getElementById("quiz"), [
    { q: "Two vectors point the same way, but one is three times longer. Cosine similarity is…", choices: [["1", true], ["1/3", false], ["3", false]],
      why: "Cosine only looks at the angle between them. Length does not matter." },
    { q: "All your embeddings are normalised to length 1. Which is true?", choices: [["Cosine and dot product rank results the same way", true], ["Dot product stops working", false], ["L2 distance becomes useless", false]],
      why: "For unit vectors, dot = cosine, and L2² = 2 − 2·cosine. All three give the same order." },
    { q: "Dot product of two vectors at 90° to each other is…", choices: [["0", true], ["1", false], ["−1", false]],
      why: "cos(90°) = 0, so the dot product is 0 whatever the lengths." },
    { q: "When would raw dot product be better than cosine?", choices: [["When vector length carries meaning, like popularity in recommendations", true], ["Never, cosine is always better", false], ["When vectors have different numbers of dimensions", false]],
      why: "Dot product rewards longer vectors. Some recommender models put a strength signal into the length on purpose." },
  ], { slug: "vectors" });
  IW.mountSim(document.getElementById("sim"), "distance-metrics");
})();
