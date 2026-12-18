/**
 * English copy. Product names, technology names and organisation names are
 * kept as-is.
 */
export const EN = {
  meta: {
    title: 'Adrian Havis Yandisa — Full-Stack Developer',
    description:
      'Portfolio of Adrian Havis Yandisa, a Full-Stack Developer focused on PHP, Laravel, and Tailwind CSS. Informatics Management student interested in information systems, access control, and web application security.',
    ogDescription:
      'Portfolio of Adrian Havis Yandisa: PHP, Laravel, Tailwind CSS, information systems, and an AI API gateway experiment.',
  },

  nav: {
    home: 'Home',
    about: 'About',
    stack: 'Tech Stack',
    projects: 'Projects',
    experience: 'Experience',
    certificates: 'Certificates',
    contact: 'Contact',
  },

  a11y: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Primary navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    langGroup: 'Choose language',
    langId: 'Display in Indonesian',
    langEn: 'Display in English',
    socials: 'Adrian Havis Yandisa on social media',
    opensNewTab: 'opens in a new tab',
    homeLink: 'Adrian Havis Yandisa — back to home',
    heroPhotoAlt:
      'Profile photo of Adrian Havis Yandisa facing the camera against an orange wall',
    closeMenuHint: 'Press Esc to close',
  },

  intro: {
    label: 'Portfolio intro',
    tagline: 'Portfolio — Adrian Havis Yandisa',
    loading: 'Loading portfolio',
    skip: 'Skip Intro',
    hint: 'or press Esc',
  },

  hero: {
    eyebrow: 'Full-Stack Developer',
    edition: 'Portfolio',
    nameLines: ['Adrian', 'Havis', 'Yandisa'],
    headline: {
      before: 'Building web systems that stay ',
      em: 'tidy',
      after: ' — from database to interface.',
    },
    description:
      'An Informatics Management student focused on PHP and Laravel. I build interfaces with JavaScript and Tailwind CSS, and I am interested in enterprise information systems, access control, and web application security.',
    ctaPrimary: 'View Projects',
    ctaSecondary: 'Contact Me',
    captionLabel: 'Profile',
    captionRole: 'Full-Stack Developer',
    focusLabel: 'Focus',
    focusValue: 'PHP · Laravel · Tailwind CSS',
    studyLabel: 'Currently',
    studyValue: 'Informatics Management',
    sideNote: 'Adrian Havis Yandisa — Portfolio',
    scrollHint: 'Scroll',
  },

  about: {
    label: 'About',
    title: {
      before: 'Coursework, code, and ',
      em: 'Sate Padang',
      after: '.',
    },
    lead: "I'm Adrian Havis Yandisa, an Informatics Management student at Politeknik Negeri Padang, Pelalawan Campus. I enjoy turning complicated requirements into web applications that are tidy and easy to use.",
    paragraphs: [
      'My main interest lies in PHP, especially Laravel. On the interface side, I work with JavaScript and Tailwind CSS. I enjoy the parts that deal with workflows, access control, and keeping data consistent.',
      'My background actually started in accounting. At SMK Nusatama Padang I studied Accounting and Finance, then moved on to Informatics Management. The habit of reading records, chasing discrepancies, and following a bookkeeping flow has stayed with me since.',
      'Outside class hours, I work part-time selling Sate Padang. It has taught me to talk with customers, keep daily transactions in order, and manage my time between coursework, work, and learning new technology.',
    ],
    focusTitle: 'What I am working on',
    focus: [
      {
        title: 'Enterprise information systems',
        desc: 'Designing workflows and data structures for organisational needs.',
      },
      {
        title: 'Role-based access control',
        desc: 'Limiting features and data according to user roles.',
      },
      {
        title: 'Web application security',
        desc: 'Learning validation, authentication, and secure development practices.',
      },
      {
        title: 'AI integration',
        desc: 'Connecting AI services into web applications thoughtfully.',
      },
      {
        title: 'Automation',
        desc: 'Reducing repetitive work with scripts and automated flows.',
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        badge: 'Current student',
        school: 'Politeknik Negeri Padang — Pelalawan Campus',
        program: 'Informatics Management',
      },
      {
        badge: 'Vocational high school',
        school: 'SMK Nusatama Padang',
        program: 'Accounting and Finance',
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      {
        name: 'Japanese',
        level: 'Beginner',
        tone: 'blue',
        detail: 'Currently learning Hiragana and Katakana. Still below JLPT N5.',
      },
      {
        name: 'English',
        level: 'Basic',
        tone: 'green',
        detail: 'Can read and understand some simple English content.',
      },
    ],
  },

  stack: {
    label: 'Tech Stack',
    title: {
      before: 'Core ', 
      em: 'technologies',
      after: ', and what I am learning next.',
    },
    intro:
      "There are no skill scores or percentages here. What follows are the technologies I use to build projects and the ones I'm studying more deeply.",
    coreTitle: 'Core',
    coreBadge: 'Primary focus',
    core: [
      {
        name: 'PHP',
        kind: 'Language',
        desc: 'The main language I use to build the backend.',
      },
      {
        name: 'Laravel',
        kind: 'Framework',
        desc: 'My main web framework: routing, authentication, authorisation, and code structure.',
      },
      {
        name: 'Tailwind CSS',
        kind: 'CSS',
        desc: 'How I build interfaces that stay consistent and lightweight.',
      },
    ],
    otherTitle: 'Other technologies',
    other: [
      {
        name: 'Python',
        desc: 'Scripting and programming practice.',
      },
      {
        name: 'Java',
        desc: 'Object-oriented programming foundations through the Introduction to Java course on Sololearn.',
      },
      {
        name: 'JavaScript',
        desc: 'Interaction and logic on the interface side.',
      },
      {
        name: 'React',
        desc: 'Building reusable, component-based interfaces.',
      },
    ],
  },

  projects: {
    label: 'Projects',
    title: {
      before: 'Three projects, ',
      em: 'three lessons',
      after: '.',
    },
    intro:
      'From an offline finance app to an AI gateway experiment. Each card explains what was built, what is not finished yet, and where the limits are.',
    previewLabel: 'Project Preview',
    previewDisclaimer:
      'Every preview above is a CSS illustration labelled Project Preview, not a screenshot of the application.',
    statusLabel: 'Status',
    featuresLabel: 'Key features',
    techLabel: 'Technologies',
    repoLabel: 'View Repository',
    detailOpen: 'View details',
    detailClose: 'Close details',
    noteLabel: 'Project notes',
    items: {
      'atur-duit': {
        title: 'Atur Duit Harian',
        category: 'Android App · Personal project',
        status: 'Developed up to v2.0.0',
        summary:
          'An Android app for managing personal and small-business finances with an offline-first approach. Records live on the device and can be backed up as a JSON file.',
        features: [
          'Room Database for local storage',
          'Balance management across funds',
          'Dedicated Dana Penyangga and Jajan funds',
          'Transaction history',
          'Atomic transaction cancellation',
          'JSON backup and restore',
          'Cash Flow Calendar',
          'Rekap Bersih (net summary) per person',
          'WhatsApp reminders',
          'Home screen widget',
        ],
        tech: ['Android', 'Room Database', 'Offline-first', 'JSON'],
        note: 'The focus of this project is reliable record-keeping: balances across funds, transaction cancellation that does not corrupt other data (atomic), and a JSON backup that can be restored. Versions were developed up to v2.0.0.',
        repo: 'https://github.com/adrnhvis/duitku',
      },
      sahabat: {
        title: 'Sahabat',
        category: 'Academic project · Information system',
        status: 'Academic project',
        summary:
          'An information system design for managing aid or grant applications for orphans within the Pelalawan Regency government context. Every application passes through tiered verification: Kelurahan → Kecamatan → Kesra.',
        features: [
          'Enterprise information system',
          'Aid application management',
          'Tiered verification flow: Kelurahan → Kecamatan → Kesra',
          'Role-based access control',
          'Laravel and Filament for the management panel',
        ],
        tech: ['Laravel', 'Filament', 'PHP', 'K-Means (exploration)'],
        note: 'K-Means is explored to group the administrative performance of regions, not to decide whether a child is eligible for aid. Eligibility decisions stay within the tiered verification flow.',
        repo: null,
      },
      '9router': {
        title: '9Router Cloud Edition',
        category: 'Experiment · AI API Gateway',
        status: 'Experimental — not a public service',
        summary:
          'An exploration of an AI API gateway built on the 9Router source code (Next.js and Node.js). The focus is adapting standard /v1 API routing, managing APIs, and adjusting the infrastructure for the cloud.',
        features: [
          'Adapting standard /v1 API routing',
          'API management',
          'Cloud infrastructure adaptation',
          'Testing and documentation',
        ],
        tech: ['Next.js', 'Node.js', 'REST API /v1', 'Cloud'],
        note: 'This project is still an exploration: it has not been launched as a public service and is not claimed to be production-ready. The Next.js and Node.js stack follows the 9Router architecture it is based on.',
        repo: null,
      },
    },
    previews: {
      'atur-duit': {
        alt: 'Project Preview illustration for Atur Duit Harian: two linked balance funds, Dana Penyangga and Jajan, with feature chips for transaction history, Cash Flow Calendar, Rekap Bersih per person, JSON backup, WhatsApp reminders, and a Home Widget.',
        foot: 'Feature illustration — not a screenshot',
        status: 'offline-first · v2.0.0',
        fundsKicker: 'Balances across funds',
        funds: ['Dana Penyangga', 'Jajan'],
        chips: [
          'Transaction history',
          'Cash Flow Calendar',
          'Rekap Bersih per person',
          'Atomic cancellation',
          'JSON backup',
          'WhatsApp reminders',
          'Home Widget',
        ],
      },
      sahabat: {
        alt: 'Project Preview illustration for Sahabat: a three-stage verification flow through Kelurahan, Kecamatan, and Kesra, with a note that K-Means is only used to group regional administrative performance, not eligibility.',
        foot: 'Flow illustration — not a screenshot',
        kicker: 'Application verification flow',
        steps: [
          { name: 'Kelurahan', stage: 'Stage 01' },
          { name: 'Kecamatan', stage: 'Stage 02' },
          { name: 'Kesra', stage: 'Stage 03' },
        ],
        roleLabel: 'Role-based access control',
        kmeansTitle: 'K-Means · exploration',
        kmeansNote: 'For grouping regional administrative performance. Not a determinant of recipient eligibility.',
      },
      '9router': {
        alt: 'Project Preview illustration for 9Router Cloud Edition: a POST request to /v1/chat/completions passes through the 9Router Cloud Edition gateway and is forwarded upstream, with chips for /v1 routing, API management, cloud infrastructure, and testing and documentation.',
        foot: 'Routing illustration — not a screenshot',
        request: 'POST /v1/chat/completions',
        gateway: '9Router Cloud Edition',
        gatewaySub: 'AI API Gateway',
        upstream: 'Upstream',
        chips: ['Routing /v1', 'API management', 'Cloud infrastructure', 'Testing & docs'],
      },
    },
  },

  experience: {
    label: 'Experience',
    title: {
      before: 'Learning discipline by ',
      em: 'selling Sate Padang',
      after: '.',
    },
    intro:
      'Alongside my studies, I work part-time as a Sate Padang seller. This is not software engineering experience, but it is an important part of my journey.',
    roleLabel: 'Role',
    role: 'Sate Padang Seller',
    type: 'Part-time · Self-employed',
    context: 'Outside coursework',
    description:
      'I sell Sate Padang while studying. The work asks for consistency every day, clear communication with customers, and tidy records of daily income and expenses.',
    skillsTitle: 'What I take from this experience',
    skills: [
      {
        title: 'Customer communication',
        desc: 'Greeting, serving, and responding to customers’ requests politely.',
      },
      {
        title: 'Daily transaction management',
        desc: 'Keeping orderly records of daily income and expenses.',
      },
      {
        title: 'Time management',
        desc: 'Balancing coursework, selling, and learning programming.',
      },
    ],
  },

  certificates: {
    label: 'Certificates',
    title: {
      before: 'Proof of learning in ',
      em: 'many forms',
      after: '.',
    },
    intro:
      'From field work and programming courses to campus training and community membership. Click any certificate to read it more clearly.',
    zoomHint: 'Enlarge',
    openLabel: 'Enlarge certificate:',
    issuerLabel: 'Issuer',
    dateLabel: 'Date',
    periodLabel: 'Details',
  },

  lightbox: {
    close: 'Close preview',
    prev: 'Previous certificate',
    next: 'Next certificate',
    counter: 'of',
    hint: 'Use ← → to browse · Esc to close',
    of: '/',
  },

  contact: {
    label: 'Contact',
    title: {
      before: "Let's ",
      em: 'talk',
      after: '.',
    },
    lead: 'Have a question, a project idea, or want to discuss Laravel, information systems, or something else? Email is the quickest way to reach me.',
    emailLabel: 'Email',
    sendEmail: 'Send Email',
    copyEmail: 'Copy email address',
    copied: 'Email address copied.',
    copyError: 'Could not copy automatically. Please copy it manually: adrnhvis@gmail.com',
    note: 'There is no contact form here. Messages are sent straight through your email app.',
    socialTitle: 'Or find me on',
  },

  footer: {
    tagline: 'Full-Stack Developer focused on PHP, Laravel, and Tailwind CSS.',
    builtWith: 'Built with React and Vite.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}
