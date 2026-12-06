// Builds submission/05_presentation.pptx (pptxgenjs).
// Usage: node tools/build-presentation.js   (pptxgenjs must be resolvable, e.g. via NODE_PATH)
// Optional: set PPTX_APPLY_THEME to the path of an apply_theme.js helper to write the theme colours.
"use strict";
const path = require("path");
const pptxgen = require("pptxgenjs");

const ROOT = path.join(__dirname, "..");
const ev = (f) => path.join(ROOT, "docs", "evidence", f);
const OUT = path.join(ROOT, "submission", "05_presentation.pptx");
const info = require(path.join(ROOT, "submission.json"));

const THEME = {
  name: "TSIS01 Navy",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B1F2A", lt1: "FFFFFF", dk2: "14213D", lt2: "EEF2F8",
    accent1: "1A5FD0", accent2: "E39B2D", accent3: "2E8B57", accent4: "C2413B",
    accent5: "5B6B85", accent6: "8FB3F0", hlink: "1A5FD0", folHlink: "5B6B85",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
pres.author = info.full_name;
pres.title = "TSIS #01 — Vibe-coded personal website";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

pres.defineSlideMaster({
  title: "Title dark",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.5, w: 8.8, h: 1.3, fontSize: 38, bold: true, color: C.background1, valign: "bottom", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.0, w: 8.8, h: 1.9, fontSize: 16, color: C.background2, valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Title only",
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9.0, h: 0.75, fontSize: 30, bold: true, color: C.text2, valign: "middle", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.1, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent5, align: "right" },
});

const sections = [];
function slide(master, section) {
  if (!sections.includes(section)) { pres.addSection({ title: section }); sections.push(section); }
  return pres.addSlide({ masterName: master, sectionTitle: section });
}
function text(s, t, o) { s.addText(t, Object.assign({ isTextBox: true, fontSize: 14, color: C.text1, valign: "top" }, o)); }
function card(s, x, y, w, h, name, fill) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || C.background2 }, line: { type: "none" }, objectName: name });
}
function badge(s, x, y, label, color) {
  s.addShape(pres.shapes.OVAL, { x, y, w: 0.5, h: 0.5, fill: { color }, line: { type: "none" } });
  text(s, label, { x, y, w: 0.5, h: 0.5, fontSize: 13, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
}
function bullets(items, size) {
  return items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 6, fontSize: size || 14 } }));
}

// 1. Title
{
  const s = slide("Title dark", "Introduction");
  s.addText("Vibe-coded personal website", { placeholder: "title" });
  s.addText([
    { text: `${info.full_name} · ${info.student_id} · ${info.group}`, options: { breakLine: true, bold: true } },
    { text: "TSIS #01 · KBTU · Software Engineering", options: { breakLine: true } },
    { text: info.site_url, options: { breakLine: true, color: C.accent6 } },
    { text: "Built with Claude Code · Kazakh, Russian and English", options: {} },
  ], { placeholder: "body" });
  s.addNotes("Introduce myself and the task: a personal website in three languages, built with an AI coding assistant, hosted for free over HTTPS, with full documentation.");
}

// 2. Overview + key numbers
{
  const s = slide("Title only", "Introduction");
  s.addText("The result at a glance", { placeholder: "title" });
  s.addImage({ path: ev("deployed-desktop-kk-1280.jpg"), x: 0.5, y: 1.25, w: 5.2, h: 3.25, altText: "Hosted site in Kazakh at 1280 px", objectName: "Desktop screenshot" });
  text(s, "infoaboutme.kesug.com, Kazakh version", { x: 0.5, y: 4.55, w: 5.2, h: 0.3, fontSize: 11, color: C.accent5, margin: 0 });
  const stats = [["3", "languages (kk / ru / en)"], ["8", "page sections"], ["28", "tests, all passing"], ["11", "AI review findings handled"]];
  stats.forEach(([n, l], i) => {
    const y = 1.25 + i * 0.85;
    card(s, 6.0, y, 3.5, 0.72, "Stat " + n);
    text(s, n, { x: 6.1, y, w: 0.9, h: 0.72, fontSize: 30, bold: true, color: C.accent1, valign: "middle", margin: 0, fontFace: THEME.headFontFace });
    text(s, l, { x: 7.0, y, w: 2.4, h: 0.72, fontSize: 13, valign: "middle", margin: 0 });
  });
  s.addNotes("One static page, no framework. Sections: intro, education, subjects, activities, projects, plans, contact, privacy.");
}

