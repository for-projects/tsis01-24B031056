# Testing, security and quality

All tests with steps, expected/actual results and evidence are in [`tests.csv`](tests.csv). Every acceptance criterion
AC-01…AC-12 from `requirements.csv` has at least one test. Status on 2026-12-06: **28 tests executed (20 local, 7 on the hosted HTTPS site, 1 manual by another person), 28 PASS**
(one test, T-17, failed on its first run because of a mistake in the test itself; see Defects).

Not tested yet: Firefox, and Safari on iOS (the manual test used an Android phone).

## Automated checks

Environment: `python -m http.server` serving `src/`, Claude Code's built-in browser (Chromium), viewports 1280×800,
800×600 and 375×812.

| Check | How | Result |
| --- | --- | --- |
| Dictionary keys identical in kk / ru / en | Node script loading the three files and comparing flattened keys | identical |
| JavaScript syntax | `node --check src/js/i18n.js` and `main.js` | OK |
| `submission.json` is valid JSON | `JSON.parse` in Node | OK |
| Language switch, title, `<html lang>`, persistence, `?lang=` | in-page script (T-01…T-04) | PASS |
| Content completeness per language | subject cards with descriptions per language (T-06) | 5 / 5 / 5 |
| Links and anchors | project links https + `noopener` (T-07), 13 in-page anchors resolve (T-16) | PASS |
| Form validation and error handling | empty submit (T-08), over-long message (T-17) | PASS |
| Privacy | regex for phone-like numbers in all languages (T-09), plus `grep` of the whole repository | none found |
| Accessibility | alt in all languages (T-12), keyboard path and focus (T-11), contrast computed with the WCAG formula | PASS |
| Grader markers and head | 8 `data-section`, 4 `data-testid`, charset, viewport, title (T-14, T-15) | PASS |
| No `http://` URLs | scan of every `href`/`src` (T-13) | 0 found |
| Responsive | `scrollWidth == clientWidth` at 375 px and 800 px, menu behaviour (T-10, T-18) | PASS |

The in-page test script (run in the browser console on the page):

```js
// abbreviated: the full run results are in docs/evidence/automated-local-2026-12-06.json
const $ = s => document.querySelector(s);
$('[data-testid=lang-ru]').click();
console.assert(document.documentElement.lang === 'ru');                 // T-01
console.assert(['intro','education','subjects','activities','projects','plans','contact','privacy']
  .every(s => $(`[data-section=${s}]`)));                                // T-15
console.assert([...document.images].every(i => i.alt.trim()));          // T-12
console.assert([...document.querySelectorAll('[href],[src]')]
  .every(e => !(e.getAttribute('href') || e.getAttribute('src')).startsWith('http://'))); // T-13
console.assert(document.documentElement.scrollWidth <= document.documentElement.clientWidth); // T-10
```

## Manual user testing

Done on 2026-12-06 by **one other person** (a friend; their email address is left out of the public repository to protect their
privacy — only the first name they typed into the test form is visible in the screenshots) on **their own Android phone**, on the hosted HTTPS site, without help from me. They sent me screenshots of every step.

| # | Task | Result | Observation |
| --- | --- | --- | --- |
| 1 | Switch to Russian and back to Kazakh | Done | KK / RU buttons worked; Kazakh letters correct on the phone |
| 2 | Find which school I finished | Done | Found "IQanat High School of Burabay, 2024" in Education |
| 3 | Open one project on GitHub | Done | Opened the Pomodoro folder on github.com (new tab) |
| 4 | Send me a test message through the form | Done | Gmail opened with my address, subject "Сообщение с сайта — <name>" and their text; the email arrived. **They typed a fake address (`qwerty@gmail.com`) in the form's Email field, but the email was sent from their real Gmail account** |
| 5 | Find what the site does not publish | Done | Read the Privacy section (phone, address, grades, documents not published) |

What changed because of it: task 4 showed that the form's Email field is useless and misleading with a `mailto:` form —
the address cannot be verified and the reply goes to the account the mail app sends from anyway. The field was removed
(defect D-05, commit "Remove redundant email field from contact form after manual test"), see `ai/exchange-06.md`.
Screenshots of the test (without their email address) are in `docs/evidence/manual-test/`.

## Defects and corrections

| ID | Found by | Defect | Correction | Evidence |
| --- | --- | --- | --- | --- |
| D-01 | my test at 800 px (T-18) | After adding Privacy to the header (R-02), Russian nav words broke in the middle ("Образован-ие") between 860 and ~1100 px | Switch to the menu button below 1100 px; `white-space: nowrap` on nav links | `defect-d01-nav-wrap-800px.jpg` → `t18-d01-fixed-800px.jpg` |
| D-02 | test run 1 (T-17) | The test expected Kazakh text while the page was in English — the defect was in the test, not the site | Test now switches to Kazakh first; run 2 PASS | `automated-local-2026-12-06.json` |
| D-03 | agentic review | Missing title/alt/meta before JS, low contrast, focus loss, missing Privacy link, unchecked mailto length | Fixed as R-01…R-09 | `05_ai_review.md` |
| D-06 | my check of the hosted site after re-upload (T-27, T-28) | The host caches HTML and JS for 30 days; new HTML with an old cached `main.js` threw a TypeError and the form put its fields into the URL | Versioned asset URLs (`?v=`), `Cache-Control: no-cache` for HTML, `mailto:` fallback action on the form | `evidence/defect-d06-cache.md`, `ai/exchange-07.md` |
| D-05 | manual test (T-25) | The Email field accepted an unverifiable address; the real sender is the mail-app account | Field removed; name + message only (T-26) | `ai/exchange-06.md` |
| D-04 | my own reading | First design doc claimed the wireframes came before the prototype | Corrected to an honest statement | `03_design.md`, `ai/exchange-03.md` |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** `.htaccess` redirects every HTTP request to HTTPS (two conditions to avoid a loop behind InfinityFree's
  proxy). All asset URLs are relative; the only absolute URLs are `https://github.com/…` and `mailto:` — checked by T-13.
  Security headers (CSP `default-src 'self'`, nosniff, Referrer-Policy, X-Frame-Options) are set if the host allows
  `mod_headers`; HSTS deliberately not set (R-09). To be checked on the deployed site.
- **Input validation:** the form validates name (≥ 2 chars) and message (≥ 10 chars) with `maxlength`
  limits, messages in the current language and `aria-invalid`; nothing is sent to a server. All content is inserted with
  `textContent`, never `innerHTML`, and `safeLink` only renders `https:` and `mailto:` links, so no script injection is
  possible through the dictionaries. `?lang=` is checked against an allowlist.
- **Secrets:** the site needs no keys or passwords. The repository was searched for the phone number and for words like
  `password`, `token`, `api_key`, `secret` with `git grep` (only hit: the CSS comment "Design tokens"), and the whole git history for the phone number (0 hits). Hosting and GitHub passwords are typed by me only and never stored in files.
- **Authentication:** none (`has_auth: false`); there is no restricted content.
- **Graceful failure:** if the form script fails, the form's own `mailto:` action opens the mail app instead of putting data in the URL (D-06); unknown URLs → trilingual `404.html`; blocked `localStorage` → `try/catch` fallback; no
  JavaScript → Kazakh title/headings from the HTML plus a trilingual `<noscript>` notice; missing email → translated
  "not available" message; over-long message → translated error instead of a broken mailto.
- **Backup:** the full source and history are on GitHub; the release is tagged `v1.0`; the hosted files are a copy of `src/`.
