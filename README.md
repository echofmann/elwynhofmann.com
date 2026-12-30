# elwynhofmann.com

Architecture portfolio of Elwyn Hofmann. Built with [Astro](https://astro.build) and hosted on GitHub Pages.

## How it works

Astro is a *static site generator*: it reads the files in `src/`, turns them into plain HTML, CSS and optimized images in `dist/`, and that folder is what visitors download. There is no server or database. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it. Check the **Actions** tab on GitHub to watch a deploy, which takes about a minute.

```
src/
  content/projects/     one Markdown file per project (text + image list)
  assets/projects/      the images for each project, one folder per project
  content.config.ts     the schema: which fields a project must have
  layouts/Base.astro    header, footer and <head> shared by every page
  pages/                each file is one URL
    index.astro         /           homepage slideshow
    work/index.astro    /work       project index
    work/[slug].astro   /work/...   template used for every project page
    contact.astro       /contact
  styles/global.css     type, spacing and colors
public/                 copied as-is (CNAME, favicon)
astro.config.mjs        site settings + redirects from the old Adobe URLs
```

## Add or edit a project

1. Export images as JPEGs about 2400px on the long edge. Astro creates smaller WebP versions for phones by itself.
2. Put them in `src/assets/projects/<project-slug>/`.
3. Copy one of the files in `src/content/projects/`, rename it `<project-slug>.md`, and edit the frontmatter:
   - `order` sets the position on the Work page (1 = first).
   - `featured: true` adds the cover to the homepage slideshow.
   - `draft: true` hides the project without deleting it.
   - Every gallery image has a `size`: `full` (edge to edge, for renders), `wide` (large with margins, for drawings) or `half` (two in a row sit side by side).
4. The text below the second `---` is the project statement.

If a field is missing or an image path is wrong, the build fails with a message naming the problem, and the live site stays as it was.

## Run it on your computer

Install [Node.js](https://nodejs.org) (version 22 or newer), then:

```
npm install
npm run dev
```

Open http://localhost:4321. Pages reload as you edit. `npm run build` makes the production version in `dist/`.

## Domain

`public/CNAME` tells GitHub Pages to serve the site at elwynhofmann.com. The DNS for the domain is managed at Squarespace Domains.
