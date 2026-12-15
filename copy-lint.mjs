#!/usr/bin/env node
/* 文案自查：node copy-lint.mjs [content_dir]
   把“AI 腔”拆成可以数的东西：套话、“不是…而是…”句式、三连排比、感叹号、长句。
   参照的是两份公开的规则：blader/humanizer 的 SKILL.md（v5.0.0）和
   英文维基百科的 Wikipedia:Signs of AI writing。词表会随规则更新，不追求穷尽。 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.argv[2] || 'src/content';

const WORDS = {
  zh: [
    '赋能', '抓手', '颗粒度', '沉淀', '致力于', '旨在', '助力', '打造', '一站式', '全方位', '解锁', '重塑', '引领', '重新定义',
    '不仅仅是', '让我们', '值得注意的是', '值得一提的是', '需要指出的是', '总而言之', '综上所述', '极致', '卓越', '匠心', '呵护', '保驾护航',
    '携手', '新篇章', '深入浅出', '通俗易懂', '干货', '宝藏', '在这个时代', '开启你', '属于你', '之旅', '守护', '贴心', '温馨',
  ],
  en: [
    'delve', 'pivotal', 'crucial', 'robust', 'leverage', 'seamless', 'comprehensive', 'harness', 'embark', 'underscore', 'showcase',
    'testament', 'tapestry', 'vibrant', 'intricate', 'realm', 'moreover', 'furthermore', 'unlock', 'empower', 'cutting-edge', 'holistic',
    'synergy', 'transformative', 'elevate', 'it’s important to note', "it's important to note", 'it’s worth noting', "it's worth noting",
    'whether you’re', "whether you're", 'look no further', 'dive into', 'not only', 'it’s not just', "it's not just", 'ever-evolving', 'at the end of the day', 'in today’s', "in today's",
  ],
};
const PATTERNS = [
  ['不是…而是…（对照句式）', /(?:不是|并非|不在于|不在乎)[^。；！？]{1,24}[，,]?\s*(?:而是|而在于|只是|只是等于|关键是|真正的是)/g],
  ['不仅…更/还/也…（递进句式）', /不仅[^。；！？]{0,24}[更还也而且]/g],
  ['not X but Y', /\b(?:not|isn't|is not|doesn't|does not|it's not)\b[^.;:!?]{1,60},?\s*(?:but|rather|only)\b/gi],
  ['以口号收尾（之路/之门/之光）', /(?:之路|之门|之光|之窗|新可能)[。！”"]?$/gm],
  ['感叹句', /！|!(?!\w)/g],
];

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.mjs')) files.push(p);
  }
};
walk(ROOT);

const strings = (text) => [...text.matchAll(/'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)].map((m) => (m[1] ?? m[2]).replace(/<[^>]+>/g, ' '));
const count = (re, text) => [...text.matchAll(re)].length;

const total = { zhWords: 0, enWords: 0, patterns: 0, hits: [], zhSent: [], enSent: [] };
for (const file of files) {
  const texts = strings(readFileSync(file, 'utf8')).filter((s) => s.trim().length > 1);
  const local = [];
  for (const s of texts) {
    for (const w of WORDS.zh) if (s.includes(w)) local.push(`词「${w}」: ${s.slice(0, 46)}`);
    const low = s.toLowerCase().replace(/comprehensive (sex|sexuality) education/g, 'CSE');   // “全面性教育”是术语
    for (const w of WORDS.en) if (low.includes(w)) local.push(`word "${w}": ${s.slice(0, 46)}`);
    for (const [name, re] of PATTERNS) {
      const n = count(re, s);
      if (n) local.push(`${name} ×${n}: ${s.slice(0, 46)}`);
    }
    // 口号式排比：短句里三项以上 2–6 字的抽象并列。带数字的清单（症状、方法）是正常枚举，不算
    if (!/\d/.test(s) && s.length <= 90 && /(?:[^，。、；！？\s]{2,6}、){2,}[^，。、；！？\s]{2,6}(?=[，。；！？]|$)/.test(s)) local.push(`口号式排比: ${s.slice(0, 46)}`);
    // 句长：中文按字，英文按词
    const zhChars = (s.match(/[\u4e00-\u9fff]/g) || []).length;
    if (zhChars > s.length * 0.3) for (const sent of s.split(/[。！？；]/)) if (/[\u4e00-\u9fff]/.test(sent)) total.zhSent.push((sent.match(/[\u4e00-\u9fff]/g) || []).length);
    else if (s.split(/\s+/).length >= 40) for (const sent of s.split(/(?<=[.!?])\s+/)) if (sent.trim()) total.enSent.push(sent.trim().split(/\s+/).length);
  }
  if (local.length) total.hits.push({ file: relative(ROOT, file), lines: local });
  total.zhWords += local.filter((l) => l.startsWith('词')).length;
  total.enWords += local.filter((l) => l.startsWith('word')).length;
  total.patterns += local.filter((l) => !l.startsWith('词') && !l.startsWith('word')).reduce((a, l) => a + Number(/×(\d+)/.exec(l)?.[1] ?? 1), 0);
}

const stats = (arr, unit) => {
  if (!arr.length) return '无';
  const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
  const long = arr.filter((n) => n > (unit === '字' ? 45 : 28)).length;
  return `${arr.length} 句，平均 ${avg.toFixed(1)} ${unit}/句，最长 ${Math.max(...arr)} ${unit}，超过 ${unit === '字' ? 45 : 28} 的 ${long} 句（${((long / arr.length) * 100).toFixed(1)}%）`;
};
console.log(`目录：${ROOT}（${files.length} 个文件）`);
console.log(`中文句子：${stats(total.zhSent, '字')}`);
console.log(`英文句子：${stats(total.enSent, '词')}`);
console.log(`套话：中文 ${total.zhWords} 处，英文 ${total.enWords} 处；句式问题 ${total.patterns} 处`);
if (process.argv.includes('--list')) for (const h of total.hits) for (const l of h.lines) console.log(`  ${h.file.padEnd(26)} ${l}`);
