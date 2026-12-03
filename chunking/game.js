/* Chunking: size, overlap and splitting rule decide whether the answer survives. */
(function () {
  var TEXT = "Annual leave policy.\n\nEveryone gets 25 days of annual leave each year. Leave must be booked in the HR system at least two weeks ahead.\n\nCarry over. You can carry over up to 5 unused days into the next year. Carried days must be used before the end of March, or they are lost.\n\nPublic holidays are extra and do not count against your 25 days.\n\nSick leave is a separate policy. Call your manager before 10am on the first day.";
  var ANSWER = "Carried days must be used before the end of March";
  var size = 120, overlap = 0, mode = "fixed";
  var host = document.getElementById("toy");
  host.innerHTML =
    '<div class="panel"><div class="step-head"><span class="n">1</span><h3>Cut this document into chunks</h3></div>' +
    '<p style="margin:.2rem 0 .6rem;color:var(--muted)">Question a user will ask: <b>“By when must I use my carried-over days?”</b> The answer must land inside one chunk, together with the words that make it findable.</p>' +
    '<div class="chips" id="modes"><button class="chip on" data-m="fixed">Fixed size</button><button class="chip" data-m="sentence">Whole sentences</button><button class="chip" data-m="para">By paragraph</button></div>' +
    '<div class="row" style="margin-top:.7rem"><label class="sl">Chunk size (characters) <output id="sv"></output><input type="range" id="s" min="40" max="400" step="10" value="120"></label>' +
    '<label class="sl">Overlap (characters) <output id="ov"></output><input type="range" id="o" min="0" max="100" step="5" value="0"></label></div>' +
    '<div id="chunks" style="display:grid;gap:.45rem;margin-top:.8rem"></div><p class="feedback" id="fb"></p></div>';
  function fixed() { var out = [], step = Math.max(10, size - overlap); for (var i = 0; i < TEXT.length; i += step) { out.push(TEXT.slice(i, i + size)); if (i + size >= TEXT.length) break; } return out; }
  function sentences() {
    var s = TEXT.replace(/\n+/g, " ").match(/[^.]+\.\s*/g) || [TEXT], out = [], cur = "";
    s.forEach(function (x) { if ((cur + x).length > size && cur) { out.push(cur.trim()); var tail = overlap ? cur.slice(-overlap) : ""; var cut = tail.indexOf(". "); cur = (cut >= 0 ? tail.slice(cut + 2) : "") + x; } else cur += x; });
    if (cur.trim()) out.push(cur.trim()); return out;
  }
  function paras() { return TEXT.split(/\n\n/); }
  function draw() {
    host.querySelector("#sv").textContent = size; host.querySelector("#ov").textContent = overlap;
    host.querySelector("#s").disabled = host.querySelector("#o").disabled = mode === "para";
    var ch = mode === "fixed" ? fixed() : mode === "sentence" ? sentences() : paras();
    var full = -1, partial = false;
    host.querySelector("#chunks").innerHTML = ch.map(function (c, i) {
      var has = c.indexOf(ANSWER) >= 0, ctx = /carr/i.test(c);
      if (has && ctx && full < 0) full = i;
      if (!has && (c.indexOf("Carried days") >= 0 || c.indexOf("end of March") >= 0)) partial = true;
      var body = IW.esc(c).replace(IW.esc(ANSWER), "<mark>" + IW.esc(ANSWER) + "</mark>");
      return '<div class="panel" style="padding:.55rem .75rem;font-size:.88rem;' + (has ? "border-color:var(--ok)" : "") + '"><b style="font-family:var(--mono);color:var(--muted)">#' + (i + 1) + ' · ' + c.length + ' chars</b><br>' + body.replace(/\n/g, "<br>") + '</div>';
    }).join("");
    var fb = host.querySelector("#fb");
    if (full >= 0 && ch[full].length < 260) { fb.className = "feedback ok"; fb.textContent = "Good: chunk #" + (full + 1) + " holds the full answer and the words “carry over”, and it is still small. " + ch.length + " chunks total."; }
    else if (full >= 0) { fb.className = "feedback"; fb.textContent = "The answer is in one chunk, but the chunk is big and mixes topics. Its embedding gets blurry and it costs more tokens."; }
    else { fb.className = "feedback bad"; fb.textContent = partial ? "The answer is cut in half across chunks. Retrieval finds half a sentence, and the model has to guess." : "No single chunk holds the answer next to its context. Try a different size, add overlap, or split by sentence."; }
  }
  host.querySelector("#modes").onclick = function (e) { var m = e.target.dataset.m; if (!m) return; mode = m; Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle("on", c.dataset.m === m); }); draw(); };
  host.querySelector("#s").oninput = function (e) { size = +e.target.value; if (overlap >= size) overlap = size - 10; draw(); };
  host.querySelector("#o").oninput = function (e) { overlap = Math.min(+e.target.value, size - 10); draw(); };
  draw();

  IW.challenge(document.getElementById("quiz"), [
    { q: "Fixed-size chunks with zero overlap. What is the main risk?", choices: [["A sentence gets cut in half at a chunk border", true], ["The index becomes too small", false], ["Embeddings stop working", false]],
      why: "Fixed cuts ignore meaning. Overlap or sentence-aware splitting keeps the answer whole." },
    { q: "Why not just use one huge chunk per document?", choices: [["Its embedding blurs many topics, and it wastes context tokens", true], ["Vector databases cannot store long text", false], ["It is always the best option", false]],
      why: "One vector for many topics matches everything a little and nothing well." },
    { q: "What does overlap cost you?", choices: [["More chunks to embed and store, and some repeated text", true], ["Lower answer quality", false], ["Nothing at all", false]],
      why: "Overlap is a trade: safer borders for a bit more storage and indexing work." },
  ], { slug: "chunking" });
  IW.mountSim(document.getElementById("sim"), "chunking");
})();
