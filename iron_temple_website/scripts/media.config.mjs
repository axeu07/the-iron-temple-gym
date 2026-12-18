/**
 * Media pipeline config for `npm run media`.
 * Originals live in ../media_and_info (collected from Google Maps, magicpin and the gym's Instagram).
 * Clean-named copies sit in media-src/raw/ (git-ignored, never deployed). See media-map.md.
 *
 * Times are in seconds. `crop` is an ffmpeg crop (w:h:x:y) on the SOURCE frame, applied before scaling.
 * Never upscale: loops are shown as portrait "pillars", cards and small circles.
 */

const full = (w, h) => `${w}:${h}:0:0`;

export const sources = {
  // Dalanwala strength floor (member reels filmed in the gym, no burned-in captions)
  legs: { file: "v-rahul-legs.mp4", crop: full(720, 1280) }, // squats, rows under the hex lights, leg press, turf
  chest: { file: "v-rahul-chest.mp4", crop: full(720, 1280) }, // dumbbell press, incline, cable crossover
  wall: { file: "v-rahul-wall.mp4", crop: full(1080, 1920) }, // machine press, plate, leg raises at the INVINCIBLE wall
  // Trainer / member reels shown on the gym's Instagram (burned-in captions kept: they are reels)
  akBack: { file: "v-akshay-back.mp4", crop: full(1080, 1920) },
  akChest: { file: "v-akshay-chest.mp4", crop: full(1080, 1920) },
  akLegs: { file: "v-akshay-legs.mp4", crop: full(1080, 1920) },
  akTypes: { file: "v-akshay-types.mp4", crop: full(1080, 1920) },
  akMot: { file: "v-akshay-motivation.mp4", crop: full(720, 1280) },
  dhami: { file: "v-dhami.mp4", crop: full(1080, 1920) },
  // Member walkthrough uploaded to Google Maps (low-res 360x640)
  walk: { file: "v-walkthrough.mp4", crop: full(360, 640) },
  // Sahastradhara Road launch reels (the gym's own account)
  crest: { file: "v-crest.mp4", crop: full(1080, 1920) }, // "coming soon" then the shield crest animation
  tower: { file: "v-tower.mp4", crop: full(1080, 1920) }, // map pin, IB Tower, building render
  construction: { file: "v-construction.mp4", crop: full(1080, 1920) },
  aaraha: { file: "v-aa-raha-hai.mp4", crop: full(1080, 1920) },
  presale: { file: "v-presale-live.mp4", crop: full(1080, 1920) },
  host: { file: "v-presale-host.mp4", crop: full(1080, 1920) },
};

/** Default output size for portrait loops. */
export const loopSize = { w: 360, h: 640 };
const pillar = { w: 432, h: 768 };
const square = { w: 640, h: 640 };

export const clips = [
  // Hero: three temple "pillars"
  { id: "pillar-squat", size: pillar, label: "Barbell back squat on the Dalanwala floor", segments: [["legs", 0.6, 7.6]] },
  { id: "pillar-press", size: pillar, label: "Flat dumbbell press under the hexagon lights", segments: [["chest", 8.2, 15.4]] },
  { id: "pillar-wall", size: pillar, label: "Leg raises at the INVINCIBLE mural wall", segments: [["wall", 19.5, 26.5]] },
  // Intro crest (square crop of the shield animation)
  { id: "crest", size: square, label: "The Iron Temple shield crest animation", segments: [["crest", 4.2, 9.0]], crop: { crest: "1080:1080:0:420" } },
  // Sanctum zones
  { id: "zone-strength", label: "Barbell work under the hexagon lights", segments: [["legs", 18.5, 27.5]] },
  { id: "zone-free", label: "Incline dumbbell press", segments: [["chest", 17.5, 25.0]] },
  { id: "zone-cable", label: "Cable crossover station", segments: [["chest", 22.5, 31.0]] },
  { id: "zone-machines", label: "Leg press and plate-loaded machines", segments: [["legs", 30.5, 38.5]] },
  { id: "zone-functional", label: "Machine press and plate work", segments: [["wall", 2.0, 9.0]] },
  // Sahastradhara Road
  { id: "st-tower", label: "IB Tower and the building render (Sahastradhara Road)", segments: [["tower", 2.0, 10.0]] },
  { id: "st-build", label: "Construction: coming soon", segments: [["construction", 0.0, 6.5]] },
  { id: "st-aaraha", label: "Gym aa raha hai: setting up the new floor", segments: [["aaraha", 0.5, 8.0]] },
  { id: "st-presale", label: "PRE-SALE LIVE NOW crest", segments: [["presale", 7.0, 11.8]] },
  { id: "st-tent", label: "The Iron Temple pre-sale tent", segments: [["host", 47.5, 53.5]] },
  // Reels wall
  { id: "reel-back", label: "Back day + abs (trainer reel)", segments: [["akBack", 0.0, 11.0]] },
  { id: "reel-chest", label: "Chest + triceps (trainer reel)", segments: [["akChest", 0.0, 11.0]] },
  { id: "reel-legs", label: "Leg day: don't skip it (trainer reel)", segments: [["akLegs", 0.0, 11.0]] },
  { id: "reel-types", label: "3 types of people in the gym (trainer reel)", segments: [["akTypes", 0.0, 11.0]] },
  { id: "reel-mot", label: "Khud se jeetne wala insaan (trainer reel)", segments: [["akMot", 0.0, 11.0]] },
  { id: "reel-dhami", label: "Member training on the machines", segments: [["dhami", 0.0, 10.0]] },
  { id: "walkthrough", label: "Member walkthrough of the Dalanwala gym (Google Maps)", segments: [["walk", 0.0, 26.0]] },
];

