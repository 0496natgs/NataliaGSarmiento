---
title: Documentation
description: How this site is built, and how to add writing, work, visual notes, photos, projects and services.
unlisted: true
---

This site is built with [Quartz](https://quartz.jzhao.xyz/) (version 5). Every page is a text file written in Markdown, kept in the GitHub repository **0496natgs/NataliaGSarmiento**. When a change reaches the `v5` branch, GitHub builds the site and publishes it to nataliagsarmiento.com, usually in about two minutes.

This page is not in the menu or in search. It lives at `/documentation`, and the [Sandbox](/sandbox) links to it.

## The short version

1. **Every page is a Markdown file** in the `content/` folder. Its address follows its path: `content/writing/my-poem.md` becomes `/writing/my-poem`.
2. **Images go in `quartz/static/`**, and a page points to them as `/static/…`.
3. **To publish**, edit or add a file on github.com and commit it to `v5`. The site updates on its own.
4. **To try something without publishing it**, add `sandbox: true` and `unlisted: true` to its front matter. It then appears only at [/sandbox](/sandbox).
5. **Lists, filters, the home page and the menu update themselves** from each file's front matter. There is nothing else to register.

## Where everything lives

| On the site                                      | File or folder                                                   |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| Writing home                                     | `content/index.md` (the page itself is built from the pieces)    |
| Work (published writing)                         | `content/work/`                                                  |
| Writing                                          | `content/writing/`                                               |
| Visual Notes                                     | `content/visual-notes/`                                          |
| Photo & Video (in the sandbox)                   | `content/photo-video/`                                           |
| About, Contact, AI usage                         | `content/about.md`, `content/contact.md`, `content/ai.md`        |
| Consulting: Profile                              | `content/consulting/index.md`                                    |
| Consulting: Services                             | `content/consulting/services.md`                                 |
| Consulting: Experience                           | `content/consulting/experience.md`                               |
| Consulting: Projects (sandbox)                   | `content/consulting/projects/`                                   |
| Consulting: Insights                             | `content/consulting/insights/` (in the menu once it has a piece) |
| Sandbox                                          | `content/sandbox.md`                                             |
| Spanish versions                                 | `content/es/…`, the same paths                                   |
| Photos and files                                 | `quartz/static/…`                                                |
| Logo files (Linktree and others)                 | `quartz/static/brand/`                                           |
| Menu, footer icons, genres, photographers, links | `quartz/components/sections/sectionsConfig.ts`                   |
| Button and label text, English and Spanish       | `quartz/components/sections/i18n.ts`                             |
| Colours, fonts and layout                        | `quartz/components/styles/site.scss` and `sections.scss`         |

## Editing on GitHub (nothing to install)

- **Change a page:** open the file on github.com, press the pencil icon, edit, then **Commit changes**. Choose "Commit directly to the `v5` branch" to publish it. Choose "Create a new branch" instead if you want to check it first in a pull request.
- **Add a page:** open the folder (for example `content/writing/`), then **Add file → Create new file**. Name it in lowercase with hyphens and `.md` at the end: `discovering-taste.md`, not `Discovering Taste.md`.
- **Add photos:** open the folder under `quartz/static/` (for example `quartz/static/photos/`), then **Add file → Upload files**.
- **See when it is live:** the **Actions** tab shows "Deploy Quartz site to GitHub Pages". A green check means the site is updated. A red cross means the build stopped (see [When something goes wrong](#when-something-goes-wrong)).
- **Undo:** every change is a commit. On the commit's page on GitHub you can see exactly what changed, and a pull request can put it back.

## Front matter: the lines between the `---`

Every file starts with a block of settings between two `---` lines, then the text of the page:

```yaml
---
title: "Discovering Taste"
date: 2026-08-28
category: Poetry
genre: poetry
description: "The first tongue was a woman."
tags:
  - poetry
---
The text of the page starts here.
```

Put a value in quotes when it contains a colon (`title: "Cultura de Paz: branding"`). Indent lists with two spaces, never with tabs.

| Setting                            | What it does                                                                                                                                               |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`                            | The title on the page, in lists and in the browser tab.                                                                                                    |
| `date`                             | `YYYY-MM-DD`. Orders the lists (newest first) and feeds the year filter.                                                                                   |
| `year`, `period`                   | For work without an exact date: `year: 2023`, and `period: "2020–2021"` to show a range.                                                                   |
| `description`                      | The line under the title in lists and in link previews.                                                                                                    |
| `category`                         | The piece's category in its section: the Categories filter and the label on its card (Nonfiction, Fiction, Poems, Poetry, Materia Prima…).                 |
| `genre`                            | `flash`, `poetry`, `essays` or `fiction`: the rows on the home page and the Genres filter. Left out, it is guessed from the category or from `form: poem`. |
| `tags`                             | Small labels: the Tags filter and the `/tags/…` pages. `writing`, `work`, `consulting`, `visual-notes` and `photo-video` are not shown as filters.         |
| `cover`                            | The image on the card and the page: `cover: /static/photos/rene-rivas/rene-rivas-dji-0063.jpg`.                                                            |
| `photo`                            | A cover picked from `quartz/static/writing_photos/` by file name (`photo: Prague.JPG`) or by number (`photo: 2`).                                          |
| `external`                         | A link to where the piece is published. The card opens it, with a small ↗.                                                                                 |
| `publication`, `issue`             | Where it was published: `publication: "KHÔRA"`, `issue: "Issue 54 · Flash"`.                                                                               |
| `order`                            | A fixed position in the list (1 = first). Pieces with an order come before the rest.                                                                       |
| `badge`                            | A small lime label on the card, such as `badge: New`.                                                                                                      |
| `form: poem`                       | The poem layout: a narrow column that keeps every line break.                                                                                              |
| `collection: true`                 | With `form: poem`, several poems on one page, each under its own `## Title`.                                                                               |
| `layout: hero`                     | A large image across the top of the page (it needs a `cover`).                                                                                             |
| `sandbox: true` + `unlisted: true` | Hidden from the live site, visible at [/sandbox](/sandbox) in its real layout.                                                                             |
| `unlisted: true` (alone)           | Reachable by its address, but left out of the menu, search, the graph and the sitemap. Every Spanish page has it, so each page appears once in search.     |
| `draft: true`                      | Not built at all: the page does not exist on the site until you remove the line.                                                                           |

## Adding writing

Create a file in `content/writing/`. An essay:

```yaml
---
title: "A title"
date: 2026-12-20
category: Nonfiction
genre: essays
description: "One line that says what it is."
tags:
  - memory
---
The essay, in paragraphs. A blank line starts a new paragraph.
```

A poem uses `form: poem`. Each line break you type is kept:

```yaml
---
title: "A poem"
date: 2026-12-20
category: Poems
form: poem
---
The first line
and the second,
then a blank line for a new stanza.
```

A collection of poems on one page adds `collection: true` and puts a `## I. Title` heading above each poem. The sandbox has a sample, "Sample collection, a small room".

**The home page** shows the newest piece with a cover at the top, then one row per genre (Flash, Poetry, Essays, Fiction), then "More writing" for pieces without a genre, then the visual notes. "All poetry →" opens Writing with the Poetry filter on.

## Adding published work

Published pieces go in `content/work/` and link out to the publication:

```yaml
---
title: "Discovering Taste"
date: 2026-08-28
category: Poetry
genre: poetry
publication: "KHÔRA"
issue: "Issue 54 · Flash"
external: "https://khoramagazine.com/issue/54/discovering-taste"
cover: "/static/work/khora-discovering-taste-cover.jpg"
description: "“The first tongue was a woman…”"
---
A short quote, and where it appeared.
```

Then add it to **At a glance** on the About page (`facts:` in `content/about.md`) if you want it listed there too.

## Substack posts

Your Substack posts come in by themselves. Every time the site is published, it reads the publication set in `substack.config.json` and writes one file per post (`content/writing/substack-….md`). Each one is a card that opens the post on Substack.

- **Genre:** add a `genre:` line to a synced file by hand (for example `genre: poetry`). It is kept the next time posts are synced. Posts from the main newsletter are essays unless you say otherwise.
- **If new posts don't appear:** Substack sometimes refuses GitHub's servers. Then the site keeps the posts it already had. Running `node scripts/sync-substack.mjs` on your computer and committing the new files brings them in.

### Essays are hidden for now

Essays are switched off until the first one is out on Substack with the relaunch of Materia Prima. To bring them back, open `quartz/components/sections/sectionsConfig.ts`, find `HIDDEN_GENRES` and change `["essays"]` to `[]`. Their row on the home page, their tab on the Writing page and the essays themselves all come back.

### Materia Prima on the home page

The Materia Prima band (its logo and its four sections, whose drawings move on their own) is set in `MATERIA_PRIMA` in `quartz/components/sections/sectionsConfig.ts`: names, colours and the short text of each section. The drawings are in `quartz/static/materia-prima/`.

### The side menu

Five pages have a side menu: the writing home, About, and the consulting home, Services and Experience. Each part of the page gets a number; the part you are reading is marked with the green dot. It is there as soon as the page loads.

- **On wide screens** it is a ruler at the right edge of the window (on About, in the right column under the graph). It shows from 1201px wide on the writing site and from 1360px on the consulting pages, which are wider.
- **On tablets, phones and short windows** it is a small dark pill at the bottom of the screen with the name of the part you are in. A tap opens the list.
- **Writing home:** it builds itself from the parts on the page, so a new genre row shows up in it without doing anything.
- **About:** it is made from the page's headings (the lines that start with `##` in `content/about.md`), so a new heading adds a line to the menu.
- **Consulting home, Services and Experience:** the parts are set in their layouts. A part that a page does not have is left out.

The code is in `quartz/components/sections/MarginIndex.tsx`.

## Adding visual notes

One file per event in `content/visual-notes/`, with its drawings in a folder under `quartz/static/notes/`:

```yaml
---
title: "UXDX"
date: 2025-05-12
category: Conference
description: "Live visual notes from UXDX."
cover: /static/notes/uxdx/uxdx-1.jpg
images:
  - /static/notes/uxdx/uxdx-1.jpg
  - /static/notes/uxdx/uxdx-2.jpg
---
A line or two about the event.

![UXDX visual notes](/static/notes/uxdx/uxdx-1.jpg)
![UXDX visual notes](/static/notes/uxdx/uxdx-2.jpg)
```

The event is one card in Visual Notes, with its `cover`. On the event page, the drawings placed in the text show one per row, large enough to read. `images:` lists the same drawings for the grids that show every image.

## Photos and images

- **Where:** anywhere under `quartz/static/`. A file uploaded to `quartz/static/photos/rene-rivas/x.jpg` is written in a page as `/static/photos/rene-rivas/x.jpg`.
- **In the text of a page:** `![What the picture shows](/static/photos/x.jpg)`.
- **Credits:** any photo from `quartz/static/photos/rene-rivas/` shows "Photograph: René Rivas", linked to his site, without typing it. To credit another photographer, give them a folder under `quartz/static/photos/` and a line in `PHOTO_CREDITS` (in `sectionsConfig.ts`).
- **Galleries:** a project can show a whole folder with `gallery: consulting-design/cultura-de-paz`. Every image and PDF in `quartz/static/consulting-design/cultura-de-paz/` appears, in file-name order (start names with `01-`, `02-` to choose the order).
- **Size:** JPG, about 1800 to 2400 pixels wide and under 1 MB each, so pages load quickly. File names in lowercase, without spaces or accents. They are case-sensitive: `Prague.JPG` is not `prague.jpg`.

## The consulting site

- **Profile** (`content/consulting/index.md`): `headline`, `intro`, `hero` (the photo behind the first band), `tagline`, `languages`, the three `practices`, `services_photo` and `talk_photo`. The text below the front matter is the About paragraph.
- **Services** (`content/consulting/services.md`): every word on the page is in its front matter. That covers the hero, the four `steps` of the method (the loop and the tabs follow them), `organizations`, `wicked` and the `solutions`. Each solution has an `id` (`service`, `brand`…) that gives it an address, `/consulting/services#brand`. The Profile and the Experience page link there.
- **Experience** (`content/consulting/experience.md`): a `timeline` of roles. Each role has `when`, `role`, `place`, `duration`, `location`, `summary` and `bullets`, plus optional `current: true`, `projects` and `case` (a title and a URL). Below it come `education` and `languages`.
- **Projects** are in the sandbox. Each project file has `solution:`, the id of its kind of solution, and the Experience page uses it to link the project to Services. To bring Projects back, see the note above the Projects section in `sectionsConfig.ts`.
- **Insights** appear in the menu by themselves once `content/consulting/insights/` has a piece.

## Filters, lists and views

Each section page (Writing, Work, Visual Notes, and Projects in the sandbox) builds its filter bar from the front matter of its pieces:

- **Categories, Genres, Tags:** the three modes of the filter bar. Categories come from `category`, Genres from `genre`, Tags from `tags`. Genres and Tags appear only when the section's pieces have them.
- **Find:** type part of a title, a description, a category or a tag. It narrows the pieces and the filter buttons at the same time.
- **Year:** from `date` (or `year`).
- **List / Grid:** Writing and Work have both views. The filters work in either.
- **Links that open a filter:** `/writing?genre=poetry` opens Writing with Poetry selected.

To add a new category, use it in a piece's `category`. It shows up as a filter on the next build. Its place in the order is set by `CATEGORY_ORDER` in `sectionsConfig.ts`, and its Spanish name by `CATEGORY_ES` in `i18n.ts`.

## Spanish pages

A Spanish page has the same path under `content/es/` (`content/es/about.md`) and `unlisted: true` in its front matter. The ES switch in the menu opens it. When a piece has no Spanish page, the Spanish lists show the English one, so nothing disappears. Menu items, buttons and labels have both languages in `i18n.ts`.

## Menu, footer and links

All of these are in `quartz/components/sections/sectionsConfig.ts`:

- **Menu:** `SECTIONS`. Their order is the menu's order, and `inNav: false` keeps a section out of the menu.
- **Footer icons:** `SOCIAL`. The writing site shows Instagram, Substack, Colectivo Tlacuiloque and Linktree; the consulting site shows LinkedIn and Instagram. Both end with an envelope that opens Contact.
- **Links:** `LINKEDIN_URL`, `INSTAGRAM_URL`, `LINKTREE_URL`, `TLACUILOQUE_URL`, and the Substack address in `substack.config.json`.
- **Genres:** `GENRES`, with their English and Spanish names.

## Logo files

The logo is "Natalia G." over "Sarmiento", in Cormorant Garamond, with a lime dot over the last letter. Ready-made images are in `quartz/static/brand/`, also online at `/static/brand/…`:

- `natalia-g-sarmiento-monogram-light.png`, `…-monogram-ink.png`: the S with the lime dot, the same mark as the browser-tab icon. It is the clearest choice for a small round profile picture (Linktree, Instagram).
- `natalia-g-sarmiento-linktree-light.png`, `-ink`, `-lime`, `-indigo`: the full logo on a square, 1080 × 1080.
- `natalia-g-sarmiento-wordmark-ink-transparent.png`, `…-white-transparent.png`: the logo alone on a transparent background, to place over your own colours or photos.

The colours: ink `#17130f`, lime `#c1e401`, indigo `#0a0773`, periwinkle `#a7aed9`, background `#fcfcfc`.

## Previewing on your computer (optional)

With [Node.js](https://nodejs.org/) 22 or later installed, download the repository, then in its folder:

```bash
npm ci
npx quartz build --serve
```

The site opens at `http://localhost:8080` and rebuilds each time you save a file.

## Publishing from your computer (optional)

If you edit the files in Obsidian, publish them from the site's folder with:

```bash
npx quartz sync
```

It saves your changes, brings in what was edited on github.com, combines both and publishes. **If the same part of a page was edited in both places**, it stops, publishes nothing and names the page: both versions stay safe, and the message explains how to combine them.

## What pages are allowed to load

For safety, pages only load files from this site, plus the visit counter (Plausible), the two files that draw the graph, and videos from Behance, YouTube and Vimeo. Pictures can come from any secure address. **If something you embed from another service does not appear**, add its address to the `FRAMES` list in `scripts/security.mjs`; the Actions tab shows a warning with the page and the address. The fonts are in `quartz/static/fonts/` and are listed in `quartz/styles/fonts.scss`.

## When something goes wrong

- **The Actions tab shows a red cross:** open the run and read the last lines of the build step. The usual cause is the front matter: a colon in an unquoted title, a tab instead of spaces, or a missing `---`.
- **An image does not show:** the path must start with `/static/`, and the file name must match exactly, capitals included.
- **A page is missing from a list:** check that it has no `sandbox: true`, `unlisted: true` or `draft: true`, and that it is in the right folder.
- **A piece is under the wrong genre on the home page:** set `genre:` by hand.
