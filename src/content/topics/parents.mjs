/* 专题 09：给家长的建议 */
export default {
  slug: 'parents',
  icon: 'chatHeart',
  zh: {
    title: '与孩子谈性：给家长的建议',
    cardTitle: '给家长的建议',
    summary: '分龄沟通的方法，要教给孩子的身体安全规则，以及孩子说出被侵犯时该怎么做。',
    description:
      '如何分年龄与孩子谈身体和性，如何教身体安全规则，以及当孩子说出被侵犯时应该怎么做。',
    lead: '和孩子谈“性”，不是一次性的谈话，而是伴随成长、一点一点的对话。研究显示，全面的性教育不会让孩子更早发生性行为，反而能帮助他们做出更安全的选择。',
    audience: '面向家长、教师及其他照护者',
    meta: '面向家长与教师',
    minAge: 18,
    readMinutes: 6,
    keyPoints: [
      '问什么答什么，不必一次讲完。',
      '在变化发生之前，就把青春期讲给孩子听。',
      '教孩子身体安全规则：隐私部位，别人不能看、不能碰。',
      '如果孩子说出被侵犯，保持冷静、相信孩子，明确告诉他这不是他的错。',
      '法律要求密切接触未成年人的单位和个人，发现侵害时立即报告。',
    ],
    sections: [
      {
        id: 'why',
        h: '为什么越早谈越好',
        blocks: [
          {
            t: 'p',
            html: '联合国教科文组织的证据显示，全面的性教育<strong>不会增加</strong>性行为，多项研究中反而与推迟首次性行为、更多使用避孕措施相关。能和父母开放沟通的孩子，遇到问题时更可能求助。',
          },
          {
            t: 'p',
            html: '《未成年人保护法》规定，学校、幼儿园应当对未成年人开展适合其年龄的性教育，提高未成年人防范性侵害、性骚扰的自我保护意识和能力。家庭中的沟通，是对学校教育的补充。',
          },
        ],
      },
      {
        id: 'age',
        h: '分龄怎么谈',
        blocks: [
          {
            t: 'table',
            head: ['年龄段', '可以谈的内容'],
            rows: [
              ['0–5 岁', '用正确的名称说身体部位；告诉孩子“身体是你自己的”。'],
              ['小学低年级', '什么是隐私部位；身体安全规则；宝宝是怎么来的（简单、真实的回答）。'],
              ['小学高年级', '提前讲青春期：月经、遗精、身体变化，让孩子在变化发生前就知道；网络交友的安全。'],
              ['中学阶段', '关系、同意、避孕、预防感染；网络色情内容不是真实的样子；遇到问题可以随时来找你。'],
            ],
          },
          {
            t: 'p',
            html: '原则是<strong>问什么答什么</strong>，用孩子能听懂的话。孩子没有问的，不必一次讲完。',
          },
        ],
      },
      {
        id: 'how',
        h: '怎么开口',
        blocks: [
          {
            t: 'ul',
            items: [
              '利用日常场景：电视剧情节、新闻、绘本，都是自然的开头；',
              '语气平静，不露出回避的表情；',
              '孩子的问题让你意外时，可以先问“你是怎么想到这个的”，弄清楚他真正想知道什么；',
              '不知道答案时，坦率地说“我也不确定，我们一起查一查”；',
              '告诉孩子：任何让你不舒服的触摸，都可以拒绝，并且一定要告诉爸爸妈妈。',
            ],
          },
        ],
      },
      {
        id: 'safety',
        h: '要教给孩子的身体安全规则',
        blocks: [
          {
            t: 'ul',
            items: [
              '内衣裤遮盖的部位是<strong>隐私部位</strong>。别人不能看、不能碰，也不能让孩子看、碰他们的；',
              '把例外说清楚：家长帮忙清洗、医生检查且家长在场时，是可以的；',
              '区分“好的秘密”（比如生日惊喜）和让人不舒服、害怕的秘密。任何让你难受的秘密，都应该告诉信任的大人；',
              '遇到不舒服的情况，可以<strong>说“不行”、离开、告诉大人</strong>；',
              '如果第一个大人不相信，就继续告诉其他大人，直到有人帮你为止。',
            ],
          },
        ],
      },
      {
        id: 'disclose',
        h: '如果孩子说出被侵犯',
        blocks: [
          {
            t: 'ul',
            items: [
              '<strong>保持冷静</strong>，不要表现出震惊或愤怒，以免孩子不敢再说下去；',
              '<strong>相信孩子</strong>，明确告诉他：“这不是你的错，你告诉我做得对。”',
              '不要反复追问细节，那是专业人员的工作；',
              '确保孩子远离可能的施害者，必要时就医；',
              '报警，或拨打 12345 未成年人保护热线求助；',
              '寻求专业的心理支持。',
            ],
          },
          {
            t: 'callout',
            tone: 'law',
            title: '强制报告',
            html: '《未成年人保护法》规定，国家机关、居民委员会、村民委员会以及密切接触未成年人的单位及其工作人员，在工作中发现未成年人身心健康受到侵害、疑似受到侵害或者面临其他危险情形的，应当立即向公安、民政、教育等有关部门报告。',
          },
        ],
      },
    ],
    sources: [
      { org: 'UNESCO', title: '国际性教育技术指导纲要（修订版）', url: 'https://unesdoc.unesco.org/ark:/48223/pf0000260770' },
      { org: '全国人大', title: '国家法律法规数据库：《中华人民共和国未成年人保护法》第 11 条、第 40 条', url: 'https://flk.npc.gov.cn/' },
      { org: 'NSPCC（英国）', title: 'The PANTS rules' },
      { org: 'AAP（美国儿科学会）', title: 'Sex education: Talking to your teen about sex（HealthyChildren.org）' },
    ],
  },
  en: {
    title: 'Talking to children about sex and bodies: a guide for parents',
    cardTitle: 'A guide for parents',
    summary: 'Age-by-age ways to start the conversation, the body-safety rules to teach, and what to do if a child discloses abuse.',
    description:
      'How to talk to children about bodies and sex at each age, the body-safety rules to teach, and what to do when a child tells you they have been abused.',
    lead: 'Talking about sex is not one big conversation. It is many small ones, as a child grows. Research shows comprehensive sex education does not make young people start sex earlier, and helps them make safer choices.',
    audience: 'For parents, teachers and other caregivers',
    meta: 'For parents & teachers',
    minAge: 18,
    readMinutes: 6,
    keyPoints: [
      'Answer the question that was asked. You do not need to cover everything at once.',
      'Explain puberty before it happens.',
      'Teach body-safety rules: private parts are not for anyone else to see or touch.',
      'If a child discloses abuse, stay calm, believe them, and make clear it is not their fault.',
      'In many countries, professionals who work with children must report suspected abuse.',
    ],
    sections: [
      {
        id: 'why',
        h: 'Why it helps to start early',
        blocks: [
          {
            t: 'p',
            html: 'UNESCO’s evidence shows that comprehensive sexuality education <strong>does not increase</strong> sexual activity, and that in many studies it is linked to a later start to sex and more use of contraception. Children who can talk openly with their parents are more likely to ask for help when something goes wrong.',
          },
          {
            t: 'p',
            html: 'In many countries, relationships and sex education is part of the school curriculum. Conversations at home build on it, and let you bring in your own values.',
          },
        ],
      },
      {
        id: 'age',
        h: 'What to say at each age',
        blocks: [
          {
            t: 'table',
            head: ['Age', 'What you can talk about'],
            rows: [
              ['0–5', 'Use the correct names for body parts. Tell your child “your body is yours”.'],
              ['Early primary', 'What private parts are; the body-safety rules; where babies come from (a simple, honest answer).'],
              ['Later primary', 'Puberty before it starts: periods, wet dreams and body changes, so nothing comes as a surprise. Staying safe online.'],
              ['Secondary school', 'Relationships, consent, contraception and preventing infection. Pornography is not what real life looks like. They can always come to you.'],
            ],
          },
          {
            t: 'p',
            html: 'The principle is to <strong>answer the question asked</strong>, in words your child understands. If they have not asked, you do not need to cover it all at once.',
          },
        ],
      },
      {
        id: 'how',
        h: 'How to start',
        blocks: [
          {
            t: 'ul',
            items: [
              'Use everyday moments: a scene in a TV show, a news story or a picture book;',
              'Stay calm, and try not to look embarrassed;',
              'If a question surprises you, ask “What made you think of that?” to find out what they really want to know;',
              'If you do not know, say so: “I’m not sure, let’s look it up together”;',
              'Make sure your child knows that any touch that feels uncomfortable can be refused, and should always be reported to you.',
            ],
          },
        ],
      },
      {
        id: 'safety',
        h: 'Body-safety rules to teach',
        blocks: [
          {
            t: 'ul',
            items: [
              'The parts covered by underwear are <strong>private</strong>. No one else should touch or look at them, and no one should ask a child to touch or look at theirs;',
              'Spell out the exceptions: a parent helping with washing, or a clinician examining a child with a parent present;',
              'Distinguish good secrets (a birthday surprise) from secrets that feel upsetting or frightening. Any secret that feels bad should be told to a trusted adult;',
              'If something feels wrong, a child can <strong>say no, get away, and tell an adult</strong>;',
              'If the first adult does not believe them, keep telling other adults until someone helps.',
            ],
          },
        ],
      },
      {
        id: 'disclose',
        h: 'If a child tells you they have been abused',
        blocks: [
          {
            t: 'ul',
            items: [
              '<strong>Stay calm.</strong> Shock or anger can make a child stop talking;',
              '<strong>Believe them</strong>, and say clearly: “This is not your fault. You did the right thing telling me.”',
              'Do not press for details. That is a job for trained professionals;',
              'Keep your child away from the person who may be responsible, and seek medical care if needed;',
              'Report to the police or children’s services. In the UK you can call the NSPCC helpline on 0808 800 5000. In the US, call the Childhelp hotline on 800-422-4453;',
              'Look for professional psychological support.',
            ],
          },
          {
            t: 'callout',
            tone: 'law',
            title: 'Mandatory reporting',
            html: 'In many countries, teachers, doctors, social workers and others who work with children are required by law to report suspected abuse. As a parent or caregiver, you do not need to be certain before you ask for help.',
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
      { org: 'NSPCC (UK)', title: 'The PANTS rules' },
      { org: 'AAP (US)', title: 'Sex education: Talking to your teen about sex (HealthyChildren.org)' },
    ],
  },
};
