/* 图表数据。和专题正文共用同一组数字，每条写明出处。
   核对方式：逐个打开 source.url 查过原文，日期见 checked。 */

export const checked = '2026-12-14';
export const checkedLabel = { zh: '2026 年 12 月 14 日', en: '14 December 2026' };

/** ISO 日期写成页面上的说法 */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const dateLabel = (iso, lang) => {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'zh' ? `${y} 年 ${m} 月 ${d} 日` : `${d} ${MONTHS[m - 1]} ${y}`;
};

/** HIV 检测的窗口期（天） */
export const hivWindow = {
  max: 90,
  rows: [
    { min: 10, max: 33, zh: '核酸检测', en: 'Nucleic acid test (NAT)' },
    { min: 18, max: 45, zh: '实验室抗原/抗体检测', en: 'Lab antigen/antibody test' },
    { min: 18, max: 90, zh: '快速抗原/抗体检测（指尖采血）', en: 'Rapid antigen/antibody test (finger stick)' },
    { min: 23, max: 90, zh: '抗体检测，含自检', en: 'Antibody test, including self-tests' },
  ],
  unit: { zh: '天', en: 'days' },
  source: { org: 'CDC', zh: 'Getting Tested for HIV', en: 'Getting Tested for HIV', url: 'https://www.cdc.gov/hiv/testing/index.html' },
};

/** 第一年内，典型使用下怀孕的女性比例（%） */
export const failure = {
  max: 25,
  rows: [
    { value: 0.1, zh: '皮下埋植', en: 'Implant' },
    { value: 0.4, range: [0.1, 0.4], zh: '激素宫内节育器', en: 'Hormonal IUD' },
    { value: 4, zh: '避孕针', en: 'Injection' },
    { value: 7, zh: '短效避孕药、贴片或阴道环', en: 'Pill, patch or ring' },
    { value: 13, hl: true, zh: '男用安全套', en: 'Male condom' },
    { value: 21, zh: '女用安全套或杀精剂', en: 'Female condom or spermicide' },
  ],
  unit: '%',
  source: { org: 'CDC', zh: 'About Contraception', en: 'About Contraception', url: 'https://www.cdc.gov/contraception/about/index.html' },
};

/** 月经周期 */
export const cycle = {
  normal: [21, 45],
  average: 28,
  bleed: [2, 7],
  source: { org: 'ACOG', zh: 'Your First Period', en: 'Your First Period', url: 'https://www.acog.org/womens-health/faqs/your-first-period' },
};

/** HPV 感染的自然清除 */
export const hpv = {
  clear: 90,
  years: { zh: '1–2 年', en: '1–2 years' },
  source: { org: 'WHO', zh: 'Human papillomavirus and cancer', en: 'Human papillomavirus and cancer', url: 'https://www.who.int/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
};
