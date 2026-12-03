(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();function T(t,i){return t.innerHTML=i,t}function C(t,i,s,a,e){const r=n=>{const o=n.target.closest(s);o&&t.contains(o)&&a(n,o)};t.addEventListener(i,r,e?{signal:e}:void 0)}function v(t){return String(t).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function G({title:t,body:i,footer:s=""}){return`
    <div class="app-shell">
      <header class="topbar">
        <a class="brand" href="#/">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#0c0f14"/>
            <path d="M7 8h8.5v16H7z" fill="#3ecfb2"/>
            <path d="M16.5 8H25v16h-8.5z" fill="#f0b429"/>
            <path d="M15.2 6v20" stroke="#e8edf4" stroke-width="1.6"/>
          </svg>
          <span>Split Lab<span><small>${v(t)}</small></span></span>
        </a>
        <div class="top-actions">
          <a class="btn btn-ghost" href="#/">All games</a>
        </div>
      </header>
      <main id="main" class="wrap" tabindex="-1">${i}</main>
      <footer class="site-footer">${s||"Progress is stored locally in this browser."}</footer>
    </div>
  `}const he="split-lab-progress-v1",Ee=()=>({stars:0,bestScore:0,completed:!1,lastPlayed:null,recap:[]}),j=[{id:"boosting",title:"Boosting Showdown"},{id:"overfitting",title:"Overfitting Arena"},{id:"sampling",title:"Sampling Bias Race"},{id:"classifiers",title:"Linear vs Logistic vs Perceptron"},{id:"mlp",title:"MLP Lab"},{id:"descent",title:"Gradient Descent Playground"},{id:"backprop",title:"Forward & Backprop"},{id:"tree",title:"Decision Tree Builder"}];function Z(){const t={};for(const i of j)t[i.id]=Ee();return t}function be(){try{const t=JSON.parse(localStorage.getItem(he)||"null");if(!t||typeof t!="object")return Z();const i=Z();for(const s of j)i[s.id]={...i[s.id],...t[s.id]||{}};return i}catch{return Z()}}function ct(t){return localStorage.setItem(he,JSON.stringify(t)),t}function O(t,i){const s=be(),a=s[t]||Ee();return s[t]={...a,...i,bestScore:Math.max(a.bestScore||0,i.bestScore??i.score??0),stars:Math.max(a.stars||0,i.stars||0),lastPlayed:new Date().toISOString()},ct(s)}function dt(){return localStorage.removeItem(he),Z()}function pt(t=be()){return j.reduce((i,s)=>{var a;return i+(((a=t[s.id])==null?void 0:a.stars)||0)},0)}function ut(t,i=5){return`${"★".repeat(t)}${"☆".repeat(Math.max(0,i-t))}`}const ht={boosting:"Twelve client briefs plus a live tradeoff lab: CatBoost categoricals, LightGBM leaf-wise speed, XGBoost regularization, missing values, sparsity, GPU myths, ordered boosting.",overfitting:"Fit noisy curves against a holdout. Capacity and ridge are your only weapons.",sampling:"Convenience, voluntary response, survivorship, recency — watch the estimate miss the truth.",classifiers:"Same 2D toys, three linear scores. When OLS leaks out of [0, 1], when logistic is the probability, when the perceptron never converges.",mlp:"Stack layers, pick ReLU / tanh / sigmoid, and watch capacity fold XOR, moons, and circles.",descent:"Contour, learning rate, optional momentum. Too high diverges, too low crawls, just-right hits the floor.",backprop:"Step a 2→2→1 net: activations, loss, then blame flowing backward. Spot vanishing gradients.",tree:"Grow or place axis-aligned splits. Beat a baseline with a stump; watch a deep tree memorize noise."};function ke(t,i,s=!1){const a=i[t.id]||{},e=a.completed?"Completed":a.lastPlayed?"In progress":"Not started";return`
    <a class="card ${s?"featured":""}" href="#/${t.id}">
      <p class="eyebrow">${s?"Featured lab":"Lab"} · ${e}</p>
      <h2>${v(t.title)}</h2>
      <p class="muted">${v(ht[t.id]||"")}</p>
      <p class="stars" aria-label="${a.stars||0} of 5 stars">${ut(a.stars||0)}</p>
      <p class="faint">Best score ${a.bestScore||0}</p>
    </a>
  `}function fe(t){const i=new AbortController,s=()=>{const a=be(),e=j[0],r=j.slice(1),n=j.filter(o=>{var c;return(c=a[o.id])==null?void 0:c.completed}).length;T(t,G({title:"Lobby",body:`
          <section class="hero">
            <p class="eyebrow">Classroom arcade for tabular instincts</p>
            <h1>Train on purpose.<br/>Hold out the hype.</h1>
            <p class="lede">Eight short labs for data science students — boosting libraries, generalization, sampling, classic linear models, MLPs, gradient descent, backprop, and trees. Progress lives in this browser.</p>
          </section>
          <section class="kpis" aria-label="Progress">
            <div class="kpi"><div class="label">Stars</div><div class="value">${pt(a)} / ${j.length*5}</div></div>
            <div class="kpi"><div class="label">Games cleared</div><div class="value">${n} / ${j.length}</div></div>
            <div class="kpi"><div class="label">Best boosting</div><div class="value">${a.boosting.bestScore||0}</div></div>
          </section>
          <section class="game-grid featured-row">
            ${ke(e,a,!0)}
          </section>
          <section class="game-grid-all">
            ${r.map(o=>ke(o,a)).join("")}
          </section>
          <p class="faint" style="margin-top:22px">Need a clean slate? <button class="btn" type="button" data-action="reset">Reset local progress</button></p>
        `}))};C(t,"click","[data-action=reset]",()=>{window.confirm("Clear stars and scores stored in this browser?")&&(dt(),s())},i.signal),fe.teardown=()=>i.abort(),s()}const z=[{id:"merchant-cats",title:"The SKU jungle",topic:"Native categoricals",setup:"A payments team hands you 80k rows of fraud labels. Forty columns are categoricals: merchant, city, SKU, device family, bank BIN. Cardinality runs from 12 to 8,000. They currently one-hot everything and RAM catches fire.",chips:["n=80k","40 categoricals","card up to 8k","fraud"],prompt:"Which library should you reach for first?",best:"catboost",acceptable:["lightgbm"],why:{catboost:"CatBoost was built for this: native categoricals plus ordered target statistics, so you skip leaky encodings and giant one-hots.",lightgbm:"LightGBM can take categorical_feature and is workable, but ordered CatBoost stats are the cleaner default for high-cardinality cats.",xgboost:"XGBoost’s categorical support is newer and still less central than CatBoost’s. One-hot or target encoding puts leakage and memory back on you."},learned:"High-cardinality categoricals are CatBoost’s home turf. Native handling beats naive one-hot, and ordered target stats reduce encoding leakage."},{id:"leaf-vs-level",title:"How the tree actually grows",topic:"Leaf-wise vs level-wise",setup:"Eight million row click table, ~45 numeric features, 2-hour CPU budget. You need a strong model tonight, not a research paper. Someone asks whether you want level-wise trees (balanced depth) or leaf-wise / best-first growth (split the current highest-gain leaf).",chips:["n=8M","numeric-heavy","CPU","tight train budget"],prompt:"Which library’s default growth story matches this job?",best:"lightgbm",acceptable:["xgboost"],why:{lightgbm:"LightGBM grows leaf-wise with histogram bins. On large, mostly numeric tables that usually means fewer, more informative splits and a faster train.",xgboost:"XGBoost’s classic depth-wise (level-wise) growth is regularized and excellent, but typically slower than LightGBM at this scale on CPU.",catboost:"CatBoost’s symmetric (oblivious) trees are great for inference and cats, but they are not the speed kings on huge numeric CPU jobs."},learned:"Leaf-wise (LightGBM) fits large data fast and can overfit small data. Level-wise (XGBoost) grows a balanced tree. CatBoost uses symmetric trees."},{id:"sklearn-shap",title:"The stack you already have",topic:"Regularization and ecosystem",setup:"A bank already logs models in MLflow, explains them with SHAP, and wraps estimators in sklearn pipelines. The table is 200k rows, mostly numeric with a few low-card cats already ordinal-encoded. Compliance wants a well-traveled algorithm with L1/L2 knobs they have seen in reviews before.",chips:["sklearn","SHAP","MLflow","medium numeric"],prompt:"What do you ship so the surrounding system stays boring?",best:"xgboost",acceptable:["lightgbm"],why:{xgboost:"XGBoost is still the ecosystem default: sklearn API, DART, monotone constraints, and SHAP’s original XGB path. Regularization is a first-class story.",lightgbm:"LightGBM has a sklearn wrapper and would train fine, but you would be the first to re-wire their review templates.",catboost:"CatBoost can work in sklearn, yet this org’s tribal knowledge, dashboards, and model cards all say XGBoost."},learned:"Library choice is not only accuracy. XGBoost’s regularization knobs and production/Kaggle ecosystem are a real advantage."},{id:"tiny-missing",title:"The 3,000-row mess",topic:"Small data and missing values",setup:"A clinic study has 3,000 rows, 18 mixed columns, and 30–60% missingness in labs that were never ordered. Labels are noisy. You must present a model Friday. No time for fancy imputers.",chips:["n=3k","30–60% missing","noisy labels","deadline"],prompt:"Which booster is the least likely to embarrass you on tiny, holey data?",best:"catboost",acceptable:["xgboost"],why:{catboost:"Ordered boosting fights prediction shift on small n. Missing categoricals become their own category; numeric missings get a dedicated split path. Defaults are conservative.",xgboost:"XGBoost handles missing as a learned default direction and you can crank regularization. Still easier to overfit than CatBoost’s ordered scheme.",lightgbm:"Leaf-wise growth plus 3k rows is a classic overfit combo unless you aggressively limit leaves, which fights the library’s personality."},learned:"All three handle missing natively. On small messy tables, CatBoost’s ordered boosting is the safer inductive bias; LightGBM wants more rows."},{id:"sparse-hash",title:"Two million hashed clicks",topic:"Sparse data",setup:"You hashed n-grams and IDs into ~2 million sparse features. 500k rows sit in a CSR matrix. Density is under 0.2%. This is not “a few missing cells”; it is a high-dimensional sparse problem.",chips:["500k × 2M","CSR / sparse","hashed IDs"],prompt:"Which library historically likes this matrix?",best:"xgboost",acceptable:["lightgbm"],why:{xgboost:"XGBoost’s sparse-aware split finding was built for exactly this: zeros mean missing/unseen in a CSR world, not “the number 0 in a dense table.”",lightgbm:"LightGBM can consume sparse input and will often be faster, but XGBoost is the more battle-tested sparse default.",catboost:"CatBoost expects denser tabular layouts with real categoricals. Giant hashed sparse one-hots are the wrong shape."},learned:"Sparse high-dim (text hashes, one-hot IDs) ≠ a table with NaNs. Prefer XGBoost or LightGBM; keep CatBoost for genuine categorical tables."},{id:"budget-cpu",title:"Overnight vs this meeting",topic:"Size and speed budgets",setup:"50 million rows, 90 numeric features, memory on the box is tight, and the VP wants a baseline before stand-up. GPU is not available. You can downsample, but you’d rather use the histogram library that was designed for this.",chips:["n=50M","CPU","memory-tight","baseline now"],prompt:"Who wins the speed/memory budget?",best:"lightgbm",acceptable:["xgboost"],why:{lightgbm:"Histogram binning, optional GOSS/EFB, leaf-wise growth, and a lighter memory footprint are why LightGBM dominates huge CPU tabular jobs.",xgboost:"XGBoost hist mode can work, but it is usually the slower, hungrier sibling at this scale.",catboost:"CatBoost training on 50M dense rows without GPU is the long path. Save it for when cats or inference dominate the spec."},learned:"When n is huge and the clock is real, LightGBM’s histograms and leaf-wise strategy are the practical default on CPU."},{id:"gpu-myth",title:"We have a GPU, so…",topic:"GPU myths vs reality",setup:"A teammate insists every booster should train on the lab’s A100 because “GPU is always faster.” The table is 12k rows by 11 features. You will do 40 random-search trials this afternoon.",chips:["n=12k","11 features","A100 in the room","many trials"],prompt:"Where do you actually train?",best:"xgboost",acceptable:["lightgbm","catboost"],why:{xgboost:"Any of the three on CPU is the grown-up move. XGBoost is a fine CPU default here; GPU kernels plus PCIe copies often lose on tiny tables, especially across 40 trials.",lightgbm:"CPU LightGBM is also fine. LightGBM’s GPU builds can be driver-picky; they are not free lunch on 12k rows.",catboost:"CatBoost’s GPU story is strong on larger cat-heavy jobs, but 12k rows will not amortize transfer. CPU is enough."},learned:"GPU helps when histogram work is large enough to hide transfer and kernel overhead. Small tables often train faster on CPU. “Always GPU” is a myth.",note:"All three libraries are acceptable if you stay on CPU. The trap is forcing GPU because the machine has one."},{id:"ordered-boosting",title:"The leak that looked like lift",topic:"Ordered boosting",setup:"Last quarter someone target-encoded `user_id` and `merchant` using the full training fold. Cross-validation looked magical; production fell off a cliff. You still have 22k rows, high-card cats, and a suspicious “encoding boost.”",chips:["n=22k","high-card cats","prior CV leakage"],prompt:"Which method attacks this failure mode at the algorithm level?",best:"catboost",acceptable:[],why:{catboost:"Ordered boosting and ordered target statistics permute the data and compute encodings only from “past” rows, cutting prediction shift — the gap between train-time and test-time encodings.",lightgbm:"LightGBM categoricals are useful but they do not give you CatBoost’s ordered scheme. You still own leakage if you encode by hand.",xgboost:"XGBoost will happily fit a leaky target encoding. Regularization will not save a feature that already contains the label."},learned:"Ordered boosting is CatBoost’s answer to prediction shift from target statistics. It is why CatBoost often needs less encoding ceremony."},{id:"kaggle-default",title:"Need a strong numeric baseline",topic:"Regularized default",setup:"Bootcamp capstone: 180k rows of sensors, almost all numeric, mild missingness, no crazy cats. You want a library with a mountain of known hyperparameters, blog posts, and a reputation for regularized trees that don’t immediately memorize.",chips:["n=180k","numeric sensors","need a baseline"],prompt:"What is the conservative first booster?",best:"xgboost",acceptable:["lightgbm"],why:{xgboost:"Level-wise growth plus eta, lambda, gamma, subsample, colsample — the regularized workhorse. You will find a dozen reputable starting points in an hour.",lightgbm:"Often slightly faster and just as accurate here. It is a very acceptable second; just watch num_leaves so you do not overfit by accident.",catboost:"Will work, but you are not using its categorical or ordered-boosting edge. Fine, not first."},learned:"On medium numeric tables, XGBoost is the documented regularized default. LightGBM is the speed variant of the same idea."},{id:"inference-sla",title:"Two milliseconds or it pages",topic:"Inference budget",setup:"Training can run overnight. Serving cannot: a CPU API must score each event in ~2ms. Trees will be in the low hundreds. Categoricals exist (store, plan, device) but cardinality is moderate.",chips:["CPU inference SLA","overnight train","a few cats"],prompt:"Whose tree shape helps serving the most?",best:"catboost",acceptable:["lightgbm"],why:{catboost:"Symmetric / oblivious trees use the same split features across a level, which vectorizes and caches well. CatBoost is repeatedly chosen when inference, not training, is the bottleneck.",lightgbm:"Usually fewer leaves than a deep XGBoost ensemble and very fast, so it is a reasonable fallback if CatBoost train time is painful.",xgboost:"Serving XGBoost is common and fine, but it is not the library you pick *because* of inference layout."},learned:"Training speed and inference speed are different budgets. CatBoost’s symmetric trees often win the serving SLA."},{id:"monotone-reg",title:"Risk scores that must go up",topic:"Constraints and regularity",setup:"Credit risk. Three features must be monotone: utilization up → risk up. Data is 400k mostly numeric rows. Model review has templates for `monotone_constraints` and wants an algorithm reviewers have signed off on for years.",chips:["monotone constraints","credit risk","numeric"],prompt:"Which library matches the constraint + review culture?",best:"xgboost",acceptable:["lightgbm"],why:{xgboost:"Monotone constraints are mature in XGBoost, and so is the paper trail. You can keep regularization tight and show reviewers a familiar object.",lightgbm:"LightGBM also supports monotone constraints and would train faster. The review culture here still speaks XGBoost.",catboost:"CatBoost has monotone constraints too, but this is not a categorical-heavy problem and the org is not set up to defend CatBoost in model risk."},learned:"When constraints, documentation, and reviewers matter, XGBoost’s maturity can outweigh a small accuracy gap."},{id:"gpu-cats-medium",title:"GPU, but for a real workload",topic:"GPU when it actually helps",setup:"5 million rows, 25% categoricals including a few high-card IDs, a healthy GPU, and a week to tune. Training time matters; you are not on a 12k-row toy. You heard “CatBoost GPU is excellent” and “LightGBM GPU is picky.”",chips:["n=5M","25% cats","GPU available","tune for a week"],prompt:"What is the first serious GPU-era candidate?",best:"catboost",acceptable:["lightgbm"],why:{catboost:"This is the GPU case that pays rent: large enough tables, real categoricals, and CatBoost’s GPU implementation is widely liked for tabular work.",lightgbm:"LightGBM GPU can be fast on numeric-heavy data but historically fussier to build/run. Acceptable if cats are encoded and the build works.",xgboost:"XGBoost GPU hist is solid, especially if you encode cats. You would be walking past CatBoost’s whole reason to exist on this brief."},learned:"GPU is worth it on large histograms. Combine size with categoricals and CatBoost GPU becomes a first-class option, not a meme."}],D=[{id:"lab-retail",title:"Retail mix",spec:{rows:12e4,catShare:.55,cardinality:4e3,missing:.12,sparsity:.05,gpu:!1,tightTrain:!1,fastInfer:!0,xgbTeam:!1},best:"catboost",acceptable:["lightgbm"],hint:"Lots of cats, inference matters, not huge n."},{id:"lab-ads",title:"Ads log",spec:{rows:8e6,catShare:.08,cardinality:20,missing:.03,sparsity:.15,gpu:!1,tightTrain:!0,fastInfer:!1,xgbTeam:!1},best:"lightgbm",acceptable:["xgboost"],hint:"Huge numeric-ish table, train budget is the product constraint."},{id:"lab-sparse",title:"Hashed text",spec:{rows:4e5,catShare:.05,cardinality:8,missing:0,sparsity:.92,gpu:!0,tightTrain:!1,fastInfer:!1,xgbTeam:!0},best:"xgboost",acceptable:["lightgbm"],hint:"CSR-scale sparsity plus an XGBoost-fluent team."},{id:"lab-clinic",title:"Clinic extract",spec:{rows:8e3,catShare:.35,cardinality:80,missing:.4,sparsity:.04,gpu:!0,tightTrain:!1,fastInfer:!1,xgbTeam:!1},best:"catboost",acceptable:["xgboost"],hint:"Small n, holes, categoricals — ignore the idle GPU."}],q=["lightgbm","xgboost","catboost"],J={lightgbm:{name:"LightGBM",blurb:"Leaf-wise histograms. Built for large, mostly numeric tables and tight train budgets."},xgboost:{name:"XGBoost",blurb:"Level-wise growth, sharp regularization, and the densest production/Kaggle ecosystem."},catboost:{name:"CatBoost",blurb:"Ordered boosting and native categoricals. Strong on messy, small-to-medium tabular jobs."}};function oe(t,i,s){return Math.min(s,Math.max(i,t))}function bt(t){return Math.log10(Math.max(t,100))/7}function Ie(t){const i=Number(t.rows)||1e4,s=oe(Number(t.catShare)||0,0,1),a=Number(t.cardinality)||16,e=oe(Number(t.missing)||0,0,1),r=oe(Number(t.sparsity)||0,0,1),n=!!t.gpu,o=!!t.tightTrain,c=!!t.fastInfer,b=i<25e3,p=i>=1e6,l=!!t.xgbTeam,h=2.4*bt(i)+(o?1.6:0)+(p?1.8:0)+r*1.1+(b?-1.8:0)+s*(a>200?-.6:.3)+(n&&p?.6:n&&b?-.8:0),u=1.6+(l?1.8:.4)+r*1.5+(b?.7:0)+(p?-.7:.4)+(n&&i>8e4?.8:n&&b?-.7:.2)+s*(a>500?-.8:0),d=1.1+s*2.6+Math.log10(Math.max(a,4))*.7+e*1.2+(b?1.4:0)+(c?1.1:0)+(p?-1.5:0)+r*-1.6+(n&&s>.25&&i>4e4?.7:0),f={lightgbm:h,xgboost:u,catboost:d},g=q.slice().sort((m,y)=>f[y]-f[m]);return{scores:f,ranked:g,winner:g[0],runnerUp:g[1]}}function $e(t,i=Ie(t)){const s=[];return t.catShare>=.3&&s.push("A large categorical share favors CatBoost’s native handling and ordered target stats."),t.rows>=1e6&&s.push("Million-row scale usually rewards LightGBM’s leaf-wise histograms and lighter memory."),t.rows<25e3&&s.push("Small n makes LightGBM’s leaf-wise growth easy to overfit unless you regularize hard."),t.sparsity>=.6&&s.push("Very sparse matrices are historically an XGBoost (then LightGBM) comfort zone, not CatBoost’s."),t.gpu&&t.rows<2e4&&s.push("GPU launch overhead can lose to CPU on small tables. GPU is not a free speedup."),t.fastInfer&&s.push("CatBoost’s symmetric / oblivious trees are often the easiest CPU inference story."),t.xgbTeam&&s.push("An existing XGBoost + SHAP + sklearn stack is a real constraint, not a vanity default."),t.missing>=.2&&s.push("All three learn missingness, but CatBoost’s categorical missing-as-category is especially tidy."),s.length||s.push("With mixed, medium-scale numeric data, XGBoost is the safest documented default."),{...i,reasons:s}}function xe(t,i,s=[]){return t===i?{tier:"best",points:3,label:"Best pick"}:s.includes(t)?{tier:"ok",points:1,label:"Acceptable, not ideal"}:{tier:"miss",points:0,label:"Weak match for this brief"}}function W(t){return t>=.9?5:t>=.75?4:t>=.58?3:t>=.4?2:t>=.2?1:0}const re=z.length*3+D.length*2;function Se(t,i){const s=J[t];return`
    <button class="library ${t}" type="button" data-lib="${t}" aria-pressed="${i===t}">
      <span class="name">${s.name}</span>
      <span class="muted">${s.blurb}</span>
    </button>
  `}function ft(t,i){const s=Math.round(t/i*100);return`
    <div class="progress-meter">
      <div class="faint">${t} / ${i} locked in</div>
      <div class="meter" aria-hidden="true"><span style="width:${s}%"></span></div>
    </div>
  `}function Xe(t){let i=!1;const s=new AbortController,a={phase:"intro",index:0,choice:null,feedback:null,score:0,recap:[],lab:{rows:25e4,catShare:.35,cardinality:256,missing:.1,sparsity:.12,gpu:!1,tightTrain:!0,fastInfer:!1,xgbTeam:!1},briefIndex:0,briefChoice:null,briefFeedback:null};function e(){T(t,G({title:"Boosting Showdown",body:r()})),i||(u(s.signal),i=!0)}function r(){return a.phase==="intro"?n():a.phase==="play"?o():a.phase==="lab"?b():h()}function n(){return`
      <section class="instructions">
        <p class="eyebrow">Game 1 · 12 briefs + live lab</p>
        <h1 class="page-title">Boosting Showdown</h1>
        <p class="lede">LightGBM, XGBoost, and CatBoost all grow boosted trees. They do not all want the same table. You will play twelve scenario briefs, then a live tradeoff lab with four client specs.</p>
      </section>
      <div class="scenario">
        <article class="brief">
          <h2>How to play</h2>
          <ol>
            <li>Read the constraints like a staff-level reviewer: n, cats, sparsity, budgets, politics.</li>
            <li>Pick a library. Keys <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> also work.</li>
            <li>Best pick: 3 points. Solid runner-up: 1 point. Then we tell you why.</li>
            <li>In the lab, drag the sliders until you can feel the recommendation move — then lock four briefs.</li>
          </ol>
          <div class="actions">
            <button class="btn btn-primary" data-action="start" type="button">Start the first brief</button>
          </div>
        </article>
        <aside class="panel">
          <p class="eyebrow">Cheat sheet you will earn</p>
          <p><strong>CatBoost</strong> — categoricals, ordered boosting, missing-as-category, symmetric trees, small messy n.</p>
          <p><strong>LightGBM</strong> — leaf-wise histograms, huge CPU tables, tight train budgets.</p>
          <p><strong>XGBoost</strong> — regularization, sparse matrices, sklearn/SHAP/review culture, the boring default.</p>
          <p class="faint">GPU is a workload property, not a personality trait.</p>
        </aside>
      </div>
    `}function o(){const d=z[a.index],f=a.feedback;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Brief ${a.index+1} of ${z.length} · ${v(d.topic)}</p>
          <h1 class="page-title">${v(d.title)}</h1>
        </div>
        <div>
          ${ft(a.index+(f?1:0),z.length)}
          <p class="faint">Score ${a.score} · max ${re}</p>
        </div>
      </div>
      <div class="scenario">
        <article class="brief">
          <p>${v(d.setup)}</p>
          <div class="stat-row">${d.chips.map(g=>`<span class="chip">${v(g)}</span>`).join("")}</div>
          <p><strong>${v(d.prompt)}</strong></p>
          ${f?c(d,f):""}
          <div class="actions">
            ${f?`<button class="btn btn-primary" data-action="next" type="button">${a.index===z.length-1?"Enter the tradeoff lab":"Next brief"}</button>`:`<button class="btn btn-primary" data-action="lock" type="button" ${a.choice?"":"disabled"}>Lock in pick</button>`}
          </div>
        </article>
        <aside class="panel">
          <div class="libraries" role="group" aria-label="Choose a boosting library">
            ${q.map(g=>Se(g,a.choice)).join("")}
          </div>
        </aside>
      </div>
    `}function c(d,f){return`
      <div class="feedback ${f.tier==="best"?"good":f.tier==="ok"?"ok":"bad"}" role="status">
        <p><strong>${f.label}.</strong> ${v(d.why[a.choice])}</p>
        ${d.note?`<p class="muted">${v(d.note)}</p>`:""}
        <p class="faint">What you should keep: ${v(d.learned)}</p>
      </div>
    `}function b(){const d=$e(a.lab),f=Math.max(...Object.values(d.scores),.01),g=D[a.briefIndex],m=a.briefFeedback;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Tradeoff lab · live scoring</p>
          <h1 class="page-title">Twiddle the table until the winner moves</h1>
        </div>
        <p class="faint">Score ${a.score} · client brief ${a.briefIndex+1}/${D.length}</p>
      </div>
      <p class="instructions">This is not magic: the meters are a transparent heuristic covering size, cats, sparsity, GPU amortization, inference, and whether the team already lives in XGBoost. Use it to build intuition, then pick a library for the client brief on the right.</p>
      <div class="sim-grid">
        <section class="panel">
          ${p("rows","Rows (log-ish)",a.lab.rows,1e3,2e7,!0)}
          ${p("catShare","Categorical share",a.lab.catShare,0,1,!1,!0)}
          ${p("cardinality","Max category cardinality",a.lab.cardinality,4,2e4,!0)}
          ${p("missing","Missingness",a.lab.missing,0,.7,!1,!0)}
          ${p("sparsity","Sparsity (true CSR zeros)",a.lab.sparsity,0,.98,!1,!0)}
          <label class="control"><span><input type="checkbox" data-flag="gpu" ${a.lab.gpu?"checked":""}/> GPU in the room</span></label>
          <label class="control"><span><input type="checkbox" data-flag="tightTrain" ${a.lab.tightTrain?"checked":""}/> Tight training budget</span></label>
          <label class="control"><span><input type="checkbox" data-flag="fastInfer" ${a.lab.fastInfer?"checked":""}/> Strict CPU inference SLA</span></label>
          <label class="control"><span><input type="checkbox" data-flag="xgbTeam" ${a.lab.xgbTeam?"checked":""}/> Team already ships XGBoost</span></label>
          <div class="bars" aria-live="polite">
            ${q.map(y=>{const w=Math.max(8,d.scores[y]/f*100);return`<div><div class="faint">${J[y].name}${d.winner===y?" · recommended":""}</div>
                <div class="bar-track ${y}"><span style="width:${w}%"></span></div></div>`}).join("")}
          </div>
          <ul class="learn-list">${d.reasons.map(y=>`<li>${v(y)}</li>`).join("")}</ul>
        </section>
        <section class="panel">
          <p class="eyebrow">Client brief</p>
          <h2>${v(g.title)}</h2>
          <p>${v(g.hint)}</p>
          <p class="faint">${l(g.spec)}</p>
          <div class="libraries">
            ${q.map(y=>Se(y,a.briefChoice)).join("")}
          </div>
          ${m?`<div class="feedback ${m.tier==="best"?"good":m.tier==="ok"?"ok":"bad"}" role="status"><p><strong>${m.label}.</strong> Heuristic winner: ${J[Ie(g.spec).winner].name}.</p></div>`:""}
          <div class="actions">
            ${m?`<button class="btn btn-primary" data-action="next-brief" type="button">${a.briefIndex===D.length-1?"See recap":"Next client"}</button>`:`<button class="btn btn-primary" data-action="lock-brief" type="button" ${a.briefChoice?"":"disabled"}>Lock client pick</button>`}
            <button class="btn" data-action="load-brief" type="button">Load this spec into sliders</button>
          </div>
        </section>
      </div>
    `}function p(d,f,g,m,y,w=!1,k=!1){const x=k?`${Math.round(g*100)}%`:Number(g).toLocaleString();return`
      <div class="control">
        <label for="ctrl-${d}">${v(f)} · <span class="faint">${x}</span></label>
        <input id="ctrl-${d}" data-slider="${d}" type="range" min="${m}" max="${y}" step="${k?.01:1}" value="${g}" />
      </div>
    `}function l(d){return`${d.rows.toLocaleString()} rows · cats ${Math.round(d.catShare*100)}% · card ${d.cardinality} · miss ${Math.round(d.missing*100)}% · sparse ${Math.round(d.sparsity*100)}% · GPU ${d.gpu?"yes":"no"}`}function h(){const d=W(a.score/re);return O("boosting",{score:a.score,bestScore:a.score,stars:d,completed:!0,recap:a.recap}),`
      <section class="recap">
        <p class="eyebrow">What you learned</p>
        <h2>Boosting is a matching problem</h2>
        <p>You scored <strong>${a.score}</strong> / ${re} · ${"★".repeat(d)}${"☆".repeat(5-d)}</p>
        <ul class="learn-list">
          ${[...new Set(a.recap)].map(f=>`<li>${v(f)}</li>`).join("")}
          <li>Leaf-wise (LightGBM) vs level-wise (XGBoost) vs symmetric (CatBoost) is a capacity and speed story, not a brand story.</li>
          <li>GPU myths die on small n. GPU reality shows up on large histograms, especially cat-heavy CatBoost jobs.</li>
          <li>Ordered boosting is specifically about target-statistic leakage / prediction shift — not a synonym for “regularization.”</li>
        </ul>
        <div class="actions">
          <a class="btn btn-primary" href="#/">Back to the lab lobby</a>
          <button class="btn" data-action="replay" type="button">Replay showdown</button>
        </div>
      </section>
    `}function u(d){const f=(m,y,w)=>C(t,m,y,w,d);f("click","[data-action=start]",()=>{a.phase="play",e()}),f("click","[data-action=replay]",()=>{a.phase="intro",a.index=0,a.choice=null,a.feedback=null,a.score=0,a.recap=[],a.briefIndex=0,a.briefChoice=null,a.briefFeedback=null,e()}),f("click","[data-lib]",(m,y)=>{const w=y.getAttribute("data-lib");a.phase==="play"&&!a.feedback?(a.choice=w,e()):a.phase==="lab"&&!a.briefFeedback&&(a.briefChoice=w,e())}),f("click","[data-action=lock]",()=>{if(!a.choice||a.feedback)return;const m=z[a.index];a.feedback=xe(a.choice,m.best,m.acceptable),a.score+=a.feedback.points,a.recap.push(m.learned),e()}),f("click","[data-action=next]",()=>{a.index>=z.length-1?a.phase="lab":(a.index+=1,a.choice=null,a.feedback=null),e()}),f("click","[data-action=lock-brief]",()=>{if(!a.briefChoice||a.briefFeedback)return;const m=D[a.briefIndex];a.briefFeedback=xe(a.briefChoice,m.best,m.acceptable),a.briefFeedback.points=a.briefFeedback.tier==="best"?2:a.briefFeedback.points?1:0,a.score+=a.briefFeedback.points,e()}),f("click","[data-action=next-brief]",()=>{a.briefIndex>=D.length-1?a.phase="recap":(a.briefIndex+=1,a.briefChoice=null,a.briefFeedback=null),e()}),f("click","[data-action=load-brief]",()=>{a.lab={...D[a.briefIndex].spec},e()}),f("input","[data-slider]",(m,y)=>{const w=y.getAttribute("data-slider");a.lab[w]=Number(y.value);const k=$e(a.lab),x=Math.max(...Object.values(k.scores),.01),N=y.closest(".control"),M=N==null?void 0:N.querySelector(".faint");if(M){const A=w==="catShare"||w==="missing"||w==="sparsity";M.textContent=A?`${Math.round(a.lab[w]*100)}%`:Number(a.lab[w]).toLocaleString()}const H=t.querySelector(".bars");H&&(H.innerHTML=q.map(A=>{const ne=Math.max(8,k.scores[A]/x*100);return`<div><div class="faint">${J[A].name}${k.winner===A?" · recommended":""}</div>
            <div class="bar-track ${A}"><span style="width:${ne}%"></span></div></div>`}).join(""));const X=t.querySelector(".learn-list");X&&(X.innerHTML=k.reasons.map(A=>`<li>${v(A)}</li>`).join(""))}),f("change","[data-flag]",(m,y)=>{a.lab[y.getAttribute("data-flag")]=y.checked,e()});function g(m){if(m.target.matches("input, textarea"))return;const y={1:"lightgbm",2:"xgboost",3:"catboost"};y[m.key]&&(a.phase==="play"&&!a.feedback&&(a.choice=y[m.key]),a.phase==="lab"&&!a.briefFeedback&&(a.briefChoice=y[m.key]),e())}window.addEventListener("keydown",g,{signal:d})}Xe.teardown=()=>{s.abort()},e()}function gt(t){let i=t>>>0;return()=>{i+=1831565813;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const L=[{id:"gentle-line",title:"Almost a line",blurb:"n is decent, noise is low, truth is nearly linear. Extra capacity mostly memorizes jitter.",nTrain:80,nVal:80,noise:.12,kind:"linear",seed:7,targetVal:.08},{id:"wiggle",title:"A real wiggle",blurb:"The truth is a sine. Too little capacity underfits; too much still overfits the noise.",nTrain:90,nVal:90,noise:.18,kind:"sine",seed:21,targetVal:.12},{id:"tiny-noisy",title:"Tiny and loud",blurb:"30 training points, lots of noise. Regularization is the whole game.",nTrain:30,nVal:80,noise:.45,kind:"sine",seed:99,targetVal:.35},{id:"step",title:"A hidden jump",blurb:"Truth is piecewise. A stump is too dumb; a degree-11 polynomial will ring.",nTrain:70,nVal:70,noise:.16,kind:"step",seed:3,targetVal:.14},{id:"more-data",title:"Capacity meets sample size",blurb:"Same wiggle as before, but 220 train rows. You can afford more capacity now.",nTrain:220,nVal:100,noise:.18,kind:"sine",seed:21,targetVal:.1},{id:"early-stop",title:"Stop before the gap opens",blurb:"Watch train vs val as capacity climbs. Lock the degree where val is still falling.",nTrain:60,nVal:60,noise:.22,kind:"sine",seed:44,targetVal:.16}];function mt(t,i){return t==="linear"?.35+1.1*i:t==="step"?i<.55?.25:1.15:.5+.45*Math.sin(2.2*Math.PI*i)}function He(t){const i=gt(t.seed),s=a=>{const e=[],r=[];for(let n=0;n<a;n+=1){const o=i(),c=mt(t.kind,o)+(i()*2-1)*t.noise;e.push(o),r.push(c)}return{x:e,y:r}};return{train:s(t.nTrain),val:s(t.nVal)}}function yt(t,i){const s=i.length,a=t.map((e,r)=>e.concat(i[r]));for(let e=0;e<s;e+=1){let r=e;for(let o=e+1;o<s;o+=1)Math.abs(a[o][e])>Math.abs(a[r][e])&&(r=o);[a[e],a[r]]=[a[r],a[e]];const n=a[e][e]||1e-12;for(let o=e;o<=s;o+=1)a[e][o]/=n;for(let o=0;o<s;o+=1){if(o===e)continue;const c=a[o][e];for(let b=e;b<=s;b+=1)a[o][b]-=c*a[e][b]}}return a.map(e=>e[s])}function vt(t,i,s,a){const e=s+1,r=Array.from({length:e},()=>Array(e).fill(0)),n=Array(e).fill(0);for(let b=0;b<t.length;b+=1){const p=[];let l=1;for(let h=0;h<e;h+=1)p.push(l),l*=t[b];for(let h=0;h<e;h+=1){n[h]+=p[h]*i[b];for(let u=0;u<e;u+=1)r[h][u]+=p[h]*p[u]}}for(let b=0;b<e;b+=1)r[b][b]+=a;const o=yt(r,n);return{beta:o,predict:b=>{let p=0,l=1;for(let h=0;h<e;h+=1)p+=o[h]*l,l*=b;return p}}}function Me(t,i,s){if(!t.length)return 1/0;let a=0;for(let e=0;e<t.length;e+=1){const r=i[e]-s(t[e]);a+=r*r}return a/t.length}function wt(t,i,s,a=He(t)){const e=vt(a.train.x,a.train.y,i,s),r=Me(a.train.x,a.train.y,e.predict),n=Me(a.val.x,a.val.y,e.predict);return{...a,predict:e.predict,trainMse:r,valMse:n,gap:n-r}}function kt(t,i=80){const s=[];for(let a=0;a<=i;a+=1){const e=a/i;s.push([e,t(e)])}return s}function $t(t,i){return t<=i?{points:3,label:"Generalizes"}:t<=i*1.45?{points:2,label:"Close"}:t<=i*2.1?{points:1,label:"Under-regularized or underfit"}:{points:0,label:"The holdout did not agree"}}function xt(t,i,s){return t.map((a,e)=>`${e?"L":"M"}${i(a[0]).toFixed(1)},${s(a[1]).toFixed(1)}`).join(" ")}function Ae(t){const e=c=>28+c*584,r=c=>28+(1.6-c)/2.2*224,n=kt(t.predict),o=(c,b)=>c.x.map((p,l)=>`<circle cx="${e(p)}" cy="${r(c.y[l])}" r="3.2" fill="${b}" opacity="0.85"/>`).join("");return`
    <svg class="chart" viewBox="0 0 640 280" role="img" aria-label="Train points, validation points, and fitted curve">
      <rect x="0" y="0" width="640" height="280" fill="transparent"/>
      <path d="${xt(n,e,r)}" fill="none" stroke="#f0b429" stroke-width="2.4"/>
      ${o(t.train,"#3ecfb2")}
      ${o(t.val,"#b39bff")}
    </svg>
  `}function qe(t){let i=!1;const s=new AbortController,a=L.map(p=>He(p)),e={phase:"intro",index:0,degree:3,lambda:.08,locked:null,score:0,recap:[]};function r(){return wt(L[e.index],e.degree,e.lambda,a[e.index])}function n(){T(t,G({title:"Overfitting Arena",body:c()})),i||(b(s.signal),i=!0)}function o(){if(e.phase!=="play"||e.locked)return;const p=L[e.index],l=r(),h=t.querySelector(".chart");h&&(h.outerHTML=Ae(l));const u=t.querySelector("[data-fit-stats]");u&&(u.textContent=`Train MSE ${l.trainMse.toFixed(3)} · Val MSE ${l.valMse.toFixed(3)} · gap ${l.gap.toFixed(3)} · target val ≤ ${p.targetVal}`);const d=t.querySelector("[data-degree-label]");d&&(d.textContent=`Capacity (degree ${e.degree})`);const f=t.querySelector("[data-lambda-label]");f&&(f.textContent=`Ridge λ (${e.lambda.toFixed(2)})`)}function c(){if(e.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 2 · 6 holdout duels</p>
          <h1 class="page-title">Overfitting Arena</h1>
          <p class="lede">You only get credit for validation error. Drag capacity (polynomial degree) and ridge penalty until the purple holdout points look as calm as the teal training points — then lock.</p>
          <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Enter the arena</button></div>
        </section>
      `;if(e.phase==="recap"){const u=W(e.score/(L.length*3));return O("overfitting",{score:e.score,bestScore:e.score,stars:u,completed:!0,recap:e.recap}),`
        <section class="recap">
          <p class="eyebrow">What you learned</p>
          <h2>Train loss will lie to you</h2>
          <p>Score <strong>${e.score}</strong> / ${L.length*3} · ${"★".repeat(u)}${"☆".repeat(5-u)}</p>
          <ul class="learn-list">
            ${e.recap.map(d=>`<li>${v(d)}</li>`).join("")}
            <li>More capacity is not free. It spends degrees of freedom on whatever noise you sampled.</li>
            <li>Regularization and more data are two ways to buy back generalization.</li>
            <li>Early stopping is just watching the holdout and refusing extra capacity after val turns.</li>
          </ul>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Back to lobby</a>
            <button class="btn" data-action="replay" type="button">Replay arena</button>
          </div>
        </section>
      `}const p=L[e.index],l=r(),h=e.locked;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Duel ${e.index+1} / ${L.length}</p>
          <h1 class="page-title">${v(p.title)}</h1>
          <p class="muted">${v(p.blurb)}</p>
        </div>
        <p class="faint">Score ${e.score}</p>
      </div>
      <div class="sim-grid">
        <section class="panel">
          ${Ae(l)}
          <div class="legend">
            <span><i class="swatch" style="background:#3ecfb2"></i>Train</span>
            <span><i class="swatch" style="background:#b39bff"></i>Validation</span>
            <span><i class="swatch" style="background:#f0b429"></i>Model</span>
          </div>
          <p class="faint" data-fit-stats>Train MSE ${l.trainMse.toFixed(3)} · Val MSE ${l.valMse.toFixed(3)} · gap ${l.gap.toFixed(3)} · target val ≤ ${p.targetVal}</p>
        </section>
        <section class="panel">
          <div class="control">
            <label for="degree" data-degree-label>Capacity (degree ${e.degree})</label>
            <input id="degree" data-slider="degree" type="range" min="1" max="11" step="1" value="${e.degree}" ${h?"disabled":""}/>
          </div>
          <div class="control">
            <label for="lambda" data-lambda-label>Ridge λ (${e.lambda.toFixed(2)})</label>
            <input id="lambda" data-slider="lambda" type="range" min="0" max="1.5" step="0.01" value="${e.lambda}" ${h?"disabled":""}/>
          </div>
          ${h?`<div class="feedback ${h.points>=2?"good":h.points===1?"ok":"bad"}" role="status"><p><strong>${h.label}.</strong> Holdout MSE ${l.valMse.toFixed(3)} vs target ${p.targetVal}.</p></div>`:""}
          <div class="actions">
            ${h?`<button class="btn btn-primary" data-action="next" type="button">${e.index===L.length-1?"Recap":"Next duel"}</button>`:'<button class="btn btn-primary" data-action="lock" type="button">Lock this fit</button>'}
          </div>
        </section>
      </div>
    `}function b(p){const l=(h,u,d)=>C(t,h,u,d,p);l("click","[data-action=start], [data-action=replay]",(h,u)=>{u.getAttribute("data-action")==="replay"&&(e.index=0,e.score=0,e.recap=[]),e.phase="play",e.locked=null,e.degree=3,e.lambda=.08,n()}),l("input","[data-slider=degree]",(h,u)=>{e.degree=Number(u.value),o()}),l("input","[data-slider=lambda]",(h,u)=>{e.lambda=Number(u.value),o()}),l("click","[data-action=lock]",()=>{const h=L[e.index],u=r();e.locked=$t(u.valMse,h.targetVal),e.score+=e.locked.points,e.recap.push(h.blurb),n()}),l("click","[data-action=next]",()=>{e.index>=L.length-1?e.phase="recap":(e.index+=1,e.locked=null,e.degree=3,e.lambda=.08),n()})}qe.teardown=()=>s.abort(),n()}function _e(t){let i=t>>>0;return()=>{i+=1831565813;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}const St={srs:{name:"Simple random sample",blurb:"Every unit has equal chance. Unbiased if you actually have a frame."},convenience:{name:"Convenience (mall / app-openers)",blurb:"Whoever is easy to grab. Usually younger, richer, or more engaged."},voluntary:{name:"Voluntary response",blurb:"People who care enough to answer. Extremes over-index."},stratified:{name:"Stratified by group",blurb:"Sample inside known segments, then reweight. Fixes known mix shift."},survivorship:{name:"Survivors only",blurb:"Drop the units that left, churned, or died. Mean of the remaining is not the mean."},recent:{name:"Last 7 days only",blurb:"Time-based convenience. Seasonality and novelty leak in."}},U=[{id:"nps",title:"The shouty survey",setup:"You want mean satisfaction (0–10) for all users. True mean is 7.1. A public tweeted link will mostly pull people who loved or hated the launch.",trueMean:7.1,groups:[{id:"quiet",weight:.7,mean:7.2,vol:.8,engage:.15},{id:"fans",weight:.15,mean:9.4,vol:.4,engage:.9},{id:"haters",weight:.15,mean:3.1,vol:.7,engage:.85}],best:["stratified","srs"],trap:"voluntary",learned:"Voluntary response inflates variance and often the extremes. Stratify or use a proper frame."},{id:"wages",title:"Who is in the food court?",setup:"Estimate average income in a city. Interviewing whoever is at the mall at 2pm oversamples shoppers and undersamples shift workers.",trueMean:62,groups:[{id:"shift",weight:.35,mean:41,vol:8,mall:.12},{id:"office",weight:.45,mean:71,vol:12,mall:.5},{id:"high",weight:.2,mean:98,vol:18,mall:.7}],best:["stratified","srs"],trap:"convenience",learned:"Convenience samples describe the easy-to-reach subpopulation, not the city."},{id:"churn",title:"Active users only",setup:"Product wants average weekly time-in-app. Dashboards drop anyone who uninstalled. Survivors are the happy ones.",trueMean:48,groups:[{id:"churned",weight:.4,mean:12,vol:6,alive:0},{id:"casual",weight:.35,mean:40,vol:10,alive:1},{id:"power",weight:.25,mean:110,vol:16,alive:1}],best:["srs","stratified"],trap:"survivorship",learned:"Survivorship bias is selection after the outcome. The remaining rows are not a random sample of users."},{id:"flu",title:"Monday clinic",setup:"Estimate city-wide fever prevalence. Sampling only people who showed up at clinic this week mixes true flu with “people who seek care.”",trueMean:.08,groups:[{id:"healthy",weight:.86,mean:.02,vol:.02,clinic:.04},{id:"mild",weight:.1,mean:.35,vol:.08,clinic:.4},{id:"severe",weight:.04,mean:.8,vol:.1,clinic:.9}],best:["stratified","srs"],trap:"convenience",learned:"Healthcare samples are conditioned on seeking care. Prevalence in clinic ≠ prevalence in the city."},{id:"launch",title:"We shipped Friday",setup:"Estimate conversion. Looking only at the 7 days after a launch captures novelty, ads, and a weekend mix that will not last.",trueMean:.041,groups:[{id:"steady",weight:.8,mean:.032,vol:.01,recent:.2},{id:"launch-spike",weight:.2,mean:.09,vol:.02,recent:.95}],best:["srs","stratified"],trap:"recent",learned:"Time windows are a sampling frame. Recency bias is selection on a calendar, not on people."},{id:"imbalance",title:"Fraud is 1.2%",setup:"You need a sample to estimate fraud rate and to train a first model. Uniform random is unbiased for the rate. Training may still need stratification so the minority class appears at all.",trueMean:.012,groups:[{id:"legit",weight:.988,mean:0,vol:0,rare:0},{id:"fraud",weight:.012,mean:1,vol:0,rare:1}],best:["stratified","srs"],trap:"convenience",learned:"Stratified sampling can be unbiased for the mean if you reweight, and it guarantees you see the rare class."},{id:"twitter",title:"Open comments",setup:"A newsroom estimates public support from quote-tweet replies. People with strong affect type more.",trueMean:.52,groups:[{id:"silent",weight:.6,mean:.5,vol:.05,engage:.05},{id:"pro",weight:.2,mean:.92,vol:.04,engage:.7},{id:"anti",weight:.2,mean:.08,vol:.04,engage:.75}],best:["srs","stratified"],trap:"voluntary",learned:"Reply threads are not polls. Engagement is correlated with extremity."},{id:"cohort",title:"Only paying customers",setup:"Finance asks for average NPS of “the product.” You are handed a file of current subscribers. Cancelled accounts are gone.",trueMean:6.4,groups:[{id:"cancelled",weight:.3,mean:3.4,vol:1.1,alive:0},{id:"monthly",weight:.5,mean:7,vol:1,alive:1},{id:"annual",weight:.2,mean:8.2,vol:.7,alive:1}],best:["srs","stratified"],trap:"survivorship",learned:"Conditioning on still-paying is survivorship. Say “NPS of current subscribers,” not “NPS of the product.”"}];function Mt(t,i){const s=t()*2-1+(t()*2-1);return i.mean+s*(i.vol||0)*.5}function At(t,i=400,s=1){const a=_e(s+t.title.length),e=[];for(let r=0;r<i;r+=1){let n=a(),o=t.groups[0];for(const c of t.groups)if(n-=c.weight,n<=0){o=c;break}e.push({group:o.id,value:Mt(a,o),mall:o.mall??.3,engage:o.engage??.3,alive:o.alive??1,clinic:o.clinic??.2,recent:o.recent??.3,rare:o.rare??0})}return e}function Lt(t,i,s,a=2){const e=_e(a+i.length*17),r=t.filter(o=>i==="survivorship"?o.alive>.5:i==="recent"?e()<o.recent:i==="convenience"?e()<o.mall||e()<o.clinic:i==="voluntary"?e()<o.engage:!0),n=[];if(i==="stratified"){const o=[...new Set(t.map(b=>b.group))],c=Math.max(2,Math.floor(s/o.length));for(const b of o){const p=t.filter(l=>l.group===b);for(let l=0;l<c&&l<p.length;l+=1)n.push(p[Math.floor(e()*p.length)])}}else{const o=r.length?r:t;for(let c=0;c<s;c+=1)n.push(o[Math.floor(e()*o.length)])}return n}function Bt(t){return t.length?t.reduce((i,s)=>i+s.value,0)/t.length:0}function Pt(t,i){return t.best.includes(i)?{points:3,label:"Unbiased enough"}:i===t.trap?{points:0,label:"You sampled the bias"}:{points:1,label:"Not the trap, not the design"}}function Tt(t,i){const e=new Set(i);return`<svg class="dot-field" viewBox="0 0 640 240" role="img" aria-label="Population dots with sampled units highlighted">${t.map((n,o)=>{const c=16+o%40*15.4,b=16+Math.floor(o/40)*22,p=e.has(n);return`<circle cx="${c}" cy="${b}" r="${p?4.2:3.2}" fill="${p?"#f0b429":"#2b3648"}"/>`}).join("")}</svg>`}function Ve(t){let i=!1;const s=new AbortController,a={phase:"intro",index:0,method:"srs",locked:null,score:0,recap:[]};function e(){const c=U[a.index],b=At(c,400,11+a.index),p=Lt(b,a.method,48,29+a.index);return{race:c,pop:b,sample:p,estimate:Bt(p)}}function r(){T(t,G({title:"Sampling Bias Race",body:n()})),i||(o(s.signal),i=!0)}function n(){if(a.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 3 · 8 bias races</p>
          <h1 class="page-title">Sampling Bias Race</h1>
          <p class="lede">Every estimate is a sample in costume. Pick a design, watch the highlighted units, and see how far the sample mean runs from the truth.</p>
          <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Start the first race</button></div>
        </section>
      `;if(a.phase==="recap"){const d=W(a.score/(U.length*3));return O("sampling",{score:a.score,bestScore:a.score,stars:d,completed:!0,recap:a.recap}),`
        <section class="recap">
          <p class="eyebrow">What you learned</p>
          <h2>The frame is the result</h2>
          <p>Score <strong>${a.score}</strong> / ${U.length*3} · ${"★".repeat(d)}${"☆".repeat(5-d)}</p>
          <ul class="learn-list">
            ${[...new Set(a.recap)].map(f=>`<li>${v(f)}</li>`).join("")}
            <li>Convenience, voluntary response, survivorship, and recency are four costumes of the same bug: selection correlated with the outcome.</li>
          </ul>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Back to lobby</a>
            <button class="btn" data-action="replay" type="button">Replay races</button>
          </div>
        </section>
      `}const{race:c,pop:b,sample:p,estimate:l}=e(),h=l-c.trueMean,u=a.locked;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Race ${a.index+1} / ${U.length}</p>
          <h1 class="page-title">${v(c.title)}</h1>
        </div>
        <p class="faint">Score ${a.score}</p>
      </div>
      <div class="sim-grid">
        <section class="panel">
          <p>${v(c.setup)}</p>
          ${Tt(b,p)}
          <p class="faint">True mean ${c.trueMean} · sample mean ${l.toFixed(3)} · error ${h>=0?"+":""}${h.toFixed(3)}</p>
        </section>
        <section class="panel">
          <div class="choice-grid" role="group" aria-label="Sampling method">
            ${Object.entries(St).map(([d,f])=>`
                <button class="choice" type="button" data-method="${d}" aria-pressed="${a.method===d}">
                  <strong>${v(f.name)}</strong>
                  <div class="faint">${v(f.blurb)}</div>
                </button>`).join("")}
          </div>
          ${u?`<div class="feedback ${u.points>=2?"good":u.points===1?"ok":"bad"}" role="status"><p><strong>${u.label}.</strong> ${v(c.learned)}</p></div>`:""}
          <div class="actions">
            ${u?`<button class="btn btn-primary" data-action="next" type="button">${a.index===U.length-1?"Recap":"Next race"}</button>`:'<button class="btn btn-primary" data-action="lock" type="button">Lock method</button>'}
          </div>
        </section>
      </div>
    `}function o(c){const b=(p,l,h)=>C(t,p,l,h,c);b("click","[data-action=start], [data-action=replay]",(p,l)=>{l.getAttribute("data-action")==="replay"&&(a.index=0,a.score=0,a.recap=[]),a.phase="play",a.locked=null,a.method="srs",r()}),b("click","[data-method]",(p,l)=>{a.locked||(a.method=l.getAttribute("data-method"),r())}),b("click","[data-action=lock]",()=>{const p=U[a.index];a.locked=Pt(p,a.method),a.score+=a.locked.points,a.recap.push(p.learned),r()}),b("click","[data-action=next]",()=>{a.index>=U.length-1?a.phase="recap":(a.index+=1,a.locked=null,a.method="srs"),r()})}Ve.teardown=()=>s.abort(),r()}function Ye(t,i,s){return Math.max(i,Math.min(s,t))}function Ct(t,i,s,a){return(t-i)/(s-i)*a}function Gt(t,i,s,a){return a-(t-i)/(s-i)*a}function Ft(t){const i=Ye(t,0,1),s=[62,207,178],a=[255,122,89],e=s.map((r,n)=>Math.round(r+(a[n]-r)*i));return`rgb(${e[0]},${e[1]},${e[2]})`}function ae({points:t=[],grid:i=null,partitions:s=null,path:a=null,cursor:e=null,w:r=640,h:n=300,lo:o=-2.6,hi:c=2.6,label:b="2D toy data",valueKey:p="v"}={}){const l=y=>Ct(y,o,c,r),h=y=>Gt(y,o,c,n);let u="";if(i){const y=i.n,w=r/y,k=n/y,x=i.min??0,N=i.max??1;u=i.cells.map(M=>{const H=M[p]??M.v??M.z;let X;i.max!=null?X=(H-x)/(N-x+1e-9):X=Ye(H,0,1);const A=l(M.x)-w/2,ne=h(M.y)-k/2;return`<rect x="${A.toFixed(1)}" y="${ne.toFixed(1)}" width="${w+.4}" height="${k+.4}" fill="${Ft(X)}" opacity="0.35"/>`}).join("")}let d="";s&&(d=s.map(y=>{const w=l(y.x0),k=h(y.y1),x=Math.max(0,l(y.x1)-l(y.x0)),N=Math.max(0,h(y.y0)-h(y.y1)),M=y.label===1?"rgba(255,122,89,0.18)":"rgba(62,207,178,0.18)";return`<rect x="${w.toFixed(1)}" y="${k.toFixed(1)}" width="${x.toFixed(1)}" height="${N.toFixed(1)}" fill="${M}" stroke="#2b3648" stroke-width="0.6"/>`}).join(""));const f=t.map(y=>{const w=y.label>=.5?"#ff7a59":"#3ecfb2";return`<circle cx="${l(y.x).toFixed(1)}" cy="${h(y.y).toFixed(1)}" r="3.3" fill="${w}" opacity="0.9"/>`}).join("");let g="";if(a&&a.length){g=`<path d="${a.map((k,x)=>`${x?"L":"M"}${l(k.x).toFixed(1)},${h(k.y).toFixed(1)}`).join(" ")}" fill="none" stroke="#f0b429" stroke-width="2.2"/>`;const w=a.at(-1);g+=`<circle cx="${l(w.x).toFixed(1)}" cy="${h(w.y).toFixed(1)}" r="5" fill="#f0b429"/>`}const m=e?`<circle cx="${l(e.x).toFixed(1)}" cy="${h(e.y).toFixed(1)}" r="6" fill="none" stroke="#e9eef6" stroke-width="2"/>`:"";return`
    <svg class="chart" viewBox="0 0 ${r} ${n}" role="img" aria-label="${b}">
      <rect x="0" y="0" width="${r}" height="${n}" fill="transparent"/>
      ${u}${d}${g}${f}${m}
    </svg>
  `}function K(t,i){const s=Math.round(t/Math.max(1,i)*100);return`
    <div class="progress-meter">
      <div class="faint">${t} / ${i} locked in</div>
      <div class="meter" aria-hidden="true"><span style="width:${s}%"></span></div>
    </div>
  `}function F(t){let i=t>>>0;return()=>{i+=1831565813;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function $(t){const i=Math.max(t(),1e-9),s=t();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*s)}function ie(t){return t>=20?1:t<=-20?0:1/(1+Math.exp(-t))}function Rt(t){return Math.tanh(t)}function jt(t){return t>0?t:0}function Ke(t,i){return t==="relu"?jt(i):t==="tanh"?Rt(i):t==="linear"?i:ie(i)}function Ze(t,i){if(t==="relu")return i>0?1:0;if(t==="tanh"){const a=Math.tanh(i);return 1-a*a}if(t==="linear")return 1;const s=ie(i);return s*(1-s)}function Ot(t,i){const s=i.length,a=t.map((e,r)=>e.concat(i[r]));for(let e=0;e<s;e+=1){let r=e;for(let o=e+1;o<s;o+=1)Math.abs(a[o][e])>Math.abs(a[r][e])&&(r=o);[a[e],a[r]]=[a[r],a[e]];const n=a[e][e]||1e-12;for(let o=e;o<=s;o+=1)a[e][o]/=n;for(let o=0;o<s;o+=1){if(o===e)continue;const c=a[o][e];for(let b=e;b<=s;b+=1)a[o][b]-=c*a[e][b]}}return a.map(e=>e[s])}function ge(t,i,s=[]){return t===i?{tier:"best",points:3,label:"Best pick"}:s.includes(t)?{tier:"ok",points:1,label:"Acceptable, not ideal"}:{tier:"miss",points:0,label:"Not the lesson"}}function I(t,i,s,a){t.push({x:i,y:s,label:a})}function se(t,i,{noise:s=.28,flip:a=0}={}){const e=F(i),r=[];for(let n=0;n<t;n+=1){const o=n%2,c=o?1.05:-1.05,b=o?.95:-.95;let p=o;a&&e()<a&&(p=1-p),I(r,c+$(e)*s,b+$(e)*s,p)}return r}function me(t,i,s=.22){const a=F(i),e=[],r=[[-1,-1,0],[-1,1,1],[1,-1,1],[1,1,0]];for(let n=0;n<t;n+=1){const[o,c,b]=r[n%4];I(e,o+$(a)*s,c+$(a)*s,b)}return e}function Wt(t,i,s=.12){const a=F(i),e=[],r=Math.floor(t/2);for(let n=0;n<r;n+=1){const o=Math.PI*(n/Math.max(1,r-1));I(e,Math.cos(o)+$(a)*s,Math.sin(o)+$(a)*s,0)}for(let n=0;n<t-r;n+=1){const o=Math.PI*(n/Math.max(1,t-r-1));I(e,1-Math.cos(o)+$(a)*s,.35-Math.sin(o)+$(a)*s,1)}return e}function Nt(t,i,s=.08){const a=F(i),e=[];for(let r=0;r<t;r+=1){const n=r%2===0,o=a()*Math.PI*2,c=n?.45+$(a)*s:1.25+$(a)*s;I(e,Math.cos(o)*c,Math.sin(o)*c,n?0:1)}return e}function Ut(t,i){const s=se(t-8,i,{noise:.26}),a=F(i+17);for(let e=0;e<8;e+=1)I(s,4.6+$(a)*.2,4.4+$(a)*.2,0);return s}function zt(t,i){const s=F(i),a=[];for(let e=0;e<t;e+=1){const r=e/Math.max(1,t-1)*4-2,n=$(s)*.4,o=.25+.55*r+.08*n+$(s)*.08;I(a,r,n,o)}return a}function Dt(t,i){return se(t,i,{noise:.38,flip:.18})}const Et=[{id:"blobs",title:"Two blobs",kind:"class",blurb:"Linearly separable classes."},{id:"outliers",title:"Blobs + far outliers",kind:"class",blurb:"A few far 0-labels yank unbounded models."},{id:"xor",title:"XOR clusters",kind:"class",blurb:"No linear separator exists."},{id:"line",title:"A noisy line",kind:"regress",blurb:"Continuous target — a regression job."}],S=[{id:"prob-task",type:"pick",dataset:"blobs",title:"You need a probability",prompt:"A lender wants P(default = 1) for linearly separable applicants. Which model belongs here?",options:[{id:"linear",name:"Linear regression",blurb:"Unbounded score, MSE on 0/1 labels."},{id:"logistic",name:"Logistic regression",blurb:"Sigmoid probability, log-loss."},{id:"perceptron",name:"Perceptron",blurb:"Hard 0/1, no probability."}],best:"logistic",acceptable:["perceptron"],learned:"Logistic regression squashes a linear score through a sigmoid so outputs stay in (0, 1)."},{id:"ols-binary",type:"pick",dataset:"outliers",title:"OLS on binary labels",prompt:"Fit linear regression to 0/1 labels with far outliers. What actually breaks?",options:[{id:"out_of_range",name:"Predictions leave [0, 1] and outliers yank the plane",blurb:"MSE has no probability semantics."},{id:"no_boundary",name:"Linear regression cannot draw a line",blurb:"It always can — that's not the bug."},{id:"always_ok",name:"Nothing; MSE is a proper scoring rule for class labels",blurb:"It is not."}],best:"out_of_range",acceptable:[],learned:"Ordinary least squares is unbounded. Outliers yank the plane; ŷ can be 1.7 or −0.4, which are not probabilities."},{id:"perceptron-xor",type:"pick",dataset:"xor",title:"Perceptron vs XOR",prompt:"After many epochs the perceptron is still ~50–70% on XOR. Why?",options:[{id:"not_separable",name:"XOR is not linearly separable, so the perceptron never converges",blurb:"Convergence needs a separating hyperplane."},{id:"lr",name:"The learning rate is always too small on XOR",blurb:"Rate is not the theorem."},{id:"labels",name:"XOR labels are continuous, not classes",blurb:"They are 0/1."}],best:"not_separable",acceptable:[],learned:"The perceptron convergence theorem needs a linear separator. XOR has none, so hard updates chatter forever."},{id:"fit-blobs",type:"fit",dataset:"blobs",model:"logistic",title:"Dial in a logistic fit",prompt:"Train logistic regression until training accuracy is at least 90% on the blobs.",targetAcc:.9,learned:"Gradient steps on log-loss move the 0.5 contour until the blobs sit on the right side."},{id:"continuous",type:"pick",dataset:"line",title:"A continuous target",prompt:"You must predict a house-price-like number, not a class. Which model is the right tool?",options:[{id:"linear",name:"Linear regression",blurb:"Fits a plane to a continuous y."},{id:"logistic",name:"Logistic regression",blurb:"Outputs a probability in (0, 1)."},{id:"perceptron",name:"Perceptron",blurb:"Hard classifier."}],best:"linear",acceptable:[],learned:"Linear regression is the workhorse for a continuous target. Logistic and the perceptron assume labels."},{id:"soft-vs-hard",type:"pick",dataset:"blobs",title:"Soft vs hard",prompt:"On the same blobs, how do the three overlays differ?",options:[{id:"logistic_soft",name:"Linear is a plane (unbounded), logistic a sigmoid probability, perceptron a hard cut",blurb:"Same linear score, three interpretations."},{id:"same",name:"They always produce identical 0/1 labels",blurb:"Thresholded labels can match, the objects do not."},{id:"perc_prob",name:"The perceptron is the only one that outputs a calibrated probability",blurb:"Opposite."}],best:"logistic_soft",acceptable:[],learned:"All three use a linear score. Only logistic turns it into a probability; the perceptron thresholds; OLS just fits y."}];function It(t,i=80,s=1){return t==="outliers"?Ut(i,s):t==="xor"?me(i,s):t==="line"?zt(i,s):se(i,s)}function ye(t,i){return{kind:t,w:i,predict:(a,e)=>{const r=i[0]+i[1]*a+i[2]*e;return t==="logistic"?ie(r):t==="perceptron"?r>=0?1:0:r}}}function Xt(t){const i=[[0,0,0],[0,0,0],[0,0,0]],s=[0,0,0];for(const a of t){const e=[1,a.x,a.y];for(let r=0;r<3;r+=1){s[r]+=e[r]*a.label;for(let n=0;n<3;n+=1)i[r][n]+=e[r]*e[n]}}for(let a=0;a<3;a+=1)i[a][a]+=1e-6;return ye("linear",Ot(i,s))}function Ht(t,{lr:i=.3,epochs:s=200}={}){let a=[0,0,0];const e=Math.max(1,t.length);for(let r=0;r<s;r+=1){const n=[0,0,0];for(const o of t){const c=a[0]+a[1]*o.x+a[2]*o.y,b=ie(c)-o.label;n[0]+=b,n[1]+=b*o.x,n[2]+=b*o.y}a=[a[0]-i*n[0]/e,a[1]-i*n[1]/e,a[2]-i*n[2]/e]}return ye("logistic",a)}function qt(t,{lr:i=.2,epochs:s=80}={}){let a=[.1,.1,.1];for(let e=0;e<s;e+=1){let r=0;for(const n of t){const c=a[0]+a[1]*n.x+a[2]*n.y>=0?1:0,b=n.label-c;b!==0&&(r+=1,a=[a[0]+i*b,a[1]+i*b*n.x,a[2]+i*b*n.y])}if(!r)break}return ye("perceptron",a)}function _t(t,i,s){return t==="linear"?Xt(i):t==="perceptron"?qt(i,s):Ht(i,s)}function Vt(t,i,s){return t.kind==="perceptron"?t.predict(i,s):t.predict(i,s)>=.5?1:0}function Le(t,i){if(!i.length)return 0;let s=0;for(const a of i)Vt(t,a.x,a.y)===a.label&&(s+=1);return s/i.length}function Yt(t,{lo:i=-2.6,hi:s=2.6,n:a=36}={}){const e=[],r=(s-i)/a;for(let n=0;n<a;n+=1)for(let o=0;o<a;o+=1){const c=i+(o+.5)*r,b=i+(n+.5)*r;e.push({x:c,y:b,v:t.predict(c,b)})}return{cells:e,lo:i,hi:s,n:a,step:r}}function de(t){var s;if(t.type!=="pick"||!((s=t.options)!=null&&s.length))return!1;const i=new Set(["linear","logistic","perceptron"]);return t.options.every(a=>i.has(a.id))}function Kt(t,{pick:i=null,model:s=null}={}){return t.type==="fit"?null:i||(de(t)&&s?s:null)}function Be(t,i){if(t.type==="fit"){const s=Number(i);return s>=t.targetAcc?{points:3,label:"Locked a clean fit"}:s>=t.targetAcc*.85?{points:1,label:"Close, keep training"}:{points:0,label:"Accuracy still below the bar"}}return ge(i,t.best,t.acceptable||[])}const Pe=S.length*3,Te=[{id:"linear",name:"Linear regression",blurb:"Unbounded plane, MSE."},{id:"logistic",name:"Logistic regression",blurb:"Sigmoid probability."},{id:"perceptron",name:"Perceptron",blurb:"Hard 0/1 updates."}];function Je(t){let i=!1;const s=new AbortController,a={},e={phase:"intro",index:0,model:"logistic",lr:.35,epochs:180,locked:null,pick:null,hint:"",score:0,recap:[]};function r(){const l=S[e.index].dataset;return a[l]||(a[l]=It(l,90,4)),a[l]}function n(){const p=r();return _t(e.model,p,{lr:e.lr,epochs:e.epochs})}function o(){T(t,G({title:"Linear vs Logistic vs Perceptron",body:c()})),i||(b(s.signal),i=!0)}function c(){if(e.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 4 · 6 boundary duels</p>
          <h1 class="page-title">Linear vs Logistic vs Perceptron</h1>
          <p class="lede">Same 2D toys, three linear scores. Watch the overlay: OLS is unbounded, logistic is a probability, the perceptron is a hard cut. Then beat six short challenges — including the failure modes.</p>
        </section>
        <div class="scenario">
          <article class="brief">
            <h2>How to play</h2>
            <ol>
              <li>Switch datasets and models. The heat is the prediction; teal / coral dots are labels.</li>
              <li>On quiz rounds, lock the best explanation.</li>
              <li>On the fit round, train logistic until accuracy clears 90%.</li>
            </ol>
            <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Start the first duel</button></div>
          </article>
          <aside class="panel">
            <p class="eyebrow">What to notice</p>
            <p><strong>Linear</strong> — great for a continuous y; awkward as a classifier.</p>
            <p><strong>Logistic</strong> — the 0.5 contour is a line, the output is a probability.</p>
            <p><strong>Perceptron</strong> — converges only when a line can separate the classes.</p>
          </aside>
        </div>
      `;if(e.phase==="recap"){const m=W(e.score/Pe);return O("classifiers",{score:e.score,bestScore:e.score,stars:m,completed:!0,recap:e.recap}),Zt("Three linear scores, three jobs",e.score,Pe,m,e.recap,["Linear regression predicts a number. It does not know about [0, 1].","Logistic regression is the probability version of the same hyperplane.","The perceptron is a hard classifier and stalls when no separator exists."])}const p=S[e.index],l=r(),h=n(),u=p.dataset==="line"?null:Le(h,l),d=Yt(h),f=Et.find(m=>m.id===p.dataset),g=e.locked;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Duel ${e.index+1} / ${S.length} · ${v(f.title)}</p>
          <h1 class="page-title">${v(p.title)}</h1>
          <p class="muted">${v(p.prompt)}</p>
        </div>
        <div>
          ${K(e.index+(g?1:0),S.length)}
          <p class="faint">Score ${e.score}</p>
        </div>
      </div>
      <div class="sim-grid">
        <section class="panel">
          ${ae({points:l,grid:d,label:`${e.model} overlay on ${p.dataset}`})}
          <div class="legend">
            <span><i class="swatch" style="background:#3ecfb2"></i>Class 0 / low</span>
            <span><i class="swatch" style="background:#ff7a59"></i>Class 1 / high</span>
            <span><i class="swatch" style="background:#f0b429"></i>Heat = model output</span>
          </div>
          <p class="faint">${u==null?"Continuous target — read the plane, not accuracy.":`${Te.find(m=>m.id===e.model).name} accuracy ${(u*100).toFixed(0)}%`}</p>
        </section>
        <section class="panel">
          <p class="eyebrow">Overlay</p>
          <div class="choice-grid" role="group" aria-label="Overlay model">
            ${Te.map(m=>`
              <button class="choice" type="button" data-model="${m.id}" aria-pressed="${e.model===m.id}">
                <strong>${v(m.name)}</strong>
                <div class="faint">${v(m.blurb)}</div>
              </button>`).join("")}
          </div>
          ${p.type==="fit"?`
            <div class="control">
              <label for="clf-lr">Learning rate (${e.lr.toFixed(2)})</label>
              <input id="clf-lr" data-slider="lr" type="range" min="0.05" max="1" step="0.05" value="${e.lr}" ${g?"disabled":""}/>
            </div>
            <div class="control">
              <label for="clf-ep">Epochs (${e.epochs})</label>
              <input id="clf-ep" data-slider="epochs" type="range" min="20" max="400" step="20" value="${e.epochs}" ${g?"disabled":""}/>
            </div>
            <p class="faint">Target ≥ ${(p.targetAcc*100).toFixed(0)}% with logistic. Train by locking the current overlay.</p>`:de(p)?'<p class="faint" style="margin-top:12px">Your answer is the overlay model highlighted above. Switch it, watch the heat, then lock.</p>':`
            <p class="eyebrow" style="margin-top:14px">Your answer</p>
            <div class="choice-grid" role="group" aria-label="Answer">
              ${p.options.map(m=>`
                <button class="choice" type="button" data-pick="${m.id}" aria-pressed="${e.pick===m.id}" ${g?"disabled":""}>
                  <strong>${v(m.name)}</strong>
                  <div class="faint">${v(m.blurb||"")}</div>
                </button>`).join("")}
            </div>`}
          ${e.hint&&!g?`<p class="faint" role="status">${v(e.hint)}</p>`:""}
          ${g?`<div class="feedback ${g.points>=2?"good":g.points===1?"ok":"bad"}" role="status"><p><strong>${v(g.label)}.</strong> ${v(p.learned)}</p></div>`:""}
          <div class="actions">
            ${g?`<button class="btn btn-primary" data-action="next" type="button">${e.index===S.length-1?"Recap":"Next duel"}</button>`:'<button class="btn btn-primary" data-action="lock" type="button">Lock in</button>'}
          </div>
        </section>
      </div>
    `}function b(p){const l=(h,u,d)=>C(t,h,u,d,p);l("click","[data-action=start], [data-action=replay]",(h,u)=>{u.getAttribute("data-action")==="replay"&&(e.index=0,e.score=0,e.recap=[]),e.phase="play",e.locked=null,e.pick=null,e.hint="",e.model=S[0].model||"logistic",o()}),l("click","[data-model]",(h,u)=>{e.locked||(e.model=u.getAttribute("data-model"),de(S[e.index])&&(e.pick=e.model),e.hint="",o())}),l("click","[data-pick]",(h,u)=>{e.locked||(e.pick=u.getAttribute("data-pick"),o())}),l("input","[data-slider=lr]",(h,u)=>{e.lr=Number(u.value);const d=t.querySelector("label[for=clf-lr]");d&&(d.textContent=`Learning rate (${e.lr.toFixed(2)})`)}),l("input","[data-slider=epochs]",(h,u)=>{e.epochs=Number(u.value);const d=t.querySelector("label[for=clf-ep]");d&&(d.textContent=`Epochs (${e.epochs})`)}),l("change","[data-slider]",()=>o()),l("click","[data-action=lock]",()=>{const h=S[e.index];if(h.type==="fit"){const u=Le(n(),r());e.locked=Be(h,u)}else{const u=Kt(h,{pick:e.pick,model:e.model});if(!u){e.hint="Choose an answer first, then lock.",o();return}e.pick=u,e.locked=Be(h,u)}e.hint="",e.score+=e.locked.points,e.recap.push(h.learned),o()}),l("click","[data-action=next]",()=>{e.index>=S.length-1?e.phase="recap":(e.index+=1,e.locked=null,e.pick=null,e.hint="",e.model=S[e.index].model||e.model),o()})}Je.teardown=()=>s.abort(),o()}function Zt(t,i,s,a,e,r){return`
    <section class="recap">
      <p class="eyebrow">What you learned</p>
      <h2>${t}</h2>
      <p>Score <strong>${i}</strong> / ${s} · ${"★".repeat(a)}${"☆".repeat(5-a)}</p>
      <ul class="learn-list">
        ${[...new Set([...e,...r])].map(n=>`<li>${v(n)}</li>`).join("")}
      </ul>
      <div class="actions">
        <a class="btn btn-primary" href="#/">Back to lobby</a>
        <button class="btn" data-action="replay" type="button">Replay</button>
      </div>
    </section>
  `}const Jt=[{id:"xor",title:"XOR clusters",blurb:"Needs a nonlinear hidden layer."},{id:"moons",title:"Two moons",blurb:"A curved decision surface."},{id:"circles",title:"Concentric circles",blurb:"Radial pattern, linear nets fail."}],R=[{id:"xor",dataset:"xor",title:"Crack XOR",prompt:"Build a net that reaches ≥ 85% accuracy. A linear (no-hidden) model cannot.",targetAcc:.85,requireHidden:!0,learned:"XOR is not linearly separable. One nonlinear hidden layer with enough width folds the space."},{id:"circles",dataset:"circles",title:"Nest the circles",prompt:"Separate inner vs outer rings at ≥ 85% accuracy.",targetAcc:.85,requireHidden:!0,learned:"A linear score is a half-plane. Circles need a curved, nonlinear surface."},{id:"moons",dataset:"moons",title:"Unhook the moons",prompt:"Fit the two interlocking moons at ≥ 88% accuracy.",targetAcc:.88,requireHidden:!0,learned:"Capacity (width × depth) plus a nonlinearity is what bends the 0.5 contour around the crescent."},{id:"linear-act",type:"pick",dataset:"xor",title:"Linear activations collapse",prompt:"What happens if every hidden layer uses a linear activation?",options:[{id:"collapse",name:"The whole net is still one linear map — XOR stays unsolved",blurb:"Composition of linear maps is linear."},{id:"deeper",name:"More linear layers always beat a perceptron on XOR",blurb:"Depth without nonlinearity adds no new functions."},{id:"relu-only",name:"Only ReLU can represent XOR; tanh cannot",blurb:"Any nonlinearity can, given width."}],best:"collapse",learned:"Stacking linear layers is still a linear classifier. The S-curve / hinge is the whole trick."}];function Qt(t,i=80,s=1){return t==="moons"?Wt(i,s):t==="circles"?Nt(i,s):me(i,s)}function ea(t){const i=Math.max(t(),1e-9),s=t();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*s)}function Ce({hidden:t=1,width:i=4,activation:s="relu",seed:a=1}={}){const e=F(a),r=[2];for(let o=0;o<t;o+=1)r.push(i);r.push(1);const n=[];for(let o=0;o<r.length-1;o+=1){const c=r[o],b=r[o+1],l=o===r.length-2?"sigmoid":s,h=Math.sqrt(l==="relu"?2/c:1/c),u=Array.from({length:b},()=>Array.from({length:c},()=>ea(e)*h)),d=Array.from({length:b},()=>l==="relu"?.08:0);n.push({W:u,b:d,act:l})}return{layers:n,hidden:t,width:i,activation:s}}function ve(t,i){let s=i;const a=[s],e=[];for(const r of t.layers){const n=r.W.map((o,c)=>{let b=r.b[c];for(let p=0;p<o.length;p+=1)b+=o[p]*s[p];return b});e.push(n),s=n.map(o=>Ke(r.act,o)),a.push(s)}return{as:a,zs:e,output:s[0]}}function ta(t,i,s){const{as:a,zs:e}=ve(t,i);let r=[a.at(-1)[0]-s];const n=Array(t.layers.length),o=Array(t.layers.length);for(let c=t.layers.length-1;c>=0;c-=1){const b=t.layers[c],p=a[c];if(n[c]=r.map(d=>p.map(f=>d*f)),o[c]=r.slice(),c===0)break;const l=t.layers[c-1],h=e[c-1],u=[];for(let d=0;d<l.W.length;d+=1){let f=0;for(let g=0;g<r.length;g+=1)f+=b.W[g][d]*r[g];u.push(f*Ze(l.act,h[d]))}r=u}return{dW:n,db:o,output:a.at(-1)[0]}}function aa(t,i,{lr:s=.3,epochs:a=200}={}){const e=F(11);for(let r=0;r<a;r+=1){const n=i.map((o,c)=>c).sort(()=>e()-.5);for(const o of n){const c=i[o],b=ta(t,[c.x,c.y],c.label);for(let p=0;p<t.layers.length;p+=1){const l=t.layers[p];for(let h=0;h<l.W.length;h+=1){l.b[h]-=s*b.db[p][h];for(let u=0;u<l.W[h].length;u+=1)l.W[h][u]-=s*b.dW[p][h][u]}}}}return t}function Qe(t,i,s){return ve(t,[i,s]).output}function Ge(t,i){if(!i.length)return 0;let s=0;for(const a of i)(Qe(t,a.x,a.y)>=.5?1:0)===a.label&&(s+=1);return s/i.length}function ia(t,i,s){const{as:a,zs:e,output:r}=ve(t,[i,s]);return{output:r,layers:a.map((n,o)=>({a:n,z:o===0?n:e[o-1],name:o===0?"input":o===a.length-1?"output":`hidden ${o}`}))}}function sa(t,{lo:i=-2.4,hi:s=2.4,n:a=32}={}){const e=[],r=(s-i)/a;for(let n=0;n<a;n+=1)for(let o=0;o<a;o+=1){const c=i+(o+.5)*r,b=i+(n+.5)*r;e.push({x:c,y:b,v:Qe(t,c,b)})}return{cells:e,lo:i,hi:s,n:a,step:r}}function Fe(t,i){if(t.type==="pick")return i===t.best||(i==null?void 0:i.choice)===t.best?{points:3,label:"Best pick"}:{points:0,label:"Not the lesson"};const s=i.hidden??0,a=i.acc??0;return t.requireHidden&&s<1?{points:0,label:"A linear net cannot bend XOR / rings / moons"}:t.activation&&i.activation==="linear"?{points:0,label:"Linear hidden units collapse to a perceptron"}:a>=t.targetAcc?{points:3,label:"Surface looks right"}:a>=t.targetAcc*.8?{points:1,label:"Getting there — train longer or widen"}:{points:0,label:"Accuracy still below the bar"}}const Re=R.length*3;function et(t){let i=!1;const s=new AbortController,a={},e={phase:"intro",index:0,hidden:1,width:6,activation:"relu",lr:.35,epochs:500,net:null,locked:null,pick:null,score:0,recap:[],probe:{x:.8,y:-.6}};function r(){const l=R[e.index].dataset;return a[l]||(a[l]=Qt(l,90,2)),a[l]}function n(){return e.net||(e.net=Ce({hidden:e.hidden,width:e.width,activation:e.activation,seed:7})),e.net}function o(){e.net=Ce({hidden:e.hidden,width:e.width,activation:e.activation,seed:7+e.index})}function c(){T(t,G({title:"MLP Lab",body:b()})),i||(p(s.signal),i=!0)}function b(){if(e.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 5 · 4 capacity trials</p>
          <h1 class="page-title">MLP Lab</h1>
          <p class="lede">A multi-layer perceptron is just stacked linear maps with a nonlinearity in between. Change depth, width, and activation, train, and watch the 0.5 contour fold around XOR, moons, and rings.</p>
        </section>
        <div class="scenario">
          <article class="brief">
            <h2>How to play</h2>
            <ol>
              <li>Pick hidden layers (0–2), width, and ReLU / sigmoid / tanh / linear.</li>
              <li>Train. The heat is P(class = 1). The probe point shows a forward pass.</li>
              <li>Lock when accuracy clears the challenge — or answer the linear-activation brief.</li>
            </ol>
            <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Open the lab</button></div>
          </article>
          <aside class="panel">
            <p class="eyebrow">Capacity vs shape</p>
            <p>Zero hidden layers = logistic / perceptron. Linear hidden activations collapse back to that. Width and ReLU/tanh are how XOR becomes easy.</p>
          </aside>
        </div>
      `;if(e.phase==="recap"){const w=W(e.score/Re);return O("mlp",{score:e.score,bestScore:e.score,stars:w,completed:!0,recap:e.recap}),`
        <section class="recap">
          <p class="eyebrow">What you learned</p>
          <h2>Nonlinearity is the whole trick</h2>
          <p>Score <strong>${e.score}</strong> / ${Re} · ${"★".repeat(w)}${"☆".repeat(5-w)}</p>
          <ul class="learn-list">
            ${[...new Set(e.recap)].map(k=>`<li>${v(k)}</li>`).join("")}
            <li>Width × depth is capacity. Without a bend in the activation, extra layers do not add new functions.</li>
          </ul>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Back to lobby</a>
            <button class="btn" data-action="replay" type="button">Replay lab</button>
          </div>
        </section>
      `}const l=R[e.index],h=n(),u=r(),d=Ge(h,u),f=sa(h),g=ia(h,e.probe.x,e.probe.y),m=Jt.find(w=>w.id===l.dataset),y=e.locked;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Trial ${e.index+1} / ${R.length} · ${v(m.title)}</p>
          <h1 class="page-title">${v(l.title)}</h1>
          <p class="muted">${v(l.prompt)}</p>
        </div>
        <div>
          ${K(e.index+(y?1:0),R.length)}
          <p class="faint">Score ${e.score} · acc ${(d*100).toFixed(0)}%</p>
        </div>
      </div>
      <div class="sim-grid">
        <section class="panel">
          ${ae({points:u,grid:f,cursor:e.probe,label:"MLP decision surface"})}
          <p class="faint">Forward probe (${e.probe.x.toFixed(1)}, ${e.probe.y.toFixed(1)}) → ŷ = ${g.output.toFixed(3)}</p>
          <div class="net-trace">
            ${g.layers.map(w=>`
              <div class="trace-row">
                <span class="chip">${v(w.name)}</span>
                <span class="faint">${w.a.map(k=>k.toFixed(2)).join(" · ")}</span>
              </div>`).join("")}
          </div>
        </section>
        <section class="panel">
          <div class="control">
            <label for="mlp-h">Hidden layers (${e.hidden})</label>
            <input id="mlp-h" data-arch="hidden" type="range" min="0" max="2" step="1" value="${e.hidden}" ${y?"disabled":""}/>
          </div>
          <div class="control">
            <label for="mlp-w">Width (${e.width})</label>
            <input id="mlp-w" data-arch="width" type="range" min="1" max="8" step="1" value="${e.width}" ${y?"disabled":""}/>
          </div>
          <div class="choice-grid" role="group" aria-label="Activation">
            ${["relu","tanh","sigmoid","linear"].map(w=>`
              <button class="choice" type="button" data-act="${w}" aria-pressed="${e.activation===w}" ${y?"disabled":""}>${w}</button>`).join("")}
          </div>
          <div class="control">
            <label for="mlp-lr">Learning rate (${e.lr.toFixed(2)})</label>
            <input id="mlp-lr" data-knob="lr" type="range" min="0.05" max="0.8" step="0.05" value="${e.lr}" ${y?"disabled":""}/>
          </div>
          ${l.type==="pick"?`<div class="choice-grid" style="margin-top:12px">${l.options.map(w=>`
                <button class="choice" type="button" data-pick="${w.id}" aria-pressed="${e.pick===w.id}" ${y?"disabled":""}>
                  <strong>${v(w.name)}</strong>
                  <div class="faint">${v(w.blurb||"")}</div>
                </button>`).join("")}</div>`:`<p class="faint">Target ≥ ${(l.targetAcc*100).toFixed(0)}%. Train, then lock.</p>`}
          ${y?`<div class="feedback ${y.points>=2?"good":y.points===1?"ok":"bad"}" role="status"><p><strong>${v(y.label)}.</strong> ${v(l.learned)}</p></div>`:""}
          <div class="actions">
            ${y?`<button class="btn btn-primary" data-action="next" type="button">${e.index===R.length-1?"Recap":"Next trial"}</button>`:`${l.type==="pick"?"":`<button class="btn" data-action="train" type="button">Train ${e.epochs} epochs</button>`}
                   <button class="btn btn-primary" data-action="lock" type="button">Lock in</button>`}
          </div>
        </section>
      </div>
    `}function p(l){const h=(u,d,f)=>C(t,u,d,f,l);h("click","[data-action=start], [data-action=replay]",(u,d)=>{d.getAttribute("data-action")==="replay"&&(e.index=0,e.score=0,e.recap=[]),e.phase="play",e.locked=null,e.pick=null,e.hidden=1,e.width=6,o(),c()}),h("input","[data-arch]",(u,d)=>{if(e.locked)return;const f=d.getAttribute("data-arch");e[f]=Number(d.value),o(),c()}),h("input","[data-knob=lr]",(u,d)=>{e.lr=Number(d.value);const f=t.querySelector("label[for=mlp-lr]");f&&(f.textContent=`Learning rate (${e.lr.toFixed(2)})`)}),h("click","[data-act]",(u,d)=>{e.locked||(e.activation=d.getAttribute("data-act"),o(),c())}),h("click","[data-pick]",(u,d)=>{e.locked||(e.pick=d.getAttribute("data-pick"),c())}),h("click","[data-action=train]",()=>{aa(n(),r(),{lr:e.lr,epochs:e.epochs}),c()}),h("click","[data-action=lock]",()=>{const u=R[e.index];if(u.type==="pick"){if(!e.pick)return;e.locked=Fe(u,e.pick)}else{const d=Ge(n(),r());e.locked=Fe(u,{hidden:e.hidden,width:e.width,activation:e.activation,acc:d})}e.score+=e.locked.points,e.recap.push(u.learned),c()}),h("click","[data-action=next]",()=>{e.index>=R.length-1?e.phase="recap":(e.index+=1,e.locked=null,e.pick=null,o()),c()})}et.teardown=()=>s.abort(),c()}const Q={bowl:{id:"bowl",title:"Nice bowl",blurb:"f = x² + 2y². Well-conditioned; a moderate rate just works.",start:{x:1.2,y:.9},f:(t,i)=>t*t+2*i*i,grad:(t,i)=>({x:2*t,y:4*i}),bounds:{lo:-2.2,hi:2.2}},valley:{id:"valley",title:"Narrow valley",blurb:"f = 0.08x² + 5y². Tiny y-steps explode unless the rate is small or you add momentum.",start:{x:1.4,y:.55},f:(t,i)=>.08*t*t+5*i*i,grad:(t,i)=>({x:.16*t,y:10*i}),bounds:{lo:-2.4,hi:2.4}},banana:{id:"banana",title:"Bent banana",blurb:"A Rosenbrock-style valley. Too-large steps jump the canyon; too-small steps crawl the floor.",start:{x:-.6,y:.8},f:(t,i)=>(1-t)**2+40*(i-t*t)**2,grad:(t,i)=>{const s=i-t*t;return{x:-2*(1-t)-160*s*t,y:80*s}},bounds:{lo:-2.2,hi:2.2}}},B=[{id:"bowl-race",surface:"bowl",title:"Reach the floor",prompt:"On the bowl, get loss below 0.05 in at most 50 steps. Moderate learning rate; no need for momentum.",targetLoss:.05,maxSteps:50,learned:"A well-conditioned bowl is a textbook (1 − ηλ) contraction. Too big η flips the sign and explodes."},{id:"too-high",type:"pick",surface:"bowl",title:"When steps explode",prompt:"You set η = 2.4 on x² + 2y². What happens to the iterates?",options:[{id:"diverged",name:"They diverge — each step overshoots and grows",blurb:"|1 − ηλ| > 1."},{id:"crawling",name:"They crawl toward zero, just slowly",blurb:"That is a tiny η."},{id:"converged",name:"They still converge, because bowls are convex",blurb:"Convexity is not a free pass on step size."}],best:"diverged",learned:"For a quadratic, the update is x ← (1 − ηλ)x. If |1 − ηλ| > 1 the sequence explodes. That is exploding step size, not vanishing gradients."},{id:"too-low",type:"pick",surface:"bowl",title:"When steps vanish",prompt:"η = 0.002 for 25 steps from (1.2, 0.9). What is the honest diagnosis?",options:[{id:"crawling",name:"Crawling — each step is a tiny fraction of the remaining error",blurb:"Vanishing step size from a timid η."},{id:"diverged",name:"Diverged — loss is already infinite",blurb:"Tiny η is stable, just slow."},{id:"momentum",name:"Only momentum can move on a convex bowl",blurb:"Plain GD works; it is just slow."}],best:"crawling",learned:"Vanishing step size here is not a sigmoid derivative — it is η‖∇f‖ being tiny. Same symptom, different cause."},{id:"valley-run",surface:"valley",title:"Survive the ravine",prompt:"On the narrow valley, reach loss < 0.08 in 80 steps. A little momentum usually helps.",targetLoss:.08,maxSteps:80,learned:"Ill-conditioned bowls need small η on the sharp axis. Momentum averages gradients so you can keep moving along the long floor."},{id:"step-size",type:"pick",surface:"banana",title:"Name the failure",prompt:"Loss blows up: exploding step size. Loss barely budges: vanishing step size. Which knob is the first to check?",options:[{id:"lr",name:"Learning rate (and maybe momentum) relative to curvature",blurb:"η × Hessian eigenvalues."},{id:"width",name:"Hidden-layer width of the optimizer",blurb:"GD has no hidden layer."},{id:"labels",name:"Whether the labels are 0/1",blurb:"This playground is an unlabeled surface."}],best:"lr",learned:"Step length ≈ η‖∇f‖. Huge η explodes; tiny η crawls. Momentum rescales that story on ravines."}];function na(t,{lr:i=.1,momentum:s=0,steps:a=40,start:e}={}){const r=Q[t],n=e||r.start;let o=n.x,c=n.y,b=0,p=0;const l=[];for(let h=0;h<=a;h+=1){const u=r.f(o,c),d=r.grad(o,c);if(l.push({x:o,y:c,loss:u,gx:d.x,gy:d.y}),!Number.isFinite(u)||Math.abs(o)>50||Math.abs(c)>50)break;b=s*b-i*d.x,p=s*p-i*d.y,o+=b,c+=p}return{surfaceId:t,lr:i,momentum:s,path:l,start:n}}function tt(t){const i=t.path.map(r=>r.loss),s=i[0],a=i.at(-1),e=Math.max(...i.filter(r=>Number.isFinite(r)));return!Number.isFinite(a)||e>Math.max(8,s*6)||Math.abs(t.path.at(-1).x)>20?"diverged":a<.05?"converged":a>s*.55?"crawling":"progressing"}function je(t,i){if(t.type==="pick")return(typeof i=="string"?i:i==null?void 0:i.choice)===t.best?{points:3,label:"Best pick"}:{points:0,label:"Not the lesson"};const s=i,e=s.path.filter((n,o)=>o<=t.maxSteps).some(n=>Number.isFinite(n.loss)&&n.loss<=t.targetLoss),r=tt(s);return r==="diverged"?{points:0,label:"Diverged — shrink the learning rate"}:e?{points:3,label:"Reached the floor in budget"}:r==="crawling"?{points:1,label:"Crawling — raise η a bit"}:{points:1,label:"Progress, but still above the loss bar"}}function oa(t,{n:i=40}={}){const s=Q[t],{lo:a,hi:e}=s.bounds,r=(e-a)/i,n=[];let o=1/0,c=-1/0;for(let b=0;b<i;b+=1)for(let p=0;p<i;p+=1){const l=a+(p+.5)*r,h=a+(b+.5)*r,u=s.f(l,h);o=Math.min(o,u),c=Math.max(c,u),n.push({x:l,y:h,z:u})}return{cells:n,lo:a,hi:e,n:i,step:r,min:o,max:c}}const Oe=B.length*3;function at(t){let i=!1;const s=new AbortController;let a=0;const e={phase:"intro",index:0,lr:.15,momentum:0,steps:40,frame:0,playing:!1,run:null,locked:null,pick:null,score:0,recap:[]};function r(){return B[e.index].surface}function n(){const d=B[e.index].maxSteps||e.steps;e.run=na(r(),{lr:e.lr,momentum:e.momentum,steps:d,start:Q[r()].start}),e.frame=0,e.playing=!1}function o(){e.playing=!1,a&&cancelAnimationFrame(a),a=0}function c(){if(!(!e.playing||!e.run)){if(e.frame=Math.min(e.frame+1,e.run.path.length-1),b(),e.frame>=e.run.path.length-1){o();return}a=requestAnimationFrame(c)}}function b(){const u=t.querySelector("[data-contour]"),d=t.querySelector("[data-gd-stats]"),f=t.querySelector("[data-gd-diag]");if(!u||!e.run)return;const g=oa(r()),m=e.run.path.slice(0,e.frame+1);u.innerHTML=ae({grid:{...g},path:m,lo:g.lo,hi:g.hi,label:"Loss surface and descent path"});const y=m.at(-1);d&&y&&(d.textContent=`step ${e.frame} · x ${y.x.toFixed(2)} · y ${y.y.toFixed(2)} · loss ${y.loss.toFixed(4)}`),f&&(f.textContent=`Diagnosis: ${tt({...e.run,path:m})}`)}function p(){T(t,G({title:"Gradient Descent Playground",body:l()})),i||(h(s.signal),i=!0),e.phase==="play"&&b()}function l(){if(e.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 6 · 5 step-size trials</p>
          <h1 class="page-title">Gradient Descent Playground</h1>
          <p class="lede">Pick a learning rate (and optional momentum). Watch the amber path on the contour. Too large: the iterate explodes. Too small: it crawls. Just right: the floor in a few dozen steps.</p>
          <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Drop into the bowl</button></div>
        </section>
      `;if(e.phase==="recap"){const g=W(e.score/Oe);return O("descent",{score:e.score,bestScore:e.score,stars:g,completed:!0,recap:e.recap}),`
        <section class="recap">
          <p class="eyebrow">What you learned</p>
          <h2>Step size is a hyperparameter with a failure mode</h2>
          <p>Score <strong>${e.score}</strong> / ${Oe} · ${"★".repeat(g)}${"☆".repeat(5-g)}</p>
          <ul class="learn-list">
            ${[...new Set(e.recap)].map(m=>`<li>${v(m)}</li>`).join("")}
            <li>Exploding step size: |1 − ηλ| &gt; 1. Vanishing step size: η‖∇f‖ is tiny. Same family of bugs as exploding / vanishing gradients, without a network.</li>
          </ul>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Back to lobby</a>
            <button class="btn" data-action="replay" type="button">Replay</button>
          </div>
        </section>
      `}const u=B[e.index],d=Q[r()],f=e.locked;return e.run||n(),`
      <div class="game-head">
        <div>
          <p class="eyebrow">Trial ${e.index+1} / ${B.length} · ${v(d.title)}</p>
          <h1 class="page-title">${v(u.title)}</h1>
          <p class="muted">${v(u.prompt)}</p>
        </div>
        <div>
          ${K(e.index+(f?1:0),B.length)}
          <p class="faint">Score ${e.score}</p>
        </div>
      </div>
      <div class="sim-grid">
        <section class="panel">
          <div data-contour></div>
          <p class="faint" data-gd-stats>step 0</p>
          <p class="faint" data-gd-diag></p>
        </section>
        <section class="panel">
          <p class="muted">${v(d.blurb)}</p>
          <div class="control">
            <label for="gd-lr">Learning rate η (${e.lr.toFixed(3)})</label>
            <input id="gd-lr" data-knob="lr" type="range" min="0.001" max="2.5" step="0.001" value="${e.lr}" ${f?"disabled":""}/>
          </div>
          <div class="control">
            <label for="gd-m">Momentum (${e.momentum.toFixed(2)})</label>
            <input id="gd-m" data-knob="momentum" type="range" min="0" max="0.95" step="0.05" value="${e.momentum}" ${f?"disabled":""}/>
          </div>
          ${u.type==="pick"?`<div class="choice-grid">${u.options.map(g=>`
                <button class="choice" type="button" data-pick="${g.id}" aria-pressed="${e.pick===g.id}" ${f?"disabled":""}>
                  <strong>${v(g.name)}</strong>
                  <div class="faint">${v(g.blurb||"")}</div>
                </button>`).join("")}</div>`:`<p class="faint">Target loss ≤ ${u.targetLoss} within ${u.maxSteps} steps.</p>`}
          ${f?`<div class="feedback ${f.points>=2?"good":f.points===1?"ok":"bad"}" role="status"><p><strong>${v(f.label)}.</strong> ${v(u.learned)}</p></div>`:""}
          <div class="actions">
            ${f?`<button class="btn btn-primary" data-action="next" type="button">${e.index===B.length-1?"Recap":"Next trial"}</button>`:`<button class="btn" data-action="reset-path" type="button">Recompute path</button>
                   <button class="btn" data-action="step" type="button">Step</button>
                   <button class="btn" data-action="play" type="button">${e.playing?"Pause":"Play"}</button>
                   <button class="btn btn-primary" data-action="lock" type="button">Lock in</button>`}
          </div>
        </section>
      </div>
    `}function h(u){const d=(f,g,m)=>C(t,f,g,m,u);d("click","[data-action=start], [data-action=replay]",(f,g)=>{o(),g.getAttribute("data-action")==="replay"&&(e.index=0,e.score=0,e.recap=[],e.lr=.15,e.momentum=0),e.phase="play",e.locked=null,e.pick=null,n(),p()}),d("input","[data-knob]",(f,g)=>{if(e.locked)return;const m=g.getAttribute("data-knob");e[m]=Number(g.value);const y=t.querySelector("label[for=gd-lr]"),w=t.querySelector("label[for=gd-m]");y&&(y.textContent=`Learning rate η (${e.lr.toFixed(3)})`),w&&(w.textContent=`Momentum (${e.momentum.toFixed(2)})`)}),d("change","[data-knob]",()=>{e.locked||(o(),n(),b())}),d("click","[data-action=reset-path]",()=>{o(),n(),b()}),d("click","[data-action=step]",()=>{e.run||n(),o(),e.frame=Math.min(e.frame+1,e.run.path.length-1),b()}),d("click","[data-action=play]",()=>{if(e.run||n(),e.playing){o();const g=t.querySelector("[data-action=play]");g&&(g.textContent="Play");return}e.frame>=e.run.path.length-1&&(e.frame=0),e.playing=!0;const f=t.querySelector("[data-action=play]");f&&(f.textContent="Pause"),c()}),d("click","[data-pick]",(f,g)=>{e.locked||(e.pick=g.getAttribute("data-pick"),p())}),d("click","[data-action=lock]",()=>{const f=B[e.index];if(f.type==="pick"){if(!e.pick)return;e.locked=je(f,e.pick)}else e.run||n(),e.locked=je(f,e.run);o(),e.score+=e.locked.points,e.recap.push(f.learned),p()}),d("click","[data-action=next]",()=>{o(),e.index>=B.length-1?e.phase="recap":(e.index+=1,e.locked=null,e.pick=null,B[e.index].id==="valley-run"&&(e.lr=.08,e.momentum=.6),n()),p()})}at.teardown=()=>{o(),s.abort()},p()}function We(t,i,s){return{W:t.map(a=>a.slice()),b:i.slice(),act:s}}function ee(){return{layers:[We([[.45,-.25],[.3,.55]],[.1,-.15],"sigmoid"),We([[.6,-.35]],[.05],"sigmoid")]}}function it(t,i){let s=i.slice();const a=[s.slice()],e=[];for(const o of t.layers){const c=o.W.map((b,p)=>{let l=o.b[p];for(let h=0;h<b.length;h+=1)l+=b[h]*s[h];return l});e.push(c),s=c.map(b=>Ke(o.act,b)),a.push(s.slice())}const r=s[0];return{activations:a,zs:e,output:r,loss:o=>{const c=Math.min(.9999999,Math.max(1e-7,r));return-(o*Math.log(c)+(1-o)*Math.log(1-c))}}}function st(t,i){return it(t,i)}function we(t,i,s){const{activations:a,zs:e,output:r}=it(t,i);let n=[r-s];const o=Array(t.layers.length),c=Array(t.layers.length);for(let b=t.layers.length-1;b>=0;b-=1){const p=t.layers[b],l=a[b];if(o[b]=n.map(f=>l.map(g=>f*g)),c[b]=n.slice(),b===0)break;const h=t.layers[b-1],u=e[b-1],d=[];for(let f=0;f<h.W.length;f+=1){let g=0;for(let m=0;m<n.length;m+=1)g+=p.W[m][f]*n[m];d.push(g*Ze(h.act,u[f]))}n=d}return{dW:o,db:c,output:r}}function ra(t){let i=0;for(const s of t)for(const a of s)i+=a*a;return Math.sqrt(i)}function la({depth:t=5,width:i=2,act:s="sigmoid",scale:a=.25,seed:e=2}={}){const r=F(e),n=Array.from({length:t+1},(p,l)=>l===0||l===t?l===0?2:1:i),o=[];for(let p=0;p<n.length-1;p+=1){const l=n[p],h=n[p+1],u=Array.from({length:h},()=>Array.from({length:l},()=>(r()*2-1)*a)),d=Array(h).fill(0);o.push({W:u,b:d,act:p===n.length-2?"sigmoid":s})}return we({layers:o},[.7,-.2],1).dW.map(p=>ra(p))}function ca(t,i){let s={layer:0,i:0,j:0,mag:-1};for(let a=0;a<i.dW.length;a+=1)for(let e=0;e<i.dW[a].length;e+=1)for(let r=0;r<i.dW[a][e].length;r+=1){const n=Math.abs(i.dW[a][e][r]);n>s.mag&&(s={layer:a,i:e,j:r,mag:n})}return s}const nt=[.8,-.4],ot=1;function da(){const t=ee(),i=we(t,nt,ot),s=ca(t,i);return`L${s.layer+1} w[${s.i},${s.j}]`}const E=[{id:"bigger-update",title:"Which weight moves more?",prompt:`Forward x = [${nt.join(", ")}], target y = ${ot} on the 2→2→1 demo net. Which weight has the largest |∂L/∂w|?`,best:da(),options:()=>{const t=ee(),i=[];for(let s=0;s<t.layers.length;s+=1)for(let a=0;a<t.layers[s].W.length;a+=1)for(let e=0;e<t.layers[s].W[a].length;e+=1)i.push(`L${s+1} w[${a},${e}]`);return i},learned:"The gradient w.r.t. a weight is (upstream delta) × (incoming activation). Large activation × large delta wins."},{id:"vanish",type:"pick",title:"Vanishing gradient",prompt:"A 5-layer sigmoid net with small weights: |grad| at the first layer is a fraction of the last. What is going on?",options:[{id:"vanish",name:"Vanishing gradients — each sigmoid derivative ≤ 0.25 multiplies the signal away",blurb:"Early weights barely move."},{id:"explode",name:"Exploding gradients — small weights always blow up",blurb:"Small weights shrink, they do not explode."},{id:"lr",name:"The learning rate is the only possible cause",blurb:"η scales the update, not the relative layer norms."}],best:"vanish",learned:"σ′(z) ≤ 1/4. Chain five of those with |w| < 1 and the first layer's gradient evaporates."},{id:"forward-guess",type:"pick",title:"Read the forward pass",prompt:"After the forward pass on the demo net with x = [0.5, −0.2], is the output above or below 0.5?",options:[{id:"above",name:"Above 0.5 (leaning class 1)"},{id:"below",name:"Below 0.5 (leaning class 0)"}],best:st(ee(),[.5,-.2]).output>=.5?"above":"below",learned:"The forward pass is just affine → activation, stacked. The number you see is already the model's current belief."},{id:"loss-drop",type:"pick",title:"One update",prompt:"After one gradient step with a moderate η on this labeled example, what should happen to the loss?",options:[{id:"down",name:"It should drop — we stepped opposite the gradient",blurb:"Locally, −η∇L decreases L."},{id:"up",name:"It must rise because sigmoid saturates",blurb:"Saturation slows steps; it does not invert them."},{id:"same",name:"Loss is invariant to weight updates",blurb:"Then we would not train."}],best:"down",learned:"Gradient descent is locally the direction of steepest decrease. A sane η lowers this example's loss."},{id:"delta-flow",type:"pick",title:"How the error flows",prompt:"During backprop, the output delta (a − y) is multiplied by each incoming activation to get ∂L/∂w. If an activation is ~0, that weight's update is…",options:[{id:"tiny",name:"Tiny — dead / off units do not train",blurb:"δ · a ≈ 0."},{id:"huge",name:"Huge — zeros explode the chain rule",blurb:"Zero kills the product."},{id:"bias",name:"Equal to the bias gradient only",blurb:"Bias ignores a, weights do not."}],best:"tiny",learned:"∂L/∂w_ij = δ_i a_j. No activation, no credit. That is why ReLU can 'die' and why we watch activations."}];function pa(t,i){const s=typeof t.best=="function"?t.best():t.best,a=typeof i=="string"?i:i==null?void 0:i.choice;return ge(a,s,t.acceptable||[])}function ua(t,i,s){const a=st(t,i),e=we(t,i,s),r=[];return r.push({kind:"input",title:"Input",detail:`x = [${i.map(n=>n.toFixed(2)).join(", ")}]`}),a.activations.forEach((n,o)=>{if(o===0)return;const c=o===a.activations.length-1?"output":`hidden ${o}`;r.push({kind:"forward",title:`Forward · ${c}`,detail:`a = [${n.map(b=>b.toFixed(3)).join(", ")}]`,activations:n})}),r.push({kind:"loss",title:"Loss",detail:`L = ${a.loss(s).toFixed(4)}  (target y = ${s}, ŷ = ${a.output.toFixed(3)})`}),e.dW.forEach((n,o)=>{r.push({kind:"backward",title:`Backward · layer ${o+1} weights`,detail:n.map(c=>c.map(b=>b.toFixed(3)).join(", ")).join(" | "),dW:n,db:e.db[o]})}),{frames:r,fwd:a,back:e}}const Ne=E.length*3,ha=[.8,-.4],ba=1;function fa(t,i){const e=[2,...t.layers.map(c=>c.W.length)],r=e.map((c,b)=>70+b*500/Math.max(1,e.length-1));let n="",o="";for(let c=0;c<t.layers.length;c+=1){const b=t.layers[c];for(let p=0;p<b.W.length;p+=1)for(let l=0;l<b.W[p].length;l+=1){const h=r[c],u=r[c+1],d=(l+1)/(e[c]+1)*240,f=(p+1)/(e[c+1]+1)*240,g=Math.min(1,Math.abs(b.W[p][l])*1.4);n+=`<line x1="${h}" y1="${d}" x2="${u}" y2="${f}" stroke="${b.W[p][l]>=0?"#3ecfb2":"#ff7a59"}" stroke-width="${1+g*2}" opacity="0.7"/>`}}return e.forEach((c,b)=>{var p;for(let l=0;l<c;l+=1){const h=r[b],u=(l+1)/(c+1)*240,d=(p=i==null?void 0:i[b])==null?void 0:p[l],f=d==null?"#1c2533":`rgba(240,180,41,${.25+.7*d})`;o+=`<circle cx="${h}" cy="${u}" r="16" fill="${f}" stroke="#e9eef4" stroke-width="1.4"/>
        <text x="${h}" y="${u+4}" text-anchor="middle" font-size="11" fill="#e9eef4">${d==null?"":d.toFixed(2)}</text>`}}),`<svg class="chart net-chart" viewBox="0 0 640 240" role="img" aria-label="Tiny MLP 2-2-1">${n}${o}</svg>`}function rt(t){let i=!1;const s=new AbortController,a=ee(),e=ua(a,ha,ba),r=la({depth:5,width:2,act:"sigmoid",scale:.25,seed:2}),n={phase:"intro",index:0,frame:0,playing:!1,locked:null,pick:null,score:0,recap:[]};let o=0;function c(){n.playing=!1,o&&clearInterval(o),o=0}function b(u){return typeof u.options=="function"?u.options().map(d=>({id:d,name:d,blurb:""})):u.options}function p(){T(t,G({title:"Forward & Backprop",body:l()})),i||(h(s.signal),i=!0)}function l(){if(n.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 7 · 5 check beats on a 2→2→1 net</p>
          <h1 class="page-title">Forward &amp; Backprop</h1>
          <p class="lede">Step a single example through a tiny network: activations, loss, then gradients flowing backward into weights. Pause on a frame. Then predict which weight moves and spot a vanishing-gradient stack.</p>
          <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Step into the net</button></div>
        </section>
      `;if(n.phase==="recap"){const m=W(n.score/Ne);return O("backprop",{score:n.score,bestScore:n.score,stars:m,completed:!0,recap:n.recap}),`
        <section class="recap">
          <p class="eyebrow">What you learned</p>
          <h2>Forward is belief. Backward is blame.</h2>
          <p>Score <strong>${n.score}</strong> / ${Ne} · ${"★".repeat(m)}${"☆".repeat(5-m)}</p>
          <ul class="learn-list">
            ${[...new Set(n.recap)].map(y=>`<li>${v(y)}</li>`).join("")}
            <li>∂L/∂w = δ · a. Dead activations starve the update. Saturated sigmoids shrink δ.</li>
          </ul>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Back to lobby</a>
            <button class="btn" data-action="replay" type="button">Replay</button>
          </div>
        </section>
      `}const u=E[n.index],d=e.frames[Math.min(n.frame,e.frames.length-1)],f=n.locked,g=Math.max(...r,1e-9);return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Beat ${n.index+1} / ${E.length}</p>
          <h1 class="page-title">${v(u.title)}</h1>
          <p class="muted">${v(u.prompt)}</p>
        </div>
        <div>
          ${K(n.index+(f?1:0),E.length)}
          <p class="faint">Score ${n.score}</p>
        </div>
      </div>
      <div class="sim-grid">
        <section class="panel">
          ${fa(a,e.fwd.activations)}
          <p class="eyebrow">Frame ${n.frame+1} / ${e.frames.length} · ${v(d.title)}</p>
          <p>${v(d.detail)}</p>
          ${u.id==="vanish"?`<div class="bars" style="margin-top:12px">${r.map((m,y)=>`
                <div>
                  <div class="faint">Layer ${y+1} ‖∇W‖ ${m.toExponential(2)}</div>
                  <div class="bar-track"><span style="width:${Math.max(4,100*m/g)}%;background:#b39bff"></span></div>
                </div>`).join("")}</div>`:""}
          <div class="actions">
            <button class="btn" data-action="prev-frame" type="button">Back</button>
            <button class="btn" data-action="next-frame" type="button">Step</button>
            <button class="btn" data-action="play-frames" type="button">${n.playing?"Pause":"Play"}</button>
          </div>
        </section>
        <section class="panel">
          <div class="choice-grid">
            ${b(u).map(m=>`
              <button class="choice" type="button" data-pick="${m.id}" aria-pressed="${n.pick===m.id}" ${f?"disabled":""}>
                <strong>${v(m.name)}</strong>
                <div class="faint">${v(m.blurb||"")}</div>
              </button>`).join("")}
          </div>
          ${f?`<div class="feedback ${f.points>=2?"good":f.points===1?"ok":"bad"}" role="status"><p><strong>${v(f.label)}.</strong> ${v(u.learned)}</p></div>`:""}
          <div class="actions">
            ${f?`<button class="btn btn-primary" data-action="next" type="button">${n.index===E.length-1?"Recap":"Next beat"}</button>`:'<button class="btn btn-primary" data-action="lock" type="button">Lock answer</button>'}
          </div>
        </section>
      </div>
    `}function h(u){const d=(f,g,m)=>C(t,f,g,m,u);d("click","[data-action=start], [data-action=replay]",(f,g)=>{c(),g.getAttribute("data-action")==="replay"&&(n.index=0,n.score=0,n.recap=[]),n.phase="play",n.frame=0,n.locked=null,n.pick=null,p()}),d("click","[data-action=prev-frame]",()=>{c(),n.frame=Math.max(0,n.frame-1),p()}),d("click","[data-action=next-frame]",()=>{c(),n.frame=Math.min(e.frames.length-1,n.frame+1),p()}),d("click","[data-action=play-frames]",()=>{if(n.playing){c(),p();return}n.playing=!0,p(),o=setInterval(()=>{if(n.frame>=e.frames.length-1){c(),p();return}n.frame+=1,p()},700)}),d("click","[data-pick]",(f,g)=>{n.locked||(n.pick=g.getAttribute("data-pick"),p())}),d("click","[data-action=lock]",()=>{const f=E[n.index];n.pick&&(n.locked=pa(f,n.pick),n.score+=n.locked.points,n.recap.push(f.learned),c(),p())}),d("click","[data-action=next]",()=>{c(),n.index>=E.length-1?n.phase="recap":(n.index+=1,n.locked=null,n.pick=null,n.frame=0),p()})}rt.teardown=()=>{c(),s.abort()},p()}const ga=[{id:"blobs",title:"Two blobs",blurb:"One axis-aligned cut often enough."},{id:"xor",title:"XOR clusters",blurb:"Needs more than a stump."},{id:"noisy",title:"Noisy blobs",blurb:"Deep trees memorize the flips."}],P=[{id:"shallow-blobs",dataset:"blobs",title:"Beat the stump budget",prompt:"Reach ≥ 85% accuracy with depth at most 2. A third split is cheating the budget.",targetAcc:.85,maxDepth:2,learned:"On well-separated blobs, one or two axis-aligned cuts already beat a dummy baseline."},{id:"xor-depth",dataset:"xor",title:"XOR needs a second cut",prompt:"A stump cannot crack XOR. Grow just deep enough (≥ 2) to clear 85%.",targetAcc:.85,minDepth:2,learned:"Each split is one axis-aligned cut. XOR's checkerboard needs a small tree, not a stump."},{id:"overfit",type:"pick",dataset:"noisy",title:"Deep vs honest",prompt:"Train accuracy is ~100% at depth 8, validation is worse than a depth-2 tree. What happened?",options:[{id:"overfit",name:"The deep tree memorized label noise — prune or cap depth",blurb:"Classic overfit."},{id:"underfit",name:"The deep tree is undercapacity",blurb:"Opposite."},{id:"gini",name:"Gini is undefined at depth 8",blurb:"Gini is fine; the data is noisy."}],best:"overfit",learned:"Leaves with one noisy point are a perfect train score and a worse holdout. Prune."},{id:"impurity",type:"pick",dataset:"blobs",title:"Read impurity",prompt:"A leaf has Gini 0 and entropy 0. What is inside?",options:[{id:"pure",name:"A pure leaf — every sample shares a label",blurb:"No remaining uncertainty."},{id:"empty",name:"The leaf must be empty",blurb:"Empty is undefined / avoided by minLeaf."},{id:"fifty",name:"A perfect 50/50 mix",blurb:"That maximizes impurity, not zeros it."}],best:"pure",learned:"Gini = 1 − Σ p² and entropy = −Σ p log p both hit 0 only when one class has probability 1."},{id:"criterion",type:"pick",dataset:"blobs",title:"Gini vs entropy",prompt:"On these toys, switching Gini ↔ entropy usually…",options:[{id:"similar",name:"Picks similar splits — both reward purity",blurb:"They are two curves on the same idea."},{id:"opposite",name:"Always reverses the tree",blurb:"They rarely disagree on simple 2D toys."},{id:"entropy-only",name:"Only entropy can split XOR",blurb:"Both can."}],best:"similar",learned:"Gini and entropy are different impurities with the same job: score how mixed a node is."}];function Ue(t,i=80,s=1){return t==="xor"?me(i,s):t==="noisy"?Dt(i,s):se(i,s)}function V(t){if(!t.length)return 0;const i=new Map;for(const a of t)i.set(a,(i.get(a)||0)+1);let s=1;for(const a of i.values()){const e=a/t.length;s-=e*e}return s}function ma(t){if(!t.length)return 0;const i=new Map;for(const a of t)i.set(a,(i.get(a)||0)+1);let s=0;for(const a of i.values()){const e=a/t.length;e>0&&(s-=e*Math.log2(e))}return s}function le(t,i){return i==="entropy"?ma(t):V(t)}function ya(t){const i=[0,0];for(const s of t)i[s.label]+=1;return i[1]>=i[0]?1:0}function va(t,i="gini"){const s=le(t.map(e=>e.label),i);let a={feature:"x",threshold:0,gain:-1/0,left:[],right:[]};for(const e of["x","y"]){const r=t.slice().sort((n,o)=>n[e]-o[e]);for(let n=1;n<r.length;n+=1){if(r[n][e]===r[n-1][e])continue;const o=(r[n][e]+r[n-1][e])/2,c=r.slice(0,n),b=r.slice(n);if(!c.length||!b.length)continue;const p=t.length,l=s-c.length/p*le(c.map(h=>h.label),i)-b.length/p*le(b.map(h=>h.label),i);l>a.gain&&(a={feature:e,threshold:o,gain:l,left:c,right:b})}}return a}function Y(t){return{type:"leaf",label:ya(t),n:t.length,impurity:V(t.map(i=>i.label))}}function pe(t,{maxDepth:i=3,minLeaf:s=2,criterion:a="gini"}={},e=0){const r=t.map(c=>c.label);if(r.every(c=>c===r[0])||e>=i||t.length<s*2)return Y(t);const o=va(t,a);return!o.left.length||!o.right.length||o.gain<=1e-12||o.left.length<s||o.right.length<s?Y(t):{type:"node",feature:o.feature,threshold:o.threshold,gain:o.gain,left:pe(o.left,{maxDepth:i,minLeaf:s,criterion:a},e+1),right:pe(o.right,{maxDepth:i,minLeaf:s,criterion:a},e+1),n:t.length}}function te(t){return!t||t.type==="leaf"?0:1+Math.max(te(t.left),te(t.right))}function ue(t,i){return t.type==="leaf"?t.label:i[t.feature]<=t.threshold?ue(t.left,i):ue(t.right,i)}function ce(t,i){if(!i.length)return 0;let s=0;for(const a of i)ue(t,a)===a.label&&(s+=1);return s/i.length}function wa(t,i,s){const a=t.filter(r=>r[i]<=s),e=t.filter(r=>r[i]>s);return{type:"node",feature:i,threshold:s,left:Y(a.length?a:t),right:Y(e.length?e:t),n:t.length,gain:V(t.map(r=>r.label))-a.length/t.length*V(a.map(r=>r.label))-e.length/t.length*V(e.map(r=>r.label))}}function _(t,i={x0:-2.6,x1:2.6,y0:-2.6,y1:2.6},s=[]){return t?t.type==="leaf"?(s.push({...i,label:t.label}),s):(t.feature==="x"?(_(t.left,{...i,x1:Math.min(i.x1,t.threshold)},s),_(t.right,{...i,x0:Math.max(i.x0,t.threshold)},s)):(_(t.left,{...i,y1:Math.min(i.y1,t.threshold)},s),_(t.right,{...i,y0:Math.max(i.y0,t.threshold)},s)),s):s}function ze(t,i){if(t.type==="pick"){const e=typeof i=="string"?i:i==null?void 0:i.choice;return ge(e,t.best,t.acceptable||[])}const s=i.depth??0,a=i.acc??0;return t.maxDepth!=null&&s>t.maxDepth?{points:0,label:"Too deep for this budget — prune it"}:t.minDepth!=null&&s<t.minDepth?{points:0,label:"A stump cannot cut XOR — grow one more split"}:a>=t.targetAcc?{points:3,label:"Beats the baseline"}:a>=t.targetAcc*.8?{points:1,label:"Close — try a better cut"}:{points:0,label:"Accuracy still below the bar"}}const De=P.length*3;function lt(t){let i=!1;const s=new AbortController,a={},e={phase:"intro",index:0,maxDepth:2,criterion:"gini",feature:"x",threshold:0,mode:"auto",tree:null,locked:null,pick:null,score:0,recap:[]};function r(){const l=P[e.index].dataset;return a[l]||(a[l]={train:Ue(l,70,5),val:Ue(l,70,41)}),a[l]}function n(){const{train:l}=r();e.mode==="manual"?e.tree=wa(l,e.feature,e.threshold):e.tree=pe(l,{maxDepth:e.maxDepth,minLeaf:2,criterion:e.criterion})}function o(){T(t,G({title:"Decision Tree Builder",body:b()})),i||(p(s.signal),i=!0)}function c(l,h=""){return l?l.type==="leaf"?`${h}leaf → class ${l.label} (n=${l.n})
`:`${h}${l.feature} ≤ ${l.threshold.toFixed(2)}
${c(l.left,`${h}  `)}${c(l.right,`${h}  `)}`:""}function b(){if(e.phase==="intro")return`
        <section class="instructions">
          <p class="eyebrow">Game 8 · 5 split trials</p>
          <h1 class="page-title">Decision Tree Builder</h1>
          <p class="lede">Grow axis-aligned partitions on 2D toys. Let Gini or entropy pick the cut, or place one yourself. A shallow tree beats a dummy baseline; a deep tree on noisy labels memorizes the flips.</p>
          <div class="actions"><button class="btn btn-primary" data-action="start" type="button">Plant the first stump</button></div>
        </section>
      `;if(e.phase==="recap"){const k=W(e.score/De);return O("tree",{score:e.score,bestScore:e.score,stars:k,completed:!0,recap:e.recap}),`
        <section class="recap">
          <p class="eyebrow">What you learned</p>
          <h2>Depth is capacity. Impurity is the compass.</h2>
          <p>Score <strong>${e.score}</strong> / ${De} · ${"★".repeat(k)}${"☆".repeat(5-k)}</p>
          <ul class="learn-list">
            ${[...new Set(e.recap)].map(x=>`<li>${v(x)}</li>`).join("")}
            <li>Pruning / max-depth is regularization for trees. Train purity is not the goal.</li>
          </ul>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Back to lobby</a>
            <button class="btn" data-action="replay" type="button">Replay</button>
          </div>
        </section>
      `}const l=P[e.index];e.tree||n();const{train:h,val:u}=r(),d=_(e.tree),f=ce(e.tree,h),g=ce(e.tree,u),m=te(e.tree),y=ga.find(k=>k.id===l.dataset),w=e.locked;return`
      <div class="game-head">
        <div>
          <p class="eyebrow">Trial ${e.index+1} / ${P.length} · ${v(y.title)}</p>
          <h1 class="page-title">${v(l.title)}</h1>
          <p class="muted">${v(l.prompt)}</p>
        </div>
        <div>
          ${K(e.index+(w?1:0),P.length)}
          <p class="faint">Score ${e.score}</p>
        </div>
      </div>
      <div class="sim-grid">
        <section class="panel">
          ${ae({points:h,partitions:d,label:"Tree partitions on training points"})}
          <p class="faint">Depth ${m} · train ${(f*100).toFixed(0)}% · val ${(g*100).toFixed(0)}%</p>
          <pre class="tree-view">${v(c(e.tree).trim())}</pre>
        </section>
        <section class="panel">
          <div class="choice-grid" role="group" aria-label="Grow mode">
            <button class="choice" type="button" data-mode="auto" aria-pressed="${e.mode==="auto"}" ${w?"disabled":""}>Impurity grows the tree</button>
            <button class="choice" type="button" data-mode="manual" aria-pressed="${e.mode==="manual"}" ${w?"disabled":""}>I pick one split</button>
          </div>
          <div class="choice-grid" style="margin-top:10px">
            <button class="choice" type="button" data-crit="gini" aria-pressed="${e.criterion==="gini"}" ${w?"disabled":""}>Gini</button>
            <button class="choice" type="button" data-crit="entropy" aria-pressed="${e.criterion==="entropy"}" ${w?"disabled":""}>Entropy</button>
          </div>
          ${e.mode==="auto"?`<div class="control"><label for="tree-d">Max depth (${e.maxDepth})</label>
                 <input id="tree-d" data-depth type="range" min="1" max="8" step="1" value="${e.maxDepth}" ${w?"disabled":""}/></div>`:`<div class="choice-grid">
                   <button class="choice" type="button" data-feat="x" aria-pressed="${e.feature==="x"}" ${w?"disabled":""}>Split on x</button>
                   <button class="choice" type="button" data-feat="y" aria-pressed="${e.feature==="y"}" ${w?"disabled":""}>Split on y</button>
                 </div>
                 <div class="control"><label for="tree-t">Threshold (${e.threshold.toFixed(2)})</label>
                 <input id="tree-t" data-thr type="range" min="-2" max="2" step="0.05" value="${e.threshold}" ${w?"disabled":""}/></div>`}
          ${l.type==="pick"?`<div class="choice-grid" style="margin-top:12px">${l.options.map(k=>`
                <button class="choice" type="button" data-pick="${k.id}" aria-pressed="${e.pick===k.id}" ${w?"disabled":""}>
                  <strong>${v(k.name)}</strong>
                  <div class="faint">${v(k.blurb||"")}</div>
                </button>`).join("")}</div>`:`<p class="faint">${l.maxDepth!=null?`Stay at depth ≤ ${l.maxDepth}. `:""}${l.minDepth!=null?`Need depth ≥ ${l.minDepth}. `:""}Target train acc ≥ ${(l.targetAcc*100).toFixed(0)}%.</p>`}
          ${w?`<div class="feedback ${w.points>=2?"good":w.points===1?"ok":"bad"}" role="status"><p><strong>${v(w.label)}.</strong> ${v(l.learned)}</p></div>`:""}
          <div class="actions">
            ${w?`<button class="btn btn-primary" data-action="next" type="button">${e.index===P.length-1?"Recap":"Next trial"}</button>`:`<button class="btn" data-action="regrow" type="button">Regrow</button>
                   <button class="btn btn-primary" data-action="lock" type="button">Lock in</button>`}
          </div>
        </section>
      </div>
    `}function p(l){const h=(u,d,f)=>C(t,u,d,f,l);h("click","[data-action=start], [data-action=replay]",(u,d)=>{d.getAttribute("data-action")==="replay"&&(e.index=0,e.score=0,e.recap=[]),e.phase="play",e.locked=null,e.pick=null,e.maxDepth=2,e.mode="auto",n(),o()}),h("click","[data-mode]",(u,d)=>{e.locked||(e.mode=d.getAttribute("data-mode"),n(),o())}),h("click","[data-crit]",(u,d)=>{e.locked||(e.criterion=d.getAttribute("data-crit"),n(),o())}),h("click","[data-feat]",(u,d)=>{e.locked||(e.feature=d.getAttribute("data-feat"),n(),o())}),h("input","[data-depth]",(u,d)=>{e.maxDepth=Number(d.value),n(),o()}),h("input","[data-thr]",(u,d)=>{e.threshold=Number(d.value),n(),o()}),h("click","[data-pick]",(u,d)=>{e.locked||(e.pick=d.getAttribute("data-pick"),o())}),h("click","[data-action=regrow]",()=>{n(),o()}),h("click","[data-action=lock]",()=>{const u=P[e.index];if(u.type==="pick"){if(!e.pick)return;e.locked=ze(u,e.pick)}else{const{train:d}=r();e.locked=ze(u,{depth:te(e.tree),acc:ce(e.tree,d)})}e.score+=e.locked.points,e.recap.push(u.learned),o()}),h("click","[data-action=next]",()=>{if(e.index>=P.length-1)e.phase="recap";else{e.index+=1,e.locked=null,e.pick=null;const u=P[e.index];u.id==="xor-depth"&&(e.maxDepth=3),u.id==="overfit"&&(e.maxDepth=8),n()}o()})}lt.teardown=()=>s.abort(),o()}const ka={"":fe,boosting:Xe,overfitting:qe,sampling:Ve,classifiers:Je,mlp:et,descent:at,backprop:rt,tree:lt};function $a(t){let i=null;const s=()=>{typeof i=="function"&&i(),i=null;const a=location.hash.replace(/^#\/?/,"").split("?")[0],e=ka[a]||fe;e(t),e.teardown&&(i=e.teardown)};window.addEventListener("hashchange",s),location.hash?s():location.hash="#/"}$a(document.getElementById("app"));
