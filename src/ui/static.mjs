import { esc, rel, langPath } from './layout.mjs';
import { icon } from './icons.mjs';
import { windowChart } from './visuals.mjs';
import { checkedLabel, dateLabel } from '../content/data.mjs';
import scenarios from '../content/scenarios.mjs';
import changelog from '../content/changelog.mjs';

let resources = null;
try {
  resources = (await import('../content/resources.mjs')).default;
} catch {
  resources = null;
}

const docHead = (c) => `<header class="doc-hero container">
  <p class="eyebrow">${esc(c.kicker)}</p>
  <h1 class="display display--s">${esc(c.headline)}</h1>
  <p class="lede">${esc(c.lead)}</p>
</header>`;

const doc = (dir, path, altPath, title, description, body) => ({ dir, path, altPath, title, description, body: `<article class="doc">${body}</article>` });

/** 关于、隐私政策等纯文字页面。page 为 ui[key]：{ title, description, lead, blocks: [{ h, html }] } */
export function staticPage(ctx, lang, ui, key, slug, extraBlocks = []) {
  const data = ui[key];
  const dir = langPath(lang, `${slug}/`);
  const home = rel(dir, langPath(lang));
  const root = rel(dir, '/');
  // 正文里的站内链接统一写成 {{root}}xxx：中英文页面目录深度不同，由这里换算成相对路径。
  // {{contact}}：未填写联系方式时显示醒目提示，不伪造联系方式
  const contact = ctx.site.contact
    ? `<a href="mailto:${esc(ctx.site.contact)}">${esc(ctx.site.contact)}</a>`
    : ctx.site.feedbackUrl
      ? `<a href="${esc(ctx.site.feedbackUrl)}" rel="noopener noreferrer">${esc(ui.footer.links.feedback)}</a>`
      : `<span data-todo>${esc(ui.contactTodo)}</span>`;
  const expand = (html) => html.replaceAll('{{root}}', root).replaceAll('{{contact}}', contact);
  const blocks = [...data.blocks, ...extraBlocks];
  const body = `
<article class="article article-static">
  <div class="container article-static-inner">
    <a class="back-link" href="${home}">${icon('arrowLeft')}${esc(ui.topicPage.back)}</a>
    <header class="article-hero article-hero--plain">
      <p class="eyebrow">${esc(data.kicker)}</p>
      <h1 class="display display--s">${esc(data.title)}</h1>
      <p class="lede">${esc(data.lead)}</p>
    </header>
${blocks.map((b) => `<section${b.id ? ` id="${b.id}"` : ''}>
  <h2>${esc(b.h)}</h2>
  ${expand(b.html)}
</section>`).join('\n')}
  </div>
</article>`;
  return doc(langPath(lang, `${slug}/`), `/${slug}/`, lang === 'zh' ? `/en/${slug}/` : `/${slug}/`, `${data.title}｜${ctx.site.brandZh} · ${ctx.site.brandEn}`, data.description, body);
}

/** 我遇到的情况 */
export function scenariosPage(ctx, lang, ui, topics) {
  const c = scenarios[lang];
  const here = langPath(lang, 'scenarios/');
  const to = (p = '') => rel(here, langPath(lang, p));
  const labels = c.labels;
  const sections = c.items
    .map((it) => {
      const topic = topics.find((t) => t.slug === it.topic);
      const topicHref = `${to(`topics/${it.topic}/`)}${it.topicSection ? `#${it.topicSection}` : ''}`;
      const topicTitle = topic ? topic[lang].cardTitle : '';
      const basis = it.sources.length
        ? it.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener noreferrer">${esc(s.org)}${icon('arrowUpRight')}</a>`).join('')
        : `<a href="${rel(here, langPath(lang))}#help">${esc(lang === 'zh' ? '见首页「求助」' : 'See Help on the home page')}${icon('arrowRight')}</a>`;
      return `<section class="scenario" id="${it.id}" aria-labelledby="sc-${it.id}">
  <h2 id="sc-${it.id}"><span class="tag-time">${esc(it.tag)}</span>${esc(it.title)}</h2>
  <p class="scenario-lead">${esc(it.lead)}</p>
  <dl class="scenario-grid">
    <div class="sc-block sc-window"><dt>${icon('clock')}${esc(labels.window)}</dt><dd>${esc(it.window)}${it.chart === 'hivWindow' ? windowChart(lang) : ''}</dd></div>
    <div class="sc-block"><dt>${icon('list')}${esc(labels.do)}</dt><dd><ol class="steps">${it.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></dd></div>
    <div class="sc-block"><dt>${icon('info')}${esc(labels.know)}</dt><dd>${esc(it.know)}</dd></div>
    ${it.avoid ? `<div class="sc-block sc-avoid"><dt>${icon('stop')}${esc(labels.avoid)}</dt><dd>${esc(it.avoid)}</dd></div>` : ''}
    <div class="sc-block sc-where"><dt>${icon('pin')}${esc(labels.where)}</dt><dd>${esc(it.where)}</dd></div>
  </dl>
  <footer class="scenario-foot">
    <a class="btn btn--ghost" href="${topicHref}">${esc(labels.read)}：${esc(topicTitle)}${icon('arrowRight')}</a>
    <span class="basis">${esc(labels.basis)}${basis}</span>
  </footer>
</section>`;
    })
    .join('\n');
  const jump = c.items.map((it) => `<li><a href="#${it.id}"><span class="tag-time">${esc(it.tag)}</span>${esc(it.title)}</a></li>`).join('');
  const body = `
${docHead(c)}
<p class="container doc-alert"><span class="callout callout--urgent">${icon('phone')}<span>${c.urgent}</span></span></p>
<div class="container doc-layout">
  <nav class="doc-jump" aria-labelledby="jump-title"><p class="toc-title" id="jump-title">${esc(ui.nav.scenarios)}</p><ol>${jump}</ol></nav>
  <div class="doc-main">
${sections}
  </div>
</div>
<p class="container article-disclaimer">${esc(c.disclaimer)}</p>`;
  return doc(here, '/scenarios/', lang === 'zh' ? '/en/scenarios/' : '/scenarios/', `${c.title}｜${ctx.site.brandZh} · ${ctx.site.brandEn}`, c.metaDescription, body);
}

