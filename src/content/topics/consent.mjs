/* 专题 03：知情同意与边界 */
export default {
  slug: 'consent',
  icon: 'bubbleCheck',
  zh: {
    title: '知情同意与边界',
    cardTitle: '知情同意与边界',
    summary: '同意必须是自愿、知情、清醒、明确的，而且随时可以撤回。',
    description:
      '什么是有效的同意，如何清楚地表达愿意或不愿意，法律如何保护你，以及受到侵害后该怎么办。',
    lead: '任何亲密行为之前，都需要对方清楚的同意。同意不是“没有说不”，而是清楚的“我愿意”。',
    audience: '适合 13 岁以上读者',
    minAge: 13,
    readMinutes: 5,
    keyPoints: [
      '同意是自愿、知情、清醒、明确给出的，并且针对具体的行为。',
      '同意可以随时撤回。沉默、犹豫、醉酒或不清醒，都不等于同意。',
      '拒绝不需要理由，也不需要道歉。',
      '与不满 14 周岁的未成年人发生性关系，无论对方是否“同意”，都构成犯罪。',
      '遭受侵害不是你的错，及时求助和就医很重要。',
    ],
    sections: [
      {
        id: 'what',
        h: '有效同意的六个特征',
        blocks: [
          {
            t: 'ul',
            items: [
              '<strong>自愿：</strong>没有强迫、威胁、施压、纠缠，也不是因为对方掌握着权力（比如老师、上级）而不得不答应。',
              '<strong>知情：</strong>知道自己在同意什么。',
              '<strong>清醒：</strong>醉酒、昏睡或无法理解状况时，无法给出有效同意。',
              '<strong>明确：</strong>通过语言或行动清楚表达。沉默不是同意。',
              '<strong>具体：</strong>同意一件事，不等于同意所有事。',
              '<strong>可撤回：</strong>任何时候都可以改变主意，哪怕已经开始。',
            ],
          },
        ],
      },
      {
        id: 'talk',
        h: '怎么表达',
        blocks: [
          {
            t: 'p',
            html: '直接问、直接说，是最有效的方式。比如“你愿意吗？”“我想停一下。”语气可以温和，但意思要清楚。',
          },
          {
            t: 'ul',
            items: [
              '对方犹豫、沉默或不回应时，先停下来问清楚；',
              '被拒绝时尊重对方，不追问、不反复请求；',
              '不确定的时候，就当作没有同意。',
            ],
          },
          {
            t: 'callout',
            tone: 'care',
            title: '权力不对等时',
            html: '师生、上下级、雇主与员工等存在权力差别的关系中，“自愿”很难成立。法律对利用职权、从属关系实施的性骚扰有明确规定。',
          },
        ],
      },
      {
        id: 'law',
        h: '需要知道的法律常识',
        blocks: [
          { t: 'p', html: '以下是中国大陆现行法律中，与同意相关的几条常识：' },
          {
            t: 'callout',
            tone: 'law',
            title: '法律怎么说',
            html: '<strong>性骚扰：</strong>《民法典》第 1010 条规定，违背他人意愿，以言语、文字、图像、肢体行为等方式对他人实施性骚扰的，受害人有权依法请求行为人承担民事责任。机关、企业、学校等单位应当采取合理的预防、受理投诉、调查处置等措施，防止和制止利用职权、从属关系等实施性骚扰。',
          },
          {
            t: 'ul',
            items: [
              '<strong>与未成年人发生性关系：</strong>与不满 14 周岁的幼女发生性关系，无论其是否同意，都以强奸论处并从重处罚；猥亵不满 14 周岁儿童的，构成猥亵儿童罪。',
              '<strong>利用特殊职责：</strong>对已满 14 周岁、不满 16 周岁的未成年女性负有监护、收养、看护、教育、医疗等特殊职责的人员，与其发生性关系的，构成犯罪。',
              '<strong>“隔空猥亵”：</strong>胁迫、诱骗未成年人通过网络发送隐私部位的照片、视频，或者进行裸聊，可能构成强制猥亵罪或者猥亵儿童罪。',
            ],
          },
          {
            t: 'p',
            html: '不同国家和地区的法律规定不同，包括“同意年龄”在内。在境外时，以当地法律为准。',
          },
        ],
      },
      {
        id: 'if',
        h: '如果有人越界',
        blocks: [
          {
            t: 'p',
            html: '你可以明确拒绝、直接离开，不需要顾虑礼貌，也不需要解释。',
          },
          { t: 'p', html: '如果遭受了性侵害：' },
          {
            t: 'ul',
            items: [
              '先确保自己安全，尽快到安全的地方；',
              '尽量保留证据：暂时不要洗澡、更换或清洗衣物，记下时间和地点；',
              '拨打 110 报警，告诉信任的人；',
              '尽快到医院就诊。医生可以评估是否需要紧急避孕、性传播感染检查和艾滋病暴露后预防，这些越早进行越有效；',
              '需要心理支持时，可以拨打 12356、12355 等热线。',
            ],
          },
          {
            t: 'callout',
            tone: 'care',
            title: '记住',
            html: '遭受侵害不是你的错。无论你当时穿了什么、说了什么、喝了什么，责任都在施害者。',
          },
        ],
      },
    ],
    sources: [
      {
        org: 'UNESCO',
        title: '国际性教育技术指导纲要（修订版）',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000260770',
      },
      { org: 'RAINN', title: 'Consent 101: Respect, Boundaries, and Building Trust', url: 'https://www.rainn.org/articles/what-is-consent' },
      {
        org: '全国人大',
        title: '国家法律法规数据库：《中华人民共和国民法典》第 1010 条；《中华人民共和国刑法》第 236 条、第 236 条之一、第 237 条',
        url: 'https://flk.npc.gov.cn/',
      },
      {
        org: '两高',
        title: '《最高人民法院、最高人民检察院关于办理强奸、猥亵未成年人刑事案件适用法律若干问题的解释》（法释〔2023〕3 号）',
      },
    ],
  },
  en: {
    title: 'Consent and boundaries',
    cardTitle: 'Consent & boundaries',
    summary: 'Consent must be voluntary, informed, sober and clear, and it can be withdrawn at any time.',
    description:
      'What valid consent looks like, how to say yes or no clearly, how the law treats consent, and what to do after an assault.',
    lead: 'Every intimate act needs the other person’s clear agreement. Consent is not the absence of a “no”. It is a clear “yes”.',
    audience: 'For readers aged 13 and over',
    minAge: 13,
    readMinutes: 5,
    keyPoints: [
      'Consent is voluntary, informed, sober, clear and specific to the act in question.',
      'Consent can be withdrawn at any time. Silence, hesitation and intoxication are not consent.',
      'You do not need a reason, or an apology, to say no.',
      'Below the legal age of consent, a person cannot lawfully agree to sex.',
      'An assault is never the victim’s fault. Getting help and medical care quickly matters.',
    ],
    sections: [
      {
        id: 'what',
        h: 'Six features of valid consent',
        blocks: [
          {
            t: 'ul',
            items: [
              '<strong>Voluntary:</strong> free of force, threats, pressure or persistence, and not given because the other person holds power over you (a teacher, a boss).',
              '<strong>Informed:</strong> you know what you are agreeing to.',
              '<strong>Sober:</strong> someone who is drunk, asleep or unable to understand the situation cannot give valid consent.',
              '<strong>Clear:</strong> shown in words or actions. Silence is not consent.',
              '<strong>Specific:</strong> agreeing to one thing is not agreeing to everything.',
              '<strong>Reversible:</strong> anyone can change their mind at any point, even part-way through.',
            ],
          },
        ],
      },
      {
        id: 'talk',
        h: 'How to say it',
        blocks: [
          {
            t: 'p',
            html: 'Asking directly and saying directly is the most reliable approach: “Do you want to?” “I’d like to stop.” You can be gentle in tone and still be clear in meaning.',
          },
          {
            t: 'ul',
            items: [
              'If the other person hesitates, goes quiet or does not respond, stop and check in;',
              'Respect a no. Do not push or ask again and again;',
              'When in doubt, treat it as a no.',
            ],
          },
          {
            t: 'callout',
            tone: 'care',
            title: 'When there is a power imbalance',
            html: 'In relationships with a power gap, such as teacher and student or manager and employee, “voluntary” is hard to establish. Sexual harassment that exploits a position of authority is unlawful in many countries.',
          },
        ],
      },
      {
        id: 'law',
        h: 'What the law says',
        blocks: [
          {
            t: 'p',
            html: 'Laws differ from country to country. These principles hold in most places:',
          },
          {
            t: 'callout',
            tone: 'law',
            title: 'General principles',
            html: 'Sex without consent is a crime, usually called rape or sexual assault. Unwanted sexual remarks, messages, images or touching can amount to sexual harassment, and employers and schools often have a legal duty to prevent it.',
          },
          {
            t: 'ul',
            items: [
              '<strong>Age of consent:</strong> below a certain age, which varies between countries, a person cannot lawfully agree to sex.',
              '<strong>Positions of trust:</strong> many countries have specific offences for adults who hold a position of authority over a young person.',
              '<strong>Online:</strong> pressuring or tricking a minor into sexual images or video is a crime in many countries.',
            ],
          },
          { t: 'p', html: 'Check the law where you live, since the details vary.' },
        ],
      },
      {
        id: 'if',
        h: 'If someone crosses the line',
        blocks: [
          {
            t: 'p',
            html: 'You can say no clearly and leave. You do not owe anyone politeness or an explanation.',
          },
          { t: 'p', html: 'If you have been sexually assaulted:' },
          {
            t: 'ul',
            items: [
              'Get somewhere safe first;',
              'If you can, preserve evidence: avoid washing, changing clothes or cleaning up, and note the time and place;',
              'Report to the police, and tell someone you trust;',
              'Seek medical care as soon as possible. A clinician can assess emergency contraception, STI testing and HIV post-exposure prophylaxis. The sooner, the better;',
              'For support, contact a helpline such as RAINN (800-656-4673) in the US or Rape Crisis England & Wales (0808 500 2222) in the UK.',
            ],
          },
          {
            t: 'callout',
            tone: 'care',
            title: 'Remember',
            html: 'An assault is not your fault. Whatever you wore, said or drank, the responsibility lies with the person who harmed you.',
          },
        ],
      },
    ],
    sources: [
      {
        org: 'UNESCO',
        title: 'International technical guidance on sexuality education (revised edition)',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000260770',
      },
      { org: 'RAINN', title: 'Consent 101: Respect, Boundaries, and Building Trust', url: 'https://www.rainn.org/articles/what-is-consent' },
    ],
  },
};
