# The Iron Temple website

One-page site for The Iron Temple, Dehradun. It covers both branches: Dalanwala (open) and Sahastradhara Road (pre-sale).

It is built with Next.js 16 (static export), GSAP and Lenis, on the same engine as the IKIGAI and Viva sites. The output is plain static files in `out/`, so any static host works.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local preview at http://localhost:3000 (add `?intro=1` to replay the gate intro) |
| `npm run build` | Builds the static site into `out/` |
| `npm run lint` | Runs ESLint |
| `npm run media` | Rebuilds optimised video and photos from `media-src/raw/` (needs ffmpeg) |

## Where things live

- **All text and facts:** `src/lib/content.ts`.
  - Anything marked `confirmed: false` shows a visible "TO CONFIRM" tag on the page.
  - The sample timetable shows a "SAMPLE" tag.
  - Confirm each one with the gym, then set it to `true`.
- **Media:**
  - Choices and crops: `scripts/media.config.mjs`.
  - Source files: `media-src/raw/`, gitignored and copied from `../media_and_info`.
  - Output: `public/media/` and `src/lib/media-manifest.json`.
- **Site URL:** set `NEXT_PUBLIC_SITE_URL` before building. Otherwise `https://theirontemple.in` is used, which is still a placeholder.

## Sections (Roman numerals on the page)

| # | Section | What it does |
|---|---|---|
| I | The Gates | Iron-gate intro, then a temple facade: three arched pillars playing gym clips, plus live open/closed status for both branches |
| II | The Creed | Pinned scroll: "No cheat codes" is struck through and "Just hard work." is forged in red. The four vows follow |
| III | Two Temples | Branch cards. Picking one sets the temple for the whole page (nav, plans, booking, WhatsApp, visit) |
| IV | The Sanctum | Horizontal pinned walk through the training zones. "Train here" pre-fills the booking form |
| V | The Rituals | Programs for the chosen branch, a timetable with NOW/NEXT markers, and a goal finder that pre-fills booking |
| VI | The Forge | 1-rep-max calculator (with a loaded barbell), BMI gauge and protein calculator |
| VII | The Guardians | Trainer cards and the Instagram reels wall |
| VIII | The Testament | Count-up stats, review topics and a review carousel |
| IX | The Legacy | Story of the Sahastradhara Road temple, with sticky media that changes per step, plus Founding Member perks |
| X | The Offering | Plans for the chosen branch, styled as weight plates |
| XI | The Relics | Filterable photo gallery with a lightbox |
| XII | The Oath | Free-trial form: temple, day and time (closed days and slots are disabled), then sent via WhatsApp. Includes a live "Temple Pass" |
| XIII | Questions | FAQ |
| XIV | Find the Temple | Both addresses, live hours and click-to-load Google Maps |

## Design options

| Option | URL | Where it lives |
|---|---|---|
| Chooser (opening page) | `/` | `src/app/(home)/` (not indexed by search engines) |
| Option 1 · Forged in Iron (the original mockup) | `/a/` | `src/app/(a)/a/` + `src/components/*` |
| Option 2 · Four Pillars (port of the IKIGAI Direction A components) | `/b/` | `src/app/(b)/b/` + `src/components/ik/*` + `src/lib/ik/*` |
| Option 3 · Find Your Path (port of the IKIGAI Direction B mockup) | `/c/` | `src/app/(c)/c/` + `src/components/fy/*` + `src/lib/fy/*` |

Each option has its own root layout (Next.js route groups), so none loads another's styles or chrome.
All three read their facts from `src/lib/content.ts` (Options 2 and 3 map them into their own shapes in `src/lib/ik/content.ts` and `src/lib/fy/`), share the media in `public/media`, the branch choice (`src/lib/branch.ts`) and the IST hours logic. Edit a fact once in `src/lib/content.ts` and every option updates. A small selector (`src/components/DesignSwitch.tsx`) switches between them.
