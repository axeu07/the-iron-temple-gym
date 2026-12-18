/**
 * ALL copy and facts for The Iron Temple site live here, so details can be edited in one file.
 * Source of truth: ../media_and_info/info/gym_profile.md (public listings + the gym's own posts).
 * Never invent facts. Anything with `confirmed: false` (or SAMPLE) renders with a visible <Tag>.
 */

export const site = {
  name: "The Iron Temple",
  shortName: "Iron Temple",
  city: "Dehradun",
  tagline: "Here We Worship Fitness",
  motto: "Building Strength, Shaping Legends",
  metaDescription:
    "The Iron Temple, Dehradun. Strength, cardio, functional training, yoga and certified trainers at Dalanwala (Balbir Road), with a second temple opening on Sahastradhara Road. Rated 4.9★ on Google. Book a free trial on WhatsApp.",
} as const;

/** A value plus whether the client has confirmed it. Unconfirmed values show a TO CONFIRM tag. */
export type Fact<T> = { value: T; confirmed: boolean; note?: string };

// ── Branches ────────────────────────────────────────────────────────────────
export type BranchId = "dalanwala" | "sahastradhara";
/** Per-day hours in IST, index 0 = Sunday. null = closed. */
export type DayHours = { open: string; close: string } | null;

export type Branch = {
  id: BranchId;
  name: string;
  short: string;
  /** open = training now; presale = building, memberships on pre-sale */
  stage: "open" | "presale";
  stageLabel: string;
  address: { line1: string; line2: string; city: string; region: string; postalCode: string };
  landmark: string;
  plusCode: string;
  geo: { lat: number; lng: number };
  phoneDisplay: string;
  phoneE164: string;
  /** WhatsApp number in wa.me format */
  whatsapp: Fact<string>;
  otherPhones?: Fact<string[]>;
  hours: DayHours[];
  hoursConfirmed: boolean;
  hoursNote: string;
  rating: { value: number; count: number; source: string };
  instagram: { handle: string; url: string };
  mapsUrl: string;
  mapsEmbed: string;
  photo: string;
  clip: string;
  blurb: string;
  features: string[];
};

const weekdays = (open: string, close: string, sunday: DayHours): DayHours[] => [sunday, ...Array.from({ length: 6 }, () => ({ open, close }))];

