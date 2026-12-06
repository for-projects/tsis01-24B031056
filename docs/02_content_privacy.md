# Content, privacy and ethics

## Content inventory (kk, ru, en)

All visible text lives in `src/js/lang/kk.js`, `ru.js` and `en.js`. The three files have identical keys
(checked with a Node script), so every item below exists in all three languages.

| # | Item | Section | kk | ru | en | Source | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C-01 | Name, greeting, short introduction | intro | ✔ | ✔ | ✔ | My own text, edited with AI | Me |
| C-02 | Avatar: "LB" initials on a gradient (SVG) | intro | alt ✔ | alt ✔ | alt ✔ | Drawn as SVG code in this repo | Me |
| C-03 | KBTU, programme, year of study | education | ✔ | ✔ | ✔ | My own information | Me |
| C-04 | IQanat High School of Burabay, graduation year | education | ✔ | ✔ | ✔ | My own information | Me |
| C-05 | 5 completed subjects with descriptions | subjects | ✔ | ✔ | ✔ | My notes, expanded with AI, checked by me | Me |
| C-06 | Hobbies: CS2, sudoku, logic puzzles, competitive programming | activities | ✔ | ✔ | ✔ | My own information | Me |
| C-07 | Achievements: maths olympiad prizes, STEM GO silver, football "Best Goalkeeper" ×2 | activities | ✔ | ✔ | ✔ | My own information | Me |
| C-08 | Extracurricular status (no clubs at the moment) | activities | ✔ | ✔ | ✔ | My own information | Me |
| C-09 | Projects: EcoCircle KBTU, Pomodoro timer + GitHub links | projects | ✔ | ✔ | ✔ | My repository github.com/for-projects/My_projects | Me |
| C-10 | Plans: ICPC, C++, own business | plans | ✔ | ✔ | ✔ | My own information | Me |
| C-11 | Email and GitHub link | contact | ✔ | ✔ | ✔ | My public accounts | Me |
| C-12 | Contact form labels, button, validation messages | contact | ✔ | ✔ | ✔ | Written for this site | Me |
| C-13 | Privacy statement | privacy | ✔ | ✔ | ✔ | Written for this site | Me |
| C-14 | Navigation, skip link, menu and language labels | header | ✔ | ✔ | ✔ | Written for this site | Me |
| C-15 | Page title and meta description | `<head>` | ✔ | ✔ | ✔ | Written for this site | Me |
| C-16 | 404 page text | 404.html | ✔ | ✔ | ✔ | Written for this site | Me |
| C-17 | Favicon "LB" (SVG) | `<head>` | — | — | — | Drawn as SVG code in this repo | Me |

There are **no photographs, certificates, third-party icons or other external items** on the site, so there is nothing
to license from others. The system font stack is used (no web fonts). See `LICENSES.md`.

## Public / private / omitted

| Detail | Classification | Reason |
| --- | --- | --- |
| Full name | Public | Needed to identify the site owner |
| University, programme, year | Public | Required content; general information |
| High school name and graduation year | Public | Required content; no class, address or ID |
| Completed subjects (names, what I learned) | Public | Required content |
| Grades / GPA / transcripts | **Omitted** | Forbidden by the brief; personal academic data |
| Achievements (olympiads, STEM GO, football) | Public | Truthful, my own; no certificates or scans |
| Certificates and diplomas (images) | **Omitted** | Documents may contain IDs and signatures |
| Hobbies | Public | Harmless, my choice |
| GitHub account | Public | Already public, shows my work |
| Email (lesbaybolatkhan@gmail.com) | Public | Chosen by me as the contact method |
| Phone number | **Omitted** | Forbidden by the brief; I asked for it at first and the AI refused (see `ai/exchange-02.md`) |
| Home address, city district | **Omitted** | Forbidden by the brief; safety |
| Student ID number | **Private** | In `submission.json`/README for grading only, not on the website |
| Date of birth, IIN, documents | **Omitted** | Identity-theft risk |
| Photos of me | **Omitted** | Initials avatar used instead; no private photos anywhere |
| Photos or names of other people | **Omitted** | No permission obtained, so none are published |

## Permissions

No information or photograph about any other person is published, so no permission was needed.
The anime-website project in my repository names another person as its author; it is **not** shown on the site,
so I do not present someone else's work as mine. Teammates of the football team are not named.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | What I did |
| --- | --- | --- |
| Oversharing | Phone, address or grades end up on a public site or in the public repo | Phone refused and removed even from the AI log; grep of the repo for the number returns nothing; privacy section on the site says what is not published |
| Copyright | Using photos, icons or fonts I have no right to | No external images, icons or fonts; avatar and favicon are my own SVG code; projects linked, not copied |
| False claims | AI "beautifies" text and invents achievements, technologies or roles | Every statement maps to my own message or my code (C-05, C-07, C-09); unclear projects removed; I read all three languages before launch |
| Bias in generated text | AI writes boastful or stereotyped text, or one language sounds better than the others | Same facts in all three dictionaries; neutral first-person tone; I review kk and ru myself |
| Account security | Hosting, GitHub or email accounts are taken over, or credentials leak into the repo | No credentials are ever written into files and the site needs no API keys or config secrets; passwords entered by me only; 2FA recommended on GitHub and email |
| Spam to my email | Publishing the email attracts spam | Accepted risk: it is a general-purpose address chosen for contact; the form does not expose any extra data |

## Contact method

The contact section shows my email as a `mailto:` link and my GitHub profile. The contact form validates name
and message in the visitor's language and then opens the visitor's own mail app with a prepared email.
It has no email field (removed after the manual test, D-05): the reply goes to the address the visitor's mail app
sends from. Nothing is stored or sent by the site itself, so no personal data of visitors is collected, and my phone number
and address are never shown.
