/* 专题 04：避孕基础 */
export default {
  slug: 'contraception',
  icon: 'capsule',
  zh: {
    title: '避孕基础：方法与效果',
    cardTitle: '避孕基础',
    summary: '没有一种方法是 100% 有效的，但不同方法的差别很大。',
    description:
      '常见避孕方法的第一年怀孕率对比，长效方法为什么最可靠，紧急避孕应该怎么用。数据来自美国疾控中心（CDC）。',
    lead: '选择避孕方法，是在健康状况、生活方式和效果之间做权衡。了解各种方法的真实效果，是做选择的第一步。',
    audience: '适合 15 岁以上读者',
    minAge: 15,
    readMinutes: 5,
    keyPoints: [
      '皮下埋植和宫内节育器最有效，第一年失败率低于 1%，而且不需要每天记住。',
      '短效口服避孕药、贴剂、阴道环在实际使用中，第一年的失败率约为 7%。',
      '男用避孕套实际使用一年的失败率约为 13%，但它同时能降低性传播感染的风险。',
      '“安全期”和体外排精不可靠，不适合作为常规方法。',
      '紧急避孕是补救措施，越早使用效果越好，不能替代常规避孕。',
    ],
    sections: [
      {
        id: 'effectiveness',
        h: '不同方法的效果差多少',
        blocks: [
          {
            t: 'p',
            html: '评价一种避孕方法，通常看“实际使用”的情况下，100 名女性使用第一年有多少人怀孕。下面是美国疾控中心（CDC）公布的数据：',
          },
          {
            t: 'table',
            head: ['方法', '第一年怀孕率（实际使用）'],
            rows: [
              ['皮下埋植', '0.1%'],
              ['含药宫内节育器', '0.1%–0.4%'],
              ['含铜宫内节育器', '0.8%'],
              ['避孕针', '4%'],
              ['短效口服避孕药、贴剂、阴道环', '7%'],
              ['男用避孕套', '13%'],
              ['女用避孕套', '21%'],
              ['杀精剂', '21%'],
              ['安全期法（易受孕期知晓法）', '2%–23%'],
            ],
            note: '数据来源：美国 CDC，统计的是美国女性的实际使用情况。',
          },
        ],
      },
      {
        id: 'long-acting',
        h: '长效方法为什么最可靠',
        blocks: [
          {
            t: 'p',
            html: '皮下埋植和宫内节育器属于“长效可逆避孕方法”，一次放置可以管用数年。它们的效果不依赖使用者每天记住什么，所以实际失败率最低。需要怀孕时可以取出，生育能力很快恢复。',
          },
          {
            t: 'p',
            html: '口服避孕药、贴剂和阴道环在正确、持续使用时效果很好，但漏服、延迟更换都会降低效果。',
          },
        ],
      },
      {
        id: 'condoms',
        h: '避孕套的双重作用',
        blocks: [
          {
            t: 'p',
            html: '避孕套是唯一同时能明显降低性传播感染风险的避孕方法，需要全程、正确使用。把避孕套和另一种方法（比如口服避孕药）一起用，可以同时提高避孕效果并预防感染。',
          },
        ],
      },
      {
        id: 'emergency',
        h: '关于紧急避孕',
        blocks: [
          {
            t: 'p',
            html: '紧急避孕是在避孕失败或者没有采取避孕措施之后使用的补救方法，<strong>不能作为常规避孕手段</strong>。越早使用，效果越好。',
          },
          {
            t: 'p',
            html: '使用紧急避孕后，如果月经推迟，应做怀孕检测。之后应选择一种常规的避孕方法，必要时进行性传播感染检测。',
          },
          {
            t: 'callout',
            tone: 'note',
            title: '在我国',
            html: '国家基本公共卫生服务项目免费提供基本避孕药具，可以到社区卫生服务中心、乡镇卫生院等机构咨询领取。选择方法前，建议先咨询医生。',
          },
        ],
      },
    ],
    sources: [
      { org: 'CDC', title: 'Contraception and Birth Control Methods', url: 'https://www.cdc.gov/contraception/about/index.html' },
      { org: 'NHS', title: 'Contraception', url: 'https://www.nhs.uk/contraception/' },
      { org: '国家卫生健康委', title: '《国家基本公共卫生服务规范（第三版）》：免费提供避孕药具' },
    ],
  },
  en: {
    title: 'Contraception basics: methods and effectiveness',
    cardTitle: 'Contraception basics',
    summary: 'No method is 100% effective, but the differences between methods are large.',
    description:
      'First-year pregnancy rates for common methods, why long-acting methods are the most reliable, and how emergency contraception should be used. Data from the US CDC.',
    lead: 'Choosing contraception means balancing your health, your lifestyle and how well a method works. Knowing how well each method really works is the first step.',
    audience: 'For readers aged 15 and over',
    minAge: 15,
    readMinutes: 5,
    keyPoints: [
      'The implant and IUDs are the most effective, with fewer than 1 in 100 users pregnant in the first year, and nothing to remember.',
      'With typical use, the pill, patch and ring fail for about 7 in 100 users in the first year.',
      'The male condom fails for about 13 in 100 with typical use, but it also lowers the risk of STIs.',
      'Fertility awareness and withdrawal are unreliable. They are not good regular methods.',
      'Emergency contraception is a back-up. The sooner it is used, the better it works.',
    ],
    sections: [
      {
        id: 'effectiveness',
        h: 'How well do the different methods work?',
        blocks: [
          {
            t: 'p',
            html: 'Methods are usually compared by “typical use”: out of 100 women using a method for a year, how many become pregnant. The table shows figures published by the US Centers for Disease Control and Prevention (CDC).',
          },
          {
            t: 'table',
            head: ['Method', 'Pregnancies in the first year (typical use)'],
            rows: [
              ['Implant', '0.1%'],
              ['Hormonal IUD', '0.1%–0.4%'],
              ['Copper IUD', '0.8%'],
              ['Injection', '4%'],
              ['Combined pill, patch, vaginal ring', '7%'],
              ['Male condom', '13%'],
              ['Female condom', '21%'],
              ['Spermicide', '21%'],
              ['Fertility awareness-based methods', '2%–23%'],
            ],
            note: 'Source: US CDC. Figures describe typical use among women in the United States.',
          },
        ],
      },
      {
        id: 'long-acting',
        h: 'Why long-acting methods are the most reliable',
        blocks: [
          {
            t: 'p',
            html: 'The implant and the IUD are “long-acting reversible contraception”, or LARC. Once in place they last for years. Because they do not depend on anything the user has to remember, their real-world failure rates are the lowest. They can be removed when you want to become pregnant, and fertility returns quickly.',
          },
          {
            t: 'p',
            html: 'The pill, patch and ring work very well when used correctly and consistently, but missed pills and late changes reduce how well they work.',
          },
        ],
      },
      {
        id: 'condoms',
        h: 'Condoms do two jobs',
        blocks: [
          {
            t: 'p',
            html: 'Condoms are the only method that also substantially lowers the risk of STIs. They need to be used correctly, from start to finish. Using a condom together with another method, such as the pill, improves contraception and protects against infection at the same time.',
          },
        ],
      },
      {
        id: 'emergency',
        h: 'About emergency contraception',
        blocks: [
          {
            t: 'p',
            html: 'Emergency contraception is a back-up for when contraception failed or was not used. <strong>It is not a regular method.</strong> The sooner it is used, the better it works.',
          },
          {
            t: 'p',
            html: 'If your period is late after using emergency contraception, take a pregnancy test. Afterwards, choose a regular method, and consider STI testing if there was a risk.',
          },
          {
            t: 'callout',
            tone: 'note',
            title: 'Getting advice',
            html: 'A doctor, nurse or sexual health clinic can help you choose a method that fits your health and your life. Emergency contraception is available from pharmacies and clinics, and rules vary by country.',
          },
        ],
      },
    ],
    sources: [
      { org: 'CDC', title: 'Contraception and Birth Control Methods', url: 'https://www.cdc.gov/contraception/about/index.html' },
      { org: 'NHS', title: 'Contraception', url: 'https://www.nhs.uk/contraception/' },
    ],
  },
};
