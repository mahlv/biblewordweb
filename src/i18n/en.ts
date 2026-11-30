/**
 * English copy. Portuguese (pt.ts) must keep the same shape.
 * To add a language: copy this file, translate, register it in ./index.ts and add its legal texts in ./legal.ts.
 */
export const en = {
  code: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  name: 'English',
  short: 'EN',

  meta: {
    home: {
      title: 'Bible Word: AI Study & Notes – Read, record and pray',
      description:
        'Read the Bible offline in your language, record your church service and turn it into a study with AI, and pray together on the Prayer Wall. Free on Android.',
    },
    privacy: {
      title: 'Privacy Policy – Bible Word',
      description: 'How Bible Word collects, uses and protects your data, and the choices you have.',
    },
    terms: {
      title: 'Terms of Use – Bible Word',
      description: 'The terms that apply when you use Bible Word: recordings, AI content, the Prayer Wall and subscriptions.',
    },
    support: {
      title: 'Support and data deletion – Bible Word',
      description: 'Contact Bible Word support and request deletion of your data.',
    },
    notFound: { title: 'Page not found – Bible Word', description: 'This page could not be found.' },
  },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    menu: 'Menu',
    language: 'Language',
    langSuggest: 'This page is also available in English.',
    langSuggestLink: 'View in English',
    dismiss: 'Dismiss',
    tableOfContents: 'Table of contents',
    toc: 'Contents',
  },

  nav: {
    features: 'Features',
    how: 'How it works',
    pricing: 'Pricing',
    faq: 'FAQ',
    getApp: 'Get the app',
  },

  hero: {
    badge: 'Android · iOS planned',
    title: 'Read. Record. Pray.',
    subtitle:
      'Read the Bible in your language, record your church service and turn it into a deep study with AI, and pray together with a community.',
    ctaPlay: 'Get it on Google Play',
    ctaStore: 'Download on the App Store',
    ctaHow: 'See how it works',
    note: 'Free to start. No account needed.',
    phoneLabel: 'Bible Word app showing John 3:16',
    phoneBook: 'John 3',
    phoneVersion: 'KJV',
    phoneVerses: [
      { n: '14', t: 'And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:' },
      { n: '15', t: 'That whosoever believeth in him should not perish, but have eternal life.' },
      {
        n: '16',
        t: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
        hl: true,
      },
    ],
    phoneTabs: ['Read', 'Record', 'Pray'],
  },

  pillars: {
    title: 'One calm place for your daily walk',
    items: [
      { key: 'read', title: 'Read', text: 'The full Bible in many versions, offline, with fast search and simple verse tools.' },
      { key: 'record', title: 'Record', text: 'Record your service and get a transcript and an AI summary you can revisit and share.' },
      { key: 'pray', title: 'Pray', text: 'Share requests and testimonies, say “Amen”, and encourage others on the Prayer Wall.' },
    ],
  },

  features: {
    id: 'features',
    title: 'Everything you need to study and grow',
    intro: 'Built for slow, focused reading, with a design that stays out of the way.',
    items: [
      {
        key: 'reader',
        title: 'A Bible reader that works offline',
        text: 'Many versions are bundled in the app, so you can read anywhere. On first launch the Bible opens in a version that matches your app language.',
      },
      {
        key: 'search',
        title: 'Fast search',
        text: 'Jump straight to “John 3:16” or search by text. Quick-reference chips, book and version pickers, and reading themes (some are Premium) keep you moving.',
      },
      {
        key: 'verse',
        title: 'Verse tools',
        text: 'Select verses to highlight, favorite, bookmark and share, so the passages that matter to you are easy to find again.',
      },
      {
        key: 'daily',
        title: 'Daily verse and quote art',
        text: 'A verse waits for you on the home screen. Turn any verse or sermon quote into an image with backgrounds and fonts, then share or save it.',
      },
      {
        key: 'record',
        title: 'Record your service',
        text: 'A full-screen recorder that keeps going with the screen locked, up to 2 hours per recording. Add the church, preacher and meeting type: celebration, Bible school, youth service or prayer.',
      },
      {
        key: 'journal',
        title: 'Spiritual Journal',
        text: 'Every recording and summary is kept in your personal journal, with stats. Share a summary as text whenever you like.',
      },
      {
        key: 'wall',
        title: 'Prayer Wall',
        text: 'A community feed of prayer requests and testimonies. Post (anonymously if you prefer), react with “Amen”, comment and get notifications.',
      },
      {
        key: 'widget',
        title: 'Home-screen widget',
        text: 'Verses and quotes on your home screen, refreshed twice a day, on Android and iOS. Choose the background, font and colors.',
      },
      {
        key: 'haptics',
        title: 'Haptics and a calm design',
        text: 'Subtle haptic feedback and a quiet, reading-focused interface that puts the text first.',
      },
    ],
  },

  how: {
    id: 'how',
    title: 'How the AI study works',
    intro: 'From the pulpit to a clear study in four steps.',
    steps: [
      { title: 'Record', text: 'Open the recorder in church and let it run, even with the screen locked.' },
      { title: 'Upload', text: 'Save the recording and the app uploads the audio securely for processing.' },
      { title: 'Transcribe', text: 'The audio is turned into a written transcript.' },
      {
        title: 'Summary',
        text: 'AI writes a summary with central points, scriptures cited and practical topics, in your app language.',
      },
    ],
    exampleLabel: 'Example',
    exampleNote: 'Sample text for illustration only.',
    example: {
      title: 'Walking by faith, not by sight',
      theme: 'Trusting God when the road ahead is unclear.',
      themeLabel: 'Central theme',
      pointsLabel: 'Central points',
      points: [
        'Faith is trust in who God is, not certainty about what happens next.',
        'God’s guidance often comes one step at a time.',
        'Community helps us keep walking when we are tired.',
      ],
      scripturesLabel: 'Scriptures cited',
      scriptures: ['2 Corinthians 5:7', 'Hebrews 11:1', 'Proverbs 3:5–6'],
      applicationsLabel: 'Practical applications',
      applications: [
        'Write down one decision you are holding back and pray over it this week.',
        'Ask a friend to walk through it with you.',
      ],
      quoteLabel: 'Most impactful quote',
      quote: 'Faith does not remove the fog. It teaches us to walk in it.',
    },
    disclaimer:
      'Summaries are generated automatically and can contain mistakes. Check important details against the original recording and the Bible.',
    consent:
      'Only record where you have permission from the church and the speaker. Audio is uploaded to AI providers for transcription; read the Privacy Policy for details.',
  },

  wall: {
    title: 'The Prayer Wall: pray together',
    intro:
      'A warm, moderated space to share prayer requests and testimonies, and to encourage people you may never meet.',
    points: [
      { title: 'A community that cares', text: 'Post a request or a testimony, react with “Amen” and leave a kind comment. You get notifications when others respond.' },
      { title: 'Post anonymously', text: 'Prefer not to use your name? Publish anonymously. Other users will not see your name or photo.' },
      { title: 'Moderation and reporting', text: 'Anyone can report inappropriate posts and comments. We review reports and remove content that breaks our Terms.' },
    ],
    note: 'Posts are visible to other users of the app. Please avoid sharing sensitive details about yourself or others.',
    mock: {
      label: 'Example',
      cards: [
        { who: 'Anonymous', kind: 'Prayer request', text: 'Please pray for peace in my family this week.', amen: 'Amen' },
        { who: 'Anonymous', kind: 'Testimony', text: 'Grateful for a door that opened after a long season of waiting.', amen: 'Amen' },
      ],
    },
  },

  widget: {
    title: 'Scripture on your home screen',
    text: 'Add the Bible Word widget on Android or iOS to see verses and quotes at a glance. It refreshes twice a day, and you can customize the background, font and colors.',
    items: ['Verses and quotes', 'Refreshed twice a day', 'Custom background, font and colors'],
    mockLabel: 'Widget preview',
    mockVerse: 'The Lord is my shepherd; I shall not want.',
    mockRef: 'Psalm 23:1 · KJV',
  },

  versions: {
    id: 'languages',
    title: 'Your language, your Bible version',
    intro:
      'The app speaks 8 languages. The Bible text itself is never machine-translated: it always follows the Bible version you choose.',
    appLanguagesTitle: 'App languages',
    appLanguages: ['Português (Brasil)', 'English', 'Español', 'Français', 'Italiano', 'Deutsch', 'Norsk', 'Русский'],
    versionsTitle: 'Bundled Bible versions',
    groups: [
      { lang: 'Português', list: ['Tradução Brasileira', 'Bíblia Livre', 'João Ferreira de Almeida'] },
      { lang: 'English', list: ['King James', 'American Standard', 'World English Bible', 'Darby', 'Young’s Literal', 'Douay-Rheims', 'JPS'] },
      { lang: 'Español', list: ['Reina-Valera 1909'] },
      { lang: 'Français', list: ['Louis Segond', 'Darby'] },
      { lang: 'Italiano', list: ['Riveduta', 'Diodati'] },
      { lang: 'Deutsch', list: ['Luther 1912'] },
      { lang: 'Norsk', list: ['Norwegian'] },
      { lang: 'Русский', list: ['Synodal'] },
      { lang: 'العربية', list: ['Smith & Van Dyck'] },
    ],
  },

  pricing: {
    id: 'pricing',
    title: 'Free to start, Premium when you need more',
    intro: 'Pick the plan that fits how often you record.',
    colFeature: 'What you get',
    colFree: 'Free',
    colPremium: 'Premium',
    yes: 'Included',
    no: 'Not included',
    rows: [
      { label: 'AI recordings per calendar month (transcript + summary)', free: '1', premium: 'Up to 10', text: true },
      { label: 'The full Bible, offline', free: true, premium: true },
      { label: 'Search and verse tools', free: true, premium: true },
      { label: 'Spiritual Journal', free: true, premium: true },
      { label: 'Prayer Wall', free: true, premium: true },
      { label: 'Exclusive Premium Bible themes', free: false, premium: true },
      { label: 'Other Premium benefits shown in the app’s paywall', free: false, premium: true },
    ],
    billingTitle: 'Billing in plain words',
    billing: [
      'Premium is a monthly or annual subscription. The annual plan costs less per month than the monthly plan.',
      'Prices are set by the store and differ by country. See the price in your store. A free trial may be available.',
      'Subscriptions renew automatically unless you cancel at least 24 hours before the period ends. Cancel any time in your Google Play or App Store subscription settings; deleting the app does not cancel it.',
    ],
  },

  faq: {
    id: 'faq',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Is Bible Word free?',
        a: 'Yes, you can start for free: the full Bible, search, verse tools, the journal and the Prayer Wall, plus 1 AI recording per calendar month. Premium raises the limit to up to 10 AI recordings per month and adds exclusive Bible themes and other benefits shown in the app.',
      },
      {
        q: 'Do I need an account?',
        a: 'No account or password is required. The app creates a random anonymous ID on your device. Profile details such as name, email, country, city, church and photo are optional.',
      },
      {
        q: 'Does it work offline?',
        a: 'The Bible reader works offline because the versions are bundled in the app. Features that need a connection, such as uploading a recording for transcription or using the Prayer Wall, require internet.',
      },
      {
        q: 'Which Bible versions are included?',
        a: 'Portuguese, English, Spanish, French, Italian, German, Norwegian, Russian and Arabic versions, including King James, Reina-Valera 1909, Louis Segond, Luther 1912 and more. See the full list in the Languages section above.',
      },
      {
        q: 'Is my recording private?',
        a: 'Your recordings and summaries are kept in your personal journal, and only what you post on the Prayer Wall is visible to others. To make transcripts and summaries, audio is uploaded to third-party AI providers (the Privacy Policy names them). The app does not use your location and does not read your contacts. Please record only where you have permission.',
      },
      {
        q: 'Which languages does the AI summary support?',
        a: 'The summary is written in your app language: Portuguese (Brazil), English, Spanish, French, Italian, German, Norwegian or Russian.',
      },
      {
        q: 'How do I cancel Premium?',
        a: 'In your store account: Google Play (Payments & subscriptions) or Apple (Settings → your name → Subscriptions). Deleting the app does not cancel a subscription.',
      },
      {
        q: 'How do I delete my data?',
        a: 'In the app you can delete a recording from the journal, delete your Prayer Wall posts and comments, and edit or clear your profile. To ask us to delete everything, follow the steps on the support page.',
        link: true,
      },
      {
        q: 'Can I use it in my church?',
        a: 'Yes. Many people use it for personal study of the messages they hear. Always get permission from your church and the speaker before recording.',
      },
      {
        q: 'Is it for a specific denomination?',
        a: 'No. Bible Word is for Christians of every tradition. Choosing a denomination during setup is optional.',
      },
    ],
    supportLink: 'Open the support page',
  },

  cta: {
    title: 'Open your Bible, wherever you are',
    text: 'Download Bible Word and start reading, recording and praying.',
  },

  footer: {
    tagline: 'Read. Record. Pray.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    support: 'Support & data deletion',
    contact: 'Contact',
    rights: 'All rights reserved.',
    legalHeading: 'Legal',
    appHeading: 'App',
  },

  legal: {
    privacyTitle: 'Bible Word: AI Study & Notes: Privacy Policy',
    termsTitle: 'Bible Word: AI Study & Notes: Terms of Use',
    lastUpdated: 'Last updated:',
    print: 'Print this page',
  },

  support: {
    h1: 'Support and data deletion',
    intro: 'We are happy to help. Write to us and we will reply as soon as we can.',
    contactTitle: 'Contact support',
    contactText: 'Email us at',
    contactSubject: 'Bible Word support',
    deleteTitle: 'Request deletion of your data',
    deleteText: 'You can ask us to delete the data we hold about you. Send an email to',
    deleteSubjectIntro: 'with the subject',
    deleteSubject: 'Data deletion request',
    findTitle: 'Help us find your data',
    findText:
      'Bible Word has no password-protected account, so we need a little information to find your data and to confirm the request is yours. Please include:',
    findItems: [
      'The email address used in your profile, if you set one.',
      'The approximate date and content of your Prayer Wall posts or comments.',
      'The approximate dates of the recordings you want deleted.',
    ],
    findNote:
      'The anonymous ID created on your device is not currently shown in the app, so you do not need to send it.',
    timeTitle: 'How long it takes',
    timeText: 'We reply within 30 days. We may ask follow-up questions to verify the request. After deletion, copies may remain in backups for a limited time before they are overwritten.',
    inAppTitle: 'Delete data yourself in the app',
    inAppItems: [
      { b: 'Recordings:', t: 'open the recording in the journal and choose delete. This removes the transcript and summary as well.' },
      { b: 'Prayer Wall:', t: 'delete your own posts and comments in the app.' },
      { b: 'Profile:', t: 'go to Profile → Edit to change or clear your name, email, country, city, church and photo.' },
    ],
    subTitle: 'Manage your subscription',
    subText:
      'Subscriptions are managed by the store. Cancel in Google Play (Payments & subscriptions) or on iOS in Settings → your name → Subscriptions. We cannot cancel or refund store purchases.',
    moreTitle: 'More information',
    privacyLink: 'Read the Privacy Policy',
    termsLink: 'Read the Terms of Use',
  },

  notFound: {
    h1: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    home: 'Back to the home page',
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends boolean
    ? boolean
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : T extends object
        ? { -readonly [K in keyof T]: Widen<T[K]> }
        : T;

export type Dict = Widen<typeof en>;
