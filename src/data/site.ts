export const SITE = {
  name: "Commercial Fan Repairs",
  shortName: "Commercial Fan Repairs",
  tagline: "Repairs • Replacements • Installations",
  phoneDisplay: "07517758507",
  phoneHref: "tel:07517758507",
  phoneInternational: "+447517758507",
  email: "dispatch@commercialfanrepairs.co.uk",
  coverage: "England & Wales",
  hours: "24 Hours / 7 Days — 365 Days a Year",
  url: "https://commercialfanrepairs.co.uk",
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "24-Hour Emergency Repair", href: "/emergency-repair/" },
  { label: "Extractor Fan Cleaning", href: "/extractor-fan-cleaning/" },
  { label: "Commercial Fan Repair", href: "/commercial-fan-repair/" },
  { label: "Service Areas", href: "/service-areas/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export interface BeforeAfterItem {
  id: string;
  title: string;
  subtitle: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export const BEFORE_AFTER_WORK: BeforeAfterItem[] = [
  {
    id: "boxed-centrifugal-housing",
    title: "Boxed Centrifugal Fan & Housing",
    subtitle: "TR19® Deep Degreasing",
    beforeImage: "/images/work/pair-01-before.jpg",
    beforeAlt:
      "Heavy grease build-up inside commercial boxed centrifugal extractor fan and housing before cleaning",
    afterImage: "/images/work/pair-01-after.jpg",
    afterAlt:
      "Clean degreased commercial boxed centrifugal extractor fan and metal housing after TR19 cleaning",
  },
  {
    id: "vertical-boxed-centrifugal",
    title: "Vertical Boxed Centrifugal Fan",
    subtitle: "Full Casing & Impeller Clean",
    beforeImage: "/images/work/pair-02-before.jpg",
    beforeAlt:
      "Heavily grease-coated vertical boxed centrifugal kitchen fan before deep degreasing",
    afterImage: "/images/work/pair-02-after.jpg",
    afterAlt:
      "Spotless vertical boxed centrifugal kitchen fan and impeller after deep degreasing",
  },
  {
    id: "ducted-axial-degreasing",
    title: "Heavy-Duty Ducted Axial Fan",
    subtitle: "TR19® Degreasing",
    beforeImage: "/images/work/pair-03-before.jpg",
    beforeAlt:
      "Grease-laden commercial ducted axial extractor fan before TR19 degreasing",
    afterImage: "/images/work/pair-03-after.jpg",
    afterAlt:
      "Clean commercial ducted axial extractor fan blades and casing after TR19 degreasing",
  },
  {
    id: "rooftop-case-axial-carbon",
    title: "Rooftop Case Axial Fan",
    subtitle: "Carbon Build-Up Removal",
    beforeImage: "/images/work/pair-04-before.jpg",
    beforeAlt:
      "Rooftop case axial extractor fan with heavy carbonised grease before cleaning",
    afterImage: "/images/work/pair-04-after.jpg",
    afterAlt:
      "Rooftop case axial extractor fan restored after carbon build-up removal",
  },
  {
    id: "seven-blade-axial-carbon",
    title: "7-Blade Commercial Axial Fan",
    subtitle: "Carbon & Grease Removal",
    beforeImage: "/images/work/pair-05-before.jpg",
    beforeAlt:
      "7-blade commercial axial fan encrusted with baked-on grease before cleaning",
    afterImage: "/images/work/pair-05-after.jpg",
    afterAlt:
      "7-blade commercial axial fan gleaming clean after carbon removal",
  },
  {
    id: "boxed-impeller-motor-frame",
    title: "Boxed Impeller & Motor Frame",
    subtitle: "TR19® Blade & Scroll Clean",
    beforeImage: "/images/work/pair-06-before.jpg",
    beforeAlt:
      "Boxed commercial fan impeller and motor frame coated in dark grease before cleaning",
    afterImage: "/images/work/pair-06-after.jpg",
    afterAlt:
      "Boxed commercial fan impeller and motor frame fully degreased after cleaning",
  },
  {
    id: "rooftop-six-blade-axial",
    title: "Rooftop 6-Blade Axial Fan",
    subtitle: "Rooftop Axial Degreasing",
    beforeImage: "/images/work/pair-07-before.jpg",
    beforeAlt:
      "Rooftop 6-blade axial extractor fan with burnt grease deposits before cleaning",
    afterImage: "/images/work/pair-07-after.jpg",
    afterAlt:
      "Clean rooftop 6-blade axial extractor fan after full degreasing",
  },
  {
    id: "six-blade-carbonised-impeller",
    title: "6-Blade Carbonised Impeller",
    subtitle: "Heavy Grease Degrease",
    beforeImage: "/images/work/pair-08-before.jpg",
    beforeAlt:
      "6-blade commercial fan impeller with heavy carbonised grease before degreasing",
    afterImage: "/images/work/pair-08-after.jpg",
    afterAlt:
      "6-blade commercial fan impeller stripped clean of carbonised grease",
  },
  {
    id: "wide-blade-axial-impeller",
    title: "Wide-Blade Axial Impeller",
    subtitle: "Impeller & Housing Clean",
    beforeImage: "/images/work/pair-09-before.jpg",
    beforeAlt:
      "Wide-blade axial extractor fan impeller coated in grease before cleaning",
    afterImage: "/images/work/pair-09-after.jpg",
    afterAlt:
      "Wide-blade axial extractor fan impeller clean after degreasing",
  },
  {
    id: "cased-six-blade-kitchen-fan",
    title: "Cased 6-Blade Kitchen Fan",
    subtitle: "TR19® Kitchen Extraction",
    beforeImage: "/images/work/pair-10-before.jpg",
    beforeAlt:
      "Cased 6-blade commercial kitchen fan covered in grease film before cleaning",
    afterImage: "/images/work/pair-10-after.jpg",
    afterAlt:
      "Cased 6-blade commercial kitchen fan thoroughly cleaned and bright metal restored",
  },
  {
    id: "commercial-kitchen-duct-fan",
    title: "Commercial Kitchen Duct Fan",
    subtitle: "Duct & Blade Degreasing",
    beforeImage: "/images/work/pair-11-before.jpg",
    beforeAlt:
      "Commercial kitchen duct extractor fan coated in oil and grease before cleaning",
    afterImage: "/images/work/pair-11-after.jpg",
    afterAlt:
      "Commercial kitchen duct extractor fan clean and degreased after servicing",
  },
  {
    id: "nine-blade-inline-axial",
    title: "9-Blade Inline Axial Fan",
    subtitle: "Inline Fan Degreasing",
    beforeImage: "/images/work/pair-12-before.jpg",
    beforeAlt:
      "9-blade inline axial extraction fan coated in grease before cleaning",
    afterImage: "/images/work/pair-12-after.jpg",
    afterAlt:
      "9-blade inline axial extraction fan cleaned and degreased",
  },
];

export const HERO_TRUST_BADGES = [
  {
    label: "24/7 Rapid Response",
    sublabel: "Emergency Breakdown Line",
  },
  {
    label: "Engineers Across England & Wales",
    sublabel: "8 Regional Mobile Hubs",
  },
  {
    label: "TR19® Standards Compliant",
    sublabel: "Grease Hygiene & Air Safety",
  },
  {
    label: "Fully Insured",
    sublabel: "£5M Commercial Liability",
  },
];

export interface KeyFeatureMetric {
  id: "emergency" | "coverage" | "replacements" | "specialists";
  headline: string;
  headlineSecondLine?: string;
  accent: "red" | "blue" | "white";
  dotColor: "red" | "blue";
  title: string;
  description: string;
}

export const KEY_METRICS: KeyFeatureMetric[] = [
  {
    id: "emergency",
    headline: "24/7",
    accent: "red",
    dotColor: "red",
    title: "Emergency Fan Repairs",
    description:
      "Rapid response for commercial extractor fan breakdowns and urgent ventilation failures.",
  },
  {
    id: "coverage",
    headline: "UK-WIDE",
    accent: "white",
    dotColor: "blue",
    title: "Nationwide Coverage",
    description:
      "Experienced engineers covering England and Wales, delivering on-site support.",
  },
  {
    id: "replacements",
    headline: "FAST",
    headlineSecondLine: "REPLACEMENTS",
    accent: "blue",
    dotColor: "blue",
    title: "Rapid Fan Replacement",
    description:
      "Minimal downtime with professional commercial extractor fan replacement and installation.",
  },
  {
    id: "specialists",
    headline: "ALL TYPES",
    accent: "white",
    dotColor: "blue",
    title: "Commercial Fan Specialists",
    description:
      "Centrifugal, axial, inline, rooftop and industrial extraction fans.",
  },
];

export interface CoreService {
  id: string;
  title: string;
  badge: string;
  badgeVariant: "red" | "blue";
  image: string;
  imageAlt: string;
  imagePosition?: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  ctaType: "call" | "quote";
  quoteServiceValue: string;
  quoteUrgencyValue: string;
  href: string;
  metrics: { label: string; value: string };
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "emergency-repair",
    title: "24-Hour Emergency Extractor Fan Repair",
    badge: "24/7",
    badgeVariant: "red",
    image: "/images/emergency-fan-repair.jpg",
    imagePosition: "object-[50%_48%]",
    imageAlt:
      "Engineer on ladder servicing an external commercial kitchen extraction fan and ductwork",
    summary:
      "Immediate breakdown dispatch when your kitchen extraction fails or trips your gas interlock. Fast fault-finding and same-visit repairs from van-stocked spares.",
    bullets: [
      "Motor failure",
      "Electrical faults",
      "Tripping",
      "Excessive noise",
      "Fan breakdown",
    ],
    ctaLabel: "Call Emergency Dispatch",
    ctaType: "call",
    quoteServiceValue: "24-Hour Emergency Extractor Fan Repair",
    quoteUrgencyValue: "Emergency — Immediate Dispatch Needed",
    href: "/emergency-repair/",
    metrics: { label: "Dispatch Desk", value: "Open 24/7/365" },
  },
  {
    id: "fan-cleaning",
    title: "Commercial Extractor Fan Cleaning",
    badge: "Grease Hygiene & TR19®",
    badgeVariant: "blue",
    image: "/images/extractor-fan-cleaning.jpg",
    imagePosition: "object-[50%_45%]",
    imageAlt:
      "Freshly degreased spotless 6-blade commercial axial extractor fan after TR19 cleaning",
    summary:
      "Deep mechanical and chemical degreasing of fan impellers, scrolls, and housings to eliminate fire hazards, restore suction, and satisfy commercial insurers.",
    bullets: [
      "Fan blade & housing degreasing",
      "Motor inspection",
      "Airflow optimization",
      "Certification support",
    ],
    ctaLabel: "Book Fan Cleaning",
    ctaType: "quote",
    quoteServiceValue: "Commercial Extractor Fan Cleaning (TR19®)",
    quoteUrgencyValue: "Planned — Schedule Within 7 Days",
    href: "/extractor-fan-cleaning/",
    metrics: { label: "Compliance Standard", value: "TR19® Aligned" },
  },
  {
    id: "fan-repair-replacements",
    title: "Commercial Fan Repair & Replacements",
    badge: "Diagnosis & Upgrades",
    badgeVariant: "blue",
    image: "/images/fan-repair-replacement.jpg",
    imagePosition: "object-center",
    imageAlt:
      "Old grease-encrusted commercial extractor fan alongside a brand-new replacement axial fan unit",
    summary:
      "Precision mechanical overhauls, bearing and speed-controller repairs, and accurately sized like-for-like or upgraded commercial fan installations.",
    bullets: [
      "Bearing replacements",
      "Speed controller issues",
      "Motor repairs",
      "Replacement installations",
    ],
    ctaLabel: "Request Repair Quote",
    ctaType: "quote",
    quoteServiceValue: "Commercial Fan Repair & Replacement",
    quoteUrgencyValue: "Urgent — Within 24–48 Hours",
    href: "/commercial-fan-repair/",
    metrics: { label: "System Support", value: "1-Phase & 3-Phase" },
  },
];

