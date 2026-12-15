/* 专题 02：月经健康 */
export default {
  slug: 'periods',
  icon: 'droplet',
  zh: {
    title: '月经健康：周期、经量与痛经',
    cardTitle: '月经健康',
    summary: '21 到 45 天的周期都可能正常。哪些情况不用担心，哪些情况需要看医生。',
    description:
      '月经周期怎么算、持续多久算正常、痛经怎么缓解，以及出现哪些情况需要就医。依据美国妇产科医师学会（ACOG）的科普资料编写。',
    lead: '月经是身体健康状况的一个信号。了解自己的周期，就能更早发现异常。',
    audience: '适合 12 岁以上读者',
    minAge: 12,
    readMinutes: 4,
    keyPoints: [
      '从这次月经第一天到下次第一天为一个月经周期，21 到 45 天都可能正常。',
      '每次持续 2 到 7 天。初潮后好几年才规律，很常见。',
      '痛经可以用热敷、运动和非处方止痛药缓解，严重时应就医。',
      '超过 3 个月没来月经、出血过多或疼痛影响生活，需要看医生。',
      '月经期并不是“安全期”，不能用来避孕。',
    ],
    sections: [
      {
        id: 'cycle',
        h: '周期怎么算',
        blocks: [
          {
            t: 'p',
            html: '从这次月经第一天算起，到下次月经第一天，是一个月经周期。平均约 28 天，但 <strong>21 到 45 天</strong>之间都可能正常。月经初潮后的头几年，周期不规律很常见，可能需要 6 年以上才稳定下来。',
          },
          {
            t: 'p',
            html: '每次月经一般持续 <strong>2 到 7 天</strong>。可以用日历或手机记录周期，既方便了解自己的规律，就诊时也能给医生提供准确的信息。',
          },
        ],
      },
      {
        id: 'pain',
        h: '痛经怎么办',
        blocks: [
          { t: 'p', html: '痛经很常见，与子宫收缩和前列腺素有关。以下方法可以缓解：' },
          {
            t: 'ul',
            items: [
              '在下腹部热敷；',
              '适度运动，保证睡眠；',
              '按说明书，或咨询药师、医生后，使用非处方止痛药；',
              '如果疼痛每次都影响上课、工作或休息，或者用药后不缓解，应该就医，排除子宫内膜异位症等疾病。',
            ],
          },
        ],
      },
      {
        id: 'products',
        h: '选择经期产品',
        blocks: [
          { t: 'p', html: '卫生巾、卫生棉条、月经杯都可以，按自己的舒适度选择。' },
          {
            t: 'ul',
            items: [
              '使用卫生棉条和月经杯前先洗手，并按说明书及时更换。棉条一般不超过 8 小时；',
              '卫生巾要及时更换，不要长时间不换。',
            ],
          },
          {
            t: 'p',
            html: '极少数情况下，棉条使用不当可能增加中毒性休克综合征（TSS）的风险。如果使用棉条期间突然高热、头晕、呕吐或出现皮疹，应立即取出棉条并尽快就医。',
          },
        ],
      },
      {
        id: 'when',
        h: '这些情况需要看医生',
        blocks: [
          {
            t: 'ul',
            items: [
              '月经持续超过 <strong>7 天</strong>；',
              '周期短于 <strong>21 天</strong>，或长于 <strong>45 天</strong>；',
              '原本规律的周期连续几个月变得不规律；',
              '到 <strong>15 岁</strong>仍没有月经初潮；',
              '来过月经后，<strong>超过 3 个月</strong>没有来月经；',
              '每 1 到 2 小时就湿透一片卫生巾或棉条；',
              '疼痛影响上课或日常活动，或者治疗后没有好转。',
            ],
          },
          {
            t: 'callout',
            tone: 'note',
            title: '月经推迟',
            html: '有过性生活且月经推迟，建议做怀孕检测。如果头晕、心慌或脉搏加快，应尽快就医。',
          },
        ],
      },
    ],
    sources: [
      { org: 'ACOG', title: 'Your First Period（FAQ049）', url: 'https://www.acog.org/womens-health/faqs/your-first-period' },
      { org: 'NHS', title: 'Toxic shock syndrome', url: 'https://www.nhs.uk/conditions/toxic-shock-syndrome/' },
    ],
  },
  en: {
    title: 'Period health: cycles, flow and pain',
    cardTitle: 'Period health',
    summary: 'Cycles anywhere from 21 to 45 days can be normal. What not to worry about, and what needs a doctor.',
    description:
      'How to count your cycle, how long a period should last, ways to ease period pain, and the signs that need a doctor. Based on guidance from the American College of Obstetricians and Gynecologists (ACOG).',
    lead: 'Your period is a signal about your health. Knowing your own cycle makes it easier to notice when something changes.',
    audience: 'For readers aged 12 and over',
    minAge: 12,
    readMinutes: 4,
    keyPoints: [
      'A cycle runs from the first day of one period to the first day of the next. 21 to 45 days can be normal.',
      'A period lasts 2 to 7 days. Irregular cycles for several years after the first period are common.',
      'Heat, exercise and over-the-counter pain relief help most period pain. Severe pain needs a doctor.',
      'No period for more than 3 months, very heavy bleeding or pain that disrupts life needs a doctor.',
      'A period is not a “safe time”. It cannot be used as contraception.',
    ],
    sections: [
      {
        id: 'cycle',
        h: 'How to count your cycle',
        blocks: [
          {
            t: 'p',
            html: 'A menstrual cycle runs from the first day of one period to the first day of the next. The average is about 28 days, but anything from <strong>21 to 45 days</strong> can be normal. Cycles are often irregular for the first few years after the first period, and can take 6 years or more to settle.',
          },
          {
            t: 'p',
            html: 'A period usually lasts <strong>2 to 7 days</strong>. Tracking your cycle in a calendar or app helps you learn your own pattern and gives a clinician accurate information if you need care.',
          },
        ],
      },
      {
        id: 'pain',
        h: 'Easing period pain',
        blocks: [
          { t: 'p', html: 'Period pain is very common. It is caused by the uterus contracting. These things help:' },
          {
            t: 'ul',
            items: [
              'A heat pad on the lower abdomen;',
              'Gentle exercise and enough sleep;',
              'An over-the-counter pain reliever, following the package directions or a pharmacist’s advice;',
              'If pain regularly keeps you from school, work or rest, or does not ease with pain relief, see a clinician to rule out conditions such as endometriosis.',
            ],
          },
        ],
      },
      {
        id: 'products',
        h: 'Choosing period products',
        blocks: [
          { t: 'p', html: 'Pads, tampons and menstrual cups all work. Choose whatever feels comfortable.' },
          {
            t: 'ul',
            items: [
              'Wash your hands before inserting a tampon or cup, and change it as the instructions say. A tampon should generally not stay in for more than 8 hours;',
              'Change pads regularly. Do not leave one on for a long time.',
            ],
          },
          {
            t: 'p',
            html: 'In rare cases, misuse of tampons can raise the risk of toxic shock syndrome (TSS). If you suddenly get a high fever, feel dizzy, vomit or develop a rash while using a tampon, remove it and get medical help straight away.',
          },
        ],
      },
      {
        id: 'when',
        h: 'When to see a doctor',
        blocks: [
          {
            t: 'ul',
            items: [
              'A period lasts longer than <strong>7 days</strong>;',
              'Periods come more often than every <strong>21 days</strong>, or less often than every <strong>45 days</strong>;',
              'Regular periods become irregular for several months;',
              'No period by <strong>age 15</strong>;',
              'Periods stop for <strong>more than 3 months</strong> after they have started;',
              'You soak through a pad or tampon every 1 to 2 hours;',
              'Pain stops you attending school or daily activities, or does not improve with treatment.',
            ],
          },
          {
            t: 'callout',
            tone: 'note',
            title: 'A late period',
            html: 'If you have had sex and your period is late, take a pregnancy test. If you feel light-headed, dizzy or your pulse is racing, see a doctor right away.',
          },
        ],
      },
    ],
    sources: [
      { org: 'ACOG', title: 'Your First Period (FAQ049)', url: 'https://www.acog.org/womens-health/faqs/your-first-period' },
      { org: 'NHS', title: 'Toxic shock syndrome', url: 'https://www.nhs.uk/conditions/toxic-shock-syndrome/' },
    ],
  },
};
