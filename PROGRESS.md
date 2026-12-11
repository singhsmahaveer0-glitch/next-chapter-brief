# Next Chapter Brief — build progress

**Working method:** the eight phases in the brief are built in order. Each phase ends with a site that
runs, so you can review it before the next one starts. This file is the single source of truth for
decisions — later phases must keep the stack, naming and design tokens recorded here.

Last updated: 2026-12-11 · Phase 8 complete · deployed

---

## Phase checklist

- [x] **Phase 1** — Project setup, folder structure, design system, base layout, header, footer, language toggle
- [x] **Phase 1b** — Deploy plumbing: base-path-safe links, GitHub Actions workflow, 404 page *(repository creation blocked on GitHub App permissions — see Deployment)*
- [x] **Phase 2** — Home syllabus section, "Browse by Syllabus" hub, exam-stage switcher, six paper hubs, topic-hub template, catch-all removed
- [x] **Phase 3** — Content system: Markdown collection, validated schema, six content-type templates, exam-prep layer, monthly compilations
- [x] **Phase 4** — Search with filters, populated topic and paper hubs, series pages
- [x] **Phase 5** — Exam Prep hub (Mains question of the day, MCQ bank, question bank), bookmarks, revised marks, personal notes, saved page
- [x] **Phase 6** — Self-hosted fonts, sitemap, RSS, structured data, Open Graph, credibility pages, newsletter block
- [x] **Phase 7** — 18 sample pieces covering every content type and every paper
- [x] **Phase 8** — README (add a post, update the taxonomy, change the brand, deploy), final pass, pushed to GitHub

---

## Stack decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Framework | **Astro 5.18.2** | Static output, one Markdown file per post, no database, deploys free. |
| Node version | **20.x locally, 22 in CI** | Astro 6+ needs Node ≥ 22.12, unavailable here. |
| Content | **Content collections, Content Layer API** (`glob` loader) | Validated at build time, no CMS lock-in. |
| Styling | One hand-written CSS file, custom properties | Nothing depends on a third party. |
| Language routing | URL-based: `/` = English, `/hi/` = Hindi | Correct for SEO and sharing. |
| Theme | `data-theme` on `<html>`, set inline before paint | No flash, no library. |
| Taxonomy | `src/data/syllabus.ts` | Every hub, card, chip and filter is generated from it. |
| Content types | `src/data/content-types.ts` | Drives listing pages, routes and labels. |
| **Search** | **Client-side over an inlined index** | No server, no third-party search service, nothing typed leaves the browser. |

## Design decisions (locked)

Colours sampled from the logo: navy `#0F1E35`, orange `#D77607`, paper `#F7F4EE`. Light theme bg
`#FBFAF7`, text `#16233A`, link accent `#8F4B05` (5:1 on white). Dark theme bg `#0F1E35`, text
`#E9E6DE`, accent `#E8952E` (7:1). Type: Newsreader headings, Inter body, Noto Serif/Sans Devanagari.

---

## Search and discovery (Phase 4)

**How search works.** `src/pages/search-index.json.ts` generates an index at build time. The search page
**inlines** that index as a `<script type="application/json">` block rather than fetching it, so search
works with no second request, no server, and even from a local file. Filtering happens entirely in the
browser.

**Filters:** free-text (title, summary, tags, paper code) plus GS paper, topic, exam stage, content type,
tag and year. Language is handled by the page split — `/search` searches English posts, `/hi/search`
searches Hindi ones. A result count and a Clear button sit above the results.

**Degradation:** with JavaScript off the page says so plainly and points to the section listings and the
syllabus map. Nothing is hidden behind a broken widget.

**Topic and paper hubs now list their own posts.** `/syllabus/gs2/polity` shows every piece tagged to
GS II → Polity; `/syllabus/gs2` shows the four most recent in that paper above its topic list.

**Series** group posts meant to be read in order. A post joins a series with two optional front-matter
fields, `series` and `series_part`; the series itself is registered in `src/data/series.ts` with a
bilingual name and description. `/series` lists them all, `/series/[slug]` orders the posts by part.

---

## The sample archive (Phase 7)

Eighteen pieces, all flagged `sample: true` with a banner on the page. Coverage:

