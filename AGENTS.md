# Agent instructions

## Scope

Static personal website for TSIS #01 (Software Engineering, KBTU) in Kazakh, Russian and English,
hosted on an InfinityFree free subdomain over HTTPS. Plain HTML, CSS and JavaScript — no build step,
no framework, no backend, no authentication. Everything in `src/` is uploaded unchanged to `htdocs/`.

Out of scope: login, database, server-side mail, analytics, third-party trackers.

## Commands

- Local preview: `npx --yes serve src` (or open `src/index.html` directly) and visit `http://localhost:3000/?lang=kk`.
- Dictionary check (all three languages have identical keys):
  `node -e "global.window={};['kk','ru','en'].forEach(l=>require('./src/js/lang/'+l+'.js'));"` then compare keys.
- Syntax check: `node --check src/js/i18n.js && node --check src/js/main.js`
- Deploy: upload the contents of `src/` (including `.htaccess`) to `htdocs/` in the InfinityFree File Manager.
- Before every upload, change the `?v=` value on all CSS/JS/SVG links in `src/index.html` (and `404.html`):
  the host caches these files for 30 days, so an unchanged URL would serve the old file next to the new HTML.
- Release: `git tag v1.0 && git push origin v1.0`; SHA for the form: `git rev-parse v1.0`.

## Conventions

- **Content is separate from presentation.** All visible text lives in `src/js/lang/{kk,ru,en}.js`;
  `index.html` holds structure with `data-i18n`, `data-i18n-attr` and `data-render` hooks; its static text is
  the Kazakh default (title, meta, headings, alt) so the page is meaningful before or without JavaScript —
  keep it in sync with `kk.js` when Kazakh text changes.
- The three dictionaries must have exactly the same keys. Never leave a key untranslated.
- Required markers for the automated grader must not be removed or renamed:
  `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`,
  `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- Switching language sets `<html lang>` to `kk`, `ru` or `en`.
- Only `https://` and `mailto:` links. No `http://` assets. No external fonts or CDNs.
- Every image has meaningful `alt` text (translated via `data-i18n-attr="alt:..."`).
- No phone number, home address, grades, documents, private photos, secrets or credentials anywhere in the repo.
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), visible focus, 44 px touch targets,
  respects `prefers-reduced-motion` and `prefers-color-scheme`.
- Commit messages: imperative, one logical change per commit (e.g. `Add Russian translations for subjects`).

## Acceptance criteria

The website is done when every `AC-xx` in `docs/requirements.csv` has a PASS row in `docs/tests.csv`, and:

- The public site opens over HTTPS with no broken links or missing assets.
- All content is complete in kk, ru and en, and the language can be switched from every main page.
- A 375 px wide screen has no horizontal scrolling; desktop layout works from 1024 px up.
- `<meta charset="utf-8">`, viewport meta and a meaningful translated `<title>` are present.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
