---
id: 4
date: 2026-12-06
tool: Claude Code (Claude desktop app) — review sub-agent (general-purpose agent started by Claude Code)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: review
---
## Prompt summary

Claude Code started a separate read-only review agent and gave it the repository map, the hosting and privacy
constraints, the automated-grader rules and the review criteria (requirements, security, accessibility,
maintainability), and asked for at most 12 verified findings with concrete fixes. This is the context-engineered
prompt described in `docs/05_ai_review.md`.

## Exact prompt

```
You are reviewing a small static personal website for a university assignment. Do NOT modify any files — read only.

Repository root: C:\Users\bolat\Desktop\tsis soft\tsis01-StudentID

Repository map:
- src/index.html — single page; structure only, text injected via data-i18n / data-i18n-attr / data-render hooks
- src/js/i18n.js — language engine (detectLang, apply, renderers, safeLink, localStorage, history.replaceState)
- src/js/main.js — mobile menu, contact form validation (opens mailto:), footer year
- src/js/lang/kk.js, ru.js, en.js — content dictionaries (window.I18N.kk/ru/en), must have identical keys
- src/css/style.css — styles
- src/.htaccess, src/404.html, src/assets/*.svg
- docs/requirements.csv — FR/NFR/US/AC requirements; AGENTS.md — conventions and acceptance criteria

Constraints: hosted on InfinityFree free plan (static + PHP, no outgoing mail), served over HTTPS; no frameworks; repo is public; must not publish phone, address, grades. An automated grader requires: data-testid="lang-kk|lang-ru|lang-en" buttons on every main page, data-testid="menu" on the mobile menu button, switching language changes <html lang> to kk/ru/en, data-section blocks intro/education/subjects/activities/projects/plans/contact/privacy, meta charset utf-8, viewport meta, meaningful <title>, alt on every image, no horizontal scroll at 375px, no http:// assets, no broken links.

Task: review the code against (1) the requirements in docs/requirements.csv and the grader rules above, (2) security, (3) accessibility (WCAG 2.2 AA basics), (4) maintainability. Read all files in src/ fully.

Output format: a numbered list of findings, at most 12, most important first. For each: an ID (F-01…), severity (high/medium/low), the file and line(s), the concrete problem, why it matters (which FR/NFR/AC or rule), and a concrete suggested fix (short code snippet if helpful). Only report things you actually verified in the code; say "uncertain" if you are not sure. Do not pad the list with trivia. End with a one-paragraph overall assessment.
```

## Complete response

I read every file in `src/` in full, along with `docs/requirements.csv`, `AGENTS.md` and `docs/tests.csv`. I modified nothing. Checks I ran myself:
- **Dictionaries:** a deep key comparison, including array lengths, shows kk, ru and en have identical keys.
- **Colour contrast:** I computed the ratios with the WCAG formula.
- **Links:** the three GitHub URLs each return HTTP 200.

### Findings

**F-01 (high): the page source has empty or English placeholders that only JavaScript replaces**
- **Where:** `src/index.html` lines 2, 6, 7, 60 and 68–69.
- **Problem:** without JavaScript, the page has these values:
  - `<title>` is "Personal website", in English, while `<html lang="kk">`.
  - `<meta name="description" content="">` is empty.
  - The avatar has `alt=""`.
  - The `<h1>` and all section headings and text are empty.
- **Why it matters:**
  - The grader rules ask for a meaningful `<title>` and alt text on every image. AC-12 asks for non-empty alt text.
  - A grader that reads the HTML without running JavaScript (common for meta, title and alt checks) will see empty values.
  - The English fallback under `lang="kk"` is also a language mismatch for screen readers.
- **Fix:** put the default Kazakh text directly in the HTML; i18n.js will still overwrite it when the language changes.
  ```html
  <title data-i18n="meta.title">Болатхан Лесбай — ҚБТУ студенті, C++ және спорттық бағдарламалау</title>
  <meta name="description" data-i18n-attr="content:meta.description" content="Болатхан Лесбайдың жеке сайты: ...">
  <h1 id="intro-title" data-i18n="intro.name">Болатхан Лесбай</h1>
  <img ... data-i18n-attr="alt:intro.avatarAlt" alt="Көк-күлгін фондағы «LB» инициалдары">
  ```

