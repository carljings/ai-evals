import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const source = resolve(root, 'dist');
const target = resolve(root, 'dist-ai-evals');
const prefix = '/ai-evals';

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
}

for (const file of await walk(target)) {
  if (!/\.(?:html|js|css|xml|txt)$/.test(file)) continue;
  let text = await readFile(file, 'utf8');
  text = text.replaceAll('https://evals.carljings.top', 'https://carljings.top/ai-evals');
  text = text.replace(/(["'`=])\/(?!\/|ai-evals(?:\/|["'`]))/g, `$1${prefix}/`);
  await writeFile(file, text);
}

const index = await readFile(resolve(target, 'index.html'), 'utf8');
if (!index.includes('href="/ai-evals/leaderboards/"') || !index.includes('href="/ai-evals/_astro/')) throw new Error('subpath rewrite verification failed');
