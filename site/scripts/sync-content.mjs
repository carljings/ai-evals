import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const appendix = await readFile(resolve(root, '../work/top20/appendix.md'), 'utf8');
const guide = await readFile(resolve(root, '../outputs/AI评测排行榜与方法论全景指南_20260828.md'), 'utf8');
const selection = await readFile(resolve(root, '../work/model-selection.md'), 'utf8');
const updatesSource = await readFile(resolve(root, '../work/model-updates.md'), 'utf8');
const clean = (value) => value.replace(/[—–]/g, '-').replace(/\*\*/g, '').trim();
const categoryFor = (key) => ({ A: '综合与偏好', B: '代码与工程', C: '推理与知识', D: 'Agent 与工具', E: '多模态', F: '安全与行业' })[key] || '其他';
const linksFrom = (value) => [...value.matchAll(/\[([^\]]+)\]\((https?:[^)]+)\)/g)].map((match) => ({ title: clean(match[1]), url: match[2] }));
const leaderboards = [];
const matches = [...appendix.matchAll(/^### ([A-F])(\d+)\.\s+(.+?)（(\d+)\/20）\s*$/gm)];
for (let index = 0; index < matches.length; index++) {
  const match = matches[index];
  const block = appendix.slice(match.index, matches[index + 1]?.index ?? appendix.length);
  const table = block.match(/^\|(.+)\|\s*\n\|[-:|\s]+\|\s*\n((?:\|[^\n]*\|\s*\n?)+)/m);
  const headers = table ? table[1].split('|').map(clean) : ['排名', '模型', '分数'];
  const rows = table ? table[2].trim().split('\n').map((line) => line.split('|').slice(1, -1).map((cell) => clean(cell))).filter((row) => row.length === headers.length) : [];
  const snapshot = clean(block.match(/- 快照：([^\n]+)/)?.[1] || '2026-08-28');
  const track = clean(block.match(/- 版本 \/ 赛道：([^\n]+)/)?.[1] || '官方赛道');
  const metric = clean(block.match(/- 指标：([^\n]+)/)?.[1] || '官方分数');
  const sources = linksFrom(block.match(/- 官方来源：([^\n]+)/)?.[1] || '');
  leaderboards.push({ id: `${match[1].toLowerCase()}${match[2]}`, category: categoryFor(match[1]), title: clean(match[3]), count: Number(match[4]), snapshot, track, metric, source: sources[0]?.url || '', sources, headers, rows });
}
const absenceBlock = appendix.match(/^## G\. 为什么没有 Top 20\s*$([\s\S]*?)^## H\./m)?.[1] || '';
const noTop20 = absenceBlock
  .split('\n')
  .filter((line) => /^\|[^-]/.test(line) && !line.includes('| 分组 |'))
  .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
  .filter((cells) => cells.length === 5)
  .map(([category, title, whatToCheck, reason, sourceCell]) => ({
    title: clean(title),
    category: clean(category),
    whatToCheck: clean(whatToCheck),
    reason: clean(reason),
    sources: linksFrom(sourceCell)
  }));
const updates = [...updatesSource.matchAll(/^## ([a-z0-9-]+) \| (.+)$/gm)].map((match, index, matches) => {
  const block = updatesSource.slice(match.index, matches[index + 1]?.index ?? updatesSource.length);
  const field = (name) => clean(block.match(new RegExp(`^- ${name}：(.+)$`, 'm'))?.[1] || '');
  return {
    slug: match[1],
    name: clean(match[2]),
    date: field('日期'),
    vendor: field('厂商'),
    status: field('状态'),
    tags: field('标签').split(/[,，]/).map((tag) => tag.trim()).filter(Boolean),
    summary: field('摘要'),
    specs: field('关键规格'),
    selection: field('选型提示'),
    sources: linksFrom(block.match(/^- 官方来源：(.+)$/m)?.[1] || '')
  };
}).filter((item) => item.date && item.sources.length);
const allLinkCandidates = [
  ...linksFrom(guide).map((link) => ({ ...link, section: '全景指南' })),
  ...linksFrom(appendix).map((link) => ({ ...link, section: 'Top 20 附录' })),
  ...linksFrom(selection).map((link) => ({ ...link, section: '模型选型' })),
  ...linksFrom(updatesSource).map((link) => ({ ...link, section: '模型动态' }))
];
const seenLinks = new Set();
const guideLinks = allLinkCandidates.filter((link) => {
  if (seenLinks.has(link.url)) return false;
  seenLinks.add(link.url);
  return true;
}).map((link) => ({ ...link, domain: new URL(link.url).hostname.replace(/^www\./, '') }));
const selectionSections = selection.split(/^## /m).slice(1, 7).map((chunk) => {
  const [heading, ...body] = chunk.split('\n');
  return { heading: clean(heading), text: clean(body.join(' ').replace(/\|[^\n]+\|/g, '').replace(/\s+/g, ' ')).slice(0, 360) };
});
await mkdir(resolve(root, 'src/data'), { recursive: true });
await writeFile(resolve(root, 'src/data/atlas.json'), JSON.stringify({ generatedAt: '2026-08-28', leaderboards, noTop20, guideLinks, selectionSections, updates }, null, 2) + '\n');
await mkdir(resolve(root, 'public'), { recursive: true });
const base = 'https://evals.carljings.top';
const paths = ['/', '/leaderboards/', '/updates/', '/models/', '/guide/', '/choose/', '/deployment/', '/methodology/', '/sources/', '/about/', ...leaderboards.map((board) => `/leaderboards/${board.id}/`), ...[...new Set(leaderboards.map((board) => board.category))].map((category) => `/leaderboards/category/${encodeURIComponent(category)}/`), ...updates.map((item) => `/updates/${item.slug}/`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${base}${path}</loc><lastmod>2026-08-28</lastmod></url>`).join('\n')}\n</urlset>\n`;
await writeFile(resolve(root, 'public/sitemap.xml'), sitemap);