// 3. Development history
{
  const s = slide("Title only", "Development");
  s.addText("Development history — 6 December 2026", { placeholder: "title" });
  const steps = [
    ["1", "Plan", "Read the assignment, wrote requirements (12 FR, 8 NFR) and the privacy plan"],
    ["2", "Generate", "Iteration 1: HTML/CSS/JS prototype from a context-rich prompt"],
    ["3", "Review", "AI review agent: 11 findings — 8 accepted, 2 corrected, 1 rejected"],
    ["4", "Deploy", "InfinityFree, free subdomain, HTTPS, security headers"],
    ["5", "Test", "28 checks + a manual test by a friend on Android"],
    ["6", "Fix", "D-05 (form field) and D-06 (host cache) fixed and re-deployed"],
  ];
  s.addShape(pres.shapes.LINE, { x: 0.75, y: 1.65, w: 8.5, h: 0, line: { color: C.accent6, width: 2 } });
  steps.forEach(([n, h, d], i) => {
    const x = 0.5 + i * 1.5;
    badge(s, x + 0.0, 1.4, n, i >= 4 ? C.accent2 : C.accent1);
    text(s, h, { x, y: 2.05, w: 1.4, h: 0.4, fontSize: 16, bold: true, color: C.text2, margin: 0 });
    text(s, d, { x, y: 2.5, w: 1.4, h: 2.3, fontSize: 12, margin: 0 });
  });
  s.addNotes("Two iterations in one day. Iteration 1 = working prototype; iteration 2 = quality, review, launch and fixes after real-world testing.");
}

// 4. Key features
{
  const s = slide("Title only", "Development");
  s.addText("Key features", { placeholder: "title" });
  const f = [
    ["Three languages", "One page, JS dictionaries with identical keys; ?lang= links, choice saved, <html lang> updated"],
    ["Responsive", "Works from 375 px; menu button under 1100 px; no horizontal scroll"],
    ["Accessible", "Skip link, one h1, alt text, visible focus, aria-expanded, reduced motion, dark mode"],
    ["Secure and private", "HTTPS only, CSP and other headers, no tracking, no phone or address, privacy section"],
  ];
  f.forEach(([h, d], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.3 + Math.floor(i / 2) * 1.85;
    card(s, x, y, 4.4, 1.65, h);
    badge(s, x + 0.2, y + 0.2, String(i + 1), C.accent1);
    text(s, h, { x: x + 0.85, y: y + 0.2, w: 3.4, h: 0.5, fontSize: 17, bold: true, color: C.text2, valign: "middle", margin: 0 });
    text(s, d, { x: x + 0.85, y: y + 0.75, w: 3.4, h: 0.85, fontSize: 13, margin: 0 });
  });
}

