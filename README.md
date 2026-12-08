# mharris382.github.io — Portfolio

Personal engineering portfolio for Max Harris, hosted at **https://mharris382.github.io/**.

Built with [Astro](https://astro.build/) (static output), TypeScript, plain CSS, and Markdown content collections.

---

## Prerequisites

- Node.js 18 or later
- npm 9 or later

---

## Commands

| Command         | Action                                       |
| --------------- | -------------------------------------------- |
| `npm install`   | Install dependencies                         |
| `npm run dev`   | Start local dev server at `localhost:4321`   |
| `npm run check` | TypeScript / Astro type-check                |
| `npm run build` | Build production site to `./dist`            |
| `npm run preview` | Preview production build locally           |

---

## Site identity and external links

**Site identity** — edit [`src/config.ts`](src/config.ts):

- `SITE.name` — your full name
- `SITE.specialization` — one-line tagline, appears in the header and hero
- `SITE.title` — browser tab title for the homepage
- `SITE.description` — default meta description
- `SITE.ogImage` — path to social-sharing image in `/public` (set to `null` to omit the tag)

**External links** — also in `src/config.ts`, in the `LINKS` object:

- `github`, `linkedin`, `artstation` — profile URLs
- `email` — your contact email (the `mailto:` prefix is added automatically)
- `resumePdf` — path to résumé PDF in `/public`, e.g. `'/resume.pdf'`
- `proceduralArchitect` — Procedural Architect product site / GitBook URL

When a link is `null`, the site renders a clearly labeled non-clickable placeholder. No broken anchors are produced.

---

## Content categories: projects vs. studies

| Use a **project case study** when… | Use a **study** when… |
| --- | --- |
| You owned significant engineering work end-to-end | You investigated a specific technique or question |
| There is a shipped product, released tool, or substantial gameplay system | The scope was deliberately focused or experimental |
| You want to demonstrate architecture, decision-making, and outcomes | You want to document findings, learning, and what did/did not work |
| The result was a deliverable for others | The result was primarily knowledge or a small working prototype |

A substantial independent project may still belong in Projects even if it was exploratory.

---

## Creating projects

**Start from a template:**

```bash
# Major project (full case study, ~800–1200 words)
cp templates/major-project.md src/content/projects/your-slug.md

# Legacy / smaller project (~300–600 words)
cp templates/legacy-project.md src/content/projects/your-slug.md
```

Each template contains detailed instructions in HTML comments. Open the copied file and work through each section.

**Key front-matter fields:**

| Field         | Description                                               |
| ------------- | --------------------------------------------------------- |
| `projectType` | `major` → full layout; `legacy` → compact layout         |
| `featured`    | `true` to show in the homepage featured slot (one only)   |
| `order`       | Lower = appears first in listings                         |
| `draft`       | `true` to hide from all listings and pages                |

The filename (without `.md`) determines the URL: `src/content/projects/my-project.md` → `/portfolio/my-project/`.

---

## Creating studies

**Start from the template:**

```bash
cp templates/study.md src/content/studies/your-slug.md
```

The template contains detailed instructions in HTML comments. Open the copied file and work through each section.

**Key front-matter fields:**

| Field           | Description                                                   |
| --------------- | ------------------------------------------------------------- |
| `studyType`     | `technical-study` / `recreation` / `experiment` / `prototype` |
| `focusAreas`    | Topic labels (e.g. PCG, Procedural Generation)                |
| `tools`         | Tools and versions used (e.g. "Unreal Engine 5.4")            |
| `startingPoint` | Describes supplied assets or reference project used as a base |
| `references`    | Structured credits — label, optional URL, optional note       |
| `featured`      | `true` to show in the homepage Studies & Experiments section  |
| `order`         | Lower = appears first in listings                             |
| `draft`         | `true` to hide from all listings and pages                    |

The filename (without `.md`) determines the URL: `src/content/studies/my-study.md` → `/studies/my-study/`.

**How routes are generated:**

Studies are served from `src/pages/studies/[slug]/index.astro` using `getStaticPaths`. Every non-draft study gets a page at `/studies/<slug>/`. The index at `/studies/` lists all published studies in `order` sequence.

**Distinguishing original work from supplied material:**

- Use `startingPoint` to describe what already existed.
- Use `references` to credit third-party assets, tutorials, and source projects.
- In the body text, use first-person for your own work: "I implemented…" not "the system was modified…"
- Do not present supplied assets, maps, or original generation systems as your own work.

**Featured studies and homepage ordering:**

- Set `featured: true` on up to 3 studies to populate the homepage Studies & Experiments section.
- Studies appear in `order` sequence; use lower numbers for the most prominent entries.
- The homepage section is omitted entirely when no studies have `featured: true` and `draft: false`.

**Drafts:**

Set `draft: true` to hide a study from all routes, listings, and sitemap entries. Remove or set to `false` to publish.

**Shorter experiment format:**

For a small experiment (200–350 words), combine "Question and Scope" with "Starting Point" and collapse "Limitations" into "Findings". Omit empty headings.

---

## The City Sample scaffold

A scaffold study lives at `src/content/studies/city-sample-pcg.md`. It is currently published locally (`draft: false`) so you can review the integration, but it **must be completed or set to `draft: true` before the site is deployed publicly**. All `[Add …]` placeholders must be replaced with real content.

To hide it now:

```yaml
# In src/content/studies/city-sample-pcg.md
draft: true
```

---

## Featured projects and ordering

- Set `featured: true` on exactly one project to populate the homepage hero slot.
- Use `order` to control the sequence in both the homepage grid and `/portfolio/`.
- Suggested ordering: 1 = Procedural Pipes, 2 = PCGUtils, 3 = Dreamwalker, 4 = Steam Eagles, 10 = Elementals.

---

## Adding images, captions, alt text, and videos

Place project media in `/public/media/<slug>/`:

```
public/
└── media/
    └── procedural-pipes/
    │   ├── hero.jpg       (1600×900 recommended)
    │   ├── thumbnail.jpg  (800×600 recommended)
    │   └── demo.mp4
    └── city-sample-pcg/
        ├── hero.jpg
        └── thumbnail.jpg
```

Set `thumbnail`, `thumbnailAlt`, `hero`, and `heroAlt` in the content file's front matter.

**To embed a video in a case study or study:**

```html
<video controls poster="/media/your-slug/poster.jpg"
       style="width:100%;border-radius:var(--radius-lg)">
  <source src="/media/your-slug/demo.mp4" type="video/mp4">
</video>
```

Add a caption directly below:

```markdown
*Caption text — 10–40 words.*
```

**Visual guidance for studies:**

- Lead with a result — show the actual subject of the study, not setup screens.
- Use a cropped, annotated graph or diagram to explain one decision.
- Use a comparison to show how a parameter or rule changes the output.
- Credit supplied assets; distinguish their appearance from your contribution.
- Videos: controls required, poster required, no autoplay with sound.
- Every essential explanation must also be available as text.
- Captions should say what to notice, not just what is shown.

**Adding ArtStation links:**

Set `links.artstation` in the study's front matter:

```yaml
links:
  artstation: "https://www.artstation.com/artwork/YourId"
```

A live link renders as a clickable external link. A `null` value renders a non-clickable placeholder. Omitting the field hides it entirely.

---

## Adding the résumé PDF

1. Copy your PDF to `/public/resume.pdf` (or any path under `/public`).
2. In `src/config.ts`, set `resumePdf: '/resume.pdf'`.

The download button on the Résumé page and the About page will activate automatically.

---

## Drafts

Add `draft: true` to any project's front matter to exclude it from all listings and pages.

```yaml
draft: true
```

Remove the line or set it to `false` to publish.

---

## GitHub Pages deployment

### Required repository setting

In your GitHub repository, go to **Settings → Pages → Source** and select:
- **Source:** GitHub Actions

This tells GitHub Pages to use the workflow rather than a branch.

### How it works

The workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

- **On push to `main`:** type-checks, builds, and deploys to GitHub Pages.
- **On pull requests to `main`:** type-checks and builds only — does not deploy.
- **Manual trigger:** use the "Run workflow" button in the GitHub Actions tab.

The site is served from the `dist/` directory. No manual deployment steps are needed after the initial repository setting is configured.

---

## Prelaunch checklist

Replace every placeholder before sharing the URL publicly.

### Identity
- [ ] Update `SITE.name`, `SITE.specialization`, `SITE.description` in `src/config.ts`
- [ ] Set all `LINKS` values (or confirm which should remain absent)
- [ ] Add a real `favicon.svg` (replace the placeholder in `/public`)
- [ ] Add an OG image (`/public/og-image.png`, 1200×630 px) and set `SITE.ogImage`

### Content
- [ ] Add homepage hero introduction text (`src/pages/index.astro`, `hero__intro`)
- [ ] Add homepage about blurb (`src/pages/index.astro`, `about-blurb__content`)
- [ ] Fill in the About page (`src/pages/about.astro`)
- [ ] Fill in the Résumé page (`src/pages/resume.astro`) or add PDF and set `resumePdf`
- [ ] Replace all `[Add …]` placeholders in every project file under `src/content/projects/`
- [ ] Add thumbnail and hero images for each project
- [ ] Complete or set `draft: true` on `src/content/studies/city-sample-pcg.md`
- [ ] Add thumbnail and hero images for each study under `/public/media/<slug>/`

### Technical
- [ ] Run `npm run check` with no errors
- [ ] Run `npm run build` with no errors
- [ ] Enable GitHub Actions as the Pages source (Settings → Pages → Source)
- [ ] Push to `main` and confirm the deployment succeeds
- [ ] Check the live site at `https://mharris382.github.io/`
