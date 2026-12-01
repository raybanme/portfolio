# DESIGN.md — Portfolio research & art direction

**Subject:** Subrat Ojha — backend / Java software developer, Hyderabad  
**Niche:** software-engineer portfolios with a backend and systems focus  
**Status:** **D3 — Soft Systems selected** · full site built · ready for review  
**Research date:** 01 December 2026

---

## 1. Brief

Build a portfolio that makes a hiring manager understand three things in under a minute:

1. Subrat builds backend systems — not just screens.
2. He has shipped real insurance workflows at IbaseIT and finished substantial personal systems.
3. He is precise, calm, and pleasant to work with.

The portfolio is for two audiences at once:

- **The 45-second recruiter:** needs role, location, stack, proof, résumé, contact.
- **The 5-minute engineer:** wants architecture decisions, failure handling, and honest trade-offs.

Scope after a direction is chosen: **HOME · WORK · 3 case studies (Danni, ShipCommerce, ResumeXpert) · ABOUT · RÉSUMÉ · 404.**  
Rule for all copy: no invented metrics, logos, testimonials, or “years of experience.”

---

## 2. How the research was done

Ten live sites were visited on 01 Dec 2026 at a **1440 × 900** viewport using headless Chromium. Fold and full-page screenshots were captured, and computed typography and colour values were sampled from the live DOM. Screenshots live in [`research/screenshots/`](research/screenshots/). Reference screenshots are research evidence only — **none of them are assets to ship**.

> Brittany Chiang’s page uses a scroll-driven fixed layout, so its full-page capture was blank. Her fold capture is the reliable reference.

The first three finalist references were turned into A/B/C homepage mockups. That set was rejected. Round 2 keeps the useful DNA from four references — Cassidy Williams, Lee Robinson, Tania Rascia, and Josh Comeau — and resets to a cooler, quieter base. The current three complete homepages are on one review page:

**→ [`minimal-3.html`](minimal-3.html)**

---

## 3. The ten references

### 01. Brittany Chiang — [brittanychiang.com](https://brittanychiang.com)

![Brittany Chiang homepage](research/screenshots/brittany-chiang-fold.png)

**Layout.** A fixed left identity column (name, role, tagline, numbered section nav, social icons) and a scrolling right content column. At 1440px the left block begins at 128px, the right column begins at 704px, and the right measure is roughly 590px. Sections are separated by about 96px. The nav is also a scroll-progress indicator.

**Type.** Inter. H1 48/48, 700, −1.2px tracking. H2 20/28, 500, −0.5px. Body 16/26. Small uppercase labels with wide tracking.

**Colour.** Navy `#0F172A`, headings `#E2E8F0`, body `#94A3B8`, mint `#5EEAD4`, mint-tinted tag backgrounds `rgba(45,212,191,.1)`.

**Spacing.** 16px base rhythm; 8px tag gaps; 96px section padding; 8px grid gaps inside experience entries.

**Why it works.** Your identity never leaves the screen, so long-scroll content still feels anchored. The numbered rail turns navigation into orientation. The palette is quiet enough that the writing carries the page, and there is a real human voice in the copy.

**Take for Subrat.** Keep the persistent identity and the section rail; they suit a systems thinker. Do not copy the navy/mint skin — it is now the default developer-portfolio look.

**Watch out.** No project imagery; everything depends on copy. The fixed left column can feel empty on tall screens.

---

### 02. Rauno Freiberg — [rauno.me](https://rauno.me)

![Rauno Freiberg homepage](research/screenshots/rauno-freiberg-fold.png)

**Layout.** A horizontal sequence of oversized slides rather than a vertical page. The full capture is **6,648px wide**. The first viewport shows one white card, a huge acid-yellow circle, and the next slide peeking in from the right. Tiny labels and tick marks sit at the edges. There is no conventional header or grid.

**Type.** System sans. The statement is set at roughly 85px with very tight leading — the type is the image. H1 32/500; micro-labels around 12px.

**Colour.** Grey `#EDEDED`, white cards, ink `#171717`, acid yellow `#FFFF02`, a small orange accent.

**Spacing.** Enormous margins and deliberate cropping. The composition, not a spacing scale, creates rhythm. Objects overlap; the circle is allowed to run off the card.

**Why it works.** It has a point of view. You remember it after one glance, and the horizontal browsing feels like flipping through a printed portfolio. Type scale does all the work without imagery.

**Take for Subrat.** One oversized statement and one loud accent can carry a page. Use the confidence, not the whole structure.

