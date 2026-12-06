# Requirements baseline

The full list with stable IDs is in [`requirements.csv`](requirements.csv): 12 functional requirements (FR-01…FR-12),
8 non-functional requirements (NFR-01…NFR-08), 7 user stories (US-01…US-07) and 12 acceptance criteria (AC-01…AC-12).
This file explains the context they come from.

## Target audience

1. **Teachers and course staff** at KBTU who grade the work and want to see the student's background quickly.
2. **Fellow students and possible teammates** (ICPC team, hackathons, course projects) who want to see skills and code.
3. **Future employers or internship recruiters** who want a short, truthful profile and a way to make contact.
4. **Family and friends** in Kazakhstan who prefer Kazakh or Russian.

## User goals

| Audience | Goal | Covered by |
| --- | --- | --- |
| Teacher | Understand education and completed subjects in under a minute | FR-05, FR-06, US-03 |
| Teammate | See projects and open their source code | FR-08, US-04 |
| Recruiter | Read a concise profile and contact the student | FR-04, FR-10, US-05 |
| Any visitor | Read the site in Kazakh, Russian or English, on any device | FR-01…FR-03, NFR-01, US-01, US-02, US-06 |
| Keyboard / screen-reader user | Use the site without a mouse | NFR-03, US-07 |

## Scope

In scope: one public, static, single-page website with the sections required by the brief —
intro, education, completed subjects, hobbies/achievements/activities, projects, plans, contact and privacy —
fully translated into Kazakh, Russian and English; a 404 page; deployment to an InfinityFree free subdomain over HTTPS;
the engineering documentation in `docs/` and the AI evidence in `ai/`.

## Constraints

- **Time:** the work was done on a single day (6 December 2026, deadline 23:59 UTC+5).
- **Cost:** free tools only — InfinityFree free hosting and subdomain, free GitHub account; nothing is bought.
- **Hosting:** InfinityFree free plan — static files and PHP only, no outgoing email, files uploaded through File Manager or FTP.
- **Automated grading markers:** `data-testid="lang-kk|lang-ru|lang-en|menu"`, `data-section=…`, `<html lang>` must change.
- **Public repository:** nothing private or secret may be committed, including in history.
- **Tooling:** vibe-coded with Claude Code (Claude Opus 5.5); every generated line must be understood and checked by me.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | Not finishing before the deadline | High | High | Work in small committed steps; site first, then docs; keep scope minimal (no login) |
| RK-02 | Publishing private data (phone, grades) | Medium | High | Privacy classification in `02_content_privacy.md`; phone number refused even when I asked for it |
| RK-03 | Wrong or unnatural translations | Medium | Medium | I review kk/ru texts myself; one dictionary per language with identical keys |
| RK-04 | AI-generated false claims about me or my projects | Medium | High | Every claim comes from my own message or my repository; unclear projects left out |
| RK-05 | HTTPS / mixed-content or redirect problems on InfinityFree | Medium | Medium | Only relative and https: URLs; `.htaccess` redirect checked on the hosted site |
| RK-06 | Hosting downtime or account suspension | Low | High | Source and release tag kept on GitHub as backup |

## Exclusions

- No login, accounts or restricted area (`has_auth: false`) — a cosmetic login would get no credit and adds risk.
- No database, no server-side form processing, no analytics, no cookies.
- No phone number, home address, grades, documents, certificates or private photos.
- No paid domain; no CSS framework or external fonts (to keep the page small and free of third-party requests).
- Projects whose authorship I could not confirm (an anime site that names another author) and a small clock exercise are not shown.

## Backlog and iterations

Priorities: high = needed for the definition of done, medium = important, low = nice to have.

| Order | Item | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| 1 | Requirements, scope and privacy decisions | high | 1 | Done |
| 2 | Single-page structure with all `data-section` blocks and grader markers | high | 1 | Done |
| 3 | i18n engine: switching, `<html lang>`, title, remembered language, `?lang=` | high | 1 | Done |
| 4 | Real content in kk / ru / en (education, subjects, activities, projects, plans) | high | 1 | Done |
| 5 | Responsive layout and mobile menu | high | 1 | Done |
| 6 | Contact: email, GitHub, validated form | high | 1 | Done |
| 7 | Design documentation, UML, sitemap, wireframes | high | 2 | |
| 8 | Accessibility hardening (keyboard, focus, alt, reduced motion) | medium | 2 | |
| 9 | Agentic code review and fixes | high | 2 | |
| 10 | Tests (≥ 12) with evidence, manual test with another person | high | 2 | |
| 11 | Deployment to InfinityFree over HTTPS, hosted-site checks | high | 2 | |
| 12 | Report, AI evidence PDF, presentation, `v1.0` tag | high | 2 | |
| — | Optional: extra language, dark-mode toggle, blog | low | later | Not planned |

**Iteration 1** (morning of 6 Dec): items 1–6 — a working trilingual site on a local server.

**Iteration 2** (afternoon/evening of 6 Dec): items 7–12 — evidence, quality and launch.

What changed after each step and supervision checkpoint is recorded in [`08_checkpoints.md`](08_checkpoints.md).
Changes already made during iteration 1: phone number removed from scope (privacy rule), clock and anime projects removed,
contact email added, "sport" made specific as "football".
