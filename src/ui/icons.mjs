/* 内联图标（24×24 描边）。全部自绘，不依赖图标字体或外部图标库。 */

const bodies = {
  body: '<circle cx="12" cy="6.5" r="3"/><path d="M6.5 21c.4-4.6 2.5-7 5.5-7s5.1 2.4 5.5 7"/>',
  shield: '<path d="M12 3l7 2.8v5.4c0 4.4-2.9 7.7-7 9.8-4.1-2.1-7-5.4-7-9.8V5.8L12 3z"/><path d="M9 11.8l2.2 2.2 3.8-4"/>',
  bubbleCheck:
    '<path d="M5 4.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8.5L6.5 19v-2.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M8.8 10.8l2.2 2.2 4.2-4.2"/>',
  lifebuoy:
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.6"/><path d="M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/>',
  sprout:
    '<path d="M12 21v-8"/><path d="M12 13c0-4.4-2.9-6.5-7-6.5 0 4.4 2.9 6.5 7 6.5z"/><path d="M12 13c0-4.4 2.9-6.5 7-6.5 0 4.4-2.9 6.5-7 6.5z"/>',
  droplet: '<path d="M12 3.5S6 10.2 6 14.4a6 6 0 0 0 12 0C18 10.2 12 3.5 12 3.5z"/>',
  capsule: '<path d="M10.6 3.9a5.1 5.1 0 0 1 7.2 7.2l-6.7 6.7a5.1 5.1 0 0 1-7.2-7.2l6.7-6.7z"/><path d="M10.2 13.8l3.6-3.6"/>',
  microbe:
    '<circle cx="12" cy="12" r="5"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"/>',
  syringe:
    '<path d="M17.5 3.5l3 3"/><path d="M19 5l-1.6 1.6"/><path d="M17.4 6.6l-8.3 8.3a2.4 2.4 0 0 0 0 3.4l.6.6a2.4 2.4 0 0 0 3.4 0l8.3-8.3"/><path d="M9 15l-5.5 5.5"/><path d="M12.6 8.4l3 3"/>',
  stethoscope:
    '<path d="M6 3.5v5a4 4 0 0 0 8 0v-5"/><path d="M10 12.5v2.8a4.6 4.6 0 0 0 9.2 0v-1.6"/><circle cx="19.2" cy="11.3" r="1.8"/>',
  sparkle:
    '<path d="M11 3.5l1.9 5.3 5.3 1.9-5.3 1.9L11 17.9l-1.9-5.3-5.3-1.9 5.3-1.9L11 3.5z"/><path d="M18.6 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/>',
  chatHeart:
    '<path d="M5 4.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8.5L6.5 19v-2.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M12 14.2s-3-1.9-3-4a1.8 1.8 0 0 1 3-1.1 1.8 1.8 0 0 1 3 1.1c0 2.1-3 4-3 4z"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11a1 1 0 0 1 1 1v15a 1 1 0 0 0-1-1H5.5A1.5 1.5 0 0 1 4 17.5v-12z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13a1 1 0 0 0-1 1v15a 1 1 0 0 1 1-1h5.5a1.5 1.5 0 0 0 1.5-1.5v-12z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.2l3.2 1.8"/>',
  pin: '<path d="M12 21s7-6.1 7-11a7 7 0 0 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.3M4 12h.3M4 18h.3"/>',
  stop: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  code: '<path d="M8.5 7l-5 5 5 5M15.5 7l5 5-5 5"/>',
  scale:
    '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6a2.8 2.8 0 0 0 5 0L5 7zM19 7l-2.5 6a2.8 2.8 0 0 0 5 0L19 7z"/>',
  phone:
    '<path d="M7 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5 5.7 2 2 0 0 1 7 3.5z"/>',
  arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  arrowUpRight: '<path d="M7 17L17 7M8.5 7H17v8.5"/>',
  exit: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l4 4-4 4M14 12H3"/>',
  alert: '<path d="M12 4l9 16H3l9-16z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.4l2.6 2.6 5.2-5.6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  play: '<path d="M8 5.5l11 6.5-11 6.5v-13z"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
};

const wrap = (body, cls = '') =>
  `<svg class="ico${cls ? ` ${cls}` : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

const STROKE = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

export const icon = (name, cls) => {
  const body = bodies[name] || bodies.info;
  return wrap(body.includes('stroke=') ? body : `<g ${STROKE}>${body}</g>`, cls);
};

const has = (name) => Object.hasOwn(bodies, name);
export { has as hasIcon };