export const FAN_MANUFACTURERS = [
  "Helios",
  "Systemair",
  "S&P",
  "Elta Fans",
  "ruck Air Movement",
  "Woods Air Movement",
  "Ventorn",
];

export interface CaseStudy {
  id: string;
  location: string;
  region: string;
  venue: string;
  serviceTag: string;
  tagVariant: "red" | "blue";
  title: string;
  challenge: string;
  solution: string;
  result: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "soho-restaurant-breakdown",
    location: "Soho, Central London",
    region: "London",
    venue: "140-Cover Charcoal Grill Restaurant",
    serviceTag: "24/7 Emergency Breakdown",
    tagVariant: "red",
    title: "Midnight Three-Phase Motor Burnout & Same-Night Restoration",
    challenge:
      "Rooftop boxed centrifugal fan tripped the main kitchen RCD during Friday evening service, triggering the gas interlock and halting all cooking.",
    solution:
      "Our London breakdown engineer diagnosed winding insulation failure caused by grease ingress, isolated the supply, installed a matched high-temperature replacement motor, and recalibrated the inverter drive overnight.",
    result:
      "Full extraction restored prior to Saturday lunch prep — zero weekend covers lost.",
    image: "/images/hero-engineer.jpg",
    imageAlt: "Engineer diagnosing commercial rooftop extractor fan in London",
  },
  {
    id: "birmingham-hotel-tr19",
    location: "Birmingham City Centre",
    region: "West Midlands",
    venue: "4-Star Hotel Banqueting Kitchen",
    serviceTag: "TR19® Fan Cleaning",
    tagVariant: "blue",
    title: "Overnight TR19® Impeller Degreasing & Insurance Sign-Off",
    challenge:
      "Annual buildings insurance renewal flagged heavy carbonised grease build-up inside the main kitchen extraction fan casing alongside noticeable vibration.",
    solution:
      "Completed an out-of-hours deep chemical and mechanical degrease of the backward-curved impeller and scroll housing, checked motor bearings, verified airflow velocity, and issued before/after photographic compliance reports.",
    result:
      "Restored 38% lost airflow, eliminated vibration, and secured immediate insurer approval.",
    image: "/images/tr19-cleaning.jpg",
    imageAlt: "Freshly degreased stainless steel commercial fan impeller",
  },
  {
    id: "manchester-rooftop-upgrade",
    location: "Deansgate, Manchester",
    region: "North West",
    venue: "Busy Multi-Brand Commercial Kitchen",
    serviceTag: "Replacement & Upgrade",
    tagVariant: "blue",
    title: "Acoustic Boxed Fan Replacement & Speed Controller Upgrade",
    challenge:
      "Ageing axial extract fan suffered seized shaft bearings and repeated neighbour noise complaints due to harsh resonance across the roof slab.",
    solution:
      "Decommissioned the failed assembly, engineered and fitted a double-skinned acoustic boxed centrifugal fan on neoprene anti-vibration mounts with a new IP65 rotary isolator and variable speed controller.",
    result:
      "Quiet, high-static-pressure extraction compliant with local environmental noise limits.",
    image: "/images/boxed-fan-replacement.jpg",
    imagePosition: "object-[50%_38%]",
    imageAlt:
      "Engineer installing a brand-new commercial boxed centrifugal extractor fan unit and ductwork",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  venue: string;
  location: string;
  service: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Our canopy fan tripped out at 7pm on a Friday and the gas interlock shut the kitchen down. Commercial Fan Repairs had an engineer on our roof within hours, replaced the burnt speed controller and motor capacitor from van stock, and saved our entire weekend service.",
    author: "Daniel Hargreaves",
    role: "Operations Manager",
    venue: "Harbour & Coal Kitchen",
    location: "London",
    service: "24/7 Emergency Repair",
  },
  {
    quote:
      "They cleaned our main extraction fan box overnight while the kitchen was closed. The before-and-after photos were night and day — suction across the wok range improved immediately and our insurer signed off our TR19® requirement the next morning.",
    author: "Priya Deshmukh",
    role: "General Manager",
    venue: "The Crown Spice & Grill",
    location: "Birmingham",
    service: "TR19® Fan Cleaning",
  },
  {
    quote:
      "Other contractors immediately quoted thousands for a brand-new roof unit. Their engineer diagnosed worn shaft bearings and an unbalanced grease-laden impeller, overhauled the bearings and degreased the blades for a fraction of the cost. Honest engineering.",
    author: "Gareth Pritchard",
    role: "Head Chef & Owner",
    venue: "Bayview Bistro & Hotel",
    location: "Cardiff, Wales",
    service: "Bearing & Motor Repair",
  },
  {
    quote:
      "We manage six commercial kitchens across Manchester and Leeds and use Commercial Fan Repairs for both planned TR19® fan cleans and emergency breakdowns. Always clear pricing, tidy engineers, and proper paperwork.",
    author: "Marcus Lindon",
    role: "Facilities Director",
    venue: "Northern Hospitality Group",
    location: "Manchester & Yorkshire",
    service: "Multi-Site Maintenance",
  },
];