// 5. Architecture
{
  const s = slide("Title only", "Development");
  s.addText("Architecture: static files, no build step", { placeholder: "title" });
  const boxes = [
    [0.5, 1.4, "index.html", "structure + hooks\n(data-i18n, data-section)"],
    [0.5, 3.1, "lang/kk · ru · en.js", "content dictionaries"],
    [3.7, 2.25, "i18n.js", "detect language, fill text,\nrender lists, set <html lang>"],
    [6.9, 1.4, "main.js", "menu, form check,\nmailto message"],
    [6.9, 3.1, ".htaccess", "HTTPS, CSP, 404,\nno-cache HTML"],
  ];
  boxes.forEach(([x, y, h, d]) => {
    card(s, x, y, 2.6, 1.3, h);
    text(s, h, { x: x + 0.15, y: y + 0.12, w: 2.3, h: 0.4, fontSize: 15, bold: true, color: C.accent1, margin: 0 });
    text(s, d, { x: x + 0.15, y: y + 0.55, w: 2.3, h: 0.7, fontSize: 12, margin: 0 });
  });
  // sizes must stay positive (a negative extent makes the file unopenable); flipV draws the upward arrow
  const arrow = (x, y, w, h, flipV) => s.addShape(pres.shapes.LINE, { x, y, w, h, flipV: !!flipV, line: { color: C.accent5, width: 1.5, endArrowType: "triangle" } });
  arrow(3.1, 3.2, 0.6, 0.55, true);
  arrow(3.1, 2.05, 0.6, 0.6);
  arrow(6.3, 2.1, 0.6, 0.45, true);
  text(s, "languagechange event", { x: 6.35, y: 2.75, w: 1.4, h: 0.3, fontSize: 10, color: C.accent5, margin: 0 });
  text(s, "Decision: plain HTML/CSS/JS instead of a framework — InfinityFree serves static files and I can explain every line.", { x: 0.5, y: 4.6, w: 9.0, h: 0.5, fontSize: 13, italic: true, color: C.text2, margin: 0 });
}

// 6. Challenges
{
  const s = slide("Title only", "Challenges");
  s.addText("Challenges and how they were solved", { placeholder: "title" });
  const rows = [
    ["D-01", "Menu words wrapped at 800 px", "Mobile menu from 1100 px, nowrap links", C.accent1],
    ["D-05", "Tester typed a fake email; the mail app sends from the real one", "Email field removed: name + message only", C.accent2],
    ["D-06", "Host caches files 30 days → new HTML + old JS crashed the form", "Versioned asset URLs, no-cache HTML, mailto fallback", C.accent4],
    ["SSL", "Free subdomain cannot get a custom certificate", "Host's system certificate; no HSTS (R-09)", C.accent5],
  ];
  text(s, "Problem", { x: 1.3, y: 1.2, w: 4.0, h: 0.3, fontSize: 12, bold: true, color: C.accent5, margin: 0 });
  text(s, "Fix", { x: 5.5, y: 1.2, w: 4.0, h: 0.3, fontSize: 12, bold: true, color: C.accent5, margin: 0 });
  rows.forEach(([id, p, f, col], i) => {
    const y = 1.55 + i * 0.85;
    card(s, 0.5, y, 9.0, 0.72, id);
    text(s, id, { x: 0.6, y, w: 0.7, h: 0.72, fontSize: 14, bold: true, color: col, valign: "middle", margin: 0 });
    text(s, p, { x: 1.3, y, w: 4.0, h: 0.72, fontSize: 13, valign: "middle", margin: 0 });
    text(s, f, { x: 5.5, y, w: 3.9, h: 0.72, fontSize: 13, valign: "middle", margin: 0, color: C.text2 });
  });
  s.addNotes("D-06 is the most interesting: it only appeared on the real host after the second upload. I reproduced it locally (TypeError, form data in the URL) before fixing it.");
}

// 7. Testing
{
  const s = slide("Title only", "Testing");
  s.addText("Testing: automated checks and a real user", { placeholder: "title" });
  s.addImage({ path: ev("manual-test/2-home-ru.jpg"), x: 0.5, y: 1.2, w: 1.75, h: 3.89, altText: "Tester's phone: Russian home page", objectName: "Phone screenshot 1" });
  s.addImage({ path: ev("manual-test/5-form-filled-ru.jpg"), x: 2.4, y: 1.2, w: 1.75, h: 3.89, altText: "Tester's phone: filled contact form", objectName: "Phone screenshot 2" });
  text(s, [
    { text: "28 tests, all PASS", options: { bold: true, fontSize: 18, color: C.accent3, breakLine: true } },
    ...bullets([
      "Languages, title and <html lang> in kk / ru / en",
      "375 px, 800 px, 1280 px; keyboard only",
      "HTTPS, headers, 404, no http:// assets on the host",
      "Manual test by a friend on Android: 5 of 5 tasks done",
      "Manual test found D-05; the second upload found D-06",
    ], 14),
  ], { x: 4.5, y: 1.25, w: 5.0, h: 3.8, margin: 0 });
}

