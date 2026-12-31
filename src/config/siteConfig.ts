export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface PlatformFeature {
  id: string;
  title: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
}

export interface ProjectRecord {
  id: string;
  name: string;
  line1: string;
  line2: string;
  statValue: string;
  statLabel: string;
  location: string;
  status: string;
  image: string;
  imageAlt: string;
  architecturalNote: string;
  conceptualSpecs: { label: string; value: string }[];
}

export interface ReasonCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ColorPair {
  name: string;
  wallName: string;
  wallHex: string;
  ceilingName: string;
  ceilingHex: string;
  mood: string;
}

export interface BlogPost {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  seoKeywords: string[];
  sections: { heading: string; body: string }[];
  colorPairs?: ColorPair[];
}

export const siteConfig = {
  brand: {
    name: 'WOA STUDIO',
    fullName: 'WoA Studio Architectures',
    meaning: 'WORLD OF ARCHITECTURE',
    logoPath: '/assets/woa-logo.png',
    shortLines: ['WOA', 'STUDIO'] as const,
    tagline: 'DRIVEN BY PASSION, DESIGNED WITH ART & BUILT WITH CRAFT',
    founder: 'SHAFEEK JAMAL',
    copyright: '© 2026 WOA STUDIO ARCHITECTURES',
    attribution: 'WORLD OF ARCHITECTURE',
  },

  nav: [
    { label: 'SERVICES', href: '#platform' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'WHY WOA', href: '#reasons' },
    { label: 'JOURNAL', href: '#blogs' },
    { label: 'SUN STUDY', href: '#study' },
    { label: 'CONTACT', href: '#appointment' },
  ] as NavItem[],

  hero: {
    pill: 'WORLD OF ARCHITECTURE',
    intro: 'DRIVEN BY PASSION, DESIGNED WITH ART & BUILT WITH CRAFT.',
    metrics: [
      { value: '360°', label: 'CONCEPT TO COMPLETION' },
      { value: '4', label: 'CORE DISCIPLINES' },
      { value: '100%', label: 'ART & CRAFT EXECUTION' },
    ] as MetricItem[],
    landscapeImage: '/assets/hero-landscape.png',
    buildingOverlayImage: '/assets/hero-building-overlay.png',
    imageAlt: 'WoA Studio Architectures contemporary rounded-corner glazed residence at golden hour',
    bottomLabel: ['WORLD OF ARCHITECTURE', 'DESIGNED WITH ART · BUILT WITH CRAFT'] as const,
    localeBadge: 'IN',
  },

  platform: {
    lines: [
      { text: 'COMPLETE ANSWERS FOR YOUR', indent: 'md:pl-[10%]' },
      { text: 'VALUABLE CONSTRUCTION PROJECTS,', indent: 'md:pl-[24%]' },
      { text: 'FROM ARCHITECTURAL & STRUCTURAL', indent: 'md:pl-[6%]' },
      { text: 'DESIGN TO', indent: 'md:pl-[34%]' },
      { text: 'TURNKEY COMPLETION', indent: 'md:pl-[40%]' },
    ],
    features: [
      {
        id: 'design',
        title: 'DESIGN SERVICES',
        description: 'ARCHITECTURE, INTERIOR, STRUCTURAL, MEP, PRODUCT & FACADE DESIGNS',
        details:
          'Integrated architectural planning, structural engineering, MEP coordination, bespoke product design, and expressive facade articulation tailored to site climate and client vision.',
        image: '/assets/hero-landscape.png',
        imageAlt: 'Contemporary architectural and facade design by WoA Studio',
      },
      {
        id: 'fitouts',
        title: 'INTERIOR FITOUTS',
        description: 'RESIDENTIAL, COMMERCIAL, SHOPS, SHOWROOMS, OFFICES & DECORATIONS',
        details:
          'Turnkey interior execution for residences, retail showrooms, corporate offices, and bespoke interior decorations built for lasting craft.',
        image: '/assets/project-03.png',
        imageAlt: 'Warm residential and commercial interior fitout pavilion',
      },
      {
        id: 'construction',
        title: 'CONSTRUCTION',
        description: 'ALL KINDS OF CIVIL & STRUCTURAL CONTRACTING AND CONSTRUCTION WORKS',
        details:
          'End-to-end civil and structural contracting executed with strict quality benchmarks, vetted materials, and coordinated site engineering.',
        image: '/assets/project-02.png',
        imageAlt: 'Precision civil and structural construction facade',
      },
      {
        id: 'management',
        title: 'PROJECT MANAGEMENT',
        description: 'CONSULTATION, SUPERVISION, VENDOR MANAGEMENT & PROJECT CONTROLS',
        details:
          'Transparent cost controls, contractor and vendor coordination, and dedicated site supervision so every milestone stays on schedule and on budget.',
        image: '/assets/project-04.png',
        imageAlt: 'Coordinated commercial campus construction and project controls',
      },
    ] as PlatformFeature[],
  },

  aperture: {
    topWord: 'BUILT',
    bottomPrefix: 'WITH CR',
    bottomSuffix: 'FT',
    revealImage: '/assets/project-01.png',
    revealImageAlt: 'Akhil Residence contemporary Kerala tropical-modern architecture revealed through aperture',
  },

  projects: [
    {
      id: 'akhil-residence',
      name: 'AKHIL RESIDENCE',
      line1: 'AKHIL',
      line2: 'RESIDENCE',
      statValue: '4,800',
      statLabel: 'SQ.FT TURNKEY HOME',
      location: 'PALAKKAD, KERALA',
      status: 'ARCHITECTURE & INTERIORS',
      image: '/assets/project-01.png',
      imageAlt: 'Akhil Residence contemporary Kerala tropical-modern home at dusk',
      architecturalNote:
        'A tropical-modern residence blending pitched clay-tile roofs, natural stone-clad columns, warm timber louvers, and a welcoming veranda bathed in evening light.',
      conceptualSpecs: [
        { label: 'SCOPE', value: 'DESIGN & BUILD' },
        { label: 'DISCIPLINE', value: 'ARCH + STRUCTURAL' },
        { label: 'FITOUT', value: 'BESPOKE INTERIORS' },
        { label: 'LOCATION', value: 'PALAKKAD' },
      ],
    },
    {
      id: 'square-one-arcade',
      name: 'SQUARE ONE ARCADE',
      line1: 'SQUARE ONE',
      line2: 'ARCADE',
      statValue: '12,400',
      statLabel: 'SQ.FT RETAIL & OFFICE',
      location: 'KOZHIKODE, KERALA',
      status: 'FACADE & FITOUTS',
      image: '/assets/project-02.png',
      imageAlt: 'Square One Arcade contemporary commercial facade in Kozhikode',
      architecturalNote:
        'A contemporary commercial and business center featuring vertical timber louver screens, a cantilevered glazed box, MEP-integrated ceilings, and modular showroom & office fitouts.',
      conceptualSpecs: [
        { label: 'SCOPE', value: 'FACADE & FITOUT' },
        { label: 'SYSTEMS', value: 'MEP COORDINATED' },
        { label: 'TYPOLOGY', value: 'SHOWROOM & OFFICE' },
        { label: 'LOCATION', value: 'KOZHIKODE' },
      ],
    },
    {
      id: 'anakkatti-farmhouse',
      name: 'FARM HOUSE WITH LANDSCAPE',
      line1: 'FARM HOUSE',
      line2: 'WITH LANDSCAPE',
      statValue: '3,600',
      statLabel: 'SQ.FT FARM ESTATE',
      location: 'ANAKKATTI, COIMBATORE',
      status: 'ARCHITECTURE & LANDSCAPE',
      image: '/assets/project-03.png',
      imageAlt: 'Farm House with Landscape at Anakkatti, Coimbatore framed by Western Ghats hills',
      architecturalNote:
        'A serene countryside farmhouse and landscaped estate nestled in the Western Ghats foothills, featuring wrap-around verandas, a timber pergola gazebo, stone pathways, and terraced lawns.',
      conceptualSpecs: [
        { label: 'SCOPE', value: 'DESIGN & LANDSCAPE' },
        { label: 'TYPOLOGY', value: 'FARM HOUSE' },
        { label: 'CLIMATE', value: 'PASSIVE COOLING' },
        { label: 'LOCATION', value: 'ANAKKATTI, CBE' },
      ],
    },
    {
      id: 'crest-workspace',
      name: 'CREST WORKSPACE',
      line1: 'CREST',
      line2: 'WORKSPACE',
      statValue: '18,000',
      statLabel: 'SQ.FT CORPORATE FITOUT',
      location: 'SOUTH INDIA',
      status: 'PROJECT MANAGEMENT',
      image: '/assets/project-04.png',
      imageAlt: 'Crest Workspace contemporary aluminum and glass elevation',
      architecturalNote:
        'Precision-managed corporate workspace delivering acoustic zoning, daylight-optimized workstations, and unified vendor execution.',
      conceptualSpecs: [
        { label: 'SCOPE', value: 'PMC & FITOUT' },
        { label: 'CONTROLS', value: 'VENDOR & COST' },
        { label: 'FACADE', value: 'SOLAR GLAZING' },
        { label: 'STATUS', value: 'DELIVERED' },
      ],
    },
  ] as ProjectRecord[],

  statement: {
    capsules: [
      {
        image: '/assets/statement-capsule-1.png',
        alt: 'Crisp minimalist architectural concrete facade',
      },
      {
        image: '/assets/statement-capsule-2.png',
        alt: 'Sunlit architectural balconies against blue sky',
      },
      {
        image: '/assets/statement-capsule-3.png',
        alt: 'Warm modern bedroom and living interior fitout',
      },
    ],
  },

  reasons: {
    headingLines: ['WHY', 'WOA STUDIO?'] as const,
    subcopy:
      'FROM CONCEPT TO COMPLETION, OUR YOUNG AND ENERGETIC TEAM WORKS CLOSELY WITH EVERY VENDOR AND STAKEHOLDER TO TURN YOUR VISION INTO REALITY.',
    cards: [
      {
        id: 'concept',
        title: 'CONCEPT TO\nCOMPLETION',
        description:
          'ONE INTEGRATED STUDIO HANDLING ARCHITECTURAL, STRUCTURAL, MEPO, AND INTERIOR DESIGN UNDER A SINGLE ACCOUNTABLE ROOF.',
        image: '/assets/reason-01.png',
        imageAlt: 'Site planning and architectural land assessment',
      },
      {
        id: 'craft',
        title: 'DESIGNED WITH\nART & CRAFT',
        description:
          'EVERY RESIDENCE, SHOWROOM, AND WORKSPACE IS CRAFTED WITH BESPOKE PROPORTIONS, CURATED MATERIALS, AND FINE DETAILING.',
        image: '/assets/reason-02.png',
        imageAlt: 'Architectural scale model and material craft study',
      },
      {
        id: 'vendors',
        title: 'CONTRACTOR &\nVENDOR MASTERY',
        description:
          'WE COORDINATE TRUSTED CONTRACTORS, SPECIALIST VENDORS, AND CIVIL CREWS SO SITE EXECUTION NEVER LOSES MOMENTUM.',
        image: '/assets/reason-03.png',
        imageAlt: 'Civil construction supervision and structural work',
      },
      {
        id: 'controls',
        title: 'SUPERVISION &\nPROJECT CONTROLS',
        description:
          'TRANSPARENT CONSULTATION, STRICT SITE SUPERVISION, AND DISCIPLINED SCHEDULE CONTROLS FROM FIRST SKETCH TO HANDOVER.',
        image: '/assets/reason-04.png',
        imageAlt: 'Turnkey project handover and keys',
      },
    ] as ReasonCard[],
  },

  blogs: {
    eyebrow: 'ARCHITECTURAL & INTERIOR JOURNAL',
    headingLines: ['INSIGHTS,', 'COLOUR & CRAFT'] as const,
    subcopy:
      'PRACTICAL GUIDES ON INTERIOR COLOUR PSYCHOLOGY, TURNKEY CONSTRUCTION CONTROLS, AND CLIMATE-RESPONSIVE ARCHITECTURE BY WOA STUDIO.',
    posts: [
      {
        id: '10-bedroom-wall-ceiling-paint-combinations',
        category: 'INTERIOR DESIGN · COLOUR GUIDE',
        readTime: '6 MIN READ',
        date: 'FEATURED GUIDE',
        title: '10 Colour Combinations for Bedroom Wall & Ceiling Paints',
        excerpt:
          'Transform your bedroom atmosphere with 10 architect-curated wall and ceiling paint pairings—engineered for calm sleep, natural daylight bounce, and effortless luxury.',
        image: '/assets/statement-capsule-3.png',
        imageAlt: 'Warm modern bedroom interior with balanced wall and ceiling colour palette',
        seoKeywords: [
          'bedroom wall and ceiling colour combination',
          'modern bedroom paint ideas',
          'WoA Studio interior design Palakkad',
          'two tone bedroom ceiling paint',
        ],
        sections: [
          {
            heading: 'Why Ceiling Colour Matters as Much as Your Walls',
            body: 'Most homeowners default to stark brilliant white on the ceiling, which can create harsh contrast against warm or moody walls. At WoA Studio Architectures, we treat the ceiling as the "fifth wall"—using soft-tinted off-whites, muted sage, or warm greige to visually expand room height and soften evening lighting.',
          },
          {
            heading: 'How to Choose the Right Pairing for Natural Light',
            body: 'For south- and west-facing bedrooms in warm climates like Kerala, cooler sage, slate, or dusty blue walls paired with crisp alabaster ceilings balance afternoon glare. North-facing or shaded bedrooms come alive with warm terracotta, sand beige, or muted champagne tones.',
          },
        ],
        colorPairs: [
          {
            name: '01 · Sage & Warm Alabaster',
            wallName: 'Muted Sage Green',
            wallHex: '#8FA395',
            ceilingName: 'Warm Alabaster',
            ceilingHex: '#F5F2EB',
            mood: 'Restorative, botanical calm ideal for master suites.',
          },
          {
            name: '02 · Greige & Crisp Chalk',
            wallName: 'Architectural Greige',
            wallHex: '#B8B2A6',
            ceilingName: 'Chalk White',
            ceilingHex: '#FAFAFA',
            mood: 'Timeless minimalist backdrop for timber furniture.',
          },
          {
            name: '03 · Midnight Navy & Soft Cloud',
            wallName: 'Deep Indigo Navy',
            wallHex: '#1E2D3D',
            ceilingName: 'Soft Cloud',
            ceilingHex: '#EEF2F5',
            mood: 'Cocooning evening depth with bright overhead lift.',
          },
          {
            name: '04 · Terracotta Clay & Linen',
            wallName: 'Muted Terracotta',
            wallHex: '#C27D63',
            ceilingName: 'Raw Linen',
            ceilingHex: '#F3ECE1',
            mood: 'Earthy warmth inspired by laterite and craft.',
          },
          {
            name: '05 · Dusty Blue & Pearl Ivory',
            wallName: 'Coastal Slate Blue',
            wallHex: '#7A93A6',
            ceilingName: 'Pearl Ivory',
            ceilingHex: '#F7F5F0',
            mood: 'Airy daylight reflection that cools warm interiors.',
          },
          {
            name: '06 · Olive Moss & Cream',
            wallName: 'Earthy Olive',
            wallHex: '#6E785F',
            ceilingName: 'Warm Cream',
            ceilingHex: '#F5EFE2',
            mood: 'Grounded luxury that pairs effortlessly with brass.',
          },
          {
            name: '07 · Charcoal & Pale Mist',
            wallName: 'Matte Charcoal',
            wallHex: '#35383D',
            ceilingName: 'Pale Mist',
            ceilingHex: '#E9ECEF',
            mood: 'Bold contemporary contrast for feature headboard walls.',
          },
          {
            name: '08 · Blush Sand & Pure White',
            wallName: 'Warm Blush Sand',
            wallHex: '#D8BEB0',
            ceilingName: 'Gallery White',
            ceilingHex: '#FFFFFF',
            mood: 'Soft golden-hour glow throughout the afternoon.',
          },
          {
            name: '09 · Emerald Accent & Oyster',
            wallName: 'WoA Forest Emerald',
            wallHex: '#146C43',
            ceilingName: 'Soft Oyster',
            ceilingHex: '#F1EFEA',
            mood: 'Rich jewel-toned focal wall balanced by neutral calm.',
          },
          {
            name: '10 · Monochrome Taupe & Soft Bone',
            wallName: 'Deep Taupe',
            wallHex: '#8C7F73',
            ceilingName: 'Soft Bone',
            ceilingHex: '#F4F0E8',
            mood: 'Hotel-grade serenity with seamless tonal flow.',
          },
        ],
      },
      {
        id: 'turnkey-project-controls-concept-to-completion',
        category: 'PROJECT MANAGEMENT · TURNKEY',
        readTime: '4 MIN READ',
        date: 'EXECUTION BRIEF',
        title: 'Concept to Completion: Why Integrated Design & Build Saves Time and Cost',
        excerpt:
          'When architecture, structural engineering, MEPO, and vendor execution work under one studio, rework disappears and timelines stay predictable.',
        image: '/assets/reason-03.png',
        imageAlt: 'Civil construction supervision and rebar coordination',
        seoKeywords: [
          'turnkey construction Palakkad',
          'project management architecture',
          'vendor management construction',
        ],
        sections: [
          {
            heading: 'Eliminating the Gap Between Drawing and Site',
            body: 'Traditional projects stall when architects, structural consultants, and civil contractors operate in silos. At WoA Studio Architectures, design services, civil contracting, and project controls move as one coordinated unit.',
          },
          {
            heading: 'Vendor & Cost Transparency',
            body: 'Early BOQ alignment, verified vendor schedules, and weekly site supervision ensure materials arrive on time and craftsmanship matches the approved 3D and working drawings.',
          },
        ],
      },
      {
        id: 'tropical-modernism-kerala-daylight-craft',
        category: 'ARCHITECTURE · SUSTAINABILITY',
        readTime: '5 MIN READ',
        date: 'DESIGN PHILOSOPHY',
        title: 'Designing for Tropical Daylight, Monsoon Shelter & Timeless Facade Craft',
        excerpt:
          'How deep overhangs, cross-ventilation, and honest structural materials create cooler, brighter homes across Kerala.',
        image: '/assets/project-03.png',
        imageAlt: 'Tropical modern residential villa with deep shaded overhangs',
        seoKeywords: [
          'architecture studio Palakkad',
          'tropical modern house design Kerala',
          'facade design services',
        ],
        sections: [
          {
            heading: 'Climate-First Orientation',
            body: 'Before a single wall is raised, our sun-path and wind-flow studies calibrate window placement, louver angles, and roof cantilevers to block harsh afternoon heat while welcoming morning light.',
          },
          {
            heading: 'Built With Craft',
            body: 'Combining exposed concrete, treated timber, and durable steel framing gives every WoA Studio building a refined architectural presence that ages gracefully through heavy monsoons.',
          },
        ],
      },
    ] as BlogPost[],
  },

  study: {
    dateLabel: 'SUN STUDY, 21 JUNE',
    coordinates: ['10.78° N', '76.65° E'] as const,
    dimensionWidth: '28.00',
    dimensionHeight: '+8.50',
    stages: ['DRAWN', 'BUILT', 'HOME'] as const,
    optionalGlbUrl: null as string | null,
  },

  reviews: {
    eyebrow: 'GOOGLE BUSINESS PROFILE',
    headingLines: ['VERIFIED ON', 'GOOGLE'] as const,
    subcopy:
      'EXPLORE CLIENT FEEDBACK, PROJECT PHOTOS, AND DIRECTIONS ON OUR OFFICIAL GOOGLE BUSINESS PROFILE—OR SHARE YOUR EXPERIENCE WITH WOA STUDIO.',
    googleProfileUrl: 'https://share.google/TD1mBHlE9JE904UFU',
    highlights: [
      {
        id: 'highlight-1',
        tag: 'LATEST · ARCHITECTURE & INTERIORS',
        date: 'RECENT',
        quote:
          'Paste your latest Google review quote here in src/config/siteConfig.ts.',
        author: 'CLIENT REVIEW SLOT 01',
        projectType: 'RESIDENTIAL DESIGN & FITOUT',
      },
      {
        id: 'highlight-2',
        tag: 'TURNKEY CONSTRUCTION',
        date: 'RECENT',
        quote:
          'Paste your second latest Google review quote here in src/config/siteConfig.ts.',
        author: 'CLIENT REVIEW SLOT 02',
        projectType: 'CIVIL & STRUCTURAL EXECUTION',
      },
      {
        id: 'highlight-3',
        tag: 'PROJECT MANAGEMENT',
        date: 'RECENT',
        quote:
          'Paste your third latest Google review quote here in src/config/siteConfig.ts.',
        author: 'CLIENT REVIEW SLOT 03',
        projectType: 'CONCEPT TO COMPLETION',
      },
      {
        id: 'highlight-4',
        tag: 'INTERIOR FITOUTS',
        date: 'VERIFIED CLIENT',
        quote:
          'Paste your fourth Google review quote here in src/config/siteConfig.ts.',
        author: 'CLIENT REVIEW SLOT 04',
        projectType: 'COMMERCIAL SHOWROOM FITOUT',
      },
      {
        id: 'highlight-5',
        tag: 'FACADE & MEPO DESIGN',
        date: 'VERIFIED CLIENT',
        quote:
          'Paste your fifth Google review quote here in src/config/siteConfig.ts.',
        author: 'CLIENT REVIEW SLOT 05',
        projectType: 'ARCHITECTURAL & STRUCTURAL',
      },
      {
        id: 'highlight-6',
        tag: 'VENDOR & SITE CONTROLS',
        date: 'VERIFIED CLIENT',
        quote:
          'Paste your sixth Google review quote here in src/config/siteConfig.ts.',
        author: 'CLIENT REVIEW SLOT 06',
        projectType: 'SUPERVISION & HANDOVER',
      },
    ],
  },

  appointment: {
    headingLines: ['START YOUR PROJECT', 'WITH WOA STUDIO'] as const,
    subcopy:
      'VISIT US AT KOTTAYIL BUILDING, KALMANADAPAM, PALAKKAD OR CALL +91 7012795966. SHARE YOUR PROJECT SCOPE AND OUR ARCHITECTS WILL CONNECT WITH YOU.',
    recipientEmail: 'woadesignstudiio@gmail.com',
    whatsappUrl:
      'https://wa.me/917012795966?text=Hello%20WoA%20Studio%20Architectures%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    projectOptions: [
      'DESIGN SERVICES (ARCH / STRUCTURAL / INTERIOR)',
      'TURNKEY CONSTRUCTION',
      'INTERIOR FITOUTS (RESIDENTIAL / COMMERCIAL)',
      'PROJECT MANAGEMENT & CONSULTATION',
      'COMPLETE CONCEPT TO COMPLETION',
    ],
    ctaLabel: 'REQUEST A CONSULTATION',
  },

  footer: {
    houseImage: '/assets/footer-house.png',
    houseImageAlt: 'Dark modern architectural residence at twilight with warm glowing windows',
    visit: [
      'SECOND FLOOR, KOTTAYIL BUILDING',
      'OPP. PALGHAT POLY CLINIC HOSPITAL',
      'KALMANADAPAM, PALAKKAD 678013',
    ],
    talk: [
      { label: '+91 7012795966', href: 'tel:+917012795966' },
      { label: 'WOADESIGNSTUDIIO@GMAIL.COM', href: 'mailto:woadesignstudiio@gmail.com' },
      { label: 'SHAFEEK JAMAL · FOUNDER', href: 'https://www.instagram.com/storiesshafeekjamal/' },
    ],
    follow: [
      { label: 'INSTAGRAM (@WOA_STUDIO)', href: 'https://www.instagram.com/woa_studio_architecture/' },
      { label: 'FOUNDER (@STORIESSHAFEEKJAMAL)', href: 'https://www.instagram.com/storiesshafeekjamal/' },
      { label: 'FACEBOOK', href: 'https://www.facebook.com/profile.php?id=61563240960621' },
      { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/woa-studio-architecture-80489331a/' },
    ],
  },
} as const;