export interface ServiceRegion {
  id: string;
  name: string;
  postcodes: string;
  corridors: string;
  hubs: string[];
  coverageNote: string;
  responseNote: string;
  mapX: number;
  mapY: number;
}

export const SERVICE_REGIONS: ServiceRegion[] = [
  {
    id: "london",
    name: "London",
    postcodes: "EC, WC, W, SW, SE, E, N, NW, CR, HA, UB, TW, KT, EN, IG, RM",
    corridors: "M25, A406 North Circular, A205 South Circular, A4, A40",
    hubs: [
      "Central London",
      "Westminster & Soho",
      "Canary Wharf",
      "Croydon",
      "Stratford",
      "Wembley",
      "Kingston",
      "Camden",
    ],
    coverageNote:
      "Dedicated 24/7 engineers covering all 32 Greater London boroughs and the City of London, experienced with tight rooftop plant rooms, heritage restaurants, and acoustic extraction upgrades.",
    responseNote: "Priority 24/7 mobile dispatch across Inner & Outer London",
    mapX: 67,
    mapY: 79,
  },
  {
    id: "south-east",
    name: "South East",
    postcodes: "BN, RG, SO, PO, GU, OX, ME, CT, TN, RH, SL, HP, MK",
    corridors: "M25, M3, M4, M20, M23, A3, A27",
    hubs: [
      "Brighton",
      "Reading",
      "Southampton",
      "Portsmouth",
      "Guildford",
      "Oxford",
      "Maidstone",
      "Milton Keynes",
    ],
    coverageNote:
      "Complete commercial kitchen fan breakdown, TR19® degreasing, and motor repair coverage for hotels, coastal restaurants, pubs, and business park catering kitchens.",
    responseNote: "Rapid dispatch across Surrey, Kent, Sussex, Berkshire & Hampshire",
    mapX: 63,
    mapY: 88,
  },
  {
    id: "west-midlands",
    name: "West Midlands",
    postcodes: "B, CV, WV, WS, DY, WR, ST, TF, HR",
    corridors: "M5, M6, M40, M42, M54, A38",
    hubs: [
      "Birmingham",
      "Coventry",
      "Wolverhampton",
      "Solihull",
      "Walsall",
      "Dudley",
      "Worcester",
      "Stoke-on-Trent",
    ],
    coverageNote:
      "Strategic central UK engineering hub supporting high-volume restaurants, dark kitchens, takeaways, and food production units across the entire Midlands motorway network.",
    responseNote: "Fast M5 / M6 / M42 dispatch for breakdowns & TR19® cleaning",
    mapX: 48,
    mapY: 61,
  },
  {
    id: "north-west",
    name: "North West",
    postcodes: "M, L, CH, PR, BL, SK, WA, OL, WN, FY, BB, LA",
    corridors: "M6, M60, M62, M56, M61, M58",
    hubs: [
      "Manchester",
      "Liverpool",
      "Chester",
      "Preston",
      "Bolton",
      "Stockport",
      "Warrington",
      "Blackpool",
    ],
    coverageNote:
      "Commercial extraction diagnostics, bearing overhauls, speed controller replacements, and emergency fan swaps across Greater Manchester, Merseyside, Lancashire & Cheshire.",
    responseNote: "24/7 breakdown response along M6, M62 & M56 corridors",
    mapX: 45,
    mapY: 42,
  },
  {
    id: "wales",
    name: "Wales",
    postcodes: "CF, SA, NP, LL, SY, LD",
    corridors: "M4 South Wales, A470, A55 North Wales Expressway",
    hubs: [
      "Cardiff",
      "Swansea",
      "Newport",
      "Wrexham",
      "Bridgend",
      "Barry",
      "Bangor",
      "Aberystwyth",
    ],
    coverageNote:
      "Comprehensive South, Mid & North Wales coverage for hospitality venues, coastal hotels, takeaways, and public-sector commercial kitchens.",
    responseNote: "Dedicated M4 South Wales & A55 North Wales engineers",
    mapX: 29,
    mapY: 68,
  },
  {
    id: "south-west",
    name: "South West",
    postcodes: "BS, BA, EX, PL, BH, GL, SN, TA, TQ, DT, TR",
    corridors: "M4, M5, A30, A38, A303",
    hubs: [
      "Bristol",
      "Bath",
      "Exeter",
      "Plymouth",
      "Bournemouth",
      "Gloucester",
      "Swindon",
      "Cheltenham",
    ],
    coverageNote:
      "Specialist kitchen fan breakdown, speed controller diagnostics, and TR19® extraction cleaning across Bristol, Somerset, Devon, Dorset, Wiltshire & Gloucestershire.",
    responseNote: "M4 & M5 commercial engineering support 24 hours a day",
    mapX: 38,
    mapY: 85,
  },
  {
    id: "yorkshire",
    name: "Yorkshire",
    postcodes: "LS, S, BD, YO, HU, HD, DN, WF, HX, HG",
    corridors: "M1, M62, A1(M), M18, A64",
    hubs: [
      "Leeds",
      "Sheffield",
      "Bradford",
      "York",
      "Hull",
      "Huddersfield",
      "Doncaster",
      "Wakefield",
    ],
    coverageNote:
      "Emergency fan motor replacements, impeller balancing, and hygiene cleans for commercial kitchens throughout West, South, North & East Yorkshire.",
    responseNote: "Rapid coverage across M1, M62 & A1(M) commercial corridors",
    mapX: 59,
    mapY: 41,
  },
  {
    id: "north-east",
    name: "North East",
    postcodes: "NE, SR, DH, TS, DL",
    corridors: "A1(M), A19, A66, A69",
    hubs: [
      "Newcastle upon Tyne",
      "Sunderland",
      "Durham",
      "Middlesbrough",
      "Gateshead",
      "Darlington",
      "Stockton-on-Tees",
      "South Shields",
    ],
    coverageNote:
      "Full Tyne & Wear, County Durham, Teesside & Northumberland commercial kitchen extraction repair, TR19® cleaning, and replacement fan installations.",
    responseNote: "24-hour emergency call-out along the A1 & A19 corridors",
    mapX: 57,
    mapY: 22,
  },
];

