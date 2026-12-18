/**
 * Option 2 ("Four Pillars") copy, in the shapes the ported IKIGAI Direction A components expect.
 * Every fact is pulled from the one source of truth, @/lib/content (The Iron Temple), so the three
 * design options can never disagree. Never invent facts: anything unconfirmed renders a visible <Tag>.
 * Hindi (Devanagari) accents replace the original Japanese ones; they always sit beside English.
 */
import * as it from "@/lib/content";
import { branches, branchList, type Branch, type BranchId } from "@/lib/content";

export type { Branch, BranchId };
export { branches, branchList };

export const site = {
  name: it.site.name,
  shortName: it.site.shortName,
  city: it.site.city,
  tagline: it.site.tagline,
  motto: it.site.motto,
  metaDescription: it.site.metaDescription,
  meaning: "लौह मंदिर (lauh mandir) is Hindi for “the iron temple”.",
} as const;

export type Fact<T> = it.Fact<T>;

const home = branches.dalanwala;
const second = branches.sahastradhara;

/** The open branch is the default contact everywhere a single number is needed. */
export const contact = {
  phoneDisplay: home.phoneDisplay,
  phoneE164: home.phoneE164,
  whatsapp: home.whatsapp,
  email: it.email,
  instagram: { value: home.instagram, confirmed: true } as Fact<{ handle: string; url: string }>,
  instagram2: { value: second.instagram, confirmed: true } as Fact<{ handle: string; url: string }>,
  facebook: { value: { name: it.socials.facebook.handle, url: it.socials.facebook.url }, confirmed: true } as Fact<{ name: string; url: string }>,
} as const;

/** WhatsApp link for a branch (defaults to Dalanwala, whose WhatsApp number is confirmed). */
export const waLink = (text?: string, b: Branch = home) => it.waLink(b.whatsapp.value, text);
export const telLink = (b: Branch = home) => it.telLink(b);
export const fullAddress = (b: Branch = home) => it.fullAddress(b);

// ── Pillars: the four rings of the Venn ─────────────────────────────────────
// Internal ids keep the original element effects: power = fire, joy = marigold, restore = water, tribe = script.
export type PillarId = "joy" | "power" | "tribe" | "restore";
export type MediaRef = { video?: string; photo?: string; alt?: string };
export type Pillar = { id: PillarId; word: string; circle: string; jp: string; line: string; items: string[]; media: MediaRef };

export const pillars: Pillar[] = [
  { id: "power", word: "Strength", circle: "Build it", jp: "शक्ति", line: "Proper iron: power racks, plate-loaded machines, benches and a full plate line under the hexagon lights.", items: ["Strength training", "Weightlifting", "Free weights"], media: { video: "zone-strength" } },
  { id: "joy", word: "Endurance", circle: "Push it", jp: "दम", line: "A cardio deck by the windows and a turf lane with ropes, slam balls and the heavy bag.", items: ["Cardio", "Functional", "HYROX"], media: { photo: "treadmills", alt: "Treadmills by the window at the Dalanwala temple" } },
  { id: "restore", word: "Balance", circle: "Restore it", jp: "संतुलन", line: "Yoga, mobility and stretching in the wood-floored studio with its mirror wall.", items: ["Yoga", "Stretching", "Diet plans"], media: { photo: "group-stretch", alt: "A group stretching session in front of the wings mural" } },
  { id: "tribe", word: "Community", circle: "Share it", jp: "परिवार", line: "Certified trainers and members who push each other. Stronger together.", items: ["Trainers", "Personal training", "Members"], media: { photo: "floor-people", alt: "Members training at the cable stations" } },
];
export const pillarById = (id: PillarId) => pillars.find((p) => p.id === id)!;

// ── Sections: id, number, Devanagari numeral, Hindi accent (always paired with English) ──
export const sections = [
  { id: "top", index: "01", numeral: "१", kanji: "आरंभ", romaji: "Aarambh", label: "Begin" },
  { id: "philosophy", index: "02", numeral: "२", kanji: "स्तंभ", romaji: "Stambh", label: "Four pillars, one temple" },
  { id: "programs", index: "03", numeral: "३", kanji: "साधना", romaji: "Sadhna", label: "Programs" },
  { id: "boxing", index: "04", numeral: "४", kanji: "विरासत", romaji: "Virasat", label: "The second temple" },
  { id: "sensei", index: "05", numeral: "५", kanji: "गुरु", romaji: "Guru", label: "Trainers & timetable" },
  { id: "tribe", index: "06", numeral: "६", kanji: "परिवार", romaji: "Parivaar", label: "The temple family" },
  { id: "proof", index: "07", numeral: "७", kanji: "प्रमाण", romaji: "Pramaan", label: "Reviews" },
  { id: "plans", index: "08", numeral: "८", kanji: "संकल्प", romaji: "Sankalp", label: "Membership & free trial" },
  { id: "visit", index: "09", numeral: "९", kanji: "", romaji: "", label: "Visit us" },
] as const;
export type SectionId = (typeof sections)[number]["id"];
export const sectionById = (id: SectionId) => sections.find((s) => s.id === id)!;

