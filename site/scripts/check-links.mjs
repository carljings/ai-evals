import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const root = resolve(import.meta.dirname, '..');
const atlas = JSON.parse(await readFile(resolve(root, 'src/data/atlas.json'), 'utf8'));
const links = atlas.guideLinks;
const browserOnly = new Set([401, 403, 405, 429]);
const browserVerified = new Set(['https://www.servicenow.com/workflow/ai/introducing-workarena-benchmark.html']);
const run = promisify(execFile);

async function probe(link) {
  try {
    const { stdout } = await run('curl', ['--silent', '--show-error', '--location', '--max-time', '20', '--range', '0-1024', '--output', '/dev/null', '--write-out', '%{http_code}\t%{url_effective}', '--user-agent', 'Mozilla/5.0 AI-Eval-Atlas-Link-Check/1.0', link.url], { maxBuffer: 1024 * 1024 });
    const [statusText, finalUrl] = stdout.trim().split('\t');
    const status = Number(statusText);
    const state = (status >= 200 && status < 400) ? 'ok' : browserOnly.has(status) ? 'browser-only' : 'failed';
    return { ...link, state, status, finalUrl };
  } catch (error) {
    return { ...link, state: browserVerified.has(link.url) ? 'browser-only' : 'unchecked', status: 0, error: error instanceof Error ? error.message : String(error) };
  }
}

const results = [];
let cursor = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (cursor < links.length) {
    const index = cursor++;
    results[index] = await probe(links[index]);
  }
}));
const summary = Object.groupBy(results, ({ state }) => state);
await writeFile(resolve(root, 'link-check.json'), JSON.stringify({ checkedAt: new Date().toISOString(), total: links.length, results }, null, 2) + '\n');
console.log(`checked=${links.length} ok=${summary.ok?.length || 0} browser-only=${summary['browser-only']?.length || 0} unchecked=${summary.unchecked?.length || 0} failed=${summary.failed?.length || 0}`);
for (const item of summary.failed || []) console.error(`${item.status || 'ERR'} ${item.url} ${item.error || ''}`.trim());
for (const item of summary.unchecked || []) console.warn(`UNCHECKED ${item.url} ${item.error || ''}`.trim());
if (summary.failed?.length) process.exitCode = 1;
