import { posix } from 'node:path';
import { icon } from './icons.mjs';

/* 唯一的内联脚本：首屏渲染前标记“有 JS”，避免内容闪烁 */
export const BOOT = "document.documentElement.classList.add('js')";

const ENTITY = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
/** 转义。文案键名写错时取到的是 undefined；在这里报错并带上调用位置，不让它变成页面上的空白或 “undefined”。 */
export const esc = (s) => {
  if (s === undefined || s === null) {
    throw new Error(`esc()：收到 ${s}，多半是文案键名写错\n${new Error().stack.split('\n').slice(2, 4).join('\n')}`);
  }
  return String(s).replace(/[&<>"']/g, (c) => ENTITY[c]);
};

/** 从当前页面目录指向目标路径的相对链接。目录路径以 / 结尾。 */
export function rel(from, to) {
  const r = posix.relative(from, to);
  if (r === '') return to.endsWith('/') ? './' : '';
  let link = r.startsWith('.') ? r : `./${r}`;
  if (to.endsWith('/') && !link.endsWith('/')) link += '/';
  return link;
}

/** 某语言下的站点路径：中文在根目录，英文在 /en/ 下 */
export const langPath = (lang, p = '') => (lang === 'zh' ? `/${p}` : `/en/${p}`);

const FAVICON =
  'data:image/svg+xml,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='16' fill='#0F5B4C'/><circle cx='32' cy='32' r='11.5' fill='none' stroke='#FBFAF7' stroke-width='5.5'/><circle cx='32' cy='32' r='3.6' fill='#FBFAF7'/></svg>"
  );

function ext(url, text) {
  return `<a href="${esc(url)}" rel="noopener noreferrer">${text}</a>`;
}

function header(ctx, lang, ui, dir, altHref) {
  const { site } = ctx;
  const home = rel(dir, langPath(lang));
  const to = (p) => rel(dir, langPath(lang, p));
  const links = [
    [to('scenarios/'), ui.nav.scenarios],
    [`${home}#topics`, ui.nav.topics],
    [`${home}#help`, ui.nav.help],
    [to('resources/'), ui.nav.resources],
    [to('about/'), ui.nav.about],
  ];
  const altLang = lang === 'zh' ? 'en' : 'zh-CN';
  const altLabel = lang === 'zh' ? 'EN' : '中文';
  // 可访问名称以可见文字开头（WCAG 2.5.3）：读屏软件念出来的，要包含眼睛看到的那几个字
  const altAria = `${altLabel} · ${ui.langSwitch.aria}`;
  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="${home}">
      <span class="brand-mark">知</span>
      <span class="brand-name"><b lang="zh-CN">${esc(site.brandZh)}</b><span lang="en">${esc(site.brandEn)}</span></span><span class="vh">${esc(ui.nav.home)}</span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
      ${icon('menu', 'nav-toggle-open')}${icon('close', 'nav-toggle-close')}<span>${esc(ui.nav.menu)}</span>
    </button>
    <nav class="site-nav" id="site-nav" aria-label="${esc(ui.nav.menu)}" data-nav>
      ${links.map(([href, label]) => `<a class="nav-link" href="${href}">${esc(label)}</a>`).join('\n      ')}
    </nav>
    <div class="header-actions">
      <a class="pill pill--exit" data-quick-exit href="${esc(ui.quickExit.url)}" aria-label="${esc(ui.quickExit.aria)}">${icon('exit')}<span>${esc(ui.quickExit.label)}</span></a>
      <a class="pill pill--lang" href="${altHref}" hreflang="${altLang}" lang="${altLang}" aria-label="${esc(altAria)}">${altLabel}</a>
    </div>
  </div>
</header>`;
}

function footer(ctx, lang, ui, dir) {
  const { site } = ctx;
  const to = (p) => rel(dir, langPath(lang, p));
  const home = to('');
  const f = ui.footer;
  const labels = f.labels;
  // 主体与备案信息：未填写时显示醒目的“待填写”，上线时不至于漏掉
  const todo = (label) => `<span class="todo-chip" data-todo>${esc(label)}：${esc(f.todo)}</span>`;
  const filing = [
    site.org ? `<span>${esc(site.org)}</span>` : todo(labels.org),
    site.icp ? `<a href="https://beian.miit.gov.cn/" rel="noopener noreferrer">${esc(site.icp)}</a>` : todo(labels.icp),
    site.police ? `<a href="https://beian.mps.gov.cn/" rel="noopener noreferrer">${esc(site.police)}</a>` : todo(labels.police),
  ].join('');
  const showFiling = lang === 'zh' || site.org || site.icp || site.police;
  const feedback = site.feedbackUrl ? ext(site.feedbackUrl, f.links.feedback) : `<span data-todo>${esc(f.links.feedback)}：待填写</span>`;
  const owner = site.org || `${site.brandZh} · ${site.brandEn}`;
  const year = site.updated.slice(0, 4);

  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <p class="footer-name"><span class="brand-mark" aria-hidden="true">知</span><b lang="zh-CN">${esc(site.brandZh)}</b> <span lang="en">${esc(site.brandEn)}</span></p>
      <p>${esc(f.disclaimer)}</p>
      <p class="footer-small">${esc(f.license)}</p>
    </div>
    <nav aria-label="${esc(f.groups.read)}">
      <p class="footer-title">${esc(f.groups.read)}</p>
      <a href="${to('scenarios/')}">${esc(ui.nav.scenarios)}</a>
      <a href="${home}#topics">${esc(ui.nav.topics)}</a>
      <a href="${home}#help">${esc(ui.nav.help)}</a>
      <a href="${to('resources/')}">${esc(ui.nav.resources)}</a>
    </nav>
    <nav aria-label="${esc(f.groups.about)}">
      <p class="footer-title">${esc(f.groups.about)}</p>
      <a href="${to('about/')}">${esc(ui.nav.about)}</a>
      <a href="${to('privacy/')}">${esc(ui.nav.privacy)}</a>
      <a href="${to('changelog/')}">${esc(f.links.changelog)}</a>
      <a href="${to('about/#how')}">${esc(f.links.colophon)}</a>
      <a href="${to('about/#status')}">${esc(f.links.status)}</a>
      ${feedback}
    </nav>
    ${
      showFiling
        ? `<div>
      <p class="footer-title">${esc(f.groups.filing)}</p>
      <div class="filing">${filing}</div>
    </div>`
        : '<div></div>'
    }
  </div>
  <div class="container footer-bottom">
    <p>© ${year} ${esc(owner)}</p>
    <p>${esc(ui.topicPage.labels.updated)} <time datetime="${site.updated}">${esc(site.updated)}</time></p>
  </div>
</footer>`;
}

/**
 * 页面外壳。
 * @param dir      本页输出目录（以 / 结尾）
 * @param path     本页对应的中文路径（canonical、hreflang 用）
 * @param altPath  语言切换目标路径
 * @param article  是否为文章页（输出 Article 结构化数据）
 * @param preload  首屏照片的预加载标记（photoPreload 生成），没有则不输出
 */
export function page(ctx, lang, ui, { dir, path, altPath, title, description, body, noindex = false, article = false, preload, social }) {
  const { site } = ctx;
  const htmlLang = lang === 'zh' ? 'zh-CN' : 'en';
  const css = rel(dir, '/assets/css/site.css');
  const js = rel(dir, '/assets/js/site.js');
  const origin = site.origin ? site.origin.replace(/\/$/, '') : '';
  const zhUrl = origin + path;
  const enUrl = origin + '/en' + path;
  const pageUrl = lang === 'zh' ? zhUrl : enUrl;
  // 分享卡文字可以比页面标题更含蓄：链接被转发时，预览不替读者“出柜”
  const cardTitle = social?.title ?? title;
  const cardDesc = social?.description ?? description;

  // 安全策略：不加载任何第三方脚本、样式、字体或接口
  const csp = `default-src 'none'; base-uri 'self'; form-action 'none'; style-src 'self'; script-src 'self' 'sha256-${ctx.bootHash}'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'none'`;

  const org = { '@type': 'Organization', name: `${site.brandZh} · ${site.brandEn}`, url: `${origin}/` };
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: org.name, inLanguage: ['zh-CN', 'en'] },
      {
        '@type': article ? 'MedicalWebPage' : 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: htmlLang,
        dateModified: site.modified ?? site.updated,
        isPartOf: { '@id': `${origin}/#website` },
        publisher: org,
        ...(article ? { reviewedBy: site.reviewer.name ? { '@type': 'Person', name: site.reviewer.name, jobTitle: site.reviewer.title } : undefined } : {}),
      },
    ],
  };

  const seo = origin
    ? `<link rel="canonical" href="${pageUrl}">
<meta property="og:type" content="${article ? 'article' : 'website'}">
<meta property="og:site_name" content="${esc(org.name)}">
<meta property="og:title" content="${esc(cardTitle)}">
<meta property="og:description" content="${esc(cardDesc)}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:locale" content="${lang === 'zh' ? 'zh_CN' : 'en_US'}">
<meta property="og:image" content="${origin}/assets/img/og-cover.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(cardTitle)}">
<meta name="twitter:description" content="${esc(cardDesc)}">
<meta name="twitter:image" content="${origin}/assets/img/og-cover.jpg">
<link rel="alternate" hreflang="zh-CN" href="${zhUrl}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="x-default" href="${zhUrl}">`
    : '';

  return `<!doctype html>
<html lang="${htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
${description ? `<meta name="description" content="${esc(description)}">` : ''}
<meta name="theme-color" content="#FBFAF7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0F1514" media="(prefers-color-scheme: dark)">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="${FAVICON}">
${preload || ''}
<link rel="stylesheet" href="${css}">
${seo}
<script>${BOOT}</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip-link" href="#main">${esc(ui.skipToMain)}</a>
${header(ctx, lang, ui, dir, rel(dir, altPath))}
<main id="main">
${body}
</main>
${footer(ctx, lang, ui, dir)}
<script src="${js}" defer></script>
</body>
</html>
`;
}