/** 资源：开源项目与国际机构 */
export function resourcesPage(ctx, lang, ui) {
  const r = resources;
  const dir = langPath(lang, 'resources/');
  const to = (p = '') => rel(dir, langPath(lang, p));
  if (!r) return null;
  const c = r[lang];
  const extAttrs = ' rel="noopener noreferrer"';
  const repoItems = r.repos
    .map(
      (p) => `<li><a class="repo-card" href="https://github.com/${p.owner}/${p.name}"${extAttrs}>
  <span class="repo-path"><span class="repo-owner">${esc(p.owner)}</span><span class="repo-slash" aria-hidden="true">/</span><span class="repo-name">${esc(p.name)}</span>${icon('arrowUpRight')}</span>
  <span class="repo-desc">${esc(p.desc[lang])}</span>
  <span class="repo-meta"><span>${esc(c.copy.stars)} ${p.stars.toLocaleString('en-US')}</span><span>${esc(p.license)}</span><span>${esc(c.copy.pushed)} ${esc(p.pushed)}</span><span>${esc(c.cats[p.cat])}</span>${p.note ? `<span class="repo-note">${esc(p.note[lang])}</span>` : ''}</span>
</a></li>`
    )
    .join('\n');
  const orgItems = r.orgs
    .map(
      (o) => `<li><a class="org-card" href="${esc(o.url)}"${extAttrs}>
  <span class="org-name">${esc(o.name)}</span>
  <span class="org-host">${esc(o.host)}</span>
  <span class="org-desc">${esc(o.desc[lang])}</span>
</a></li>`
    )
    .join('\n');
  const designItems = r.design
    .map((d) => `<li><a href="${esc(d.url)}"${extAttrs}><b>${esc(d.name)}</b><span>${esc(d.desc[lang])}</span>${icon('arrowUpRight')}</a></li>`)
    .join('\n');
  const feedback = ctx.site.feedbackUrl
    ? `<a href="${esc(ctx.site.feedbackUrl)}"${extAttrs}>${esc(ui.footer.links.feedback)}${icon('arrowRight')}</a>`
    : '';
  const body = `
${docHead(c)}
<p class="container doc-meta"><span>${esc(c.copy.checked)} <time datetime="${r.checked}">${esc(dateLabel(r.checked, lang))}</time></span><span>${esc(c.copy.source)}</span><span><a href="#method">${esc(c.copy.methodLink)}</a></span></p>
<div class="container doc-layout doc-layout--wide">
  <div class="doc-main">
    <section id="repos" aria-labelledby="repos-title">
      <h2 id="repos-title">${esc(c.reposTitle)}<span class="count">${r.repos.length}</span></h2>
      <p class="section-intro">${esc(c.reposIntro)}</p>
      <ol class="repo-list">${repoItems}</ol>
    </section>
    <section id="orgs" aria-labelledby="orgs-title">
      <h2 id="orgs-title">${esc(c.orgsTitle)}<span class="count">${r.orgs.length}</span></h2>
      <p class="section-intro">${esc(c.orgsIntro)}</p>
      <ul class="org-grid">${orgItems}</ul>
    </section>
    <section id="design" aria-labelledby="design-title">
      <h2 id="design-title">${esc(c.designTitle)}</h2>
      <p class="section-intro">${esc(c.designIntro)}</p>
      <ul class="design-list">${designItems}</ul>
    </section>
    <section id="method" class="method" aria-labelledby="method-title">
      <h2 id="method-title">${esc(c.methodTitle)}</h2>
      <ul class="criteria">${c.criteria.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p>${esc(c.methodNote)}</p>
      ${feedback}
    </section>
  </div>
</div>`;
  return doc(dir, '/resources/', lang === 'zh' ? '/en/resources/' : '/resources/', `${c.title}｜${ctx.site.brandZh} · ${ctx.site.brandEn}`, c.metaDescription, body);
}

