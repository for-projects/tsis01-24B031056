# AI workflow and agentic review

## Context given to the agent

On 2026-12-06 Claude Code (Claude Opus 5.5) started a separate **review agent** (a general-purpose sub-agent) with
read-only instructions. Instead of a vague "review my code", the prompt gave it (full text in `ai/exchange-04.md`):

- the **repository map** (what each file in `src/` does, where requirements and conventions live);
- the **constraints** (InfinityFree free plan, HTTPS, no frameworks, public repo, no phone/address/grades);
- the **grader rules** from the submission guide (`data-testid`, `data-section`, `<html lang>`, meta, alt, 375 px, no `http://`);
- the **review criteria**: requirements in `docs/requirements.csv`, security, accessibility (WCAG 2.2 AA basics), maintainability;
- the **output format**: max 12 findings with ID, severity, file/lines, problem, which requirement, concrete fix; only verified findings.

The agent read every file in `src/`, compared dictionary keys, computed contrast ratios and checked that the GitHub
links return HTTP 200. It returned 11 findings (F-01…F-11) and a list of things it verified as OK.

## How I verified the findings

- Contrast values recomputed with my own Node script (WCAG formula): `#1f6feb` on `#f7f7f5` = 4.32 (fail),
  `#1a5fd0` = 5.45 (pass), white on `#1a5fd0` = 5.85, `#8a8f98` field border on white = 3.25, `#6b7280` on `#1a1d23` = 3.49.
- F-01 checked by reading the raw `index.html`: title was "Personal website", `alt=""`, meta description empty.
- F-05, F-06, F-08 checked in the code and then in the browser after the fix (tests T-08, T-10, T-11, T-17).
- F-07: I agreed with the CSP part but checked the HSTS part against how InfinityFree issues free certificates
  (renewed by the host) — see R-09.
- F-11: I considered the cost of the proposed refactoring against the size of the project — see R-11.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | F-01: put the Kazakh default text into `index.html` (title, meta description, h1, alt, nav) so the page is meaningful before/without JS | accepted | Confirmed: raw HTML had an English title under `lang="kk"`, empty alt and description — a static check would fail "meaningful title" and "alt on every image" | commit `912bfc2`, `src/index.html`, T-12, T-14 |
| R-02 | F-05: add Privacy to the header navigation | accepted | NFR-02 says every section is one click from the header; Privacy was only in the footer | commit `991f69e`, `src/index.html`, T-16 |
| R-03 | F-04: language buttons' accessible name must contain the visible text ("KK — Қазақша") | accepted | WCAG 2.5.3 Label in Name; a voice user saying "click RU" would not match "Русский" | commit `991f69e`, `src/index.html` |
| R-04 | F-02: darken the accent colour to `#1a5fd0` | accepted | Recomputed: 4.32:1 → 5.45:1 on the page background; white on the button 5.85:1 | commit `28f1e57`, `src/css/style.css` |
| R-05 | F-03 + F-04: separate darker form-field border token; 44 px language buttons on mobile | accepted | Field border was 1.28:1 (needs 3:1 under WCAG 1.4.11), now 3.25:1 / 3.49:1; AGENTS.md promises 44 px targets | commit `28f1e57`, `src/css/style.css`, T-10 |
| R-06 | F-06: on Escape return focus to the menu button; close the menu on an outside click | accepted | Focus fell back to `<body>` when the focused link was hidden; checked with keyboard | commit `3797ee6`, `src/js/main.js`, T-11 |
| R-07 | F-08: limit `maxlength` or check the mailto URL length; do not always claim success | corrected | Kept `maxlength` (lowering it would cut real messages) and instead check the built URL against a 1900-character limit with a translated error; the status text now says the mail app *should* open and shows the address as a fallback | commit `fb27211`, `src/js/main.js`, `src/js/lang/*.js`, T-17 |
| R-08 | F-10: announce links that open a new tab | accepted | Advisory WCAG G201; a translated visually-hidden "(opens in a new tab)" was cheap to add | commit `816efbe`, `src/js/i18n.js`, T-07 |
| R-09 | F-07: add HSTS, CSP, nosniff and Referrer-Policy to `.htaccess` | corrected | Added CSP, nosniff, Referrer-Policy and X-Frame-Options inside `<IfModule mod_headers.c>`, but **left out HSTS**: the free certificate is managed by InfinityFree, and if it lapses, HSTS would lock visitors out for a year. `form-action 'self'` used instead of `'none'` to keep the form element valid. Whether the free host sends these headers is checked after deployment | commit `18cc652`, `src/.htaccess`, `docs/06_deployment.md` |
| R-10 | F-09: fill `docs/tests.csv` with a row for every AC | accepted | It was planned next; now 18 tests cover AC-01…AC-12 | `docs/tests.csv`, `docs/04_testing.md` |
| R-11 | F-11: move shared values (email, URLs, stack) into a common `I18N_COMMON` object | rejected | For a 2-project site this adds a second data source and merge logic for little gain; a changed email means 3 edits that the key check and T-09/T-07 tests would catch. Keeping each dictionary self-contained also lets one language show different link labels or URLs later. Will revisit if the content grows | `src/js/lang/*.js` unchanged on this point |

Summary: **8 accepted** (R-01…R-06, R-08, R-10), **2 corrected** (R-07, R-09), **1 rejected** (R-11).

The agent's extra remark that `xmlns="http://www.w3.org/2000/svg"` in the SVG files might look like an `http://` asset
was checked: it is an XML namespace identifier, not a loaded resource, and must stay. No change.

## Other AI-assisted decisions during the project

- The assistant refused to publish my phone number (privacy rule) — `ai/exchange-02.md`.
- It left out a project that names another author — `ai/exchange-02.md`, `ai/exchange-03.md`.
- It corrected its own false statement about when the wireframes were drawn — `ai/exchange-03.md`.
