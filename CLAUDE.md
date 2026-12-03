# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static study site: 300 SDET interview questions (Playwright, CI/CD, AI in QA) plus a 150-question multiple-choice quiz. Plain HTML/CSS/ES5-style JavaScript — no build step, no package.json, no dependencies, no tests or linter.

## Commands

    python3 -m http.server 8000     # serve locally, open http://localhost:8000

Deployment: `.github/workflows/pages.yml` uploads the whole repo root to GitHub Pages on every push to `main`. `CNAME` holds the custom domain (`interview-prep.mkumardevops.in`); `.nojekyll` disables Jekyll processing.

## Architecture

Everything runs off globals populated by plain `<script>` tags, so **load order in `index.html` matters**:

1. `data/00-core.js` defines `window.TRACKS` (the three tracks `pw`, `cicd`, `ai`), `window.MCQ`, and the helpers `S()`, `Q()`, `M()`.
2. `data/{pw,cicd,ai}-{1,2}.js` each call `S(track, sectionName, [Q(...), ...])` five times, appending sections to `TRACKS[track].sections`. Section order (and therefore section index) is determined by script order — `-1.js` holds sections 0–4, `-2.js` holds 5–9.
3. `data/mcq-*.js` call `M(track, sectionIndex, question, correct, [3 wrong], why)`. `sectionIndex` refers to the position in `TRACKS[track].sections`, so reordering/adding sections requires updating MCQ indices. MCQ ids (`pw-m1`, …) are assigned by push order, so inserting an MCQ mid-file shifts the ids of later ones (and invalidates users' stored seen/wrong state for them).
4. `js/app.js` is a single IIFE that renders everything into `#side`, `#hero`, `#list` via `innerHTML` strings, with one delegated `click` listener using `data-*` attributes (`data-t`/`data-s` for sections, `data-quiz`, `data-opt`, `data-tog`, `data-home`).

A new data file must be added as a `<script>` tag in `index.html` before `js/app.js`.

### Content format

    Q(number, "question", "simple answer", "real-life analogy", ["example text", "@code example"])

Examples starting with `@` render as code blocks (the `@` is stripped). Question numbers (`n`) are per-track and form the localStorage key (`track + n`), so don't renumber existing questions. All content is HTML-escaped via `esc()` — no markup in data strings.

### app.js views and state

- `view.mode` is one of `home`, `list` (track/section, `section === -1` means all), `search` (matches question + answer + analogy text), `quiz`.
- Quiz (`test` object) has stages `lobby` → `run` → `done`; draws `SIZE = 10` questions, preferring unseen ones, then previously-wrong ones. Answer options are shuffled client-side.
- Progress lives only in localStorage: `sdet-hub-done-v1` (learned), `sdet-hub-seen-v1` (opened), `sdet-hub-quiz-v1` (`{seen, wrong}` by MCQ id). Bump the key suffix if the stored shape changes.

## Notes

- README credits the question list to sqatools.in; answers, analogies, examples and quiz questions are original — keep new content original too.
- Counts like "300 questions" and "100 questions" are hard-coded in `index.html`, `00-core.js` blurbs, the home hero in `app.js`, and README; update them if the totals change.
