#!/usr/bin/env node
/* 内部链接自检：node check-links.mjs
   检查 dist/ 中每个页面的本地链接与锚点，是否都能解析到已生成的页面或资源。 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, process.argv[2] || 'dist');

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const pages = new Map();
const anchorIds = new Map();
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  pages.set(file, html);
  anchorIds.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

let checked = 0;
let problems = 0;
for (const [file, html] of pages) {
  // href / src / poster 各取一个地址；srcset 取其中每一个候选文件
  const refs = [...html.matchAll(/\b(?:href|src|poster)="([^"]+)"|\bsrcset="([^"]+)"/g)].flatMap((m) =>
    m[1] ? [m[1]] : m[2].split(',').map((part) => part.trim().split(/\s+/)[0])
  );
  for (const raw of refs) {
    if (/^(https?:|tel:|mailto:|data:)/i.test(raw)) continue;
    checked++;
    const [pathPart, fragment] = raw.split('#');
    let target = file;
    if (pathPart) {
      const resolved = resolve(dirname(file), decodeURIComponent(pathPart));
      if (!existsSync(resolved)) {
        problems++;
        console.log(`✗ ${relative(DIST, file)} → ${raw}（文件不存在）`);
        continue;
      }
      target = statSync(resolved).isDirectory() ? join(resolved, 'index.html') : resolved;
    }
    if (fragment && target.endsWith('.html') && !anchorIds.get(target)?.has(decodeURIComponent(fragment))) {
      problems++;
      console.log(`✗ ${relative(DIST, file)} → ${raw}（锚点不存在）`);
    }
  }
}

console.log(`检查了 ${checked} 个本地链接，${problems ? `${problems} 个问题` : '全部可解析'}`);
process.exit(problems ? 1 : 0);
