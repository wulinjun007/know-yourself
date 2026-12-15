/* 新版首页文案，以及全站通用文字里需要改写的键。
   build 时与 zh.mjs / en.mjs 合并，这里定义的同名键覆盖旧值。 */

const zh = {
  htmlTitle: '知己 · 关于身体和性，问清楚再决定',
  metaDescription:
    '知己是性与生殖健康科普网站，讲青春期、月经、同意、避孕、性传播感染和 HPV 疫苗。每篇都写明适合谁读、谁写的、谁审的、什么时候核对过，出处可以逐条查。',

  social: { title: '知己 · 问清楚，再决定。', description: '关于身体、关系与自己。写给 12 岁以上的人，也写给家长和老师。' },

  nav: {
    home: '首页',
    scenarios: '我遇到的情况',
    topics: '专题',
    help: '求助',
    resources: '资源',
    about: '关于',
    privacy: '隐私政策',
    changelog: '更新记录',
    menu: '菜单',
    close: '收起菜单',
  },

  hero: {
    eyebrow: '写给 12 岁以上的人，也写给家长和老师',
    title: '关于身体和性，<mark>问清楚</mark>再决定。',
    lead: '这里讲青春期、月经、同意、避孕、性传播感染和 HPV 疫苗。怎么写的、依据是什么、谁审过，每一篇都摊开给你看。',
    primary: '看我遇到的情况',
    secondary: '从第一个专题读起',
    status: '{topics} 个专题 · 最近核对 <time datetime="{iso}">{date}</time> · 医学审核<a href="{about}#status">{review}</a>',
    review: '还没完成',
  },

  triage: {
    eyebrow: '如果你现在很着急',
    title: '先看时间，再看别的。',
    intro: '有些事越早处理越有效。点开你遇到的情况，里面写了现在该做什么、去哪儿做。',
    more: '现在该做什么',
    items: [
      { id: 'ec', tag: '120 小时内', title: '没戴套，或者套破了、滑了', text: '紧急避孕越早用越有效，别等到明天。' },
      { id: 'pep', tag: '72 小时内', title: '可能接触到了 HIV', text: '有一种叫 PEP 的预防用药，要连吃 28 天，越早开始越好。' },
      { id: 'assault', tag: '越快越好', title: '被强迫发生了性行为', text: '先到安全的地方，然后尽快去医院。报不报警，可以之后再决定。' },
      { id: 'test', tag: '看窗口期', title: '想去查，又怕太早查不出来', text: '不同的 HIV 检测，能查出来的时间不一样。' },
    ],
    note: '有人身危险或者情况紧急，先打 <a href="tel:110">110</a> 或 <a href="tel:120">120</a>。',
  },

  numbers: {
    eyebrow: '几个值得知道的数字',
    title: '都能查到出处。',
    intro: '下面三个数字，每一个后面都跟着出处，点开就能看原文。',
    read: '读专题：',
    days: '天',
    items: {
      cycle: { label: '正常月经周期的范围', points: ['21 到 45 天之间都算正常', '平均 28 天左右', '头几年不准很常见'] },
      hpv: { label: 'HPV 感染在 1–2 年内被身体自己清掉', text: '感染很常见，绝大多数会自己好。疫苗治不了已经有的感染，所以该做的筛查还是要做。' },
      condom: { label: '第一年里，典型使用安全套仍怀孕的比例', text: '这个数字把“没有每次都用”和“用法不对”都算了进去。每次都用、全程用，效果会好很多。' },
    },
  },

  topicsSection: {
    eyebrow: '专题',
    title: '九个专题，按你想要的顺序读。',
    intro: '每个专题开头有要点，末尾有出处。读完还有疑问，带着问题去看医生。',
  },

  explainer: {
    eyebrow: '看动画',
    title: '一次可能接触到 HIV 的事之后，多久能测出来？',
    intro: '四种 HIV 检测能查出来的时间不一样。这段 10 秒的动画按天数把它们排在一起。',
    lines: [
      '核酸检测：10–33 天',
      '实验室抗原/抗体检测：18–45 天',
      '快速抗原/抗体检测（指尖采血）：18–90 天',
      '抗体检测，包括自检：23–90 天',
    ],
    note: '窗口期还没过就测，阴性说明不了什么。该哪天去复查，按医生说的做。',
    cta: '去读「性传播感染」里的窗口期部分',
    mediaNote: '动画没有声音，内容就是旁边这四行。',
    source: '数据：美国疾控中心（CDC）《Getting Tested for HIV》，2026 年 12 月核对。',
    play: '播放动画',
    pause: '暂停',
  },

  help: {
    eyebrow: '求助',
    title: '需要人帮忙的时候。',
    intro: '紧急情况先打 110 或 120。热线和服务信息会变，打之前可以先到官网确认。',
  },

  resourcesTeaser: {
    eyebrow: '开源与全球资源',
    title: '同一件事，别人已经做了哪些。',
    intro: '我们翻了 GitHub，挑出 {repos} 个许可证清楚的开源项目，最近有没有更新都写在条目里；再列出 {orgs} 个写内容时实际查阅的机构页面。每一个都点开看过。',
    cta: '看完整清单',
    labels: { repos: '个开源项目', orgs: '个机构与工具', date: '核对日期' },
  },

  closing: {
    title: '这个站还没做完。',
    text: '医学审核没有完成，备案信息也还空着。审核状态写在首页顶部和每一篇专题的开头，备案信息在页脚标着“待填写”。看到错误，欢迎直接告诉我们。',
    links: [
      { key: 'about', label: '关于本站' },
      { key: 'changelog', label: '更新与更正' },
      { key: 'feedback', label: '告诉我们一个错误' },
    ],
  },

  footer: {
    navLabel: '页脚导航',
    disclaimer: '本站内容只用于健康教育，不能代替医生的诊断和治疗。身体不舒服，请及时就医。',
    labels: { org: '主办单位', icp: 'ICP 备案号', police: '公安备案号' },
    todo: '待填写',
    groups: { read: '阅读', about: '关于这个站', filing: '合规' },
    links: { changelog: '更新记录', colophon: '制作说明', status: '审核状态', feedback: '告诉我们一个错误' },
    license: '本站文字与图表的内容许可尚未确定，确定之前保留所有权利。照片与插画的作者和许可写在每张图下面。',
  },

  topicPage: {
    kicker: '专题',
    cardMeta: '{age} 岁以上 · {min} 分钟',
    read: '阅读',
    back: '返回首页',
    toc: '本文内容',
    tocShow: '本文内容',
    keyPoints: '先看要点',
    sources: '出处',
    checked: '以下来源逐个打开核对过，日期是 {date}。',
    disclaimer: '这一页只用于健康教育，不是诊断，也不是治疗建议。有不舒服或拿不准，请去医院。',
    labels: { author: '编写', reviewer: '审核', updated: '核对', audience: '适合' },
    authorTodo: '待署名',
    reviewerTodo: '待专家审核',
    pendingReview: '这一页还没有经过医学专家审核。发布前应该由相应领域的专家审过并在这里署名。',
    reviewedNote: '这一页已经由相应领域的医学专家审核。',
    prev: '上一篇',
    next: '下一篇',
    pagerLabel: '上下篇',
    nextTitle: '读完之后',
    nextItems: [
      { key: 'scenarios', text: '对照一下「我遇到的情况」，看看有没有和时间有关的事要办。' },
      { key: 'help', text: '需要人帮忙，去「求助」里找电话和门诊。' },
      { key: 'feedback', text: '发现写错或过时的地方，告诉我们，我们会在更新记录里写明。' },
    ],
  },

  aboutExtra: {
    status: {
      h: '现在的状态',
      html: '<p>这个站由非医学专业的人在 AI 工具辅助下整理和编写，<strong>还没有经过医学专家审核</strong>，也没有完成境内上线需要的备案。每一篇专题都标着“待专家审核”，这是实情，不是客套。</p><p>在做完审核之前，请把这里当作一份整理好的资料索引，而不是医嘱。</p>',
    },
    how: {
      h: '怎么做出来的',
      html: '<p>内容以结构化文本存放，由一个小脚本生成静态页面，不依赖任何第三方服务，也不加载统计脚本。字号、间距和层级参照了 Apple 的设计规范、GitHub 的 Primer、IBM 的 Carbon 和 Ant Design。动效时长的数值取自 Ant Design 的主题源码和 Carbon 公开的动效令牌；Apple 的动效规范只讲原则，不给毫秒数。</p><p>照片和插画只用在许可明确、允许改编的来源，作者和许可证标在每张图下面；不出现可识别的未成年人。图表里的数字与专题正文共用同一份数据。</p>',
    },
  },

  privacyExtra: {
    referrer: {
      h: '你点出去的时候',
      html: '<p>本站的外部链接不带“来源页地址”，所以你点去的那家机构或热线网站，不会知道你刚在看哪一页。</p><p>浏览器的历史记录由你的浏览器保存，本站管不到。如果不想留下记录，可以用无痕模式打开，或者看完之后在浏览器里删除这几条历史。</p>',
    },
  },

  notFound: {
    title: '这一页不在这里',
    text: '链接可能已经改了。可以回首页，或者从「我遇到的情况」重新开始。',
    home: '回到首页',
  },
};

