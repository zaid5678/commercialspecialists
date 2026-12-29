export const SITE = {
  name: "Commercial Fan Specialists",
  shortName: "Commercial Fan Specialists",
  tagline: "Repairs • Replacements • Installations",
  phoneDisplay: "07517 758507",
  phoneHref: "tel:07517758507",
  phoneInternational: "+44 7517 758507",
  email: "dispatch@commercialfanspecialists.co.uk",
  coverage: "England & Wales",
  hours: "24 Hours / 7 Days — Emergency & Planned Works",
  url: "https://commercialfanspecialists.co.uk",
};

export interface NavItem {
  label: string;
  shortLabel?: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "24-Hour Emergency Repair",
    shortLabel: "24/7 Emergency",
    href: "/emergency-repair/",
  },
  {
    label: "Extractor Fan Cleaning",
    shortLabel: "Fan Cleaning",
    href: "/extractor-fan-cleaning/",
  },
  {
    label: "Commercial Fan Repair",
    shortLabel: "Fan Repair",
    href: "/commercial-fan-repair/",
  },
  { label: "Service Areas", href: "/service-areas/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const HERO_TRUST_BADGES = [
  {
    label: "24/7 Rapid Response",
    sublabel: "Emergency Dispatch Line",
  },
  {
    label: "Engineers Across England & Wales",
    sublabel: "Regional Mobile Fleet",
  },
  {
    label: "TR19® Standards Compliant",
    sublabel: "Grease Hygiene & Air Safety",
  },
  {
    label: "Fully Insured",
    sublabel: "Commercial Kitchen Certified",
  },
];

export interface CoreService {
  id: string;
  title: string;
  badge: string;
  badgeVariant: "electric" | "steel";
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
    badgeVariant: "electric",
    summary:
      "Immediate breakdown dispatch for commercial kitchens unable to trade safely due to canopy or extraction failure. Rapid fault-finding and same-visit repairs wherever possible.",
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
    badgeVariant: "steel",
    summary:
      "Specialist deep degreasing of commercial extractor fan housings, impellers, and access sections to restore airflow, cut fire risk, and support building insurance compliance.",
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
    badgeVariant: "steel",
    summary:
      "Precision mechanical and electrical repairs, component rebuilds, and like-for-like or upgraded fan installations across single-phase and three-phase commercial systems.",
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

export interface ServiceRegion {
  id: string;
  name: string;
  hubs: string[];
  coverageNote: string;
  responseNote: string;
  /** Percentage coordinates on England & Wales map */
  mapX: number;
  mapY: number;
}

export const SERVICE_REGIONS: ServiceRegion[] = [
  {
    id: "london",
    name: "London",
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
      "Dedicated 24/7 engineers covering all Greater London boroughs inside the M25, including high-density restaurant districts and rooftop plant installations.",
    responseNote: "Priority 24/7 mobile dispatch across Inner & Outer London",
    mapX: 67,
    mapY: 79,
  },
  {
    id: "south-east",
    name: "South East",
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
      "Full M25, M3, M4, and M20 corridor engineering coverage for hotels, coastal restaurants, pubs, and commercial catering facilities.",
    responseNote: "Rapid dispatch across Surrey, Kent, Sussex, Berkshire & Hampshire",
    mapX: 64,
    mapY: 87,
  },
  {
    id: "west-midlands",
    name: "West Midlands",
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
      "Strategic central UK engineering base supporting restaurants, dark kitchens, takeaways, and production bakeries across the Midlands motorway network.",
    responseNote: "Fast M5 / M6 / M42 dispatch for breakdown & TR19® cleaning",
    mapX: 48,
    mapY: 62,
  },
  {
    id: "north-west",
    name: "North West",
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
      "Commercial extraction diagnostics, bearing overhauls, and emergency fan replacements across Greater Manchester, Merseyside, Lancashire & Cheshire.",
    responseNote: "24/7 breakdown response along M6, M62 & M56 corridors",
    mapX: 45,
    mapY: 42,
  },
  {
    id: "wales",
    name: "Wales",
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
      "Comprehensive South, Mid & North Wales coverage for hospitality venues, hotels, coastal takeaways, and institutional commercial kitchens.",
    responseNote: "Dedicated M4 South Wales & North Wales commercial engineers",
    mapX: 30,
    mapY: 68,
  },
  {
    id: "south-west",
    name: "South West",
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
      "Specialist kitchen fan breakdown, speed controller diagnostics, and TR19® extraction cleaning across Bristol, Somerset, Devon, Dorset & Gloucestershire.",
    responseNote: "M4 & M5 commercial engineering support 24 hours a day",
    mapX: 39,
    mapY: 85,
  },
  {
    id: "yorkshire",
    name: "Yorkshire",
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
    mapX: 58,
    mapY: 41,
  },
  {
    id: "north-east",
    name: "North East",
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
      "Full Tyne & Wear, County Durham, Teesside & Northumberland commercial kitchen extraction repair, TR19® cleaning, and new unit installation.",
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
      "Faulty inverter, capacitor, or thermal overload trip in speed controller",
    ],
    immediateAction:
      "Isolate the fan supply at the rotary isolator and do not repeatedly reset the breaker — repeated resets can burn out the controller or motor windings.",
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
      "Verify isolator switch is ON without forcing the gas interlock bypass. Call our 24/7 dispatch line for immediate engineer diagnostics.",
    recommendedService: "24-Hour Emergency Extractor Fan Repair",
  },
  {
    id: "noise",
    symptom: "Loud Grinding, Screeching or Heavy Vibration",
    severity: "HIGH URGENCY",
    likelyCauses: [
      "Worn or dry motor/impeller shaft bearings nearing complete seizure",
      "Severe uneven carbonised grease accumulation throwing the impeller off-balance",
      "Loose fan mountings, torn anti-vibration mounts, or cracked impeller blades",
    ],
    immediateAction:
      "Avoid running the fan at full speed — an unbalanced or seizing bearing can shatter the impeller or burn out the motor within hours.",
    recommendedService: "Commercial Fan Repair & Replacement",
  },
  {
    id: "airflow",
    symptom: "Weak Suction, Smoke in Kitchen or Heavy Grease Dripping",
    severity: "PERFORMANCE & HYGIENE",
    likelyCauses: [
      "Impeller blades heavily clogged with hardened grease drastically reducing static pressure",
      "Speed controller voltage drop or failing run capacitor slowing fan RPM",
      "Blocked ductwork, saturated baffle filters, or fan running in reverse phase",
    ],
    immediateAction:
      "Book a TR19® compliant commercial extractor fan clean combined with motor and airflow testing to restore safe extraction and insurance compliance.",
    recommendedService: "Commercial Extractor Fan Cleaning (TR19®)",
  },
  {
    id: "controller",
    symptom: "Speed Controller Stuck, Buzzing or Unresponsive",
    severity: "HIGH URGENCY",
    likelyCauses: [
      "Failed transformer tap switch, triac dimmer, or inverter fault code",
      "Overheated controller enclosure mounted too close to cooking heat",
      "Loose control wiring or incompatible speed regulator fitted to the fan motor",
    ],
    immediateAction:
      "Note any error code displayed on digital inverters and isolate if smelling burning electrical insulation. We carry replacement controllers on van stock.",
    recommendedService: "Commercial Fan Repair & Replacement",
  },
];