**F-02 (medium): accent-coloured text on the page background fails text contrast**
- **Where:** `src/css/style.css` lines 3, 7, 44, 109 and 105.
- **Problem:** `--accent #1f6feb` on `--bg #f7f7f5` is **4.32:1**, below the 4.5:1 minimum.
- **Affected text:** odd sections use `--bg`, so this hits the hero "eyebrow" greeting and the email/GitHub links in the Contact section (section 7). Project cards are fine because they sit on white (4.63:1).
- **Why it matters:** WCAG 1.4.3 (contrast), NFR-03.
- **Fix:** darken the accent slightly, e.g. `--accent: #1a5fd0;` (about 5.5:1 on `#f7f7f5`). Then re-check that white text on `.btn-primary` stays at 4.5:1 or above.

**F-03 (medium): form field borders are almost invisible**
- **Where:** `src/css/style.css` lines 9 and 156–159.
- **Problem:** input and textarea borders use `--border #e2e3e6` on white, which is **1.28:1**. The white field against the `#f7f7f5` section background adds almost nothing. Dark mode has the same issue (`#2b2f37` on `#1a1d23` is 1.26:1).
- **Why it matters:** WCAG 1.4.11 asks for 3:1 for the visual boundary of form controls (NFR-03, FR-10).
- **Fix:** add a separate token for field borders, e.g. `--field-border: #8a8f98;` in light mode and `#6b7280` in dark mode, and use it in `.field input, .field textarea`.

**F-04 (medium): language buttons' screen-reader names don't include their visible text**
- **Where:** `src/index.html` lines 38–40; `src/css/style.css` line 87.
- **Problem:** the visible text is "KK", "RU", "EN", but `aria-label` replaces the accessible name with "Қазақша", "Русский", "English". A voice-control user saying "click RU" won't match.
- **Why it matters:** WCAG 2.5.3 (Label in Name).
- **Fix:** `aria-label="KK — Қазақша"`, or remove `aria-label` and use `<abbr title="Қазақша">KK</abbr>`.
- **Also:** the buttons are 40×32 px. That passes WCAG 2.5.8 (24 px), but `AGENTS.md` requires 44 px touch targets. Use `min-height: 44px` at least in the mobile media query.

**F-05 (medium): Privacy is not reachable from the header**
- **Where:** `src/index.html` lines 26–33.
- **Problem:** the header nav has no Privacy link; it exists only in the footer (line 165). Intro is covered by the brand link.
- **Why it matters:** NFR-02 says every section must be reachable in one click from the header (on mobile, through the menu).
- **Fix:** add `<li><a href="#privacy" data-i18n="nav.privacy">Privacy</a></li>`. The `nav.privacy` key already exists in all three dictionaries.

**F-06 (medium): mobile menu loses focus when closed with Escape**
- **Where:** `src/js/main.js` lines 13–23.
- **Problem:**
  - Escape closes the menu but never returns focus to the toggle. If focus was on a nav link, that link becomes `display:none` and focus falls back to `<body>`.
  - The menu also doesn't close on an outside click.
- **Why it matters:** WCAG 2.4.3 (Focus Order) and 2.1.1, NFR-03, AC-11.
- **Fix:**
  ```js
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { close(); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) close();
  });
  ```

**F-07 (medium): no security headers in `.htaccess`**
- **Where:** `src/.htaccess` lines 1–9.
- **Problem:** the HTTPS redirect is correct. But there is no HSTS, no Content-Security-Policy, no `X-Content-Type-Options` and no `Referrer-Policy`.
- **Why it matters:** NFR-05 ("served only over HTTPS", "no third-party scripts") is currently enforced only by convention. A CSP would enforce it.
- **Fix:**
  ```apache
  <IfModule mod_headers.c>
    Header always set Strict-Transport-Security "max-age=31536000"
    Header set Content-Security-Policy "default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self'; form-action 'none'; base-uri 'self'; frame-ancestors 'none'"
    Header set X-Content-Type-Options "nosniff"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
  </IfModule>
  ```
- **Uncertain:** I could not confirm that the InfinityFree free plan honours `mod_headers`. Wrapping the block in `<IfModule>` means it won't cause a 500 error if it doesn't. Verify with the browser dev tools after deploying.

**F-08 (medium/low): the contact form's mailto link can get too long, and success is always reported**
- **Where:** `src/index.html` line 143; `src/js/main.js` lines 66–74.
- **Problem:**
  - `maxlength="2000"` with Cyrillic text percent-encodes to about 12 KB in the `mailto:` URL. Many mail handlers, notably Outlook and Windows, are known to truncate or reject mailto URLs over about 2,000 characters. This is likely, not tested.
  - `status.textContent = t('form.sent')` runs every time, even if no mail app is registered.