export interface DiagnosticSymptom {
  id: string;
  symptom: string;
  severity: "CRITICAL — STOP COOKING" | "HIGH URGENCY" | "PERFORMANCE & HYGIENE";
  likelyCauses: string[];
  immediateAction: string;
  typicalFix: string;
  recommendedService: string;
}

export const FAULT_SYMPTOMS: DiagnosticSymptom[] = [
  {
    id: "tripping",
    symptom: "Fan Tripping Circuit Breaker / RCD",
    severity: "CRITICAL — STOP COOKING",
    likelyCauses: [
      "Grease ingress inside motor terminal box or winding insulation breakdown",
      "Seized rotor bearings drawing excessive locked-rotor start current",
      "Faulty inverter, run capacitor, or thermal overload trip in speed controller",
    ],
    immediateAction:
      "Isolate the fan supply at the rotary isolator and do not repeatedly reset the breaker — repeated resets can burn out the controller or motor windings.",
    typicalFix:
      "Insulation resistance test, terminal/capacitor/controller replacement, or motor swap from van stock.",
    recommendedService: "24-Hour Emergency Extractor Fan Repair",
  },
  {
    id: "stopped",
    symptom: "Extraction Stopped Completely (Gas Interlock Locked Out)",
    severity: "CRITICAL — STOP COOKING",
    likelyCauses: [
      "Failed fan motor or snapped drive belt on belt-driven centrifugal units",
      "Blown control fuse, failed speed regulator, or faulty current/pressure sensor",
      "Thermal cut-out tripped due to severe grease build-up or ambient overheating",
    ],
    immediateAction:
      "Verify the rotary isolator switch is ON without forcing or bypassing the gas interlock. Call 07517758507 for immediate engineer dispatch.",
    typicalFix:
      "Live electrical trace, drive belt/fuse/motor repair, and verified gas interlock pressure/current reset.",
    recommendedService: "24-Hour Emergency Extractor Fan Repair",
  },
  {
    id: "noise",
    symptom: "Loud Grinding, Screeching or Heavy Vibration",
    severity: "HIGH URGENCY",
    likelyCauses: [
      "Worn or dry motor/impeller shaft bearings nearing complete seizure",
      "Severe uneven carbonised grease accumulation throwing the impeller off-balance",
      "Loose fan mountings, perished anti-vibration mounts, or cracked impeller blades",
    ],
    immediateAction:
      "Avoid running the fan at full speed — an unbalanced or seizing bearing can shatter the impeller or burn out the motor within hours.",
    typicalFix:
      "High-temp sealed bearing overhaul, impeller degrease & balance, and new anti-vibration mounts.",
    recommendedService: "Commercial Fan Repair & Replacement",
  },
  {
    id: "airflow",
    symptom: "Weak Suction, Smoke in Kitchen or Heavy Grease Dripping",
    severity: "PERFORMANCE & HYGIENE",
    likelyCauses: [
      "Impeller blades heavily clogged with hardened grease drastically reducing static pressure",
      "Speed controller voltage drop or failing run capacitor slowing fan RPM",
      "Blocked discharge grille, saturated baffle filters, or 3-phase fan running in reverse",
    ],
    immediateAction:
      "Book a TR19® compliant commercial extractor fan clean combined with motor and airflow velocity testing to restore safe extraction and insurance compliance.",
    typicalFix:
      "Full TR19® impeller & housing degrease, capacitor/phase verification, and airflow certification.",
    recommendedService: "Commercial Extractor Fan Cleaning (TR19®)",
  },
  {
    id: "controller",
    symptom: "Speed Controller Stuck, Buzzing or Unresponsive",
    severity: "HIGH URGENCY",
    likelyCauses: [
      "Failed 5-step transformer tap switch, triac dimmer, or VFD inverter fault code",
      "Overheated controller enclosure mounted too close to commercial cooking heat",
      "Loose control wiring or incompatible speed regulator fitted to the fan motor",
    ],
    immediateAction:
      "Note any error code displayed on digital inverters and isolate immediately if smelling burning electrical insulation. We carry replacement controllers on van stock.",
    typicalFix:
      "Controller swap, inverter re-programming, and thermal relocation if mounted in excessive heat.",
    recommendedService: "Commercial Fan Repair & Replacement",
  },
];

