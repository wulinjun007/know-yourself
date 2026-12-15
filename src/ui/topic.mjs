import { esc, rel, langPath } from './layout.mjs';
import { icon } from './icons.mjs';
import { photo, photoPreload, hasPhoto, ARTICLE_SIZES } from './visuals.mjs';
import { checkedLabel } from '../content/data.mjs';

/* 有照片的专题。其余专题不放图，免得为了“有图”硬配。 */
const TOPIC_PHOTO = { periods: 'periods', consent: 'consent', sti: 'sti', hpv: 'hpv', doctor: 'doctor', parents: 'parents' };

const TONE_ICON = { care: 'info', law: 'scale', note: 'alert' };

function block(b) {
  switch (b.t) {
    case 'p':
      return `<p>${b.html}</p>`;
    case 'ul':
      return `<ul>${b.items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
    case 'callout':
      return `<div class="callout callout--${b.tone || 'care'}"><p class="callout-title">${icon(TONE_ICON[b.tone] || 'info')}${esc(b.title)}</p><p>${b.html}</p></div>`;
    case 'table':
      return `<div class="table-wrap"><table class="data-table"><thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.note ? `<p class="table-note">${esc(b.note)}</p>` : ''}`;
    default:
      throw new Error(`未知的内容块类型：${b.t}`);
  }
}

/** 专题页 */
export function topicPage(ctx, lang, ui, topic, index, prev, next) {
  const { site } = ctx;
  const t = topic[lang];
  const tp = ui.topicPage;
  const here = langPath(lang, `topics/${topic.slug}/`);
  const home = rel(here, langPath(lang));
  const to = (p = '') => rel(here, langPath(lang, p));
  const reviewed = Boolean(site.reviewer.name);
  const tag = TOPIC_PHOTO[topic.slug];
  const hasFigure = Boolean(tag && hasPhoto(tag));
  // 文章首图通常就是这一页最后画出来的大块内容，所以不等懒加载，直接取、提前取
  const figure = hasFigure ? photo(tag, lang, here, { ratio: 'ar-21x9', className: 'article-figure', eager: true, sizes: ARTICLE_SIZES }) : '';

  const tocItems = t.sections.map((s) => `<li><a href="#${s.id}">${esc(s.h)}</a></li>`).join('');
  const sections = t.sections
    .map(
      (s, i) => `<section>
<h2 id="${s.id}"><span class="sec-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${esc(s.h)}</h2>
${s.blocks.map(block).join('\n')}
</section>`
    )
    .join('\n');
  const sources = t.sources
    .map((s) => `<li>${s.url ? `<span class="src-org">${esc(s.org)}</span><a href="${esc(s.url)}" rel="noopener noreferrer">${esc(s.title)}</a>` : `<span class="src-org">${esc(s.org)}</span>${esc(s.title)}`}</li>`)
    .join('');

  const linkText = { scenarios: ui.nav.scenarios, help: ui.nav.help, feedback: ui.footer.links.feedback };
  const linkHref = (key) =>
    key === 'feedback' ? site.feedbackUrl || '' : key === 'scenarios' ? to('scenarios/') : `${home}#help`;
  const nextList = tp.nextItems
    .map((it) => `<li><span>${esc(it.text)}</span> <a href="${esc(linkHref(it.key))}"${it.key === 'feedback' ? ' rel="noopener noreferrer"' : ''}>${esc(linkText[it.key])}${icon('arrowRight')}</a></li>`)
    .join('');

  const pager = (o, dir) => {
    if (!o) return '<span></span>';
    const label = dir === 'prev' ? tp.prev : tp.next;
    return `<a class="pager-card ${dir}" href="${rel(here, langPath(lang, `topics/${o.slug}/`))}"><span class="dir">${dir === 'prev' ? icon('arrowLeft') : ''}${esc(label)}${dir === 'next' ? icon('arrowRight') : ''}</span><b>${esc(o[lang].cardTitle)}</b></a>`;
  };

  const meta = t.meta || tp.cardMeta.replace('{age}', String(t.minAge)).replace('{min}', String(t.readMinutes));

  const body = `
<div class="progress" aria-hidden="true"><span data-progress></span></div>
<article class="article">
  <header class="article-hero container">
    <p class="eyebrow">${esc(tp.kicker)} ${String(index + 1).padStart(2, '0')}<span class="sep">·</span>${esc(meta)}</p>
    <h1 class="display display--s">${esc(t.title)}</h1>
    <p class="lede">${esc(t.lead)}</p>
    <dl class="byline">
      <div><dt>${esc(tp.labels.author)}</dt><dd${site.author.name ? '' : ' data-todo'}>${esc(site.author.name || tp.authorTodo)}</dd></div>
      <div><dt>${esc(tp.labels.reviewer)}</dt><dd${reviewed ? '' : ' data-todo'}>${esc(reviewed ? `${site.reviewer.name}（${site.reviewer.title}）` : tp.reviewerTodo)}</dd></div>
      <div><dt>${esc(tp.labels.updated)}</dt><dd><time datetime="${site.updated}">${esc(site.updated)}</time></dd></div>
      <div><dt>${esc(tp.labels.audience)}</dt><dd>${esc(t.audience)}</dd></div>
    </dl>
    ${
      reviewed
        ? `<p class="notice notice--ok">${icon('checkCircle')}<span>${esc(tp.reviewedNote)}</span></p>`
        : `<p class="notice">${icon('alert')}<span>${esc(tp.pendingReview)}</span></p>`
    }
  </header>
${figure ? `<div class="container">${figure}</div>` : ''}
  <div class="container article-layout">
    <aside class="article-side">
      <a class="back-link" href="${home}">${icon('arrowLeft')}${esc(tp.back)}</a>
      <nav class="toc" aria-labelledby="toc-title">
        <p class="toc-title" id="toc-title">${esc(tp.toc)}</p>
        <ol>${tocItems}</ol>
      </nav>
    </aside>
    <details class="toc-mobile">
      <summary>${esc(tp.tocShow)}${icon('chevron')}</summary>
      <ol>${tocItems}</ol>
    </details>
    <div class="article-main">
      <section class="keypoints" aria-labelledby="keypoints-title">
        <p class="keypoints-title" id="keypoints-title">${icon('list')}${esc(tp.keyPoints)}</p>
        <ul>${t.keyPoints.map((k) => `<li>${k}</li>`).join('')}</ul>
      </section>
      <div class="article-body">
${sections}
      </div>
      <section class="next-block" aria-labelledby="next-title">
        <h2 id="next-title">${esc(tp.nextTitle)}</h2>
        <ul class="next-list">${nextList}</ul>
      </section>
      <section class="sources-block" aria-labelledby="sources-title">
        <h2 id="sources-title">${esc(tp.sources)}</h2>
        <p class="checked">${esc(tp.checked.replace('{date}', checkedLabel[lang]))}</p>
        <ol class="sources">${sources}</ol>
      </section>
      <p class="article-disclaimer">${esc(tp.disclaimer)}</p>
      <nav class="article-pager" aria-label="${esc(tp.pagerLabel)}">
        ${pager(prev, 'prev')}
        ${pager(next, 'next')}
      </nav>
    </div>
  </div>
</article>`;

  return {
    dir: here,
    path: `/topics/${topic.slug}/`,
    altPath: lang === 'zh' ? `/en/topics/${topic.slug}/` : `/topics/${topic.slug}/`,
    title: `${t.title}｜${site.brandZh} · ${site.brandEn}`,
    description: t.description,
    body,
    article: true,
    preload: hasFigure ? photoPreload(tag, here, ARTICLE_SIZES) : '',
  };
}
