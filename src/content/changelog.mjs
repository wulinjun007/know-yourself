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
  corrections: '记录在案的有四处，都在 2026 年 12 月 16 日改掉：隐私政策里关于日志留存的说法与实际托管不符；页脚反馈链接没有显示出该有的文字；首页动画进入视口后不会自动播放，点播放也没有反应；同一段动画长 10 秒，页面上写成了“半分钟”。其余的错误很可能还有，只是还没被发现。',
  entries: [
    {
      date: '2026-12-16',
      name: '修订',
      items: [
        '页脚和「关于」页的反馈链接，之前没有显示出该有的文字，只有一串程序里的占位词。现在是「告诉我们一个错误」。',
        '首页的 HIV 窗口期动画，之前进入视口后不会自动播放，点「播放动画」也没有反应。原因是脚本里有一个变量没有声明，已修复。',
        '同一段动画实际长 10 秒，页面上原来写的是“半分钟”，已按实际时长改。',
        '隐私政策原来写“日志按《网络安全法》留存六个月”，这与实际不符。本站托管在 GitHub Pages，现在写的是托管方记录什么、适用哪份隐私声明。',
        '「关于」页里“数值取自它们的官方文档”说得过大。动效时长的数值取自 Ant Design 的主题源码和 Carbon 的动效令牌，Apple 的动效规范只讲原则。',
        '专题序号的颜色加深，对比度达到 WCAG AA。站点标志和语言按钮的读屏名称，现在包含眼睛看到的那几个字。',
        '构建时多了一道输出自检：页面里出现未定义的值、没有文字的链接或没展开的占位符，构建直接失败。',
        '首页原来写挑出的开源项目“还在维护”。9 个里有 4 个已经超过一年没有更新，现在写的是“有没有更新都写在条目里”。',
        '「关于」页原来写专题“经三道流程后发布”，现在写明九篇都写完了，医学审核和合规审核两步还没有做。',
        '青春期专题新增一条出处（NICHD）。原来引用的 MedlinePlus 链接在这次更新时打不开，原因没有查明，资源页上写明了。',
        '全站 56 个外部链接重新打开了一遍：两个换成了跳转后的新地址，三个机构网站会拦住自动化工具，人工用浏览器可以打开。',
      ],
    },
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
  corrections: 'Four are on record, all fixed on 16 December 2026: the privacy policy described log retention in a way that did not match where the site is hosted; the feedback link in the footer did not show its label; the home-page animation did not play when it came into view, and its play button did nothing; and the same 10-second animation was described as lasting half a minute. There are very likely others that nobody has found yet.',
  entries: [
    {
      date: '2026-12-16',
      name: 'Revision',
      items: [
        'The feedback link in the footer and on the About page showed a stray programming placeholder where its label should have been. It now reads “Tell us about an error”.',
        'The HIV window-period animation on the home page did not play when it came into view, and the play button did nothing either. A variable in the script was never declared. Fixed.',
        'The same animation is 10 seconds long. The page said “half a minute”. Corrected.',
        'The privacy policy said logs were kept for six months under the Cybersecurity Law. That did not match reality: the site is hosted on GitHub Pages. It now says what the hosting provider logs and which privacy statement applies.',
        'The About page claimed its numbers were “taken from their official documentation”. That overstated it. Motion durations come from Ant Design’s theme source code and Carbon’s motion tokens; Apple’s guidance on motion sets principles only.',
        'Topic index numbers are darker and now meet WCAG AA contrast. The screen-reader names of the site mark and the language button contain the text you can see.',
        'The build now checks its own output. If a page contains a value that was never filled in, a link with no text or an unexpanded placeholder, the build fails.',
        'The home page said the open-source projects listed were “still maintained”. Four of the nine have not been updated for over a year. It now says that each entry states whether it is still updated.',
        'The About page said topics were published “after three steps”. It now says all nine are written and that medical and editorial review have not been done.',
        'A source was added to the puberty topic (NICHD). The MedlinePlus link it already cited did not open during this update, for reasons not identified, and the Resources page says so.',
        'All 56 external links were reopened. Two now point to the address they redirect to; three organisation sites block automated tools but open in a normal browser.',
      ],
    },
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