export const VAN_STOCK_SPARES = [
  "Single-phase & three-phase replacement motors",
  "5-step transformer & electronic speed controllers",
  "Three-phase variable frequency drives (inverters)",
  "High-temperature sealed shaft & motor bearings",
  "Start & run motor capacitors (all µF ratings)",
  "Industrial V-belts, pulleys & drive couplings",
  "IP65 weatherproof rotary electrical isolators",
  "Anti-vibration mounts, flexible duct connectors & gaskets",
];

export const REPAIR_VS_REPLACE_MATRIX = [
  {
    factor: "Fault Type",
    repair: "Worn bearings, failed capacitor, snapped belt, speed controller or isolator fault",
    replace: "Burnt motor windings on obsolete unit, cracked impeller, or severely corroded casing",
  },
  {
    factor: "Turnaround Time",
    repair: "Often completed same-visit from van-stocked electrical & mechanical parts",
    replace: "Rapid like-for-like or upgraded boxed centrifugal unit supply & installation",
  },
  {
    factor: "Cost Efficiency",
    repair: "Lowest cost — extends existing commercial fan life by years when casing is sound",
    replace: "Best long-term ROI when fan is 8+ years old, undersized, or repeatedly breaking down",
  },
  {
    factor: "Noise & Airflow",
    repair: "Restores original factory RPM, reduces bearing noise, and rebalances impeller",
    replace: "Upgrades to double-skinned acoustic boxed unit with higher static pressure & lower dB",
  },
];

