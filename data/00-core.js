// Core data helpers. Each data file calls S(track, sectionName, [Q(...), ...]).
//
// Q(number, question, simpleAnswer, realLifeAnalogy, [examples])
// Example strings: plain text = scenario. Starting with "@" = code block.
window.TRACKS = {
  pw:   { id: "pw",   name: "Playwright",  icon: "🎭", blurb: "100 questions · basics to real-world scenarios", sections: [] },
  cicd: { id: "cicd", name: "CI / CD",     icon: "🚀", blurb: "100 questions · pipelines to production",       sections: [] },
  ai:   { id: "ai",   name: "AI in QA",    icon: "🤖", blurb: "100 questions · the future of testing",         sections: [] }
};
window.Q = function (n, q, a, analogy, ex) { return { n: n, q: q, a: a, analogy: analogy, ex: ex || [] }; };
window.S = function (track, name, qs) { window.TRACKS[track].sections.push({ name: name, qs: qs }); };

// Multiple-choice bank for "Test your knowledge".
// M(track, sectionIndex, question, correctAnswer, [3 wrong answers], whyShort)
window.MCQ = { pw: [], cicd: [], ai: [] };
window.M = function (t, sec, q, c, w, why) {
  var a = window.MCQ[t];
  a.push({ id: t + "-m" + (a.length + 1), sec: sec, q: q, c: c, w: w, why: why });
};
