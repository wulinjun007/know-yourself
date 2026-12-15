/* 专题 07：何时就医 */
export default {
  slug: 'doctor',
  icon: 'stethoscope',
  zh: {
    title: '什么时候该看医生',
    cardTitle: '何时就医',
    summary: '哪些信号值得重视，该挂哪个科，就诊时可以怎样保护自己。',
    description:
      '身体出现哪些信号应该就医，性健康问题可以挂哪些科室，就诊前可以准备什么，以及没有症状时也建议做的检查。',
    lead: '大多数让人觉得难堪的问题，其实很常见，也可以治疗。医生每天都在处理类似的情况。',
    audience: '适合 13 岁以上读者',
    minAge: 13,
    readMinutes: 4,
    keyPoints: [
      '疼痛、异常出血、分泌物变化、溃疡或增生物、排尿不适，都值得看医生。',
      '可以挂妇科、泌尿外科、皮肤性病科或男科，不确定时先看全科。',
      '医生对病史有保密义务，如实告知有助于诊断。',
      '即使没有症状，13 到 64 岁的人也建议至少做过一次艾滋病检测。',
      '定期的宫颈癌筛查，是预防宫颈癌的重要手段。',
    ],
    sections: [
      {
        id: 'signs',
        h: '这些信号值得重视',
        blocks: [
          {
            t: 'ul',
            items: [
              '生殖器、肛门或口腔出现溃疡、水疱、疣状增生物、皮疹；',
              '排尿疼痛、尿频、尿道或阴道异常分泌物；',
              '女生：月经异常、非经期出血、性交疼痛、下腹疼痛；',
              '男生：睾丸疼痛或肿块、包皮问题、排尿困难；',
              '勃起或射精方面的困扰持续数月，影响生活；',
              '发生过没有保护的性行为，或者性伴被查出感染。',
            ],
          },
          { t: 'p', html: '很多问题拖延会变得更难处理。早看，早安心。' },
        ],
      },
      {
        id: 'where',
        h: '可以挂哪个科',
        blocks: [
          {
            t: 'table',
            head: ['科室', '适合的情况'],
            rows: [
              ['妇科', '月经问题、分泌物异常、下腹疼痛、避孕咨询、宫颈癌筛查'],
              ['泌尿外科 / 男科', '排尿问题、睾丸不适、勃起或射精困扰'],
              ['皮肤性病科', '生殖器部位的溃疡、疣、皮疹，性传播感染的检测与治疗'],
              ['青春期门诊 / 儿童保健科', '儿童和青少年的发育问题'],
              ['全科医学科', '不确定该挂哪个科时，可以先咨询'],
            ],
            note: '各地医院的科室名称可能不同，可以在医院公众号或导诊台询问。疾病预防控制中心也提供艾滋病、性病的免费咨询检测。',
          },
        ],
      },
      {
        id: 'prepare',
        h: '就诊前可以准备什么',
        blocks: [
          {
            t: 'ul',
            items: [
              '记下症状开始的时间、变化的情况，以及月经周期；',
              '如实告诉医生病史，包括性行为、避孕和既往治疗。医生对病史有<strong>保密义务</strong>，这些信息对诊断很重要；',
              '把想问的问题写下来；',
              '你可以要求医生解释每一步检查，也可以拒绝让你不舒服的检查；',
              '未成年读者可以请家长或其他信任的成年人陪同。',
            ],
          },
        ],
      },
      {
        id: 'routine',
        h: '没有症状，也建议做的检查',
        blocks: [
          {
            t: 'p',
            html: '有些感染没有症状，所以即使感觉健康，定期检测也有意义。美国 CDC 建议 13 到 64 岁的人至少做过一次艾滋病检测，有高风险行为的人每年检测。',
          },
          {
            t: 'p',
            html: '有过性生活的女性，应定期进行宫颈癌筛查。推荐的年龄和频率见“HPV 与疫苗”一页。',
          },
        ],
      },
    ],
    sources: [
      { org: 'CDC', title: 'Getting Tested for HIV', url: 'https://www.cdc.gov/hiv/testing/index.html' },
      { org: 'WHO', title: '人乳头状瘤病毒与癌症（实况报道）', url: 'https://www.who.int/zh/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
    ],
  },
  en: {
    title: 'When to see a doctor',
    cardTitle: 'Seeing a doctor',
    summary: 'Which signs matter, which service to use, and how to look after yourself in the appointment.',
    description:
      'Which symptoms deserve a medical check-up, which clinics deal with sexual health, how to prepare, and the tests worth having even without symptoms.',
    lead: 'Most of the problems people feel embarrassed about are common and treatable. Clinicians deal with them every day.',
    audience: 'For readers aged 13 and over',
    minAge: 13,
    readMinutes: 4,
    keyPoints: [
      'Pain, unusual bleeding, changed discharge, ulcers or growths, and discomfort when urinating all deserve a check-up.',
      'Start with a GP, a sexual health clinic, a gynaecologist or a urologist.',
      'Clinicians keep your medical history confidential, and an honest account helps them help you.',
      'Even without symptoms, everyone aged 13 to 64 should have had at least one HIV test.',
      'Regular cervical screening is a key way to prevent cervical cancer.',
    ],
    sections: [
      {
        id: 'signs',
        h: 'Signs that deserve attention',
        blocks: [
          {
            t: 'ul',
            items: [
              'Ulcers, blisters, wart-like growths or a rash on the genitals, anus or mouth;',
              'Pain when urinating, needing to urinate often, or unusual discharge from the urethra or vagina;',
              'For women: irregular periods, bleeding between periods, pain with sex, pelvic pain;',
              'For men: pain or a lump in a testicle, foreskin problems, difficulty urinating;',
              'Erection or ejaculation concerns that last for months and affect your life;',
              'You have had sex without a condom, or a partner has been diagnosed with an infection.',
            ],
          },
          { t: 'p', html: 'Many problems get harder to treat if they are left. Sooner is better.' },
        ],
      },
      {
        id: 'where',
        h: 'Where to go',
        blocks: [
          {
            t: 'ul',
            items: [
              'A general practitioner (GP) or primary care clinician, for almost anything, and for a first HIV or STI test;',
              'A sexual health clinic. In the UK, NHS sexual health clinics offer free, confidential testing and treatment;',
              'A gynaecologist, for period problems, pain with sex and cervical screening;',
              'A urologist, for urinary symptoms, testicular pain and erection or ejaculation concerns.',
            ],
          },
          { t: 'p', html: 'If you are not sure where to go, start with a GP or a sexual health clinic and they will point you in the right direction.' },
        ],
      },
      {
        id: 'prepare',
        h: 'How to prepare',
        blocks: [
          {
            t: 'ul',
            items: [
              'Note when your symptoms started, how they have changed, and where you are in your cycle;',
              'Give an honest history, including sex, contraception and past treatment. Clinicians have a <strong>duty of confidentiality</strong>, and these details matter for getting the right diagnosis;',
              'Write down the questions you want to ask;',
              'You can ask the clinician to explain each step, and you can decline an examination you are not comfortable with;',
              'If you are under 18, you can bring a parent or another trusted adult with you.',
            ],
          },
        ],
      },
      {
        id: 'routine',
        h: 'Tests worth having even without symptoms',
        blocks: [
          {
            t: 'p',
            html: 'Some infections cause no symptoms, so regular testing makes sense even when you feel fine. The US CDC recommends that everyone aged 13 to 64 has an HIV test at least once, and that people with risk factors test every year.',
          },
          {
            t: 'p',
            html: 'Women who have had sex should have regular cervical screening. See the recommended ages and intervals in the HPV topic.',
          },
        ],
      },
    ],
    sources: [
      { org: 'CDC', title: 'Getting Tested for HIV', url: 'https://www.cdc.gov/hiv/testing/index.html' },
      { org: 'WHO', title: 'Human papillomavirus and cancer, fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer' },
      {
        org: 'NHS',
        title: 'Find a sexual health clinic',
        url: 'https://www.nhs.uk/nhs-services/sexual-health-services/find-a-sexual-health-clinic/',
      },
    ],
  },
};
