/* Logits to softmax, with temperature and top-k. */
(function () {
  var words = ["tea", "coffee", "water", "milk", "sand"];
  var base = [3.2, 2.9, 1.6, 1.0, -2.5];
  var logits = base.slice(), T = 1, K = 5;
  var host = document.getElementById("toy");
  host.innerHTML =
    '<div class="panel"><div class="step-head"><span class="n">1</span><h3>Raw scores (logits) after “I had a cup of …”</h3></div>' +
    '<p class="lead" style="font-size:.95rem">The model gives every possible next word a raw score. These are not probabilities yet. Drag them.</p>' +
    '<div class="row" id="sl" style="margin-top:.6rem"></div>' +
    '<div class="row" style="margin-top:.6rem"><button class="btn" id="reset">Reset scores</button></div></div>' +
    '<div class="panel"><div class="step-head"><span class="n">2</span><h3>Softmax: exp, then divide by the total</h3></div>' +
    '<div class="row"><label class="sl">Temperature <output id="tv"></output><input type="range" id="t" min="0.1" max="3" step="0.05" value="1"></label>' +
    '<label class="sl">Top-k (keep the best k words) <output id="kv"></output><input type="range" id="k" min="1" max="5" step="1" value="5"></label></div>' +
    '<div class="bars" id="bars"></div><p class="formula" id="f"></p><p class="feedback" id="fb"></p></div>' +
    '<div class="panel"><div class="step-head"><span class="n">3</span><h3>Sample 20 next words</h3></div>' +
    '<p style="margin:.2rem 0 .6rem;color:var(--muted)">This is what the model actually does: it rolls a weighted dice. Low temperature means boring and safe. High temperature means surprising.</p>' +
    '<div class="row"><button class="btn primary" id="roll">Roll 20 times</button></div><p class="formula" id="out">…</p></div>';
  var sl = host.querySelector("#sl");
  function sliders() {
    sl.innerHTML = "";
    words.forEach(function (w, i) {
      var l = document.createElement("label"); l.className = "sl";
      l.innerHTML = w + ' <output>' + logits[i].toFixed(1) + '</output><input type="range" min="-6" max="6" step="0.1" value="' + logits[i] + '" aria-label="score for ' + w + '">';
      l.querySelector("input").oninput = function (e) { logits[i] = +e.target.value; l.querySelector("output").textContent = logits[i].toFixed(1); draw(); };
      sl.appendChild(l);
    });
  }
  function probs() {
    var order = logits.map(function (v, i) { return i; }).sort(function (a, b) { return logits[b] - logits[a]; });
    var keep = {}; order.slice(0, K).forEach(function (i) { keep[i] = 1; });
    var ex = logits.map(function (v, i) { return keep[i] ? Math.exp(v / T) : 0; });
    var tot = ex.reduce(function (a, b) { return a + b; }, 0);
    return ex.map(function (e) { return e / tot; });
  }
  function draw() {
    host.querySelector("#tv").textContent = T.toFixed(2); host.querySelector("#kv").textContent = K;
    var p = probs(), top = p.indexOf(Math.max.apply(null, p));
    host.querySelector("#bars").innerHTML = words.map(function (w, i) {
      return '<div class="brow' + (i === top ? " hi" : "") + '"><span>' + w + '</span><span class="t"><span class="f" style="width:' + (100 * p[i]).toFixed(1) + '%"></span></span><span class="v">' + (100 * p[i]).toFixed(1) + '%</span></div>';
    }).join("");
    host.querySelector("#f").textContent = "p(word) = exp(score / T) / sum of exp(score / T) over the kept words.  T = " + T.toFixed(2) + ", k = " + K;
    var fb = host.querySelector("#fb");
    fb.textContent = K === 1 ? "Top-k = 1 is greedy decoding: the model always picks the single best word, whatever the temperature."
      : T < 0.4 ? "Low temperature: the gap between scores gets bigger, so the top word takes almost everything."
      : T > 1.8 ? "High temperature: the scores get flattened. Even “sand” now gets picked sometimes."
      : "Move temperature and top-k. Watch how the same raw scores give a different spread.";
  }
  host.querySelector("#t").oninput = function (e) { T = +e.target.value; draw(); };
  host.querySelector("#k").oninput = function (e) { K = +e.target.value; draw(); };
  host.querySelector("#reset").onclick = function () { logits = base.slice(); sliders(); draw(); };
  host.querySelector("#roll").onclick = function () {
    var p = probs(), out = [];
    for (var n = 0; n < 20; n++) { var r = Math.random(), acc = 0; for (var i = 0; i < p.length; i++) { acc += p[i]; if (r <= acc) { out.push(words[i]); break; } } }
    var counts = {}; out.forEach(function (w) { counts[w] = (counts[w] || 0) + 1; });
    host.querySelector("#out").textContent = out.join(", ") + "   →   " + Object.keys(counts).map(function (w) { return w + " ×" + counts[w]; }).join("  ");
    IW.track("game_action", { game_slug: "softmax", action: "roll" });
  };
  sliders(); draw();

  IW.challenge(document.getElementById("quiz"), [
    { q: "You set temperature to 0.1. What happens to the probabilities?", choices: [["The top word gets almost 100%", true], ["All words get the same chance", false], ["The scores themselves change", false]],
      why: "Dividing scores by a small T makes the gaps bigger. After exp, the top word takes nearly all the probability." },
    { q: "Temperature 2.0 and top-k 5. Why can a bad word like “sand” now appear?", choices: [["High T flattens the scores, so low-score words get a real share", true], ["Top-k 5 forces every word to be picked once", false], ["Softmax adds random noise to the scores", false]],
      why: "T > 1 shrinks the gaps between scores. Softmax itself is not random; the randomness comes from sampling." },
    { q: "Do the softmax outputs always add up to 100%?", choices: [["Yes, that is the point of dividing by the total", true], ["Only when temperature is 1", false], ["No, they add up to the sum of the logits", false]],
      why: "Every exp value is divided by the sum of all of them, so the kept words always add up to 1." },
    { q: "A support bot must give the same answer every time. Which setting fits best?", choices: [["Temperature near 0 (or top-k = 1)", true], ["Temperature 1.5 so it sounds natural", false], ["Top-k = 50 for more choice", false]],
      why: "Low temperature or greedy decoding makes the output close to repeatable. Creative writing is where higher temperature helps." },
  ], { slug: "softmax" });
  IW.mountSim(document.getElementById("sim"), "sampling");
})();