**Watch out.** Hostile to a 45-second scan; no conventional case-study hierarchy. It requires strong art direction and careful accessibility.

---

### 03. Lee Robinson — [leerob.com](https://leerob.com)

![Lee Robinson homepage](research/screenshots/lee-robinson-fold.png)

**Layout.** A short, asymmetric two-column page: text column roughly 584px, illustration column roughly 464px. Header wordmark, a Default/Long bio toggle, a two-column Notes list, and a ruled blog index. The entire page is only about 1,220px tall — it behaves like a profile, not a résumé.

**Type.** Iowan Old Style / Palatino / Georgia. H1 42.4/48.8, 600, −0.85px. Body 17/27.2. The serif is used everywhere, including the wordmark and lists.

**Colour.** White `#FFFFFF`, ink `#282828`, muted `#676767`, illustration panel `#F3F3F2`. The city illustration supplies all the colour.

**Spacing.** Page padding around 49px. Section gaps 32–40px. Blog rows use 1px rules and 16px vertical padding. Reading measure is about 60 characters.

**Why it works.** The serif makes a technical person feel warm and credible. The asymmetry stops it from feeling like a template. A single bespoke illustration does more than a wall of logos. The copy is short and confident.

**Take for Subrat.** Serif display + warm white + an asymmetric split is a strong, less-common direction. Commission or draw one distinctive graphic instead of using stock art.

**Watch out.** The illustration is load-bearing. The page is more “about me” than “here is my work,” and there is little technical proof above the fold.

---

### 04. Josh Comeau — [joshwcomeau.com](https://www.joshwcomeau.com)

![Josh Comeau homepage](research/screenshots/josh-comeau-fold.png)

**Layout.** Centered content around 1,100px. The hero stacks custom “JOY” lettering, a rainbow arc, a cream announcement card, and a small illustrated character. Below, a two-thirds article list and a one-third sidebar of categories and popular posts.

**Type.** Wotfard, a custom geometric sans. H1 32/48, 700. Hero body 18/27. Section labels 16px uppercase, 2px tracking, hot pink.

**Colour.** Sky `#A0D4EE`, lighter sky `#B1DFF6`, cream `#FFF5CC`, ink `#0A0C10`, hot pink `#E60067`, link blue, white. The rainbow is not decoration — it is the brand.

**Spacing.** 24–32px card padding; 48–64px section gaps; curved colour bands create rhythm instead of rules.

**Why it works.** It commits to a world. The playfulness fits the teaching subject and the custom lettering makes the brand unmistakable. Categories are simple pills, so a deep content archive still scans.

**Take for Subrat.** Pick one colour world and one bespoke hero moment. Use a single accent for labels and categories.

**Watch out.** It leans course-sales and illustration-heavy. That level of whimsy would undercut an enterprise-insurance portfolio.

---

### 05. Paco Coursey — [paco.me](https://paco.me)

![Paco Coursey homepage](research/screenshots/paco-coursey-fold.png)

**Layout.** A 680px reading column inside a 1,072px container, with 128px of top padding. Name, short bio, then three columns: Building / Projects / Writing. A short “Now” essay and a “Find flow.” footer. The page is 1,424px tall.

**Type.** Söhne / Inter. Body 16/28. The name is only 16px/500. H2s are 14/20 in grey. Italics and underlines carry emphasis; there is no display type.

**Colour.** White, black, and `#3A3A3A`. Zero accent colour. Links are separated by underlines and arrows.

**Spacing.** Huge top padding, 32px column gutters, 64–96px between sections. The page feels empty in a confident way.

**Why it works.** Restraint reads as seniority. The reading rhythm is excellent. Every link has a reason to exist. It proves you do not need visual noise to look credible.

**Take for Subrat.** Whitespace and small type can be powerful. Use this discipline, but add clearer hierarchy and proof for a mid-level job search.

**Watch out.** Too quiet for a recruiter who does not already know the name. There is almost no evidence of work or outcomes.

---

### 06. Tania Rascia — [taniarascia.com](https://www.taniarascia.com)

![Tania Rascia homepage](research/screenshots/tania-rascia-fold.png)

**Layout.** A 272px fixed sidebar (logo, intro, nav, socials at the bottom) beside a 1,020px main column. The main column includes a career timeline, latest posts, “shelves” of writing, a series list, and a 3-column project grid.

**Type.** Outfit for headings: 48/57.6, 700. Body system sans 16/24.8. H2 20.8/27. Small labels and tags throughout.

