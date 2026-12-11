# Next Chapter Brief

An independent, bilingual publication on Indian policy, read through the UPSC Civil Services syllabus.
Built as a static site with Astro: every post is one Markdown file, there is no database and no CMS, and
the whole thing deploys free.

Live: https://singhsmahaveer0-glitch.github.io/next-chapter-brief/

---

## What is in here

```
src/
├── content/posts/        every piece, one Markdown file each
├── content.config.ts     the front-matter schema (build fails on a bad post)
├── data/
│   ├── syllabus.ts       the UPSC taxonomy: papers, topics, sub-topics
│   ├── content-types.ts  the six content types and their routes
│   ├── series.ts         named series that group posts
│   └── site.ts           name, tagline, email, newsletter endpoint
├── i18n/ui.ts            every interface string, English and Hindi
├── lib/                  queries, citations, dates, schema, base-path helpers
├── components/           header, footer, cards, post template, prep, search
├── layouts/BaseLayout.astro
├── pages/                routes
└── styles/global.css     design tokens, themes, all component styles
public/
├── brand/                logo marks, favicons, social image
└── fonts/                self-hosted woff2 + generated fonts.css
```

---

## Commands

```bash
npm install       # once
npm run dev       # local preview at http://localhost:4321/next-chapter-brief/
npm run build     # static output into dist/
npm run preview   # serve the built output
```

Node 20 or newer. (Astro 6 needs Node 22.12+; this project pins Astro 5 so Node 20 works.)

---

## Adding a post

Create a file in `src/content/posts/`, for example `my-new-brief.md`, and start it with front matter:

```markdown
---
title: "What the new scheme actually changes"
summary: "One or two sentences. This is the card text and the meta description."
date: 2026-12-15
type: news-brief
gs_paper: gs2
topics: [governance]
exam_stage: [prelims, mains]
tags: [welfare schemes]
language: en
sources:
  - label: "Ministry of Finance"
    url: "https://www.indiabudget.gov.in"
prelims_facts:
  - "A fact that could be asked as an objective question."
mains_angle: "The argument a Mains answer should make, and its limits."
questions:
  - q: "A Mains question drawn from this piece."
    hint: "How to structure the answer."
---

The body, in Markdown. Use ## for section headings — the explainer template builds a
table of contents from them.
```

That is enough. The build generates the page, adds it to the listing for its type, to the topic hub,
the paper hub, the search index, the compilations and the RSS feed. No other file needs editing.

### Required fields

`title`, `summary` (at least 20 characters), `date`, `type`, `gs_paper`, `topics` (at least one),
`exam_stage` (at least one), `language`.

### Optional fields worth knowing

| Field | Effect |
| --- | --- |
| `updated` | Shows an "Updated" date next to the published date |
| `author` | Byline in citations; defaults to the site name |
| `featured` | Marks a piece for the home page |
| `sample` | Shows a banner: this demonstrates the template, not published analysis |
| `series` + `series_part` | Files the post into a series, in order |
| `sources` | Renders the Sources block; each needs `label` and `url` |
| `mcqs` | Adds objective questions to the Prelims bank |
| `opinion` + `disclosure` | Labels a piece as opinion; the schema requires the disclosure |
| `reading_time` | Overrides the computed estimate |

### Type-specific blocks

The schema refuses a post that is missing the block its type needs:

- `type: policy` requires a `policy:` block — ministry, status, objectives, features, timeline
- `type: report` requires a `report:` block — publisher, optional `india_rank`, findings
- `type: research` requires a `research:` block — authors, journal, doi, findings, limitations, relevance

If you get the block wrong, the build stops and names the field. That is deliberate: a policy tracker
entry without a ministry is not a policy tracker entry.

### Language

Set `language: en` or `language: hi`. An English post is published at `/briefs/my-new-brief`, a Hindi one
at `/hi/briefs/my-new-brief`. A post exists in the language it was written in; there is no automatic
translation.

---

## Updating the syllabus taxonomy

Everything in `src/data/syllabus.ts`. Each paper has topics, and each topic has sub-topics, all with an
English and Hindi name.

**Add a topic** — add an entry to the `topics` array of the paper it belongs to:

