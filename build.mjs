#!/usr/bin/env node
/* 零依赖静态站点生成器：node build.mjs → dist/
   - 中文：/            英文：/en/
   - 专题：/topics/<slug>/   英文：/en/topics/<slug>/
   - 所有链接与资源均为相对路径，可部署在任意域名或子路径下 */
import { appendFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { site } from './src/site.mjs';
import { BOOT, page, langPath } from './src/ui/layout.mjs';
import { homeBody } from './src/ui/home.mjs';
import { topicPage } from './src/ui/topic.mjs';
import { staticPage, notFoundPage, scenariosPage, resourcesPage, changelogPage } from './src/ui/static.mjs';
import { chartCss } from './src/ui/visuals.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
// 输出目录：默认 dist/（本地预览）；传 docs 则输出到 docs/，GitHub Pages 直接读取这个目录
const OUT = process.argv[2] || 'dist';
const DIST = join(ROOT, OUT);
const TOPIC_ORDER = ['puberty', 'periods', 'consent', 'contraception', 'sti', 'hpv', 'doctor', 'myths', 'parents'];

const extra = (await import('./src/content/home.mjs')).default;
// 通用文案 = 基础文件 + 新版覆盖；求助目录（help）保留基础文件里的热线数据，只覆盖标题等文字
const base = {
  zh: (await import('./src/content/zh.mjs')).default,
  en: (await import('./src/content/en.mjs')).default,
};
const ui = {
  zh: { ...base.zh, ...extra.zh, help: { ...base.zh.help, ...extra.zh.help } },
  en: { ...base.en, ...extra.en, help: { ...base.en.help, ...extra.en.help } },
};
const topics = await Promise.all(
  TOPIC_ORDER.map((slug) => import(`./src/content/topics/${slug}.mjs`).then((m) => m.default))
);

// 内容自检：两种语言的文案键必须对齐，专题字段必须对齐
const sameKeys = (a, b, where) => {
  const ka = Object.keys(a).sort();
  const kb = Object.keys(b).sort();
  if (ka.length !== kb.length || ka.some((k, i) => k !== kb[i])) {
    throw new Error(`${where}：中英文的键不一致（${ka.filter((k) => !kb.includes(k))} / ${kb.filter((k) => !ka.includes(k))}）`);
  }
};
sameKeys(ui.zh, ui.en, '通用文案');
for (const key of ['nav', 'hero', 'triage', 'numbers', 'topicsSection', 'explainer', 'help', 'resourcesTeaser', 'closing', 'footer', 'topicPage', 'about', 'privacy', 'notFound', 'social']) {
  sameKeys(ui.zh[key], ui.en[key], key);
}
for (const t of topics) {
  for (const key of ['title', 'cardTitle', 'summary', 'description', 'lead', 'audience', 'minAge', 'readMinutes', 'keyPoints', 'sections', 'sources']) {
    if (t.zh[key] === undefined || t.en[key] === undefined) {
      throw new Error(`专题 ${t.slug}：中英文缺少字段 ${key}`);
    }
  }
  if (t.zh.sections.length !== t.en.sections.length) {
    throw new Error(`专题 ${t.slug}：中英文章节数量不一致`);
  }
  if (t.zh.minAge !== t.en.minAge || t.zh.readMinutes !== t.en.readMinutes) {
    throw new Error(`专题 ${t.slug}：中英文的适龄提示或阅读时长不一致`);
  }
}

const ctx = {
  site,
  bootHash: createHash('sha256').update(BOOT).digest('base64'),
};

const written = [];
const write = (dir, html) => {
  const target = dir.endsWith('.html') ? join(DIST, dir) : join(DIST, dir, 'index.html');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
  written.push(target.slice(DIST.length + 1));
};

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
writeFileSync(join(DIST, '.nojekyll'), '');

const urls = [];
for (const lang of ['zh', 'en']) {
  const u = ui[lang];
  // 首页
  const home = homeBody(ctx, lang, u, topics);
  write(home.dir, page(ctx, lang, u, home));

  // 专题
  topics.forEach((topic, i) => {
    const data = topicPage(ctx, lang, u, topic, i, topics[i - 1], topics[i + 1]);
    write(data.dir, page(ctx, lang, u, data));
  });

  // 我遇到的情况、资源、更新记录
  const scenarios = scenariosPage(ctx, lang, u, topics);
  write(scenarios.dir, page(ctx, lang, u, scenarios));
  const resources = resourcesPage(ctx, lang, u);
  if (resources) write(resources.dir, page(ctx, lang, u, resources));
  const log = changelogPage(ctx, lang, u);
  write(log.dir, page(ctx, lang, u, log));

  // 关于、隐私政策
  write(langPath(lang, 'about/'), page(ctx, lang, u, staticPage(ctx, lang, u, 'about', 'about', [{ ...u.aboutExtra.status, id: 'status' }, { ...u.aboutExtra.how, id: 'how' }])));
  write(langPath(lang, 'privacy/'), page(ctx, lang, u, staticPage(ctx, lang, u, 'privacy', 'privacy', [u.privacyExtra.referrer])));
}

const notFound = notFoundPage(ctx, ui);
write(notFound.out, page(ctx, 'zh', ui.zh, { ...notFound, altPath: '/404.html' }));

// 输出自检：这几样东西一旦出现在页面里，访客一眼就能看见，所以构建直接失败，不产出
const BAD = [
  [/undefined|\[object Object\]|>NaN</, '未定义的值（键名写错，或占位符没有替换）'],
  [/<a\b[^>]*>\s*<\/a>/, '没有文字的链接'],
  [/\{\{|\}\}/, '没有展开的 {{占位符}}'],
  [/<img\b(?![^>]*\balt=)[^>]*>/, '缺少 alt 的图片'],
  [/\b(?:href|src|poster)="#"/, '指向本页顶端的空链接'],
];
const defects = written.flatMap((f) => {
  const html = readFileSync(join(DIST, f), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');   // 只查正文；脚本里的 JSON 会含 “}}”
  return BAD.filter(([re]) => re.test(html)).map(([, name]) => `${f}：${name}`);
});
if (defects.length) {
  console.error(`输出自检发现 ${defects.length} 处问题：\n` + defects.map((d) => '  ✗ ' + d).join('\n'));
  process.exit(1);
}
console.log(`输出自检：${written.length} 个页面，未发现未定义的值、空链接或未展开的占位符`);

cpSync(join(ROOT, 'src/assets'), join(DIST, 'assets'), { recursive: true });
// 图表标签的位置由内容数据算出来，接在样式表末尾（页面不允许内联样式，所以走样式文件）
appendFileSync(join(DIST, 'assets/css/site.css'), `\n/* ↓ 以下两行由 content/data.mjs 生成，勿手改 */\n${chartCss()}`);

// 样式自检：用到的自定义属性必须已经定义。没定义的 var() 在浏览器里不报错，只会让那条声明悄悄失效
const css = readFileSync(join(DIST, 'assets/css/site.css'), 'utf8');
const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const undefinedVars = [...new Set([...css.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]))].filter((v) => !defined.has(v));
if (undefinedVars.length) {
  console.error(`样式自检：这些变量被引用却没有定义：${undefinedVars.join(', ')}`);
  process.exit(1);
}
console.log(`样式自检：引用了 ${new Set([...css.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1])).size} 个变量，全部已定义`);

const origin = site.origin ? site.origin.replace(/\/$/, '') : '';
urls.push('', 'en/', 'scenarios/', 'en/scenarios/', 'resources/', 'en/resources/', 'changelog/', 'en/changelog/', 'about/', 'en/about/', 'privacy/', 'en/privacy/');
urls.push(...topics.flatMap((t) => [`topics/${t.slug}/`, `en/topics/${t.slug}/`]));
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
if (origin) {
  writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${origin}/${u}</loc><lastmod>${site.modified ?? site.updated}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`
  );
}

console.log(`已生成 ${written.length} 个页面 → ${OUT}/`);
console.log(written.map((f) => '  ' + f).join('\n'));
if (!origin) console.log('提示：src/site.mjs 中 origin 为空，未生成 sitemap.xml 与 canonical 链接。');
