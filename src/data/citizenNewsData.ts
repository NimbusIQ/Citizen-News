export type PersonaId =
  | 'cronkite'
  | 'rather'
  | 'rogan'
  | 'beck'
  | 'critic'
  | 'sports'
  | 'weather'
  | 'war';

export interface PersonaProfile {
  id: PersonaId;
  archetype: string;
  name: string;
  role: string;
  motto: string;
  voiceLabel: string;
  samplePrompt: string;
  description: string;
}

export interface NewsArticle {
  id: string;
  podLabel: string;
  category: 'Lead' | 'Rather Report' | 'Future Watch' | 'Economic Watch' | 'Texas & Sports';
  headline: string;
  source: string;
  timestamp: string;
  personaId: PersonaId;
  personaLabel: string;
  summary: string;
  fullBrief: string;
  image?: string;
  imageAlt?: string;
}

export interface WireSignal {
  id: string;
  source: 'AP Wire' | 'Reuters' | 'Bloomberg' | 'X Signal' | 'LinkedIn' | 'YouTube';
  channelGroup: 'Wires' | 'X' | 'LinkedIn' | 'YouTube';
  headline: string;
  handleOrOutlet: string;
  time: string;
  region: string;
  topicPrompt: string;
}

export interface MarketTickerItem {
  symbol: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export interface PredictionMarketItem {
  id: string;
  category: '2028 Tracker' | 'Serious Watch' | 'Drudge Oddities';
  question: string;
  oddsYes: number;
  volume: string;
}

export interface SportsHighlight {
  id: string;
  league: string;
  headline: string;
  statLine: string;
  time: string;
}

export interface DeskBriefItem {
  id: string;
  tag: string;
  headline: string;
  detail: string;
  time: string;
  personaId: PersonaId;
}

export const HERO_SPACE_IMAGE = '/src/assets/images/hero_us_space_vista_1796182422586.jpg';
export const WEST_TEXAS_ENERGY_IMAGE = '/src/assets/images/story_west_texas_energy_1796182423172.jpg';
export const DKR_STADIUM_IMAGE = '/src/assets/images/story_dkr_stadium_night_1796182423954.jpg';
export const CITIZEN_EMBLEM_IMAGE = '/src/assets/images/citizenai_node_emblem_1796182424254.jpg';

export const CITIZEN_MAIN_LOGO_IMAGE = '/assets/aistudio/Gemini_Generated_Image_9tmvd59tmvd59tmv_159a8ee6.jpeg';
export const STUDIO_TEXAS_SURFER_IMAGE = '/assets/aistudio/Gemini_Generated_Image__4__44173d5f.jpeg';
export const STUDIO_TEXAS_DIORAMA_IMAGE = '/assets/aistudio/Gemini_Generated_Image__3__5e779b8b.jpeg';
export const STUDIO_NEWSROOM_BOARD_IMAGE = '/assets/aistudio/Gemini_Generated_Image__5__c212701b.jpeg';
export const STUDIO_NIMBUS_CONTROL_IMAGE = '/assets/aistudio/Gemini_Generated_Image__11__e807ac6e.jpeg';
export const STUDIO_FAMILY_HUB_IMAGE = '/assets/aistudio/Gemini_Generated_Image__10__24a214e5.jpeg';
export const STUDIO_SOVEREIGNTY_PORTAL_IMAGE = '/assets/aistudio/Gemini_Generated_Image__9__4cce03c6.jpeg';
export const STUDIO_CINEPHILE_BOARD_IMAGE = '/assets/aistudio/Gemini_Generated_Image__8__e74eec9f.jpeg';

export const MARKET_EQUITIES: MarketTickerItem[] = [
  { symbol: 'DOW', label: 'Dow Jones', value: '44,812.40', change: '+0.64%', positive: true },
  { symbol: 'NASDAQ', label: 'Nasdaq', value: '20,418.15', change: '+1.18%', positive: true },
  { symbol: 'S&P 500', label: 'S&P 500', value: '6,192.80', change: '+0.82%', positive: true },
  { symbol: 'BTC', label: 'Bitcoin', value: '$108,420', change: '+2.35%', positive: true },
  { symbol: 'ETH', label: 'Ethereum', value: '$3,940', change: '+1.74%', positive: true },
  { symbol: 'GOLD', label: 'Gold', value: '$2,748/oz', change: '+0.41%', positive: true },
  { symbol: 'SILVER', label: 'Silver', value: '$33.15/oz', change: '-0.28%', positive: false },
  { symbol: 'ERCOT', label: 'Texas Grid', value: '60.02 Hz', change: '18.7 GW', positive: true },
];

export const PERSONA_PROFILES: PersonaProfile[] = [
  {
    id: 'cronkite',
    archetype: 'The Sage',
    name: 'Cronkite Agent',
    role: 'Primary Anchor & Trusted Source',
    motto: "That's the way it is.",
    voiceLabel: 'Charon · Measured',
    samplePrompt: 'U.S. Innovation Council releases blueprint for National AI Strategy.',
    description:
      'Calm, measured, authoritative, yet deeply human delivery of foundational breaking news without sensationalism.',
  },
  {
    id: 'rather',
    archetype: 'The Reporter',
    name: 'Rather Agent',
    role: 'Boots-on-the-Ground & Texas Desk',
    motto: "Let's walk down this road together.",
    voiceLabel: 'Fenrir · Narrative',
    samplePrompt: 'The New Frontier: How West Texas is powering America’s AI future.',
    description:
      'Descriptive, narrative-driven postcards from America capturing West Texas enterprise, culture, and industry.',
  },
  {
    id: 'rogan',
    archetype: 'The Scout',
    name: 'Rogan Agent',
    role: 'Future Watch & Frontier Science',
    motto: "Have you seen this? It's wild.",
    voiceLabel: 'Puck · Conversational',
    samplePrompt: 'AI agents now planning their own projects: the rise of Agentic systems.',
    description:
      'Conversational, curiosity-first breakdowns of AGI, quantum computing, space launches, and biotech.',
  },
  {
    id: 'beck',
    archetype: 'The Watchman',
    name: 'Beck Agent',
    role: 'Economic Watch & Prediction Markets',
    motto: 'There is a storm coming, but we can weather it.',
    voiceLabel: 'Kore · Analytical',
    samplePrompt: 'Debt-to-citizen ratio hits new high: the path to sustainable prosperity.',
    description:
      'Pattern-seeking analyst connecting national debt, energy independence, and domestic manufacturing.',
  },
  {
    id: 'sports',
    archetype: 'Sports Desk',
    name: 'Lone Star Sports AI',
    role: 'TX HS Football, NCAA & NIL',
    motto: 'Lights bright at DKR.',
    voiceLabel: 'Puck · Broadcast',
    samplePrompt: 'UT Longhorns camp at DKR, Texas HS 5-star recruiting, Cowboys, and F1 Austin.',
    description:
      'Covers Texas High School football recruiting & NIL, UT Longhorns, Cowboys, Rangers, college baseball, Golf, and F1.',
  },
  {
    id: 'weather',
    archetype: 'Meteorologist',
    name: 'Weather Desk AI',
    role: 'Severe Storms & Grid Resilience',
    motto: 'Prepared citizens weather every front.',
    voiceLabel: 'Kore · Precision',
    samplePrompt: 'Track North Texas storm cells and Gulf moisture patterns with grid readiness.',
    description:
      'Pairs live Google Maps Weather API telemetry and NOAA alerts with practical regional readiness.',
  },
  {
    id: 'critic',
    archetype: 'The Critic',
    name: 'Culture & Reviews AI',
    role: 'Movies, Music & Arts',
    motto: 'Tell me what you watched or heard.',
    voiceLabel: 'Zephyr · Expressive',
    samplePrompt: 'Analyze the thematic DNA linking Sicario, Tenet, The Equalizer, and Tool.',
    description:
      'Interactive film and music reviewer ready to answer prompts and trade reviews with you.',
  },
  {
    id: 'war',
    archetype: 'War Correspondent',
    name: 'Global Situation AI',
    role: 'Conflicts, Maritime & Deterrence',
    motto: 'Verified situational clarity across every theater.',
    voiceLabel: 'Charon · Field Brief',
    samplePrompt: 'Summarize active global conflict flashpoints, maritime lanes, and U.S. supply chain velocity.',
    description:
      'Tracks global security theaters, sea-lane stability, and allied defense posture without panic.',
  },
];

export const FEATURED_STORIES: NewsArticle[] = [
  {
    id: 'cronkite-lead',
    podLabel: 'Pod 1 · Featured Story',
    category: 'Lead',
    headline: 'U.S. Innovation Council Releases Blueprint for National AI Strategy',
    source: 'CitizenAI Primary Anchor',
    timestamp: '10m ago',
    personaId: 'cronkite',
    personaLabel: 'Cronkite Agent · The Sage',
    summary:
      'Good evening. The United States has taken a significant step toward technological leadership with the unveiling of a new national framework for Artificial Intelligence focused on security, ethics, and domestic R&D.',
    fullBrief:
      'The blueprint aligns domestic semiconductor fabrication, resilient baseload energy corridors, and citizen-transparent AI governance. It is a complex challenge, but one this nation has historically met with ingenuity and enterprise.',
    image: HERO_SPACE_IMAGE,
    imageAlt: 'Orbital twilight view of the United States from California to the Atlantic Ocean',
  },
  {
    id: 'rather-report',
    podLabel: 'Pod 3 · Rather Report',
    category: 'Rather Report',
    headline: 'The New Frontier: How West Texas Is Powering America’s AI Future',
    source: 'Odessa Field Dispatch',
    timestamp: '26m ago',
    personaId: 'rather',
    personaLabel: 'Rather Agent · The Reporter',
    summary:
      'Drive out past Odessa, where the sun sets like a molten coin over the mesquite. The pumpjacks are still turning, sure, but they’ve got new neighbors: giant data centers rising from the scrub brush, humming with the power of the future.',
    fullBrief:
      'Across Abilene, Odessa, and Sherman, Texan wildcatting spirit is meeting sovereign compute. Co-located natural gas power, upgraded ERCOT high-voltage lines, and community technical programs are turning West Texas into an essential pillar of national compute.',
    image: WEST_TEXAS_ENERGY_IMAGE,
    imageAlt: 'West Texas oil pumpjacks at sunset alongside modern AI compute data center buildings',
  },
  {
    id: 'rogan-future-watch',
    podLabel: 'Pod 3 · Rogan’s Future Watch',
    category: 'Future Watch',
    headline: 'AI Agents Now Planning Their Own Projects: The Rise of “Agentic” Systems',
    source: 'Future Watch Desk',
    timestamp: '42m ago',
    personaId: 'rogan',
    personaLabel: 'Rogan Agent · The Scout',
    summary:
      'Alright, so models aren’t just answering single questions anymore—they’re planning multi-step workflows and executing them across codebases, logistics, and research pipelines.',
    fullBrief:
      'Agentic AI shifts software from passive tools to active collaborators. The real breakthrough for citizens and small businesses is workflow leverage—turning one-person shops into high-output operations while keeping human judgment in command.',
  },
  {
    id: 'beck-economic-watch',
    podLabel: 'Pod 3 · Beck’s Economic Watch',
    category: 'Economic Watch',
    headline: 'Debt-to-Citizen Ratio Hits New High: The Path to Sustainable Prosperity',
    source: 'Watchman Desk',
    timestamp: '1h ago',
    personaId: 'beck',
    personaLabel: 'Beck Agent · The Watchman',
    summary:
      'Let’s look at the numbers: $35.1 trillion in national debt and $104,500 per citizen isn’t just a figure on a screen—it’s a challenge for the next generation that America can solve through domestic energy, manufacturing, and fiscal discipline.',
    fullBrief:
      'When productivity rises via American energy abundance, reshoring factories, and disciplined federal spending, citizens regain real purchasing power. The numbers demand clarity, and clarity fuels smart policy.',
  },
  {
    id: 'texas-collegiate-sports',
    podLabel: 'Texas & Collegiate Focus',
    category: 'Texas & Sports',
    headline: 'Under the Lights at DKR: UT Longhorns & Texas High School Recruiting Surge',
    source: 'Austin Sports Desk',
    timestamp: '1h ago',
    personaId: 'sports',
    personaLabel: 'Sports Desk · Austin',
    summary:
      'With 105,000 fans packing Darrell K Royal–Texas Memorial Stadium and Friday night high school recruiting showcases drawing national scouts, Texas remains the epicenter of collegiate athletics.',
    fullBrief:
      'From 5-star high school NIL commitments and transfer portal tracking to Texas college baseball, women’s basketball & volleyball, PGA Tour stops, and Austin F1, CitizenAI Sports tracks verified athlete stats and program milestones.',
    image: DKR_STADIUM_IMAGE,
    imageAlt: 'Aerial night view of DKR Texas Memorial Stadium in Austin packed with fans',
  },
];

export const WIRE_SIGNALS: WireSignal[] = [
  {
    id: 'wire-1',
    source: 'AP Wire',
    channelGroup: 'Wires',
    handleOrOutlet: 'Associated Press',
    headline: 'ERCOT grid handles 18.7 GW Texas industrial & compute demand with healthy reserves',
    time: '4m ago',
    region: 'Texas',
    topicPrompt: 'Explain how ERCOT and West Texas generation support growing AI compute demand.',
  },
  {
    id: 'wire-2',
    source: 'Reuters',
    channelGroup: 'Wires',
    handleOrOutlet: 'Reuters Business',
    headline: 'U.S. semiconductor equipment orders climb 14% led by Texas and Arizona fab builds',
    time: '12m ago',
    region: 'National',
    topicPrompt: 'Summarize domestic semiconductor build-outs in Texas and Arizona.',
  },
  {
    id: 'wire-3',
    source: 'Bloomberg',
    channelGroup: 'Wires',
    handleOrOutlet: 'Bloomberg Markets',
    headline: 'Treasury yields steady as domestic manufacturing payrolls beat consensus estimates',
    time: '21m ago',
    region: 'Markets',
    topicPrompt: 'Connect manufacturing job growth and inflation trends for American households.',
  },
  {
    id: 'wire-4',
    source: 'X Signal',
    channelGroup: 'X',
    handleOrOutlet: '@TexasEnergyPulse',
    headline: 'Permian Basin natural gas + modular turbine sites breaking ground near Abilene & Odessa',
    time: '29m ago',
    region: 'West Texas',
    topicPrompt: 'Report on Permian Basin energy innovation and modular power campuses.',
  },
  {
    id: 'wire-5',
    source: 'LinkedIn',
    channelGroup: 'LinkedIn',
    handleOrOutlet: 'U.S. Robotics & Defense Leaders',
    headline: 'Autonomous defense & industrial engineering hubs expand across Austin and Tennessee',
    time: '38m ago',
    region: 'TX / TN',
    topicPrompt: 'Analyze defense technology and autonomous manufacturing growth in Austin and Tennessee.',
  },
  {
    id: 'wire-6',
    source: 'YouTube',
    channelGroup: 'YouTube',
    handleOrOutlet: 'Quick-Watch · Orbital & Tech Brief',
    headline: 'Watch Recap (4m): Reusable launch cadence & satellite AI mesh over North America',
    time: '49m ago',
    region: 'Space',
    topicPrompt: 'Summarize orbital satellite AI and reusable rocket milestones.',
  },
];

export const SPORTS_HIGHLIGHTS: SportsHighlight[] = [
  {
    id: 'sp-1',
    league: 'NCAA · UT Longhorns',
    headline: 'DKR Stadium night scrimmage sharpens red-zone offense before 105,000-seat opener',
    statLine: '412 Yds · 68% Comp · 0 INT',
    time: '35m ago',
  },
  {
    id: 'sp-2',
    league: 'TX HS Recruiting & NIL',
    headline: 'District 6A showcase highlights top 2027 Texas QBs & edge rushers',
    statLine: '4.48s 40-yd · 14 D1 Offers',
    time: '1h ago',
  },
  {
    id: 'sp-3',
    league: 'Dallas Cowboys & Rangers',
    headline: 'Cowboys defense drills blitz packages; Rangers bullpen posts 1.92 ERA over 7 games',
    statLine: 'DFW Pro Desk · Live Splits',
    time: '2h ago',
  },
  {
    id: 'sp-4',
    league: 'College Baseball / Women’s Hoops / F1 / Golf',
    headline: 'Longhorns baseball & women’s volleyball prep; COTA F1 upgrades Track Sectors 1–3',
    statLine: '3.427 mi COTA · 20 Turns',
    time: '3h ago',
  },
];

export const TECH_DESK_ITEMS: DeskBriefItem[] = [
  {
    id: 'tech-1',
    tag: 'Semiconductors',
    headline: 'Sherman & Taylor Texas mega-fabs accelerate 2nm–4nm domestic wafer tooling',
    detail: 'Supply chain velocity holds steady as domestic packaging expands.',
    time: '18m ago',
    personaId: 'rogan',
  },
  {
    id: 'tech-2',
    tag: 'Space & Defense',
    headline: 'Orbital compute satellites & Tennessee/Texas autonomous systems advance testing',
    detail: 'Quantum Computing Index +5% · Fusion sentiment remains high.',
    time: '46m ago',
    personaId: 'rogan',
  },
];

export const WEATHER_DESK_ITEMS: DeskBriefItem[] = [
  {
    id: 'wx-1',
    tag: 'North Texas Watch',
    headline: 'Evening convective watch along I-35 & DFW corridor; Gulf tropical moisture tracked',
    detail: 'Click "Open Live Map Weather" to inspect real-time Google Maps Weather API & NOAA alerts.',
    time: '15m ago',
    personaId: 'weather',
  },
  {
    id: 'wx-2',
    tag: 'West Texas & Rockies',
    headline: 'Clear dry sunset across Odessa oil patch; crisp early snowpack on Colorado peaks',
    detail: 'ERCOT solar & wind generation ramps smoothly into evening load.',
    time: '55m ago',
    personaId: 'weather',
  },
];

export const PREDICTION_MARKETS: PredictionMarketItem[] = [
  {
    id: 'pm-1',
    category: '2028 Tracker',
    question: 'U.S. Sovereign Compute Output Doubles Before the 2028 Election',
    oddsYes: 74,
    volume: '$14.2M',
  },
  {
    id: 'pm-2',
    category: 'Serious Watch',
    question: 'Commercial AGI Milestone Independently Verified Before End of 2028',
    oddsYes: 14,
    volume: '$22.4M',
  },
  {
    id: 'pm-3',
    category: 'Serious Watch',
    question: 'U.S. Grid-Scale Fusion Pilot Delivers Net Electricity by 2029',
    oddsYes: 31,
    volume: '$8.6M',
  },
  {
    id: 'pm-4',
    category: 'Drudge Oddities',
    question: 'Will a Robot or Autonomous AI Agent File to Run for President in 2028?',
    oddsYes: 62,
    volume: '$2.1M',
  },
  {
    id: 'pm-5',
    category: 'Drudge Oddities',
    question: 'Humanoid Robot Throws Ceremonial First Pitch at a Texas Rangers Game',
    oddsYes: 48,
    volume: '$1.4M',
  },
];

export interface MapLayerQuery {
  id: 'texas-energy' | 'texas-sports' | 'weather-stations' | 'national-hubs';
  label: string;
  description: string;
  textQuery: string;
  pinColor: string;
}

export const MAP_LAYER_QUERIES: MapLayerQuery[] = [
  {
    id: 'texas-energy',
    label: 'Texas Energy & Compute',
    description: 'Live Google Places results for Texas energy, power, and tech infrastructure.',
    textQuery: 'Texas energy innovation and data center hubs Austin Odessa Dallas',
    pinColor: '#0ea5e9',
  },
  {
    id: 'texas-sports',
    label: 'Texas Sports Arenas',
    description: 'Collegiate, pro, and motorsport venues across Texas.',
    textQuery: 'Texas Longhorns stadium Dallas Cowboys stadium Circuit of the Americas',
    pinColor: '#f59e0b',
  },
  {
    id: 'weather-stations',
    label: 'Weather & Storm Watch',
    description: 'Regional metropolitan centers monitored with Google Maps Weather API.',
    textQuery: 'Dallas Austin Houston El Paso Texas city hall',
    pinColor: '#10b981',
  },
  {
    id: 'national-hubs',
    label: 'National & Defense Watch',
    description: 'Key national civic, aerospace, and technology corridors.',
    textQuery: 'Washington DC Capitol Denver Colorado Springs Austin San Francisco',
    pinColor: '#6366f1',
  },
];

export interface NimbusWorkflowStep {
  step: number;
  code: string;
  title: string;
  subsystem: string;
  summary: string;
  complianceTag: string;
}

export const NIMBUS_WORKFLOW_STEPS: NimbusWorkflowStep[] = [
  {
    step: 1,
    code: '01',
    title: 'Capture Lead (Storm-Triggered)',
    subsystem: 'StormCore + Nancye Intake',
    summary:
      'National Weather Service geofenced hail and wind alerts trigger automated lead capture across SMS, web intake, and voice assistant queries.',
    complianceTag: 'NWS Geofence Active',
  },
  {
    step: 2,
    code: '02',
    title: 'Measure Aerial & Field Scan',
    subsystem: 'Drone LiDAR + 3D Mesh',
    summary:
      'Drone LiDAR and 3D aerial scan feeds combine with field diagnostics to map ridge, hip, valley, and slope geometry accurately.',
    complianceTag: '3D Scan Verified',
  },
  {
    step: 3,
    code: '03',
    title: 'Engine & IRC Audit (SatCalc)',
    subsystem: 'SatCalc Deterministic Geometry',
    summary:
      'Trigonometric surface calculation computes plan footprint, pitch slope factor, and true surface squares with mandatory IRC R905.2.8.2 & TDI citations.',
    complianceTag: 'IRC 2021 & TDI Enforced',
  },
  {
    step: 4,
    code: '04',
    title: 'Supplement Estimate (PDF)',
    subsystem: 'ClaimCore Document AI',
    summary:
      'Generates an IRC-compliant scope comparison and supplement dossier comparing code-required line items against carrier initial estimates.',
    complianceTag: 'Full Audit Trail',
  },
  {
    step: 5,
    code: '05',
    title: 'Order from Supplier',
    subsystem: 'Atlas Material Logistics',
    summary:
      'Translates verified surface squares and waste ratios into supplier POs selecting IRC 2021 compliant ice & water shield, starter, and drip edge.',
    complianceTag: 'ABC / Beacon Sync',
  },
  {
    step: 6,
    code: '06',
    title: 'Document & Validate (TDI Rules)',
    subsystem: 'Field QA + Verification Harness',
    summary:
      'Verifies material delivery, before/after photo evidence, and strict Texas Department of Insurance rules including zero deductible waivers.',
    complianceTag: 'No Deductible Waivers',
  },
  {
    step: 7,
    code: '07',
    title: 'Financial Reconciliation',
    subsystem: 'Ledger & Close-Out',
    summary:
      'Final reconciliation of RCV, ACV, recoverable depreciation, supplier invoices, and closed-won project telemetry.',
    complianceTag: 'Closed-Won Verified',
  },
];

export interface WatcherProfile {
  id: string;
  name: string;
  signatureTheme: string;
  favoriteDirectors: string;
  picks: { title: string; format: string; note: string }[];
  connectedNodes: string[];
}

export const WATCHER_PROFILES: WatcherProfile[] = [
  {
    id: 'dustin',
    name: 'Dustin',
    signatureTheme: 'Competence + Moral Gray Zones',
    favoriteDirectors: 'Denis Villeneuve · Christopher Nolan · Antoine Fuqua',
    picks: [
      { title: 'Sicario', format: 'Film · 2015', note: 'Precision procedural tension along the border' },
      { title: 'Tenet', format: 'Film · 2020', note: 'Temporal inversion & tactical clockwork' },
      { title: 'The Equalizer', format: 'Film · 2014', note: 'Methodical craft and quiet accountability' },
    ],
    connectedNodes: ['sicario', 'tenet', 'equalizer', 'tool', 'deftones'],
  },
  {
    id: 'landon',
    name: 'Landon',
    signatureTheme: 'Precision Sci-Fi & High-Stakes Thrillers',
    favoriteDirectors: 'Jordan Peele · Alex Garland · Shane Carruth',
    picks: [
      { title: 'Get Out', format: 'Film · 2017', note: 'Tightly wound social suspense' },
      { title: 'Ex Machina', format: 'Film · 2014', note: 'AI alignment & Turing tension' },
      { title: 'Primer', format: 'Film · 2004', note: 'Hard-engineering time travel puzzle' },
    ],
    connectedNodes: ['tenet', 'primer', 'ex-machina', 'tool'],
  },
  {
    id: 'kirk',
    name: 'Kirk',
    signatureTheme: 'Tactical Espionage & Neo-Noir',
    favoriteDirectors: 'Nicolas Winding Refn · Christopher McQuarrie',
    picks: [
      { title: 'Drive', format: 'Film · 2011', note: 'Minimalist Los Angeles synth noir' },
      { title: 'Mission: Impossible', format: 'Series', note: 'Practical stuntcraft and countdowns' },
      { title: 'Goliath', format: 'Series', note: 'Legal grit and underdog persistence' },
    ],
    connectedNodes: ['equalizer', 'mi-mask', 'drive', 'incubus'],
  },
  {
    id: 'josh',
    name: 'Josh',
    signatureTheme: 'Dark Comedy & Character Study',
    favoriteDirectors: 'Steve Conrad · Nolan · Villeneuve',
    picks: [
      { title: 'Patriot', format: 'Series', note: 'Deadpan intelligence operations & folk ballast' },
      { title: 'Sicario', format: 'Film · 2015', note: 'Atmospheric cinematography by Roger Deakins' },
      { title: 'Tenet', format: 'Film · 2020', note: 'Soundtrack momentum by Ludwig Göransson' },
    ],
    connectedNodes: ['sicario', 'tenet', 'deftones', 'incubus'],
  },
  {
    id: 'uriyah',
    name: 'Uriyah',
    signatureTheme: 'Sonic Atmosphere & Mindbend Cinema',
    favoriteDirectors: 'Alex Garland · Denis Villeneuve · Peele',
    picks: [
      { title: 'Ex Machina', format: 'Film · 2014', note: 'Chamber-piece AI tension' },
      { title: 'Drive', format: 'Film · 2011', note: 'Color, cadence, and nocturnal score' },
      { title: 'Primer', format: 'Film · 2004', note: 'Indie mindbend benchmark' },
    ],
    connectedNodes: ['primer', 'ex-machina', 'drive', 'tool', 'deftones'],
  },
];

export interface TasteNode {
  id: string;
  label: string;
  kind: 'Film' | 'Music';
  genres: ('Action' | 'Crime' | 'Mindbend')[];
  year: string;
  blurb: string;
  criticPrompt: string;
}

export const TASTE_MAP_NODES: TasteNode[] = [
  {
    id: 'sicario',
    label: 'Sicario',
    kind: 'Film',
    genres: ['Action', 'Crime'],
    year: '2015',
    blurb: 'Taylor Sheridan script + Roger Deakins lensing: border cartels through an unflinching procedural lens.',
    criticPrompt: 'Review Sicario (2015) focusing on competence, moral gray zones, and cinematography.',
  },
  {
    id: 'tenet',
    label: 'Tenet',
    kind: 'Film',
    genres: ['Action', 'Mindbend'],
    year: '2020',
    blurb: 'Inverted entropy set-pieces engineered like a tactile espionage clock.',
    criticPrompt: 'Break down Christopher Nolan’s Tenet: temporal pincer mechanics, score, and rewatch value.',
  },
  {
    id: 'equalizer',
    label: 'The Equalizer',
    kind: 'Film',
    genres: ['Action', 'Crime'],
    year: '2014',
    blurb: '16-second stopwatch precision and blue-collar moral clarity.',
    criticPrompt: 'Review The Equalizer and why disciplined competence resonates with audiences.',
  },
  {
    id: 'mi-mask',
    label: 'Mission: Impossible',
    kind: 'Film',
    genres: ['Action', 'Crime'],
    year: 'Series',
    blurb: 'Analog stunt craftsmanship, masks, and impossible operational timetables.',
    criticPrompt: 'Discuss why Mission: Impossible’s practical stunt craft stands out in modern cinema.',
  },
  {
    id: 'primer',
    label: 'Primer',
    kind: 'Film',
    genres: ['Mindbend'],
    year: '2004',
    blurb: 'Dallas garage engineers stumble into nonlinear time loops on a $7,000 budget.',
    criticPrompt: 'Explore Primer (2004) as a Texas-made micro-budget sci-fi mindbend masterpiece.',
  },
  {
    id: 'ex-machina',
    label: 'Ex Machina',
    kind: 'Film',
    genres: ['Mindbend'],
    year: '2014',
    blurb: 'Isolated compound Turing test probing agency, deception, and synthetic consciousness.',
    criticPrompt: 'Review Ex Machina through the lens of modern frontier AI systems.',
  },
  {
    id: 'drive',
    label: 'Drive',
    kind: 'Film',
    genres: ['Action', 'Crime'],
    year: '2011',
    blurb: 'Precision wheelman neo-noir powered by crisp silence and neon synth.',
    criticPrompt: 'Review Drive (2011): minimalism, sound design, and American neo-noir style.',
  },
  {
    id: 'tool',
    label: 'Tool',
    kind: 'Music',
    genres: ['Mindbend'],
    year: 'Prog Metal',
    blurb: 'Polyrhythmic Fibonacci structures and architectural percussion.',
    criticPrompt: 'Analyze Tool’s rhythmic complexity and lasting influence on modern rock listeners.',
  },
  {
    id: 'incubus',
    label: 'Incubus',
    kind: 'Music',
    genres: ['Action', 'Mindbend'],
    year: 'Alt Rock',
    blurb: 'Dynamic melodic hooks paired with fluid turntable and bass grooves.',
    criticPrompt: 'Review Incubus’s catalog evolution from Morning View to S.C.I.E.N.C.E.',
  },
  {
    id: 'deftones',
    label: 'Deftones',
    kind: 'Music',
    genres: ['Crime', 'Mindbend'],
    year: 'Alt Metal',
    blurb: 'Shoegaze atmosphere colliding with heavy nocturnal riffs.',
    criticPrompt: 'Explore why Deftones’ White Pony and Koi No Yokan pair seamlessly with nocturnal cinema.',
  },
];