```ts
{
  slug: 'fiscal-federalism',
  name: { en: 'Fiscal Federalism', hi: 'राजकोषीय संघवाद' },
  blurb: {
    en: 'How money and powers are divided between the Union and the states.',
    hi: 'धन और शक्तियाँ केंद्र और राज्यों के बीच कैसे बँटी हैं।',
  },
  subs: [
    { en: 'Finance Commission', hi: 'वित्त आयोग' },
    { en: 'GST Council', hi: 'जीएसटी परिषद' },
  ],
}
```

That creates `/syllabus/gs2/fiscal-federalism` and its Hindi twin, adds the topic to the search filter,
and makes it available for tagging. **The `slug` is the contract** — posts reference it in `topics`, so
renaming a slug breaks the link between posts and the hub. Add, do not rename.

**Add a paper** — append to the `papers` array with a `slug`, `code`, bilingual names, `stages` and
`topics`. Its hub and cards appear automatically.

**Exam stages** live in the `stages` array and in each paper's `stages` field, which decides what the
stage switcher shows.

---

## Changing the brand

**Colours, fonts and spacing** are CSS custom properties at the top of `src/styles/global.css`. Change a
token there and the whole site follows:

```css
--brand-navy: #0F1E35;     /* dark surfaces, headings */
--brand-orange: #D77607;   /* the single accent */
--brand-paper: #F7F4EE;    /* warm off-white */
```

Both themes are defined in the same file — `[data-theme="light"]` and `[data-theme="dark"]`. If you
change the accent, check the contrast ratio of `--accent-text` against `--bg`; that is the value used for
links and small text, and it is deliberately darker than the raw orange because the orange alone does not
reach WCAG AA on white.

**Logo:** replace the files in `public/brand/`. `mark.png` is used on light backgrounds and `mark-dark.png`
on dark ones; both are referenced in `Logo.astro` and `Footer.astro`. The wordmark next to the mark is
live text, so it needs no image.

**Fonts:** the files in `public/fonts/` are self-hosted. To change a family, add the woff2 and a matching
`@font-face` rule in `public/fonts/fonts.css`, then update `--font-serif` or `--font-sans` in
`global.css`.

**Site identity** — name, tagline, description, contact email and the newsletter endpoint — is in
`src/data/site.ts`. The footer, feed, sitemap and structured data all read from it.

---

## Interface text and translations

Every string the interface shows is in `src/i18n/ui.ts`, under `en` and `hi`. Add a key to both objects or
TypeScript will complain when a component asks for it.

Post content is not translated automatically. Write a Hindi post as its own file with `language: hi`.

---

## Deploying

### GitHub Pages (current setup)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`, plus a daily scheduled
rebuild at 00:30 UTC so the Mains question of the day rotates.

One-time setup, if you ever recreate the repository:

1. Push the code to `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. The first run publishes to `https://<user>.github.io/<repo>/`.

The site is built for a project path (`/next-chapter-brief/`), which is why every internal link goes
through `src/lib/url.ts`. Never hardcode a leading `/` in a component — it will work locally and break in
production.

### Your own domain

1. Add the domain in Settings → Pages → Custom domain, and create the DNS records GitHub shows you.
2. Tell the build about it, either by editing the defaults in `astro.config.mjs`:

```js
const site = process.env.SITE_URL ?? 'https://nextchapterbrief.com';
const base = process.env.BASE_PATH ?? '/';
```

or by setting `SITE_URL` and `BASE_PATH` as repository variables and passing them to the build step.
With `BASE_PATH=/` the site moves to the domain root and every link follows.

### Anywhere else

`npm run build` produces a plain static site in `dist/`. Upload it to Netlify, Cloudflare Pages, an S3
bucket or any web server. Set `BASE_PATH=/` first unless you are serving from a sub-path.

---

## How the pieces fit together

- **`src/lib/url.ts`** — every internal link and asset path. Base-path aware; the reason the site survives
  being hosted under a sub-path.
- **`src/lib/posts.ts`** — queries, sorting, month grouping, citation strings.
- **`src/lib/search-index.ts`** — the index inlined into the search and saved pages.
- **`src/content.config.ts`** — the schema. It is the guardrail: a malformed post cannot reach production.
- **`src/data/syllabus.ts`** — the taxonomy. Every hub page is generated from it.

Search, bookmarks and notes run entirely in the browser. There is no server, no account and no analytics;
nothing a reader types leaves their machine.

---

## A note on the sample content

All 18 pieces currently in `src/content/posts/` are marked `sample: true` and display a banner. They exist
to demonstrate each template and to give the taxonomy something to hold. Replace them with your own
writing before the site goes public.