- **Why it matters:** AC-09 expects a correctly filled form to open the mail app with a prepared email.
- **Fix:**
  - Lower `maxlength` (e.g. 500), or check the length of the built URL first. If it's too long, show the address and ask the user to copy the message.
  - Change the `sent` text to something conditional, e.g. "If your mail app did not open, write to …".

**F-09 (low): `docs/tests.csv` has no test rows**
- **Where:** `docs/tests.csv`, which contains only the header line.
- **Problem:** `AGENTS.md` says the site is "done when every AC-xx … has a PASS row in docs/tests.csv". Right now none of AC-01 to AC-12 is recorded.
- **Why it matters:** this is the project's own acceptance criterion and needs evidence.
- **Fix:** run each AC (especially AC-10 at 375 px and AC-11 keyboard-only) and add a row with result and evidence.

**F-10 (low): links open a new tab without warning**
- **Where:** `src/js/i18n.js` line 32.
- **Problem:** `target="_blank"` is required by AC-07, but nothing tells the user the link opens a new tab.
- **Why it matters:** WCAG 3.2.5 / G201 (advisory). It is confusing for screen-reader users.
- **Fix:** append a visually hidden translated hint, e.g. `a.appendChild(el('span','visually-hidden',' ' + (t('ui.newTab'))))`. Add a `ui.newTab` key to all three dictionaries and a `.visually-hidden` utility class.

**F-11 (low): the same data is copied into all three dictionaries**
- **Where:** `src/js/lang/kk.js`, `ru.js`, `en.js`, lines 95–124.
- **Problem:** the email (in `contact.email` and in `links`), the GitHub URLs, `stack` and project URLs are identical, and each language file repeats them. The email alone appears 6 times.
- **Why it matters:** NFR-07 (maintainability). The key check catches missing keys but not different values, so changing the email or a repo path means 3–6 coordinated edits.
- **Fix:** move non-translated values into a shared `window.I18N_COMMON = { email, github, projects:[{url,stack}] }`. Either merge it in `apply()`, or have renderers read URLs from it by index.

### Verified OK (not findings)
- **Grader markers:** all `data-testid` and `data-section` markers are present and correctly named.
- **Language switching:** `<html lang>` is set in `apply()`; the `?lang=` value is checked against the allowlist; the choice is saved to `localStorage`.
- **Safe rendering:** all dynamic content uses `textContent`, and `safeLink` only allows `https:` and `mailto:`.
- **Privacy:** no phone, address or grades.
- **Head and assets:** charset and viewport meta are present; no external fonts or scripts; reduced-motion and focus-visible are handled.
- **375 px width:** I checked the CSS arithmetic and see no horizontal overflow. The brand name shrinks thanks to `overflow:hidden`.

### Overall assessment
The site is in good shape. The structure is clean and semantic, content is cleanly separated from markup, and the dictionaries have identical keys. Untrusted values never reach `innerHTML`, and the link allowlist plus HTTPS redirect cover the main security points. The biggest risk is F-01: the page depends entirely on JavaScript for its title, description, alt text and headings, so a static-HTML grader or a no-JS visitor sees empty or English placeholders. Fix that first. Then fix the colour-contrast problems (F-02, F-03), the language-button label and size (F-04), the missing Privacy link (F-05) and the menu focus handling (F-06). Adding headers to `.htaccess` (F-07) and filling in `tests.csv` (F-09) would complete the security and evidence side. One more risk, uncertain: the `xmlns="http://www.w3.org/2000/svg"` namespace in the two SVG files is not a loaded asset and must stay, but a naive "no http://" text search could flag it. Be ready to explain that if the grader complains.

## Output used

8 suggestions accepted, 2 corrected, 1 rejected — see the table in `docs/05_ai_review.md` (R-01…R-11).

## Problems found

- I checked the agent's claim of "three GitHub URLs": two project links plus the GitHub profile link — correct.
- F-07's HSTS suggestion is risky on a free host whose certificate I do not control (rejected part, see R-09).
- F-08's "lower maxlength to 500" would cut real messages; a URL-length check is more precise (R-07).
- F-11 adds complexity disproportionate to the site's size (R-11 rejected).

## Changes made

Commits `912bfc2` (R-01), `991f69e` (R-02, R-03), `28f1e57` (R-04, R-05), `3797ee6` (R-06), `fb27211` (R-07),
`816efbe` (R-08), `18cc652` (R-09); tests in `docs/tests.csv` (R-10).

## Verification sources

- My own WCAG contrast computation in Node (values in `docs/05_ai_review.md`).
- Browser tests after the fixes: T-08, T-10, T-11, T-12, T-14, T-16, T-17 (`docs/tests.csv`).
- Raw `index.html` read before and after R-01.