**Colour.** Cream page `#F8F4E6`, warm tan cards `#F1EAD5`, borders `#ECE4CA`, ink `#1D1D22`, body `#28282E`, muted `#5A5A61`, magenta accent `#B12D6C`, green sprout.

**Spacing.** 32px page padding; 24px card gaps; 16px card padding; roughly 40px between content blocks. 1px borders do the structural work.

**Why it works.** The timeline turns a career into a story. Warm cream and magenta feel personal without being childish. The card grammar is consistent, so a dense page still feels navigable.

**Take for Subrat.** Use a short narrative timeline on the About page and keep a consistent card grammar. Warmth is an advantage in a backend portfolio.

**Watch out.** Many competing modules; the fixed sidebar can crowd. Mixed emoji and icons dilute the visual system.

---

### 07. Addy Osmani — [addyosmani.com](https://addyosmani.com)

![Addy Osmani homepage](research/screenshots/addy-osmani-fold.png)

**Layout.** A 900px black hero: enormous name on the left, stage photo on the right, black nav. Below, a light grey section of book covers, then giant typographic article tiles, talks, videos, and social proof — a maximalist evidence wall.

**Type.** Inter for the display name: 96/102, 700, −4.48px. Helvetica Neue for body 16/27.2. Tiny 11px labels. Article tiles are almost poster-scale.

**Colour.** Black `#000`, white, light grey `#CCC`, body `#333`, link blue `#4576C0`, yellow highlight `#FEED73`.

**Spacing.** Dense 8–16px book grids; 64–96px between major sections. The density is the point — it reads as a body of work.

**Why it works.** Authority through scale and evidence. The name is the brand. Books, talks, and logos answer “why should I listen to you?” before you read a paragraph.

**Take for Subrat.** A big name and a proof wall can be powerful. Use one-tenth of the density and much more editing.

**Watch out.** Inconsistent palettes and overwhelming volume. It is a personal media empire, not a focused job portfolio.

---

### 08. Cassidy Williams — [cassidoo.co](https://cassidoo.co)

![Cassidy Williams homepage](research/screenshots/cassidy-williams-fold.png)

**Layout.** A centered, narrow column around 672px. Name and circular photo at the top, monospace nav, then one column of posts, tags, and subscribe links. The page is 1,661px tall.

**Type.** iA Writer Mono everywhere. H1 32/400; H2 24; body 16/25.6; nav 16. The monospace is the personality.

**Colour.** Near-white pink `#FAF5F6`, ink `#252525`, muted `#6B6B6B`, plus multicoloured underlines (green, pink, orange, yellow).

**Spacing.** 64px top; 24px between paragraphs; 48px between posts; roughly 45 characters per line.

**Why it works.** The voice is unmistakable. Mono feels personal and technical at the same time. Coloured underlines add delight at almost no cost, and the photo humanises the page instantly.

**Take for Subrat.** Borrow the confidence of a single typeface and the coloured-link detail; do not use mono for long body copy.

**Watch out.** Monospace body text is tiring at length. Hierarchy is weak, and there is little evidence of shipped work.

---

### 09. Stefan Judis — [stefanjudis.com](https://www.stefanjudis.com)

![Stefan Judis homepage](research/screenshots/stefan-judis-fold.png)

**Layout.** Roughly 1,100px wide. A huge statement headline spans the top; below, a two-thirds blog list and a one-third newsletter/popular-links rail. The footer is a dark blue three-column block.

**Type.** system-ui. H1 91.2/91.2, 900 — almost poster type. Body 19.2/30.7 (1.6 line-height). H2 28.8/46. Highlighted verbs get a thick pale underline.

**Colour.** White with a faint grid; slate ink `#394D5C`; blue `#1C7CBB` / `#1D5A88`; pale blue `#E3F0F8`; white text in the footer.

**Spacing.** 64px section gaps; 32px gutters; 24px card padding; 1.6 body leading.

**Why it works.** The statement headline is specific and has a voice. The grid-paper background adds technical texture without noise. The split between “new on the blog” and “newsletter” is immediately clear.

**Take for Subrat.** Use a specific statement headline with one emphasised phrase, and a subtle grid texture if the direction needs technical texture.

**Watch out.** It reads as a content brand more than a portfolio. The footer and highlight effects can get busy.

---

### 10. Michelle Barker — [michellebarker.co.uk](https://michellebarker.co.uk)

![Michelle Barker homepage](research/screenshots/michelle-barker-fold.png)

**Layout.** Minimal header (name left, Writing/Talks/About right), a centred hero around 720px, and three illustrated entry points. The entire page is about 975px tall.

