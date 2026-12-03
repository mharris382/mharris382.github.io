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
| `slug`        | URL segment: `/portfolio/<slug>/`. Must match filename.   |
| `projectType` | `major` → full layout; `legacy` → compact layout         |
| `featured`    | `true` to show in the homepage featured slot (one only)   |
| `order`       | Lower = appears first in listings                         |
| `draft`       | `true` to hide from all listings and pages                |

---

## Featured projects and ordering

- Set `featured: true` on exactly one project to populate the homepage hero slot.
- Use `order` to control the sequence in both the homepage grid and `/portfolio/`.
- Suggested ordering: 1 = Procedural Pipes, 2 = PCGUtils, 3 = Dreamwalker, 4 = Steam Eagles, 10 = Elementals.

---

## Adding images, captions, alt text, and videos

Place all media in `/public/images/projects/<slug>/`:

```
public/
└── images/
    └── projects/
        └── procedural-pipes/
            ├── hero.jpg       (1600×900 recommended)
            ├── thumbnail.jpg  (800×600 recommended)
            └── demo.mp4
```

Set `thumbnail`, `thumbnailAlt`, `hero`, and `heroAlt` in the project's front matter.

**To embed a video in a case study:**

```html
<video controls poster="/images/projects/your-slug/poster.jpg"
       style="width:100%;border-radius:var(--radius-lg)">
  <source src="/images/projects/your-slug/demo.mp4" type="video/mp4">
</video>
```

Add a caption directly below:

```markdown
*Caption text — 10–40 words.*
```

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

### Technical
- [ ] Run `npm run check` with no errors
- [ ] Run `npm run build` with no errors
- [ ] Enable GitHub Actions as the Pages source (Settings → Pages → Source)
- [ ] Push to `main` and confirm the deployment succeeds
- [ ] Check the live site at `https://mharris382.github.io/`
