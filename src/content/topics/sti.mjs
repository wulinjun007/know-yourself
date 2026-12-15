/* 专题 05：性传播感染 */
export default {
  slug: 'sti',
  icon: 'microbe',
  zh: {
    title: '性传播感染：预防与检测',
    cardTitle: '性传播感染',
    summary: '大多数性传播感染没有症状，检测是唯一能确定的方法。',
    description:
      '常见的性传播感染有哪些，为什么没有症状也要检测，如何预防，以及艾滋病检测的窗口期。依据世界卫生组织和美国 CDC 的资料编写。',
    lead: '性传播感染很常见，其中大多数可以治愈，或者得到很好的控制。关键在于三点：预防、检测、及时治疗。',
    audience: '适合 15 岁以上读者',
    minAge: 15,
    readMinutes: 6,
    keyPoints: [
      '世界卫生组织估计，全球每天有 100 多万人新发可治愈的性传播感染，其中大多数没有症状。',
      '没有症状不等于没有感染，检测是唯一能确定的方法。',
      '正确、持续使用避孕套能大幅降低风险，但不能完全预防所有感染。',
      '艾滋病检测有“窗口期”，不同检测方法的窗口期不同。',
      '接受有效治疗、病毒载量检测不到的艾滋病感染者，不会通过性行为传播艾滋病病毒。',
    ],
    sections: [
      {
        id: 'common',
        h: '常见的性传播感染',
        blocks: [
          { t: 'p', html: '世界卫生组织列出的常见性传播感染包括：' },
          {
            t: 'ul',
            items: [
              '<strong>可以治愈的：</strong>衣原体感染、淋病、梅毒、滴虫病；',
              '<strong>可以控制的病毒性感染：</strong>艾滋病病毒（HIV）感染、人乳头瘤病毒（HPV）感染、生殖器疱疹、乙型肝炎。',
            ],
          },
          {
            t: 'p',
            html: '世界卫生组织估计，15–49 岁人群中<strong>每天有 100 多万人</strong>新发可治愈的性传播感染，<strong>其中大多数没有症状</strong>。看起来健康的人，也可能携带并传播感染。',
          },
        ],
      },
      {
        id: 'prevent',
        h: '如何预防',
        blocks: [
          {
            t: 'ul',
            items: [
              '每次性行为全程、正确使用避孕套。它是最有效的防护措施之一，但对生殖器疱疹、梅毒等引起溃疡的感染，保护并不完全；',
              '减少性伴数量，和伴侣一起检测；',
              '接种疫苗：HPV 疫苗、乙肝疫苗；',
              '不共用针具；',
              '高风险人群可以在医生指导下使用艾滋病暴露前预防（PrEP）。',
            ],
          },
        ],
      },
      {
        id: 'window',
        h: '艾滋病检测的“窗口期”',
        blocks: [
          {
            t: 'p',
            html: '从可能感染，到检测能够查出来，需要一段时间，这段时间叫窗口期。不同检测方法的窗口期不同（美国 CDC 数据）：',
          },
          {
            t: 'table',
            head: ['检测方法', '暴露后可检出的大致时间'],
            rows: [
              ['核酸检测（NAT）', '10–33 天'],
              ['抗原/抗体联合检测（实验室抽血）', '18–45 天'],
              ['快速抗原/抗体检测（指尖采血）', '18–90 天'],
              ['抗体检测（含大多数自检试剂）', '23–90 天'],
            ],
            note: '如果可能暴露后的检测结果为阴性，但仍在窗口期内，需要在窗口期过后再检测一次。',
          },
          {
            t: 'p',
            html: '各地疾病预防控制中心提供<strong>免费、保密</strong>的艾滋病自愿咨询检测（VCT），公立医院也可以检测。',
          },
        ],
      },
      {
        id: 'uu',
        h: '“检测不到 = 不传染”',
        blocks: [
          {
            t: 'p',
            html: '艾滋病感染者坚持接受抗病毒治疗，体内病毒载量持续检测不到时，<strong>不会通过性行为将病毒传给性伴</strong>。这一结论已被世界卫生组织确认，常被称为 U=U。',
          },
          {
            t: 'p',
            html: '其他性传播感染大多可以通过抗生素或抗病毒药物治愈或控制，越早治疗越好。确诊后应告知性伴一起检测和治疗。',
          },
        ],
      },
      {
        id: 'pep',
        h: '可能暴露之后',
        blocks: [
          {
            t: 'p',
            html: '如果发生了可能感染艾滋病的高风险暴露（例如安全套破裂、遭受性侵害、共用针具），应<strong>尽快</strong>就医评估。艾滋病暴露后预防（PEP）需要在暴露后 <strong>72 小时内</strong>开始，越早越好，通常需要连续服药 28 天。',
          },
        ],
      },
    ],
    sources: [
      { org: 'WHO', title: '性传播感染（实况报道）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)' },
      { org: 'CDC', title: 'Getting Tested for HIV', url: 'https://www.cdc.gov/hiv/testing/index.html' },
      { org: 'WHO', title: 'HIV and AIDS（实况报道）', url: 'https://www.who.int/news-room/fact-sheets/detail/hiv-aids' },
      { org: '中国疾控中心', title: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/' },
    ],
  },
  en: {
    title: 'STIs: prevention and testing',
    cardTitle: 'STI prevention',
    summary: 'Most STIs cause no symptoms. Testing is the only way to know for sure.',
    description:
      'The common STIs, why testing matters even without symptoms, how to protect yourself, and the window periods for HIV tests. Based on WHO and US CDC guidance.',
    lead: 'STIs are common, and most can be cured or managed well. Three things matter: prevention, testing and early treatment.',
    audience: 'For readers aged 15 and over',
    minAge: 15,
    readMinutes: 6,
    keyPoints: [
      'WHO estimates that more than 1 million curable STIs are acquired every day, most of them without symptoms.',
      'No symptoms does not mean no infection. Testing is the only way to know.',
      'Condoms, used correctly and consistently, cut the risk sharply but do not fully protect against every STI.',
      'HIV tests have a “window period”, which differs by test type.',
      'People with HIV who take effective treatment and have an undetectable viral load do not transmit HIV through sex.',
    ],
    sections: [
      {
        id: 'common',
        h: 'The common STIs',
        blocks: [
          { t: 'p', html: 'The STIs listed by the World Health Organization include:' },
          {
            t: 'ul',
            items: [
              '<strong>Curable:</strong> chlamydia, gonorrhoea, syphilis and trichomoniasis;',
              '<strong>Viral infections that can be managed:</strong> HIV, human papillomavirus (HPV), genital herpes and hepatitis B.',
            ],
          },
          {
            t: 'p',
            html: 'WHO estimates that <strong>more than 1 million curable STIs are acquired every day</strong> among people aged 15 to 49, <strong>most of them without symptoms</strong>. Someone who looks and feels healthy can still carry and pass on an infection.',
          },
        ],
      },
      {
        id: 'prevent',
        h: 'How to protect yourself',
        blocks: [
          {
            t: 'ul',
            items: [
              'Use a condom correctly, every time, from start to finish. Condoms are one of the most effective protections, but they do not fully protect against infections that cause ulcers, such as genital herpes or syphilis;',
              'Have fewer partners, and get tested together with your partner;',
              'Get vaccinated: the HPV and hepatitis B vaccines;',
              'Never share needles;',
              'People at substantial risk can take HIV pre-exposure prophylaxis (PrEP), prescribed by a clinician.',
            ],
          },
        ],
      },
      {
        id: 'window',
        h: 'The HIV test “window period”',
        blocks: [
          {
            t: 'p',
            html: 'It takes time after a possible exposure before a test can detect HIV. This is the window period, and it differs by test type (US CDC figures):',
          },
          {
            t: 'table',
            head: ['Test type', 'Detectable roughly this long after exposure'],
            rows: [
              ['Nucleic acid test (NAT)', '10–33 days'],
              ['Antigen/antibody lab test (blood draw)', '18–45 days'],
              ['Rapid antigen/antibody test (finger prick)', '18–90 days'],
              ['Antibody tests (including most self-tests)', '23–90 days'],
            ],
            note: 'If you test negative after a possible exposure but are still inside the window period, test again after the window period.',
          },
          {
            t: 'p',
            html: 'Sexual health clinics, family doctors and community clinics offer testing. In many countries, rapid tests and self-tests are also available.',
          },
        ],
      },
      {
        id: 'uu',
        h: 'Undetectable equals untransmittable',
        blocks: [
          {
            t: 'p',
            html: 'People with HIV who take antiretroviral treatment and keep an undetectable viral load <strong>do not pass the virus on to their sexual partners</strong>. WHO confirms this finding. It is often shortened to U=U.',
          },
          {
            t: 'p',
            html: 'Most other STIs can be cured or controlled with antibiotics or antiviral medicines, and early treatment works best. If you are diagnosed, let your partners know so that they can be tested and treated too.',
          },
        ],
      },
      {
        id: 'pep',
        h: 'After a possible exposure',
        blocks: [
          {
            t: 'p',
            html: 'If you have had a high-risk possible exposure to HIV, for example a condom breaking, a sexual assault or shared needles, seek medical advice <strong>as soon as possible</strong>. HIV post-exposure prophylaxis (PEP) must be started <strong>within 72 hours</strong>, the sooner the better, and is usually taken for 28 days.',
          },
        ],
      },
    ],
    sources: [
      { org: 'WHO', title: 'Sexually transmitted infections (STIs), fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)' },
      { org: 'CDC', title: 'Getting Tested for HIV', url: 'https://www.cdc.gov/hiv/testing/index.html' },
      { org: 'WHO', title: 'HIV and AIDS, fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/hiv-aids' },
    ],
  },
};