export const branches: Record<BranchId, Branch> = {
  dalanwala: {
    id: "dalanwala",
    name: "The Iron Temple · Dalanwala",
    short: "Dalanwala",
    stage: "open",
    stageLabel: "Open now",
    address: { line1: "2nd Floor, Shivind Tower, Balbir Rd", line2: "Near BJP Head Office, Dalanwala", city: "Dehradun", region: "Uttarakhand", postalCode: "248001" },
    landmark: "Near BJP Head Office, Balbir Road",
    plusCode: "8345+66 Dehradun",
    geo: { lat: 30.3055802, lng: 78.0581055 },
    phoneDisplay: "+91 91493 89065",
    phoneE164: "+919149389065",
    whatsapp: { value: "919149389065", confirmed: true, note: "Listed as WhatsApp on Facebook" },
    otherPhones: { value: ["+91 86302 42256"], confirmed: false, note: "Seen on an Instagram post (Nov 2026)" },
    hours: weekdays("05:00", "22:00", null),
    hoursConfirmed: true,
    hoursNote: "Mon–Sat 5:00 AM – 10:00 PM · Sunday closed",
    rating: { value: 4.9, count: 193, source: "Google" },
    instagram: { handle: "@theirontemple_dalanwala", url: "https://www.instagram.com/theirontemple_dalanwala/" },
    mapsUrl: "https://www.google.com/maps?cid=17593350411918833832",
    mapsEmbed: "https://www.google.com/maps?q=The+Iron+Temple,+Shivind+Tower,+Balbir+Rd,+Dalanwala,+Dehradun&output=embed",
    photo: "floor-main",
    clip: "zone-strength",
    blurb: "The original temple, on the second floor of Shivind Tower: racks, plate-loaded machines, a turf lane, a cardio deck and a wood-floored studio.",
    features: ["Strength floor", "Free weights", "Cardio deck", "Turf & functional", "Yoga studio", "Personal training"],
  },
  sahastradhara: {
    id: "sahastradhara",
    name: "The Iron Temple · Sahastradhara Road",
    short: "Sahastradhara Rd",
    stage: "presale",
    stageLabel: "Pre-sale live",
    address: { line1: "IB Tower, near Indian Overseas Bank", line2: "Sahastradhara Road, Rishi Nagar", city: "Dehradun", region: "Uttarakhand", postalCode: "248001" },
    landmark: "Near Indian Overseas Bank, Sahastradhara Road",
    plusCode: "83M8+7F Dehradun",
    geo: { lat: 30.3331693, lng: 78.0661994 },
    phoneDisplay: "+91 63955 19064",
    phoneE164: "+916395519064",
    whatsapp: { value: "916395519064", confirmed: false, note: "Google listing number; confirm it is on WhatsApp" },
    // Google currently lists 11 AM – 8 PM every day (likely pre-sale enquiry hours).
    hours: Array.from({ length: 7 }, () => ({ open: "11:00", close: "20:00" })),
    hoursConfirmed: false,
    hoursNote: "Pre-sale desk 11:00 AM – 8:00 PM daily · gym hours after launch to be announced",
    rating: { value: 5.0, count: 1, source: "Google" },
    instagram: { handle: "@theirontemple_sahastradhara_rd", url: "https://www.instagram.com/theirontemple_sahastradhara_rd/" },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Iron+Temple+Gym+Sahastradhara+Rd+IB+Tower+Dehradun",
    mapsEmbed: "https://www.google.com/maps?q=The+Iron+Temple+Gym+Sahastradhara+Rd,+IB+Tower,+Dehradun&output=embed",
    photo: "st-tower-portrait",
    clip: "st-tower",
    blurb: "The second temple is rising in IB Tower. Premium equipment, a dedicated strength floor, a HYROX zone, Zumba, Bhangra and yoga. Founding memberships are on pre-sale now.",
    features: ["Premium equipment", "Strength & conditioning", "HYROX zone", "Zumba & Bhangra", "Yoga sessions", "Certified trainers"],
  },
};
export const branchList = [branches.dalanwala, branches.sahastradhara];
export const DEFAULT_BRANCH: BranchId = "dalanwala";

export const email = { value: "theirontemple07@gmail.com", confirmed: true, note: "From the Facebook page" } as Fact<string>;
export const socials = {
  facebook: { label: "Facebook", handle: "@theirontemple07", url: "https://www.facebook.com/theirontemple07/" },
} as const;