**Type.** Parkinsans for display: 61/73, 620. Source Serif 4 for body: 20/30, with a 23/36.8 intro. The mix of soft geometric sans and serif is the whole identity.

**Colour.** Pure white and black only. Hand-drawn ink illustrations supply the warmth.

**Spacing.** 24px header; hero starts around 200px down; 48–64px gaps; 24px column gutters; huge negative space.

**Why it works.** Craft. The hand-drawn underline and icons feel human, not templated. The serif body invites reading. It says “designer who codes” with almost no colour.

**Take for Subrat.** A small hand-drawn mark or diagram can add warmth without a photo. White space is a luxury signal; use it deliberately.

**Watch out.** Too little information for a job-seeking engineer. Custom illustration is only worth it if it is genuinely good.

---

## 4. What the ten sites agree on

1. **One idea per page.** A fixed rail, a poster statement, a serif profile, a colour world. The memorable sites do one thing all the way.
2. **Palette discipline.** The best use one accent, or one controlled colour world. Multiple decorative colours read as indecision.
3. **Type contrast beats decoration.** A 90px serif against 16px sans, or 196px grotesk against 9px mono, creates more energy than cards and shadows.
4. **Spacing is the system.** The strong sites use a consistent base rhythm (usually 8px) and then spend it on 64–128px section gaps, 1.5–1.7 body leading, and 60–70ch measures.
5. **Persistent context helps a one-pager.** A fixed identity rail or numbered nav keeps a long page from feeling lost.
6. **Proof density is a choice.** Addy maximises evidence; Paco minimises it. A job portfolio needs the middle: enough proof to be credible, enough editing to be readable.
7. **Real artifacts beat stock.** Custom lettering, diagrams, and drawings do more than generic illustrations. No stock photos of “developer at laptop.”

### Anti-patterns to avoid

- A navy + mint Brittany clone. It is the most copied developer-portfolio look of the last five years.
- Skill percentage bars, “passionate developer” copy, and logo walls that imply employers you did not work for.
- Body copy in monospace, 8px grey text, or low-contrast accent links.
- Animations that delay content or hijack scrolling.
- Fake metrics. The résumé has concrete facts; use those.

---

## 5. The three current directions (round 2)

The first set (A Editorial, B Operator, C Statement) was rejected: too warm, too dark, or too loud. Round 2 keeps the useful parts of the four references Subrat named — Cassidy's quiet personal column, Lee's serif calm, Tania's warmth and cards, Josh's small moments of colour — but rebuilds the base as **cool or neutral, never warm cream**.

All three use the same verified facts. They are homepages only; no case-study pages are built until a direction is chosen.

**Review them at [`minimal-3.html`](minimal-3.html).**

