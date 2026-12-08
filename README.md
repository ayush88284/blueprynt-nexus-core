# BLUEPRYNT website

Marketing site for **BLUEPRYNT**, an AI-first marketing and automation studio based in Mumbai. The site presents the four service pillars (AI video creation, influencer marketing, digital and performance marketing, automation and AI agents), shows case studies and AI-made brand films, and captures leads through three forms: contact, brand enquiry and creator registration.

It is a single-page React app built with Vite. There is no custom backend: form submissions are written straight to Supabase tables that allow anonymous inserts only.

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Pages and routes](#pages-and-routes)
- [Editing site content](#editing-site-content)
- [Design system](#design-system)
- [Responsive and mobile behaviour](#responsive-and-mobile-behaviour)
- [Motion and accessibility](#motion-and-accessibility)
- [Lead capture (Supabase)](#lead-capture-supabase)
- [Brand films (video studio)](#brand-films-video-studio)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 18, TypeScript, Vite 5 (SWC plugin) |
| Routing | React Router 6 (`BrowserRouter`) |
| Styling | Tailwind CSS 3, `tailwindcss-animate`, shadcn/ui components (Radix primitives) |
| Motion | Framer Motion, Lenis (smooth scrolling) |
| Forms | Hand-rolled validation (`src/components/FormValidation.tsx`), Zod is available |
| Data | Supabase (`@supabase/supabase-js`) for lead capture |
| Icons | `lucide-react` |
| Fonts | Archivo (variable width and weight) and Fragment Mono, from Google Fonts |
| Video | HyperFrames projects in `video-studio/`, encoded with ffmpeg |

## Getting started

Requirements: **Node.js 18 or newer** (developed on Node 24) and npm. A `bun.lockb` is also present if you prefer Bun.

```bash
git clone <repo-url>
cd blueprynt-nexus-core
npm install
npm run dev
```

The dev server runs on **http://localhost:8080** and listens on all interfaces (`host: "::"` in `vite.config.ts`). That means you can open the site on a phone on the same Wi-Fi network using your computer's LAN address, for example `http://192.168.1.6:8080`. This is the quickest way to check mobile layouts on a real device.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run build:dev` | Build in development mode (keeps the Lovable component tagger) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |

To type-check without building, run `npx tsc --noEmit -p tsconfig.app.json`.

## Environment variables

Vite exposes variables prefixed with `VITE_` to the browser. Set them in `.env` (or `.env.local`, which is git-ignored):

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase project URL, e.g. `https://<ref>.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | The project's **anon / publishable** key |
| `VITE_SUPABASE_PROJECT_ID` | The project ref (informational) |

Only ever put the publishable (anon) key here. It ships to every visitor's browser. Never use the service-role key in this app.

## Project structure

```
.
├── index.html                 # HTML shell, meta tags, Google Fonts
├── public/
│   ├── videos/                # Web-encoded brand films (<slug>.mp4) and posters (<slug>.jpg)
│   └── robots.txt, favicon.ico
├── src/
│   ├── main.tsx               # React entry
│   ├── App.tsx                # Providers, router, nav and footer around every page
│   ├── index.css              # Design tokens, theme-light, painterly surfaces, grain
│   ├── data/site.ts           # All editable site content (see below)
│   ├── pages/                 # One component per route
│   ├── components/
│   │   ├── Navigation.tsx     # Fixed header, announcement bar, full-screen mobile menu
│   │   ├── Footer.tsx         # Contact block, link columns, giant wordmark
│   │   ├── VideoCard.tsx      # Reel card with tilt, plus the fullscreen lightbox
│   │   ├── PillLink.tsx       # Pill-shaped CTA link
│   │   ├── ClientLogo.tsx     # Logo image if present, styled wordmark otherwise
│   │   ├── FormField.tsx      # Shared field wrapper and input class for the forms
│   │   ├── FormValidation.tsx # Validation helpers and error summary
│   │   ├── LegalPage.tsx      # Layout shared by Privacy and Terms
│   │   ├── motion/            # SmoothScroll (Lenis) and animation primitives
│   │   ├── sections/          # Page sections: Hero, Results, Process, Industries, ...
│   │   └── ui/                # shadcn/ui components
│   ├── assets/                # Logo, team photos, optional client logos (assets/logos)
│   ├── integrations/supabase/ # Supabase client and generated table types
│   ├── lib/leads.ts           # Insert-only helpers used by the three forms
│   └── hooks/
├── supabase/
│   ├── config.toml
│   └── migrations/            # SQL for the lead-capture tables and RLS policies
├── video-studio/              # HyperFrames sources for the brand films
├── tailwind.config.ts
└── vite.config.ts             # Dev server, "@" -> src alias
```

`AnimatedBackground.tsx`, `CubeText.tsx`, `FloatingCubes.tsx`, `ServiceCard.tsx` and `pages/Index.tsx` are left over from the previous design and aren't used by any route. They can be deleted.

## Pages and routes

| Route | Page | What's on it |
| --- | --- | --- |
| `/` | `Home.tsx` | Video-wall hero, client grid, manifesto, service pillars, studio reel, case studies, process and stats, industry playbooks, CTA |
| `/services` | `Services.tsx` | The four pillars in detail, with capabilities and sample films |
| `/work` | `Work.tsx` | Filterable case studies and the AI film gallery |
| `/about` | `About.tsx` | Principles, team and timeline |
| `/contact` | `Contact.tsx` | Contact details and the contact form |
| `/brand-enquiry` | `BrandEnquiry.tsx` | Five-step brand enquiry form |
| `/influencer-register` | `InfluencerRegister.tsx` | Creator registration form |
| `/blog` | `Blog.tsx` | Article listing with search and categories (placeholder content) |
| `/privacy`, `/terms` | `Privacy.tsx`, `Terms.tsx` | Legal pages |
| `*` | `NotFound.tsx` | 404 |

Routing is client-side, so the host must serve `index.html` for every path. See [Deployment](#deployment).

## Editing site content

Most copy and numbers live in **`src/data/site.ts`**. Edit them there rather than in components:

| Export | Used for |
| --- | --- |
| `clients` | Client grid, industry playbooks, case-study logos |
| `services` | Service pillars: titles, taglines, capabilities, card colours, icons |
| `videos` | Brand films. `slug` must match `public/videos/<slug>.mp4` and `.jpg` |
| `caseStudies` | Case-study cards on Home and Work |
| `stats` | Headline numbers (count up when scrolled into view) |
| `process` | The four "How we work" steps |
| `industries`, `industryPlaybooks` | Industry tabs on Home |
| `team` | About page team cards |
| `contact` | Email, phone numbers and city, used in the footer and on Contact |
| `announcement` | Text and link for the bar above the navigation |

**Client logos:** drop a file named after the client's `slug` into `src/assets/logos/` (`.svg`, `.png` or `.webp`), for example `zomato.svg`. It replaces the text wordmark automatically. Monochrome or white logos look best.

**Brand name:** always write it as **BLUEPRYNT** in copy. The logo image in `src/assets/blueprynt-logo.png` is the official mark and should not be swapped or recoloured.

## Design system

Defined in `src/index.css` and `tailwind.config.ts`.

- **Two surfaces.** Near-black "ink" (`#0b0c0f`) is the default. Sections with the `theme-light` class switch to a warm "paper" (`#f5f4f0`) by redefining the CSS variables, so any component inside reads the right colours.
- **One accent.** Brand blue `hsl(221 100% 60%)`, used sparingly for focus rings, eyebrows and active states.
- **Painterly cards.** `paint` plus one of `paint-navy`, `paint-plum`, `paint-forest`, `paint-bronze`, `paint-ocean`, `paint-dusk`, `paint-indigo`, `paint-ink`: soft radial light over a deep gradient, with a grain overlay.
- **Type.** Archivo for everything, set slightly wide (`font-stretch: 112%`) for display type. Fragment Mono for small uppercase labels. Headings are light weight with tight tracking. In `SplitText` titles, words wrapped in `*asterisks*` render muted, e.g. `"Results our partners *took* *to* *the* *board.*"`.
- **Layout.** `container` is centred with a 1400px maximum. Pages use `px-6` (24px) side gutters at every size.

## Responsive and mobile behaviour

The site is designed mobile-first and checked for horizontal overflow on every route at **320, 375, 768, 1024, 1440 and 1920px** wide.

Breakpoints are Tailwind's defaults: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. The `container` utility only caps width at 1400px.

### How the layout adapts

| Area | Phone | Tablet | Desktop |
| --- | --- | --- | --- |
| Navigation | Logo and menu button; full-screen menu that scrolls on short or landscape screens | Same as phone | Inline links and two CTAs from `lg` |
| Home hero | Stacked text with the video wall faint behind it | Same | Video wall on the right 70% |
| Studio reel | Native horizontal swipe with snap points | Same | Pinned section that scrolls sideways as you scroll down (`lg` and up) |
| Case studies (Home) | One column | One column | Bento: one large and four small cards |
| Stats band | 2 × 2 grid, number size scales with the viewport | 2 × 2 | 4 across |
| Client grid | 2 columns, long names wrap | 3 columns | 5 columns |
| Footer links | Brand block, then link groups in 2 columns | 3 columns | 5 columns |
| Brand enquiry | One field per row; Previous and Next share the width | Two-column field pairs from `sm` | Same |
| Blog categories | One swipeable row | Wrapped and centred from `md` | Same |

### Rules the code follows

- **Fluid display type.** Large text that must stay on one line is sized with `clamp()` or `vw`, not fixed sizes. For example, the footer email uses `text-[clamp(1.5rem,7.4vw,2.75rem)]`. The stats use `text-[clamp(2.5rem,11vw,3.75rem)]`.
- **The footer wordmark** is `text-[14.5vw]`. "BLUEPRYNT" is about 6.2em wide in Archivo at 112% stretch, so 14.5vw keeps all nine letters inside the screen at every width. The `pb-[1.5vw]` padding stops the copyright bar from slicing the bottom of the letters. If you change the word, the font or `font-stretch`, recompute the size.
- **Grids that can shrink.** Multi-column grids use `minmax(0, …fr)` tracks, and flex or grid children that hold long text get `min-w-0`. Without these, a big number or a long email forces its column wider than the screen.
- **Long strings wrap.** Email addresses use `[overflow-wrap:anywhere]` as a last resort, and client names in tiles use `whitespace-normal`.
- **Touch targets.** Icon buttons are 40 to 44px. Footer and nav links have vertical padding so they're easy to tap.
- **Form inputs are 16px on phones.** iOS Safari zooms the page when you focus a field with text smaller than 16px. `Input` and `Textarea` use `text-base` and drop to `text-sm` only from `md` up. Shared form fields (`fieldClass`) inherit the 16px body size. Don't set inputs to `text-sm` without the `md:` prefix.
- **Mobile keyboards.** Phone fields use `type="tel"`, emails `type="email"` and profile links `type="url"`, so phones show the right keyboard.
- **Viewport units.** The home hero and the video lightbox use `svh` units, so the mobile browser's address bar doesn't push content off-screen. The pinned desktop reel uses `h-screen`, which is fine because it only renders from `lg` up.

### Checking layouts yourself

1. Run `npm run dev` and open the LAN URL on a phone, or use your browser's device toolbar.
2. Check each route at 320px (the narrowest common phone), 375px, 768px and 1024px.
3. Things to look for: no sideways scrolling, nothing clipped at the right edge, the footer wordmark fully visible, and forms usable with one thumb.
4. In DevTools, `document.documentElement.scrollWidth > innerWidth` in the console tells you if anything is overflowing horizontally.

## Motion and accessibility

- **Smooth scrolling.** `components/motion/SmoothScroll.tsx` runs Lenis for inertial scrolling. It is turned off when the visitor's system asks for reduced motion. `setScrollLocked()` pauses it while the mobile menu or video lightbox is open.
- **Animation primitives** live in `components/motion/primitives.tsx`: `Reveal`, `Stagger` / `StaggerItem`, `SplitText`, `CountUp`, `SectionHeading`, `Eyebrow`, and the shared easing curve `EASE`.
- **Reduced motion** is respected in three places: Lenis is skipped, `CountUp` shows the final number straight away, and a global CSS rule shortens all CSS animations and transitions.
- **Video.** Previews are muted, `playsInline` and only play while on screen (IntersectionObserver). The lightbox closes with Escape, the close button or a click outside the video.
- Decorative layers (the video wall, the footer wordmark) are `aria-hidden`. The menu button exposes `aria-expanded`.

## Lead capture (Supabase)

The three forms call helpers in `src/lib/leads.ts`, which insert into:

| Form | Table |
| --- | --- |
| Contact | `contact_submissions` |
| Brand enquiry | `brand_enquiries` |
| Creator registration | `creator_applications` |

The schema and policies are in `supabase/migrations/20261208000000_lead_capture.sql`. Row-level security lets anonymous visitors **insert only**. Nobody can read submissions through the public key, so the helpers never chain `.select()` after an insert. Read submissions in the Supabase dashboard (Table editor), which uses the service role.

**Setting up a project.** The Supabase project this repo was originally connected to (`ixrguufqdgzitsgdtawl`) no longer exists, so forms show an error toast until you connect a new one:

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run the migration file above, or run `supabase db push` with the Supabase CLI after updating `project_id` in `supabase/config.toml`.
3. Put the new URL and anon key in `.env` (see [Environment variables](#environment-variables)) and restart the dev server.
4. Submit each form once and confirm the rows appear in the Table editor.

If you change a table, regenerate `src/integrations/supabase/types.ts` with `supabase gen types typescript`.

## Brand films (video studio)

The six 10-second vertical films on the site are built as code in `video-studio/`. Each folder is a [HyperFrames](https://hyperframes.heygen.com) project.

```bash
cd video-studio/runwal
npx hyperframes@0.10.20 preview                   # edit in the browser
npx hyperframes@0.10.20 render -o renders/runwal.mp4
../publish.sh runwal 8.5                          # 720p web copy + poster frame -> public/videos/
```

`publish.sh` needs `ffmpeg` on your PATH. It writes `public/videos/<slug>.mp4` and `<slug>.jpg`. To show a new film, add an entry with the same `slug` to `videos` in `src/data/site.ts`. See `video-studio/README.md` for the full list.

The films are concept creatives: prices, discounts and handles are illustrative. Check copy with each brand before using it publicly.

## Deployment

`npm run build` produces a static site in `dist/`. Any static host works. Because routing happens in the browser, configure the host to serve `index.html` for unknown paths:

- **Vercel:** add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Netlify:** add `public/_redirects` containing `/*  /index.html  200`
- **Other hosts / Nginx:** `try_files $uri /index.html;`

Set the `VITE_SUPABASE_*` variables in the host's environment settings, since they are baked in at build time. The project started on Lovable, so publishing from Lovable also still works.

The build warns that the main JavaScript chunk is larger than 500 kB. It still works. If load time matters, lazy-load the routes with `React.lazy`.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| Forms always show an error toast | No live Supabase project, the migration hasn't been run, or `.env` points at the old project. See [Lead capture](#lead-capture-supabase). |
| Page refresh on `/work` returns 404 in production | The host isn't rewriting unknown paths to `index.html`. |
| Videos don't play | The `slug` in `site.ts` doesn't match a file in `public/videos/`, or the file isn't H.264 MP4. |
| Page scrolls sideways on a phone | Something is wider than the screen. Look for fixed widths, a missing `min-w-0` on a flex or grid child, or `Npx` / `Nfr` grid tracks that should be `minmax(0, …)`. |
| Scrolling feels stuck after closing a modal | Something called `setScrollLocked(true)` without unlocking. |
