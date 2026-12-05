---
id: 1
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: planning
---
## Prompt summary

I gave the assistant a screenshot of the TSIS assignment page in MS Teams and the folder with the three course files
(Lesson 14 slides, TSIS #01 Submission Guide, tsis01-template zip) and asked it to open everything and explain
what has to be done and how. The assistant read both PDFs and unpacked the template before answering.

## Exact prompt

> клод, проект жасауға көмегің керек, мынау проекттің берілген тапсырмасы, ал файлдарды мен рабочи столға папкаға салып қойдым, бәрін ашып қарап, не істейміз, қалай істейміз толық түсіндіріп бере аласын ба?
>
> [attached: screenshot of the TSIS assignment page — due today 23:59, 8 points, "Full AI use allowed",
> attachments: Lesson 14 - Software Engineering - TSIS 01.pdf, MS Forms for answers, TSIS #01 Submission Guide 1.pdf, tsis01-template 1.zip]

## Complete response

Үш файлды да ашып оқып шықтым. Ең бастысы: **дедлайн бүгін, 6 желтоқсан, 23:59 (UTC+5)**. Уақыт тығыз, бірақ үлгереміз.

### Тапсырманың мәні

Өзің туралы **жеке сайт** жасайсың. Оны AI көмегімен («vibe coding») жасап, бүкіл инженерлік процесті құжаттауың керек. Сайттың өзі жұмыстың жартысы ғана. Гайдта былай жазылған: құжаттарсыз тұрған сайт аяқталмаған жұмыс болып саналады.

**Тексеретіні тек мыналар:** жалпыға ашық GitHub репо + MS Forms-тағы жауап. Сайтты скрипт нақты браузерде автоматты түрде тексереді.

### Сайтқа қойылатын талаптар

- **3 тіл:** қазақша, орысша, ағылшынша. Әр беттегі ауыстыру батырмаларында `data-testid="lang-kk"`, `lang-ru`, `lang-en` белгілері болуы керек. Тіл ауысқанда `<html lang>` те өзгеруі тиіс.
- **Бөлімдер** `data-section` белгісімен: `intro`, `education` (KBTU, мамандығың, мектебің), `subjects` (өткен пәндер), `activities` (хобби, жетістіктер, үйірмелер), `projects`, `plans`, `contact`, `privacy`.
- Мобильдік нұсқа: 375px экранда көлденең скролл болмауы керек. Барлық суретте `alt` мәтіні болады. `utf-8` пен viewport мета-тегтері қойылады.
- **Жарияламайтындар:** телефон, мекенжай, бағалар, құжаттар, жеке фотолар.
- **Хостинг:** InfinityFree, тегін субдомен, HTTPS. Ештеңе сатып алмайсың.
- Логин міндетті емес. Оны қоспаймыз, солай қауіпсіз әрі тезірек.

### Репо құрылымы (шаблон дайын)

Шаблонда барлық файл бар, бірақ іші бос. Толтыратындарымыз:

| Файл | Ішіндегісі |
|---|---|
| `src/` | сайттың өзі (HTML/CSS/JS) |
| `docs/01_requirements.md` + `requirements.csv` | кемінде 8 FR, 6 NFR, 6 user story, Given/When/Then критерийлері, 2 итерация |
| `docs/02_content_privacy.md` | контент тізімі, public/private бөлу, тәуекелдер |
| `docs/03_design.md` + `diagrams/` | sitemap, wireframe-дар, 2 Mermaid диаграммасы, 2 дизайн шешімі |
| `docs/04_testing.md` + `tests.csv` | кемінде 12 тест, PASS/FAIL, скриншоттар |
| `docs/05_ai_review.md` | AI code review: 3 қабылданған, 1 түзетілген, 1 қабылданбаған ұсыныс |
| `docs/06_deployment.md`, `07_reflection.md` (400–600 сөз), `08_checkpoints.md` | деплой, рефлексия, чекпоинттар |
| `ai/exchange-01…06.md` | AI-мен 6 нақты сөйлесу (prompt + толық жауап) |
| `submission/` | `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx` |
| `submission.json`, `README.md`, `AGENTS.md`, `LICENSES.md` | метадеректер |

### Қалай жасаймыз

1. **Мен жасаймын:** талаптарды, дизайнды, диаграммаларды жазамын, сайтты кодтаймын. Vibe-платформа ретінде осы Claude Code-ты көрсетеміз. Осы чаттағы нақты сұрақ-жауаптар `ai/exchange-*.md` файлдарына түседі.
2. **Git:** коммиттерді бірден емес, кезең-кезеңімен жасаймыз. Бұл талап.
3. **Сен жасайсың, себебі тек сенің аккаунттарыңмен болады:** GitHub-та `tsis01-<StudentID>` атты **public** репо ашасың. InfinityFree-де тіркеліп, субдомен аласың. Файлдарды File Manager арқылы жүктейсің. Құпиясөздерді мен енгізбеймін.
4. **Тестілеу:** автоматты тексерулерді мен жасаймын. **Бір досыңа** сайтты телефоннан ашқызып тексертуің керек, бұл міндетті талап.
5. **Соңы:** PDF-тер мен PPTX-ті жасаймын, `v1.0` тегін қоямыз. MS Forms-ты сен толтырасың, оған 40 таңбалы SHA керек.

### Маңызды ескерту (integrity)

Гайдта нақты жазылған: тек **болған** тестерді, AI-мен **нақты** сөйлесулерді және **нақты** чекпоинттарды жаз. Мұғаліммен чекпоинттар болмаса, «болған жоқ» деп шынын жазамыз. Ойдан шығарылған дерек тапсырманы бұзады. Сонымен қатар біреумен бірдей сайт жасасаң, екеуің де курстан құлайсыңдар. Сондықтан дизайн мен мәтін сенің шынайы мәліметіңе құрылуы керек.

### Бастау үшін маған керегі

- **Student ID**, толық аты-жөнің, **топ**: `Tue, 13 - 16`, `Tue, 16 - 19` немесе `Thu, 14 - 17`
- KBTU-дағы мамандығың, курсың, бітірген мектебің
- Өткен пәндерің (4–6 пән) және әрқайсысынан не үйрендің
- Хоббилерің, жетістіктерің, үйірмелерің
- Жобаларың (GitHub сілтемесі болса, сол да)
- Болашақ жоспарларың
- Байланыс: жалпыға көрсетуге қарсы емес email немесе LinkedIn/GitHub
- Сайттың стилі қалай болсын: минималистік, түрлі-түсті, қараңғы т.б.

Мәліметтерді жіберсең, бірден бастаймын. Сен сол уақытта GitHub репо мен InfinityFree аккаунтын аша бер.

## Output used

- The task breakdown (8 assessed tasks mapped to the template files) became the working plan.
- Decisions taken from this answer: no authentication (out of scope), Claude Code as the vibe-coding platform,
  InfinityFree free subdomain with HTTPS, staged commits instead of one upload.

## Problems found

- The answer said "2 Mermaid diagrams" — the guide accepts Mermaid **or** PlantUML; Mermaid was chosen, not required.
- The deadline (6 Dec 2026, 23:59 UTC+5) leaves less than one day, so the two-iteration plan has to be compressed
  into the same day. This affects how honestly the checkpoints file can be filled (see docs/08_checkpoints.md).

## Changes made

- Copied the course template into `tsis01-StudentID/` and initialised the git repository.

## Verification sources

- `Lesson 14 - Software Engineering - TSIS 01.pdf` (slides on T1–T8, submission package, definition of done)
- `TSIS #01 Submission Guide 1.pdf` (repository structure, file formats, automated-check markers, integrity rules)
- `tsis01-template 1.zip` (file list compared with the guide's repository structure)