| Paper | Brief | Opinion | Policy | Report | Research | Explainer | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GS I | 1 | 1 | — | — | — | 1 | 3 |
| GS II | 2 | — | 1 | 1 | — | 1 | 5 |
| GS III | 1 | — | 1 | 1 | 1 | 1 | 5 |
| GS IV | — | 2 | — | — | — | 1 | 3 |
| Essay | — | — | — | — | — | 1 | 1 |
| CSAT | — | — | — | — | — | 1 | 1 |

Every content type is represented and every paper has at least one piece, which is what the archive
needed in order to test the taxonomy, the filters, the compilations and the prep banks against something
realistic. The prep surfaces now hold **17 MCQs** and **18 Mains questions**, all drawn from these posts.

The pieces were chosen so their facts hold up without a news peg: statutory provisions, constitutional
procedure, historical events and settled economic arguments rather than this week's numbers. Where a
figure would have aged — beneficiary counts, ranks, rates — it is stated in a form that stays true or
left out.

**They are drafts, not your writing.** Replace them before the site goes public; the banner exists so
nobody mistakes a demonstration for published analysis.

---

## Distribution and credibility (Phase 6)

**Fonts are now self-hosted.** Six woff2 files (540 KB) covering thirteen faces — Inter is served as a
variable font, so its three weights share one file per subset. `fonts.css` uses relative URLs so it works
under any base path. The last third-party request is gone: no Google Fonts, no font CDN, no tracking on
page load.

**`/sitemap.xml`** is generated from the same data as the site — 108 URLs, verified to resolve to real
built pages. **`/rss.xml`** carries the 30 newest pieces with categories. `robots.txt` points at the
sitemap. Both are advertised in the `<head>` of every page.

**Structured data:** every page carries `WebSite` + `Organization`; each post adds `Article`,
`NewsArticle` (briefs) or `ScholarlyArticle` (research), with dates, author, language, keywords and the
journal where relevant.

**Open Graph:** one 1200×630 image generated from your logo, referenced on every page with alt text.

**Credibility pages** replace the Phase 2 stubs — About, Corrections policy, Funding & disclosure, and
Contact, written in both languages. They state positions the publication can be held to, not marketing
copy.

**Newsletter:** the block sits above the footer. With no provider configured it renders a mailto
subscribe link and says so; set `newsletterUrl` in `src/data/site.ts` and a real signup form appears in
its place, with no other change.

---

## Exam prep and personal tools (Phase 5)

**`/prep`** is the hub. The Mains question of the day is drawn from the `questions` array of the posts
themselves, so the practice bank grows automatically as you write. It rotates by date, and the value is
fixed at build time — which is why `.github/workflows/deploy.yml` now also runs on a daily cron
(00:30 UTC, 06:00 IST), so the question changes every morning without you pushing anything.

**`/prep/mcqs`** renders every MCQ, grouped by GS paper, with the answer and explanation revealed only
after the reader picks an option. Wrong options stay neutral; the correct one is highlighted. The MCQ
schema is validated — an `answer` index that points outside the options array fails the build.

**`/prep/questions`** lists every Mains practice question, grouped by paper, with its approach hint.

**Bookmarks, revised marks and notes** sit in a small action row under each post's title:
- **Save** adds the piece to `/saved`, which renders from the same inlined index the search page uses.
- **Mark as revised** is a separate flag for a revision pass, kept apart from saving.
- **Your notes** is a per-post textarea, saved 400 ms after you stop typing.

All three live in `localStorage` under `ncb:saved`, `ncb:revised` and `ncb:notes`. Nothing is sent
anywhere, and nothing is shared between devices — that is the trade for having no accounts and no
backend. The saved page says so in plain words.

---

## Files created (Phase 4)

```
src/
├── data/series.ts                     series registry
├── pages/
│   ├── search-index.json.ts           the generated index
│   ├── search/index.astro             (+ /hi/search)
│   ├── series/index.astro             (+ /hi/series)
│   └── series/[slug].astro            (+ /hi/series/[slug])
└── components/search/SearchApp.astro  controls, index, filtering, result rendering
```

Changed: `Header.astro` (search icon), `Footer.astro` (Compilations and Series links),
`TopicHub.astro` and `PaperHub.astro` (post listings), the four syllabus page files (post queries),
`content.config.ts` (`series`, `series_part`), and the two Budget Basics posts.

---

## Files created (Phase 5)