// 8. AI use
{
  const s = slide("Title only", "AI use");
  s.addText("Working with AI: generate, then verify", { placeholder: "title" });
  const a = [["8", "accepted", C.accent3], ["2", "corrected", C.accent2], ["1", "rejected", C.accent4]];
  a.forEach(([n, l, col], i) => {
    const x = 0.5 + i * 1.5;
    card(s, x, 1.3, 1.35, 1.5, "Review " + l);
    text(s, n, { x, y: 1.35, w: 1.35, h: 0.85, fontSize: 40, bold: true, color: col, align: "center", valign: "middle", margin: 0, fontFace: THEME.headFontFace });
    text(s, l, { x, y: 2.2, w: 1.35, h: 0.4, fontSize: 13, align: "center", margin: 0 });
  });
  text(s, "AI review findings (R-01 … R-11)", { x: 0.5, y: 2.9, w: 4.4, h: 0.3, fontSize: 11, color: C.accent5, margin: 0 });
  text(s, bullets([
    "7 documented exchanges: planning, implementation, design, review, testing, refactoring, debugging",
    "Rejected: HSTS on a host-managed certificate; an over-engineered shared-data refactor",
    "Caught AI mistakes: a false claim about wireframe order, an invented reason for the tester",
    "Refused on purpose: publishing my phone number, claiming checkpoints that did not happen",
  ], 13), { x: 5.2, y: 1.3, w: 4.3, h: 3.8, margin: 0 });
}

// 9. Report summary
{
  const s = slide("Title only", "Summary");
  s.addText("What the report contains", { placeholder: "title" });
  const docs = [
    ["01", "Requirements", "FR, NFR, user stories, acceptance criteria"],
    ["02", "Content & privacy", "public / private / omitted data"],
    ["03", "Design", "sitemap, wireframes, UML, decisions"],
    ["04", "Testing", "28 tests, manual test, defects"],
    ["05", "AI review", "11 findings and actions"],
    ["06", "Deployment", "URL, HTTPS, host limitations"],
    ["07", "Reflection", "what I learned"],
    ["08", "Checkpoints", "none held; self-review"],
  ];
  docs.forEach(([n, h, d], i) => {
    const x = 0.5 + (i % 4) * 2.3, y = 1.3 + Math.floor(i / 4) * 1.85;
    card(s, x, y, 2.1, 1.65, "Doc " + n);
    text(s, n, { x: x + 0.15, y: y + 0.12, w: 1.8, h: 0.45, fontSize: 20, bold: true, color: C.accent1, margin: 0, fontFace: THEME.headFontFace });
    text(s, h, { x: x + 0.15, y: y + 0.6, w: 1.8, h: 0.35, fontSize: 14, bold: true, color: C.text2, margin: 0 });
    text(s, d, { x: x + 0.15, y: y + 0.95, w: 1.8, h: 0.65, fontSize: 12, margin: 0 });
  });
}

// 10. Conclusion
{
  const s = slide("Title dark", "Summary");
  s.addText("Lessons and known limitations", { placeholder: "title" });
  s.addText([
    { text: "AI wrote most of the code quickly; the value came from checking it on a real host and with a real user.", options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: "Limitations: the form opens the visitor's mail app (no email on the free plan); content needs JavaScript; manual upload; 30-day host cache.", options: { breakLine: true, paraSpaceAfter: 10, fontSize: 14 } },
    { text: `${info.site_url}  ·  ${info.repo_url.replace("https://", "")}`, options: { color: C.accent6, fontSize: 14 } },
  ], { placeholder: "body" });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  if (process.env.PPTX_APPLY_THEME) {
    const { applyTheme } = require(process.env.PPTX_APPLY_THEME);
    await applyTheme(OUT, THEME);
  }
  console.log("wrote", OUT);
})();
