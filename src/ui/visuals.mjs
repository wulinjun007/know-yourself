/* 照片、动画、图表。图表的数字与专题正文共用同一份数据（content/data.mjs），
   所以版式里不出现任何“手填”的数字。 */
import { esc, rel } from './layout.mjs';
import { icon } from './icons.mjs';
import { hivWindow, cycle, hpv } from '../content/data.mjs';

let credits = [];
try {
  credits = (await import('../content/credits.mjs')).default;
} catch {
  credits = [];
}

export const hasPhoto = (tag) => credits.some((c) => c.use.includes(tag));
const find = (tag) => credits.find((c) => c.use.includes(tag));
const HERO_SIZES = '(min-width: 900px) 52vw, 100vw';
// 首页各图的宽度 2026-12-16 实测：窄于 1000px 时都占满版心（768 宽屏 692px、900 宽屏 821px），1000px 以上才分栏，
// 主卡片约 55vw、小卡片约 400px、求助区配图约 40vw。只有 800 和 1600 两档文件，声明窄了就会取小图再放大。
export const CARD_SIZES = '(min-width: 1000px) 400px, 100vw';
export const LEAD_SIZES = '(min-width: 1000px) 55vw, 100vw';
export const HELP_SIZES = '(min-width: 1000px) 40vw, 100vw';
// 专题页文章首图占满版心。2026-12-16 实测宽度：390 宽屏 343px、768 → 692px、1024 → 945px、1280 以上 1116px。
// 声明得比实际窄，浏览器就会只取小一档的文件再放大，高分屏上发糊。
export const ARTICLE_SIZES = '(min-width: 1300px) 1116px, 90vw';

/** 照片。成品约定：assets/img/<id>-800.webp|1600.webp|800.jpg|1600.jpg，署名来自 credits.mjs */
export function photo(tag, lang, dir, { ratio = 'ar-3x2', eager = false, className = '', sizes } = {}) {
  const c = find(tag);
  if (!c) return '';
  const base = rel(dir, `/assets/img/${c.id}`);
  const set = sizes ?? (eager ? HERO_SIZES : CARD_SIZES);
  return `<figure class="figure ${ratio}${className ? ` ${className}` : ''}">
  <picture>
    <source type="image/webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="${set}">
    <img src="${base}-800.jpg" srcset="${base}-1600.jpg 1600w" sizes="${set}" width="${c.width}" height="${c.height}" alt="${esc(c.alt[lang])}"${eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'}>
  </picture>
  <figcaption><span class="cap">${esc(c.caption[lang])}</span><span class="credit"><span class="credit-full">${esc(lang === 'zh' ? '图：' : 'Photo: ')}${esc(c.author)} · ${esc(c.license)}</span><span class="credit-short">${esc(c.author)} · ${esc(c.license)}</span></span></figcaption>
</figure>`;
}

/** 首屏照片的预加载标记。候选集和 sizes 与上面 <picture> 的保持一致，
    否则浏览器提前取到的文件和最后显示的不是同一张，等于白下载一次。 */
export const photoPreload = (tag, dir, sizes = HERO_SIZES) => {
  const c = find(tag);
  if (!c) return '';
  const base = rel(dir, `/assets/img/${c.id}`);
  return `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" imagesizes="${sizes}">`;
};

/** 自制的循环动画（无声）。没有 JS 或系统要求减少动态时，只显示静帧。 */
export function loopVideo(id, lang, dir, label, text) {
  const base = rel(dir, `/assets/video/${id}-${lang}`);
  return `<div class="video-frame">
  <video class="loop-video" muted loop playsinline preload="none" poster="${base}-poster.webp" width="960" height="540" role="img" aria-label="${esc(label)}" data-loop data-src="${base}.mp4" data-play="${esc(text.play)}" data-pause="${esc(text.pause)}"></video>
  <button class="video-toggle" type="button" data-video-toggle aria-pressed="false" hidden><span class="v-play">${icon('play')}</span><span class="v-pause">${icon('pause')}</span><span class="v-text"></span></button>
</div>`;
}

const svgTitle = (id, text) => `<title id="${id}">${esc(text)}</title>`;

