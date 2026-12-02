// The texts of the site in English, the reference language: every other
// language has the same keys (scripts/check-i18n.mjs). Texts with <b>, <span>,
// <code> or links are shown as HTML. {name} values are filled by the page.

const en = {
  meta: {
    description:
      'Opale makes free, open source software for your homelab. It runs at home, with no account and no telemetry. Each one has its own color: S.O.K sorts your media library, Fret brings in your downloads.',
    imageAlt: 'Opale: a white opal turning to show its colors.',
  },
  chrome: {
    home: 'Opale, home',
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    nav: 'Main menu',
    colors: 'The colors',
    cut: 'The cut',
    journal: 'The journal',
    mine: 'The mine',
    about: 'About',
    legal: 'Legal notice',
    github: 'GitHub',
    language: 'Language',
    credit: '3D renders · Blender',
  },
  products: {
    sok: {
      role: 'Media library',
      fire: 'Coral fire',
      alt: 'The opal turned to its coral flash, the color of S.O.K.',
    },
    fret: {
      role: 'Downloads',
      fire: 'Yellow fire',
      alt: 'The opal turned to its yellow flash, the color of Fret.',
    },
    fireHex: 'Fire <b>{hex}</b>',
    seeSite: 'Visit the {name} site',
    source: 'Source code',
  },

  home: {
    title: 'Opale · Free software for your homelab',
    chapters: {
      open: 'The stone',
      time: 'Time',
      order: 'Order',
      colors: 'The colors',
      next: 'The next fire',
      mine: 'The mine',
    },
    hero: {
      alt: 'A white opal, polished as a cabochon.',
      lead: 'Opale makes free software for your homelab. It runs at home, with no account and no telemetry. Each one has its own color.',
      lines: ['An opal', 'is white.', 'Turn it.'],
      hud: 'Common opal · milky',
    },
    time: {
      unit: 'layers',
      side: 'Time',
      say: 'An opal forms layer after layer. So do our releases: each one ships when it is ready, not before.',
      hud: 'Layer <b>{n}</b> / 34',
    },
    order: {
      altBefore: 'Silica spheres in disorder, seen under a microscope.',
      altAfter: 'The same spheres, in order: the light splits into colors.',
      mag: '<b>×50,000</b> · silica spheres, 0.0003 mm · ',
      before: 'in disorder, common opal',
      after: 'in order, precious opal',
      title: 'Color comes <span>from order.</span>',
      say: 'An opal has no pigment: its colors come from the order of its silica spheres. We aim for the same rigour. Nothing changes without your consent.',
      hudBefore: 'Light lost',
      hudAfter: 'Light split',
    },
    colors: {
      name: 'Opale',
      side: 'The play of color',
      say: 'Turned to the light, the stone shows its colors. Each Opale program is one of them.',
      hud: 'Precious opal',
      sok: 'S.O.K recognizes your movies, TV shows, albums, books and games, then files them for Plex, Jellyfin and Kodi.',
      fret: 'Paste links. Fret picks the best route, survives every cut, unpacks the archives and files everything in your folder.',
    },
    next: {
      lines: ['One face', 'is still dark.', 'For now.'],
      lead: 'A third program is in the works. It will have its own color, and the same rules as the others.',
      hud: 'In the works',
    },
    mine: {
      lines: ['The homelab deserves', 'its reference.', 'In the open.'],
      say: 'Opale wants to become the open source reference for the homelab: sober software that runs at home, documented like a paid product. All the code is public.',
      facts: [
        ['Programs', '2 + 1'],
        ['Languages', '8'],
        ['Licenses', 'MIT, AGPL-3.0'],
        ['Accounts, telemetry', '0, 0'],
      ],
      key: 'See the code on GitHub',
      hud: 'Public code',
    },
  },

  colors: {
    title: 'The colors · Opale',
    description: 'S.O.K sorts your media library, Fret brings in your downloads. Each Opale program does one thing, at home, and does it all the way.',
    hero: {
      alt: 'A precious opal, with its play of color.',
      lead: 'Each Opale program does one thing, at home, and does it all the way.',
      lines: ['Two colors.', 'A third one', 'in the works.'],
      hud: '2 programs · <b>1 in the works</b>',
    },
    version: 'Version',
    sok: {
      say: 'Sorts your media library for Plex, Jellyfin and Kodi. It recognizes each file and gives it its real name.',
      does: [
        'Movies, TV shows, music, books and games, each on its own screen.',
        'Nothing moves until you approve.',
        'An app for your computer, or a server for your homelab.',
      ],
      was: 'was sintel.2010.2160p.x265-grp.mkv',
      sheet: [
        ['License', 'MIT'],
        ['App', 'macOS, Windows, Linux'],
        ['Server', 'Docker'],
        ['Languages', '8'],
      ],
    },
    fret: {
      say: 'Paste links. Fret picks the best route, survives every cut and delivers each file to your folder, like a parcel.',
      does: [
        'Debrid services, premium accounts, free mode, direct links.',
        'Resumes where it stopped, unpacks the archives.',
        'A web interface, an API, a command line.',
      ],
      sheet: [
        ['License', 'AGPL-3.0'],
        ['Platforms', 'Docker, Linux'],
        ['Languages', '8'],
      ],
    },
    next: {
      tag: '003 · The next fire',
      title: 'One face is still dark. <span>For now.</span>',
      text: 'A third program is in the works. It will have its own color, and the same rules as the others. It will be announced in the journal.',
      hud: '003 · <b>In the works</b>',
    },
    all: {
      title: 'The whole family.',
      label: 'The Opale programs',
      heads: ['No.', 'Program', 'Role', 'Version', 'License', 'Site'],
      soon: 'Coming',
      soonRole: 'In the works',
      hud: 'The family · <b>3 colors</b>',
    },
  },

  cut: {
    title: 'The cut · Opale',
    description: 'Four rules hold for every Opale program, whatever it does: local first, light, documented in eight languages, and calm.',
    hero: {
      alt: 'A white opal, before its color is revealed.',
      lead: 'Four rules hold for every Opale program, whatever it does. Here they are, and how to check them.',
      lines: ['An opal', 'is cut', 'by hand.'],
      hud: 'Common opal · <b>before the cut</b>',
    },
    local: {
      no: '01 · Local first',
      title: 'Everything stays <span>at home.</span>',
      say: 'Your files and your data never leave your network. There is no Opale account, and no program measures what you do.',
      home: 'At home',
      items: [
        ['Your data', 'on your disks'],
        ['The database', 'a local file'],
        ['The settings', 'next to the database'],
        ['The logs', 'readable, at home'],
        ['The backups', 'wherever you want'],
        ['The program', 'an image, an app'],
      ],
      zero: '<b>Account</b> to create · <b>telemetry</b> · usage statistics',
      out: 'Outside, only the services you choose to plug in.',
      hud: 'Rule <b>01</b> / 04 · local',
    },
    light: {
      no: '02 · Light',
      title: 'A Raspberry Pi <span>is enough.</span>',
      say: 'Each program runs on a board the size of a credit card, with no service to install next to it.',
      facts: ['<b>One</b> Docker image or one app', '<b>One</b> local database, one folder', '<b>No</b> hidden dependency'],
      drawing: 'The plan of a Raspberry Pi, 85 by 56 millimeters.',
      board: 'S.O.K · Fret<br>and the next one',
      hud: 'Rule <b>02</b> / 04 · light',
    },
    documented: {
      no: '03 · Documented',
      title: 'Eight languages. <span>One command.</span>',
      say: 'The interface and the guide exist in eight languages to begin with, and each program installs with one command, with complete documentation.',
      hud: 'Rule <b>03</b> / 04 · 8 languages',
    },
    calm: {
      no: '04 · Calm',
      title: 'One screen, <span>one action.</span>',
      key: 'Apply the 18 changes',
      keyLabel: 'Example: the Apply the 18 changes button.',
      small: 'Nothing moves before this click.',
      say: 'No program of the family shouts, blinks or sells anything. Each screen has one main action, and the program shows what it will do before doing it.',
      list: ['<b>No</b> needless notification', '<b>No</b> offer, no subscription', '<b>No</b> action without your consent'],
      hud: 'Rule <b>04</b> / 04 · calm',
    },
    band: {
      mag: '<b>×50,000</b> · inside a precious opal',
      title: 'Color comes <span>from order.</span>',
      hud: '×50,000 · <b>spheres in order</b>',
    },
    steps: {
      title: 'How a release ships.',
      items: [
        ['Every change is described.', 'Each change carries a standard message, checked automatically: you always know what changed, and why.', 'Conventional Commits'],
        ['Every push is tested.', 'On every push, the tests and checks run by themselves. What fails does not get in.', 'Continuous integration'],
        ['The number computes itself.', 'A fix, a feature or a breaking change: the version number follows, with no arbitrary choice.', 'semantic-release'],
        ['The notes are written for you.', 'Each release opens with a readable summary, before the technical detail.', 'Release notes'],
        ['It ships when it is ready.', 'A release is decided, not scheduled. No imposed date, no half-finished feature.', 'Not before'],
      ],
      hud: 'One release · <b>5 steps</b>',
    },
    licenses: {
      title: 'Free, <span>really.</span>',
      sok: 'You can use, change and redistribute the code, even in a closed project, as long as you keep the license notice.',
      fret: 'You can use and change the code. If you offer a changed version online, its code must stay open too.',
      hud: 'Licenses · <b>free</b>',
    },
  },

  journal: {
    title: 'The journal · Opale',
    description: 'Every release of the Opale programs, newest first, with a feed to follow them.',
    // The count of the year: "Eleven releases." The form of "releases" follows
    // the plural rules of the language (one, few, many, other).
    count: '{count} {releases}.',
    releases: { one: 'release', few: 'releases', many: 'releases', other: 'releases' },
    since: 'Since {month}.',
    numbers: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'],
    lead: 'Everything that left the workshop this year, program by program. Each release is published on GitHub with its notes, and shows up here the same day.',
    ruler: 'The releases of {year}, month by month.',
    today: 'Today',
    hudTop: '{year} · <b>{count} {releases}</b>',
    latest: {
      tag: '{date} · Latest release',
      notes: 'Read the notes',
      site: 'The {name} site',
      hud: 'Latest release · <b>{date}</b>',
    },
    featured: {
      'fret-1.0.0': {
        title: 'Fret 1.0. <span>The first.</span>',
        lead: 'The first public release of Fret. Paste links: each file becomes a parcel, with its label and tracking number, and arrives in your folder.',
        points: [
          'Up to <b>16 segments</b> in parallel, and an exact resume after a cut.',
          'The best route for each parcel: debrid, premium account, free mode, direct link.',
          '<b>Eight carriers</b>, including 1fichier, Rapidgator, MEGA and Google Drive.',
        ],
      },
    } as Record<string, { title: string; lead: string; points: string[] }>,
    all: {
      title: 'Every release. <span>Newest on top.</span>',
      filter: 'Filter by program',
      every: 'All',
      notes: 'Notes',
      hud: 'Every release · <b>newest on top</b>',
    },
    kinds: { major: 'Major', minor: 'New features', patch: 'Fix' },
    notes: {
      'fret-1.0.0': '<b>First public release.</b> Each file travels as a parcel, all the way to your folder.',
      'sok-1.6.1': '<b>S.O.K joins Opale.</b> New addresses, and on Windows the settings move to your user folder.',
      'sok-1.6.0': '<b>A new look</b> for the app and the server. S.O.K Server converts to MKV, fills in the track languages and writes the title, year and poster into the files.',
      'sok-1.5.0': 'Service keys are <b>encrypted</b>, and new names no longer end with a dot or a space.',
      'sok-1.4.0': '<b>Drop anything</b> on the home page: S.O.K sorts by type. An undo button, and a History page.',
      'sok-1.3.1': 'Automatic updates work again.',
      'sok-1.3.0': 'Fixes the update prompt. From 1.1 or 1.2, this release is installed by hand.',
      'sok-1.2.0': 'Sorting moves files <b>from one disk to another</b> and replaces the files already in place.',
      'sok-1.1.0': 'A <b>page for movies</b>, with batch renaming.',
      'sok-1.0.1': 'A fix release.',
      'sok-1.0.0': '<b>First release</b> of S.O.K.',
    } as Record<string, string>,
    feed: {
      text: 'To follow the releases without coming back here, subscribe to the journal feed or to the GitHub releases of each program. No email address is asked.',
      label: 'Journal feed',
      title: 'Opale · The journal',
      description: 'The releases of the Opale programs.',
      hud: 'Feed · <b>RSS</b>',
    },
  },

  mine: {
    title: 'The mine · Opale',
    description: 'Contributing to Opale: a Fret plugin, the two vocabularies, the eight languages, what the CI checks, and the repositories.',
    top: {
      title: 'The mine <span>is open.</span>',
      lead: 'Two programs, two languages, eight translations. Here are the four places where a contribution really changes something, and what to know before touching them.',
      hud: '2 languages · <b>8 translations</b>',
    },
    plugin: {
      tag: '01 · Fret · the most useful contribution',
      title: 'A missing <span>hoster.</span>',
      text: 'Each hoster and each debrid service is a Go plugin, compiled into the binary. It knows neither the database nor the dock: it gets a link and returns a direct link, or a classified error that tells the dock what to do next.',
      link: 'The “Writing a plugin” guide',
      comments: ['A carrier: a file hoster.', 'the domains it recognizes', 'is this link for me?', 'parcels at once without a premium account'],
      steps: [
        ['Fill in the interface', 'A package in internal/plugin/<name>/.'],
        ['Classify the errors', 'Quota, rejected key, dead link: each case has its next step.'],
        ['Test without calling', 'The service is imitated with httptest, never contacted.'],
      ],
      hud: '01 · <b>a Fret plugin</b>',
    },
    words: {
      title: 'The code speaks plainly. <span>The screen speaks logistics.</span>',
      say: 'In Fret, the code, the API and the URLs keep technical words. The vocabulary of transport only appears in the texts on screen, and only there.',
      code: 'In the code',
      screen: 'On screen',
      pairs: ['A shipment', 'A parcel', 'A carrier', 'A forwarder'],
      hud: '02 · <b>two vocabularies</b>',
    },
    languages: {
      tag: '03 · The eight languages',
      title: 'One sentence, <span>eight files.</span>',
      text: 'English is the reference. In S.O.K, every text on screen goes through <code>tr()</code> and is added to the eight language files; a script checks that no key is missing. In Fret, TypeScript rejects a key missing from the dictionary.',
      reference: 'en.ts is the reference · fr.ts …',
      hud: '03 · <b>8 files, 1 check</b>',
    },
    ci: {
      title: 'Nothing gets in <span>without passing the checks.</span>',
      sok: [
        ['ruff', 'style and format'],
        ['verify_i18n', 'the 8 languages'],
        ['mypy · ty', 'the types'],
        ['pytest', 'the tests'],
      ],
      fret: [
        ['go vet', 'the Go code'],
        ['go test -race', 'the tests, in parallel'],
        ['sqlc diff', 'the SQL queries'],
        ['pnpm check · lint', 'the interface'],
      ],
      text: 'Each commit message follows Conventional Commits, with a scope taken from a closed list: the robot rejects the others. That is what lets the version number compute itself.',
      fine: 'Start from develop, one branch per change · security issues go through GitHub private reporting',
      hud: '04 · <b>what the CI checks</b>',
    },
    repos: {
      title: 'To begin. <span>One command.</span>',
      site: 'Site',
      hud: 'Repositories · <b>github.com/{org}</b>',
    },
  },

  about: {
    title: 'About · Opale',
    description: 'Opale is a workshop run by one person, William Machecourt, in France. Why the name, and how to get in touch.',
    lines: ['One person.', 'Two programs.', 'One stone.'],
    hudWall: 'Opale · <b>1 person</b>',
    story: [
      ['Opale is a workshop run by one person, William Machecourt, in France.', 'Every program is designed, written, tested and published there, its documentation included.'],
      ['It is not a weakness to hide.', 'One pair of hands on all the work means one standard, from the code to the last sentence of the guide.'],
      ['The goal is clear: give the homelab its open source reference.', 'Sober software for the whole homelab, not just for media and downloads.'],
    ],
    notes: ['A Mac to write · Windows and Linux tested by hand before each release', 'The code is public · anyone can contribute, see The mine'],
    hudStory: 'The workshop · <b>in France</b>',
    name: {
      pronunciation: 'opale · French for opal · /ɔ.pal/',
      title: 'Why Opale.',
      text: 'An opal is a white stone, with no pigment. Turned to the light, it shows every color. <span>The site is black and white; each program brings its color.</span>',
      alt: 'A precious opal.',
      hud: 'The name · <b>opale</b>',
    },
    contact: {
      title: 'Write to Opale. <span>Simply.</span>',
      rows: [
        ['A problem, an idea', 'an issue on GitHub'],
        ['A security issue', 'GitHub private reporting'],
        ['Anything else', '{email}'],
        ['The author', '{site}'],
      ],
      hud: 'Contact · <b>GitHub</b>',
    },
  },

  legal: {
    title: 'Legal notice · Opale',
    description: 'Legal notice and privacy of the Opale site: no cookie, no audience measurement, no third-party service.',
    heading: 'Legal notice. <span>And nothing to track.</span>',
    summary: 'This site sets no cookie, does not measure your visit and asks you for nothing. The detail is below.',
    hudTop: 'Legal · <b>privacy</b>',
    zerosLabel: 'Privacy in three numbers.',
    zeros: ['cookie', 'audience measurement tool', 'third-party service loaded by the page: the fonts and images are served by the site itself'],
    hudZeros: 'Privacy · <b>0 · 0 · 0</b>',
    blocks: {
      publisher: {
        title: 'Publisher',
        text: 'This site is published in a personal capacity, with no commercial activity.',
        director: 'Publication director',
        contact: 'Contact',
        fine: 'A non-professional publisher may give only the details of their host, provided they have given their own details to that host (French law on confidence in the digital economy, art. 6).',
      },
      host: {
        title: 'Host',
        company: 'Company',
        address: 'Address',
        addressValue: '440 N Barranca Ave #4133, Covina, CA 91723, United States',
        site: 'Site',
      },
      privacy: {
        title: 'Privacy',
        paragraphs: [
          '<b>This site collects no personal data.</b> There is no form, no account and no newsletter.',
          'Like any host, Vercel keeps technical logs (IP address, date, page requested) for the security and proper running of the service. Opale does not use them.',
          'The light or dark theme follows your system and is not stored.',
        ],
      },
      links: {
        title: 'Outgoing links',
        text: 'The links to GitHub and to the S.O.K and Fret sites lead to services with their own privacy rules.',
      },
      property: {
        title: 'Intellectual property',
        paragraphs: [
          'The code of the programs is published under the licenses stated in each repository (MIT for S.O.K, AGPL-3.0 for Fret). The texts, the 3D renders and the name Opale remain the property of their author.',
          'Fonts: Geist and Geist Mono, under the SIL Open Font License.',
        ],
      },
      rights: {
        title: 'Your rights',
        text: 'Since no data is collected, there is nothing to see, correct or delete. For any question, write to the contact address above. You can also contact the CNIL, the French data protection authority.',
      },
    },
    updated: 'Last updated · {date}',
  },

  notFound: {
    title: 'Page not found · Opale',
    heading: 'This face <span>does not exist.</span>',
    text: 'The address may have changed. The home page shows the whole stone.',
    home: 'Back to the home page',
  },
};

export type Dict = typeof en;
export default en;
