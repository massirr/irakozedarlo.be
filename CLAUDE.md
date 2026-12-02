# CLAUDE.md

Personal portfolio for Irakoze Darlo (GitHub: massirr), served by GitHub
Pages from the root of this repo. The portfolio is plain static HTML/CSS/JS
(no front matter, copied as-is); only the blog uses GitHub Pages' built-in
Jekyll build. No framework, no npm, no dependencies to install.

## Files

- `index.html` — single-page portfolio (hero, about, skills, projects, contact, footer)
- `styles.css` — all styling; the design system lives here as CSS custom properties on `:root`
- `script.js` — vanilla JS: smooth scroll, fade-in on scroll, active nav link
- `menu.js` + the `.menu-toggle` / `.page-menu` rules in `styles.css` — shared
  hamburger "Menu" button (far right of the top bar, after the icon links, both pages; labelled, solid ink): opens a flat dropdown to pick
  a page or section. On the portfolio it lists the sections plus a link to the
  blog; on blog pages it lists the portfolio sections and the latest posts.
- **Blog** (Jekyll, public, in the sitemap; added 2026-12-01, replacing the
  old `notes/` Hacking AI Systems reading-notes page, which was deleted at
  the owner's request). Topic for now: AI security / hacking news. Files:
  - `_config.yml` — Jekyll config. Its `exclude:` list keeps `CLAUDE.md`,
    `README.md` and `STYLEGUIDE.md` off the live site; **any new
    private/internal `.md` file at the repo root must be added there**, or
    GitHub Pages publishes it. Posts get `layout: post` via `defaults`.
  - `_layouts/default.html` — shell for blog pages (navbar, Menu, footer,
    `{% seo %}` and `{% feed_meta %}`). Icon/footer markup copied from
    `index.html`; keep the two in sync if those change.
    It loads `styles.css` and `menu.js` with `?v=<build time>` so every
    deploy gets fresh URLs. Without it, GitHub Pages' ~10-minute browser
    cache served new pages with the old stylesheet right after a deploy
    (seen 2026-12-02: the new post list showed as unstyled blue links).
    `index.html` is copied as-is, so it has no version query.
  - `_layouts/post.html` — single post: date + read time, title,
    description as lede, tags, body, numbered sources, back/older buttons.
  - `blog/index.html` — post list (`/blog/`): compact flat rows (`.post-row`,
    date square in the post's cover hue, title, 2-line description, tags)
    grouped by month. Rows replaced big cards on 2026-12-02 (owner: cards
    too big once posts pile up); do not go back to cover cards.
  - `_posts/` — the posts. Blog styles live in `styles.css` under "Blog".
  - `sitemap.xml` — Liquid template; lists home, `/blog/` and every post
    automatically. RSS feed at `/blog/feed.xml` (jekyll-feed).
  - `blog/subscribe.html` (`/blog/subscribe/`) — what the "Subscribe via
    RSS" link opens: explains RSS, copy-link button. Browsers show the raw
    feed XML, and an XSLT-styled feed is not an option because Chrome
    removed XSLT support (Chrome 158, Nov 2026), so do not link straight to
    `feed.xml` from visible UI.
  - `assets/tools/check-mcp-servers.mjs` — downloadable companion script for
    the MCP post ("Try it yourself" section): scans common MCP config files
    and asks the npm registry whether each `npx` server package is
    deprecated. Node 18+, no dependencies. Exit 0 clean / 1 deprecated
    found / 2 error. Tested 2026-12-02 against sample configs (Claude
    Desktop, `.mcp.json`, Cursor incl. Windows `cmd /c`, Codex TOML).
  - Only use plugins GitHub Pages supports (currently jekyll-feed,
    jekyll-seo-tag).
- `assets/Irakoze-Darlo-CV.pdf` — downloadable CV, linked from the resume
  card in the Contact section (`.contact-resume`). Replace this file in
  place (same filename) when the owner sends an updated CV; no HTML/CSS
  change needed unless the filename changes.
- `assets/cv-preview.png` — page-1 preview image of the CV, shown next to
  the text on wide screens (see Backlog below for how it was generated).
  Regenerate it whenever the CV PDF is replaced, or the preview goes
  stale.

To preview the portfolio, open `index.html` in a browser. The blog needs a
Jekyll build: `bundle exec jekyll serve` with a Gemfile containing
`gem "github-pages", group: :jekyll_plugins` (keep that Gemfile outside the
repo or in `exclude`), or just push and check the deployed site / the
repo's Actions tab for build errors.

### Adding a blog post

Create `_posts/YYYY-MM-DD-short-title-with-hyphens.md` (wrong date format =
the post is skipped). A post dated in the future is not published until a
build runs after that time. Front matter:

```yaml
---
title: "Headline"
date: 2026-12-01 09:00:00 +0100
description: "One or two sentences; shown as lede, on the card and in search results."
tags: [AI agents, Azure]
cover: coral        # coral | apricot | rose | blue (card cover + heading markers)
sources:
  - title: "Source article title"
    publisher: "Publisher"
    date: 2026-11-25       # optional
    url: "https://..."
---
```

Body is Markdown with `## ` section headings (house structure: What
happened / Why it matters / What to do / My takeaway). Cite with
`[1](#s1)`, `[2](#s2)`; the number matches the position in `sources`, and
it renders as a citation chip. Every factual claim gets a citation; where
sources disagree, say so rather than picking one. No emojis.

### Series and case-study posts

A post can belong to a series: add `series: <key>` and `part: <n>` to its
front matter, where `<key>` is defined in `_data/series.yml` (title +
description). The post layout then shows a "Series · Part n of N" box
linking every part, and the blog list shows a series chip on the row.

Current series: `hacking-ai-systems` (5 parts, 2026-12-02), built from the
owner's course slides 35-38 and 46-47 and the sources of the deleted class
notes page (recoverable with `git show e863e1d^:notes/hacking-ai-systems-class-1.html`).
Case-study posts (parts 1-3) use the slides' headings instead of the news
structure: What happened / Compare the interpretations / Outside views /
Takeaways. "Compare the interpretations" works best as a table (question,
one account, another account). The minipaper's own reflection on how the
owner searched is the owner's to write; do not write it for him.

### Why `.nojekyll` was removed

`.nojekyll` was added 2026-07-13 (commit f1a9dfb) only as a tidy-up, since
the site was plain HTML and Jekyll had nothing to do. It was removed
2026-12-01 to enable the blog. Side effect to remember: with Jekyll on,
files and folders starting with `_` or `.` are not published, and root
`.md` files are published unless listed in `exclude`.

## Current state

Design and structure are set. Most copy has been owner-reviewed; a couple of
sections may still carry `<!-- DRAFT COPY -->` comments where wording should
be verified. **Positioning (updated 2026-07-22): the owner passed DP-750 and
now goes by "Data Engineer — Azure Databricks Certified"** — dropped
"Aspiring" per the plan recorded here earlier. Certifications held: AZ-900,
DP-750. Copy leads with data (Python, SQL, Jupyter, Azure Databricks) and
treats web development as a supporting skill — keep that emphasis, do not
retitle him as a software developer. He's now working toward a **GitHub
Actions certification** (CI/CD direction, mentioned in the About section as
forward momentum) — do not upgrade the title to "DevOps Engineer" or similar
until that credential is actually earned; revisit then, same as DP-750.
Deliberate content decisions (do not reintroduce these):

- **No emojis** — icons are replaced by typographic labels and monogram initials.
- **No skill percentage bars** — skills are flat chip lists, no invented numbers.
- **No stat cards** ("X years experience" etc.).
- **No contact form** — there is no backend; contact is a `mailto:` CTA plus
  direct links (email, LinkedIn, GitHub).

## Backlog (owner's to-do, keep until done)

- ~~Get indexed~~ — done 2026-07-19: verified in Google Search Console (DNS
  TXT record at Combell) and Bing Webmaster Tools (imported from Search
  Console); sitemap submitted to both; indexing requested on Google. As of
  2026-07-22 not yet showing in a `site:irakozedarlo.be` search — check back;
  not unusual this soon for a brand-new, low-backlink domain.
- Add the site URL to the owner's LinkedIn profile and GitHub profile
  website field (GitHub's `blog` field can't be set via the available MCP
  tools — owner must do it manually at github.com/settings/profile). Also
  update the LinkedIn headline/About to match the new title below.
- ~~Review remaining DRAFT COPY sections~~ — done 2026-07-22: hero and about
  copy rewritten with owner-confirmed facts (DP-750 passed, GitHub Actions
  next) and the DRAFT COPY markers removed.
- Decide contact email: currently irakoze.darlo@outlook.com; owner also has
  addresses on the irakozedarlo.be domain.
- When the GitHub Actions certification is earned, revisit the title again
  (see Positioning above) — likely the next natural upgrade point.
- ~~Add CV to the Contact section~~ — done 2026-09-17: CV card
  (`.contact-resume` in the CSS — internal class name only; the visible
  label reads "CV", not "Resume" — owner is Belgium-based, where "CV" is
  the standard term regardless of document length, unlike the US
  resume/CV distinction) added beside the contact links, linking to
  `assets/Irakoze-Darlo-CV.pdf`. Filled the empty space that used to sit
  to the right of the contact card on desktop; stacks below the links on
  mobile (720px breakpoint). Keep the CV content in sync with the
  Positioning section above when it's updated.
- ~~Add a CV preview image to the CV card~~ — done 2026-09-17: on wide
  screens the card splits into text (left) + a PDF page-1 preview image
  (right, `assets/cv-preview.png`, rendered from the PDF with PyMuPDF at
  ~640px wide); clicking the image downloads the CV, same as the button.
  This split only has room above **1150px** viewport width — the card's
  own column (inside `.contact-grid`'s `1fr` track) gets too narrow below
  that and the two inner columns start squeezing text/buttons onto broken
  lines, so a dedicated `@media (max-width: 1150px)` rule (separate from
  the usual 720px/480px breakpoints) drops it to the single-column,
  no-preview version — the same version mobile already used. If the
  preview image or resume text changes, regenerate the PNG the same way
  (page 1 only, ~640px wide) rather than hand-editing it.

## SEO / indexing reference

How search engines find and list this site — kept here since the owner
asked once and will likely ask again.

- **Crawler** (aka "bot"/"spider"): an automated program a search engine
  runs to fetch pages, read their HTML, and follow every link to discover
  more pages. Google's is Googlebot, Bing's is Bingbot — each engine
  crawls independently; registering with one does nothing for the other.
- **Crawling vs. indexing**: crawling = the bot visited and read the page.
  Indexing = the page was added to the searchable database. A page can be
  crawled without being indexed if it looks thin/duplicate/low-value.
- **`robots.txt`** (site root): the crawler's rulebook, checked before
  anything else — which paths it may/may not fetch. This site allows all.
- **`sitemap.xml`** (site root): an explicit list of URLs handed to the
  crawler, so it doesn't have to rely purely on discovering pages via
  links — most useful for small/new sites with few inbound links.
- **JSON-LD structured data** (in `index.html` `<head>`): machine-readable
  facts (here: Person schema — name, job title, location, GitHub/LinkedIn)
  so the crawler doesn't have to infer who/what the page is about from
  prose.
- **"Request indexing"** in Search Console: puts a specific URL in a
  priority crawl queue instead of waiting for the bot's normal schedule.
  Re-clicking it repeatedly does not speed things up further.
- Verified in: Google Search Console + Bing Webmaster Tools (see backlog
  above for dates/method). To re-check status later: search
  `site:irakozedarlo.be` on each engine, or check the "Google Index" tab
  in Search Console.

## Design system: hard-shadow style

The site follows a strict "hard-shadow" design language. When touching any
styling, obey these rules — they are what make the design coherent:

### The shadow (signature feature)
- One recipe everywhere: `box-shadow: 7px 7px 0 var(--ink)` (desktop),
  `5px 5px 0` below 720px. Defined as `--shadow` / `--shadow-sm`.
- **Zero blur, zero spread, full-opacity ink.** Never soften it.
- Offset is always down-right; never mix directions.
- Not everything gets a shadow: chips, tags, skill-list items, contact links,
  and section-title headings stay flat. The contrast between shadowed cards
  and flat elements IS the hierarchy.
- Buttons have a pressed state: `:active` translates toward the shadow and
  shrinks the offset.

### Corners and colors — slate blue palette
- `border-radius: 0` everywhere. No exceptions — one rounded corner breaks the style.
- One ink color drives text, borders, shadows, and primary buttons:
  `--ink: #16191e` (near-black, cool cast).
- Palette: paper `#f2f4f1` (cool off-white), accent `#b0c9e2` (powder blue,
  card surfaces), highlight `--paper-strong: #649fd3` (saturated slate blue —
  chips, tags, text-on-ink), plus semantic green/red reserved for
  correct/incorrect states.
- Three warm companions to the blue: `--accent-coral: #e28568`,
  `--accent-apricot: #ecaa4f`, `--accent-rose: #d983ae`. **Usage is
  restricted**: project covers, section-title chips, and the small square
  markers on skill cards. Buttons, tags, nav, and card surfaces stay in the
  blue family — the warm hues are seasoning, not structure. Do not introduce
  further hues.
- One exception: the skills marquee logos keep their official brand colors
  (inline `fill` on each SVG). Everywhere else the palette rules apply.
- This palette was chosen deliberately to differ from the StudyApp repo's
  tan/gold.
- Neubrutalist surfaces (reference: bored.com, owner-approved 2026-07):
  fills are **opaque** (`--surface*` tokens), the page background is paper
  with an ink dot grid (`22px` spacing), and **every shadowed surface also
  carries a `2px solid var(--ink)` border**. Small chips (skill-list items,
  contact links) are white with the same 2px ink border but no shadow.
  Corners stay square — rounded pills from the reference were explicitly
  rejected.

### Typography
- Primary face: **Manrope**, self-hosted in `fonts/` (woff2, weights
  400/600/700/800, latin subset) — no external font requests. Fallback
  stack: `'Avenir Next', 'Segoe UI Variable', 'Segoe UI', sans-serif`.
- Headings are weight 800 (neubrutalist chunk); interactive labels 650–700.
- Display headings: `clamp(1.85rem, 3.5vw, 3rem)`, `line-height: 1`,
  `letter-spacing: -0.03em`, `max-width: 16ch`.
- Section headings are chips: inline-block, opaque `--paper-strong`
  background, `0.45rem 0.8rem` padding.
- Labels: 0.8rem, weight 650, uppercase, `letter-spacing: 0.05em`.
- Weights skew heavy (600–700) for anything interactive.
- Project cards use inline SVG line-art pictograms (`.project-glyph`) on
  colored covers instead of thumbnail images: ink strokes, `stroke-width`
  2.5, square caps/miter joins to match the sharp-cornered style. No emojis,
  no raster images.
- Brand icons (GitHub, LinkedIn, Outlook, tech-logo marquee) are inline SVG
  from Simple Icons — never emoji, never raster. Two color treatments:
  monochrome `currentColor` for nav/footer icon links (opacity 0.5 idle →
  1 on hover — "Muted-to-full icon buttons" below), and official brand fill
  colors in the marquee and the contact-method rows only.

### Project cards with a live deployment
- Owner-approved pattern (2026-07) for projects that have a live URL
  (StudyApp, Electro): the card is an `<article>`, not an `<a>`. The title
  (`.project-card-link`) uses a `::after { position:absolute; inset:0 }`
  stretched-link so the whole card is clickable to the **live site**, while
  a small `.project-source` badge (top-right, white chip, 2px ink border,
  GitHub mark, `z-index:2`) independently links to the **GitHub repo**.
  Add a `<span class="tag tag--live">Live</span>` as the first tag
  (`--positive` green fill) so live projects are visually distinct.
- Projects with no live deployment keep the simple pattern: the whole
  `<a class="project-card">` links straight to the GitHub repo, no badge.
- All external project/repo/live links open in a new tab
  (`target="_blank" rel="noopener"`) so the portfolio stays open.

### Motion
- `transition: transform 0.18s ease, background-color 0.18s ease` — nothing longer.
- Card hover: `translateY(-2px)`; the shadow stays put, the card lifts off it.
- Button hover: `translateY(-1px)`.
- Entry reveal: `.fade-in-up` (opacity + 16px rise, 0.5s); JS removes the
  classes after the reveal so hover transitions take back over.
- Muted-to-full icon buttons (nav icons, footer social links): idle at
  `opacity: 0.5–0.75`, full opacity on hover/focus, transitioning opacity
  only — no color or scale change.
- Owner-approved exceptions (do not add more): the skills marquee
  (`.marquee`, continuous 36s left-to-right loop, pauses on hover) and the
  hero-title typewriter (50ms/char, skipped under reduced motion). The
  scroll-down indicator was removed at the owner's request (it collided
  with the hero card on phones) — do not reintroduce it. No parallax or
  scaling.
- `prefers-reduced-motion` is respected (see end of `styles.css` and the
  `reduceMotion` guard in `script.js`).

### Layout
- One shell, one padding layer (pattern borrowed from the StudyApp repo):
  `.container` is `min(100%, 1320px)` with `padding: 0 24px` (12px below
  720px). Sections and cards must NOT add their own horizontal page
  padding — nested side paddings are what made the mobile layout cramped.
- Card grids `repeat(auto-fill, minmax(280px, 1fr))` gap 20px.
- Spacing in multiples of 4. Breakpoints at 720px and 480px.
- `html` carries `overflow-x: hidden` (iOS ignores it on body alone).

### Containment — a shadowed card must never escape its parent
The hard shadow makes overflow glaringly obvious, so this is strict:
- Every shadowed surface sits fully inside its parent's padding box; its 2px
  border and offset shadow never cross the parent's edge. A card bleeding out
  the side of another card means this rule is broken.
- Don't nest shadows: inside a shadowed card, put flat blocks (border only,
  no shadow). The outermost surface owns the shadow.
- Every flex or grid child gets `min-width: 0`. The default `auto` lets its
  content force the child wider than its track, straight past the parent.
- Long unbreakable strings — URLs, tokens, code, hashes — must wrap:
  `overflow-wrap: anywhere` on `code` and any cell that can hold them. A long
  URL is the classic trigger for a card breaking out of its container.
