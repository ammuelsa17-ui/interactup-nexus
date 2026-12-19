# InteractUp Nexus

Reimagined public-facing digital ecosystem for **InteractUp** — connecting students, young professionals, founders, colleges, and corporate partners through 13 specialized initiatives.

## Design Direction
- **Midnight Editorial + Modern Digital Ecosystem**
- Midnight Ink (`#101828`), Deep Navy (`#0B1220`), Warm Ivory (`#F6F7F2`), Pure White (`#FFFFFF`)
- Primary accent: Electric Lime (`#C8F36B` with dark ink text)
- Secondary accent: Soft Violet (`#7167E8`)
- Typography: **Plus Jakarta Sans** (`next/font/google` with system fallback)
- Textures: subtle dark/light grid lines, restrained radial glows, light grain overlay, and thin borders

## Tech Stack
- Next.js App Router (TypeScript)
- Tailwind CSS
- Lucide React icons
- Typed local data layer (`src/data/*`) with no mandatory backend or database dependency for Round 1

## Implemented Routes
| Route | Purpose |
| --- | --- |
| `/` | Homepage with hero, 4 audience pathways, organization-reported stats, featured programs, interactive Nexus Navigator, how it works, partnership split, and FAQs |
| `/explore` | Searchable Opportunity Explorer with keyword, type, audience, and status filters |
| `/programs` | Complete directory of all 13 InteractUp initiatives grouped across 4 pillars |
| `/programs/[slug]` | Individual initiative detail pages with benefits, commitment, and official links |
| `/students` | Student development and career pathway |
| `/professionals` | Young professional networking and branding pathway |
| `/founders` | Entrepreneurship, Start-Up Group, and Blueprint Syndicate pathway |
| `/colleges` | Campus chapters, competitions, and institutional benefits |
| `/partners` | Corporate collaborations (mystery, fixed asset, and stock audits; youth research; campus activations) |
| `/impact` | Community metrics clearly labeled as organization-reported |
| `/about` | Mission, architecture, and Round 1 scope transparency |
| `/contact` | Honest enquiry composer generating a pre-filled `mailto:` draft plus official links |

## Content & Security Integrity
- **Metrics transparency**: 6,000+ community members, 45+ campus reach, 120+ speaking showcases, and 13+ ecosystems are explicitly labeled as organization-reported figures.
- **No fabricated data**: No invented event dates, campus map pins, member testimonials, or fake active registrations.
- **Honest forms**: No fake enquiry confirmation messages; the contact form validates input and creates a genuine email draft.
- **Scope separation**: Internal member login and master-admin systems remain excluded from this public-facing Round 1 build.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run start
```

Deploy directly to **Vercel** from GitHub for public Round 1 review.