export const SECTORS_SERVED = [
  "Restaurants & Fine Dining",
  "Commercial Kitchens",
  "Hotels & Hospitality Groups",
  "Takeaways & QSR Chains",
  "Pubs & Gastro Venues",
  "Dark Kitchens & Catering Units",
  "Schools, Hospitals & Care Homes",
  "Food Production & Bakeries",
];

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
      "Our 24/7 emergency dispatch desk operates around the clock across England & Wales. When you call 07517 758507, we triage the fault immediately over the phone and dispatch the nearest mobile commercial extraction engineer carrying common motors, capacitors, bearings, belts, and speed controllers to get your kitchen back in service as fast as possible.",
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
      "Our TR19® aligned fan cleaning includes safe electrical isolation, opening or dismantling the fan access housing, chemical and mechanical degreasing of the impeller blades, scroll casing, and discharge section, inspection of motor seals, bearings, and mounts, airflow performance verification, and post-clean documentation to support your building insurance and fire safety compliance.",
  },
  {
    question:
      "Do you repair all makes and models of commercial kitchen extractor fans?",
    answer:
      "Yes. Our engineers work on all major UK and European commercial extraction fans — including boxed centrifugal fans, axial fans, inline units, roof extractors, bifurcated fans, and both single-phase and three-phase motors with transformer or inverter speed controllers.",
  },
  {
    question:
      "What if my commercial fan motor is beyond economical repair?",
    answer:
      "If a motor has burnt windings or a severely damaged housing, we provide transparent on-site diagnostics and can supply and install a matching like-for-like or upgraded high-efficiency commercial replacement fan, correctly matched to your canopy airflow and static pressure requirements.",
  },
];