const en = {
  htmlTitle: 'Know Yourself — Sexual and Reproductive Health, Plainly Explained',
  metaDescription:
    'Plain, sourced information about puberty, periods, consent, contraception, STIs and the HPV vaccine. Every page says who it is for, who wrote it, who reviewed it and when it was last checked.',

  social: { title: 'Know Yourself · Get it clear, then decide.', description: 'About your body, your relationships and yourself. For anyone aged 12 and over, and for the adults around them.' },

  nav: {
    home: 'Home',
    scenarios: 'Your situation',
    topics: 'Topics',
    help: 'Help',
    resources: 'Resources',
    about: 'About',
    privacy: 'Privacy',
    changelog: 'Updates',
    menu: 'Menu',
    close: 'Close menu',
  },

  hero: {
    eyebrow: 'For anyone aged 12 and over, and for the adults around them',
    title: 'About your body and sex: <mark>get it clear</mark>, then decide.',
    lead: 'Puberty, periods, consent, contraception, STIs and the HPV vaccine. Every page shows how it was written, what it is based on and who has reviewed it.',
    primary: 'See what to do in your situation',
    secondary: 'Start with the first topic',
    status: '{topics} topics · last checked <time datetime="{iso}">{date}</time> · medical review <a href="{about}#status">{review}</a>',
    review: 'not done yet',
  },

  triage: {
    eyebrow: 'If you are worried right now',
    title: 'Check the clock first.',
    intro: 'Some things work much better the earlier they are dealt with. Open your situation to see what to do now, and where to go.',
    more: 'What to do now',
    items: [
      { id: 'ec', tag: 'Within 120 hours', title: 'No condom, or it broke or slipped', text: 'Emergency contraception works better the sooner you use it. Do not wait until tomorrow.' },
      { id: 'pep', tag: 'Within 72 hours', title: 'You may have been exposed to HIV', text: 'There is a course of preventive medicine called PEP. It runs for 28 days and works best when started early.' },
      { id: 'assault', tag: 'As soon as you can', title: 'You were forced into sex', text: 'Get somewhere safe first, then get to a clinic as soon as you can. Reporting to the police can wait until you decide.' },
      { id: 'test', tag: 'Mind the window', title: 'You want a test, but worry it is too early', text: 'Different HIV tests can pick up an infection at different times.' },
    ],
    note: 'If you are in danger or it is an emergency, call <a href="tel:112">112</a>, <a href="tel:911">911</a> or <a href="tel:999">999</a>, whichever works where you are.',
  },

  numbers: {
    eyebrow: 'Three numbers worth knowing',
    title: 'All of them traceable.',
    intro: 'Each of these three numbers has its source beside it. Tap one to read the original.',
    read: 'Read: ',
    days: 'days',
    items: {
      cycle: { label: 'The normal range for a menstrual cycle', points: ['Anything from 21 to 45 days counts as normal', 'About 28 days on average', 'Irregularity is common in the first few years'] },
      hpv: { label: 'of HPV infections are cleared by the body within 1–2 years', text: 'Infection is common and almost always goes away on its own. The vaccine cannot treat an infection you already have, so screening still matters.' },
      condom: { label: 'of women using condoms still become pregnant in the first year', text: 'The figure includes couples who did not use one every time, or who used one incorrectly. Using one every time, and correctly, makes a large difference.' },
    },
  },

  topicsSection: {
    eyebrow: 'Topics',
    title: 'Nine topics. Read them in any order.',
    intro: 'Each one opens with the key points and ends with its sources. If you still have questions afterwards, take them to a clinician.',
  },

  explainer: {
    eyebrow: 'Watch',
    title: 'After a possible exposure to HIV, how soon can a test tell?',
    intro: 'The four kinds of HIV test can detect an infection at different times. This 10-second animation lines them up by day.',
    lines: [
      'Nucleic acid test (NAT): 10–33 days',
      'Laboratory antigen/antibody test: 18–45 days',
      'Rapid antigen/antibody test (finger stick): 18–90 days',
      'Antibody test, including self-tests: 23–90 days',
    ],
    note: 'A negative result before the window has passed tells you very little. Ask your clinician when to come back for a repeat test.',
    cta: 'Read the window period section of the STI topic',
    mediaNote: 'The animation is silent. Its content is the four lines beside it.',
    source: 'Data: US Centers for Disease Control and Prevention, Getting Tested for HIV. Checked December 2026.',
    play: 'Play animation',
    pause: 'Pause',
  },

  help: {
    eyebrow: 'Help',
    title: 'When you need a person.',
    intro: 'In an emergency, call your local emergency number first. Helplines and services change, so check the official website before you call.',
  },

  resourcesTeaser: {
    eyebrow: 'Open source and global resources',
    title: 'What others have already built.',
    intro: 'We went through GitHub and picked {repos} open-source projects with clear licences; whether each is still being updated is stated on its entry. We also list {orgs} organisational pages we actually consulted while writing. Every one of them was opened and checked.',
    cta: 'See the full list',
    labels: { repos: 'open-source projects', orgs: 'organisations and tools', date: 'checked on' },
  },

  closing: {
    title: 'This site is not finished.',
    text: 'The medical review has not been done and the filing details are still blank. The review status is shown at the top of this page and at the start of every topic; the missing filing details are marked “to be added” in the footer. If you spot an error, please tell us.',
    links: [
      { key: 'about', label: 'About this site' },
      { key: 'changelog', label: 'Updates and corrections' },
      { key: 'feedback', label: 'Tell us about an error' },
    ],
  },

  footer: {
    navLabel: 'Footer',
    disclaimer: 'This site provides health education only. It is not a substitute for professional diagnosis or treatment. If you feel unwell, see a clinician.',
    labels: { org: 'Operator', icp: 'ICP filing', police: 'Public security filing' },
    todo: 'to be added',
    groups: { read: 'Read', about: 'About this site', filing: 'Compliance' },
    links: { changelog: 'Updates', colophon: 'How it is made', status: 'Review status', feedback: 'Tell us about an error' },
    license: 'A licence for the text and charts on this site has not been chosen yet; all rights are reserved until it is. Photographers and licences for photos and illustrations are credited beside each image.',
  },

  topicPage: {
    kicker: 'Topic',
    cardMeta: 'Ages {age}+ · {min} min',
    read: 'Read',
    back: 'Back to home',
    toc: 'On this page',
    tocShow: 'On this page',
    keyPoints: 'Key points',
    sources: 'Sources',
    checked: 'Each source below was opened and checked on {date}.',
    disclaimer: 'This page is for health education only. It is not a diagnosis or treatment advice. If you feel unwell or are unsure, see a clinician.',
    labels: { author: 'Written by', reviewer: 'Reviewed by', updated: 'Checked', audience: 'For' },
    authorTodo: 'Author to be credited',
    reviewerTodo: 'Expert review pending',
    pendingReview: 'This page has not yet been reviewed by a medical expert. Before publication it should be reviewed and signed off by a qualified expert in the relevant field.',
    reviewedNote: 'This page has been reviewed by a medical expert in the relevant field.',
    prev: 'Previous',
    next: 'Next',
    pagerLabel: 'Topic navigation',
    nextTitle: 'After you have read this',
    nextItems: [
      { key: 'scenarios', text: 'Compare your situation with the time-sensitive cases, in case something needs dealing with soon.' },
      { key: 'help', text: 'If you need a person, the Help section lists phone lines and clinics.' },
      { key: 'feedback', text: 'If something here is wrong or out of date, tell us and we will record the change in the update log.' },
    ],
  },

  aboutExtra: {
    status: {
      h: 'Where things stand',
      html: '<p>This site was researched and written by people who are not medical professionals, with the help of AI tools. It <strong>has not yet been reviewed by a medical expert</strong>. Every topic carries the words “Expert review pending”, and that is a statement of fact, not a formality.</p><p>Until the review is done, treat this as a well-organised index of sources rather than medical advice.</p>',
    },
    how: {
      h: 'How it is made',
      html: '<p>The content lives as structured text and a small script turns it into static pages. Nothing is loaded from third parties and there is no analytics. Type sizes, spacing and hierarchy follow the conventions of Apple’s Human Interface Guidelines, GitHub Primer, IBM Carbon and Ant Design. Motion durations are taken from Ant Design’s theme source code and Carbon’s public motion tokens; Apple’s guidance on motion sets principles only and gives no timings.</p><p>Photos and illustrations come only from sources with a clear licence that permits adaptation. The author and licence sit beside every image, and no identifiable minor appears anywhere on the site. Charts share the same data as the topic text.</p>',
    },
  },

  privacyExtra: {
    referrer: {
      h: 'When you leave this site',
      html: '<p>External links on this site do not carry the address of the page you were reading, so the organisation or helpline you go to will not know which page you came from.</p><p>Your browser history is kept by your browser, and this site has no control over it. If you would rather not leave a trace, open the site in a private window, or delete these entries from your history afterwards.</p>',
    },
  },

  notFound: {
    title: 'This page is not here',
    text: 'The link may have changed. You can go back to the home page, or start again from Your situation.',
    home: 'Back to home',
  },
};

export default { zh, en };
