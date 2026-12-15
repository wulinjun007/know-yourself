/* 专题 06：HPV 与疫苗 */
export default {
  slug: 'hpv',
  icon: 'syringe',
  zh: {
    title: 'HPV 与疫苗：你需要知道的',
    cardTitle: 'HPV 与疫苗',
    summary: 'HPV 感染很常见，绝大多数会被身体自行清除。疫苗和筛查能有效预防宫颈癌。',
    description:
      '什么是 HPV，感染后会不会得宫颈癌，疫苗应该在什么年龄接种，接种后为什么还要筛查。依据世界卫生组织的资料编写。',
    lead: '人乳头瘤病毒（HPV）感染非常常见，绝大多数会被身体自行清除。疫苗和定期筛查，是预防宫颈癌最有效的两种手段。',
    audience: '适合 12 岁以上读者，以及家长',
    minAge: 12,
    readMinutes: 5,
    keyPoints: [
      '几乎所有有过性生活的人，一生中都可能感染 HPV；90% 的感染会被身体自行清除。',
      '只有高危型 HPV 的持续感染，才可能发展为宫颈癌等疾病。',
      '世界卫生组织优先建议 9–14 岁女孩在开始性生活之前接种疫苗，接种 1 剂或 2 剂。',
      '接种疫苗不能代替筛查。世卫组织建议女性从 30 岁起定期筛查。',
      'HPV 疫苗安全有效，常见的不良反应是接种部位疼痛等轻微反应。',
    ],
    sections: [
      {
        id: 'what',
        h: 'HPV 是什么',
        blocks: [
          {
            t: 'p',
            html: 'HPV 是一组非常常见的病毒，已知有 200 多种。它通过皮肤和黏膜的密切接触传播，性行为是主要的传播途径。',
          },
          {
            t: 'p',
            html: '世界卫生组织指出，<strong>几乎所有性活跃的人都会在一生中的某个时刻感染 HPV</strong>，通常没有症状。在 <strong>90% 的人</strong>中，身体会在一两年内自行控制并清除感染，不留下影响。',
          },
        ],
      },
      {
        id: 'cancer',
        h: '感染 HPV 不等于会得宫颈癌',
        blocks: [
          {
            t: 'p',
            html: 'HPV 分为低危型和高危型。只有高危型 HPV 的<strong>持续感染</strong>，才可能在多年之后发展为宫颈癌、肛门癌、口咽癌等，这个过程通常需要十年以上。',
          },
          {
            t: 'p',
            html: '所以，感染 HPV 并不意味着一定会得癌症，也不能说明任何人的品行。',
          },
        ],
      },
      {
        id: 'vaccine',
        h: '疫苗：什么时候接种',
        blocks: [
          {
            t: 'p',
            html: 'HPV 疫苗在<strong>尚未开始性生活、尚未感染 HPV</strong> 时接种，效果最好。世界卫生组织的建议是：',
          },
          {
            t: 'ul',
            items: [
              '优先为 <strong>9–14 岁的女孩</strong>接种；',
              '可以接种 <strong>1 剂或 2 剂</strong>；',
              '免疫系统功能低下的人应接种 2 剂或 3 剂。',
            ],
          },
          {
            t: 'p',
            html: '中国内地已批准二价、四价、九价 HPV 疫苗，不同产品的适用年龄不同，具体以疫苗说明书和当地接种门诊为准。部分地区已为适龄中学女生提供免费接种。',
          },
          {
            t: 'p',
            html: '已有性生活或曾经感染过 HPV 的人仍然可以接种，只是保护效果可能不如感染前接种。疫苗不能治疗已经发生的感染。',
          },
        ],
      },
      {
        id: 'screening',
        h: '接种后仍然要筛查',
        blocks: [
          { t: 'p', html: '疫苗不能覆盖所有高危型病毒，所以定期筛查仍然重要。世界卫生组织建议：' },
          {
            t: 'ul',
            items: [
              '一般女性从 <strong>30 岁</strong>起，每 5–10 年筛查一次；',
              '艾滋病病毒感染者从 <strong>25 岁</strong>起，每 3 年筛查一次。',
            ],
          },
          { t: 'p', html: '中国的筛查年龄和频率，以当地卫生健康部门的方案为准。' },
        ],
      },
    ],
    sources: [
      { org: 'WHO', title: '人乳头状瘤病毒与癌症（实况报道）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
      { org: 'WHO', title: 'Cervical cancer（实况报道）', url: 'https://www.who.int/news-room/fact-sheets/detail/cervical-cancer' },
    ],
  },
  en: {
    title: 'HPV and the vaccine: what to know',
    cardTitle: 'HPV & the vaccine',
    summary: 'HPV is very common, and almost all infections clear on their own. Vaccination and screening prevent cervical cancer.',
    description:
      'What HPV is, whether infection leads to cancer, when the vaccine works best, and why screening still matters after vaccination. Based on WHO guidance.',
    lead: 'Human papillomavirus (HPV) infection is extremely common, and almost all infections clear on their own. Vaccination and regular screening are the two most effective ways to prevent cervical cancer.',
    audience: 'For readers aged 12 and over, plus parents',
    minAge: 12,
    readMinutes: 5,
    keyPoints: [
      'Almost everyone who has sex will get HPV at some point. 90% of infections are cleared by the body.',
      'Only a persistent infection with a high-risk type can lead to cervical cancer.',
      'WHO prioritises girls aged 9–14, before they become sexually active, with 1 or 2 doses.',
      'Vaccination does not replace screening. WHO recommends screening from age 30.',
      'HPV vaccines are safe and effective. Common side effects are mild, such as a sore arm.',
    ],
    sections: [
      {
        id: 'what',
        h: 'What HPV is',
        blocks: [
          {
            t: 'p',
            html: 'HPV is a very common family of viruses, with more than 200 known types. It spreads through close skin-to-skin and mucosal contact, and sex is the main route.',
          },
          {
            t: 'p',
            html: 'WHO states that <strong>almost all sexually active people will be infected at some point in their lives</strong>, usually without symptoms. In <strong>90% of people</strong>, the body controls and clears the infection within a year or two, with no lasting effects.',
          },
        ],
      },
      {
        id: 'cancer',
        h: 'HPV infection is not the same as cancer',
        blocks: [
          {
            t: 'p',
            html: 'HPV types are divided into low-risk and high-risk. Only a <strong>persistent infection</strong> with a high-risk type can, over many years, develop into cervical, anal or oropharyngeal cancer. That usually takes a decade or more.',
          },
          {
            t: 'p',
            html: 'So an HPV infection does not mean cancer is coming, and it says nothing about anyone’s character.',
          },
        ],
      },
      {
        id: 'vaccine',
        h: 'The vaccine: when to have it',
        blocks: [
          {
            t: 'p',
            html: 'The HPV vaccine works best <strong>before someone becomes sexually active and before any exposure to HPV</strong>. WHO recommends:',
          },
          {
            t: 'ul',
            items: [
              'Prioritise <strong>girls aged 9–14</strong>;',
              'Give <strong>1 or 2 doses</strong>;',
              'People with reduced immune systems should receive 2 or 3 doses.',
            ],
          },
          {
            t: 'p',
            html: 'Many countries also offer the vaccine to boys, and to adults up to age 45. What is available depends on your national programme, so check locally.',
          },
          {
            t: 'p',
            html: 'You can still be vaccinated after becoming sexually active or after an HPV infection, although the benefit is greatest before any exposure. The vaccine cannot treat an existing infection.',
          },
        ],
      },
      {
        id: 'screening',
        h: 'Screening still matters after vaccination',
        blocks: [
          { t: 'p', html: 'Vaccines do not cover every high-risk type, so regular screening still matters. WHO recommends:' },
          {
            t: 'ul',
            items: [
              'For women in general, screening <strong>every 5–10 years from age 30</strong>;',
              'For women living with HIV, screening <strong>every 3 years from age 25</strong>.',
            ],
          },
          { t: 'p', html: 'Screening ages and intervals vary by country. Follow your national programme.' },
        ],
      },
    ],
    sources: [
      { org: 'WHO', title: 'Human papillomavirus and cancer, fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
      { org: 'WHO', title: 'Cervical cancer, fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/cervical-cancer' },
    ],
  },
};
