/* 专题 08：常见迷思 */
export default {
  slug: 'myths',
  icon: 'sparkle',
  zh: {
    title: '常见迷思与事实',
    cardTitle: '常见迷思',
    summary: '关于身体、避孕和感染的 9 个常见误解，以及证据怎么说。',
    description:
      '“处女膜”能判断吗？第一次一定痛吗？安全期避孕可靠吗？逐条澄清关于身体、避孕和感染的常见误解。',
    lead: '误解会带来不必要的焦虑，也可能让人做出危险的选择。下面这些说法，你大概听过其中几条。',
    audience: '适合 13 岁以上读者',
    minAge: 13,
    readMinutes: 5,
    keyPoints: [
      '“处女膜检查”没有科学依据，无法判断一个人是否发生过性行为。',
      '第一次性行为不一定疼痛，也不一定出血。',
      '“安全期”和体外排精不可靠。',
      '多数性传播感染没有症状，看起来健康不代表没有感染。',
      '停用短效避孕药后，生育能力通常很快恢复。',
    ],
    sections: [
      {
        id: 'body',
        h: '关于身体',
        blocks: [
          {
            t: 'p',
            html: '<strong>迷思：可以通过“处女膜”判断一个人是否发生过性行为。</strong><br>事实：世界卫生组织、联合国妇女署、联合国人口基金发布的联合声明指出，这类检查<strong>没有科学依据</strong>。阴道口周围的组织（常被称为“处女膜”）因人而异，有弹性，可能因运动、使用卫生棉条等发生变化，也可能在性行为之后没有明显改变。它不能证明，也不能否定任何人的经历。',
          },
          {
            t: 'p',
            html: '<strong>迷思：第一次性行为一定会疼痛、一定会出血。</strong><br>事实：不一定。不适常常与紧张、准备不足有关。放慢节奏、充分沟通、必要时使用润滑剂，都能减少不适。如果疼痛持续存在，应该就医。疼痛不是必须忍受的。',
          },
          {
            t: 'p',
            html: '<strong>迷思：自慰有害健康。</strong><br>事实：没有证据表明适度自慰会损害身体或影响生育。',
          },
          {
            t: 'p',
            html: '<strong>迷思：生殖器的大小决定健康和能力。</strong><br>事实：在正常范围内，大小因人而异，与健康和生育能力没有关系。',
          },
        ],
      },
      {
        id: 'pregnancy',
        h: '关于避孕',
        blocks: [
          {
            t: 'p',
            html: '<strong>迷思：“安全期”和体外排精可以可靠地避孕。</strong><br>事实：两者都不可靠。排卵的时间会变化，体外排精在开始之前就可能已经有精子进入。美国 CDC 的数据显示，易受孕期知晓法在实际使用中的失败率为 2%–23%，差异很大。建议选择更可靠的方法。',
          },
          {
            t: 'p',
            html: '<strong>迷思：吃了避孕药，以后就怀不上了。</strong><br>事实：不会。停药以后，生育能力通常很快恢复。',
          },
          {
            t: 'p',
            html: '<strong>迷思：月经期不会怀孕。</strong><br>事实：概率较低，但并不是零，尤其是周期较短的时候。月经期不能用来避孕。',
          },
        ],
      },
      {
        id: 'infection',
        h: '关于感染',
        blocks: [
          {
            t: 'p',
            html: '<strong>迷思：看起来健康的人不会有性传播感染。</strong><br>事实：大多数性传播感染<strong>没有症状</strong>。是不是感染，只能通过检测来判断。',
          },
          {
            t: 'p',
            html: '<strong>迷思：感染 HPV 就是生活“不检点”，而且一定会得癌症。</strong><br>事实：HPV 感染非常普遍，90% 会被身体自行清除。感染 HPV 不说明任何人的品行，也不等于会得癌症。',
          },
          {
            t: 'p',
            html: '<strong>迷思：口服避孕药能预防性传播感染。</strong><br>事实：不能。只有避孕套能同时降低感染的风险。',
          },
        ],
      },
    ],
    sources: [
      { org: 'WHO 等', title: 'Eliminating virginity testing: An inter-agency statement（2018）' },
      { org: 'CDC', title: 'Contraception and Birth Control Methods', url: 'https://www.cdc.gov/contraception/about/index.html' },
      { org: 'WHO', title: '性传播感染（实况报道）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)' },
      { org: 'WHO', title: '人乳头状瘤病毒与癌症（实况报道）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
      { org: 'NHS', title: 'Contraception', url: 'https://www.nhs.uk/contraception/' },
    ],
  },
  en: {
    title: 'Common myths, and the facts',
    cardTitle: 'Common myths',
    summary: 'Nine common misconceptions about bodies, contraception and infection, and what the evidence says.',
    description:
      'Can a “virginity test” tell you anything? Does the first time always hurt? Is the “safe period” reliable? Nine common myths, checked against the evidence.',
    lead: 'Myths create needless anxiety, and they can push people towards risky choices. You have probably heard some of these before.',
    audience: 'For readers aged 13 and over',
    minAge: 13,
    readMinutes: 5,
    keyPoints: [
      '“Virginity testing” has no scientific basis. It cannot show whether someone has had sex.',
      'The first time does not have to hurt, and does not always cause bleeding.',
      'Fertility awareness and withdrawal are unreliable.',
      'Most STIs cause no symptoms. Looking healthy does not mean being infection-free.',
      'Fertility usually returns quickly after stopping the pill.',
    ],
    sections: [
      {
        id: 'body',
        h: 'About bodies',
        blocks: [
          {
            t: 'p',
            html: '<strong>Myth: a “virginity test” can show whether someone has had sex.</strong><br>Fact: a joint statement by WHO, UN Women and UNFPA says these examinations <strong>have no scientific merit</strong>. The tissue around the vaginal opening (often called the hymen) varies from person to person, is elastic, can change through sport or tampon use, and may show no difference after sex. It proves nothing, either way.',
          },
          {
            t: 'p',
            html: '<strong>Myth: the first time always hurts and always causes bleeding.</strong><br>Fact: not necessarily. Discomfort is often about nervousness or not being ready. Going slowly, talking, and using lubricant if needed all help. If pain persists, see a clinician. Pain is not something you have to put up with.',
          },
          {
            t: 'p',
            html: '<strong>Myth: masturbation is harmful.</strong><br>Fact: there is no evidence that moderate masturbation harms the body or fertility.',
          },
          {
            t: 'p',
            html: '<strong>Myth: the size of the genitals determines health and ability.</strong><br>Fact: within the normal range, size varies and has no bearing on health or fertility.',
          },
        ],
      },
      {
        id: 'pregnancy',
        h: 'About contraception',
        blocks: [
          {
            t: 'p',
            html: '<strong>Myth: the “safe period” and withdrawal are reliable contraception.</strong><br>Fact: neither is reliable. Ovulation shifts, and sperm can be present before withdrawal. US CDC data show fertility-awareness methods failing for between 2% and 23% of users in a year of typical use. Choose a more reliable method.',
          },
          {
            t: 'p',
            html: '<strong>Myth: once you have taken the pill you will not be able to get pregnant.</strong><br>Fact: not true. Fertility usually returns soon after you stop.',
          },
          {
            t: 'p',
            html: '<strong>Myth: you cannot get pregnant during a period.</strong><br>Fact: it is less likely, but not impossible, especially with short cycles. A period is not a contraceptive.',
          },
        ],
      },
      {
        id: 'infection',
        h: 'About infection',
        blocks: [
          {
            t: 'p',
            html: '<strong>Myth: someone who looks healthy cannot have an STI.</strong><br>Fact: most STIs cause <strong>no symptoms</strong>. Only a test can tell.',
          },
          {
            t: 'p',
            html: '<strong>Myth: getting HPV means someone was careless, and means cancer is coming.</strong><br>Fact: HPV is extremely common, and 90% of infections clear on their own. It says nothing about anyone’s character, and it does not mean cancer.',
          },
          {
            t: 'p',
            html: '<strong>Myth: the pill protects against STIs.</strong><br>Fact: it does not. Only condoms also lower the risk of infection.',
          },
        ],
      },
    ],
    sources: [
      { org: 'WHO et al.', title: 'Eliminating virginity testing: An inter-agency statement (2018)' },
      { org: 'CDC', title: 'Contraception and Birth Control Methods', url: 'https://www.cdc.gov/contraception/about/index.html' },
      { org: 'WHO', title: 'Sexually transmitted infections (STIs), fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)' },
      { org: 'WHO', title: 'Human papillomavirus and cancer, fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
      { org: 'NHS', title: 'Contraception', url: 'https://www.nhs.uk/contraception/' },
    ],
  },
};
