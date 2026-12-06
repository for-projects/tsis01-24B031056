# TSIS #01 personal website

## Student

- Student ID: 24B031056
- Name: Lesbay Bolatkhan
- Group: Tue, 13 - 16
- Programme: Computer Science and Software Engineering, KBTU, 3rd year

## Links

- Website: https://infoaboutme.kesug.com (InfinityFree free subdomain)
- Repository: https://github.com/for-projects/tsis01-24B031056
- Vibe-coding platform: Claude Code (Claude desktop app), model Claude Opus 5.5

## Scope

A static personal website in Kazakh, Russian and English that presents education at KBTU, previous high school,
completed subjects, hobbies, achievements, projects, future plans, contact links and a privacy statement.
It works on desktop and mobile (no horizontal scroll at 375 px) and is served over HTTPS from InfinityFree.

Not in scope: login/authentication, database, server-side email, analytics. Phone number, address, grades,
documents and private photos are intentionally not published (see `docs/02_content_privacy.md`).

## How to run

No build step. Any static server works:

```
python -m http.server 8765 --directory src
```

Then open http://localhost:8765/?lang=kk (or `ru`, `en`).

Deploy: upload the contents of `src/` (including the hidden `.htaccess`) to `htdocs/` on InfinityFree.

## Repository map

```
src/                  website, uploaded as-is to htdocs/
  index.html          page structure with data-i18n / data-render hooks
  js/i18n.js          language engine (switching, <html lang>, rendering lists)
  js/main.js          mobile menu, contact form validation
  js/lang/kk|ru|en.js all visible text, one dictionary per language
  css/style.css       styles (light/dark, responsive, reduced motion)
  .htaccess, 404.html HTTPS redirect and error page
docs/                 requirements, privacy, design, testing, AI review, deployment, reflection, checkpoints
  diagrams/           Mermaid sources, sitemap, wireframes
  evidence/           screenshots, initial prompt and first output
ai/                   exchange-01.md … AI exchanges with exact prompts and responses
submission/           files for grading (report, source links, AI evidence, demo, presentation)
tools/                build-docs.js (01_Report.pdf, 03_AI_Evidence.pdf from docs/ and ai/),
                      build-presentation.js (05_presentation.pptx); need Node with marked / pptxgenjs and Microsoft Edge
AGENTS.md             instructions for AI agents working on this repository
LICENSES.md           sources and licenses of reused items
submission.json       submission metadata
```


> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
