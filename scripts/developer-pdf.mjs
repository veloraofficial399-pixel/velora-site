#!/usr/bin/env node
/**
 * Developer PDF: every live Velora design with its code, demo link and GitHub repository, by price,
 * plus what changed since the previous sheet.
 *
 *   node scripts/developer-pdf.mjs [previous-sheet.json]
 *
 * Codes and order come from src/data/templates.ts (the live templates page). The previous sheet defaults to
 * scripts/developer-sheet-48.json (rows taken from the 48-design PDF of 23 Nov 2026). Designs are matched by
 * repository, so a design that only changed code shows as moved, not as removed + new.
 * Output: ~/Downloads/Velora-Premium-E-Invitation-Collection-<n>-designs.pdf, plus scripts/developer-sheet-<n>.json
 * (use that as the previous sheet next time). Needs Google Chrome and Playwright (from ~/Desktop/VL/_bn_work).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = await import(process.env.PLAYWRIGHT || join(homedir(), 'Desktop/VL/_bn_work/node_modules/playwright/index.mjs'));

const src = readFileSync(join(ROOT, 'src/data/templates.ts'), 'utf8');
const PLANS = [...src.matchAll(/(\w): \{ name: '([^']+)', price: (\d+) \}/g)].map(([, letter, name, price]) => ({ letter, name, price: +price, rows: [] }));
const plan = Object.fromEntries(PLANS.map((p) => [p.letter, p]));
for (const [, code, name, url, faith] of src.matchAll(/\['([A-E]\d+)', '([^']*)', '([^']*)', '([^']*)'\]/g)) {
  const slug = url.match(/velora-demo-[a-z]\d+/)[0];
  plan[code[0]].rows.push({ code, name, faith, demo: url.replace(/^https:\/\//, ''), repo: `github.com/veloraofficial399-pixel/${slug}` });
}
for (const p of PLANS) p.rows.sort((a, b) => +a.code.slice(1) - +b.code.slice(1));
const all = PLANS.flatMap((p) => p.rows);

// ---- compare with the previous sheet (by repository) ----
const prevFile = process.argv[2] || join(ROOT, 'scripts/developer-sheet-48.json');
const prev = JSON.parse(readFileSync(prevFile, 'utf8'));
const prevByRepo = Object.fromEntries(prev.map((r) => [r.repo, r]));
const nowByRepo = Object.fromEntries(all.map((r) => [r.repo, r]));
const added = all.filter((r) => !prevByRepo[r.repo]);
const removed = prev.filter((r) => !nowByRepo[r.repo]);
const moved = all.filter((r) => prevByRepo[r.repo] && prevByRepo[r.repo].code !== r.code)
  .map((r) => ({ ...r, was: prevByRepo[r.repo].code }));
const priceOf = (code) => PLANS.find((p) => p.letter === code[0])?.price;
const retired = (() => { // code gaps inside a plan (codes no longer used)
  const gaps = [];
  for (const p of PLANS) { const n = p.rows.map((r) => +r.code.slice(1)); for (let i = 1; i < Math.max(...n); i++) if (!n.includes(i)) gaps.push(p.letter + i); }
  return gaps;
})();

const rupee = (n) => '₹' + n.toLocaleString('en-IN');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const link = (t) => `<a href="https://${t}">${t}</a>`;

const table = (p) => `<h3>${rupee(p.price)} <span>— ${esc(p.name)}</span><em>${p.rows.length} designs</em></h3>
<table><thead><tr><th class="c">Code</th><th class="d">Design</th><th class="l">Live demo</th><th class="g">GitHub repository</th></tr></thead><tbody>
${p.rows.map((r) => `<tr><td class="c">${r.code}</td><td class="d"><b>${esc(r.name)}</b>${!prevByRepo[r.repo] ? '<u class="new">New</u>' : ''}<small>${r.faith}${prevByRepo[r.repo] && prevByRepo[r.repo].code !== r.code ? ` · was ${prevByRepo[r.repo].code}` : ''}</small></td>
<td class="l">${link(r.demo)}</td><td class="g">${link(r.repo)}</td></tr>`).join('')}
</tbody></table>`;

const changes = `<div class="chg"><h2>What changed since the previous sheet (${prev.length} designs)</h2>
<p><b>${added.length} new designs</b>${added.length ? ': ' + added.map((r) => `${r.code} ${esc(r.name)}`).join(' · ') : ''}.</p>
<p><b>${removed.length} removed</b>${removed.length ? ': ' + removed.map((r) => `${r.code} ${esc(r.name)} (${r.repo.split('/').pop()})`).join(' · ') + '. The repository stays on GitHub but is no longer offered.' : ''}</p>
<p><b>${moved.length} designs changed code</b> (same design and repository, new code). Clients who quote an old code mean the design below.</p>
<table class="mv"><tbody>${(() => {
  const cells = moved.map((r) => `<td><b>${r.was}</b> → <b>${r.code}</b>${priceOf(r.was) !== priceOf(r.code) ? ` <i>now ${rupee(priceOf(r.code))}</i>` : ''}<br><span>${esc(r.name)}</span></td>`);
  const rows = []; for (let i = 0; i < cells.length; i += 5) rows.push(`<tr>${cells.slice(i, i + 5).join('')}${'<td></td>'.repeat(Math.max(0, 5 - cells.slice(i, i + 5).length))}</tr>`);
  return rows.join('');
})()}</tbody></table>
${retired.length ? `<p class="gap">Codes not in use: ${retired.join(', ')}. They are skipped on purpose, so no code was reused for a different design.</p>` : ''}</div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Velora Premium E-Invitation Collection</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:14mm 14mm 16mm}*{box-sizing:border-box}
body{margin:0;font-family:Inter,Helvetica,sans-serif;color:#222;font-size:10.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.banner{border-radius:8px;padding:20px 24px 18px;color:#fff;background:#211c17}
.eyebrow{color:#C6A16B;font-weight:700;letter-spacing:.5em;font-size:9px;margin-bottom:8px}
.banner h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;margin:0;font-size:30px;line-height:1.1}.sub{opacity:.85;font-size:10.5px;margin-top:6px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0 8px}.stat{border:1px solid #ddd;border-radius:8px;padding:9px 12px}.stat b{font-size:15px;display:block}.stat span{font-size:9.5px;color:#555}
.note{font-size:9.4px;color:#444;line-height:1.55;margin:4px 0 2px}
.steps{border:1px solid #e3d6bf;background:#fbf7f0;border-radius:8px;padding:10px 14px;margin:10px 0 4px;font-size:9.6px;line-height:1.6}.steps ol{margin:4px 0 0 16px;padding:0}
.chg{border:1px solid #e3d6bf;border-radius:8px;padding:10px 14px 8px;margin:12px 0 0;break-inside:avoid}.chg h2{font-size:12.5px;margin:0 0 6px}.chg p{margin:4px 0;font-size:9.4px;line-height:1.5}
.mv td{border:0;border-bottom:1px solid #f0e8da;padding:4px 6px 4px 0;font-size:8.8px;width:20%}.mv span{color:#777;font-size:8.2px}.mv i{color:#a0522d;font-style:normal;font-weight:700}.gap{color:#777}
h3{font-size:14.5px;margin:20px 0 6px;font-weight:700;break-after:avoid}h3 span{font-weight:600;color:#444}h3 em{font-style:normal;font-weight:500;font-size:9.5px;color:#888;margin-left:8px}
table{width:100%;border-collapse:collapse}thead{display:table-header-group}tr{break-inside:avoid}
th{font-size:8px;letter-spacing:.09em;text-transform:uppercase;color:#777;text-align:left;padding:5px 4px 5px 0;border-bottom:1.4px solid #bbb;font-weight:700}
td{padding:7px 4px 7px 0;border-bottom:1px solid #e8e8e8;vertical-align:top}
.c{width:40px;font-weight:700}.d{width:175px}.d small{display:block;color:#888;font-size:8.4px;margin-top:2px}.l{width:200px}
a{color:#0b57b8;text-decoration:none;word-break:break-all}
.new{display:inline-block;text-decoration:none;background:#1a9d4b;color:#fff;border-radius:999px;font-size:7px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:2px 6px;margin-left:6px;vertical-align:1.5px}
.foot{border-top:1px solid #ddd;margin-top:18px;padding-top:6px;font-size:8.5px;color:#666}
</style></head><body>
<div class="banner"><div class="eyebrow">VELORA · DEVELOPER REFERENCE</div><h1>Premium E-Invitation Collection</h1>
<div class="sub">Every live design with its demo link and GitHub repository, by price · updated ${today}</div></div>
<div class="stats"><div class="stat"><b>${all.length}</b><span>live designs</span></div><div class="stat"><b>${all.length}</b><span>GitHub repos linked</span></div>
<div class="stat"><b>${PLANS.length}</b><span>price plans</span></div><div class="stat"><b>${rupee(PLANS[0].price)} – ${rupee(PLANS.at(-1).price)}</b><span>prices</span></div></div>
<p class="note"><b>Codes</b> are the ones clients see on the live templates page: <a href="https://velora-invitations.velorain.workers.dev/templates">velora-invitations.velorain.workers.dev/templates</a>. All links are clickable. All demos use fictional sample details. <u class="new" style="margin:0 4px 0 0">New</u> = added since the previous sheet.</p>
<div class="steps"><b>When a client books a design</b><ol>
<li>Find the client's design code below and open its GitHub repository. Check the "changed code" list first if the client quotes an old code.</li>
<li>Make a copy for the client (clone into a new repository). Never edit the master repository.</li>
<li>Change names, parents, dates, venues, map links, photos and music. Keep the "Crafted by Velora" credit.</li>
<li>Deploy the copy to Cloudflare Workers as <b>bride-groom.velorain.workers.dev</b> and add a 1200×630 link-preview image.</li>
</ol></div>
${changes}
${PLANS.map(table).join('')}
<div class="foot">Velora · Internal use — wedding invitation development team</div>
</body></html>`;

const out = join(homedir(), 'Downloads', `Velora-Premium-E-Invitation-Collection-${all.length}-designs.pdf`);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="width:100%;font-size:7.5px;color:#999;padding:0 14mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>Velora · Premium E-Invitation Collection</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
});
await browser.close();
writeFileSync(join(ROOT, `scripts/developer-sheet-${all.length}.json`), JSON.stringify(all.map(({ code, name, demo, repo }) => ({ code, name, demo, repo })), null, 1));
console.log('wrote', out);
console.log(`${all.length} designs · ${added.length} new · ${removed.length} removed · ${moved.length} changed code · gaps: ${retired.join(' ') || 'none'}`);