export const SECTOR_DETAILS = [
  {
    title: "Restaurants & Fine Dining",
    detail:
      "Quiet, high-efficiency extraction engineered for busy open kitchens, charcoal grills, and prime city-centre locations with strict noise rules.",
  },
  {
    title: "Takeaways & QSR Chains",
    detail:
      "Heavy grease-load TR19® fan degreasing and rapid 24/7 motor breakdown support for high-output frying, kebab, pizza, and wok kitchens.",
  },
  {
    title: "Hotels & Hospitality Groups",
    detail:
      "Scheduled overnight maintenance, multi-canopy plant room servicing, and full TR19® compliance documentation for group insurers.",
  },
  {
    title: "Pubs & Gastro Venues",
    detail:
      "Reliable kitchen canopy fan repairs, acoustic attenuation upgrades for residential neighbours, and weekend emergency cover.",
  },
  {
    title: "Dark Kitchens & Cloud Units",
    detail:
      "Multi-bay extraction servicing and rapid emergency dispatch where extraction downtime impacts multiple delivery brands simultaneously.",
  },
  {
    title: "Schools, Hospitals & Care Homes",
    detail:
      "Safeguarded, fully insured commercial kitchen fan maintenance, quiet daytime/holiday scheduling, and thorough hygiene records.",
  },
  {
    title: "Food Production & Bakeries",
    detail:
      "Continuous-duty three-phase extraction motor overhauls, inverter drives, and high-temperature steam/grease fan servicing.",
  },
  {
    title: "Contract Caterers & Stadiums",
    detail:
      "Pre-event extraction health checks, preventative bearing replacements, and priority SLA emergency engineer coverage.",
  },
];

