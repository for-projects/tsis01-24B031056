---
id: 7
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: debugging
---
## Prompt summary

I had re-uploaded the site after the form refactoring (exchange 6) and asked the assistant to check it. It found that
the browser still showed the old form, traced it to the host's 30-day cache headers, reproduced the resulting crash
locally, fixed it and prepared a new upload.

## Exact prompt

> Жүктедім, тексер

## Complete response

Нақты бір қате табылды (D-06) және түзетілді. Сайтты тағы бір рет жүктеу керек болады.

### Не болды

- Серверде жаңа файлдар тұр (тексердім: HTML-де Email өрісі жоқ), бірақ браузер ескі форманы көрсетіп тұрды.
- Себебі: InfinityFree барлық файлға `Cache-Control: max-age=2592000` береді, яғни браузер оларды **30 күн** кэштейді. Сайтты бұрын ашқан адам бір ай бойы ескі нұсқаны көреді.
- Ең қауіптісі — HTML жаңарып, `main.js` кэштен ескі күйінде алынған жағдай. Мұны жергілікті түрде қайталап көрдім:
  - `TypeError: Cannot read properties of undefined (reading 'addEventListener')` шықты;
  - форманың тексерісі мүлде іске қосылмады;
  - бос форма жіберілгенде деректер URL-ге түсті (`?name=&message=`).

### Қалай түзеттім

1. Барлық CSS/JS/SVG сілтемелеріне нұсқа белгісі қосылды: `?v=20261206b`. Жаңа нұсқа шыққанда белгі өзгереді, сонда браузер ескі файлды емес, жаңасын алады. Бұл ереже `AGENTS.md`-ға жазылды.
2. `.htaccess` енді HTML-ге `Cache-Control: no-cache` береді, яғни бет әр кірген сайын тексеріледі.
3. Формаға резервтік `action="mailto:…"` қосылды. JS істен шықса, деректер URL-ге түспейді, пошта бағдарламасы ашылады. CSP `form-action` соған сай жаңартылды.

Жергілікті тексердім: барлық файл `?v=` белгісімен 200 кодын қайтарады, бос форма 2 қате көрсетеді, URL өзгермейді. Қайталау қадамдары мен түзету `docs/evidence/defect-d06-cache.md`-да.

### Сенен керегі

`htdocs-upload.zip` қайта жасалды. Оны бұрынғыдай **htdocs ішінен** Zip & Extract арқылы жүкте. Бұл жолы `.htaccess`, `index.html` және `404.html` өзгерді.

Жүктеп болғанда айт. Хостингте жаңа кэш тақырыптарын тексеремін, сосын есептер мен презентацияға көшемін.

## Output used

Commit "Fix stale cached JS breaking the form: versioned asset URLs, no-cache HTML, mailto fallback (D-06)",
`docs/evidence/defect-d06-cache.md`, the `?v=` rule in `AGENTS.md`.

## Problems found

- The cause was outside my code (host cache policy), so it only showed up on the real hosting after a second release —
  local testing could not have found it.
- Versioned URLs must be bumped by hand on every release; forgetting it brings the bug back (written into `AGENTS.md`).
- Whether InfinityFree lets `.htaccess` override its own `Cache-Control` header has to be checked on the hosted site.

## Changes made

`src/index.html` (versioned asset URLs, form `action`/`method`/`enctype`), `src/404.html`, `src/.htaccess`
(no-cache for HTML, CSP `form-action 'self' mailto:`), `AGENTS.md`.

## Verification sources

- Response headers read with `fetch` on https://infoaboutme.kesug.com (`max-age=2592000`, `expires … 2027`).
- Local reproduction with new HTML + previous `main.js`: TypeError in the console, URL `?name=&message=`.
- Local check after the fix: assets 200 with `?v=20261206b`, 2 errors on empty submit, URL unchanged.
