# Ahan Panda — portfolio site

Static personal site (Astro 7, Tailwind 4, MDX, KaTeX) deployed to GitHub Pages at
`https://apanda-champ.github.io`. The original brief, `PROJECT_SPEC.md`, is kept locally and is not committed.

## Environment

Node is **not** installed system-wide. A project-local Node 24 LTS lives in `.node/` (git-ignored).
Activate it in every new shell before running any npm command:

```bash
source env.sh
```

If `.node/` is missing (fresh clone), download the Node 24 LTS linux-x64 tarball from nodejs.org and
unpack it with `tar -xJf <file> -C .node --strip-components=1`, or use any Node ≥ 22.23.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run build` | `astro check` (types + content schemas) then static build to `dist/` |
| `npm run check:links` | Verifies every internal link and `#anchor` in `dist/` (run after build) |
| `npm run preview` | Serves `dist/` locally |

After any change: `npm run build && npm run check:links`. Both must exit 0.

## Layout

```
src/
  content.config.ts      collection schemas (projects, publications, notes)
  content/projects/      one MDX file per project page  -> /projects/<filename>
  content/publications/  one MDX file per paper page    -> /publications/<filename>
  content/notes/         one MDX file per note          -> /notes/<filename>
  data/site.ts           name, tagline, summary, profile links, nav
  data/experience.ts     research + work timeline (home page)
  data/profile.ts        education, skills matrix, awards
  data/categories.ts     project category list (drives the /projects filter)
  layouts/BaseLayout.astro   <head>, fonts, KaTeX CSS, theme script, header/footer
  components/            Header, Footer, ThemeToggle, Section, Timeline, cards, badges
  pages/                 index, projects/, publications/, notes/, 404
  styles/global.css      Tailwind import, colour tokens (light + .dark), prose/Shiki/KaTeX styles
  lib/url.ts             url() helper — use for every internal link in .astro files
  lib/content.ts         sorted, draft-filtered collection getters; formatDate()
public/
  cv.pdf                 linked from the header and hero (replace to update the CV)
  papers/                full-paper PDFs for publication pages
```

## Content schemas

All frontmatter is validated at build time; a wrong or missing field fails `npm run build`.

**projects** — `title`, `summary`, `category` (one of `Robotics & RL`, `Control Theory`,
`Mechatronics`, `CFD & Simulation`), `tags[]`; optional `shortTitle`, `period`, `org`, `supervisor`,
`order` (lower first, default 100), `featured` (shows on home), `cover` + `coverAlt`,
`publication` (id of a paper), `links[] {label, href}`, `draft`.

**publications** — `title`, `authors[]`, `venue`, `year`, `status`
(`published` | `accepted` | `submitted` | `preprint`), `summary`; optional `etAl`, `pdf`
(e.g. `/papers/ripple.pdf`), `project` (id of a project), `links[]`, `order`, `draft`.

**notes** — `title`, `description`, `pubDate`; optional `updatedDate`, `tags[]`, `draft`.

The id of an entry is its filename without the extension.

## Common tasks

**Add a project.** Create `src/content/projects/<slug>.mdx` with the frontmatter above and a Markdown
body. Set `featured: true` to show it on the home page. To link it from a timeline entry, add its
slug to that entry's `projects` array in `src/data/experience.ts`. A new category needs adding to
`src/data/categories.ts`.

**Add images.** Put them next to the MDX file (e.g. `src/content/projects/images/rig.jpg`) and
reference them relatively: `![Teleoperation rig](./images/rig.jpg)` in the body, or
`cover: ./images/rig.jpg` in frontmatter. Astro optimizes them at build. Files that must keep their
exact name (PDFs, downloads) go in `public/`.

**Add a paper, or post its full text.** Create `src/content/publications/<slug>.mdx`. To show the
full paper, copy the PDF to `public/papers/<slug>.pdf` and add `pdf: /papers/<slug>.pdf` to the
frontmatter: the page then embeds it and shows a download button. The build fails if the file is
missing. When a preprint is replaced by the accepted version, overwrite the same file and change
`status` to `accepted`; the "Preprint" labels disappear.

**Add a note.** Create `src/content/notes/<slug>.mdx`. Math uses `$inline$` and `$$display$$`
(KaTeX). Fenced code blocks are highlighted by Shiki (`python`, `cpp`, `matlab`, `yaml`, `xml`,
`bash`, ...).

**Change links, bio or experience.** Edit the files in `src/data/`. `site.links.scholar` is still a
placeholder (see the TODO there).

## Conventions and gotchas

- **Astro 7 Markdown.** The default processor (Sätteri) does not run remark/rehype plugins, so
  `astro.config.mjs` uses `unified()` from `@astrojs/markdown-remark` for `remark-math` +
  `rehype-katex`. Do not remove it.
- **KaTeX version.** The top-level `katex` package supplies the CSS and must match the version
  `rehype-katex` renders with (0.16.x). A newer major renames CSS classes and silently breaks
  sub/superscripts. Check with `npm ls katex`: every line should say `deduped`.
- **Icons.** `@lucide/astro` (successor of the deprecated `lucide-astro`), imported per icon:
  `import Sun from '@lucide/astro/icons/sun'`. Brand logos are inline SVGs in `BrandIcon.astro`.
- **Theme.** Dark is the default; `.dark` on `<html>` is set by an inline script in `BaseLayout`
  and stored in `localStorage.theme`. Use the token classes (`bg-surface`, `text-muted`,
  `border-line`, `text-accent`), not hard-coded colours.
- **Links.** In `.astro` files wrap internal paths in `url()`. Links inside MDX bodies are written
  as plain absolute paths (`/projects/ripple`), which is correct while the site is served from the
  domain root.
- **Content accuracy.** Pages state only what is in the resume, the spec or the papers. Do not add
  results, numbers or method details that Ahan has not supplied.
- Private working files (`PROJECT_SPEC.md`, `SoP_MRSD.docx`, `Submitted Papers/`, the source resume PDF) are
  git-ignored because the repository is public. Never commit them. A paper's PDF goes public only by
  copying it into `public/papers/`, and only when Ahan asks: the accepted version, or a named-author
  preprint. Avoid anonymous review copies unless Ahan asks for one by name (RelTok's
  `94_Spatio_Relational_Reasoning.pdf` is posted at his explicit request). Papers with `status: submitted` that have a `pdf` are
  labelled "Preprint" automatically. Ahan's preprint sources live in `~/Submitted_Papers/<PAPER>/preprint.pdf`.
- The public site intentionally omits some project labels and the Google Drive papers link from the
  resume; do not add them.

## Deployment

`.github/workflows/deploy.yml` builds with `withastro/action` and deploys on every push to `main`.
The repository must be named `apanda-champ.github.io`, with Settings → Pages → Source set to
"GitHub Actions". For a project-site URL instead, set `base: '/<repo>'` in `astro.config.mjs`.