export const SECTORS_SERVED = SECTOR_DETAILS.map((s) => s.title);

export const FAN_TYPES_SUPPORTED = [
  "Boxed Centrifugal Fans",
  "Plate Axial & Case Axial Fans",
  "Inline Duct & Mixed-Flow Fans",
  "Roof-Mounted Extraction Units",
  "Single-Phase & Three-Phase Motors",
  "Inverter & Transformer Speed Controllers",
  "Bifurcated High-Temp Fans",
  "Belt-Driven & Direct-Drive Impellers",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question:
      "How quickly can an engineer attend a 24-hour emergency extractor fan breakdown?",
    answer:
      "Our 24/7 emergency dispatch desk operates around the clock across England & Wales. When you call 07517758507, we triage the fault immediately over the phone and dispatch the nearest mobile commercial extraction engineer carrying common motors, capacitors, bearings, belts, and speed controllers to get your kitchen back in service as fast as possible.",
  },
  {
    question:
      "My extractor fan stopped and my kitchen gas interlock shut off the gas — can you help?",
    answer:
      "Yes. Commercial kitchen gas interlock systems automatically cut the gas supply when extraction airflow drops or the fan draws zero current. Fixing the underlying extractor fan fault (motor, controller, capacitor, fuse, or pressure switch issue) safely restores full extraction so your interlock resets and service resumes.",
  },
  {
    question:
      "What does TR19® compliant commercial extractor fan cleaning include?",
    answer:
      "Our TR19® aligned fan cleaning includes safe electrical isolation, opening or dismantling the fan access housing, chemical and mechanical degreasing of the impeller blades, scroll casing, and discharge section, inspection of motor seals, bearings, and mounts, airflow performance verification, and before/after photographic documentation to support your building insurance and fire safety compliance.",
  },
  {
    question:
      "Do you repair all makes and models of commercial kitchen extractor fans?",
    answer:
      "Yes. Our engineers supply, fit, and repair all major UK and European commercial extraction fans — including Helios, Systemair, S&P, Elta Fans, ruck Air Movement, Woods Air Movement, and Ventorn across boxed centrifugal, axial, inline, roof, and bifurcated units.",
  },
  {
    question:
      "What if my commercial fan motor is beyond economical repair?",
    answer:
      "If a motor has burnt windings or a severely damaged housing, we provide transparent on-site diagnostics and an upfront quote to supply and install a matching like-for-like or upgraded high-efficiency commercial replacement fan, accurately matched to your canopy airflow and static pressure requirements.",
  },
  {
    question:
      "Can you carry out extractor fan cleaning or replacements outside trading hours?",
    answer:
      "Absolutely. We routinely schedule TR19® fan cleans, bearing overhauls, and full fan replacements early in the morning or overnight once your kitchen closes so you suffer zero lost lunch or dinner covers.",
  },
];