export const waLink = (number: string, text?: string) => `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telLink = (b: Branch) => `tel:${b.phoneE164}`;
export const fullAddress = (b: Branch) => `${b.address.line1}, ${b.address.line2}, ${b.address.city}, ${b.address.region} ${b.address.postalCode}`;

// ── Sections: id, Roman numeral, temple name, plain-English label ────────────
export const sections = [
  { id: "top", index: "I", temple: "The Gates", label: "Welcome" },
  { id: "creed", index: "II", temple: "The Creed", label: "What we stand for" },
  { id: "temples", index: "III", temple: "Two Temples", label: "Our branches" },
  { id: "sanctum", index: "IV", temple: "The Sanctum", label: "Training zones" },
  { id: "rituals", index: "V", temple: "The Rituals", label: "Programs & timetable" },
  { id: "forge", index: "VI", temple: "The Forge", label: "Strength tools" },
  { id: "guardians", index: "VII", temple: "The Guardians", label: "Trainers & reels" },
  { id: "testament", index: "VIII", temple: "The Testament", label: "Reviews" },
  { id: "legacy", index: "IX", temple: "The Legacy", label: "Founding members" },
  { id: "offering", index: "X", temple: "The Offering", label: "Membership" },
  { id: "relics", index: "XI", temple: "The Relics", label: "Gallery" },
  { id: "oath", index: "XII", temple: "The Oath", label: "Free trial" },
  { id: "faq", index: "XIII", temple: "Questions", label: "FAQ" },
  { id: "visit", index: "XIV", temple: "Find the Temple", label: "Visit us" },
] as const;
export type SectionId = (typeof sections)[number]["id"];
export const sectionById = (id: SectionId) => sections.find((s) => s.id === id)!;

export const nav = {
  links: [
    { label: "Temples", href: "#temples" },
    { label: "Sanctum", href: "#sanctum" },
    { label: "Rituals", href: "#rituals" },
    { label: "Forge", href: "#forge" },
    { label: "Reviews", href: "#testament" },
    { label: "Founders", href: "#legacy" },
    { label: "Plans", href: "#offering" },
    { label: "Visit", href: "#visit" },
  ],
  cta: { label: "Free trial", href: "#oath" },
} as const;

// ── I The Gates ─────────────────────────────────────────────────────────────
export const hero = {
  kicker: "Dehradun · Dalanwala · Sahastradhara Road",
  headline: ["Here we", "worship", "fitness"],
  sub: "Strength, cardio, functional training and yoga, coached by certified trainers. Rated 4.9★ by 193 members on Google.",
  pillars: [
    { clip: "pillar-squat", label: "Squat" },
    { clip: "pillar-press", label: "Press" },
    { clip: "pillar-wall", label: "Core" },
  ],
  ctaPrimary: { label: "Claim a free trial", href: "#oath" },
  ctaSecondary: { label: "Founding member pre-sale", href: "#legacy" },
} as const;

// ── II The Creed (lines from the gym's own posts) ───────────────────────────
export const creed = {
  heading: "No cheat codes.",
  lines: [
    { a: "No cheat codes.", b: "Just hard work." },
    { a: "No shortcuts.", b: "Just discipline." },
    { a: "Real strength.", b: "Real transformation." },
  ],
  source: "From our own wall: “Choose your path. Build your legacy.”",
  vows: [
    { title: "Build strength", line: "Progressive training on proper iron: racks, plates, machines and free weights.", icon: "dumbbell" },
    { title: "Improve fitness", line: "Cardio, functional work on the turf and yoga to move better.", icon: "heart" },
    { title: "Stay disciplined", line: "Certified trainers who check your form and keep you showing up.", icon: "target" },
    { title: "Become a better you", line: "A community that pushes you forward. Stronger together.", icon: "rise" },
  ],
} as const;

export const bands = {
  a: ["Strength", "Cardio", "Functional", "Yoga", "HYROX", "Zumba", "Bhangra", "Personal training"],
  b: ["Here we worship fitness", "Building strength", "Shaping legends", "Stronger together"],
} as const;

// ── IV The Sanctum: training zones (Dalanwala, plus what's coming) ───────────
export type Zone = { id: string; name: string; line: string; photo?: string; clip?: string; tags: string[]; branch: BranchId | "both" };
export const sanctum = {
  heading: "Inside the Sanctum.",
  sub: "Every zone of the Dalanwala temple, in photos members and the gym have shared. Drag or scroll to walk the floor.",
  zones: [
    { id: "strength", name: "The Strength Floor", line: "Power racks, Smith and plate-loaded machines, benches and a full plate line under the hexagon lights.", clip: "zone-strength", photo: "racks-red", tags: ["Racks", "Barbells", "Plate-loaded"], branch: "both" },
    { id: "free", name: "Free Weights", line: "Dumbbell rows along the mirror wall, adjustable benches and bumper plates.", clip: "zone-free", photo: "dumbbells-red", tags: ["Dumbbells", "Benches"], branch: "both" },
    { id: "cable", name: "Cables & Machines", line: "Cable towers, crossovers, leg press and selectorised stations for every muscle group.", clip: "zone-cable", photo: "cable", tags: ["Cable crossover", "Leg press"], branch: "both" },
    { id: "turf", name: "Turf & Functional", line: "A turf lane with battle ropes, slam balls and the INVINCIBLE heavy bag.", photo: "turf-bag", clip: "zone-functional", tags: ["Battle ropes", "Heavy bag", "Turf"], branch: "both" },
    { id: "cardio", name: "Cardio Deck", line: "Treadmills and cross-trainers by the windows, plus spin bikes.", photo: "treadmills", tags: ["Treadmills", "Spin bikes", "Cross-trainer"], branch: "both" },
    { id: "studio", name: "The Studio", line: "A wood-floored studio with a mirror wall for yoga, stretching and group sessions.", photo: "studio-mirrors", tags: ["Yoga", "Stretching", "Groups"], branch: "both" },
    { id: "hyrox", name: "HYROX Zone", line: "A dedicated HYROX zone is part of the Sahastradhara Road temple.", photo: "st-tower-wide", tags: ["Coming soon", "Sahastradhara Rd"], branch: "sahastradhara" },
  ] as Zone[],
} as const;

// ── V The Rituals: programs + SAMPLE timetable ──────────────────────────────
export type ProgramKind = "strength" | "cardio" | "mind" | "dance" | "coach";
export type Program = { name: string; line: string; kind: ProgramKind; branch: BranchId | "both"; confirmed: boolean };
export const rituals = {
  heading: "Choose your ritual.",
  sub: "What you can train at The Iron Temple. Group batch times below are a sample layout until the gym shares its timetable.",
  programs: [
    { name: "Strength training", line: "Barbell, dumbbell and machine work with progression.", kind: "strength", branch: "both", confirmed: true },
    { name: "Weightlifting", line: "Technique-first lifting on proper racks and plates.", kind: "strength", branch: "both", confirmed: true },
    { name: "Cardio", line: "Treadmills, spin bikes and cross-trainers.", kind: "cardio", branch: "both", confirmed: true },
    { name: "Functional training", line: "Turf, ropes, slam balls and conditioning circuits.", kind: "cardio", branch: "both", confirmed: true },
    { name: "Yoga", line: "Mobility, breath and recovery in the studio.", kind: "mind", branch: "both", confirmed: true },
    { name: "Personal training", line: "One-to-one coaching with a customised workout plan.", kind: "coach", branch: "both", confirmed: true },
    { name: "Diet plans", line: "Nutrition guidance from the trainers to hit your targets.", kind: "coach", branch: "both", confirmed: true },
    { name: "HYROX", line: "Race-style fitness training in the HYROX zone.", kind: "cardio", branch: "sahastradhara", confirmed: true },
    { name: "Zumba & Bhangra", line: "High-energy dance cardio sessions.", kind: "dance", branch: "sahastradhara", confirmed: true },
  ] as Program[],
  // Path finder: suggestions only, built from what the gym offers.
  finder: {
    heading: "Not sure where to start?",
    sub: "Pick your goal. We'll suggest a path and pre-fill your free-trial request.",
    goals: [
      { id: "muscle", label: "Build muscle", path: "Strength floor + free weights", try: ["Strength training", "Diet plans", "Personal training"], photo: "racks-red" },
      { id: "fatloss", label: "Lose fat", path: "Cardio deck + functional circuits", try: ["Cardio", "Functional training", "Diet plans"], photo: "treadmills" },
      { id: "strong", label: "Get strong", path: "Weightlifting with a coach", try: ["Weightlifting", "Strength training", "Personal training"], photo: "plates" },
      { id: "mobile", label: "Move better", path: "Studio: yoga + stretching", try: ["Yoga", "Functional training"], photo: "group-stretch" },
      { id: "race", label: "Train for HYROX", path: "HYROX zone (Sahastradhara Rd)", try: ["HYROX", "Functional training", "Cardio"], photo: "turf-bag" },
      { id: "start", label: "First time in a gym", path: "Coach-led start, full body", try: ["Personal training", "Strength training", "Cardio"], photo: "floor-people" },
    ],
  },
} as const;

export type ClassSlot = { time: string; mins: number; name: string; kind: ProgramKind };
const dayA: ClassSlot[] = [
  { time: "06:30", mins: 45, name: "Functional circuit", kind: "cardio" },
  { time: "07:30", mins: 60, name: "Yoga", kind: "mind" },
  { time: "18:00", mins: 60, name: "Strength club", kind: "strength" },
  { time: "19:30", mins: 45, name: "Core & conditioning", kind: "cardio" },
];
const dayB: ClassSlot[] = [
  { time: "06:30", mins: 60, name: "Strength club", kind: "strength" },
  { time: "07:30", mins: 45, name: "Stretch & mobility", kind: "mind" },
  { time: "18:00", mins: 45, name: "Functional circuit", kind: "cardio" },
  { time: "19:30", mins: 60, name: "Yoga", kind: "mind" },
];
export const timetable = {
  note: "Sample timetable to show the layout. Real batch times to be confirmed by The Iron Temple.",
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const,
  schedule: [dayA, dayB, dayA, dayB, dayA, dayB] as ClassSlot[][],
};

// ── VI The Forge: calculators (pure maths, no claims) ───────────────────────
export const forge = {
  heading: "The Forge.",
  sub: "Three tools our members ask about most. Estimates only: your trainer will fine-tune them on the floor.",
  disclaimer: "Estimates for guidance, not medical advice.",
} as const;

// ── VII The Guardians: trainers + reels ─────────────────────────────────────
export const guardians = {
  heading: "Certified guardians.",
  sub: "“Trainers” is the word members mention most in our Google reviews: 79 times. Full trainer profiles are coming; until then, watch them work.",
  people: [
    { name: "Akshay Bhardwaj", handle: "@fit.byakshay", role: "Trainer", confirmed: false, reel: "reel-back" },
    { name: "Trainer", handle: "", role: "Name to confirm", confirmed: false, reel: "" },
    { name: "Trainer", handle: "", role: "Name to confirm", confirmed: false, reel: "" },
  ],
  reels: [
    { clip: "reel-back", title: "Back day + abs", by: "@fit.byakshay" },
    { clip: "reel-legs", title: "Leg day? Don't skip it", by: "@fit.byakshay" },
    { clip: "reel-chest", title: "Chest + triceps", by: "@fit.byakshay" },
    { clip: "reel-types", title: "3 types of people in the gym", by: "@fit.byakshay" },
    { clip: "reel-mot", title: "Khud se jeetne wala insaan…", by: "@fit.byakshay" },
    { clip: "reel-dhami", title: "Machine day", by: "@mr_dhami08" },
  ],
  reelsNote: "Reels from the gym's Instagram, filmed at The Iron Temple. Creator permission to confirm before launch.",
} as const;

// ── VIII The Testament: real Google reviews ─────────────────────────────────
export const testament = {
  heading: "Written by members.",
  sub: "4.9 stars from 193 Google reviews. These are their words.",
  numbers: [
    { value: "4.9", suffix: "★", label: "Google rating" },
    { value: "193", suffix: "", label: "Google reviews" },
    { value: "4.8", suffix: "★", label: "Justdial rating" },
    { value: "3", suffix: "+ yrs", label: "Forging Dalanwala" },
  ],
  /** What reviews mention most (Google's review topics, with counts) */
  topics: [
    { label: "Trainers", count: 79 },
    { label: "Clean facility", count: 6 },
    { label: "Achieving targets", count: 6 },
    { label: "Certified trainers", count: 3 },
    { label: "Diet plan", count: 3 },
    { label: "Flexible timing", count: 3 },
    { label: "Weightlifting", count: 2 },
    { label: "Customised workout", count: 2 },
  ],
  reviews: [
    { name: "Yaman Sahni", when: "a year ago", stars: 5, text: "Iron Temple Gym is the perfect place for anyone serious about fitness. The equipment is top-notch, clean, and well-maintained. Whether you're into weightlifting, cardio, or functional training, everything you need is available. The trainers are knowledgeable, supportive, and genuinely care about helping you reach your goals." },
    { name: "Vansh Gusain", when: "a year ago", stars: 5, text: "I've had a great experience at this gym! The equipment is modern and well-maintained, the facility is always clean, and the staff is friendly and helpful. There's a good variety of machines and free weights, plus plenty of space to work out." },
    { name: "Maulshri Uniyal", when: "a year ago", stars: 5, text: "This gym is well equipped with all the latest machines. The staff and trainers are very good and helpful and guide you through your workouts. They also have yoga classes. It's clean and the hygiene is also maintained. Love working out there." },
    { name: "Jaspreet Gill", when: "8 months ago", stars: 5, text: "The gym always feels like home because of such lively and wonderful trainers around. The best part is that everyone helps each other in getting better. The staff is really supportive and helpful. Indeed the bestest gym in Dehradun!" },
  ],
  googleLine: "Great place to workout, nice ambience and supportive staff.",
  source: "Google reviews, quoted as published (trimmed for length).",
} as const;

// ── IX The Legacy: Sahastradhara Road founding members ───────────────────────
export const legacy = {
  heading: ["One legacy.", "A new chapter."],
  sub: "The Iron Temple is growing. The second temple is being built in IB Tower on Sahastradhara Road, and its first members are being called Founding Members.",
  perks: [
    { title: "Special membership pricing", line: "Founders join at pre-sale rates." },
    { title: "Priority access", line: "Founders are first in line at the new temple." },
    { title: "Lifetime recognition", line: "Recognised as a founder of the second temple, for good." },
    { title: "Be part of the community", line: "Train with the people who built it with you." },
  ],
  perksNote: "Perks as listed on our Founding Member poster. Ask us for the details.",
  timeline: [
    { date: "10 Oct 2026", title: "Opening soon", line: "“The wait is almost over.”" },
    { date: "17 Oct 2026", title: "A new chapter begins", line: "The Iron Temple Gym announced on Sahastradhara Road." },
    { date: "22 Oct 2026", title: "The walls go up", line: "Construction starts in IB Tower. The countdown begins." },
    { date: "26 Oct 2026", title: "Pre-sale is live", line: "Exclusive pre-sale memberships open. Limited spots." },
    { date: "17 Dec 2026", title: "Founding members", line: "The first founders welcomed. Stronger together." },
    { date: "Soon", title: "Doors open", line: "Opening date to be announced.", upcoming: true },
  ],
  cta: "Reserve a founding spot",
  waText: "Hi! I'd like to know about the Founding Member pre-sale at The Iron Temple, Sahastradhara Road.",
} as const;

// ── X The Offering: plans ───────────────────────────────────────────────────
// Only prices seen publicly are shown, and they are marked TO CONFIRM (the offer is about a year old).
export type Plan = { id: string; name: string; price: string | null; was?: string; per: string; confirmed: boolean; note: string; featured?: boolean; branch: BranchId | "both" };
export const offering = {
  heading: "Make your offering.",
  sub: "Simple plans. Prices change with offers, so we confirm yours on WhatsApp before you pay.",
  plans: [
    { id: "joining", name: "Joining fee", price: "₹2,000", was: "₹2,500", per: "one-time", confirmed: false, note: "From a past Instagram offer.", branch: "dalanwala" },
    { id: "q", name: "3 + 1 months", price: "₹4,500", per: "4 months of training", confirmed: false, note: "From a past Instagram offer. One month free.", featured: true, branch: "dalanwala" },
    { id: "m", name: "Monthly", price: null, per: "/ month", confirmed: false, note: "Ask us for today's rate.", branch: "dalanwala" },
    { id: "pt", name: "Personal training", price: null, per: "/ month", confirmed: false, note: "Customised plan + diet guidance. Ask for rates.", branch: "both" },
    { id: "founder", name: "Founding member", price: null, per: "pre-sale", confirmed: false, note: "Special pre-sale pricing. Limited memberships.", featured: true, branch: "sahastradhara" },
    { id: "st-m", name: "Monthly", price: null, per: "/ month", confirmed: false, note: "Announced at launch.", branch: "sahastradhara" },
  ] as Plan[],
  includes: ["Full floor access", "Trainer guidance", "Locker area", "Workout plan on joining"],
  includesConfirmed: false,
} as const;

// ── XI The Relics: gallery ──────────────────────────────────────────────────
export type GalleryItem = { photo: string; alt: string; tag: "floor" | "zones" | "people" | "new" | "brand" };
export const relics = {
  heading: "The Relics.",
  sub: "Photos from members, Google Maps and our own posts.",
  filters: [
    { id: "all", label: "All" },
    { id: "floor", label: "The floor" },
    { id: "zones", label: "Zones" },
    { id: "people", label: "Members" },
    { id: "new", label: "Sahastradhara Rd" },
    { id: "brand", label: "Brand" },
  ],
  items: [
    { photo: "floor-main", alt: "The Dalanwala strength floor", tag: "floor" },
    { photo: "racks-red", alt: "Power racks and plate-loaded machines", tag: "floor" },
    { photo: "floor-hex", alt: "Hexagon light ceiling over the floor", tag: "floor" },
    { photo: "group-stretch", alt: "A group stretching session in front of the wings mural", tag: "people" },
    { photo: "turf-bag", alt: "Turf lane with the INVINCIBLE heavy bag", tag: "zones" },
    { photo: "studio-mirrors", alt: "Wood-floored studio with a mirror wall", tag: "zones" },
    { photo: "member-curls", alt: "A member curling dumbbells by the window", tag: "people" },
    { photo: "plates", alt: "Red bumper plates", tag: "floor" },
    { photo: "spin-bikes", alt: "Spin bikes", tag: "zones" },
    { photo: "floor-people", alt: "Members training at the cable stations", tag: "people" },
    { photo: "wings-mural", alt: "The Iron Temple wings mural", tag: "brand" },
    { photo: "treadmills", alt: "Treadmills by the window", tag: "zones" },
    { photo: "turf-zone", alt: "Functional turf zone with murals", tag: "zones" },
    { photo: "logo-wall", alt: "A member at The Iron Temple graffiti wall", tag: "people" },
    { photo: "floor-hex-dark", alt: "The floor at night", tag: "floor" },
    { photo: "cable", alt: "Cable tower", tag: "zones" },
    { photo: "studio-event", alt: "The studio dressed for a celebration", tag: "people" },
    { photo: "st-tower-portrait", alt: "IB Tower with the coming-soon banners", tag: "new" },
    { photo: "st-tent", alt: "The Iron Temple pre-sale tent", tag: "new" },
    { photo: "st-founding-2", alt: "Founding Member poster", tag: "new" },
    { photo: "gta-poster", alt: "We follow a different path poster", tag: "brand" },
    { photo: "dumbbells-red", alt: "Dumbbells under red light", tag: "floor" },
    { photo: "cross-trainer", alt: "Cross-trainer by the window", tag: "zones" },
    { photo: "turf-bag-2", alt: "Battle ropes and slam balls on the turf", tag: "zones" },
  ] as GalleryItem[],
} as const;

// ── XII The Oath: book a free trial ─────────────────────────────────────────
export const oath = {
  heading: "Take the oath.",
  sub: "Pick a temple and a time. We'll confirm your free trial on WhatsApp.",
  trialConfirmed: false,
  interests: ["Free trial", "Membership", "Personal training", "Founding member pre-sale", "Diet plan"] as const,
  slots: ["Early morning (5–8 AM)", "Morning (8–11 AM)", "Afternoon (12–4 PM)", "Evening (5–8 PM)", "Late (8–10 PM)"] as const,
  pledge: "I will show up.",
} as const;

// ── XIII FAQ ────────────────────────────────────────────────────────────────
export const faq = {
  heading: "Questions at the gate.",
  items: [
    { q: "What are the timings?", a: "Dalanwala is open Monday to Saturday, 5:00 AM to 10:00 PM, and closed on Sunday. The Sahastradhara Road pre-sale desk is open 11:00 AM to 8:00 PM; gym hours will be announced at launch.", confirmed: true },
    { q: "Can I try before I join?", a: "Yes, send us a free-trial request below or on WhatsApp and we'll set a time. (Trial policy to be confirmed by the gym.)", confirmed: false },
    { q: "Do you have certified trainers?", a: "Yes. Members mention our trainers more than anything else in their reviews, and certified trainers are part of both temples.", confirmed: true },
    { q: "Do you help with diet?", a: "Yes, trainers give diet plans and customised workouts. Members mention diet plans in their reviews.", confirmed: true },
    { q: "Is there yoga?", a: "Yes. Yoga and stretching happen in the wood-floored studio at Dalanwala, and yoga sessions are planned at Sahastradhara Road.", confirmed: true },
    { q: "What is the Founding Member pre-sale?", a: "Early memberships for the new Sahastradhara Road temple, with special pricing, priority access and lifetime recognition. Message us to reserve.", confirmed: true },
    { q: "Where exactly is the Dalanwala gym?", a: "2nd Floor, Shivind Tower, Balbir Road, near the BJP Head Office, Dalanwala, Dehradun 248001.", confirmed: true },
    { q: "Is there parking?", a: "Parking details to be confirmed by the gym.", confirmed: false },
  ],
} as const;

// ── XIV Visit + footer ──────────────────────────────────────────────────────
export const visit = {
  heading: "Find the temple.",
  sub: "Two addresses in Dehradun. Tap a map to load it.",
  mapButton: "Load the map",
  mapNote: "Loads Google Maps",
} as const;

export const footer = {
  line: "Here we worship fitness.",
  since: "Forging Dehradun since about 2022",
  sinceConfirmed: false,
} as const;