/** Which sections fill which ring of the progress badge. */
export const progressMap: { pillar: PillarId; from: SectionId; to: SectionId }[] = [
  { pillar: "power", from: "philosophy", to: "programs" },
  { pillar: "joy", from: "boxing", to: "boxing" },
  { pillar: "restore", from: "sensei", to: "sensei" },
  { pillar: "tribe", from: "tribe", to: "proof" },
];

export const nav = {
  links: [
    { label: "Pillars", href: "#philosophy" },
    { label: "Programs", href: "#programs" },
    { label: "Founders", href: "#boxing" },
    { label: "Trainers", href: "#sensei" },
    { label: "Plans", href: "#plans" },
    { label: "Visit", href: "#visit" },
  ],
  cta: { label: "Book free trial", href: "#book" },
} as const;

// ── 01 Hero ─────────────────────────────────────────────────────────────────
export const hero = {
  kicker: it.hero.kicker,
  headline: ["Here we worship", "Fitness"],
  tagline: it.site.tagline,
  sub: it.hero.sub,
  capsules: [
    { label: "Strength", p: "power" },
    { label: "Weightlifting", p: "power" },
    { label: "Cardio", p: "joy" },
    { label: "Functional", p: "joy" },
    { label: "Yoga", p: "restore" },
    { label: "Trainers", p: "tribe" },
  ],
  video: "pillar-squat",
  ctaPrimary: { label: "Book a free trial", href: "#book" },
  ctaWhatsApp: { label: "WhatsApp us", text: "Hi Iron Temple! I'd like to know more about joining." },
} as const;

// ── 02 Pillars ──────────────────────────────────────────────────────────────
export const philosophy = {
  heading: "Four pillars. One temple.",
  intro: "Every temple stands on pillars. Ours are the four things members come back for. Where they meet is the reason we exist.",
  centre: { word: "Temple", line: "Where all four meet. Here we worship fitness." },
  signNote: it.creed.source,
} as const;

export const bands = it.bands;

// ── 03 Programs ─────────────────────────────────────────────────────────────
const kindPillar: Record<it.ProgramKind, PillarId> = { strength: "power", cardio: "joy", mind: "restore", dance: "joy", coach: "tribe" };
const programMedia: Record<string, MediaRef> = {
  "Strength training": { video: "zone-strength" },
  Weightlifting: { photo: "plates", alt: "Red bumper plates on the strength floor" },
  Cardio: { photo: "spin-bikes", alt: "Spin bikes on the cardio deck" },
  "Functional training": { video: "zone-functional" },
  Yoga: { photo: "studio-mirrors", alt: "The wood-floored studio with its mirror wall" },
  "Personal training": { photo: "member-curls", alt: "A member curling dumbbells by the window" },
  "Diet plans": { photo: "dumbbells-red", alt: "Dumbbells under red light" },
  HYROX: { photo: "turf-bag-2", alt: "Battle ropes and slam balls on the turf" },
  "Zumba & Bhangra": { photo: "studio-event", alt: "The studio dressed for a celebration" },
};
const programHindi: Record<string, string> = {
  "Strength training": "बल",
  Weightlifting: "भार",
  Cardio: "दम",
  "Functional training": "गति",
  Yoga: "योग",
  "Personal training": "गुरु",
  "Diet plans": "आहार",
  HYROX: "दौड़",
  "Zumba & Bhangra": "नृत्य",
};
export const programs = {
  heading: "Choose your ritual.",
  sub: "Nine ways to train across the two temples. HYROX and Zumba & Bhangra are part of the new Sahastradhara Road temple.",
  list: it.rituals.programs.map((p) => ({
    name: p.name,
    jp: programHindi[p.name] ?? "",
    line: p.branch === "sahastradhara" ? `${p.line} Sahastradhara Road.` : p.line,
    pillar: kindPillar[p.kind],
    media: programMedia[p.name] ?? null,
  })) as { name: string; jp: string; line: string; pillar: PillarId; media: MediaRef | null }[],
};

export type ClassSlot = { time: string; mins: number; name: string; pillar: PillarId };
export const timetable = {
  note: it.timetable.note,
  days: it.timetable.days,
  schedule: it.timetable.schedule.map((d) => d.map((s) => ({ time: s.time, mins: s.mins, name: s.name, pillar: kindPillar[s.kind] }))) as ClassSlot[][],
};