### D1 — The Notebook
**After:** Cassidy Williams.  
**Mockup:** [`minimal-3.html#d1`](minimal-3.html#d1) · [desktop fold](research/minimal-3/desktop-mockup-d1-fold-clean.png)

- **Layout:** 760px centred single column; name and monogram; centred mono nav; ruled work list; no cards.
- **Type:** Fraunces for name and headings, Inter for body, JetBrains Mono for labels.
- **Colour:** cool white `#F9FAF9`, ink `#202321`, muted `#636A63`, rose `#A84651`, sky `#DEEBF1`.
- **Spacing:** generous, single rhythm; 40–52px section padding; 62ch measure.
- **Emphasises:** voice, restraint, personality.
- **Best for:** the calmest, most personal first impression.
- **Trade-off:** least visual evidence of the three.

### D2 — Field Notes
**After:** Lee Robinson.  
**Mockup:** [`minimal-3.html#d2`](minimal-3.html#d2) · [desktop fold](research/minimal-3/desktop-mockup-d2-fold-clean.png)

- **Layout:** asymmetric editorial split; text left, one quiet botanical drawing right; Notes in two columns; ruled work list.
- **Type:** Instrument Serif for display, Inter for body, JetBrains Mono for labels.
- **Colour:** white `#FDFDFB`, ink `#20241F`, green `#3E5A46`, sage panel `#E9EFE7`.
- **Spacing:** page gutters 32px, section padding 44–62px, 60ch reading measure.
- **Emphasises:** thoughtfulness, writing, a human point of view.
- **Best for:** warmth without a warm background.
- **Trade-off:** the illustration and copy carry more weight than the layout.

### D3 — Soft Systems
**After:** Tania Rascia + Josh Comeau.  
**Mockup:** [`minimal-3.html#d3`](minimal-3.html#d3) · [desktop fold](research/minimal-3/desktop-mockup-d3-fold-clean.png)

- **Layout:** friendly two-column hero; a sky “right now” card with a sun sticker; three rounded pastel work cards; stats grid.
- **Type:** Outfit for display and headings, Inter for body, JetBrains Mono for labels.
- **Colour:** cool white `#F6FAFA`, ink `#1E282A`, rose `#B24B58`, sky `#DEEBF1`, blush `#F1DFE2`, sage `#E2E9E0`.
- **Spacing:** 24px card padding, 14–18px card gaps, 20–24px radii.
- **Emphasises:** approachability, colour, memorability.
- **Best for:** a warmer personality without losing the minimal frame.
- **Trade-off:** the most UI and colour of the three.

### How to choose

| | Scan speed | Memorability | Warmth | Technical proof | Risk |
|---|---|---|---|---|---|
| **D1 — The Notebook** | Medium | Medium | High | Medium | Low |
| **D2 — Field Notes** | High | High | Medium | High | Low–medium |
| **D3 — Soft Systems** | High | High | High | Medium | Medium |

If you want the quietest, most personal site: **D1**.  
If you want the most editorial and credible: **D2**.  
If you want the friendliest and most memorable: **D3**.

Mixing is allowed: D2's type and layout with D3's pastel work cards is the obvious hybrid; D1's centred hero can also become D2's hero.

### Archive: rejected round 1

The A/B/C mockups remain in [`mockups.html`](mockups.html) for reference only. They are not the current recommendation.

## 5a. Selected direction — D3 Soft Systems

D3 was chosen. The production site is built from the same DNA: cool white paper, Outfit display type, Inter body copy, JetBrains Mono labels, rose accent, and pastel cards for work and community. The full site lives at [`index.html`](index.html).

### Final tokens

| Token | Value | Use |
|---|---|---|
| Paper | `#F6FAFA` | Page background |
| Ink | `#1E282A` | Headings and body |
| Muted | `#5F6D6F` | Secondary text and labels |
| Rule | `#DDE8E6` | Hairlines and section borders |
| Rose | `#B24B58` | Accent, links, eyebrow dots |
| Rose deep | `#9E3F4C` | Accent on light pastel surfaces |
| Sky | `#DEEBF1` | Hero card, diagrams, one card |
| Blush | `#F1DFE2` | Work card, callouts |
| Sage | `#E2E9E0` | Work card, skills |
| Butter | `#F6EDC8` | Highlight, next-case card |
| Mint | `#DFEEE6` | Status / supporting surfaces |
| Lilac | `#E9E5F2` | Supporting surfaces |

**Type.** Outfit 300–700 for display and headings; Inter 400–700 for body and UI; JetBrains Mono 400 for labels, metadata, and code. H1 `clamp(52px, 7vw, 86px)` / .94 / −.045em. Body 15.5–17px / 1.7. Labels 8.5px uppercase with .1em tracking.

**Spacing.** 8px base. Section padding `clamp(52px, 6vw, 78px)`. Container `min(1120px, 100% - 64px)`. Card padding 23–26px. Radii 18–24px on cards, pills for primary buttons. Max reading measure 60–62ch.

**Rules.**
- One rose accent; pastels are surfaces, not decoration.
- Cards only where they group evidence: work, skills, community.
- H1/H2 always Outfit; body always Inter; labels always mono.
- Hairline rules between sections; no heavy shadows.
- Icons are 1.5px line drawings; no stock art, no emoji.
- Every page has the same header, footer, skip link, and focus ring.
- Case studies use the left-label / right-content grid and an explicit flow diagram.

**Accessibility.** WCAG AA contrast checked with axe on every page; reduced-motion respected; skip link and focus states; semantic headings and landmarks; external links open in new tabs with `rel="noopener"`.

## 6. What gets built after the choice

No production page is built until a direction is picked. Once picked, this document gets a **final token section** and the build starts:

1. **Design tokens** — final palette with contrast checks, type scale, spacing scale, grid, component rules.
2. **Global shell** — header, footer, responsive navigation, focus states, reduced-motion behaviour.
3. **HOME** — hero, proof strip, selected work, experience snapshot, About teaser, contact.
4. **WORK** — three featured case studies + archive table (Hospital Management System, MultiThreaded Web Server).
5. **Case studies** — Danni, ShipCommerce, ResumeXpert: brief, problem, approach, architecture diagram, outcome, lessons, next project.
6. **ABOUT** — narrative, experience, skills matrix, education, community.
7. **RÉSUMÉ** — print-friendly HTML + the existing PDF.
8. **404** — on-brand endpoint-not-found page.

### Verified content inventory

- **Role:** Software Developer, IbaseIT, Apr 2025 – present, Hyderabad.
- **Product:** Danni — vehicle insurance; quotes, installment plans, purchase, renewal; MBI, GAP, SMART setups; AJR upgrade across 11 modules; AI-assisted API setup and a RAG pipeline.
- **Projects:** ShipCommerce (19 Maven modules, Kafka outbox/inbox, idempotent checkout, TTL reservations, reconciliation, double-entry ledger, Testcontainers, ArchUnit, k6); ResumeXpert (launched, [resumexpert.ai](https://resumexpert.ai), Spring Boot + Spring AI + LangChain4j + React); Hospital Management System; MultiThreaded Web Server.
- **Education:** MCA, Krupajal Engineering College, 2022–2024, CGPA 8.0; BCA, Bhadrak Autonomous College, 2017–2020.
- **Proof:** 2× hackathon winner; CRY volunteer; Little Hope tree planting.
- **Links:** [GitHub](https://github.com/Subrat-ojha), [LinkedIn](https://linkedin.com/in/subratojha), [LeetCode](https://leetcode.com/u/Subrat_ojha/), iamsubratojha@gmail.com.
- **Résumé:** [`assets/Subrat_Ojha_Resume.pdf`](assets/Subrat_Ojha_Resume.pdf).

### Open questions before build

1. ~~Which direction — D1, D2, D3, or a named mix?~~ **Answered: D3.**
2. Should the phone number from the résumé appear publicly, or email only? (Recommendation: email only on the site; phone stays in the PDF.)
3. Keep the professional project name **Danni** public? It is already on the résumé; assumed yes.
4. Do you want a writing/blog section? Not in the résumé; currently excluded.
5. Deployment target — GitHub Pages, Netlify, or Vercel? All links are relative so any static host works; this affects the canonical URL and sitemap only.

---

## 7. Reference index

| # | Site | Why it is in the set | Screenshot |
|---|---|---|---|
| 01 | [brittanychiang.com](https://brittanychiang.com) | Fixed identity rail, numbered nav, scan-first structure | [fold](research/screenshots/brittany-chiang-fold.png) |
| 02 | [rauno.me](https://rauno.me) | Type-as-art, horizontal composition, acid accent | [fold](research/screenshots/rauno-freiberg-fold.png) · [full](research/screenshots/rauno-freiberg-full.png) |
| 03 | [leerob.com](https://leerob.com) | Serif warmth, asymmetric profile, bespoke illustration | [fold](research/screenshots/lee-robinson-fold.png) · [full](research/screenshots/lee-robinson-full.png) |
| 04 | [joshwcomeau.com](https://www.joshwcomeau.com) | Committed colour world, custom lettering, content taxonomy | [fold](research/screenshots/josh-comeau-fold.png) · [full](research/screenshots/josh-comeau-full.png) |
| 05 | [paco.me](https://paco.me) | Restraint, whitespace, small-type confidence | [fold](research/screenshots/paco-coursey-fold.png) · [full](research/screenshots/paco-coursey-full.png) |
| 06 | [taniarascia.com](https://www.taniarascia.com) | Warm cream, narrative timeline, consistent cards | [fold](research/screenshots/tania-rascia-fold.png) · [full](research/screenshots/tania-rascia-full.png) |
| 07 | [addyosmani.com](https://addyosmani.com) | Scale, authority, evidence density | [fold](research/screenshots/addy-osmani-fold.png) · [full](research/screenshots/addy-osmani-full.png) |
| 08 | [cassidoo.co](https://cassidoo.co) | Voice, monospace personality, human photo | [fold](research/screenshots/cassidy-williams-fold.png) · [full](research/screenshots/cassidy-williams-full.png) |
| 09 | [stefanjudis.com](https://www.stefanjudis.com) | Statement headline, grid texture, clear content split | [fold](research/screenshots/stefan-judis-fold.png) · [full](research/screenshots/stefan-judis-full.png) |
| 10 | [michellebarker.co.uk](https://michellebarker.co.uk) | Hand-drawn craft, serif body, white-space luxury | [fold](research/screenshots/michelle-barker-fold.png) · [full](research/screenshots/michelle-barker-full.png) |

**Next step:** review the built site at [`index.html`](index.html), then send copy/design notes or a deployment target.