/** 单位图：100 个方块里填色 n 个 */
export function unitChart(n, lang, id, label) {
  const cells = Array.from({ length: 100 }, (_, i) => {
    const x = (i % 10) * 11 + 1;
    const y = Math.floor(i / 10) * 11 + 1;
    return `<rect x="${x}" y="${y}" width="9" height="9" rx="2"${i < n ? ' class="on"' : ''}/>`;
  }).join('');
  return `<svg class="unit-chart" viewBox="0 0 111 111" role="img" aria-labelledby="${id}" lang="${lang === 'zh' ? 'zh-CN' : 'en'}">${svgTitle(id, label)}${cells}</svg>`;
}

/** 环形图：百分比 */
export function donutChart(pct, lang, id, label) {
  const r = 15.9155;
  return `<svg class="donut-chart" viewBox="0 0 42 42" role="img" aria-labelledby="${id}" lang="${lang === 'zh' ? 'zh-CN' : 'en'}">${svgTitle(id, label)}
  <circle class="ring" cx="21" cy="21" r="${r}"/>
  <circle class="ring-val" cx="21" cy="21" r="${r}" stroke-dasharray="${pct} ${100 - pct}"/>
</svg>`;
}

const AXIS_MAX = 60;   // 周期图的横轴到 60 天
const at = (n) => +((n / AXIS_MAX) * 100).toFixed(3);   // 天数 → 横向百分比

/** 图表标签的横坐标。数值在 content/data.mjs 里，这里在构建时算成样式，样式表里不手填数字。 */
export const chartCss = () =>
  `.rb-labels .rb-avg { left: ${at(cycle.average)}%; }\n.rb-ends { margin-left: ${at(cycle.normal[0])}%; margin-right: ${at(AXIS_MAX - cycle.normal[1])}%; }\n`;

/** 区间条：月经周期 21–45 天，平均 28 天。large 用在占两行的大卡片里：条更高，并标出两端 */
export function rangeBar(lang, id, label, { large = false } = {}) {
  const [lo, hi] = cycle.normal;
  const day = lang === 'zh' ? '天' : 'days';
  return `<div class="rangebar${large ? ' rangebar--large' : ''}" role="img" aria-labelledby="${id}" lang="${lang === 'zh' ? 'zh-CN' : 'en'}">
  <span id="${id}" class="vh">${esc(label)}</span>
  ${large ? `<span class="rb-ends" aria-hidden="true"><span>${lo} ${day}</span><span>${hi} ${day}</span></span>` : ''}
  <svg viewBox="0 0 ${AXIS_MAX} 26" preserveAspectRatio="none" aria-hidden="true">
    <line class="axis" x1="0" y1="22" x2="${AXIS_MAX}" y2="22"/>
    <rect class="band" x="${lo}" y="9" width="${hi - lo}" height="9" rx="1"/>
    <line class="avg" x1="${cycle.average}" y1="3" x2="${cycle.average}" y2="22"/>
  </svg>
  <span class="rb-labels" aria-hidden="true"><span class="rb-0">0</span><span class="rb-avg">${lang === 'zh' ? '平均' : 'avg'} ${cycle.average}</span><span class="rb-60">${AXIS_MAX} ${day}</span></span>
</div>`;
}

/** 窗口期图：四种 HIV 检测各自的能检出天数 */
export function windowChart(lang) {
  const d = hivWindow;
  const unit = d.unit[lang];
  const rows = d.rows
    .map(
      (r) => `<div class="wc-row">
  <span class="wc-label">${esc(r[lang])}</span>
  <svg class="wc-track" viewBox="0 0 ${d.max} 12" preserveAspectRatio="none" aria-hidden="true"><rect x="${r.min}" y="1.5" width="${r.max - r.min}" height="9" rx="1.2"/></svg>
  <span class="wc-val">${r.min}–${r.max} ${esc(unit)}</span>
</div>`
    )
    .join('\n');
  const aria = d.rows.map((r) => `${r[lang]} ${r.min}–${r.max}${unit}`).join(lang === 'zh' ? '；' : '; ');
  return `<div class="window-chart" role="img" aria-label="${esc(aria)}" lang="${lang === 'zh' ? 'zh-CN' : 'en'}">
  <div class="wc-axis" aria-hidden="true"><span></span><span class="wc-ticks"><span>0</span><span>30</span><span>60</span><span>90 ${esc(unit)}</span></span><span></span></div>
${rows}
</div>`;
}

/** 出处链接 */
export function sourceLink(src, lang) {
  return `<a class="source" href="${esc(src.url)}" rel="noopener noreferrer">${esc(src.org)}<span>·</span>${esc(src[lang] ?? src.title)}${icon('arrowUpRight')}</a>`;
}