export const EMERGENCY_FAQS: FaqItem[] = [
  {
    question: "Are you genuinely available at night, weekends, and bank holidays?",
    answer:
      "Yes — commercial kitchens trade hardest on evenings, Fridays, Saturdays, and Sundays. Our emergency line (07517758507) and mobile engineers operate 24 hours a day, 7 days a week, 365 days a year across England & Wales.",
  },
  {
    question: "Can you fix most breakdowns on the first visit?",
    answer:
      "Our vans are stocked specifically for commercial extraction breakdowns — carrying capacitors, speed controllers, belts, bearings, isolators, fuses, and common motors — allowing a high first-visit restoration rate.",
  },
  {
    question: "Will you tell me the cost before fitting major replacement parts?",
    answer:
      "Always. Once our engineer completes live electrical and mechanical fault-finding on site, we explain the root cause clearly and confirm transparent pricing before installing any major motor, inverter, or replacement fan.",
  },
];

export const CLEANING_FAQS: FaqItem[] = [
  {
    question: "Why do insurers insist on TR19® aligned extraction fan cleaning?",
    answer:
      "Commercial kitchen insurers classify accumulated kitchen grease inside fan housings and ductwork as a primary fire hazard. Without documented TR19® aligned cleaning at intervals matching your cooking volume, commercial property insurance claims can be reduced or voided.",
  },
  {
    question: "Do you provide photographic evidence and cleaning documentation?",
    answer:
      "Yes. Every commercial extractor fan clean includes before-and-after inspection photographs of the impeller and casing interior plus a service completion record detailing grease removal, motor health checks, and recommended next clean date.",
  },
  {
    question: "Can cleaning alone fix a noisy or vibrating extractor fan?",
    answer:
      "Very often, yes. Hardened carbonised grease builds unevenly on fan blades, throwing the impeller out of balance and straining the bearings. Deep degreasing restores balance — and our engineer checks the bearings during the clean to confirm whether mechanical replacement is also needed.",
  },
];

export const REPAIR_FAQS: FaqItem[] = [
  {
    question: "Should I repair my existing extractor fan or replace the whole unit?",
    answer:
      "If the fan housing and impeller are structurally sound, replacing worn bearings, a failed capacitor, drive belt, or speed controller is usually far more economical. If an ageing motor has burnt out or the unit is undersized/too loud, we quote a properly sized replacement.",
  },
  {
    question: "Do you upgrade single-phase and three-phase speed controllers?",
    answer:
      "Yes. We diagnose, repair, and upgrade 5-step transformer controllers, electronic speed regulators, and three-phase variable frequency drives (VFDs), ensuring proper thermal protection and compatibility with kitchen gas interlocks.",
  },
  {
    question: "Can you reduce noise from a loud commercial roof extractor fan?",
    answer:
      "Yes. Excessive extraction noise is typically caused by failing bearings, unbalanced greasy blades, missing anti-vibration mounts, or an uninsulated axial fan. We can overhaul the unit or upgrade it to a double-skinned acoustic boxed centrifugal fan with silencers.",
  },
];