/** 更新记录 */
export function changelogPage(ctx, lang, ui) {
  const c = changelog[lang];
  const dir = langPath(lang, 'changelog/');
  const to = (p = '') => rel(dir, langPath(lang, p));
  const feedback = ctx.site.feedbackUrl
    ? `<a href="${esc(ctx.site.feedbackUrl)}" rel="noopener noreferrer">${esc(ui.footer.links.feedback)}${icon('arrowRight')}</a>`
    : '';
  const entries = c.entries
    .map(
      (e) => `<li class="log-entry">
  <p class="log-date"><time datetime="${e.date}">${esc(e.date)}</time><span>${esc(e.name)}</span></p>
  <ul class="log-items">${e.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</li>`
    )
    .join('\n');
  const body = `
${docHead(c)}
<div class="container doc-layout doc-layout--wide">
  <div class="doc-main">
    <section id="log" aria-labelledby="log-title">
      <h2 id="log-title">${esc(c.entriesTitle)}</h2>
      <ol class="log">${entries}</ol>
    </section>
    <div class="log-two">
      <section id="pending" aria-labelledby="pending-title">
        <h2 id="pending-title">${esc(c.pendingTitle)}</h2>
        <ul class="criteria">${c.pending.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>
      <section id="corrections" aria-labelledby="corrections-title">
        <h2 id="corrections-title">${esc(c.correctionsTitle)}</h2>
        <p>${esc(c.corrections)}</p>
      </section>
    </div>
    <section id="plan" aria-labelledby="plan-title">
      <h2 id="plan-title">${esc(c.planTitle)}</h2>
      <p>${esc(c.plan)}</p>
    </section>
    <section id="report" aria-labelledby="report-title">
      <h2 id="report-title">${esc(c.reportTitle)}</h2>
      <p>${esc(c.report)}</p>
      ${feedback}
    </section>
    <p><a class="text-link" href="${to('')}">${icon('arrowLeft')}${esc(ui.topicPage.back)}</a></p>
  </div>
</div>`;
  return doc(dir, '/changelog/', lang === 'zh' ? '/en/changelog/' : '/changelog/', `${c.title}｜${ctx.site.brandZh} · ${ctx.site.brandEn}`, c.metaDescription, body);
}

/** 404：单个页面同时给出中英文 */
export function notFoundPage(ctx, ui) {
  const both = (pick) => Object.values(ui).map(pick);
  const homeZh = rel('/', '/');
  const homeEn = rel('/', '/en/');
  const body = `
<section class="notfound">
  <p class="code" aria-hidden="true">404</p>
  ${both((u) => `<h1 lang="${u.htmlLang}">${esc(u.notFound.title)}</h1>`).join('\n')}
  ${both((u) => `<p lang="${u.htmlLang}">${esc(u.notFound.text)}</p>`).join('\n')}
  <div class="btn-row">
    <a class="btn btn--primary" href="${homeZh}" lang="zh-CN">${esc(ui.zh.notFound.home)}</a>
    <a class="btn btn--ghost" href="./scenarios/" lang="zh-CN">${esc(ui.zh.nav.scenarios)}</a>
    <a class="btn btn--ghost" href="${homeEn}" lang="en">${esc(ui.en.notFound.home)}</a>
    <a class="btn btn--ghost" href="./en/scenarios/" lang="en">${esc(ui.en.nav.scenarios)}</a>
  </div>
</section>`;
  return {
    // 页面输出在根目录下的 404.html，相对路径按根目录计算
    dir: '/',
    out: '/404.html',
    path: '/404.html',
    title: `404 · ${ctx.site.brandZh} · ${ctx.site.brandEn}`,
    description: '',
    body,
    noindex: true,
  };
}
