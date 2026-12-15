/* English copy: home, help directory, about, privacy, shared topic-page strings */

export default {
  htmlLang: 'en',
  htmlTitle: 'Know Yourself — Sexual & Reproductive Health, Explained With Care',
  metaDescription:
    'Clear, evidence-based sexual and reproductive health education: puberty, periods, consent, contraception, STI prevention, the HPV vaccine and when to see a doctor. Sourced from WHO, CDC and medical organisations. No ads, no tracking.',
  brandTagline: 'Sexual & reproductive health, explained with care',

  nav: { home: 'Home', topics: 'Topics', help: 'Help', about: 'About', privacy: 'Privacy' },
  skipToMain: 'Skip to main content',
  langSwitch: { aria: '切换到中文（Switch to Chinese）' },
  quickExit: {
    label: 'Quick exit',
    aria: 'Quickly leave this site and open another website',
    url: 'https://www.google.com',
  },

  help: {
    badge: 'Get help',
    title: 'You don’t have to <em class="highlight">figure it out alone</em>',
    intro: 'In an emergency, call your local emergency number first. Helplines and services change, so check the official website before you call.',
    groups: [
      {
        title: 'Emergency numbers',
        urgent: true,
        items: [
          { name: 'European Union', value: '112', tel: '112' },
          { name: 'United States & Canada', value: '911', tel: '911' },
          { name: 'United Kingdom', value: '999', tel: '999' },
          { name: 'Australia', value: '000', tel: '000' },
        ],
      },
      {
        title: 'After sexual assault or abuse',
        items: [
          {
            name: 'RAINN National Sexual Assault Hotline (US)',
            value: '800-656-4673',
            tel: '+18006564673',
            detail: 'Free and confidential, 24/7',
            url: 'https://www.rainn.org/',
          },
          {
            name: 'Rape Crisis England & Wales',
            value: '0808 500 2222',
            tel: '08085002222',
            detail: 'Free, 24/7',
            url: 'https://rapecrisis.org.uk/',
          },
          {
            name: 'Childhelp National Child Abuse Hotline (US)',
            value: '800-422-4453',
            tel: '+18004224453',
            detail: 'Call or text, 24/7',
          },
          { name: 'Childline (UK, under 18s)', value: '0800 1111', tel: '08001111', detail: 'Free, 24/7' },
        ],
      },
      {
        title: 'Mental health and domestic abuse',
        items: [
          { name: '988 Suicide & Crisis Lifeline (US)', value: '988', tel: '988', detail: 'Call or text, 24/7' },
          { name: 'Samaritans (UK)', value: '116 123', tel: '116123', detail: 'Free, 24/7' },
          {
            name: 'National Domestic Abuse Helpline (UK)',
            value: '0808 2000 247',
            tel: '08082000247',
            detail: 'England: 24-hour line',
          },
        ],
      },
      {
        title: 'Testing and care',
        items: [
          {
            name: 'Find a sexual health clinic',
            show: 'nhs.uk',
            url: 'https://www.nhs.uk/nhs-services/sexual-health-services/find-a-sexual-health-clinic/',
            detail: 'UK: free, confidential NHS clinics',
          },
          {
            name: 'HIV and STI testing',
            show: 'cdc.gov/hiv',
            url: 'https://www.cdc.gov/hiv/testing/index.html',
            detail: 'US Centers for Disease Control and Prevention',
          },
          {
            name: 'Planned Parenthood',
            show: 'plannedparenthood.org',
            url: 'https://www.plannedparenthood.org/',
            detail: 'US: affordable sexual and reproductive health care',
          },
          {
            name: 'International Planned Parenthood Federation',
            show: 'ippf.org',
            url: 'https://www.ippf.org/',
            detail: 'Member associations in many countries',
          },
        ],
      },
    ],
    note: '<strong>If you have been assaulted:</strong> get somewhere safe first. If you can, preserve evidence (avoid washing, changing clothes or cleaning up) and seek medical care as soon as possible, even if you do not want to report to the police. A clinician can assess emergency contraception, STI testing and HIV post-exposure prophylaxis (PEP), which works best when started within 72 hours. What happened is not your fault.',
  },

  footer: {
    navLabel: 'Footer',
    disclaimer:
      'This site provides health education only. It is not a substitute for professional diagnosis or treatment. If you feel unwell, see a clinician.',
    labels: { org: 'Operator', icp: 'ICP filing', police: 'Public security filing' },
    todo: 'to be added',
  },

  /* ---------- Topic pages ---------- */
  topicPage: {
    kicker: 'Topic',
    cardMeta: 'Ages {age}+ · {min} min',
    read: 'Read',
    back: 'Back to home',
    toc: 'On this page',
    keyPoints: 'Key points',
    sources: 'Sources',
    disclaimer:
      'This page is for health education only. It is not a diagnosis or treatment advice. If you feel unwell or have questions, speak to a clinician or another qualified professional.',
    labels: { author: 'Written by', reviewer: 'Reviewed by', updated: 'Last updated', audience: 'Intended for' },
    authorTodo: 'Author to be credited',
    reviewerTodo: 'Expert review pending',
    pendingReview:
      'This page was written from the public sources listed at the end. It has not yet been reviewed by a medical expert. Before publication it should be reviewed and signed off by a qualified expert in the relevant field.',
    reviewedNote: 'This page has been reviewed by a medical expert in the relevant field.',
    prev: 'Previous',
    next: 'Next',
    pagerLabel: 'Topic navigation',
  },

  /* ---------- About ---------- */
  contactTodo: 'Contact details: to be added before launch',
  about: {
    kicker: 'About',
    title: 'What we do, and how we do it',
    description:
      'How Know Yourself works: evidence-based, expert reviewed, age-appropriate, not a diagnosis, no ads, privacy first.',
    lead: 'Know Yourself is a sexual and reproductive health education site. We believe that accurate, restrained, age-appropriate information is something everyone deserves in order to take care of themselves.',
    blocks: [
      {
        h: 'What this site is',
        html: '<p>This site provides sexual health education for teenagers, adults, and the parents and teachers who care for them. It is educational only: we do not offer online diagnosis, prescriptions or individual treatment advice, and we do not sell medicines, medical devices or supplements.</p><p>Topics are written from public sources such as the World Health Organization, national public health agencies, medical professional bodies and the law. Each one shows its intended audience, author, reviewer and last update at the top, and lists its sources at the end.</p>',
      },
      {
        h: 'How we write',
        html: '<ul class="principle-list"><li><b>Evidence-based</b>We follow guidance published by authoritative bodies and rely on sound scientific evidence.</li><li><b>Expert reviewed</b>Before publication, every topic is reviewed and signed off by a clinician or researcher in the relevant field.</li><li><b>Age-appropriate</b>We use clinical, neutral language and imagery, with nothing suggestive or explicit. Every topic shows a suggested minimum age.</li><li><b>Not a diagnosis</b>We explain general health knowledge only. If you feel unwell, see a clinician.</li><li><b>No ads</b>We do not run advertising for medicines, devices or supplements, publish disguised promotional content, or include shopping links.</li><li><b>Privacy first</b>No accounts, no personal data, no third-party analytics, no comments.</li></ul>',
      },
      {
        h: 'Review and updates',
        html: '<p>Publication of a topic has three steps: writing, medical review and editorial review. All nine topics are written; the last two steps have not been done yet.</p><ul><li><strong>Medical review</strong> checks that the facts match current guidance.</li><li><strong>Editorial review</strong> checks that the content is accurate, appropriately worded, free of advertising and free of infringement.</li><li><strong>Regular re-checks</strong> happen at least once a year, and sooner when the underlying guidance changes.</li></ul><p>Until the reviews are done, the relevant page clearly shows “Expert review pending”. We never claim a review that has not happened.</p>',
      },
      {
        h: 'A note for parents and educators',
        html: '<p>This site contains educational sexual and reproductive health information and no sexually explicit material. Each topic shows a suggested minimum age. Younger children should read with a parent, or have the content explained by them.</p><p><a href="{{root}}topics/parents/">Talking to children about sex and bodies</a> sets out age-by-age ways to start the conversation, and the body-safety rules to teach.</p>',
      },
      {
        h: 'Accessibility',
        html: '<p>The site works with a keyboard, its text contrast is designed to meet WCAG 2.1 AA, and animations are switched off when your system asks for reduced motion. If you hit a barrier, please tell us using the contact details below.</p>',
      },
      {
        h: 'Corrections and contact',
        html: '<p>If you find an error, something out of date, or a copyright or privacy concern, please contact us at {{contact}}. We will check, fix and reply as soon as we can.</p>',
      },
      {
        h: 'Operations',
        html: '<p>We do not sell goods or services and do not charge users. Operator and filing details, where applicable, appear in the footer.</p>',
      },
    ],
  },

  /* ---------- Privacy ---------- */
  privacy: {
    kicker: 'Privacy policy',
    title: 'How we handle information',
    description: 'The Know Yourself privacy policy: no cookies, no third-party analytics, no personal data.',
    lead: 'In short: we do not collect your personal data.',
    blocks: [
      {
        h: 'What we collect',
        html: '<p>This is a static website. It has no accounts, comments, forms or online consultation. We do not ask for, or receive, your name, phone number, identity details, health information or any other personal data, and we do not write cookies or local storage to your device.</p>',
      },
      {
        h: 'Third-party services',
        html: '<p>We load no third-party scripts, fonts, analytics or advertising tools. When you follow a link to another website (for example a source or a helpline), that website’s own privacy policy applies.</p>',
      },
      {
        h: 'Hosting and server logs',
        html: '<p>This site is hosted on GitHub Pages, a service of GitHub, Inc. in the United States. The hosting provider keeps access logs such as IP address, time of request and pages viewed, for security, troubleshooting and operations. Those logs belong to GitHub and are covered by the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">GitHub Privacy Statement</a>. This site uses no analytics, so the people who run it cannot see who visited which page.</p>',
      },
      {
        h: 'GDPR, UK GDPR and CCPA',
        html: '<p>Because we do not collect or use personal data, we do not need your consent for cookies or tracking, and we do not sell or share personal information. You still have the right to contact us about personal data, and to ask us to remove anything you believe infringes your rights, using the details on the <a href="{{root}}about/">About</a> page.</p>',
      },
      {
        h: 'Children',
        html: '<p>We do not collect personal information from children, and we do not ask anyone under 13 (or the minimum age in your country) to register or send us anything. If a young reader wants to call a helpline, it can help to talk it through with a trusted adult first.</p>',
      },
      {
        h: 'Changes to this policy',
        html: '<p>This policy was last updated on 16 December 2026. If we add a feature such as analytics or a form, we will update this policy and obtain any consent the law requires before launching it.</p>',
      },
    ],
  },

  notFound: {
    title: 'This page isn’t here',
    text: 'The link may have changed. You can go back to the home page, or start again from the library.',
    home: 'Back to home',
  },
};
