/* 更新记录：改了什么、为什么改、还差什么。写错了就写明，不悄悄改。 */

const zh = {
  title: '更新记录',
  metaDescription: '知己的更新记录：每一次修改、还没做完的事、核对计划和报错方式。',
  kicker: '更新记录',
  headline: '改了什么，为什么改。',
  lead: '每一次修改都记在这里。写错了就写明写错，不悄悄改掉。',
  entriesTitle: '版本',
  pendingTitle: '还没做的',
  pending: [
    '医学专家审核：9 个专题全部待审，页面上都标着“待专家审核”。',
    '作者署名和公开的联系方式。',
    '境内上线需要的主办单位、ICP 备案号和公安备案号。',
    '大陆法律法规条文的逐条比对：现行条文是按公开发布的文本引用的，还没有在国家法律法规数据库里逐条核对。',
  ],
  planTitle: '核对计划',
  plan: '每 12 个月把所有出处重新打开核对一次；依据的指南有重要更新时提前。下一次核对：2027 年 12 月。',
  reportTitle: '报错',
  report: '发现写错、过时或者侵权的地方，到仓库提一个 Issue，写清是哪一页、哪一句、依据是什么。核实之后会改掉，并记在下面。',
  correctionsTitle: '更正',
  corrections: '目前没有记录在案的实质性错误。这不等于没有错，只等于还没被发现。',
  entries: [
    {
      date: '2026-12-14',
      name: '第二版',
      items: [
        '首页改成先按「我遇到的情况」找答案，再进专题：事后避孕、HIV 暴露后预防这些事有时间窗，不该藏在专题里。',
        '新增「我遇到的情况」「资源」「更新记录」三个页面。',
        '外部链接不再向对方网站透露来源页地址；隐私政策里补了浏览器历史记录的说明。',
        '去掉了网页字体、粒子背景和彩纸动画，换成系统字体、照片、图表和动画。',
        '「资源」页列出 GitHub 上逐个核实过的开源项目，和国际机构的一手页面。',
      ],
    },
    {
      date: '2026-12-09',
      name: '第一版',
      items: ['9 个专题、求助导航、关于和隐私政策，中英双语。'],
    },
  ],
};

const en = {
  title: 'Updates',
  metaDescription: 'The Know Yourself update log: every change, what is still outstanding, the re-check schedule and how to report an error.',
  kicker: 'Updates',
  headline: 'What changed, and why.',
  lead: 'Every change is recorded here. When something was wrong, we say so instead of quietly fixing it.',
  entriesTitle: 'Versions',
  pendingTitle: 'Still to do',
  pending: [
    'Medical review: all nine topics are awaiting review and each one is labelled “Expert review pending”.',
    'Author credits and a public contact address.',
    'Operator details and filing numbers needed to host in mainland China.',
    'A clause-by-clause check of mainland legal texts: they are quoted from published versions and have not yet been compared line by line against the National Laws and Regulations Database.',
  ],
  planTitle: 'Re-check schedule',
  plan: 'Every 12 months all sources are reopened and checked again, sooner if the underlying guidance changes. Next check: December 2027.',
  reportTitle: 'Report an error',
  report: 'If something is wrong, out of date or infringes your rights, open an Issue in the repository and say which page, which sentence, and what the evidence is. Once verified it will be fixed and recorded below.',
  correctionsTitle: 'Corrections',
  corrections: 'No substantive errors are on record. That does not mean there are none, only that none have been found yet.',
  entries: [
    {
      date: '2026-12-14',
      name: 'Version 2',
      items: [
        'The home page now starts with Your situation, the time-sensitive cases, before the topics: emergency contraception and HIV PEP have time limits and should not be buried inside a topic.',
        'Three new pages: Your situation, Resources and Updates.',
        'External links no longer tell the destination site which page you came from. The privacy policy now explains browser history.',
        'Web fonts, the particle background and the confetti animation are gone, replaced by system fonts, photos, charts and animation.',
        'The Resources page lists open-source projects on GitHub, each verified individually, and first-hand pages from international organisations.',
      ],
    },
    {
      date: '2026-12-09',
      name: 'Version 1',
      items: ['Nine topics, a help directory, About and Privacy pages, in Chinese and English.'],
    },
  ],
};

export default { zh, en };
