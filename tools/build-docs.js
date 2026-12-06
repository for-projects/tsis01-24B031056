/*
 * Builds submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown and CSV sources,
 * so the PDFs always say the same thing as docs/ and ai/.
 *
 *   npm install marked@14           (in any folder; then point NODE_PATH at its node_modules)
 *   node tools/build-docs.js        (run from the repository root)
 *
 * Needs Microsoft Edge or Google Chrome for headless printing and internet access for Mermaid (CDN) while building.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { marked } = require('marked');

const ROOT = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const out = (p) => path.join(ROOT, p);
const fileUrl = (p) => 'file:///' + path.join(ROOT, p).replace(/\\/g, '/');

const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium'
];
const browser = BROWSERS.find((b) => fs.existsSync(b));

function parseCsv(text) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function csvTable(p, title) {
  const rows = parseCsv(read(p));
  const head = rows.shift();
  return `<h3>${esc(title)} <small>(${esc(p)}, ${rows.length} rows)</small></h3>
<table class="csv"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n')}</tbody></table>`;
}

function md(p) {
  // Strip front matter of ai/ files into a small table.
  let src = read(p);
  let meta = '';
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    src = src.slice(fm[0].length);
    meta = '<table class="meta">' + fm[1].split('\n').map((l) => {
      const i = l.indexOf(':');
      return `<tr><th>${esc(l.slice(0, i))}</th><td>${esc(l.slice(i + 1).trim())}</td></tr>`;
    }).join('') + '</table>';
  }
  return meta + marked.parse(src);
}

function mermaid(p, caption) {
  return `<figure><pre class="mermaid">${esc(read(p))}</pre><figcaption>${esc(caption)} — source: ${esc(p)}</figcaption></figure>`;
}

function img(p, caption, cls = '') {
  return `<figure class="${cls}"><img src="${fileUrl(p)}" alt="${esc(caption)}"><figcaption>${esc(caption)} — ${esc(p)}</figcaption></figure>`;
}

const CSS = `
@page { size: A4; margin: 16mm 14mm; }
body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10.5pt; line-height: 1.45; color: #1c1d21; }
h1 { font-size: 20pt; margin: 0 0 6pt; } h2 { font-size: 15pt; border-bottom: 2px solid #1a5fd0; padding-bottom: 3pt; margin-top: 18pt; }
h3 { font-size: 12pt; margin-top: 12pt; } h3 small { font-weight: normal; color: #5b5e66; font-size: 9pt; }
.chapter { page-break-before: always; } .chapter:first-of-type { page-break-before: auto; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 8.8pt; page-break-inside: auto; }
tr { page-break-inside: avoid; } th, td { border: 1px solid #c9ccd2; padding: 3pt 5pt; text-align: left; vertical-align: top; }
th { background: #eef2fb; } table.csv td, table.csv th { font-size: 7.8pt; }
table.meta { width: auto; } table.meta th { width: 70pt; }
code { font-family: Consolas, monospace; font-size: 9pt; background: #f2f3f5; padding: 0 2pt; border-radius: 2pt; }
pre { background: #f6f7f9; border: 1px solid #e2e3e6; padding: 6pt; white-space: pre-wrap; word-break: break-word; font-size: 8.5pt; }
pre.mermaid { background: #fff; border: 0; text-align: center; }
blockquote { border-left: 3px solid #1a5fd0; margin: 6pt 0; padding: 2pt 8pt; color: #333; background: #f7f9fd; }
figure { margin: 8pt 0; text-align: center; page-break-inside: avoid; } figure img { max-width: 100%; max-height: 520pt; border: 1px solid #ddd; }
figure.phone img { max-height: 420pt; } figcaption { font-size: 8.5pt; color: #5b5e66; margin-top: 3pt; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
.cover h1 { font-size: 26pt; } .cover p { font-size: 12pt; margin: 3pt 0; } .cover .muted { color: #5b5e66; }
.toc li { margin: 2pt 0; }
`;

function page(title, body) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style>
<script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script></head><body>${body}
<script>if (window.mermaid) { mermaid.initialize({ startOnLoad: false, theme: 'neutral' }); mermaid.run(); }</script></body></html>`;
}

function cover(title, subtitle) {
  const s = JSON.parse(read('submission.json'));
  return `<section class="cover"><p class="muted">KBTU · Software Engineering · TSIS #01</p><h1>${esc(title)}</h1>
<p>${esc(subtitle)}</p><br>
<p><b>${esc(s.full_name)}</b> · Student ID ${esc(s.student_id)} · Group ${esc(s.group)}</p>
<p>Website: ${esc(s.site_url)}</p><p>Repository: ${esc(s.repo_url)}</p>
<p>Vibe-coding platform: ${esc(s.vibe_platform)} (model Claude Opus 5.5)</p>
<p class="muted">Release tag ${esc(s.release_tag)} · built ${new Date().toISOString().slice(0, 10)} from the Markdown/CSV sources in the repository</p></section>`;
}

function chapter(title, html) { return `<section class="chapter"><h2>${esc(title)}</h2>${html}</section>`; }

// ---------- 01_Report ----------
const report = page('TSIS #01 Report — Lesbay Bolatkhan', [
  cover('Vibe-Coded Personal Website — Report', 'Requirements, ethics, design, testing, AI review, launch and reflection'),
  chapter('Contents', `<ol class="toc"><li>Requirements baseline and Agile plan</li><li>Content, privacy and ethics</li>
<li>Software design and UML</li><li>Testing, security and quality (traceability)</li><li>AI workflow and agentic review</li>
<li>Deployment and launch</li><li>Reflection</li><li>Supervision checkpoints</li></ol>
<p>Every chapter is the Markdown file of the same name in <code>docs/</code>; the tables are <code>docs/requirements.csv</code> and <code>docs/tests.csv</code>.</p>`),
  chapter('1. Requirements baseline and Agile plan', md('docs/01_requirements.md') + csvTable('docs/requirements.csv', 'Requirements, user stories and acceptance criteria')),
  chapter('2. Content, privacy and ethics', md('docs/02_content_privacy.md')),
  chapter('3. Software design and UML', md('docs/03_design.md') +
    '<h3>Sitemap</h3>' + mermaid('docs/diagrams/sitemap.mmd', 'Sitemap') +
    '<h3>Wireframes</h3>' + img('docs/diagrams/wireframe-desktop.svg', 'Desktop wireframe') + img('docs/diagrams/wireframe-mobile.svg', 'Mobile wireframe') +
    '<h3>Sequence diagram</h3>' + mermaid('docs/diagrams/sequence-language-switch.mmd', 'Sequence diagram: language switching') +
    '<h3>Component diagram</h3>' + mermaid('docs/diagrams/components.mmd', 'Component diagram')),
  chapter('4. Testing, security and quality', md('docs/04_testing.md') + csvTable('docs/tests.csv', 'Traceability: acceptance criteria → tests → results') +
    '<h3>Test evidence</h3>' + img('docs/evidence/defect-d01-nav-wrap-800px.jpg', 'D-01 before the fix (800 px)') +
    img('docs/evidence/t18-d01-fixed-800px.jpg', 'D-01 after the fix (800 px)') +
    img('docs/evidence/t10-mobile-375-menu-open-ru.jpg', 'T-10: 375 px, menu open', 'phone') +
    img('docs/evidence/t11-keyboard-lang-en-focus.jpg', 'T-11: keyboard focus on the EN button')),
  chapter('5. AI workflow and agentic review', md('docs/05_ai_review.md')),
  chapter('6. Deployment and launch', md('docs/06_deployment.md') +
    img('docs/evidence/deployed-desktop-kk-1280.jpg', 'Hosted site, Kazakh, desktop') +
    img('docs/evidence/deployed-mobile-ru-375.jpg', 'Hosted site, Russian, 375 px', 'phone') +
    img('docs/evidence/deployed-mobile-en-menu-375.jpg', 'Hosted site, English, menu open', 'phone')),
  chapter('7. Reflection', md('docs/07_reflection.md')),
  chapter('8. Supervision checkpoints', md('docs/08_checkpoints.md'))
].join('\n'));

// ---------- 03_AI_Evidence ----------
const exchanges = fs.readdirSync(out('ai')).filter((f) => /^exchange-\d+\.md$/.test(f)).sort();
const rows = exchanges.map((f) => {
  const fm = (read('ai/' + f).match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
  const get = (k) => ((fm.match(new RegExp('^' + k + ':(.*)$', 'm')) || [, ''])[1]).trim();
  return `<tr><td>${esc(get('id'))}</td><td>${esc(get('date'))}</td><td>${esc(get('stage'))}</td><td>${esc(get('tool'))}</td><td>${esc(get('model'))}</td><td>ai/${esc(f)}</td></tr>`;
}).join('');
const evaluation = fs.existsSync(out('ai/evaluation.md')) ? md('ai/evaluation.md') : '';
const evidence = page('TSIS #01 AI Evidence — Lesbay Bolatkhan', [
  cover('AI Evidence', `Exact prompts and complete responses of ${exchanges.length} AI exchanges, with my evaluation`),
  chapter('Overview', `<table><thead><tr><th>#</th><th>Date</th><th>Stage</th><th>Tool</th><th>Model</th><th>File</th></tr></thead><tbody>${rows}</tbody></table>` + evaluation),
  ...exchanges.map((f) => chapter('Exchange ' + f.match(/\d+/)[0], md('ai/' + f)))
].join('\n'));

fs.writeFileSync(out('submission/.report.html'), report);
fs.writeFileSync(out('submission/.ai-evidence.html'), evidence);

function print(htmlRel, pdfRel) {
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files',
    '--virtual-time-budget=20000', '--print-to-pdf=' + out(pdfRel), fileUrl(htmlRel)], { stdio: 'ignore' });
  console.log(pdfRel, fs.statSync(out(pdfRel)).size, 'bytes');
}
print('submission/.report.html', 'submission/01_Report.pdf');
print('submission/.ai-evidence.html', 'submission/03_AI_Evidence.pdf');
fs.unlinkSync(out('submission/.report.html'));
fs.unlinkSync(out('submission/.ai-evidence.html'));
