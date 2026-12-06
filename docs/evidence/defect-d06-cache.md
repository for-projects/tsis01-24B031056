# D-06: stale cached JavaScript breaks the contact form

Found 2026-12-06 after re-uploading the release that removed the email field (D-05).

## Observation on the hosted site

- The browser kept showing the old form (with the Email field) although the server already had the new files:
  `fetch('/', {cache:'no-store'})` returned HTML without `cf-email`, while the page in the tab still had it.
- Response headers from InfinityFree for both HTML and JS:
  `cache-control: max-age=2592000, public, proxy-revalidate` and `expires: Tue, 05 Jan 2027 …` (30 days).

## Reproduction (local, http://localhost:8766/mix/)

New `index.html` (no email field) served together with the previous `js/main.js` (still validating `email`) —
exactly what a returning visitor gets when only the HTML is refreshed:

```
Uncaught TypeError: Cannot read properties of undefined (reading 'addEventListener')
    at main.js:60:28  at Array.forEach  at setupForm (main.js:59:25)
```

Result: validation never attached; submitting the empty form navigated to
`/mix/index.html?name=&message=&lang=kk` — the form fields ended up in the URL.

## Fix (commit "Fix stale cached JS breaking the form … (D-06)")

1. Every CSS/JS/SVG URL in `index.html` and `404.html` carries `?v=20261206b`; a new release changes the value,
   so browsers fetch the new file together with the new HTML.
2. `.htaccess` sends `Cache-Control: no-cache` for `*.html` so the HTML is revalidated on every visit.
3. The form has `action="mailto:…" method="post" enctype="text/plain"`, so if its script ever fails it opens
   the mail app instead of putting the message into the URL; CSP `form-action` allows `'self' mailto:`.

Local check after the fix: all assets load with `?v=20261206b` (200), empty submit shows 2 errors, URL unchanged.
