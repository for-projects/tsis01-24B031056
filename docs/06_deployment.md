# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan, account `if0_…`, free subdomain) | Hosts the website (`src/` uploaded to `htdocs/`) | https://infoaboutme.kesug.com | Yes — free subdomains are covered by InfinityFree's system-wide certificate (a custom certificate cannot be issued for them; checked in the SSL panel) |
| GitHub | Public source repository and backup | https://github.com/for-projects/tsis01-24B031056 | Yes |

No domain or hosting was bought. No hosting or GitHub credentials are stored in this repository.

## Public URL

https://infoaboutme.kesug.com — direct language links: `?lang=kk`, `?lang=ru`, `?lang=en`.

## Release tag

`v1.0` — created on the final commit after all documents are in place. The full 40-character SHA is
recorded in `submission/04_Demo.txt` and in the submission form (`git rev-parse v1.0`).

## Launch date

6 December 2026 (files uploaded through the InfinityFree File Manager from `htdocs-upload.zip`, a zip of `src/`).

## Screenshots

| Screenshot | What it shows |
| --- | --- |
| [`evidence/deployed-desktop-kk-1280.jpg`](evidence/deployed-desktop-kk-1280.jpg) | Hosted site, Kazakh, 1280 px desktop |
| [`evidence/deployed-mobile-ru-375.jpg`](evidence/deployed-mobile-ru-375.jpg) | Hosted site, Russian, 375 px phone |
| [`evidence/deployed-mobile-en-menu-375.jpg`](evidence/deployed-mobile-en-menu-375.jpg) | Hosted site, English, 375 px, menu open |

## Checks on hosted site

Run on 2026-12-06 in Claude Code's built-in browser (Chromium); raw results in
[`evidence/deployed-checks-2026-12-06.json`](evidence/deployed-checks-2026-12-06.json); tests T-19…T-24 in `tests.csv`.

| Check | Result |
| --- | --- |
| Page served over HTTPS; every asset (CSS, 5 JS files, avatar) returns 200 | PASS |
| `http://` URL ends on the `https://` URL | PASS |
| kk / ru / en: text, `<title>`, `<html lang>` switch; Kazakh letters (ә ғ қ ң ө ұ ү і) render; charset UTF-8 | PASS |
| All 8 `data-section` blocks and 4 `data-testid` markers present | PASS |
| No `http://` URLs; image loads and has alt text | PASS |
| Security headers sent: CSP `default-src 'self'`, `X-Content-Type-Options: nosniff`, Referrer-Policy, `X-Frame-Options: DENY` | PASS |
| Unknown path returns status 404 with the custom trilingual page | PASS |
| 375 px: no horizontal scroll, menu opens, language switch works | PASS |
| Console: no errors except the deliberate 404 request; no CSP violations | PASS |
| After the second and third upload (D-05, D-06): form has only name + message, HTML `Cache-Control: no-cache`, assets with `?v=20261206b` all 200 | PASS |
| Project links on GitHub (checked by the review agent: HTTP 200) | PASS |

A real Android phone was used in the manual test by another person (`04_testing.md`). Not checked: Firefox and Safari on iOS.

## Hosting limitations

- **Anti-bot JavaScript check:** on the first visit InfinityFree serves a small challenge page (`/aes.js`) that sets a cookie
  and reloads with `?i=1`. Browsers pass it automatically, but tools without JavaScript (e.g. `curl`) get an empty reply,
  so the HTTP→HTTPS redirect could only be verified in a browser. It also means the very first load is one round-trip slower.
- **New domain propagation:** InfinityFree warns that a new subdomain can take up to 72 hours to resolve everywhere;
  it already resolved and loaded on 6 December, but some networks may still have cached DNS.
- **No outgoing email** on the free plan — the contact form therefore opens the visitor's own mail app (design decision D-03).
- **No custom SSL** for free subdomains — the shared certificate is managed by InfinityFree, which is why HSTS is not used (R-09).
- **Free-plan limits:** daily hit limits and possible suspension for inactivity or abuse; the GitHub repository is the backup.
- **30-day browser cache:** InfinityFree sends `Cache-Control: max-age=2592000` for every file. This caused defect D-06;
  now HTML is sent with `no-cache` (our `.htaccess`, verified on the host) and CSS/JS/SVG use versioned URLs (`?v=`).
  Browsers that cached the HTML before this fix (only my test browser and the tester's phone) can still show the old
  page until a hard refresh.
- **Manual upload:** File Manager, no automatic deployment from GitHub, so after each change `src/` must be uploaded again.
