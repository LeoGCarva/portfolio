# CONTEXT.md — Portfolio

Reference document for the project: what the site is, how the pieces fit together, why each decision was made, and **the history of every change**. Read this file before changing anything. Whenever something changes, update the affected section and add an entry to the [Changelog](#11-changelog). This document and the site's copy are in English (the copy was Portuguese until 2026-12-14). Artboard names from the design canvas stay in Portuguese, as they are in the canvas.

---

## 1. Overview

Leonardo Carvalho's personal portfolio as a front-end developer. It is **one long page** with anchor links:

| Anchor | Section | What it shows |
| --- | --- | --- |
| `#top` | Hero | Name, role, intro sentence, availability, "View projects" and CV buttons, over a full-bleed space photo **picked at random on each visit** from 4 photos, with its credit |
| `#projects` | Projects | A featured project (big screenshot) and 3 more in a grid, each with tags and "View live" / "Code on GitHub" links |
| `#about` | About | Photo, intro sentence, two paragraphs, and the Stack (three groups) |
| `#experience` | Experience | Jobs, newest first, then education and languages |
| `#blog` | Blog | The latest posts (up to 3) of the Study Journal (Leonardo's blog, another project) |
| `#contact` | Contact | Email, LinkedIn, GitHub, the CV and a contact form that sends an email |

The CV (`public/resume.pdf`) is offered in five places: the top bar, the hero, Experience, Contact and the menu.

---

## 2. Stack and versions

| Piece | Choice | Version | Why |
| --- | --- | --- | --- |
| Framework | Next.js (App Router, Turbopack) | 16.4.6 | Server-side fetch of the blog posts (no CORS), Server Action for the form, image optimization, full HTML for SEO and link previews |
| UI | React | 19.3.0 | — |
| Styles | Tailwind CSS v4 | 4.3.3 | Tokens in CSS (`@theme`), same as Leonardo's other projects |
| Validation | zod | 4.x | Contact form |
| Email | Resend | 6.x | Sends the contact form messages |
| Language | TypeScript | 5.9 | — |
| Package manager | pnpm | 12.21 | — |

`next.config.ts` has **`cacheComponents: true`** (with `partialPrefetching: true`), the Next 16 default from `create-next-app`. With it, data is dynamic by default and must either be cached with `'use cache'` or wrapped in `<Suspense>` (see §9).

---

## 3. Folder structure

```
portfolio/
├─ CONTEXT.md          # this file
├─ CLAUDE.md           # tells Claude Code to read this file first (and imports AGENTS.md)
├─ AGENTS.md           # Next.js agent rules (written by next dev; read node_modules/next/dist/docs)
├─ .env.example        # template for .env.local (see §7)
├─ next.config.ts
├─ public/
├─ scripts/
│  └─ subset-hero-font.py # rebuilds the hero name's font file (run it when the name changes; see §4, Fonts)
└─ src/
   ├─ assets/fonts/     # newsreader-hero.woff2: the hero name's font, only the letters of the name (4 KB)
   ├─ assets/hero/      # the 4 hero photos (imported, so Next knows their size)
   ├─ app/
   │  ├─ actions.ts     # Server Action sendMessage (contact form → Resend)
   │  ├─ layout.tsx     # fonts (next/font), <html lang="en">, metadata
   │  ├─ page.tsx       # the landing page
   │  └─ globals.css    # Tailwind v4 tokens and custom utilities (see §4)
   ├─ components/
   │  ├─ CvLink.tsx     # download link to the CV, or a dimmed "(coming soon)" span while the PDF is missing
   │  ├─ Hero.tsx       # hero; the photo + credit stream in per request and wait for the file to load
   │  ├─ ScrollReveal.tsx # client: reveals the [data-reveal] blocks as they scroll into view (see §4, Motion)
   │  ├─ Section.tsx    # Section (anchor + title + aside), SectionAside, ExternalLink (↗), ImageSlot, link/button classes
   │  ├─ sections/      # one component per page section
   │  │  ├─ About.tsx
   │  │  ├─ Blog.tsx      # async server component: latest Study Journal posts
   │  │  ├─ Contact.tsx   # email, links and the form
   │  │  ├─ ContactForm.tsx # client: useActionState + field errors
   │  │  ├─ Experience.tsx # jobs, then Education and Languages
   │  │  └─ Projects.tsx  # featured project + grid
   │  ├─ SiteHeader.tsx # client: fixed top bar (looks, hide on scroll; links from 1000px) + full-screen menu (<dialog>)
   │  ├─ SiteFooter.tsx
   │  └─ icons.tsx      # line icons (menu, close, down arrow, the ↗ after external links)
   ├─ content/
   │  ├─ about.ts       # About: photo, caption, intro sentence, two paragraphs, Stack groups
   │  ├─ experience.ts  # jobs, newest first; education; languages
   │  ├─ projects.ts    # the projects (first = featured): summary, role, tags, image, live and code links
   │  ├─ heroes.ts      # the 4 hero photos: alt text, credit, position, opacity
   │  └─ site.ts        # name, role, intro, email, links, availability, reply time, CV path, section list
   └─ lib/
      ├─ cv.ts          # hasCv: whether public/resume.pdf exists (checked at prerender)
      ├─ format.ts      # long dates in English ("November 30, 2026", Brasília time)
      ├─ hero.ts        # pickRandomHero(): connection() + Math.random()
      └─ study-journal.ts # getLatestPosts(): cached fetch of the blog API
```

---

## 4. Design source

- **Canvas:** "Portfólio Front-end — Direções de estilo" on Claude Design (artifact `30a8bc11-95dd-4681-bfaa-f583f4fc5b43`, https://claude.ai/artifact/71W3u7nirKzjUYhxdrDpLi).
- **Layout followed:** artboard **"9.2 · Landing otimizada para recrutadores"** (`project/Landing-4.dc.html`), since 2026-12-10. A white page in black text; the hero and the menu are black. Until then the site followed 9.1 (`project/Landing-3.dc.html`).
- **Hero photos:** taken from the home artboards **1.1–1.4** instead of 9.2's own photo (SMACS 0723).

| Hero | Artboard | Photo | Opacity / position |
| --- | --- | --- | --- |
| `jatos` | 1.1 · Jatos (Hubble) | Galaxy Hercules A | 1 · 50% 50% |
| `campo-profundo` | 1.2 · Campo profundo (Webb) | Field around quasar J0100+2802 | 0.85 · 50% 50% |
| `netuno` | 1.3 · Netuno (Webb) | Neptune and its rings | 1 · 50% 30% |
| `ultra-deep-field` | 1.4 · Ultra Deep Field (Hubble) | Hubble Ultra Deep Field | 0.8 · 50% 50% |

Photos: copied byte-for-byte from the design's assets (same SHA-256). They are NASA/ESA/CSA/STScI images; the credit line from each artboard is shown with the photo.

**Not used:** the multi-page "Jatos" artboards (2–8), the light ("claro") variants, the project layouts 3.1–3.7, Landing 9 and 9.1.

### Fonts (`src/app/layout.tsx`, self-hosted: Newsreader and Jost through `next/font/google`, the hero name's font through `next/font/local`)

| Role | Font | Tailwind class | Notes |
| --- | --- | --- | --- |
| Titles: sections (300), featured project, lead, email, menu (300); jobs, projects, posts, Stack (400) | Newsreader | `font-display` | The whole variable font (weights 200–800 + `opsz`), `display: swap`, **not preloaded** |
| Hero name only | Newsreader, cut down (`src/assets/fonts/newsreader-hero.woff2`) | `font-hero` | Light 300, `opsz` axis; only the letters of the name; `display: block` |
| Interface and body text | Jost | `font-sans` (default) | Body size 17px |

**Hero name font.** The full Newsreader file is 129 KB (weights 200–800 plus `opsz`). On a phone on slow 4G it finished at ~2.4s, so the name painted at ~0.9s in a fallback (a regular-weight serif) and then visibly changed to the light Newsreader, after the page looked done. `scripts/subset-hero-font.py` (fonttools) keeps only weight 300 (axis pinned), the `opsz` axis (so `font-optical-sizing: auto` still picks the display cut), the glyphs of `firstName` + `lastName` from `site.ts` with their kerning, and the OFL copyright/license fields: **4 KB**, preloaded, done before the CSS on that same phone (0.53s). The name is painted in its own font from the first frame. `display: block` is safe because the name starts invisible (hero entrance); if the file took more than ~3s, the matched fallback in `globals.css` would take over.

- **If the name in `site.ts` changes, run the script again** (`pip install fonttools brotli`, then `python3 scripts/subset-hero-font.py`): letters missing from the file would show in the fallback font.
- Source: the variable `Newsreader[opsz,wght].ttf` from the google/fonts repository (SIL Open Font License 1.1, no reserved font name), downloaded by the script.

**Title font.** 9.2 sets every title in Newsreader (300 and 400). `next/font/google` only includes the `opsz` axis with the whole weight range (`weight: "variable"`; a range like `"300 400"` drops the axis), and `opsz` is what gives the large sizes their fine display cut, so the titles load the whole variable font (~129 KB, Latin subset). It is not preloaded: the first title is below the hero, so it doesn't compete with the hero photo, and the matched fallbacks below hold the layout until it arrives.

- **Two families, on purpose.** `next/font/local` names its family after the JavaScript variable. Family names ignore case, so a local font in a variable called `newsreader` would merge with Google's `Newsreader` and the hero name could be drawn with the big file. The variable is `newsreaderHero` (family `newsreaderHero`); keep it different.

#### Fallback fonts (`globals.css`): no layout shift when the fonts arrive

The fonts load with `display: swap`, so text first shows in a local font and then swaps. So that the swap moves nothing, each web font has **metric-matched fallbacks**: `@font-face` rules over a local font, with `size-adjust` (the web font's width over the local font's, measured on the site's own text) and the web font's ascent and descent (`ascent-override` / `descent-override`, divided by `size-adjust`). The stacks in `@theme inline` try them in order; a face whose local font isn't installed is skipped.

| Web font | Windows, macOS, iOS | Android, ChromeOS | Linux |
| --- | --- | --- | --- |
| Jost (400, plus a face for 500, which is wider) | Arial | Roboto | DejaVu Sans |
| Newsreader, hero name (300, measured on "Leonardo Carvalho") | Times New Roman | Noto Serif | DejaVu Serif |
| Newsreader, titles (a face for 300 and one for 400, each measured on its titles at their size on a 1440px window) | Times New Roman | Noto Serif | DejaVu Serif |

- They replace next/font's own fallback (`adjustFontFallback: false` in `layout.tsx`). That one only knows Arial and Times New Roman, so Android and Linux got an unadjusted font, and it is matched to average English text: the hero name came out 13px narrower and a Blog title wrapped to two lines.
- **Turbopack ignores `adjustFontFallback: false`** (Next 16.4.6; webpack honors it) and still lists its fallback in `--font-jost` etc. So `layout.tsx` sets `--font-jost`, `--font-newsreader` and `--font-newsreader-display` again as an inline style on `<html>`, with only the web font's own family (`primaryFamily()`).
- **Measure again when a font, a weight or the hero name changes.** Load the page, add the local font as a `FontFace`, and divide the width of the same text in the web font by its width in the local font: that is `size-adjust`. Ascent/descent of the web fonts, in em: Jost 1.07 / 0.375, Newsreader 0.735 / 0.265. Liberation Sans/Serif have the same widths as Arial/Times New Roman, so they stand in for them on Linux. The title faces were measured on 2026-12-10 with Liberation Serif, Noto Serif and DejaVu Serif loaded as `FontFace`s from their files.
- **Max-widths are in `em`, never `ch`.** `ch` is the width of "0" in the font in use, so a `max-w-[40ch]` paragraph changed width (and re-wrapped) when the web font replaced its fallback. Jost's "0" is 0.6em and light Newsreader's 0.5736em: the design's 44ch is `26.4em`, the lead's 24ch in Newsreader is `13.77em`, and so on.

### Colors (`src/app/globals.css`, `@theme`)

The page is white; the hero and the menu are black and have their own `dark-` tokens.

| Token | Hex | Used for |
| --- | --- | --- |
| `white` (Tailwind's) | `#FFFFFF` | Page background, text on black buttons |
| `black` (Tailwind's) | `#000000` | Page text and links, the form button, "New" badge, current job period; hero and menu background |
| `muted` | `#6B6B6B` | Support text, labels, kickers, footer |
| `soft` | `#3D3D3D` | Project summaries and tags, current job's impact text, form status, primary button hover |
| `line` | `#E2E2E2` | Borders, rules between rows and blocks, tags, the white top bar's bottom edge |
| `field` | `#C4C4C4` | Form field underline at rest (black on focus) |
| `dim` | `#A6A6A6` | Input placeholders |
| `faint` | `#B0B0B0` | "Coming soon" row in the Blog (only when there are no posts) |
| `surface` | `#F4F4F4` | Empty image slots (white instead on the About band) |
| `band` | `#F9F9F7` | Background of the About and Blog sections |
| `link-hover` | `#4A4A4A` | Links on hover |
| `error` | `#B3261E` | Form errors (not in the design; about 6.5:1 contrast on white) |
| `ivory` | `#F2F0EC` | Hero and menu text, light buttons ("View projects", menu CV button) |
| `dark-body` | `#D9D6D0` | Hero intro sentence |
| `dark-soft` | `#B8B8B8` | Hero role line and availability line |
| `dark-muted` | `#8C8C8C` | Hero photo credit and short line |
| `dark-dim` | `#777777` | Menu links at rest |
| `dark-line` | `#262626` | Menu footer border |

- Links are black (`a` in `globals.css`); links on black set `text-ivory` or `text-white` themselves. The focus outline uses `currentColor`, so it is black on the page and ivory on the hero and menu.
- `colorScheme` is `light` (`layout.tsx`), the menu `<dialog>` has `scheme-dark`. `themeColor` stays black because the site opens on the black, full-screen hero.
- The placeholder gray (`#A6A6A6`) and "Coming soon" (`#B0B0B0`) are below 4.5:1 on white; kept as designed.

### Custom utilities (`globals.css`)

| Utility | Value |
| --- | --- |
| `gutter-x` | side padding of the top bar, the menu and the hero, `clamp(20px, 5vw, 96px)` (the hero credit and menu footer use the same value) |
| `gutter-section` | side padding of the sections, `clamp(24px, 10vw, 192px)` (the footer's side margin is the same) |
| `section-py` | space above and below a section `clamp(56px, 5vw, 96px)` |
| `section-gap` | gap between a section's blocks `clamp(40px, 3vw, 56px)` |
| `type-section` | section title: Newsreader 300, `clamp(44px, 4vw, 72px)`, line height 1, tracking -0.03em |
| `bar-motion` | the top bar's transitions from 9.2: `translate` 350ms `cubic-bezier(.2, .7, .2, 1)` (slides away and back), background, text and border color 250ms `ease` |
| `animate-nudge` | the scroll cue arrow bobbing up and down |
| `ease-out-quint` | `cubic-bezier(0.23, 1, 0.32, 1)`, the strong ease-out of every entrance (also `var(--ease-out-quint)`) |
| `ease-out-sine` | `cubic-bezier(0.61, 1, 0.88, 1)`, a gentle ease-out for the slow fade of the hero photo |

Reduced motion turns off every animation, transition and smooth scroll, except the entrances, which keep only a short fade (see Motion).

### Motion (`globals.css` + `ScrollReveal.tsx`)

Not in the design. Two kinds, both seen once per visit, both only on opacity, transform, filter or clip-path (nothing moves the layout):

**Hero entrance, on load.** Two independent clocks, so the text never waits for the photo and the photo is never seen half loaded.

*Text*: CSS keyframes on `data-enter="…"` attributes, so it starts with the first paint, before any JS, and runs on the compositor while the page hydrates. Keyframes only have a `from` (each element animates to its own styles) and use `backwards`, so nothing is left on the element afterwards. The name leads; the rest follows with shrinking gaps:

| `data-enter` | Element | Starts | Duration | Motion |
| --- | --- | --- | --- | --- |
| `first` | "Leonardo" | 80ms | 800ms | fade + 24px rise + blur 6px → 0 |
| `last` | "Carvalho" | 190ms | 800ms | same |
| `rule` | Short line | 300ms | 600ms | draws out from its center (clip-path) |
| `role` | "Frontend developer" | 370ms | 600ms | fade + 10px rise |
| `intro` | Intro sentence | 430ms | 600ms | fade + 10px rise |
| `status` | Availability line | 480ms | 600ms | fade + 10px rise |
| `actions` | "View projects" + CV buttons | 520ms | 600ms | fade + 10px rise |
| `cue` | Scroll arrow | 560ms | 600ms | fade + 10px rise |
| `bar` | Sticky top bar (`SiteHeader`) | 560ms | 600ms | fade |

*Photo*: waits for its file, then fades in slowly from the black hero; its credit follows.

| Element | Starts | Duration | Motion |
| --- | --- | --- | --- |
| Photo | when the image file has loaded | 1600ms, `ease-out-sine` | fade from black to its own opacity |
| Credit | 400ms after the photo | 800ms | fade |

- `RandomPhoto` wraps the photo and credit in `<div data-photo="loading">` followed by a tiny inline `<script>`. The script runs as soon as the browser reads it (it doesn't wait for React or Next's JS, which on a slow phone arrive ~0.5s after the photo) and sets `data-photo="ready"` on the image's `load` event, or at once if the image is already complete.
- `globals.css` hides the wrapper's children while `loading`, only under `@media (scripting: enabled)`: with JS off, the photo simply shows. `opacity: 0 !important` there beats the photo's own inline opacity.
- The wrapper has `suppressHydrationWarning` because the script changes its attribute before React hydrates. A `<script>` rendered by a Server Component and hydrated from the HTML doesn't trigger React's "script tag" warning (that only fires when the client creates one).
- If the image fails to load, the hero stays black behind the text.
- Why not `next/script` with `beforeInteractive`: in the App Router its inline scripts are queued (`self.__next_s`) and run by Next's runtime, so they would wait for the JS too.
- **Cost, LCP:** Chrome counts an element that fades in from opacity 0 when its fade ends. LCP moved from the name at first paint (~0.3s on desktop) to the end of the photo's fade (~1.9s on desktop; 0.95–1.5s on a throttled phone in 3 runs). It is still under Google's 2.5s "good" line; a shorter photo fade lowers it.

**Scroll reveals.** Elements marked `data-reveal` fade and rise into place once, when their top passes 90% of the screen height:

| Marker | Used on | Motion |
| --- | --- | --- |
| `data-reveal="title"` | Section titles (`Section`, Contact) | fade 700ms + 32px rise 1000ms |
| `data-reveal` | Asides, content blocks, the featured project and each grid project, the Stack, Experience and Blog rows, Education and Languages, the Contact lines and form | fade 600ms + 16px rise 800ms |
| `data-reveal="image"` | About photo (or its empty slot) | fade + wipe from the top (clip-path) 1000ms |

- `ScrollReveal` (rendered once in `page.tsx`) runs after hydration. It hides (`data-reveal-pending`) **only the elements still below the screen**, so anything already on screen (a reload mid-page, a `#link`) never flickers, and without JS nothing is ever hidden.
- Elements that come into view in the same frame are staggered in page order: 0, 100, 180, 240, 280, 300ms (shrinking gaps, so it reads as one wave; the 6th on arrive with the last). On desktop this staggers a title and its aside, or the three grid projects; on phones they stack and arrive one by one.
- The observer's `rootMargin` has a huge top margin, so an element skipped by a jump (a menu link, the End key) counts as in view and is revealed with no delay, never left hidden above the screen.
- Only elements in the HTML when the page hydrates are picked up. Don't mark something that streams in later through `<Suspense>`.
- The hiding rule is screen-only, so printing shows everything.
- **Reduced motion:** the hero text is a 400ms fade with no delays (everything appears together), the photo and credit a 400ms fade once the file has loaded; reveals keep a 400ms opacity fade with no movement and no stagger.
- To add a reveal, put `data-reveal` on a block-level element that has no transform or transition of its own (the attribute sets `transition` on opacity and transform). Mark one container per group, not a container and its children.

### Hero (`Hero.tsx`)

- Height: **at least the full screen** on every device (`min-h-svh`, i.e. `100svh`: the viewport with the mobile browser bars showing), and taller if its text needs it. 9.2 uses `min-height: clamp(720px, 56.25vw, 1080px)`; the full-screen height from 2026-12-09 is kept instead.
- As in 9.2 the text sits in the page flow, centered, with 120px of padding above (under the bar) and 150px below, which keeps it clear of the scroll arrow and the photo credit at any height. Order: name, short line, role, intro sentence (`site.intro`, max 40ch = 24em), availability line (glowing ivory dot + `site.availability`), then "View projects" (ivory, → `#projects`) and "Download resume (PDF)" (outlined, `CvLink`). The buttons wrap to two rows on phones.
- Known issue: between about 768 and 1480px wide, the two long credits (`jatos`, `campo-profundo`) wrap to 3 lines and overlap the scroll arrow. Not fixed yet.
- Everything is prerendered except `RandomPhoto`, which sits in `<Suspense fallback={null}>`: it calls `pickRandomHero()` (`connection()` + `Math.random()`), then renders the `next/image` photo (`fill`, `sizes="100vw"`, `loading="eager"`, `fetchPriority="high"`, no blur placeholder: the photo stays hidden until it has loaded, see Motion) and its credit, inside the `data-photo` wrapper (`absolute inset-0`, so `fill` and the credit position against the full hero). The build marks `/` as **Partial Prerender** (◐).
- Black background of its own (`bg-black text-ivory`), on the white page. `data-hero` on it tells `SiteHeader` where it ends (the bar turns white past it).
- Overlays from 9.2: black radial ellipse behind the text (46% × 44% at 50% 52%), a 200px dark band at the top (black 85% → 0, so the see-through bar reads white) and a 240px fade to black at the bottom.
- Scroll arrow (round, → `#projects`): bottom center; hidden at 700px wide and below, where the buttons already lead down.

### Sections (`Section.tsx` + `sections/`)

- Order, as in 9.2: Projects, About, Experience, Blog, Contact. There is no resume section any more: its education and languages moved to Experience, its tools became the Stack in About, and the PDF is linked from five places (see CV links).
- Every section uses `<Section id title aside band>`: `aria-labelledby` on the title, `gutter-section`, `section-py` and `section-gap` spacing. The aside (intro, max 44ch = 26.4em, + an underlined link) sits right of the title and wraps under it on narrow screens.
- **Bands:** About and Blog have an off-white background (`band`, `#F9F9F7`) across the whole width, so the page alternates white and off-white. The empty photo slot in About is white there. The footer follows Contact with no margin (the section's bottom padding is the space).
- **`scroll-margin-top: 72px`**, as in 9.2: a link lands the section 72px down the screen, under the 96px white bar, so the title clears the bar by the section's top padding. That needs the bar on screen after the jump, which `SiteHeader` makes sure of (see Header). After "View projects", the last 72px of the black hero sit under the bar, which shows them as a light gray (it is 94% opaque, as designed).
- Links to other sites use `ExternalLink`: new tab, "(opens in a new tab)" for screen readers, and a drawn ↗ (an SVG sized in em: Jost has no ↗ glyph, so the character would come from a different system font on each OS). While the URL is a `[placeholder]` it points to `#` in the same tab.
- **Projects** (server component, no JS): the first project in `projects.ts` is **featured**: 16:10 screenshot (`flex: 1.5 1 520px`) beside the text (kicker "Featured project, category, year", name in light Newsreader, summary, "My role", tags, links). The others go in a grid below a line (`repeat(auto-fit, minmax(min(100%, 320px), 1fr))`: 3 columns on desktop, 1 on phones), each with screenshot, kicker, name, one-line summary, tags and links. "View live" / "Code on GitHub" have an `aria-label` with the project's name ("View Moedinha live", "Moedinha code on GitHub"). An empty screenshot slot reads "[Name screenshot]" (a placeholder name loses its own brackets there). The grid has 8px of bottom padding so the last links' underlines stay inside the section.
- **About:** 4:5 photo slot (or the real photo via `next/image`), intro sentence in light Newsreader (max 24ch = 13.77em), two muted paragraphs, then the **Stack** below a line: an `h3` and one column per group (`about.stack`).
- **Experience:** aside link "Download full resume (PDF)" (`CvLink`). Rows: period (180px, "2023 – present", "2022 – 2023": `jobPeriod()` / `yearRange()` in `experience.ts`, en dash) | role in Newsreader + company | impact + stack. The current job (first, no `end`) has a black period and darker impact text (`soft`). Then **Education** (school, "2022 – 2027") and **Languages** ("English, fluent": levels are lowercase because they follow a comma) side by side.

### CV links (`CvLink.tsx` + `lib/cv.ts`)

- `lib/cv.ts` checks `existsSync(public/resume.pdf)` once, when the page is prerendered (synchronous I/O is allowed in the static shell); **rebuild after adding the PDF**. It uses `node:fs`, so only server components import it; `page.tsx` passes `hasCv` to `SiteHeader` (a client component) as a prop.
- `CvLink` renders a `download` link to `site.cvPdf`, or, without the file, a dimmed span (`aria-disabled`, `pointer-events: none`, "(coming soon)" for screen readers), so there is never a dead link. It has no hooks, so server and client components can both use it.
- Used in the top bar ("Download resume", from 1000px), the hero ("Download resume (PDF)"), Experience ("Download full resume (PDF)"), Contact ("Resume (PDF)") and the menu footer ("Download resume (PDF)").

### Blog (`sections/Blog.tsx`)

- Aside: intro + "Open Study Journal ↗" (new tab).
- Each post is one row-wide link (new tab): date ("November 30, 2026") + reading time ("1 min read") (+ "New") | Newsreader title (underlined on hover) + excerpt. The Study Journal is in English like the page, so title and excerpt need no `lang` of their own; add `lang` there if posts ever switch language.
- Up to 3 posts, as many as there are (9.2 dropped the "Coming soon" filler). Only when the API returns none, one "Coming soon" row shows, so the section is never empty (not in the design).

### Contact (`sections/Contact.tsx` + `ContactForm.tsx`)

- Centered, as in 9.2: title, intro (with `site.replyTime`), the email as a big light Newsreader link, LinkedIn ↗, GitHub ↗ (new tab once they are real URLs) and "Resume (PDF)" (`CvLink`), then the form with underline-only inputs.
- `ContactForm` uses `useActionState(sendMessage)`: the button shows "Sending…" and is disabled while sending; each field gets `aria-invalid` + its error message (`aria-describedby`); a `role="status"` line below the button announces the result.
- React 19 resets a form after its action runs; on error the action returns the typed `values`, which go back in as `defaultValue`, so nothing is lost. On success the form is cleared.
- Nothing moves when the form answers. Each field always ends with a reserved 20px line for its error (the gaps around it shrank by as much: 6 + 20 + 2 = the design's 28px). The button stacks "Send message" and "Sending…" in one grid cell, so it keeps the longer label's width. The status line has two lines reserved, since the longer messages wrap on phones.

### Header and menu (`SiteHeader.tsx`)

- 96px bar fixed at the top, over the hero: **Leonardo Carvalho** (→ `#top`) | the section links (centered) | an outlined **Download resume** button (`CvLink`). Below 1000px wide, the links and the CV button give way to a **Menu** pill.
- **Three looks** (`barLooks`), as in 9.2:
  - over the hero: see-through, white text, Menu pill with a white 50% border and a white 16% dot;
  - once the hero's bottom edge is above the bar's: white 94% with a 12px backdrop blur, black text, a `line` bottom border, pill border black 25%, dot black 6%;
  - before hydration (and with JS off), when the bar doesn't know where it is yet: white with `mix-blend-mode: difference`, which reads white on the hero and black on the page. The switch from it causes no animation: `bar-motion` is only added a frame after the first real look.
- **Hides while scrolling down** past the hero (`translate: 0 -100%`) and comes back as soon as the page scrolls up (6px of slack each way), as in 9.2. It never hides over the hero or with the menu open, and focus coming into it brings it back.
- Not in the design: it **stays on screen through a jump to a section** (an in-page link, a page opened at `/#section`, back/forward), until `scrollend` or 1.5s. The design's own logic hid it on every jump down, which left the 72px scroll margin as a strip of the block above (on "View projects": the hero's arrow and credit).
- It is `position: fixed`, not `sticky` as in 9.2: Chrome scrolls a focused element into view, and Tab into the hidden sticky bar sent the page back to the top. A fixed bar is never scrolled to.
- Name, links and CV button use `text-inherit` / `border-current`, so they follow the bar's 250ms color change; the Menu pill's border and dot have their own 250ms transitions.
- The menu is a native `<dialog>` opened with `showModal()`. The browser traps focus in it, makes the page behind inert, closes it on **Esc** and gives focus back to the Menu button. `html:has(dialog[open])` stops the page from scrolling behind it.
- Inside: the name and a **Close** pill (ivory 50% border, transparent), the section links in light Newsreader (`dark-dim`, ivory on hover/focus), and a footer with the email and an ivory "Download resume (PDF)" button.
- Below 360px wide the pills show only their icon (the button keeps its `aria-label`).
- Section links come from `sections` in `site.ts`. In the menu, a click closes the dialog first, then scrolls to the section with `scrollIntoView()` (which respects reduced motion) and updates the URL hash; the bar's links are plain anchors (smooth scroll from CSS).
- `scrollbar-gutter: stable` on `html`: locking the scroll removes a classic (Windows-style) scrollbar, and without the reserved gutter the menu's bar was 15px wider than the page's, so "Close" sat 15px right of "Menu".

---

## 5. Content still to fill in

Placeholders in square brackets (`[Your photo]`, `[Category]`…) come from the design (translated to English) and wait for real content. All of it lives in `src/content/`:

| File | What to fill in |
| --- | --- |
| `site.ts` | email, LinkedIn URL, reply time (name, role, intro, availability and GitHub are set). The email shows big in Contact and in the menu |
| `about.ts` | photo (put it in `src/assets/` and import it), caption, two paragraphs (the intro sentence and the Stack are set) |
| `experience.ts` | each job's impact and the 2022–2023 job's stack (leave `end` out for the current job; periods, roles, education and languages are set) |
| `public/resume.pdf` | the full CV. Until it exists the five CV links are dimmed and not links; **rebuild/redeploy after adding it** (the check runs when the page is prerendered) |
| `projects.ts` | 4 projects (the first is featured). Moedinha is partly filled (category, year, tags, code link to the `porquinho` repo: check that the repo is public); add its summary, role, live URL and a 16:10 screenshot (`src/assets/projects/`), and the other 3 |

`site.ts` exports `isPlaceholder()`: the email link (`emailHref`) and external links (`ExternalLink` in `Section.tsx`) point to `#` while their value is still a `[placeholder]`.

---

## 6. Data and integrations

- **Study Journal** (Leonardo's blog, `~/projects/blog`): `GET https://study-journal.up.railway.app/api/posts` returns the published posts, newest first. (The `…-production-37c79656` URL written in the blog's CONTEXT.md returns 404; this one works.)
  - `lib/study-journal.ts` → `getLatestPosts(3)` is a `'use cache'` function. It fetches on the **server** (so the blog API's CORS list doesn't matter), validates the fields with zod (`slug`, `title`, `excerpt`, `publishedAt`, `readingMinutes`), builds each post URL (`/posts/<slug>`) and flags the newest post as **New** if it is at most 14 days old.
  - Success → `cacheLife('hours')`: part of the prerendered page, refreshed in the background at most once an hour (build output: revalidate `1h`, expire `1d`).
  - Failure (8 s timeout, HTTP error, bad JSON) → one retry after 1.5 s (the Railway service sleeps when idle), then `[]` with `cacheLife('minutes')`, so the section shows only its "Coming soon" row and tries again soon. The page never breaks because of the blog.
- **Resend:** sends the contact form to Leonardo's inbox (`app/actions.ts` → `sendMessage`).
  - Validation with zod on the server (name 2–100, valid email, message 10–5000 characters); the inputs also have `required`/`type="email"`/`maxLength` so the browser catches the obvious cases first.
  - Hidden **honeypot** field `website`: if filled (bots), the action pretends it worked and sends nothing.
  - The email ("Portfolio: message from <name>") goes to `CONTACT_TO_EMAIL` with `replyTo` set to the visitor, so "Reply" answers them directly.
  - Without `RESEND_API_KEY` or `CONTACT_TO_EMAIL`, the form shows "The form isn’t set up yet…" and logs `[contact] … is not set` on the server.
  - The default sender `onboarding@resend.dev` only delivers to the email of the Resend account itself; to send from your own address, verify a domain in Resend and set `CONTACT_FROM_EMAIL`.

---

## 7. Environment variables

Copy `.env.example` to `.env.local` (git ignores `.env*` except the example).

| Variable | Required | Default | Used for |
| --- | --- | --- | --- |
| `STUDY_JOURNAL_URL` | no | `https://study-journal.up.railway.app` | Base URL of the blog API and post links |
| `RESEND_API_KEY` | for the form | — | Sending the contact email |
| `CONTACT_TO_EMAIL` | for the form | — | Inbox that receives the contact messages |
| `CONTACT_FROM_EMAIL` | no | `Portfolio <onboarding@resend.dev>` | Sender; needs a domain verified in Resend |

---

## 8. Running and deploying

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # type check + production build
pnpm lint
pnpm start    # serve the production build (after pnpm build)
```

- **Stop any running `pnpm start` before `pnpm build`.** An old server keeps running against the new `.next` folder: it serves HTML that points to CSS/JS chunks that no longer exist (404s, an unstyled and shorter page) and, when its cached blog data revalidates, it can write its old page over the new one. If that happens: stop the server, delete `.next` (except `.next/dev`, used by `pnpm dev`), build again.
- The Study Journal is fetched **during the build** too, so `pnpm build` needs internet access; without it the build still passes and the Blog shows only "Coming soon" until the next refresh (about a minute after the site starts serving).
- Deploy target: Vercel (not set up yet). Add the variables from §7 in the project settings.

---

## 9. Decisions and trade-offs

| Decision | Reason | Cost / watch out |
| --- | --- | --- |
| **Next.js** instead of Vite | The Study Journal API only accepts browser requests from its `CORS_ORIGINS`; a server fetch avoids that. Also Server Actions for the form and full HTML for SEO | Needs a Node host (Vercel) instead of any static host |
| New folder `~/projects/portfolio` | The old `~/projects/Portifolio` holds earlier static projects and stays untouched | Two similar folder names |
| `cacheComponents` kept on (Next 16 default) | Static shell + streaming: the page is prerendered and only the random hero photo is rendered per request | Random values and fetches need `connection()` + `<Suspense>` or `'use cache'`, or the build fails |
| Hero photos in `src/assets/` (imported), not `public/` | Next reads their size; the files get hashed, cacheable URLs | Adding a photo means importing it in `heroes.ts` |
| Hero name font cut down to the letters of the name | 4 KB instead of 129 KB: the name is painted in its own font from the first frame instead of swapping ~1.5s later on phones | Changing the name means running `scripts/subset-hero-font.py` again (needs Python + fonttools) |
| Hero photo hidden until loaded, revealed by an inline script | The photo is never seen blurry or half loaded, and doesn't wait for React | LCP is now the end of the photo's 1.6s fade (§4, Motion) |
| Random pick in `lib/hero.ts`, not in the component | React's purity lint rule (`react-hooks/purity`) rejects `Math.random()` in a component body; a data helper with `connection()` is the pattern from the Next docs | — |
| Netuno photo is only 1059×1059 | It is the file from the design | It is upscaled on wide screens (a little soft) |
| Blog posts fetched on the server with `'use cache'` | No CORS change in the blog API; posts are in the HTML (SEO); one request per hour at most | New posts can take up to an hour to show |
| Contact form through a **Server Action + Resend** | No API route or third-party form service; the API key stays on the server | Needs a Resend account; the free sender only reaches your own inbox |
| White page only, black hero and menu | The 9.2 design (2026-12-10); no theme switch | People with a dark system theme still see the white site |
| Top bar see-through on the hero, white past it, hidden while scrolling down | The 9.2 design (updated 2026-12-10) | A scroll listener in `SiteHeader`; before hydration it falls back to the earlier blend-mode bar. Kept on screen after section links so the 72px scroll margin sits under it |
| Titles load the whole variable Newsreader (~129 KB) | `next/font/google` only gives the `opsz` axis with every weight, and the titles need it for their display cut at large sizes | A heavier download than two static weights; not preloaded, with matched fallbacks, so it costs no layout shift. A cut to weights 300–400 with `scripts/` would be smaller |
| CV linked in five places, not a resume section | 9.2 is "optimized for recruiters": the PDF is one click away from anywhere | All five are dimmed until `public/resume.pdf` exists and the site is rebuilt |
| Own metric-matched fallback fonts instead of next/font's | next/font's fallback only exists where Arial and Times New Roman do and is matched to average English text; ours cover Android and Linux and are measured on the site's text (§4, Fonts) | The numbers must be measured again when a font, a weight or the hero name changes. Turbopack ignores `adjustFontFallback: false`, hence the inline `--font-*` override in `layout.tsx` |
| Max-widths in `em`, not `ch` | `ch` follows the font in use, so text re-wrapped when the web font arrived | Converting a design value in ch needs the font's "0" width (Jost 0.6em, light Newsreader 0.5736em) |
| `scrollbar-gutter: stable` on `html` | The open menu's bar lines up with the page's with classic scrollbars | With classic scrollbars, Chrome sizes `vw` from the width minus the gutter, so `vw`-based sizes are ~1% smaller there (1425 instead of 1440px) |
| Entrances in **CSS + one IntersectionObserver**, no animation library | The hero runs before hydration and stays smooth while the page loads; reveals are plain attributes on server components, no wrappers | Timings live in `globals.css` and `ScrollReveal.tsx`; tune them there |

---

## 10. Working rules

1. **Read this file before any change.**
2. **After every change**, update the sections it affects and add an entry at the top of the Changelog (date, what changed, why). Commit the `CONTEXT.md` update together with the code it describes.
3. **Commit messages:** `type/short description`, in English, lowercase. Types: `feat`, `fix`, `style`, `refactor`, `docs`, `chore`. Example: `feat/hero with random space photo`.
4. **No Claude attribution** in commits or pull requests: no `Co-Authored-By` line and no "Generated with" line.
5. Before using a Next.js API, check the docs bundled in `node_modules/next/dist/docs/` (this Next version differs from older material; see `AGENTS.md`).

---

## 11. Changelog

> Add a new entry **at the top** for every change: date, what changed and why.

### 2026-12-14 — Site translated to English

- Leonardo asked to translate the whole site to English and fix the grammar. All the copy is English now: labels, buttons, section titles, asides, form labels and placeholders, validation and status messages, the email subject ("Portfolio: message from …"), screen-reader texts ("(opens in a new tab)", "(coming soon)", `aria-label`s), hero photo alt texts and credits, and the `[placeholders]` in `src/content/`. The university's name stays in Portuguese (proper noun).
- `<html lang="en">`, Open Graph locale `en_US`; Blog dates in English ("November 30, 2026", still Brasília time); the Blog's own `lang="en"` on titles and excerpts is gone (the page is English now).
- **Anchors in English:** `#top`, `#projects`, `#about`, `#experience`, `#blog`, `#contact` (were `#inicio`, `#projetos`, `#sobre`, `#experiencia`, `#contato`). The site isn't deployed yet, so no outside links break.
- **CV file:** `public/resume.pdf` (was `curriculo.pdf`; `public/` was still empty), so the downloaded file has an English name.
- Grammar and typography in the copy Leonardo had already written in English: the meta description ("Portfolio of Leonardo Carvalho, frontend developer: …"; the old wording made the portfolio the developer), "Node.js" (was "NodeJs"), a trailing space in "Computer Engineering", "(UNIVESP)" instead of " - UNIVESP", lowercase language levels after a comma ("English, fluent"), year ranges with an en dash ("2023 – present", "2022 – 2027", new `yearRange()`), typographic apostrophes (’) in the copy (the straight one also failed the `react/no-unescaped-entities` lint rule in JSX).
- Empty screenshot slots read "[Project two screenshot]" (was "[Captura de [Projeto dois]]").
- `.env.example`: the sender example is `contact@yourdomain.com`.
- Checked in headless Chromium on the dev server at 1440×900 and 390×844: no Portuguese left in the visible text, `aria-label`s, placeholders or alt texts (except the university); `lang="en"`; every `#` link has a target; "View projects" and a menu link land their section 72px down with the hash updated; the Menu and Close pills line up; an invalid form submit shows the English field errors and status and keeps the typed text; the longest English status message fits its two reserved lines and each field error its one line at both widths; no horizontal overflow, nothing left hidden, no console errors; lint and types pass. Not checked on a production build.
- **Not measured again:** the title fallback faces (§4, Fonts) were measured on the Portuguese section titles; the English ones may move a few pixels when Newsreader arrives. The hero name didn't change, so its font file and fallback are still right. The Blog's post texts come from the Study Journal and weren't touched.


### 2026-12-10 — 9.2 update: white top bar, section bands

- Leonardo changed artboard 9.2 in the canvas and asked to apply it. Compared with the copy applied earlier that day: the top bar, the section spacing and two off-white bands.
- **Top bar:** no more `mix-blend-mode`. See-through in white over the hero; past the hero, white 94% with a blur, black text and a bottom border; it slides away while scrolling down and comes back on scroll up or focus (`useBar()` in `SiteHeader.tsx`, new `bar-motion` utility, `data-hero` on the hero). The Menu pill's colors follow it.
- **Sections:** padding `clamp(56px, 5vw, 96px)` above and below (`section-py`, was `section-pt` 96–152px above only), `scroll-margin-top: 72px`; the footer lost its top margin. **Sobre and Blog** have an off-white background (new `band` token, `#F9F9F7`); the Sobre photo slot is white on it. The Projetos grid's 8px bottom padding is gone (the section's own padding now keeps the underlines in).
- **Not in the design:** the bar stays on screen through jumps to a section (links, `/#section`, back/forward), because the design's logic hid it on the way down and left the 72px margin showing the block above; the bar is `fixed` instead of `sticky`, because Tab into the hidden sticky bar scrolled the page to the top; before hydration it uses the earlier blend-mode look, so it is never white on white.
- Checked in headless Chromium on the dev server at 1440×900 and 390×844: bar see-through on the hero, white past it, hidden after scrolling down and back after scrolling up; "Ver projetos", the bar's links (down and up) and a menu link land the section 72px down with the bar on screen; a page opened at `/#contato` shows the bar; Tab into the hidden bar shows it without scrolling; with JS off the bar reads black on the page; bands on Sobre and Blog; no horizontal overflow, no console errors; lint and types pass. Not checked on a production build.

### 2026-12-10 — Landing page 9.2 ("otimizada para recrutadores")

- Leonardo asked to apply artboard **9.2** (`project/Landing-4.dc.html`). Earlier the same day the updated 9.1 (now a white page) had been applied by mistake; 9.2 shares its white page, black hero and menu, and see-through bar, and that work carried over. Nothing of the 9.1 version was committed.
- **Page:** white with black text; tokens for the white page (`muted` `#6B6B6B`, `soft` `#3D3D3D`, `line` `#E2E2E2`, `field`, `dim`, `faint`, `surface` `#F4F4F4`, `link-hover`, `error` `#B3261E`) and `dark-` tokens for the hero and menu; black links, `currentColor` focus outline, `colorScheme: "light"`. See §4, Colors.
- **Structure:** sections now Projetos, Sobre, Experiência, Blog, Contato. The Currículo section is gone (`Resume.tsx`, `content/resume.ts`): education and languages moved to Experiência (`experience.ts`), the tools became the Stack in Sobre (`about.ts`), and the PDF is linked from the bar, the hero, Experiência, Contato and the menu through the new `CvLink` + `lib/cv.ts`. Sobre lost its Localização / Foco / Disponibilidade list (the city and availability moved to the hero).
- **Projetos:** the carousel is replaced by a featured project and a grid of 3, with summaries, tags and "Ver ao vivo" / "Código no GitHub" links (new `projects.ts` shape; Moedinha's code link is the `porquinho` repo). It is a server component now. The carousel's arrow icons are gone; a drawn ↗ is new (`ArrowUpRightIcon`, `ExternalLink`).
- **Hero:** intro sentence, availability line with a glowing dot, "Ver projetos" and "Baixar currículo (PDF)" buttons; text in the page flow (`min-h-svh`, 120px / 150px padding) instead of absolutely placed; scroll arrow → `#projetos`, hidden at 700px and below; new entrance steps `intro`, `status`, `actions` (§4, Motion).
- **Top bar:** 96px, "Leonardo Carvalho" on the left, section links and a "Baixar currículo" button from 1000px wide, the Menu pill below that; white with `mix-blend-mode: difference`, no background. **Menu:** name + transparent "Fechar" pill, links in light Newsreader (`#777` at rest), footer with the email and an ivory CV button.
- **Type:** Bodoni Moda removed. Titles are Newsreader (300 for section titles, lead, featured project, email and menu; 400 for jobs, projects, posts, Stack), the whole variable font with `opsz`, not preloaded, with new metric-matched fallbacks (one face for 300, one for 400). The hero name's local font variable is now `newsreaderHero`, so its family doesn't merge with Google's `Newsreader` (§4, Fonts). Section titles 44–72px (were 56–132px), section spacing `clamp(96px, 8vw, 152px)` / `clamp(40px, 3vw, 56px)`, side padding `clamp(24px, 10vw, 192px)` (new `gutter-section`).
- **Not in the design:** sections have no `scroll-margin-top` (9.2: 96px), so section links land with the bar over the section's own padding instead of over the block above; buttons and pills shrink to 0.97 while pressed (150ms, `ease-out-quint`); the black form button darkens to `soft` on hover; the form error red is darker (`#B3261E`, `#E07A6B` was ~2.9:1 on white); the ↗ is drawn; the Blog shows "Em breve" only when there are no posts.
- Checked in headless Chromium on the dev server at 1440×900, 820×1180 and 390×844: the five sections in order, title font `Newsreader` and hero name `newsreaderHero`, the bar white on the hero and black on the page, links in the bar from 1000px and the Menu pill below, menu (focus on "Fechar", link closes it and scrolls, hash updated), hero "Ver projetos" and bar links land each section at the top with nothing under the bar, the five CV links dimmed with "(em breve)" (no PDF yet), nothing left hidden after scrolling, no horizontal overflow, no console errors; lint and types pass. Not checked on a production build. Still open: the long photo credits run into the scroll arrow between ~768 and 1480px (§4, Hero).

### 2026-12-09 — Layout shift fixes: fonts, contact form, menu, carousel counter

- Measured with the `fix-layout-shift` skill's script on production builds: each load on Slow 4G with the cache off, at 390px (4× CPU) and 1440px, plus the flows (menu → Contato, carousel, contact form with errors, without Resend, and success through the honeypot) and direct links (`/#projetos`, `/#contato`). Font setups as on Linux (DejaVu), Android (Roboto, Noto Serif) and Windows/macOS (Liberation standing in for Arial/Times New Roman, same widths).
- **Fonts:** own metric-matched fallbacks and `ch` → `em` max-widths (§4, Fonts). Why: on Android and Linux next/font's fallback doesn't load, so the hero name moved 6–15px and changed width by up to 58px when Newsreader arrived; on every system a Blog title wrapped to two lines in the fallback and Jost re-wrapped the `ch`-wide texts, so a direct link to `#contato` moved the section 42–65px.
- **Contact form:** reserved lines for the errors and the status, fixed-width submit button. Why: errors arriving ~0.6s after the click pushed the button 52px down, and "Enviando…" shrank the button under the pointer.
- **Menu:** `scrollbar-gutter: stable`. Why: with classic scrollbars "Fechar" appeared 15px right of "Menu".
- **Carousel counter:** `tabular-nums` ("1" was 2px narrower than the other digits).
- The hero photo itself never shifted anything: it fills a box of fixed height. It only arrives late on slow connections.
- Load CLS before → after, 390px / 1440px: Linux 0.0064 / 0.0032 → 0 / ≤0.0016; Android 0.0044 / 0.0021 → 0 / ≤0.0015; Windows/macOS 0 / 0.0007 → 0 / 0.0001. `/#contato` at 1440px: 0.0612 → 0.0006 (Linux), 0.0025 → 0 (Windows/macOS). Contact form with errors: 0.039 (390px) and 0.011 (1440px) → 0. Left: the centered uppercase labels ("FRONTEND DEVELOPER", "PORTFOLIO") still change 3–7px in width at the Jost swap, and the longest photo credit can gain a line on Android/Linux (it is absolutely positioned and pushes nothing).
- Checked: with the fonts loaded, the page is identical to before at 390px; at 1440px only `vw`-based sizes differ, by the scrollbar gutter (§9). Lint and types pass.

### 2026-12-09 — Hero name font cut down, photo waits for its file

- Hero name font: `next/font/google` Newsreader (129 KB) replaced by `next/font/local` with `src/assets/fonts/newsreader-hero.woff2` (4 KB: weight 300, `opsz` axis, only the letters of the name), built by the new `scripts/subset-hero-font.py`. `display: block`. See §4, Fonts.
- Hero photo: no blur placeholder; hidden until the image file has loaded (inline script in `Hero.tsx` sets `data-photo="ready"`), then a 1600ms fade from black with the new `ease-out-sine`; the credit follows 400ms later. See §4, Motion.
- Why: Leonardo asked whether the load could stop looking like it "freezes". Measured on a production build with a throttled phone (slow 4G, 4× CPU): the name painted at 0.9s in a fallback font and swapped to Newsreader at 2.4s, after the photo had gone from blurry (1.2s) to sharp (1.4s). Now the name is in its font from the first frame and the photo appears once, already sharp.
- Checked on a production build of a copy of the project (`next start` on another port; the running servers were left alone), headless Chromium: font file done at 0.53s on the throttled phone, before the CSS; `data-photo` turns `ready` within 1ms of the image `load`, ahead of Next's JS; filmstrip shows black → name in its own font → photo brightening, with no font swap and no blurry stage; FCP unchanged (phone 0.80–0.88s vs 0.75–0.79s before, desktop ~0.27s both); no console errors or hydration warnings (dev and prod); JS off → photo visible; reduced motion → 400ms fades; photo and credit in the same place as before (credit 48px from the bottom). LCP cost noted in §4, Motion.

### 2026-12-09 — Hero entrance and scroll reveals

- Hero: CSS entrance on load (photo fades in, the name rises into focus, then the line, role, arrow, top bar and credit). See §4, Motion.
- New `ScrollReveal` client component: titles, asides and content blocks of every section fade and rise in once as they scroll into view, staggered when several arrive together.
- `globals.css`: the `ease-out-quint` token, the entrance keyframes, the reveal styles, and a reduced-motion exception that keeps a short fade. `ImageSlot` now passes extra attributes through.
- Why: Leonardo asked for a fade-in when the site loads and animations while scrolling down.
- Checked in headless Chromium on the dev server (1440×900 and 390×844): the 8 hero animations run with the planned delays and leave nothing on the elements; 31 blocks start hidden, none of them on screen; slow scrolling reveals all of them in staggered batches; a jump to the bottom and back leaves none hidden; loading `/#curriculo` hides nothing on screen; reduced motion gives fades only with no delay; no JS → nothing hidden; print shows everything; no console errors, no horizontal overflow; lint and types pass. Not checked on a production build (a `next start` was running, see §8).

### 2026-12-09 — Hero fills the whole screen

- `Hero.tsx`: the hero is now `100svh` tall on every screen (it was `clamp(640px, 56.25vw, 1080px)` from `md` up), with a `clamp(640px, 42vw, 760px)` minimum. See §4.
- Why: the old height followed the screen's width, not its height. On a 1920×1080 monitor (about 950px of browser viewport) the hero was 1080px, so the scroll cue and photo credit were below the fold. On 1440×900, 1280×1024 and portrait tablets it was shorter than the screen, leaving a black band (540px on an 820×1180 tablet).
- Checked in headless Chromium on the dev server at 12 viewports: the hero equals the viewport at 1920×950, 2560×950, 1536×730, 1440×900, 1280×1024, 820×1180 and 390×844; the minimum applies at 844×390 (640), 1920×700/600 (760), 1700×600 (714) and 1524/1280×600 (640). The role line stays at least 22px above the scroll cue in all of them; no horizontal overflow, no console errors; lint and types pass.
- Found during the check (not changed): the credit and scroll cue overlap noted in §4.

### 2026-12-02 — Final check of the whole page

- No code changes. §8 now explains the stale `pnpm start` problem found during this check and that the build fetches the blog.
- Checked on the production build (`pnpm build` + `pnpm start`): 8 requests showed each of the 4 hero photos twice, with matching credits; the blog posts and the "Novo" badge are in the HTML; image optimizer returns 200; full-page screenshots at 1920 and 390 wide, no horizontal overflow, no console errors, one `h1` and the six section `h2`s; menu (focus, Esc, links scroll to 120 px, hash) and carousel (buttons, bars, arrow keys, Tab, click, swipe) behave as in dev; lint and types pass; `git log` has only `type/description` subjects and no attribution lines.

### 2026-12-02 — Contato section and form

- New `Contact` section, `ContactForm` (client) and the `sendMessage` Server Action (zod, honeypot, Resend). See §4 and §6.
- New `error` color token; `CONTACT_FROM_EMAIL` added to `.env.example` and §7.
- `page.tsx` now has only the real sections (no temporary placeholders left).
- Checked in Chromium: empty submit is blocked by the browser; a 1-letter name and a 3-letter message come back with both field errors and the typed values kept; a valid message without a Resend key shows the "não está configurado" message (and the server logs it); a filled honeypot returns success and clears the form; no console errors; 1920 and 390 wide without overflow.

### 2026-12-02 — Blog section from the Study Journal

- New `Blog` section, `lib/study-journal.ts` (cached fetch + zod + retry + fallback) and `lib/format.ts` (pt-BR dates). See §4 and §6.
- Checked: the 2 real posts show with dates, reading time and "Novo" on the newest, plus the "Em breve" row; a production build with `STUDY_JOURNAL_URL=http://localhost:9` logs the error, still builds, and the page renders with only "Em breve" (revalidate drops to 1 minute); the normal build revalidates hourly.

### 2026-12-02 — Currículo section

- New `Resume` section and `src/content/resume.ts`, following 9.1. See §4.
- The PDF button only links when `public/curriculo.pdf` exists (checked at prerender); otherwise it shows dimmed. Why: avoid a 404 download before the CV is added.
- Checked at 1920 and 390 wide: matches 9.1, no overflow, no console errors.

### 2026-12-02 — Projetos carousel

- New `Projects` client component, the 9.1 carousel, plus arrow keys, swipe and focus-to-select. Details in §4.
- New `src/content/projects.ts`. Moedinha filled from the `porquinho` repo (Finanças pessoais; Next.js, Drizzle and Neon; 2026); the other 5 keep the design placeholders.
- Checked in Chromium: buttons, clamping at 1/6 and 6/6, progress bars, ArrowLeft/ArrowRight from the bars, Tab selecting cards without scrolling the track, card click and a touch swipe all move the carousel as expected; 1920 and 390 wide have no horizontal overflow; no console errors.

### 2026-12-02 — Sobre and Experiência sections

- New shared `Section`, `SectionAside` and `ImageSlot` (`Section.tsx`), plus `textLinkClass` and `primaryButtonClass` for the design's link and button styles.
- New `About` and `Experience` sections, with their content in `src/content/about.ts` and `experience.ts` (design placeholders for now). See §4 and §5.
- `page.tsx`: the real sections replace the temporary ones for Sobre and Experiência.
- Checked at 1920×1080 and 390×844: matches 9.1, no horizontal overflow, no console errors.

### 2026-12-02 — Hero with a random space photo

- New `Hero` component following 9.1, with the photos of homes 1.1–1.4 instead of 9.1's own photo. Each visit picks one at random (`lib/hero.ts`) and shows its credit. Details in §4.
- New `src/content/heroes.ts` and `src/assets/hero/*.jpg` (copied from the design, checksums match).
- Phones: full-height hero, scroll arrow under the role, smaller credit; header brand smaller and icon-only pills.
- Checked: 8 reloads showed all 4 photos, each with its own credit; desktop 1920×1080 matches the 9.1 hero; mobile 390×844 has no overlaps; `pnpm build` gives `/` as Partial Prerender; lint clean.

### 2026-12-02 — Header, menu and footer

- New `SiteHeader` (sticky bar + full-screen menu as a native `<dialog>`), `SiteFooter` and `icons.tsx`. Details in §4.
- `site.ts`: new `sections` list (anchor ids and labels) shared by the menu and the page.
- `globals.css`: no page scroll while the menu is open.
- `page.tsx`: temporary sections with the real anchors, to test the menu links.
- Checked in headless Chromium: focus starts on "Fechar" and stays inside the menu, Esc closes and returns focus to "Menu", `aria-expanded` follows, a menu link lands the section exactly 120px below the top, no console errors.
- Why: native `<dialog>` gives focus trap, Esc and inert background without extra code.

### 2026-12-02 — Design tokens and fonts

- `globals.css`: replaced the starter styles with the 9.1 tokens (colors, fonts, utilities, nudge animation, reduced-motion rule). See §4.
- `layout.tsx`: Bodoni Moda, Newsreader and Jost through `next/font/google`; `lang="pt-BR"`; title, description and Open Graph from `site.ts`; dark `themeColor`.
- New `src/content/site.ts` with Leonardo's data. Placeholders keep the design's `[brackets]`; `emailHref()` and `linkHref()` return `#` while a value is still a placeholder. GitHub is filled with `github.com/LeoGCarva` (the account of Leonardo's other repos).
- `page.tsx`: temporary sample to check the fonts; replaced section by section next.
- Removed the starter SVGs from `public/`.
- Why: every section uses the same tokens, so they come first.

### 2026-12-02 — Project created

- Scaffolded with `create-next-app` (Next 16.4.6, TypeScript, Tailwind v4, ESLint, App Router, `src/`), git initialized by hand on `main` (`--disable-git`) so the first commit follows the commit rule.
- Added `resend` and `zod`.
- Added this `CONTEXT.md`, a `CLAUDE.md` that points to it, `.env.example`, and a short README.
- `.gitignore`: `.env.example` is now tracked (`!.env.example`).
- Why: start the portfolio from the 9.1 landing-page design (see §4) with the working rules Leonardo asked for (§10).
