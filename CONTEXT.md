# CONTEXT.md — Portfolio

Reference document for the project: what the site is, how the pieces fit together, why each decision was made, and **the history of every change**. Read this file before changing anything. Whenever something changes, update the affected section and add an entry to the [Changelog](#11-changelog). This document is written in English; the site's copy is in Portuguese (pt-BR).

---

## 1. Overview

Leonardo Carvalho's personal portfolio as a front-end developer. It is **one long page** with anchor links:

| Anchor | Section | What it shows |
| --- | --- | --- |
| `#inicio` | Hero | Name, role and a full-bleed space photo, **picked at random on each visit** from 4 photos, with its credit |
| `#sobre` | Sobre | Photo, intro sentence, two paragraphs, location / focus / availability |
| `#experiencia` | Experiência | Jobs, newest first |
| `#projetos` | Projetos | Carousel of 6 projects |
| `#curriculo` | Currículo | Summary, education, languages, tools and a PDF download |
| `#blog` | Blog | The 3 latest posts of the Study Journal (Leonardo's blog, another project) |
| `#contato` | Contato | Email, LinkedIn, GitHub and a contact form that sends an email |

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
   ├─ assets/hero/      # the 4 hero photos (imported, so Next knows their size and makes a blur placeholder)
   ├─ app/
   │  ├─ actions.ts     # Server Action sendMessage (contact form → Resend)
   │  ├─ layout.tsx     # fonts (next/font), <html lang="pt-BR">, metadata
   │  ├─ page.tsx       # the landing page
   │  └─ globals.css    # Tailwind v4 tokens and custom utilities (see §4)
   ├─ components/
   │  ├─ Hero.tsx       # hero; the photo + credit stream in per request
   │  ├─ Section.tsx    # Section (anchor + Bodoni title + aside), SectionAside, ImageSlot, shared link/button classes
   │  ├─ sections/      # one component per page section
   │  │  ├─ About.tsx
   │  │  ├─ Blog.tsx      # async server component: latest Study Journal posts
   │  │  ├─ Contact.tsx   # email, links and the form
   │  │  ├─ ContactForm.tsx # client: useActionState + field errors
   │  │  ├─ Experience.tsx
   │  │  ├─ Projects.tsx  # client: carousel
   │  │  └─ Resume.tsx    # Currículo; checks public/curriculo.pdf at build time
   │  ├─ SiteHeader.tsx # client: sticky top bar + full-screen menu (<dialog>)
   │  ├─ SiteFooter.tsx
   │  └─ icons.tsx      # line icons from the design (menu, close, arrows)
   ├─ content/
   │  ├─ about.ts       # Sobre: photo, caption, intro sentence, two paragraphs
   │  ├─ experience.ts  # jobs, newest first
   │  ├─ resume.ts      # Currículo: summary, education, languages, tools
   │  ├─ projects.ts    # carousel cards: name, category, stack, year, optional image and link
   │  ├─ heroes.ts      # the 4 hero photos: alt text, credit, position, opacity
   │  └─ site.ts        # name, role, email, links, location, availability, CV path, section list
   └─ lib/
      ├─ format.ts      # pt-BR long dates ("30 de novembro de 2026")
      ├─ hero.ts        # pickRandomHero(): connection() + Math.random()
      └─ study-journal.ts # getLatestPosts(): cached fetch of the blog API
```

---

## 4. Design source

- **Canvas:** "Portfólio Front-end — Direções de estilo" on Claude Design (artifact `30a8bc11-95dd-4681-bfaa-f583f4fc5b43`, https://claude.ai/artifact/71W3u7nirKzjUYhxdrDpLi).
- **Layout followed:** artboard **"9.1 · Landing page preta (dark)"** (`project/Landing-3.dc.html`).
- **Hero photos:** taken from the home artboards **1.1–1.4** instead of 9.1's own photo (SMACS 0723).

| Hero | Artboard | Photo | Opacity / position |
| --- | --- | --- | --- |
| `jatos` | 1.1 · Jatos (Hubble) | Galaxy Hercules A | 1 · 50% 50% |
| `campo-profundo` | 1.2 · Campo profundo (Webb) | Field around quasar J0100+2802 | 0.85 · 50% 50% |
| `netuno` | 1.3 · Netuno (Webb) | Neptune and its rings | 1 · 50% 30% |
| `ultra-deep-field` | 1.4 · Ultra Deep Field (Hubble) | Hubble Ultra Deep Field | 0.8 · 50% 50% |

Photos: copied byte-for-byte from the design's assets (same SHA-256). They are NASA/ESA/CSA/STScI images; the credit line from each artboard is shown with the photo.

**Not used:** the multi-page "Jatos" artboards (2–8), the light ("claro") variants, the project layouts 3.1–3.7 and Landing 9.

### Fonts (`src/app/layout.tsx`, all from `next/font/google`, self-hosted at build time)

| Role | Font | Tailwind class | Notes |
| --- | --- | --- | --- |
| Section titles, project and post titles, menu | Bodoni Moda | `font-display` | Variable, with the `opsz` (optical size) axis |
| Hero name only | Newsreader | `font-hero` | Light 300, `opsz` axis |
| Interface and body text | Jost | `font-sans` (default) | Body size 17px |

#### Fallback fonts (`globals.css`): no layout shift when the fonts arrive

The fonts load with `display: swap`, so text first shows in a local font and then swaps. So that the swap moves nothing, each web font has **metric-matched fallbacks**: `@font-face` rules over a local font, with `size-adjust` (the web font's width over the local font's, measured on the site's own text) and the web font's ascent and descent (`ascent-override` / `descent-override`, divided by `size-adjust`). The stacks in `@theme inline` try them in order; a face whose local font isn't installed is skipped.

| Web font | Windows, macOS, iOS | Android, ChromeOS | Linux |
| --- | --- | --- | --- |
| Jost (400, plus a face for 500, which is wider) | Arial | Roboto | DejaVu Sans |
| Newsreader (300, measured on "Leonardo Carvalho") | Times New Roman | Noto Serif | DejaVu Serif |
| Bodoni Moda (400, section titles and post titles) | Times New Roman | Noto Serif | DejaVu Serif |

- They replace next/font's own fallback (`adjustFontFallback: false` in `layout.tsx`). That one only knows Arial and Times New Roman, so Android and Linux got an unadjusted font, and it is matched to average English text: the hero name came out 13px narrower and a Blog title wrapped to two lines.
- **Turbopack ignores `adjustFontFallback: false`** (Next 16.4.6; webpack honors it) and still lists its fallback in `--font-jost` etc. So `layout.tsx` sets `--font-jost`, `--font-newsreader` and `--font-bodoni` again as an inline style on `<html>`, with only the web font's own family (`primaryFamily()`).
- **Measure again when a font, a weight or the hero name changes.** Load the page, add the local font as a `FontFace`, and divide the width of the same text in the web font by its width in the local font: that is `size-adjust`. Ascent/descent of the web fonts, in em: Jost 1.07 / 0.375, Newsreader 0.735 / 0.265, Bodoni Moda 1.125 / 0.40. Liberation Sans/Serif have the same widths as Arial/Times New Roman, so they stand in for them on Linux.
- **Max-widths are in `em`, never `ch`.** `ch` is the width of "0" in the font in use, so a `max-w-[40ch]` paragraph changed width (and re-wrapped) when the web font replaced its fallback. Jost's "0" is 0.6em and Bodoni Moda's 0.6194em: the design's 40ch is `24em`, 22ch in Bodoni is `13.63em`, and so on.

### Colors (`src/app/globals.css`, `@theme`)

| Token | Hex | Used for |
| --- | --- | --- |
| `black` (Tailwind's) | `#000000` | Page background |
| `ivory` | `#F2F0EC` | Text, primary buttons |
| `line` | `#262626` | Borders, inactive progress bars |
| `muted` | `#8C8C8C` | Support text, credits, hover borders |
| `soft` | `#B8B8B8` | Role line, current job text |
| `dim` | `#333333` | Menu links at rest, input placeholders |
| `surface` | `#0D0D0D` | Empty image slots |
| `error` | `#E07A6B` | Form errors (not in the design; about 7:1 contrast on black) |

### Custom utilities (`globals.css`)

| Utility | Value |
| --- | --- |
| `gutter-x` | side padding `clamp(20px, 5vw, 96px)` |
| `section-pt` | space above a section `clamp(140px, 12vw, 240px)` |
| `section-gap` | gap between a section's header and content `clamp(48px, 4vw, 80px)` |
| `type-section` | Bodoni section title, `clamp(56px, 7vw, 132px)` |
| `animate-nudge` | the scroll cue arrow bobbing up and down |

Reduced motion turns off every animation, transition and smooth scroll.

### Hero (`Hero.tsx`)

- Height: **the full screen** on every device (`h-svh`, i.e. `100svh`: the viewport with the mobile browser bars showing, so it matches what is visible when the site opens). Minimum `clamp(640px, 42vw, 760px)`: it grows with the name's font size so the scroll cue never runs into the role line on short, wide windows (e.g. 1920×600 gets 760px and scrolls a little).
- Known issue: between about 768 and 1480px wide, the two long credits (`jatos`, `campo-profundo`) wrap to 3 lines and overlap the desktop scroll cue. It predates the full-screen height and is not fixed yet.
- Everything is prerendered except `RandomPhoto`, which sits in `<Suspense fallback={null}>`: it calls `pickRandomHero()` (`connection()` + `Math.random()`), then renders the `next/image` photo (`fill`, `sizes="100vw"`, blur placeholder, `loading="eager"`, `fetchPriority="high"`) and its credit. The build marks `/` as **Partial Prerender** (◐).
- Overlays from 9.1: black radial ellipse behind the name and a 240px fade to black at the bottom.
- Scroll cue (round arrow → `#sobre`): bottom center on desktop; on phones it sits under "Frontend developer" so it doesn't overlap the credit.

### Sections (`Section.tsx` + `sections/`)

- Every section uses `<Section id title aside>`: `aria-labelledby` on the title, `scroll-margin-top: 120px` so anchors land under the sticky bar, `section-pt` and `section-gap` spacing.
- **Sobre:** 4:5 photo slot (or the real photo via `next/image`), Bodoni intro sentence (max 22ch), two muted paragraphs, a list with top borders (Localização / Foco / Disponibilidade).
- **Experiência:** "Ver currículo completo" → `#curriculo`. Rows: period (200px) | role in Bodoni + company | impact + stack. The current job (first, no `end`) has an ivory period and lighter impact text.

### Projetos carousel (`sections/Projects.tsx`, client component)

- From 9.1: `--cw: clamp(280px, 50vw, 940px)` card width, `--gap: clamp(24px, 2.4vw, 48px)`; the list slides with `translateX(calc(selected * -1 * (var(--cw) + var(--gap))))` in 0.7s `cubic-bezier(.2,.7,.2,1)`; cards that are not selected have opacity 0.35.
- Controls: `aria-live` counter "n / 6", round prev/next buttons (`aria-disabled` at the ends, so focus is not lost), and 6 progress bars that are buttons (`aria-current` on the active one).
- Extras not in the design: **arrow keys** (anywhere in the track or the bars), **swipe** on touch screens (pointer events + `touch-action: pan-y`), and **focusing a card selects it**, so Tab moves the carousel.
- The track uses `overflow: clip`, not `hidden`: with `hidden`, focusing an off-screen card would scroll the track by itself and break the transform.
- Clicking a card selects it. Clicking the **selected** card opens its `href` (new tab) when it has one.
- As in 9.1, the track clips at its padding edge, so the previous card peeks into the left margin.
- The counter uses `tabular-nums`, so its width doesn't change between "1" and the other digits.

### Currículo (`sections/Resume.tsx`)

- Aside: intro text + ivory "Baixar currículo em PDF" button (`download` link to `site.cvPdf`).
- `existsSync(public/curriculo.pdf)` runs once when the page is prerendered (synchronous I/O is allowed in the static shell). Without the file, the button is rendered as a dimmed, `aria-disabled` span with "(em breve)" for screen readers, so there is never a dead link.
- Content: "Resumo" row in Bodoni between two lines, then Formação | Idiomas | Ferramentas.

### Blog (`sections/Blog.tsx`)

- Aside: intro + "Abrir o Study Journal" (new tab).
- Each post is one row-wide link (new tab): date + reading time (+ "Novo") | Bodoni title (underlined on hover) + excerpt. Title and excerpt carry `lang="en"` because the Study Journal is written in English; change it if posts switch language.
- Fewer than 3 posts → one "Em breve" row at the end.

### Contato (`sections/Contact.tsx` + `ContactForm.tsx`)

- Centered, as in 9.1: title, intro (with `site.replyTime`), the email as a big Bodoni link, LinkedIn and GitHub (open in a new tab once they are real URLs), then the form with underline-only inputs.
- `ContactForm` uses `useActionState(sendMessage)`: the button shows "Enviando…" and is disabled while sending; each field gets `aria-invalid` + its error message (`aria-describedby`); a `role="status"` line below the button announces the result.
- React 19 resets a form after its action runs; on error the action returns the typed `values`, which go back in as `defaultValue`, so nothing is lost. On success the form is cleared.
- Nothing moves when the form answers. Each field always ends with a reserved 20px line for its error (the gaps around it shrank by as much, so the spacing without errors is unchanged). The button stacks "Enviar mensagem" and "Enviando…" in one grid cell, so it keeps the longer label's width. The status line has two lines reserved, since the longer messages wrap on phones.

### Header and menu (`SiteHeader.tsx`)

- Sticky 120px bar with a black gradient, over the hero (`-mb-[120px]`): empty | **PORTFOLIO** (links to `#inicio`) | **Menu** pill.
- The menu is a native `<dialog>` opened with `showModal()`. The browser traps focus in it, makes the page behind inert, closes it on **Esc** and gives focus back to the Menu button. `html:has(dialog[open])` stops the page from scrolling behind it.
- On phones (below `sm`) the brand text is smaller and the pills show only their icon (the button keeps its `aria-label`), so "PORTFOLIO" and the pill don't collide.
- Menu links come from `sections` in `site.ts`. A click closes the dialog first, then scrolls to the section with `scrollIntoView()` (which respects `scroll-margin-top: 120px` and reduced motion) and updates the URL hash.
- `scrollbar-gutter: stable` on `html`: locking the scroll removes a classic (Windows-style) scrollbar, and without the reserved gutter the menu's bar was 15px wider than the page's, so "Fechar" sat 15px right of "Menu".

---

## 5. Content still to fill in

Placeholders in square brackets (`[Sua foto]`, `[Cargo]`…) come straight from the design and wait for real content. All of it lives in `src/content/`:

| File | What to fill in |
| --- | --- |
| `site.ts` | email, LinkedIn URL, city, availability, reply time (GitHub is already set). The email shows big in Contato and in the menu |
| `about.ts` | photo (put it in `src/assets/` and import it), caption, intro sentence, two paragraphs |
| `experience.ts` | jobs: period, role, company, place, impact, stack. Leave `end` out for the current job |
| `resume.ts` | summary, education, languages, tools |
| `public/curriculo.pdf` | the full CV. Until it exists the "Baixar currículo em PDF" button is dimmed and not a link; **rebuild/redeploy after adding it** (the check runs when the page is prerendered) |
| `projects.ts` | the 6 projects. Moedinha (the `porquinho` repo) is filled; add a 16:10 screenshot (`src/assets/projects/`) and an `href` to each |

`site.ts` exports `isPlaceholder()`: links (`emailHref`, `linkHref`) point to `#` while their value is still a `[placeholder]`.

---

## 6. Data and integrations

- **Study Journal** (Leonardo's blog, `~/projects/blog`): `GET https://study-journal.up.railway.app/api/posts` returns the published posts, newest first. (The `…-production-37c79656` URL written in the blog's CONTEXT.md returns 404; this one works.)
  - `lib/study-journal.ts` → `getLatestPosts(3)` is a `'use cache'` function. It fetches on the **server** (so the blog API's CORS list doesn't matter), validates the fields with zod (`slug`, `title`, `excerpt`, `publishedAt`, `readingMinutes`), builds each post URL (`/posts/<slug>`) and flags the newest post as **Novo** if it is at most 14 days old.
  - Success → `cacheLife('hours')`: part of the prerendered page, refreshed in the background at most once an hour (build output: revalidate `1h`, expire `1d`).
  - Failure (8 s timeout, HTTP error, bad JSON) → one retry after 1.5 s (the Railway service sleeps when idle), then `[]` with `cacheLife('minutes')`, so the section shows only its "Em breve" row and tries again soon. The page never breaks because of the blog.
- **Resend:** sends the contact form to Leonardo's inbox (`app/actions.ts` → `sendMessage`).
  - Validation with zod on the server (name 2–100, valid email, message 10–5000 characters); the inputs also have `required`/`type="email"`/`maxLength` so the browser catches the obvious cases first.
  - Hidden **honeypot** field `website`: if filled (bots), the action pretends it worked and sends nothing.
  - The email goes to `CONTACT_TO_EMAIL` with `replyTo` set to the visitor, so "Reply" answers them directly.
  - Without `RESEND_API_KEY` or `CONTACT_TO_EMAIL`, the form shows "O formulário ainda não está configurado…" and logs `[contact] … is not set` on the server.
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
- The Study Journal is fetched **during the build** too, so `pnpm build` needs internet access; without it the build still passes and the Blog shows only "Em breve" until the next refresh (about a minute after the site starts serving).
- Deploy target: Vercel (not set up yet). Add the variables from §7 in the project settings.

---

## 9. Decisions and trade-offs

| Decision | Reason | Cost / watch out |
| --- | --- | --- |
| **Next.js** instead of Vite | The Study Journal API only accepts browser requests from its `CORS_ORIGINS`; a server fetch avoids that. Also Server Actions for the form and full HTML for SEO | Needs a Node host (Vercel) instead of any static host |
| New folder `~/projects/portfolio` | The old `~/projects/Portifolio` holds earlier static projects and stays untouched | Two similar folder names |
| `cacheComponents` kept on (Next 16 default) | Static shell + streaming: the page is prerendered and only the random hero photo is rendered per request | Random values and fetches need `connection()` + `<Suspense>` or `'use cache'`, or the build fails |
| Hero photos in `src/assets/` (imported), not `public/` | Next reads their size and makes a blur placeholder; the files get hashed, cacheable URLs | Adding a photo means importing it in `heroes.ts` |
| Random pick in `lib/hero.ts`, not in the component | React's purity lint rule (`react-hooks/purity`) rejects `Math.random()` in a component body; a data helper with `connection()` is the pattern from the Next docs | — |
| Netuno photo is only 1059×1059 | It is the file from the design | It is upscaled on wide screens (a little soft) |
| Blog posts fetched on the server with `'use cache'` | No CORS change in the blog API; posts are in the HTML (SEO); one request per hour at most | New posts can take up to an hour to show |
| Contact form through a **Server Action + Resend** | No API route or third-party form service; the API key stays on the server | Needs a Resend account; the free sender only reaches your own inbox |
| Dark only | The 9.1 design is dark; the light variants belong to the other direction | People with a light system theme still see the dark site |
| Own metric-matched fallback fonts instead of next/font's | next/font's fallback only exists where Arial and Times New Roman do and is matched to average English text; ours cover Android and Linux and are measured on the site's text (§4, Fonts) | The numbers must be measured again when a font, a weight or the hero name changes. Turbopack ignores `adjustFontFallback: false`, hence the inline `--font-*` override in `layout.tsx` |
| Max-widths in `em`, not `ch` | `ch` follows the font in use, so text re-wrapped when the web font arrived | Converting a design value in ch needs the font's "0" width (Jost 0.6em, Bodoni Moda 0.6194em) |
| `scrollbar-gutter: stable` on `html` | The open menu's bar lines up with the page's with classic scrollbars | With classic scrollbars, Chrome sizes `vw` from the width minus the gutter, so `vw`-based sizes are ~1% smaller there (1425 instead of 1440px) |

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

### 2026-12-09 — Layout shift fixes: fonts, contact form, menu, carousel counter

- Measured with the `fix-layout-shift` skill's script on production builds: each load on Slow 4G with the cache off, at 390px (4× CPU) and 1440px, plus the flows (menu → Contato, carousel, contact form with errors, without Resend, and success through the honeypot) and direct links (`/#projetos`, `/#contato`). Font setups as on Linux (DejaVu), Android (Roboto, Noto Serif) and Windows/macOS (Liberation standing in for Arial/Times New Roman, same widths).
- **Fonts:** own metric-matched fallbacks and `ch` → `em` max-widths (§4, Fonts). Why: on Android and Linux next/font's fallback doesn't load, so the hero name moved 6–15px and changed width by up to 58px when Newsreader arrived; on every system a Blog title wrapped to two lines in the fallback and Jost re-wrapped the `ch`-wide texts, so a direct link to `#contato` moved the section 42–65px.
- **Contact form:** reserved lines for the errors and the status, fixed-width submit button. Why: errors arriving ~0.6s after the click pushed the button 52px down, and "Enviando…" shrank the button under the pointer.
- **Menu:** `scrollbar-gutter: stable`. Why: with classic scrollbars "Fechar" appeared 15px right of "Menu".
- **Carousel counter:** `tabular-nums` ("1" was 2px narrower than the other digits).
- The hero photo itself never shifted anything: it fills a box of fixed height. It only arrives late on slow connections.
- Load CLS before → after, 390px / 1440px: Linux 0.0064 / 0.0032 → 0 / ≤0.0016; Android 0.0044 / 0.0021 → 0 / ≤0.0015; Windows/macOS 0 / 0.0007 → 0 / 0.0001. `/#contato` at 1440px: 0.0612 → 0.0006 (Linux), 0.0025 → 0 (Windows/macOS). Contact form with errors: 0.039 (390px) and 0.011 (1440px) → 0. Left: the centered uppercase labels ("FRONTEND DEVELOPER", "PORTFOLIO") still change 3–7px in width at the Jost swap, and the longest photo credit can gain a line on Android/Linux (it is absolutely positioned and pushes nothing).
- Checked: with the fonts loaded, the page is identical to before at 390px; at 1440px only `vw`-based sizes differ, by the scrollbar gutter (§9). Lint and types pass.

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
