# CONTEXT.md — Portfolio

Reference document for the project: what the site is, how the pieces fit together, why each decision was made, and **the history of every change**. Read this file before changing anything. Whenever something changes, update the affected section and add an entry to the [Changelog](#11-changelog). This document and the site's copy are in English (the copy was Portuguese until 2026-12-14). Artboard names from the design canvas stay in Portuguese, as they are in the canvas.

---

## 1. Overview

Leonardo Carvalho's personal portfolio as a front-end developer. It is **one long page** with anchor links:

| Anchor | Section | What it shows |
| --- | --- | --- |
| `#top` | Hero | Name, one sentence (role, availability, experience), "View projects" and CV buttons, over a **sunrise on the Moon** (WebGL, with a still image as fallback) |
| `#projects` | Projects | A carousel, one big card per project: screenshot, category, stack, year and "View live" / "Code on GitHub" links |
| `#about` | About | Photo, intro sentence, two paragraphs, and the Stack (three groups) |
| `#experience` | Experience | Jobs, newest first, then education and languages |
| `#blog` | Blog | The 2 latest posts of the Study Journal (Leonardo's blog, another project) |
| `#contact` | Contact | Email, LinkedIn, GitHub and a contact form that sends an email |

The CV (`public/resume.pdf`) is offered in four places: the hero, the top bar, Experience and the menu.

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
└─ src/
   ├─ assets/moon/      # the hero's still image and shader maps, project backdrops, footer Moon (see §4)
   ├─ app/
   │  ├─ actions.ts     # Server Action sendMessage (contact form → Resend)
   │  ├─ layout.tsx     # fonts (next/font), <html lang="en">, metadata
   │  ├─ page.tsx       # the landing page
   │  ├─ hero.css       # the hero: placement, light masks, entrance (see §4)
   │  ├─ projects.css   # the Projects carousel (see §4)
   │  └─ globals.css    # Tailwind v4 tokens and custom utilities (see §4)
   ├─ components/
   │  ├─ CvLink.tsx     # download link to the CV, or a dimmed "(coming soon)" span while the PDF is missing
   │  ├─ Hero.tsx       # hero: still image, name and text (black + white copies), "night" inline script
   │  ├─ HeroScene.tsx  # client: the sunrise canvas and its pause button
   │  ├─ buttons.ts     # button and link classes
   │  ├─ ScrollReveal.tsx # client: reveals the [data-reveal] blocks as they scroll into view (see §4, Motion)
   │  ├─ Section.tsx    # Section (anchor + background + column), SectionTitle, SectionIntro, ExternalLink (↗)
   │  ├─ sections/      # one component per page section
   │  │  ├─ About.tsx
   │  │  ├─ Blog.tsx      # async server component: latest Study Journal posts
   │  │  ├─ Contact.tsx   # email, links and the form
   │  │  ├─ ContactForm.tsx # client: useActionState + field errors
   │  │  ├─ Experience.tsx # jobs, then Education and Languages
   │  │  └─ Projects.tsx  # client: carousel
   │  ├─ SiteHeader.tsx # client: fixed top bar (looks, hide on scroll; links from 1024px) + full-screen menu (<dialog>)
   │  ├─ SiteFooter.tsx
   │  ├─ FooterMoon.tsx # client: the footer's living Moon, "Back to top" and its pause button
   │  └─ icons.tsx      # line icons
   ├─ content/
   │  ├─ about.ts       # About: photo, intro sentence, two paragraphs, Stack groups
   │  ├─ experience.ts  # jobs, newest first; education; languages
   │  ├─ projects.ts    # the projects, in order: name, category, year, tags, image, live and code links
   │  └─ site.ts        # name, role, hero sentence, email, links, reply time, CV path, section list
   └─ lib/
      ├─ cv.ts          # hasCv: whether public/resume.pdf exists (checked at prerender)
      ├─ format.ts      # long dates in English ("November 30, 2026", Brasília time)
      ├─ moon-scene.ts  # the hero's sunrise: shader, light line, fallbacks (no React)
      ├─ footer-moon.ts # the footer's Moon: shader, phases, mouse and touch (no React)
      ├─ webgl.ts       # what both Moons share: canvas setup, drawing, GPU speed test, image loading
      └─ study-journal.ts # getLatestPosts(): cached fetch of the blog API
```

---

## 4. Design source

- **Canvas:** "Portfólio Front-end — Direções de estilo" on Claude Design (artifact `30a8bc11-95dd-4681-bfaa-f583f4fc5b43`, https://claude.ai/artifact/71W3u7nirKzjUYhxdrDpLi).
- **Layout followed:** artboard **"11.1c · Lua com o design da 9.3"** (`project/Landing-16.dc.html`), since 2026-12-24. A sunrise on the Moon in the hero, then white and light gray sections, ending in a black Contact and footer. Before it: 9.2 (`Landing-4`, from 2026-12-10) and 9.1 (`Landing-3`).
- **Copy:** the artboard is in Portuguese; the site keeps its own English copy.
- **Images** (`src/assets/moon/`): copied byte-for-byte from the design's assets (same SHA-256). The Moon's color and relief come from NASA's LRO probe and the USGS; the footer has the credit.

| File | Used for |
| --- | --- |
| `hero-still.webp` | The hero's still image: the last frame of the sunrise |
| `hero-relief.webp`, `hero-color.webp` | The shader's maps (slope and horizon height; albedo). Data, not pictures: never run them through the image optimizer |
| `project-1.webp` … `project-4.webp` | The Moon behind each project's screenshot, in turn |
| `footer-still.webp` | The footer's Moon: its first frame, for when it can't run |
| `footer-map.webp` | Map of the whole Moon for the footer's shader (brightness, slope east, slope north, stacked). Data, like the hero's maps |

### Fonts (`src/app/layout.tsx`, self-hosted through `next/font/google`)

| Role | Font | Tailwind class | Notes |
| --- | --- | --- | --- |
| Hero name, all titles, lead, email, menu, brand | Prata 400 (its only weight) | `font-display` | 19 KB, preloaded |
| Interface and body text | Hanken Grotesk (400, 500, 600; variable) | `font-sans` (default) | 35 KB, preloaded. Body 18px, line height 1.6 |

#### Fallback fonts (`globals.css`): no layout shift when the fonts arrive

The fonts load with `display: swap`, so text can first show in a local font and then swap. So that the swap moves nothing, each web font has **metric-matched fallbacks**: `@font-face` rules over a local font, with `size-adjust` (the web font's width over the local font's, measured on the site's own text) and the web font's ascent and descent (`ascent-override` / `descent-override`, divided by `size-adjust`). The stacks in `@theme inline` try them in order; a face whose local font isn't installed is skipped.

| Web font | Windows, macOS, iOS | Android, ChromeOS | Linux |
| --- | --- | --- | --- |
| Hanken Grotesk (400, plus a face for 500 and up) | Arial | Roboto | DejaVu Sans |
| Prata (one face, measured on the hero name and all the titles) | Times New Roman | Noto Serif | DejaVu Serif |

- They replace next/font's own fallback (`adjustFontFallback: false` in `layout.tsx`), which only knows Arial and Times New Roman and is matched to average English text.
- **Turbopack ignores `adjustFontFallback: false`** (Next 16.4.6; webpack honors it) and still lists its fallback in the `--font-*` variables. So `layout.tsx` sets `--font-prata` and `--font-hanken` again as an inline style on `<html>`, with only the web font's own family (`primaryFamily()`).
- **Measure again when a font changes:** divide the width of the same text in the web font by its width in the local font (shaped, with kerning): that is `size-adjust`. Ascent/descent in em: Prata 0.993 / 0.362, Hanken Grotesk 1 / 0.303. Arimo and Tinos have the same widths as Arial and Times New Roman, so they stand in for them on Linux.
- **Max-widths are in `em`, never `ch`.** `ch` is the width of "0" in the font in use, so a `ch`-wide paragraph re-wraps when the web font replaces its fallback. "0" is 0.56em in Hanken Grotesk and 0.696em in Prata: the design's 62ch is `34.72em`, the lead's 26ch in Prata is `18.1em`, and so on.

### Colors (`src/app/globals.css`, `@theme`)

Text is black on white and gray, white on black. There are no gray texts: size and font make the hierarchy.

| Token | Hex | Used for |
| --- | --- | --- |
| `white`, `black` (Tailwind's) | | Backgrounds, text, buttons |
| `band` | `#F4F4F6` | Background of About and Blog |
| `line` | `#D9D9DE` | Rules between rows |
| `slot` | `#E3E3E7` | Empty photo slot |
| `window` | `#0B0B0D` | Screenshot windows over the Moon |
| `night-field`, `night-line`, `night-dim` | `#0C0C0E`, `#74747C`, `#A6A6AE` | Form fields: background, border, placeholder |

- **Focus ring:** `outline: 2px solid var(--focus, #000)`. `[data-tone="night"]` sets `--focus` to white; the hero and the top bar set it to `currentColor`.
- Links inherit the color around them. `colorScheme` is `light` (`layout.tsx`); Contact is `scheme-dark`. `themeColor` is black because the site opens on the hero's night sky.

### Shared classes

| Where | Name | Value |
| --- | --- | --- |
| `globals.css` | `wrap` | the 1472px column with `clamp(20px, 5vw, 64px)` side padding, used by every block |
| | `section-py` | space above and below a section, `clamp(80px, 7.2vw, 136px)` |
| | `type-section` | section titles in Prata, 44–76px (Projects has its own, bigger) |
| | `bar-link`, `bar-motion` | the top bar's links (line that draws in from the left) and its transitions |
| | `ease-out-quint`, `ease-out-expo` | `cubic-bezier(.23, 1, .32, 1)`, `cubic-bezier(.16, 1, .3, 1)` |
| `buttons.ts` | `buttonClass` + `buttonLooks` | 52px pill; `black`, `white` or `outline`. Shrinks to 0.97 while pressed |
| | `textLinkClass` | underlined link, 44px tall |

### Motion

**Hero:** the name comes into focus (blur 12px → 0, 1.4s, from 200ms), then the text (1.1s, from 700ms). CSS only (`hero.css`), so it starts with the first paint. Then the sunrise (see Hero).

**Scroll reveals** (`globals.css` + `ScrollReveal.tsx`; not in the design, asked for on 2026-12-09). Elements marked `data-reveal` fade and rise into place once, when their top passes 90% of the screen height:

| Marker | Used on | Motion |
| --- | --- | --- |
| `data-reveal="title"` | Section titles (`SectionTitle`) | fade 700ms + 32px rise 1000ms |
| `data-reveal` | Intros, content blocks, projects, rows, the form | fade 600ms + 16px rise 800ms |
| `data-reveal="image"` | About photo (or its empty slot) | fade + wipe from the top (clip-path) 1000ms |

- `ScrollReveal` (rendered once in `page.tsx`) runs after hydration. It hides (`data-reveal-pending`) **only the elements still below the screen**, so anything already on screen (a reload mid-page, a `#link`) never flickers, and without JS nothing is ever hidden.
- Elements that come into view in the same frame are staggered in page order: 0, 100, 180, 240, 280, 300ms.
- The observer's `rootMargin` has a huge top margin, so an element skipped by a jump counts as in view and is never left hidden above the screen.
- Only elements in the HTML when the page hydrates are picked up. Don't mark something that streams in later through `<Suspense>`.
- The hiding rule is screen-only, so printing shows everything.
- To add a reveal, put `data-reveal` on a block-level element that has no transform or transition of its own (the attribute sets `transition` on opacity and transform). Mark one container per group, not a container and its children.

**Reduced motion:** no sunrise, no movement, no smooth scroll; entrances and reveals keep only a 400ms fade.

### Hero (`Hero.tsx`, `hero.css`, `HeroScene.tsx`, `lib/moon-scene.ts`)

The sun rises over the Moon for 27 seconds. The text goes from white to black exactly where the light reaches it.

- **Placement:** everything hangs from `--light`, the height of the light's edge in the still image: "Leonardo" above it, "Carvalho" and the text below. The variables at the top of `hero.css` (`--h`, `--img`, `--light`, `--name`) and their media queries come straight from the artboard.
- **Height:** always the whole screen (`100svh`), with a minimum: 660px on desktop (700px in short windows), 900px below 1024px, 740px below 560px. It goes 8px past the bottom edge (`--below`), because `<main>` overlaps the hero's last 6px and would show as a white line while the hero is dark. Controls at the bottom add `--below` to their distance.
- **Text in two colors:** "Carvalho" and the text exist twice, in black (`.hero-lit`, the real one) and in white (`.hero-dark`, `aria-hidden`). CSS masks cut both along the light, from one position measured on the black copy, so **the two boxes must match exactly**. **Change the text in both** (both read `site.lead`). When a masked control has focus, the ring is drawn on the white copy.
- **`data-scene` on `.hero`** says what is on screen:

| Value | When | What shows |
| --- | --- | --- |
| none | No JS, reduced motion or data saver | Still image, black text |
| `night` | Before the first paint, until the scene is ready | All dark, white text |
| `live` | The sunrise is playing | WebGL canvas; `moon-scene.ts` moves the masks on every frame |
| `still` | The sunrise ended, or couldn't play | Still image, black text |

- An inline script in `Hero.tsx` sets `night` as soon as the browser reads it, so the still image (already lit) never flashes. If the scene hasn't started after 6s, the same script sets `still`. The section has `suppressHydrationWarning` because the attribute changes before React hydrates.
- **`moon-scene.ts`** falls back to the still image when there is no WebGL, when a test frame takes over 24ms (no real GPU), after 7 slow frames in a row, or on any error. It stops drawing while the hero is off screen, and caps at 60 fps and 2560px of width.
- The two maps (~740 KB) load after hydration.
- **Not in the design:** no maximum height (the design stops at 1440px, or 133vw / 150vw / 240vw by screen width) and the 8px past the bottom edge; the sun starts sooner and without a slow start (`START` 0.3s, was 0.6s; no `u^1.12`), so the light comes into view about 1s earlier; the CSS variables are set on the hero, not on `<html>` (less style recalculation); the scene ends by itself, frees the GPU and hands over to the still image (the design redraws the same last frame forever); the pause button only shows while the scene plays; the `night` script; a bit of padding around "Carvalho", because the mask cut the top of the "C"; on phones the two buttons have less padding, because the English labels are longer.

### Sections (`Section.tsx` + `sections/`)

- Order: Projects, About, Experience, Blog, Contact. `Section` gives the anchor, the background (`tone`: white, band, white, band, night) and the column; `SectionTitle` names it (`aria-labelledby`); `SectionIntro` is the short text under the title.
- **Links land a section's top at the top of the window** (no `scroll-margin`): its padding (80px or more) clears the 76px bar.
- `ExternalLink`: new tab, "(opens in a new tab)" for screen readers, and a ↗ icon. While the URL is a `[placeholder]` it points to `#` in the same tab.
- **Projects** (`projects.css`, client component): a carousel. The list slides by one card + gap in 560ms; the selected card is at full strength, the others are dimmed (24%) with their links hidden but still taking their space, so nothing moves.
  - **Ways to move it:** the round arrows (`aria-disabled` at the ends, so the focus stays), the progress bars, a click on a card, the arrow keys while one of those buttons has the focus, and dragging sideways with the mouse or a finger (over 48px; the ends resist; `touch-action: pan-y` keeps the page scrolling).
  - Screen readers get "Project 2 of 4: name" (`aria-live`). Tab only reaches the selected card's links; "View live" / "Code on GitHub" have an `aria-label` with the project's name.
  - Its title is bigger than the other sections' (56–128px). An empty window reads "[Name screenshot]". Adding a project to `projects.ts` adds a card, a bar and the count.
  - **Not in the design:** a drag that catches the list while it slides goes on from where it is; the left edge uses `%` instead of `100vw`, which counts the scrollbar and put the cards 7px right of the title; without JS the track scrolls by itself, with every card on.
- **About:** title and 4:5 photo (or its empty slot) on the left; lead in Prata, two paragraphs and the Stack rows on the right.
- **Experience:** title, intro and CV button on the left; jobs ("Role at Company"), then Education and Languages on the right.

### CV links (`CvLink.tsx` + `lib/cv.ts`)

- `lib/cv.ts` checks `existsSync(public/resume.pdf)` once, when the page is prerendered (synchronous I/O is allowed in the static shell); **rebuild after adding the PDF**. It uses `node:fs`, so only server components import it; `page.tsx` passes `hasCv` to `SiteHeader` (a client component) as a prop.
- `CvLink` renders a `download` link to `site.cvPdf`, or, without the file, a dimmed span (`aria-disabled`, `pointer-events: none`, "(coming soon)" for screen readers), so there is never a dead link. It has no hooks, so server and client components can both use it.
- Used in four places, always "Download resume": the hero, the top bar (past the hero, from 1024px), Experience and the menu.

### Blog (`sections/Blog.tsx`)

- The 2 latest posts side by side (a third would sit alone on its own row): date and reading time, title (link, new tab), excerpt. "Open Study Journal" sits right of the title. The Study Journal is in English like the page; add `lang` to title and excerpt if posts ever switch language.
- When the API returns no posts, one "Coming soon" line shows, so the section is never empty (not in the design).

### Contact (`sections/Contact.tsx` + `ContactForm.tsx`)

- Black. On the left: title, intro (with `site.replyTime`), the email in Prata, LinkedIn and GitHub. On the right: the form.
- `ContactForm` uses `useActionState(sendMessage)`: the button shows "Sending…" and is disabled while sending; each field gets `aria-invalid` (2px white border) + its error message in bold white (`aria-describedby`); a `role="status"` line beside the button (below it on phones) announces the result.
- React 19 resets a form after its action runs; on error the action returns the typed `values`, which go back in as `defaultValue`, so nothing is lost. On success the form is cleared.
- Nothing moves when the form answers (the design's fields do): each field always ends with a reserved line for its error, the button stacks "Send message" and "Sending…" in one grid cell, and the status has two lines reserved.

### Footer (`SiteFooter.tsx`, `FooterMoon.tsx`, `lib/footer-moon.ts`)

Goes on from Contact in black: a living Moon and "Back to top" (one link), then the copyright and the Moon data credit.

- **The Moon** is a WebGL sphere. One second is one day: it goes through all its phases (29.5s) and sways a little (libration), tilted as seen from Brazil. It starts as a 4-day crescent, the same picture as the still image under it, so the switch isn't noticed.
- **Mouse:** moving it anywhere in the footer brings the light from its side, and the Moon turns slightly toward it. 1.2s after it stops, the Moon goes back to its own pace. On touch, only a finger dragging on the Moon does this (`touch-pan-y` keeps the page scrolling).
- **Light on the page:** the map (157 KB) only loads when the visitor is within 700px of it; about 30 frames a second, at most 640px, and nothing is drawn while it is off screen or paused.
- The still image stays with reduced motion, data saver, no WebGL, a slow GPU or no JS; the pause button only shows while the Moon runs.
- **Not in the design:** its pause button only pauses this Moon (in the design one button pauses both), and the mouse does nothing while it is paused.

### Header and menu (`SiteHeader.tsx`)

- 76px bar fixed at the top. From 1024px: the brand | the section links | past the hero, a "Download resume" pill. Below that: the brand | a **Menu** pill. The brand reads "Portfolio" over the hero and "Leonardo Carvalho" past it. The current section's link is underlined (`aria-current="location"`).
- **Looks** (`barLooks`): see-through in white over the hero; white once 24% of the hero has scrolled; past the hero, the background of the section under it, read from `data-tone`. Before hydration (and with JS off) it is white with `mix-blend-mode: difference`, which reads on any background; `bar-motion` is only added a frame after the first real look, so the switch isn't animated.
- **Hides while scrolling down** past the hero and comes back as soon as the page scrolls up (6px of slack each way), or when focus comes into it.
- It is `position: fixed`, not `sticky` as in the design: Chrome scrolls a focused element into view, and Tab into a hidden sticky bar sent the page back to the top.
- The CV pill keeps its place while hidden (fixed 186px width) and the links slide over it with a transform. In the design it appears with `display`, which would shift the links. **If the label changes, adjust the 186px and the links' 214px** (186 + 14 gap + 14 so the last link's text meets the edge).
- "Skip to content" is the first thing Tab reaches (→ `#projects`).
- The menu is a native `<dialog>` opened with `showModal()`. The browser traps focus in it, makes the page behind inert, closes it on **Esc** and gives focus back to the Menu button. `html:has(dialog[open])` stops the page from scrolling behind it. White, with the name, a **Close** pill, the links in Prata 44px and the CV button.
- Section links come from `sections` in `site.ts`. In the menu, a click closes the dialog first, then scrolls to the section with `scrollIntoView()` and updates the URL hash; the bar's links are plain anchors (smooth scroll from CSS).
- `scrollbar-gutter: stable` on `html`: locking the scroll removes a classic (Windows-style) scrollbar, and without the reserved gutter the menu's bar was 15px wider than the page's, so "Close" sat 15px right of "Menu".

---

## 5. Content still to fill in

Placeholders in square brackets (`[Your photo]`, `[Category]`…) come from the design (translated to English) and wait for real content. All of it lives in `src/content/`:

| File | What to fill in |
| --- | --- |
| `site.ts` | email, LinkedIn URL, reply time (name, role, hero sentence and GitHub are set). The email shows in Contact |
| `about.ts` | photo (put it in `src/assets/` and import it), two paragraphs (the intro sentence and the Stack are set) |
| `experience.ts` | each job's impact and the 2022–2023 job's stack (leave `end` out for the current job; periods, roles, education and languages are set) |
| `public/resume.pdf` | the full CV. Until it exists the four CV links are dimmed and not links; **rebuild/redeploy after adding it** (the check runs when the page is prerendered) |
| `projects.ts` | 4 projects. Moedinha is partly filled (category, year, tags, code link to the `porquinho` repo: check that the repo is public); add its live URL and a 16:10 screenshot (`src/assets/projects/`), and the other 3 |

`site.ts` exports `isPlaceholder()`: the email link (`emailHref`) and external links (`ExternalLink` in `Section.tsx`) point to `#` while their value is still a `[placeholder]`.

---

## 6. Data and integrations

- **Study Journal** (Leonardo's blog, `~/projects/blog`): `GET https://study-journal.up.railway.app/api/posts` returns the published posts, newest first. (The `…-production-37c79656` URL written in the blog's CONTEXT.md returns 404; this one works.)
  - `lib/study-journal.ts` → `getLatestPosts(2)` is a `'use cache'` function. It fetches on the **server** (so the blog API's CORS list doesn't matter), validates the fields with zod (`slug`, `title`, `excerpt`, `publishedAt`, `readingMinutes`) and builds each post URL (`/posts/<slug>`).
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
| `cacheComponents` kept on (Next 16 default) | The page is fully prerendered; the Blog refreshes hourly through `'use cache'` | Random values and fetches need `connection()` + `<Suspense>` or `'use cache'`, or the build fails |
| Images in `src/assets/` (imported), not `public/` | Next reads their size; the files get hashed, cacheable URLs | Adding one means importing it |
| Sunrise drawn by a **WebGL shader** from real relief data, not a video | The light and the text masks come from the same formula, so they always match; sharp at any size; ~740 KB instead of several MB | Needs a GPU; without one the still image shows. Not testable at full speed in headless browsers (no GPU) |
| Hero starts dark through an inline script | The still image is already lit: without it, a bright flash before the night | A visitor with a slow connection sees the dark hero for up to 6s, then the still image |
| Blog posts fetched on the server with `'use cache'` | No CORS change in the blog API; posts are in the HTML (SEO); one request per hour at most | New posts can take up to an hour to show |
| Contact form through a **Server Action + Resend** | No API route or third-party form service; the API key stays on the server | Needs a Resend account; the free sender only reaches your own inbox |
| White page only, black hero top, Contact and footer | The 11.1c design; no theme switch | People with a dark system theme still see the white site |
| Top bar see-through on the hero, then in the color of the section under it, hidden while scrolling down | The 11.1c design | A scroll listener in `SiteHeader`; a new section needs a `tone` |
| Hero name and titles share one font file | Prata has one weight and is 19 KB, so it can be preloaded whole; no cut-down file to rebuild when the name changes | — |
| CV linked in four places, not a resume section | The PDF is one click away from anywhere | All four are dimmed until `public/resume.pdf` exists and the site is rebuilt |
| Own metric-matched fallback fonts instead of next/font's | next/font's fallback only exists where Arial and Times New Roman do and is matched to average English text; ours cover Android and Linux and are measured on the site's text (§4, Fonts) | The numbers must be measured again when a font changes. Turbopack ignores `adjustFontFallback: false`, hence the inline `--font-*` override in `layout.tsx` |
| Max-widths in `em`, not `ch` | `ch` follows the font in use, so text re-wrapped when the web font arrived | Converting a design value in ch needs the font's "0" width (Hanken Grotesk 0.56em, Prata 0.696em) |
| `scrollbar-gutter: stable` on `html` | The open menu's bar lines up with the page's with classic scrollbars | With classic scrollbars, Chrome sizes `vw` from the width minus the gutter, so `vw`-based sizes are ~1% smaller there (1425 instead of 1440px) |
| Entrances in **CSS + one IntersectionObserver**, no animation library | The hero runs before hydration and stays smooth while the page loads; reveals are plain attributes on server components, no wrappers | Timings live in `hero.css`, `globals.css` and `ScrollReveal.tsx`; tune them there |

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

### 2026-12-24 — Projects is a carousel again

- Leonardo asked for the design's Projects. In artboard 11.1c that section had changed from a featured project + rows to the carousel of artboard 9, with 4 new Moon images (`project-1..4.webp` replaced). It was the only change in the artboard since the footer Moon.
- New `projects.css`; `Projects.tsx` is a client component; `ArrowLeftIcon` and `ArrowRightIcon` are back; `SectionTitle` takes a `className`; `type-feature` and `type-item` are gone.
- **Content:** category and the year of every project show again. The summary and "My role" have no place in the design; both were still placeholders, so they left `projects.ts`. The intro under the title is gone too.
- Checked in headless Chromium at 1920, 1440, 1280, 820, 390 and 340px wide: cards line up with the title, same height in all of them, no horizontal overflow; arrows, bars, card click, arrow keys, mouse drag (short, vertical, at the ends, mid-slide) and touch swipe; Tab order; no layout shift, no console errors; no JS.

### 2026-12-24 — Living Moon in the footer

- Leonardo asked for the Moon animation at the end of 11.1c. The artboard had changed since it was applied: its footer now has a Moon that goes through its phases and follows the mouse, instead of a still crescent (new `FooterMoon.tsx`, `lib/footer-moon.ts`, `footer-map.webp`, `footer-still.webp`; `crescent.webp` removed).
- The WebGL code both Moons need moved from `moon-scene.ts` to `lib/webgl.ts`. The hero looks and behaves the same.
- Checked in headless Chromium at 1440×900 and 390×844: a whole month of phases, mouse on both sides, touch drag without scrolling the page, pause and resume, "Back to top", no layout shift, no console errors; the map isn't requested at the top of the page; reduced motion, no JS and no WebGL keep the still image. The hero was checked again halfway through the sunrise.

### 2026-12-24 — The hero always fills the screen

- Leonardo saw a white line at the bottom of the screen before the sunrise, and a hero that didn't cover the whole screen. The line was `<main>`, which overlaps the hero's last 6px: the hero now ends 8px below the screen (`--below` in `hero.css`). The design's height limits are gone too, so tall monitors, narrow windows and long phones are covered. The still image's `sizes` follows the new height.
- Checked in headless Chromium at 18 sizes, from 344×882 to 3840×2000 and 1080×1920: the hero reaches the bottom edge, no white line, nothing overflows.

### 2026-12-24 — The sunrise starts a little sooner

- Leonardo asked for a slightly faster start, so visitors see right away that the hero is animated. The light comes into view about 1s earlier (`START` and `sunAltitude()` in `moon-scene.ts`). The climb still takes 27s and ends on the same frame.

### 2026-12-24 — Fix: the two copies of "Carvalho" were misaligned during the sunrise

- Leonardo saw an empty strip where the light crosses "Carvalho", and the white part out of line with the black. The white copy sat 0.1em (7 to 18px) above the black one: the negative margin that gives the masks room collapsed through `.hero-last`. It is `display: flow-root` now, which stops the collapse. The black name didn't move.
- Checked in headless Chromium at 1920, 1440, 1280, 820 and 390px wide: both copies in the same place, and no gap with the light halfway through the name.

### 2026-12-24 — Landing page 11.1c (sunrise on the Moon)

- Leonardo asked to change the site's CSS to artboard **11.1c** (`project/Landing-16.dc.html`) and, asked about the hero, chose the animated Moon over the 4 random photos. The copy, anchors, form logic, blog fetch, CV logic and scroll reveals are the same.
- **Hero:** a WebGL sunrise over the Moon with text that goes from white to black along the light; still image as fallback; pause button (new `hero.css`, `HeroScene.tsx`, `lib/moon-scene.ts`, `src/assets/moon/`). Role, availability and intro are now one sentence (`site.lead`).
- **Look:** Prata and Hanken Grotesk (were Newsreader and Jost), with new measured fallbacks; black text everywhere; pill buttons (`buttons.ts`); white / `#F4F4F6` / black sections in a 1472px column; new color tokens.
- **Layout:** Projects in rows instead of a grid, screenshots in windows over the Moon; About and Experience in two columns; Blog with 2 posts side by side; Contact black, with the form beside the links; footer with a crescent Moon.
- **Top bar and menu:** 76px, takes the color of the section under it, underlines the current section, links from 1024px; white menu; new "Skip to content". The code that kept the bar on screen through jumps is gone: it was there for the 72px scroll margin, which is gone too.
- **Removed:** the 4 hero photos, `heroes.ts`, `lib/hero.ts`, `newsreader-hero.woff2`, `scripts/subset-hero-font.py`. No longer shown: project category (still in `projects.ts`), the year of the 3 smaller projects, the photo caption, the "New" badge, the CV link in Contact, the email in the menu. `/` is now fully static (no per-visit pick).
- Differences from the artboard are listed in §4 ("Not in the design").
- Checked in headless Chromium on production builds at 1920, 1440, 820, 390 and 340px wide: no horizontal overflow, nothing left hidden, no console errors; bar looks on every section, hiding, focus, links and `/#contact`; menu focus, Esc and links; form errors keep the typed text and move nothing; hero with reduced motion, no JS, no WebGL and maps that never arrive; pause, resume and resize. Layout shift with fonts delayed 2.5s: at most 0.0012 on Windows/macOS, Android and Linux font sets. Lint and types pass.
- **Not checked:** the sunrise at full speed on a real GPU, and real phones (the test browser has no GPU: the scene was stepped through at fixed moments).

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
