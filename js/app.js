(function () {
  var T = window.TRACKS, MCQ = window.MCQ;
  var DONE_KEY = "sdet-hub-done-v1", SEEN_KEY = "sdet-hub-seen-v1", QUIZ_KEY = "sdet-hub-quiz-v1";
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} }
  var done = load(DONE_KEY, {}), seen = load(SEEN_KEY, {});
  var quiz = load(QUIZ_KEY, { seen: {}, wrong: {} });   // MCQ state: seen ids + ids answered wrong last time

  var side = document.getElementById("side"), list = document.getElementById("list"),
      hero = document.getElementById("hero"), search = document.getElementById("search");
  var view = { mode: "home", track: null, section: null };
  var openT = {}, test = null, SIZE = 10, LET = ["A", "B", "C", "D"];

  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function qkey(tk, q) { return tk + q.n; }
  function poolOf(tk, si) {
    var out = [];
    T[tk].sections.forEach(function (s, i) { if (si === -1 || si === i) s.qs.forEach(function (q) { out.push({ tk: tk, q: q }); }); });
    return out;
  }
  function allItems() { var o = []; for (var k in T) o = o.concat(poolOf(k, -1)); return o; }
  function newMcq(tk) { return MCQ[tk].filter(function (m) { return !quiz.seen[m.id]; }).length; }

  function progress() {
    var all = allItems(), d = all.filter(function (it) { return done[qkey(it.tk, it.q)]; }).length;
    document.getElementById("progText").textContent = d + "/" + all.length + " learned";
    document.getElementById("progBar").style.width = (all.length ? d / all.length * 100 : 0) + "%";
  }
  function markSeen(k) { if (!seen[k]) { seen[k] = 1; save(SEEN_KEY, seen); } }

  /* ---------- sidebar ---------- */
  function buildSide() {
    var h = '<a class="home' + (view.mode === "home" ? " on" : "") + '" data-home="1">🏠 Home</a>';
    for (var k in T) {
      var tr = T[k];
      h += '<div class="grp' + (openT[k] ? " open" : "") + '"><button class="gh" data-tog="' + k + '"><span class="chev">▸</span>' + tr.icon + " " + tr.name +
           "<small>" + tr.sections.length + " sections</small></button><div class=\"gb\">";
      var qOn = view.mode === "quiz" && view.track === k;
      h += '<a class="subitem' + (qOn ? " on" : "") + '" data-quiz="' + k + '"><span>🎯 Test your knowledge</span><span class="new">' + newMcq(k) + " new</span></a>";
      h += '<a class="srow' + (view.mode === "list" && view.track === k && view.section === -1 ? " on" : "") + '" data-t="' + k + '" data-s="-1">All sections (' + poolOf(k, -1).length + ")</a>";
      tr.sections.forEach(function (s, i) {
        h += '<a class="srow' + (view.mode === "list" && view.track === k && view.section === i ? " on" : "") + '" data-t="' + k + '" data-s="' + i + '">' + esc(s.name) + "</a>";
      });
      h += "</div></div>";
    }
    side.innerHTML = h;
  }

  /* ---------- question list ---------- */
  function body(q) {
    var ex = q.ex.map(function (e, i) {
      if (e.charAt(0) === "@") return '<div class="ex"><div class="t">Example ' + (i + 1) + ' · code</div><pre><button class="cp">copy</button><code>' + esc(e.slice(1)) + "</code></pre></div>";
      return '<div class="ex"><div class="t">Example ' + (i + 1) + '</div><div class="scn">' + esc(e) + "</div></div>";
    }).join("");
    return '<div class="lbl">Say it simply</div><p class="ans">' + esc(q.a) + '</p><div class="lbl">Real-life way to remember</div><p class="analogy">' +
           esc(q.analogy) + '</p><div class="lbl">Examples</div>' + ex;
  }
  function renderQ(tk, q, tagName) {
    var k = qkey(tk, q), isDone = !!done[k];
    return '<div class="q' + (isDone ? " done" : "") + '" data-k="' + k + '"><div class="qh"><span class="num">Q' + q.n + '</span><span class="qt">' +
      (tagName ? '<span class="tag">' + tagName + "</span>" : "") + esc(q.q) + '</span><span class="chev">▶</span></div><div class="qb">' + body(q) +
      '<div class="actions"><button class="btn mk' + (isDone ? " ok" : "") + '">' + (isDone ? "✓ Learned" : "Mark as learned") + "</button></div></div></div>";
  }

  function showHome() {
    view = { mode: "home", track: null, section: null }; test = null; buildSide();
    var cards = "", all = allItems();
    for (var k in T) {
      cards += '<div class="card" data-t="' + k + '" data-s="-1"><div class="meta"><i>' + T[k].name.toUpperCase() + "</i><span>" + poolOf(k, -1).length + ' questions</span></div><b>' + T[k].icon + " " + T[k].name +
               "</b><p>" + T[k].blurb + '</p><div class="go">Open track →</div></div>';
    }
    var tested = 0, totalM = 0; for (var t in MCQ) { totalM += MCQ[t].length; tested += Object.keys(quiz.seen).filter(function (id) { return id.indexOf(t + "-") === 0; }).length; }
    cards += '<div class="card static"><div class="meta"><i>Your status</i><span>saved in browser</span></div><div class="pills">' +
      '<div><span class="pill lrn">Learned</span>' + all.filter(function (x) { return done[qkey(x.tk, x.q)]; }).length + " of " + all.length + " questions</div>" +
      '<div><span class="pill seen">Tested</span>' + tested + " of " + totalM + " quiz questions seen</div>" +
      '<div><span class="pill new">New</span>' + (totalM - tested) + " quiz questions still new</div></div></div>";
    hero.style.display = "";
    hero.innerHTML = '<p class="eyebrow">SDET Interview Hub</p><h1>Say it first. Then check it.</h1>' +
      "<p>300 interview questions across Playwright, CI/CD and AI in QA. Each one has a simple answer, a real-life analogy and two examples. Each track also has a <b>Test your knowledge</b> quiz: objective questions covering every section, 10 random ones at a time.</p>" +
      '<div class="cards">' + cards + "</div>" +
      '<div class="two"><div class="panel"><h3>How to practice</h3><ol>' +
      '<li><span class="n">01</span><span><b>Learn a section.</b> Read the simple answer and the analogy, then say it out loud.</span></li>' +
      '<li><span class="n">02</span><span><b>Test your knowledge.</b> Open it under a track in the left panel. You get 10 random multiple-choice questions.</span></li>' +
      '<li><span class="n">03</span><span><b>Read the explanation.</b> Every answer says why, wrong or right.</span></li>' +
      '<li><span class="n">04</span><span><b>Repeat.</b> New questions come first, then the ones you got wrong.</span></li></ol></div>' +
      '<div class="panel"><h3>What interviewers listen for</h3><ol>' +
      '<li><span class="n">▸</span><span><b>Clarity.</b> One simple sentence before the detail.</span></li>' +
      '<li><span class="n">▸</span><span><b>Examples.</b> A real situation from your own projects.</span></li>' +
      '<li><span class="n">▸</span><span><b>Trade-offs.</b> When you would not use it.</span></li>' +
      '<li><span class="n">▸</span><span><b>Honesty.</b> Say what you have not done, then how you would learn it.</span></li></ol></div></div>';
    list.innerHTML = ""; window.scrollTo(0, 0);
  }

  function showSection(tk, si) {
    view = { mode: "list", track: tk, section: si }; test = null; openT[tk] = true; buildSide();
    var tr = T[tk], html = "";
    hero.style.display = "none";
    html += '<div class="ph"><h1>' + tr.icon + " " + tr.name + '</h1><div class="ctl"><button class="btn pri" data-quiz="' + tk + '">🎯 Test your knowledge</button><button class="btn" id="expAll">Expand all</button><button class="btn" id="colAll">Collapse all</button></div></div>';
    tr.sections.forEach(function (s, i) {
      if (si !== -1 && si !== i) return;
      html += '<h2 class="sec">' + esc(s.name) + " <small>" + s.qs.length + " questions</small></h2>";
      s.qs.forEach(function (q) { html += renderQ(tk, q); });
    });
    list.innerHTML = html; window.scrollTo(0, 0);
  }

  function doSearch(term) {
    term = term.trim().toLowerCase();
    if (!term) { view.mode === "list" ? showSection(view.track, view.section) : showHome(); return; }
    hero.style.display = "none"; view = { mode: "search", track: null, section: null }; test = null; buildSide();
    var html = "", n = 0;
    allItems().forEach(function (it) {
      if ((it.q.q + " " + it.q.a + " " + it.q.analogy).toLowerCase().indexOf(term) !== -1) { n++; html += renderQ(it.tk, it.q, T[it.tk].name); }
    });
    list.innerHTML = '<h2 class="sec">' + n + ' result(s) for “' + esc(term) + "”</h2>" + (html || '<div class="empty">No match. Try a shorter keyword.</div>');
  }

  /* ---------- Test your knowledge ---------- */
  function pickMcq(tk) {
    var pool = MCQ[tk];
    var fresh = shuffle(pool.filter(function (m) { return !quiz.seen[m.id]; }));
    var old = shuffle(pool.filter(function (m) { return quiz.seen[m.id]; }));
    old.sort(function (a, b) { return (quiz.wrong[b.id] ? 1 : 0) - (quiz.wrong[a.id] ? 1 : 0); });   // previously wrong first
    return shuffle(fresh.concat(old).slice(0, SIZE));
  }
  function openQuiz(tk) {
    view = { mode: "quiz", track: tk, section: null }; openT[tk] = true; buildSide();
    hero.style.display = "none";
    test = { tk: tk, stage: "lobby", items: [], i: 0, picked: -1, opts: [], score: 0, wrong: [] };
    renderQuiz(); window.scrollTo(0, 0);
  }
  function startRun() {
    test.items = pickMcq(test.tk);
    test.items.forEach(function (m) { m.wasNew = !quiz.seen[m.id]; });
    test.stage = "run"; test.i = 0; test.score = 0; test.wrong = []; setQuestion(); renderQuiz();
  }
  function setQuestion() {
    var m = test.items[test.i];
    test.opts = shuffle([{ t: m.c, ok: true }].concat(m.w.map(function (x) { return { t: x, ok: false }; })));
    test.picked = -1;
  }
  function renderQuiz() {
    var t = test, tr = T[t.tk], h;
    if (t.stage === "lobby") {
      var rows = tr.sections.map(function (s, i) {
        var qs = MCQ[t.tk].filter(function (m) { return m.sec === i; }), nw = qs.filter(function (m) { return !quiz.seen[m.id]; }).length;
        return '<li><span class="lq">' + esc(s.name) + '</span><span class="cnt">' + qs.length + " questions</span><span class=\"badge " + (nw ? "new" : "seen") + '">' + (nw ? nw + " new" : "all seen") + "</span></li>";
      }).join("");
      var total = MCQ[t.tk].length, nn = newMcq(t.tk);
      h = '<div class="test"><p class="eyebrow">Test your knowledge</p><h1 class="tq" style="margin-top:0">' + tr.icon + " " + tr.name + '</h1>' +
          '<p style="color:var(--mut)">Multiple-choice questions covering all ' + tr.sections.length + " sections. Each attempt gives you <b>" + SIZE + " random questions</b> out of a pool of " + total + ". " +
          nn + " are new, " + (total - nn) + " already seen. New questions are picked first, then the ones you got wrong.</p>" +
          '<ul class="miss lobby">' + rows + '</ul><div class="ctl"><button class="btn pri" id="begin">▶ Start test (' + SIZE + ' questions)</button>' +
          (total - nn ? '<button class="btn" id="resetq">Reset seen status</button>' : "") + "</div></div>";
      list.innerHTML = h; return;
    }
    if (t.stage === "done") {
      var wr = t.wrong.map(function (m) { return '<li><b>' + esc(m.q) + '</b><div class="rt">✓ ' + esc(m.c) + '</div><div class="why">' + esc(m.why) + "</div></li>"; }).join("");
      h = '<div class="test"><p class="eyebrow">Test complete · ' + esc(tr.name) + '</p><div class="score">' + t.score + " / " + t.items.length + "</div>" +
          "<p>" + (t.wrong.length ? "Review these " + t.wrong.length + " and try again:" : "Perfect score. Start another set for fresh questions.") + "</p>" +
          (wr ? '<ul class="miss rev">' + wr + "</ul>" : "") +
          '<div class="ctl"><button class="btn pri" id="begin">New random 10</button><button class="btn" id="lobby">Back</button></div></div>';
      list.innerHTML = h; return;
    }
    var m = t.items[t.i], ans = t.picked >= 0;
    var opts = t.opts.map(function (o, i) {
      var cls = "opt" + (ans ? (o.ok ? " right" : (i === t.picked ? " wrong" : " dim")) : "");
      return '<button class="' + cls + '" data-opt="' + i + '"' + (ans ? " disabled" : "") + '><span class="let">' + LET[i] + "</span><span>" + esc(o.t) + "</span></button>";
    }).join("");
    h = '<div class="test"><div class="tmeta"><span>' + tr.name + " · test your knowledge</span><span>Question " + (t.i + 1) + " of " + t.items.length + '</span></div>' +
        '<div class="tbar"><i style="width:' + (t.i / t.items.length * 100) + '%"></i></div>' +
        '<div class="tq-top"><span class="tag">' + esc(tr.sections[m.sec].name) + '</span><span class="badge ' + (m.wasNew ? "new" : "seen") + '">' + (m.wasNew ? "new" : "seen") + "</span></div>" +
        '<div class="tq">' + esc(m.q) + '</div><div class="opts">' + opts + "</div>";
    if (ans) {
      var good = t.opts[t.picked].ok;
      h += '<div class="expl ' + (good ? "g" : "b") + '"><b>' + (good ? "Correct." : "Not quite.") + "</b> " + esc(m.why) + "</div>" +
           '<div class="actions"><button class="btn pri" id="next">' + (t.i + 1 < t.items.length ? "Next question →" : "See result") + "</button></div>";
    }
    list.innerHTML = h + "</div>";
  }
  function choose(i) {
    var t = test, m = t.items[t.i]; if (t.picked >= 0) return;
    t.picked = i;
    var ok = t.opts[i].ok;
    quiz.seen[m.id] = 1;
    if (ok) { t.score++; delete quiz.wrong[m.id]; } else { quiz.wrong[m.id] = 1; t.wrong.push(m); }
    save(QUIZ_KEY, quiz); buildSide(); renderQuiz();
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var tog = t.closest("[data-tog]");
    if (tog) { var g = tog.dataset.tog; openT[g] = !openT[g]; buildSide(); return; }
    var qz = t.closest("[data-quiz]");
    if (qz) { search.value = ""; openQuiz(qz.dataset.quiz); side.classList.remove("show"); return; }
    var op = t.closest("[data-opt]");
    if (op) { choose(Number(op.dataset.opt)); return; }
    var nav = t.closest("[data-t]") || t.closest("[data-home]");
    if (nav && (side.contains(nav) || nav.classList.contains("card"))) {
      search.value = "";
      if (nav.dataset.home) showHome(); else showSection(nav.dataset.t, Number(nav.dataset.s));
      side.classList.remove("show"); return;
    }
    if (t.id === "begin") { startRun(); window.scrollTo(0, 0); return; }
    if (t.id === "next") { test.i++; if (test.i >= test.items.length) test.stage = "done"; else setQuestion(); renderQuiz(); window.scrollTo(0, 0); return; }
    if (t.id === "lobby") { test.stage = "lobby"; renderQuiz(); return; }
    if (t.id === "resetq") { quiz = { seen: {}, wrong: {} }; save(QUIZ_KEY, quiz); buildSide(); renderQuiz(); return; }
    if (t.classList.contains("cp")) {
      var code = t.parentNode.querySelector("code").textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(code);
      t.textContent = "copied"; setTimeout(function () { t.textContent = "copy"; }, 1200); return;
    }
    if (t.classList.contains("mk")) {
      var q = t.closest(".q"), k = q.dataset.k;
      if (done[k]) delete done[k]; else done[k] = 1;
      save(DONE_KEY, done); q.classList.toggle("done", !!done[k]); t.classList.toggle("ok", !!done[k]);
      t.textContent = done[k] ? "✓ Learned" : "Mark as learned"; progress(); return;
    }
    if (t.id === "expAll") { [].forEach.call(list.querySelectorAll(".q"), function (q) { q.classList.add("open"); markSeen(q.dataset.k); }); return; }
    if (t.id === "colAll") { [].forEach.call(list.querySelectorAll(".q"), function (q) { q.classList.remove("open"); }); return; }
    var h = t.closest(".qh");
    if (h) { var qq = h.parentNode; qq.classList.toggle("open"); if (qq.classList.contains("open")) markSeen(qq.dataset.k); }
  });
  search.addEventListener("input", function () { doSearch(search.value); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== search) { e.preventDefault(); search.focus(); }
    if (view.mode === "quiz" && test && test.stage === "run") {
      var n = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 }[e.key.toLowerCase()];
      if (n !== undefined && document.activeElement !== search) choose(n);
      if ((e.key === "Enter" || e.key === "ArrowRight") && test.picked >= 0) document.getElementById("next").click();
    }
  });
  document.getElementById("menuBtn").addEventListener("click", function () { side.classList.toggle("show"); });

  progress(); showHome();
})();
