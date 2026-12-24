# InteractUp Concept C — Official Brand Asset Guide

This guide lists every exact folder, filename, recommended dimension, aspect ratio, and format prepared for your **official InteractUp logo, event photographs, and videos**.

No images are generated, no stock photos are used, and the original InteractUp logo is never recreated, cropped, or recoloured. Every missing slot automatically renders a graceful editorial placeholder — **zero broken image icons** and **zero 404 console errors**.

---

## Current Asset Status (Updated December 2026)

- **Installed (strict TLS directly from `interactup.in/assets/`):**
  - **Logo:** `public/logo/interactup-logo.png` ← `images/logo.png` (`500×500`, `1:1` square, unaltered original mark)
  - **Hero (distinct from Events — zero reuse):** `public/images/interactup/hero/hero-main.png` ← `gallery/orators_arena.png` (`573×717` portrait — *The Orator's Arena: Battle of Minds*)
  - **Initiatives:**
    - `inspiretalk-speaking.png` ← `gallery/inspire_agam.png` (`541×676` portrait — *InspireTalk: Agam Agarwal*)
    - `startup-blueprint.png` ← `gallery/startup_scaleup.png` (`497×721` portrait — *StartUp to ScaleUp: Satya Mehta*)
    - `pillar-careers.png` ← `gallery/cv_review.png` (`538×534`, `1:1` square — *Free CV Reviews + Mock Interviews*)
    - `professionals-meetup-bangalore.png` ← `gallery/meetup_bangalore.png` (`478×717` portrait — *Professionals Meetup Bangalore*, archived strictly for Professionals/Networking — **not** used as Community Social Welfare)
  - **Events & Workshops:**
    - `the-intense-speaking-battle.png` ← `gallery/speaking_battle_intense.png` (`477×703` portrait — *The Intense Speaking Battle Grand Finale*, unique to Events)
    - `leadership-talks-series.png` ← `gallery/darpan_talk.png` (`521×724` portrait — *Mr. Darpan Vashishtha, CEO Chaudhary Group*)
    - `leadership-talks-bain.png` ← `gallery/bain_talk.png` (`473×575` portrait — *Shailendra Singh, VP Bain & Company — Breaking Myths, Building Leaders*)
    - `turncoat-debate.png` ← `gallery/turncoat.png` (`568×717` portrait — archived authentic Turncoat Debate poster; removed from *Mock Press & JAM* to avoid mismatch)
    - `hustle-and-market-workshop.png` ← `gallery/hustle_market.png` (`717×724`, `1:1` square — surfaced in `/events#past-events` & `/events/hustle-and-market-workshop`)
    - `turncoat-debate.png` ← `gallery/turncoat.png` (`568×717` portrait — surfaced in `/events#past-events` & `/events/turncoat-debate`)
    - `inspiretalk-consulting-unlocked.png` ← `gallery/inspire_rajeev.png` (`533×679` portrait — surfaced in `/events#past-events` & `/events/inspiretalk-consulting-unlocked`)
    - `finance-careers-cfa.png` ← `gallery/cfa_talk.png` (`575×723` portrait — surfaced in `/events#past-events` & `/events/finance-careers-cfa`)
- **Rejected (excluded to maintain authenticity):**
  - `interactup.in/assets/initiatives/*.jpg` (`560×316` generic AI-generated illustrations — NOT real InteractUp event photographs)
  - `gallery/weekly_speaking.png` (HTTP `404` on official site)
- **Still pending (honest placeholders remain active — zero mislabeling):**
  - `public/images/interactup/initiatives/mind-nutrients.*`
  - `public/images/interactup/initiatives/live-projects-audits.*`
  - `public/images/interactup/initiatives/pillar-community-global.*`
  - `public/images/interactup/events/consulting-pitch-extempore.*` *(no confirmed competition photo yet — Bain VP poster moved accurately to `leadership-talks-bain.png`)*
  - `public/images/interactup/events/mock-press-and-jam.*` *(neutral editorial visual active — Turncoat poster moved to `turncoat-debate.png` to avoid mismatch)*
  - `public/images/interactup/immersion/immersion-cohort.*`
  - `public/images/interactup/events/university-immersion-new-delhi.*`
  - `public/images/interactup/partnerships/college-chapter.*`
  - `public/images/interactup/partnerships/corporate-collaboration.*`
  - All videos under `public/videos/interactup/`
- **LinkedIn post check:** Post 03 (`activity-7372514476681658368-L5uy`, HR Leadership Talk) returned *"Invalid post link"* on LinkedIn; the Leadership Talks slot instead uses the verified official `darpan_talk.png` poster from `interactup.in/assets/gallery/`.

> **Orientation-aware layout note (updated):** `scripts/sync-assets.mjs` now records every installed image's exact pixel `width`, `height`, and `orientation` (`portrait` | `square` | `landscape`) inside `src/data/available-assets.json`.
> - **Portrait posters** (`w/h < 0.88`): automatically use natural portrait frames + `object-contain` (never cropped or stretched, balanced alongside descriptions on desktop and stacked cleanly on mobile).
> - **Square graphics** (`0.88 <= w/h <= 1.15`): automatically use `1:1` frames + `object-contain`.
> - **Landscape photos** (`w/h > 1.15`): automatically use `16:9` or `4:3` frames + `object-cover`.
> - **Missing assets**: keep clean `16:9` / `4:3` / `4:5` placeholders ready for future landscape photography without any redesign.

---

## How Automatic Detection Works

1. Place your approved file inside the matching folder below using the listed filename (without renaming folders).
2. Supported image formats are detected automatically in this priority order: **`.svg` → `.webp` → `.png` → `.jpg` → `.jpeg`**.
3. Supported video formats are detected automatically in this priority order: **`.mp4` → `.webm`**.
4. Run **`npm run sync-assets`** (also runs automatically before `npm run dev` and `npm run build`).
   - This updates `src/data/available-assets.json` so only files that truly exist on disk are rendered.
   - Missing assets stay as clean dashed placeholders without triggering browser `404` errors.
   - If a file is later deleted or unreadable, runtime `onError` handling reverts to the placeholder immediately.

---

## Folder Structure

```text
public/
├── logo/                                 # Original unaltered InteractUp logo
├── images/
│   └── interactup/
│       ├── hero/                         # Homepage Hero portrait collage photo
│       ├── initiatives/                  # Flagship spreads & pillar spotlights
│       ├── events/                       # Events gallery & event detail photos
│       ├── immersion/                    # University Immersion cohort photo
│       └── partnerships/                 # College & corporate partnership photos
└── videos/
    └── interactup/                       # Immersion & event recap videos
```

---

## 1. Original Brand Logo (`public/logo/`)

| Filename (use `.svg` or `.png`) | Status | Recommended Spec | Used In |
| --- | --- | --- | --- |
| `interactup-logo.svg` *(preferred)* or `interactup-logo.png` | **Required** | Unaltered original logo; transparent background recommended; `≥ 480 px` wide for PNG; preserve natural aspect ratio | Sticky Header (`h-9 w-auto object-contain`) & Deep Forest Footer white plate (`h-8 w-auto object-contain`) |

> **Zero distortion guarantee:** `InteractUpLogo` renders your file unmodified with `object-contain`, zero cropping, zero CSS filters, and zero recolouring. The footer keeps a crisp white plate so a black-and-grey logo remains high-contrast against the `#122B25` footer.
>
> **Manual override (optional):** If you use a different filename, set `OFFICIAL_LOGO_CONFIG.src` in `src/lib/constants.ts`.

---

## 2. Hero Photograph (`public/images/interactup/hero/`)

| Filename (base name) | Status | Aspect Ratio & Size | Used In |
| --- | --- | --- | --- |
| `hero-main.jpg` *(or `.webp` / `.png`)* | **Required** | **`4:5` portrait** — `1200 × 1500 px` recommended (`min 960 × 1200 px`) | Homepage Hero asymmetric editorial collage (`src/components/sections/Hero.tsx`). Displays `4:3` on narrow mobile screens and `4:5` on desktop — keep key subjects centered. |

---

## 3. Initiatives Photographs (`public/images/interactup/initiatives/`)

### Flagship Editorial Spreads (Homepage Section 02)

| Filename (base name) | Status | Aspect Ratio & Size | Used In |
| --- | --- | --- | --- |
| `inspiretalk-speaking.jpg` | **Required** | **`16:9` landscape** — `1600 × 900 px` | Spread 01: *InspireTalk & Intense Speaking Battles* |
| `mind-nutrients.jpg` | **Required** | **`16:9` landscape** — `1600 × 900 px` | Spread 02: *Mind Nutrients Cohort* |
| `live-projects-audits.jpg` | **Required** | **`16:9` landscape** — `1600 × 900 px` | Spread 03: *Live Projects & Field Audits* |
| `startup-blueprint.jpg` | **Required** | **`16:9` landscape** — `1600 × 900 px` | Spread 04: *Start-Up Group & Blueprint Syndicate* |

### Interactive Pillar Spotlight (Homepage Section 03)

| Filename (base name) | Status | Aspect Ratio & Size | Fallback Behavior | Used In |
| --- | --- | --- | --- | --- |
| `pillar-soft-skills.jpg` | **Optional** | **`4:3`** — `1200 × 900 px` | Falls back to `inspiretalk-speaking` if present | Pillar A: *Soft Skills & Leadership* |
| `pillar-careers.jpg` | **Optional** | **`4:3`** — `1200 × 900 px` | Falls back to `mind-nutrients` if present | Pillar B: *Careers & Professional Development* |
| `pillar-entrepreneurship.jpg` | **Optional** | **`4:3`** — `1200 × 900 px` | Falls back to `live-projects-audits` if present | Pillar C: *Entrepreneurship & Execution* |
| `pillar-community-global.jpg` | **Optional** | **`4:3`** — `1200 × 900 px` | Graceful placeholder if absent | Pillar D: *Community, Wellbeing & Global* |

---

## 4. Events & Media Photographs (`public/images/interactup/events/`)

Filenames match each event slug in `src/data/institutional.ts` 1:1.

| Filename (base name) | Status | Aspect Ratio & Size | Used In |
| --- | --- | --- | --- |
| `the-intense-speaking-battle.jpg` | **Required** | **`16:9`** — `1600 × 900 px` | Homepage Featured Event, `/events`, `/events/the-intense-speaking-battle` |
| `leadership-talks-bain.png` *(installed)* | **Installed** | Portrait (`473 × 575`) | Homepage Side Event 1, `/events`, `/events/leadership-talks-bain` (*VP, Bain & Company Leadership Talk*) |
| `leadership-talks-series.jpg` | **Required** | **`16:9`** — `1600 × 900 px` | Homepage Side Event 2, `/events`, `/events/leadership-talks-series` |
| `consulting-pitch-extempore.jpg` | **Pending** | **`16:9`** — `1600 × 900 px` | `/events`, `/events/consulting-pitch-extempore` *(placeholder until a confirmed competition photo is provided)* |
| `mock-press-and-jam.jpg` | **Optional** | **`16:9` / `4:3` crop-safe** — `1600 × 900 px` | Homepage Bottom Event 1, `/events`, `/events/mock-press-and-jam` |
| `university-immersion-new-delhi.jpg` | **Optional** | **`16:9` / `4:3` crop-safe** — `1600 × 900 px` | Homepage Bottom Event 2, `/events`, `/events/university-immersion-new-delhi` *(automatically falls back to `immersion/immersion-cohort` if present)* |

---

## 5. University Immersion (`public/images/interactup/immersion/`)

| Filename (base name) | Status | Aspect Ratio & Size | Used In |
| --- | --- | --- | --- |
| `immersion-cohort.jpg` | **Required** | **`16:9`** — `1600 × 900 px` | `/immersion` Cohort Simulation Photography slot, video poster for `immersion-overview.mp4`, and fallback for `events/university-immersion-new-delhi` |

---

## 6. Partnerships (`public/images/interactup/partnerships/`)

| Filename (base name) | Status | Aspect Ratio & Size | Used In |
| --- | --- | --- | --- |
| `college-chapter.jpg` | **Required** | **`4:3`** — `1200 × 900 px` | Homepage Partnership Experience — **For Colleges** tab |
| `corporate-collaboration.jpg` | **Required** | **`4:3`** — `1200 × 900 px` | Homepage Partnership Experience — **For Corporate Brands** tab |

---

## 7. Official Videos (`public/videos/interactup/`)

All videos are **optional** and render with native controls (`controls`, `preload="metadata"`, `playsInline` — never auto-playing with sound). Matching photos automatically serve as the video poster thumbnail when present.

| Filename (base name) | Status | Recommended Format | Used In |
| --- | --- | --- | --- |
| `immersion-overview.mp4` | **Optional** | `1920 × 1080` (`16:9`), H.264 video + AAC audio `.mp4` (or `.webm`), keep under ~25 MB for fast loading | `/immersion` Programme Overview & Debrief Video slot *(and fallback for `/events/university-immersion-new-delhi`)* |
| `the-intense-speaking-battle.mp4` | **Optional** | `1920 × 1080` (`16:9`), H.264 `.mp4` / `.webm` | `/events/the-intense-speaking-battle` Video Recap |
| `consulting-pitch-extempore.mp4` | **Optional** | `1920 × 1080` (`16:9`), H.264 `.mp4` / `.webm` | `/events/consulting-pitch-extempore` Video Recap |
| `leadership-talks-series.mp4` | **Optional** | `1920 × 1080` (`16:9`), H.264 `.mp4` / `.webm` | `/events/leadership-talks-series` Video Recap |
| `mock-press-and-jam.mp4` | **Optional** | `1920 × 1080` (`16:9`), H.264 `.mp4` / `.webm` | `/events/mock-press-and-jam` Video Recap |
| `university-immersion-new-delhi.mp4` | **Optional** | `1920 × 1080` (`16:9`), H.264 `.mp4` / `.webm` | `/events/university-immersion-new-delhi` Video Recap *(falls back to `immersion-overview.mp4`)* |

> **Video encoding tip:** For maximum browser compatibility and fast playback, export MP4 with **H.264 (`yuv420p`)**, **AAC stereo audio**, **30 fps**, **`faststart` enabled**, and target **2–5 Mbps** bitrate. Prefer `.webp` (quality `80–85`) or compressed `.jpg` for photos to keep page loads fast.

---

## Consent & Quality Checklist Before Dropping Assets

- Use only **leadership-approved, consent-cleared** InteractUp photographs and footage.
- Avoid blurry phone screenshots, heavy watermarks, or mismatched aspect ratios (especially keep portrait `4:5` for `hero-main` and landscape `16:9` / `4:3` for spreads and events).
- Keep filenames lowercase with hyphens, exactly as listed above.
- Do **not** overwrite `public/og-image.svg` unless replacing the social-share preview image intentionally.
- After copying your files in, run `npm run sync-assets` (or restart `npm run dev` / `npm run build`) and inspect the live preview.