```
src/
├── lib/search-index.ts                shared index builder + safe JSON inliner
├── components/
│   ├── prep/McqCard.astro             question, options, reveal-on-answer
│   ├── prep/QuestionCard.astro        the question-of-the-day card
│   └── post/PostActions.astro         save / revised / notes
└── pages/
    ├── prep/index.astro               hub with the question of the day (+ /hi)
    ├── prep/mcqs/index.astro          MCQ bank (+ /hi)
    ├── prep/questions/index.astro     Mains question bank (+ /hi)
    └── saved/index.astro              saved pieces (+ /hi)
```

Changed: `content.config.ts` (`mcqs` with answer-index validation), three sample posts (nine MCQs),
`PostBody.astro` (action row), `Header.astro` (Exam Prep in the nav), `Footer.astro` (Prep, Saved),
`SearchApp.astro` (now uses the shared index builder), `deploy.yml` (daily rebuild).

---

## Files created (Phase 6)

```
public/
├── fonts/                            7 woff2 files + generated fonts.css
├── robots.txt
└── brand/og.png                      1200×630 social image
src/
├── data/site.ts                      name, tagline, email, newsletter endpoint
├── lib/schema.ts                     Article / NewsArticle / ScholarlyArticle
├── components/Newsletter.astro
└── pages/
    ├── sitemap.xml.ts
    ├── rss.xml.ts
    ├── {about,corrections,disclosure,contact}/index.astro      real pages, English
    └── hi/{about,corrections,disclosure,contact}/index.astro   same, Hindi
```

Deleted: `src/components/SectionStub.astro` and `src/data/sections.ts` — with all four sections written,
the placeholder machinery had no users left.

---

## Known issues and things deferred on purpose

1. **The contact address is your Gmail**, taken from your profile and set in `src/data/site.ts`. It is
   now public on the Contact page, the corrections page and the newsletter link. Change it in that one
   file if you would rather use a domain address.
2. **Newsletter has no provider yet.** It falls back to a mailto link until `newsletterUrl` is set.
3. **Open Graph uses one site-wide image.** Per-post social images would need a rendering step at build
   time (Satori or similar) — worth adding later, not needed to launch.
4. **Sitemap URLs have no trailing slash**; GitHub Pages redirects, so it is harmless, but a custom
   domain host may prefer them with the slash.
5. **All sample posts are marked `sample: true`** and carry a banner. Replace them with your own writing
   before going public; Phase 7 adds the full sample set.
2. **The index is inlined on the search page**, which keeps it offline-friendly but grows with the
   archive. At roughly a few hundred posts this is still small (tens of KB); beyond that, switch to
   fetching `search-index.json` and the page stays lean.
3. **`/prep` is not built yet** — the standalone Question of the Day and MCQ pages are Phase 5.
4. **Topic hubs list posts by exact topic slug.** A post tagged to a topic's parent will not appear in
   the child's hub; that is intended, but worth knowing when tagging.
5. **Fonts load from Google Fonts.** Self-host in Phase 6.
6. **Hindi taxonomy and UI copy was drafted here** and needs your review.
7. **Builds are occasionally memory-flaky in this sandbox** (Node aborts at roughly 1 in 3 attempts at
   1.6 GB RAM); retrying succeeds. Environment limit, not a code problem.
8. **Series is one sample series** (Budget Basics, two posts) to prove the mechanism.
9. **The question of the day only changes when the site is rebuilt.** A daily cron was added to the
   deploy workflow to handle this; if you stop using GitHub Actions, add a daily rebuild elsewhere.
10. **Bookmarks and notes are per-browser.** Clearing site data loses them, and they do not follow a
   reader across devices. Sync would need accounts and a backend — out of scope by design.
11. **Nine MCQs exist**, on three sample posts. The bank is only as full as the writing.

---

## Deployment

Live.

| Item | Value |
| --- | --- |
| Repository | https://github.com/singhsmahaveer0-glitch/next-chapter-brief |
| Live site | https://singhsmahaveer0-glitch.github.io/next-chapter-brief/ |
| Hosting | GitHub Pages, built and published by `.github/workflows/deploy.yml` |
| Triggers | push to `main`, manual dispatch, and a daily 00:30 UTC rebuild for the question of the day |
| Build | `npm run build` on Node 22 in CI, Node 20 locally |

---

## NEXT STEP

**Phase 8:** the README — how to add a post, how to update the syllabus taxonomy, how to change the
brand tokens, and how to deploy with a custom domain. Plus a final pass over the whole project.

Reply "continue" to start Phase 8.
