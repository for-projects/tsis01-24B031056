# Initial prompt and first usable output

Tool: Claude Code (Claude desktop app, Code tab) · Model: Claude Opus 5.5 (claude-opus-5-5) · Date: 2026-12-06

## Context the assistant had before generating code

1. My first message (screenshot of the assignment + request to read the files and explain the work) — see `ai/exchange-01.md`.
2. Its full reading of `Lesson 14 - Software Engineering - TSIS 01.pdf`, `TSIS #01 Submission Guide 1.pdf` and the
   template zip, and its plan (requirements: kk/ru/en, `data-testid` and `data-section` markers, 375 px, HTTPS,
   no phone/address/grades, InfinityFree, no login).

## Exact initial prompt that started code generation

> Иә, бастайық

(Kazakh: "Yes, let's start." — sent as the answer to the assistant's question "Бастаймыз ба?" at the end of the planning
answer. The requirements and constraints above were the context; I had not yet sent my personal content.)

## First usable output

The assistant generated a complete site skeleton with placeholder (`TODO`) personal text and committed it as
`bcf68f1 Add multilingual single-page site skeleton with i18n engine`. An exact copy of that output is kept unchanged in
[`first-output/src/`](first-output/src/):

- `index.html` with all eight `data-section` blocks, `data-testid` language and menu buttons, skip link, contact form
- `js/i18n.js` language engine, `js/main.js` menu + form validation
- `js/lang/kk.js`, `ru.js`, `en.js` with translated UI strings and `TODO` placeholders for personal content
- `css/style.css`, `.htaccess` (HTTPS redirect, 404), `404.html`, SVG avatar and favicon (initials "TS" at that time)

It was usable: it rendered locally, the three dictionaries had identical keys and both JS files passed `node --check`.
What changed afterwards is listed in `07_reflection.md` and the later `ai/exchange-*.md` files.
