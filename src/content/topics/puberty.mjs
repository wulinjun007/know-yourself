/* 专题 01：青春期与身体 */
export default {
  slug: 'puberty',
  icon: 'sprout',
  zh: {
    title: '青春期：身体在变化',
    cardTitle: '青春期与身体',
    summary: '发育有早有晚，每个人的节奏都不同。哪些是正常现象，什么情况下该看医生。',
    description:
      '青春期通常在 8 到 14 岁之间开始。本文介绍男孩和女孩的发育顺序、常见的担心、日常清洁，以及需要就医评估的情况。',
    lead: '青春期是身体从儿童成长为成年人的过程。它什么时候开始、持续多久，因人而异，而大多数差异都是正常的。',
    audience: '适合 12 岁以上读者，以及家长和教师',
    minAge: 12,
    readMinutes: 4,
    keyPoints: [
      '青春期通常在 8 到 14 岁之间开始，早晚因人而异。',
      '男孩和女孩的发育都遵循大致的顺序，但速度各不相同。',
      '两侧略有差异、长痘、出汗增多、情绪波动，都很常见。',
      '外阴用清水清洗即可，不需要、也不应该冲洗阴道内部。',
      '8 岁前出现发育迹象，或 15 岁仍未开始发育，建议就医评估。',
    ],
    sections: [
      {
        id: 'timing',
        h: '每个人开始的时间都不一样',
        blocks: [
          {
            t: 'p',
            html: '青春期通常在 <strong>8 到 14 岁</strong>之间开始。同样是 12 岁，有的孩子已经长高很多，有的还没有开始变化，这两种情况都可以是正常的。',
          },
          {
            t: 'p',
            html: '女孩的发育大致依次是：乳房开始发育 → 出现阴毛 → 身高快速增长 → 月经初潮。男孩大致是：睾丸增大 → 出现阴毛 → 身高快速增长、阴茎增大 → 变声、长出胡须。这只是大致的顺序，并不是每个人都会按同样的节奏走。',
          },
        ],
      },
      {
        id: 'common',
        h: '这些变化很常见',
        blocks: [
          {
            t: 'p',
            html: '身体两侧略有不同（比如一侧乳房或睾丸比另一侧稍大）很常见。痤疮（粉刺）、出汗增多、体味变化、情绪起伏，都是激素变化带来的正常现象。',
          },
          {
            t: 'p',
            html: '女孩在月经初潮前后出现少量白色或透明的阴道分泌物（白带），也是正常的。',
          },
        ],
      },
      {
        id: 'hygiene',
        h: '日常清洁与护理',
        blocks: [
          {
            t: 'ul',
            items: [
              '每天用清水清洗外阴即可，不需要使用特殊的清洗液。',
              '<strong>不要冲洗阴道内部。</strong>阴道有自我清洁的能力，冲洗会破坏正常的菌群平衡，反而增加感染的风险。',
              '选择透气的棉质内裤，每天更换。',
              '痤疮可以用温和的洁面产品清洁；如果比较严重，可以看皮肤科医生。',
            ],
          },
          {
            t: 'callout',
            tone: 'care',
            title: '关于性欲',
            html: '青春期出现性欲和性幻想是正常的，适度自慰不会损害身体健康。感到困惑时，可以和信任的成年人或医生聊聊。',
          },
        ],
      },
      {
        id: 'when',
        h: '什么情况下需要看医生',
        blocks: [
          {
            t: 'p',
            html: '大多数差异不需要担心。但下面这些情况，建议到医院评估：',
          },
          {
            t: 'ul',
            items: [
              '在 <strong>8 岁前</strong>出现发育迹象（性早熟）；',
              '到 <strong>15 岁</strong>还没有开始发育（青春期延迟）；',
              '女孩到 <strong>15 岁</strong>仍没有月经初潮，或者乳房开始发育 3 年后仍未来月经。',
            ],
          },
          {
            t: 'p',
            html: '医生会通过体格检查、激素化验等方式判断是否需要处理。很多情况下，只是需要观察和安抚。',
          },
        ],
      },
    ],
    sources: [
      { org: 'NHS', title: 'Early or delayed puberty', url: 'https://www.nhs.uk/conditions/early-or-delayed-puberty/' },
      { org: 'NICHD', title: 'Puberty', url: 'https://www.nichd.nih.gov/health/topics/puberty' },
      { org: 'MedlinePlus', title: 'Puberty', url: 'https://medlineplus.gov/puberty.html' },
      {
        org: 'ACOG',
        title: 'Your First Period（FAQ049）',
        url: 'https://www.acog.org/womens-health/faqs/your-first-period',
      },
      {
        org: 'ACOG',
        title: 'Vulvovaginal Health',
        url: 'https://www.acog.org/womens-health/faqs/vulvovaginal-health',
      },
      {
        org: 'UNESCO',
        title: '国际性教育技术指导纲要（修订版）',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000260770',
      },
    ],
  },
  en: {
    title: 'Puberty: your changing body',
    cardTitle: 'Puberty & your body',
    summary: 'Everyone starts at a different time and moves at a different pace. What is normal, and when to see a doctor.',
    description:
      'Puberty usually starts between the ages of 8 and 14. The typical order of changes for girls and boys, common worries, everyday hygiene, and the signs that deserve a medical check-up.',
    lead: 'Puberty is the process of growing from a child into an adult. When it starts and how long it lasts vary from person to person, and most of that variation is completely normal.',
    audience: 'For readers aged 12 and over, plus parents and teachers',
    minAge: 12,
    readMinutes: 4,
    keyPoints: [
      'Puberty usually starts between the ages of 8 and 14. Earlier or later is often normal.',
      'Girls and boys follow a rough order of changes, but at very different speeds.',
      'Slight differences between sides, spots, more sweat and mood swings are all common.',
      'Wash the vulva with water only. Douching is unnecessary and can be harmful.',
      'See a doctor if signs appear before age 8, or have not started by age 15.',
    ],
    sections: [
      {
        id: 'timing',
        h: 'Everyone starts at a different time',
        blocks: [
          {
            t: 'p',
            html: 'Puberty usually starts between the ages of <strong>8 and 14</strong>. Two people who are both 12 can be at very different stages, and both can be perfectly normal.',
          },
          {
            t: 'p',
            html: 'For girls, the rough order is: breast development → pubic hair → a growth spurt → the first period. For boys: the testicles grow → pubic hair → a growth spurt and penis growth → the voice deepens and facial hair appears. That is only a rough sequence. Nobody moves through it at exactly the same pace.',
          },
        ],
      },
      {
        id: 'common',
        h: 'These changes are very common',
        blocks: [
          {
            t: 'p',
            html: 'It is common for the two sides of the body to differ slightly, for example one breast or testicle being a little larger than the other. Spots (acne), more sweating, body odour and mood swings are all normal results of hormone changes.',
          },
          {
            t: 'p',
            html: 'A small amount of white or clear vaginal discharge around the time of the first period is also normal.',
          },
        ],
      },
      {
        id: 'hygiene',
        h: 'Everyday hygiene',
        blocks: [
          {
            t: 'ul',
            items: [
              'Wash the vulva once a day with water. No special wash is needed.',
              '<strong>Do not douche.</strong> The vagina cleans itself. Douching upsets its natural balance of bacteria and raises the risk of infection.',
              'Choose breathable cotton underwear and change it daily.',
              'Gentle cleansing helps with acne. If it is severe, see a doctor or dermatologist.',
            ],
          },
          {
            t: 'callout',
            tone: 'care',
            title: 'About sexual feelings',
            html: 'Sexual feelings and fantasies during puberty are normal, and moderate masturbation is not harmful. If you feel confused, talk to a trusted adult or a clinician.',
          },
        ],
      },
      {
        id: 'when',
        h: 'When to see a doctor',
        blocks: [
          { t: 'p', html: 'Most differences need no treatment. But the following are worth having checked:' },
          {
            t: 'ul',
            items: [
              'Signs of puberty appear <strong>before age 8</strong> (early puberty);',
              'Puberty has <strong>not started by age 15</strong> (delayed puberty);',
              'A girl has <strong>no period by age 15</strong>, or within 3 years of breast development starting.',
            ],
          },
          {
            t: 'p',
            html: 'A doctor can check with a physical examination and hormone tests. Very often the answer is simply watchful reassurance.',
          },
        ],
      },
    ],
    sources: [
      { org: 'NHS', title: 'Early or delayed puberty', url: 'https://www.nhs.uk/conditions/early-or-delayed-puberty/' },
      { org: 'NICHD', title: 'Puberty', url: 'https://www.nichd.nih.gov/health/topics/puberty' },
      { org: 'MedlinePlus', title: 'Puberty', url: 'https://medlineplus.gov/puberty.html' },
      { org: 'ACOG', title: 'Your First Period (FAQ049)', url: 'https://www.acog.org/womens-health/faqs/your-first-period' },
      { org: 'ACOG', title: 'Vulvovaginal Health', url: 'https://www.acog.org/womens-health/faqs/vulvovaginal-health' },
      {
        org: 'UNESCO',
        title: 'International technical guidance on sexuality education (revised edition)',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000260770',
      },
    ],
  },
};