/** Single frames worth keeping as stills (no loop). */
export const frames = [];

const photo = (id, file, w, h, label) => ({ id, file, crop: full(w - (w % 2), h - (h % 2)), label });

/** Photos (Google Maps, magicpin, Instagram). Shown at their real size or smaller. */
export const photos = [
  photo("floor-main", "it-floor-main.jpg", 2048, 1536, "The Dalanwala strength floor: benches, racks and the tricolour"),
  photo("floor-people", "it-floor-people.jpg", 1600, 1200, "Members training at the cable and rack stations"),
  photo("floor-red", "it-floor-red.webp", 800, 600, "Red-lit rack row with a full dumbbell line"),
  photo("floor-hex", "it-floor-hex.jpg", 800, 600, "Hexagon light ceiling over the training floor"),
  photo("floor-hex-dark", "it-floor-hex-dark.jpg", 800, 1067, "The floor at night under the hexagon lights"),
  photo("racks-red", "it-racks-red.jpg", 2048, 1536, "Power racks and plate-loaded machines in red and black"),
  photo("turf-bag", "it-turf-bag.jpg", 2048, 1536, "Turf lane with the INVINCIBLE heavy bag and mural"),
  photo("turf-bag-2", "it-turf-bag-2.jpg", 800, 1067, "Battle ropes, slam balls and the heavy bag on the turf"),
  photo("turf-zone", "it-turf-zone.jpg", 800, 600, "Functional turf zone with superhero murals"),
  photo("studio-mirrors", "it-studio-mirrors.jpg", 2048, 1536, "Wood-floored group studio with a mirror wall"),
  photo("studio-dark", "it-studio-dark.jpg", 1536, 2048, "The studio under hexagon lights"),
  photo("studio-event", "it-studio-event.jpg", 2048, 1536, "The studio dressed for a celebration"),
  photo("group-stretch", "it-group-stretch.jpg", 1600, 1200, "A group stretching session in front of the wings mural"),
  photo("treadmills", "it-treadmills-window.jpg", 1200, 1600, "Treadmills along the window"),
  photo("spin-bikes", "it-spin-bikes.jpg", 1536, 2048, "Spin bikes and a stability ball"),
  photo("cross-trainer", "it-cross-trainer.jpg", 800, 1067, "Cross-trainer by the window"),
  photo("cable", "it-cable.jpg", 1536, 2048, "Cable tower with the red T-plate"),
  photo("member-curls", "it-member-curls.jpg", 1536, 2048, "A member curling dumbbells by the window"),
  photo("plates", "it-plates.jpg", 800, 1067, "Red bumper plates on the rack"),
  photo("dumbbells-red", "it-dumbbells-red.jpg", 720, 1280, "Dumbbell rack under red light"),
  photo("wings-mural", "it-wings-mural.jpg", 800, 600, "THE IRON TEMPLE wings mural"),
  photo("logo-wall", "it-logo-wall.jpg", 640, 1344, "A member at The Iron Temple graffiti wall"),
  photo("logo-white", "it-logo-white.jpg", 512, 512, "The Iron Temple shield logo"),
  photo("gta-poster", "it-gta-poster.jpg", 1440, 1799, "The Iron Temple poster: we follow a different path"),
  photo("st-tower-portrait", "st-tower-portrait.jpg", 1536, 2048, "IB Tower with the COMING SOON and PRE-SALE LIVE banners"),
  photo("st-tower-wide", "st-tower-wide.jpg", 1536, 2048, "IB Tower on Sahastradhara Road"),
  photo("st-tent", "st-presale-tent.jpg", 1536, 2048, "The Iron Temple pre-sale tent"),
  photo("st-founding-1", "st-founding-1.jpg", 1122, 1402, "Founding Member poster, Sahastradhara Road"),
  photo("st-founding-2", "st-founding-2.jpg", 1122, 1402, "Founding Member poster, Sahastradhara Road"),
];

/** No full-bleed backgrounds: sections use photos/loops directly. */
export const backgrounds = { dir: "bg", budgetKB: 400, widths: { pano: [1920], portrait: [750] }, items: [] };

/** Widths for responsive photos. Widths above the source are skipped (never upscale). */
export const photoWidths = [480, 800, 1280, 1920];

/** Open Graph share image (1200x630), cut from the strength-floor photo. */
export const ogImage = { file: "it-floor-main.jpg", crop: "2048:1075:0:260", out: "og.jpg" };
