# Reflection (400-600 words)

## From first prompt to launch

My first prompt was not a request for code: I sent a screenshot of the assignment and asked the assistant to read the
course files and explain what had to be done. That was the most useful step: the guide
contains rules that are easy to miss — the exact `data-testid` and `data-section` markers, the repository layout, the
ban on phone numbers and grades, and "report only real tests and real checkpoints". The first generated version, after
"Иә, бастайық", was a skeleton with `TODO` text but already had the language engine and the grader markers.

Between that version and launch, almost everything visible changed. My real content replaced the placeholders, two
projects were removed because I could not honestly present them as my own, and the phone number I asked for was refused
because the brief forbids it. The agentic review changed more than I expected: the page source had an English title,
an empty description and empty `alt` text that only JavaScript filled in, the accent colour failed contrast, the menu
lost keyboard focus, and the header had no Privacy link. Fixing the last one created a new bug: Russian menu words broke
in the middle at about 800 px. I only found it because I tested an in-between width: a fix also needs testing. After launch,
the host's 30-day cache mixed new HTML with old JavaScript and broke the form; versioned file URLs fixed it.

## What I verified

I recomputed the colour contrast ratios myself, read the raw
HTML before and after the fixes, and ran 18 tests locally at 1280, 800 and 375 px and with the keyboard only. One test
failed because the test itself was wrong, and I recorded that instead of hiding it. After uploading to InfinityFree I ran
six more checks on the real HTTPS site: every file loads, the three languages and Kazakh letters display correctly,
the security headers are actually sent by the free host, the custom 404 page works and the phone layout has no
horizontal scroll. A friend then tested the hosted site on their own phone: all five tasks worked, but they typed a fake
address into the form while the email came from their real account, so I removed the useless email field.

I also corrected the AI where it was wrong or too confident: it suggested HSTS, which is risky when the certificate
belongs to the host; it suggested a shorter message limit when checking the URL length was the real fix; and it
proposed a refactoring that was too heavy for a two-project site.

## Remaining limitations

- The site needs JavaScript for most text; without it only the Kazakh title and headings and a notice are shown.
- The contact form depends on the visitor having a mail app; there is no server-side email on the free plan.
- InfinityFree adds an anti-bot check, caches files for 30 days and allows only manual uploads.
- None of the five teacher checkpoints took place, because I started on the deadline day. This is the biggest
  weakness of the process, not of the website.
- Firefox and Safari on iOS were not tested.

## Next improvement

First, I would start earlier and use the checkpoints, so that the teacher could correct the scope before the code.
Technically, the next step is a small build script that generates the static HTML for each language, so the content
is visible without JavaScript and search engines see all three versions. After that I would add a "Competitive
programming" section with my ICPC preparation and solved problems, because that is the part of my profile I care about most.