// ── 04 The second temple (Sahastradhara Road founding pre-sale) ─────────────
export const boxing = {
  heading: ["The second", "temple."],
  sub: `One legacy. A new chapter. ${it.legacy.sub}`,
  points: [
    ...it.legacy.perks.map((p) => ({ title: p.title, line: p.line, confirmed: true })),
    { title: "Doors open", line: "Opening date to be announced.", confirmed: false },
  ],
  perksNote: it.legacy.perksNote,
  punch: it.legacy.cta,
  waText: it.legacy.waText,
  media: { banner: "st-tower-wide", clip: { video: "st-aaraha" } },
} as const;

// ── 05 Inside the temple: Dalanwala zones behind locker doors ────────────────
export type RestoreItem = { id: string; name: string; jp: string; line: string; media: MediaRef | null };
const zoneHindi: Record<string, string> = { strength: "बल", free: "भार", cable: "यंत्र", turf: "गति", cardio: "दम", studio: "योग" };
export const restore = {
  heading: "Inside the temple.",
  sub: "Six zones of the Dalanwala temple, on the 2nd floor of Shivind Tower. Each door opens on a real photo of the floor.",
  items: it.sanctum.zones
    .filter((z) => z.branch === "both" && z.photo)
    .slice(0, 6)
    .map((z) => ({ id: z.id, name: z.name.replace(/^The /, ""), jp: zoneHindi[z.id] ?? "", line: z.line, media: { photo: z.photo, alt: z.name } })) as RestoreItem[],
  hygiene: "Members keep mentioning a clean, well-maintained floor in their Google reviews.",
} as const;

// ── 06 Guardians (trainers) ─────────────────────────────────────────────────
export const sensei = {
  heading: "Certified guardians.",
  sub: it.guardians.sub,
  people: it.guardians.people.map((p) => ({ name: p.name, handle: p.handle, role: p.role, confirmed: p.confirmed, reel: p.reel })),
  reelsNote: it.guardians.reelsNote,
} as const;

// ── 07 The temple family ────────────────────────────────────────────────────
export const tribe = {
  heading: "Not just a gym. A family.",
  sub: "Reels and photos filmed on the floor by members, trainers and the gym.",
  events: [
    { name: "Two temples on Instagram", line: `${home.instagram.handle} and ${second.instagram.handle}.`, confirmed: true },
    { name: "Founding members", line: "The first Sahastradhara Road founders were welcomed in December 2026.", confirmed: true },
  ],
  strip: [
    { video: "reel-back", caption: "Back day + abs" },
    { photo: "group-stretch", caption: "Stretch session", alt: "A group stretching in front of the wings mural" },
    { video: "reel-legs", caption: "Leg day" },
    { photo: "logo-wall", caption: "The graffiti wall", alt: "A member at The Iron Temple graffiti wall" },
    { video: "reel-types", caption: "3 types of people" },
    { photo: "studio-event", caption: "Celebration night", alt: "The studio dressed for a celebration" },
    { video: "reel-dhami", caption: "Machine day" },
    { photo: "st-tent", caption: "Pre-sale tent", alt: "The Iron Temple pre-sale tent on Sahastradhara Road" },
  ] as (MediaRef & { caption: string })[],
  follow: "Follow the temple",
  stripNote: it.guardians.reelsNote,
} as const;

// ── 08 Reviews ──────────────────────────────────────────────────────────────
export const proof = {
  heading: "Written by members.",
  sub: it.testament.sub,
  reviews: { title: "In their words" },
  numbers: it.testament.numbers.map((n) => ({ ...n, confirmed: true })),
  topics: it.testament.topics,
  quotes: it.testament.reviews,
  note: it.testament.source,
  progress: {
    title: "Member progress",
    line: "Real transformations will appear here, shared with each member's permission.",
    slots: 2,
  },
} as const;

// ── 09 Plans ────────────────────────────────────────────────────────────────
// Only prices seen publicly; all TO CONFIRM. No demo prices.
export type Plan = it.Plan;
export const plans = {
  heading: "Make your sankalp.",
  sub: it.offering.sub,
  list: it.offering.plans,
} as const;

// ── Booking (the trial pass) ────────────────────────────────────────────────
export const booking = {
  heading: "Your first day is on us.",
  sub: it.oath.sub,
  trialConfirmed: it.oath.trialConfirmed,
  interests: it.oath.interests,
  slots: it.oath.slots,
  pledge: it.oath.pledge,
} as const;

// ── 10 Visit + footer ───────────────────────────────────────────────────────
export const visit = {
  heading: it.visit.heading,
  sub: it.visit.sub,
  mapButton: it.visit.mapButton,
  mapNote: it.visit.mapNote,
} as const;

export const footer = {
  line: it.footer.line,
  meaning: "लौह मंदिर · lauh, iron · mandir, temple",
  motto: it.site.motto,
} as const;
