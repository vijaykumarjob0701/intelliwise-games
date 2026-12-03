/* Approximate tokenizer and a cost calculator. Real tokenizers learn their pieces from data; this is a rough guide. */
(function () {
  var host = document.getElementById("toy");
  host.innerHTML =
    '<div class="panel"><div class="step-head"><span class="n">1</span><h3>See text the way a model sees it</h3></div>' +
    '<label class="sl">Type anything <textarea id="txt" rows="3">Tokenization isn\'t magic: "unbelievable" might be 3 pieces, but "cat" is 1. Numbers like 2026 and emojis 🙂 cost more than you think.</textarea></label>' +
    '<div id="toks" style="margin:.7rem 0;line-height:2;font-family:var(--mono);font-size:.88rem"></div><p class="formula" id="st"></p>' +
    '<p class="feedback">Approximate. Real tokenizers (BPE and similar) learn their word pieces from data, and every model family has its own. Use this to build intuition, not to bill anyone.</p></div>' +
    '<div class="panel"><div class="step-head"><span class="n">2</span><h3>What would this cost per month?</h3></div>' +
    '<div class="row"><label class="sl">Input tokens per request <input type="number" id="ti" value="1500" min="0"></label><label class="sl">Output tokens per request <input type="number" id="to" value="300" min="0"></label>' +
    '<label class="sl">Requests per day <input type="number" id="rd" value="2000" min="0"></label></div>' +
    '<div class="row" style="margin-top:.6rem"><label class="sl">Price per 1M input tokens ($) <input type="number" id="pi" value="1.00" step="0.05" min="0"></label><label class="sl">Price per 1M output tokens ($) <input type="number" id="po" value="4.00" step="0.05" min="0"></label></div>' +
    '<p class="formula" id="cost"></p><p style="color:var(--muted);font-size:.85rem;margin:.4rem 0 0">Example prices only. Check your provider\'s price page. Output tokens usually cost more than input tokens.</p></div>';
  var COLORS = ["#dbeafe", "#fde68a", "#bbf7d0", "#fbcfe8", "#ddd6fe", "#fed7aa"];
  function toks(s) {
    var out = [], parts = s.match(/\s?[A-Za-z]+|\s?\d{1,3}|\s?[^\sA-Za-z\d]|\s+/gu) || [];
    parts.forEach(function (p) {
      var m = p.match(/^(\s?)([A-Za-z]+)$/);
      if (m && m[2].length > 7) { var w = m[2], first = true; while (w.length) { var n = w.length > 6 ? 4 : w.length; out.push((first ? m[1] : "") + w.slice(0, n)); w = w.slice(n); first = false; } }
      else if (/[^\x00-\x7F]/.test(p)) { var bytes = new TextEncoder().encode(p).length; for (var i = 0; i < Math.max(1, Math.ceil(bytes / 2)); i++) out.push(i ? "·" : p); }
      else out.push(p);
    });
    return out;
  }
  function draw() {
    var s = host.querySelector("#txt").value, t = toks(s);
    host.querySelector("#toks").innerHTML = t.map(function (x, i) { return '<span style="background:' + COLORS[i % COLORS.length] + ';color:#1d1d1f;border-radius:4px;padding:.1rem .15rem;margin-right:1px;white-space:pre">' + IW.esc(x) + '</span>'; }).join("");
    var words = (s.match(/\S+/g) || []).length;
    host.querySelector("#st").textContent = "≈ " + t.length + " tokens · " + s.length + " characters · " + words + " words · ≈ " + (s.length / Math.max(1, t.length)).toFixed(1) + " characters per token";
    cost();
  }
  function v(id) { return Math.max(0, +host.querySelector("#" + id).value || 0); }
  function cost() {
    var day = v("rd") * (v("ti") * v("pi") + v("to") * v("po")) / 1e6, month = day * 30;
    host.querySelector("#cost").textContent = "per request $" + (day / Math.max(1, v("rd"))).toFixed(5) + "   ·   per day $" + day.toFixed(2) + "   ·   per 30 days $" + month.toFixed(2);
  }
  host.querySelector("#txt").oninput = draw;
  ["ti", "to", "rd", "pi", "po"].forEach(function (id) { host.querySelector("#" + id).oninput = cost; });
  draw();

  IW.challenge(document.getElementById("quiz"), [
    { q: "Roughly how many characters is one token in plain English text?", choices: [["About 4", true], ["Exactly 1", false], ["About 20", false]],
      why: "A common rule of thumb for English is about 4 characters, or about ¾ of a word, per token. Other languages and code differ." },
    { q: "Your prompt has a 3,000-token system message sent on every request. What is the cheapest fix?", choices: [["Shorten it, or use prompt caching if your provider has it", true], ["Ask for longer answers", false], ["Raise the temperature", false]],
      why: "Input tokens are billed on every call. Repeated fixed text is the first thing to trim or cache." },
    { q: "Why does an emoji or a rare script often cost several tokens?", choices: [["It takes several bytes, and the tokenizer has no single piece for it", true], ["Emojis are banned in prompts", false], ["Tokens are always one byte", false]],
      why: "Byte-level tokenizers fall back to byte pieces when a symbol is not in their learned vocabulary." },
  ], { slug: "tokens" });
  IW.mountSim(document.getElementById("sim"), "tokens");
})();
