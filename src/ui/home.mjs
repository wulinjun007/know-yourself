import { esc, rel, langPath } from './layout.mjs';
import { icon } from './icons.mjs';
import { photo, photoPreload, loopVideo, LEAD_SIZES, HELP_SIZES, unitChart, donutChart, rangeBar, windowChart, sourceLink, hasPhoto } from './visuals.mjs';
import { checked, checkedLabel, cycle, hpv, failure } from '../content/data.mjs';

let resources = null;
try {
  resources = (await import('../content/resources.mjs')).default;
} catch {
  resources = null;
}

/* 专题与照片标签的对应。没有照片的专题用图标块。 */
const TOPIC_PHOTO = {
  puberty: 'study',
  periods: 'periods',
  contraception: 'contraception',
  sti: 'sti',
  hpv: 'hpv',
  doctor: 'doctor',
  parents: 'parents',
  myths: 'study',
};

const head = (kicker, title, intro, id) =>
  `<header class="section-head">
  <p class="eyebrow">${esc(kicker)}</p>
  <h2 id="${id}">${esc(title)}</h2>
  <p class="section-intro">${esc(intro)}</p>
</header>`;

export function homeBody(ctx, lang, ui, topics) {
  const { site } = ctx;
  const dir = langPath(lang);
  const to = (p = '') => rel(dir, langPath(lang, p));
  const topicHref = (slug) => to(`topics/${slug}/`);
  const linkFor = (key) => (key === 'feedback' ? site.feedbackUrl || '#' : key === 'changelog' ? to('changelog/') : to('about/'));
  const meta = (t) =>
    t[lang].meta ||
    ui.topicPage.cardMeta.replace('{age}', String(t[lang].minAge)).replace('{min}', String(t[lang].readMinutes));

  /* ---------- 首屏 ---------- */
  const status = ui.hero.status
    .replace('{topics}', String(topics.length))
    .replace('{iso}', checked)
    .replace('{date}', esc(checkedLabel[lang]))
    .replace('{about}', to('about/'))
    .replace('{review}', esc(ui.hero.review));

  const heroPhoto = photo('hero', lang, dir, { ratio: 'ar-4x5', eager: true, className: 'hero-photo' });
  const heroFallback = `<div class="hero-fallback" aria-hidden="true">
  <div class="hero-fallback-card">${windowChart(lang)}</div>
  <div class="hero-fallback-card hero-fallback-card--small">${unitChart(13, lang, `u-${lang}-hero`, '13')}</div>
</div>`;

  /* ---------- 时间敏感 ---------- */
  const triage = ui.triage.items
    .map(
      (it) => `<li><a class="triage-card" href="${to('scenarios/')}#${it.id}">
  <span class="tag-time">${esc(it.tag)}</span>
  <h3>${esc(it.title)}</h3>
  <p>${esc(it.text)}</p>
  <span class="more">${esc(ui.triage.more)}${icon('arrowRight')}</span>
</a></li>`
    )
    .join('\n');

  /* ---------- 数字 ---------- */
  const condom = failure.rows.find((r) => r.hl);
  const stats = [
    { value: `${cycle.normal[0]}–${cycle.normal[1]}`, unit: ui.numbers.days, item: ui.numbers.items.cycle, chart: rangeBar(lang, `rb-${lang}`, ui.numbers.items.cycle.label, { large: true }), topic: 'periods', src: cycle.source },
    { value: `${hpv.clear}%`, unit: '', item: ui.numbers.items.hpv, chart: donutChart(hpv.clear, lang, `dn-${lang}`, ui.numbers.items.hpv.label), topic: 'hpv', src: hpv.source },
    { value: `${condom.value}%`, unit: '', item: ui.numbers.items.condom, chart: unitChart(condom.value, lang, `uc-${lang}`, ui.numbers.items.condom.label), topic: 'contraception', src: failure.source },
  ];
  const statCards = stats
    .map(
      (s) => `<article class="stat-card">
  <p class="stat-value"><span class="vh">${esc(s.item.label)}: </span>${s.value}<span class="stat-unit">${esc(s.unit)}</span></p>
  ${s.chart}
  <h3>${esc(s.item.label)}</h3>
  ${s.item.points ? `<ul class="stat-points">${s.item.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : `<p>${esc(s.item.text)}</p>`}
  <div class="stat-links"><a class="text-link" href="${topicHref(s.topic)}">${esc(ui.numbers.read)}${esc(topics.find((t) => t.slug === s.topic)[lang].cardTitle)}</a>${sourceLink(s.src, lang)}</div>
</article>`
    )
    .join('\n');

  /* ---------- 专题 ---------- */
  const photoTag = (t) => {
    const tag = TOPIC_PHOTO[t.slug];
    return tag && hasPhoto(tag) ? tag : null;
  };
  const featured = topics.filter((t) => photoTag(t)).slice(0, 3);
  const rest = topics.filter((t) => !featured.includes(t));
  const featureCards = featured
    .map((t, i) => {
      const d = t[lang];
      return `<a class="feature-card${i === 0 ? ' feature-card--lead' : ''}" href="${topicHref(t.slug)}">
  <span class="feature-media">${photo(photoTag(t), lang, dir, { ratio: i === 0 ? 'ar-16x9' : 'ar-3x2', className: 'feature-photo', sizes: i === 0 ? LEAD_SIZES : undefined })}</span>
  <span class="feature-body"><span class="meta-chip">${esc(meta(t))}</span><span class="feature-title">${esc(d.cardTitle)}</span><span class="feature-text">${esc(d.summary)}</span><span class="more">${esc(ui.topicPage.read)}${icon('arrowRight')}</span></span>
</a>`;
    })
    .join('\n');
  const topicRows = rest
    .map((t) => {
      const d = t[lang];
      const n = String(topics.indexOf(t) + 1).padStart(2, '0');
      return `<li><a class="topic-row" href="${topicHref(t.slug)}">
  <span class="topic-num" aria-hidden="true">${n}</span>
  <span class="topic-icon">${icon(t.icon)}</span>
  <span class="topic-main"><span class="topic-title">${esc(d.cardTitle)}</span><span class="topic-text">${esc(d.summary)}</span></span>
  <span class="meta-chip">${esc(meta(t))}</span>
  <span class="topic-arrow">${icon('arrowRight')}</span>
</a></li>`;
    })
    .join('\n');

  /* ---------- 动画 ---------- */
  const ex = ui.explainer;
  const lines = ex.lines.map((l) => {
    const cut = l.search(/[:：]\s*/);
    return cut < 0
      ? `<li><span class="el-label">${esc(l)}</span></li>`
      : `<li><span class="el-label">${esc(l.slice(0, cut))}</span><span class="el-range">${esc(l.slice(cut).replace(/^[:：]\s*/, ''))}</span></li>`;
  });
  const explainer = `<div class="explainer-grid">
  <div class="explainer-media reveal">
    ${loopVideo('hiv-window', lang, dir, ex.title, ex)}
    <p class="media-note">${esc(ex.mediaNote)}</p>
  </div>
  <div class="explainer-copy">
    <p class="eyebrow">${esc(ex.eyebrow)}</p>
    <h2 id="explainer-title">${esc(ex.title)}</h2>
    <p class="section-intro">${esc(ex.intro)}</p>
    <ol class="explainer-lines">${lines.join('')}</ol>
    <p class="callout callout--note">${icon('info')}<span>${esc(ex.note)}</span></p>
    <a class="btn btn--primary" href="${topicHref('sti')}#window">${esc(ex.cta)}${icon('arrowRight')}</a>
    <p class="source-line">${esc(ex.source)}</p>
  </div>
</div>`;

  /* ---------- 求助 ---------- */
  const helpGroups = ui.help.groups
    .map((g) => {
      const items = g.items
        .map((it) => {
          const inner = `<span class="name">${esc(it.name)}</span>${it.value ? `<span class="value">${esc(it.value)}</span>` : ''}${it.show ? `<span class="url">${esc(it.show)}</span>` : ''}${it.detail ? `<span class="detail">${esc(it.detail)}</span>` : ''}`;
          const href = it.tel ? `tel:${it.tel}` : it.url;
          return href
            ? `<a class="help-item" href="${esc(href)}"${it.url && !it.tel ? ' rel="noopener noreferrer"' : ''}>${inner}</a>`
            : `<div class="help-item">${inner}</div>`;
        })
        .join('\n');
      return `<div class="help-group${g.urgent ? ' help-group--urgent' : ''}">
  <h3>${esc(g.title)}</h3>
  ${items}
</div>`;
    })
    .join('\n');

  /* ---------- 资源 ---------- */
  const rt = ui.resourcesTeaser;
  const repoCount = resources?.repos?.length ?? 0;
  const orgCount = resources?.orgs?.length ?? 0;
  const repoTiles = (resources?.repos ?? []).slice(0, 4).map((r) => `<span class="repo-tile"><span class="repo-owner">${esc(r.owner)}</span><span class="repo-name">${esc(r.name)}</span></span>`).join('');

  const closingLinks = ui.closing.links
    .map((l) => `<a class="btn btn--ghost" href="${esc(linkFor(l.key))}"${l.key === 'feedback' && site.feedbackUrl ? ' rel="noopener noreferrer"' : ''}>${esc(l.label)}</a>`)
    .join('');

  const body = `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(ui.hero.eyebrow)}</p>
      <h1 class="display">${ui.hero.title}</h1>
      <p class="lede">${esc(ui.hero.lead)}</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="${to('scenarios/')}">${esc(ui.hero.primary)}${icon('arrowRight')}</a>
        <a class="btn btn--ghost" href="${topicHref(topics[0].slug)}">${esc(ui.hero.secondary)}</a>
      </div>
      <p class="hero-status">${status}</p>
    </div>
    ${heroPhoto || heroFallback}
  </div>
</section>

<section class="band band--dark triage" id="urgent" aria-labelledby="urgent-title">
  <div class="container">
    ${head(ui.triage.eyebrow, ui.triage.title, ui.triage.intro, 'urgent-title')}
    <ol class="triage-list">
${triage}
    </ol>
    <p class="triage-note">${icon('phone')}<span>${ui.triage.note}</span></p>
  </div>
</section>

<section class="band band--tint numbers" id="numbers" aria-labelledby="numbers-title">
  <div class="container">
    ${head(ui.numbers.eyebrow, ui.numbers.title, ui.numbers.intro, 'numbers-title')}
    <div class="stat-grid">
${statCards}
    </div>
  </div>
</section>

<section class="band topics" id="topics" aria-labelledby="topics-title">
  <div class="container">
    ${head(ui.topicsSection.eyebrow, ui.topicsSection.title, ui.topicsSection.intro, 'topics-title')}
${featured.length ? `    <div class="feature-grid">
${featureCards}
    </div>` : ''}
    <ol class="topic-index">
${topicRows}
    </ol>
  </div>
</section>

<section class="band band--paper explainer" id="explainer" aria-labelledby="explainer-title">
  <div class="container">
${explainer}
  </div>
</section>

<section class="band band--dark help" id="help" aria-labelledby="help-title">
  <div class="container help-grid">
    <div class="help-intro">
      <p class="eyebrow">${esc(ui.help.eyebrow)}</p>
      <h2 id="help-title">${esc(ui.help.title)}</h2>
      <p class="section-intro">${esc(ui.help.intro)}</p>
      ${photo('help', lang, dir, { ratio: 'ar-3x2', className: 'help-photo', sizes: HELP_SIZES })}
      <p class="callout callout--urgent">${icon('alert')}<span>${ui.help.note}</span></p>
    </div>
    <div class="help-groups">
${helpGroups}
    </div>
  </div>
</section>

<section class="band resources-strip" id="resources" aria-labelledby="resources-title">
  <div class="container resources-grid">
    <div>
      <p class="eyebrow">${esc(rt.eyebrow)}</p>
      <h2 id="resources-title">${esc(rt.title)}</h2>
      <p class="section-intro">${esc(rt.intro.replace('{repos}', String(repoCount)).replace('{orgs}', String(orgCount)))}</p>
      <a class="btn btn--ghost" href="${to('resources/')}">${esc(rt.cta)}${icon('arrowRight')}</a>
    </div>
    <div class="repo-tiles">${repoTiles || `<span class="repo-tile repo-tile--soon">${esc(site.brandEn)}</span>`}</div>
  </div>
</section>

<section class="band band--paper closing" aria-labelledby="closing-title">
  <div class="container closing-inner">
    <h2 id="closing-title">${esc(ui.closing.title)}</h2>
    <p>${esc(ui.closing.text)}</p>
    <div class="btn-row">${closingLinks}</div>
  </div>
</section>`;

  return {
    dir,
    path: '/',
    altPath: lang === 'zh' ? '/en/' : '/',
    title: ui.htmlTitle,
    description: ui.metaDescription,
    body,
    social: ui.social,
    preload: photoPreload('hero', dir),
  };
}
