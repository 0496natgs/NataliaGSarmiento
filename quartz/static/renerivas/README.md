# René Rivas: new portfolio (preview)

A self-contained static site for René Rivas, built from the content of his current
WordPress site (https://renerivas.xyz/). It lives here, inside Natalia's site, so it can be reviewed
before it moves to his own domain.

- **Preview:** https://nataliagsarmiento.com/static/renerivas/
- **Not linked** from Natalia's menu, and marked `noindex` so search engines ignore the copy.

Everything is plain HTML, CSS and JavaScript. There is no build step, no framework and no
database: copy the folder to any web host and it works.

```
renerivas/
├── index.html            page structure, SEO tags
├── README.md             this file
└── assets/
    ├── js/data.js        ALL the content: reels, work, personal projects, aerial, graphic, clients
    ├── js/main.js        behaviour + interface text in Spanish and English (STRINGS)
    ├── css/site.css      design
    ├── logo.svg          his "Rr" logo (from renerivas.xyz)
    ├── video/            hero loop + 3–7 s silent previews for each spot (made from his GIFs)
    └── img/              aereo/, anselmo/, grafico/, personal/, reel/, spots/  (WebP, two sizes)
```

## What the site has

| Section | What it shows |
| --- | --- |
| Hero | Full-screen silent loop (his current home video), name, crafts, "available" status, two buttons. |
| Clients | Scrolling strip of brands he has cut for. |
| Reels | Editing, Motion, Camera & drone (2025). They open in a Vimeo player. |
| Work | 20 spots and pieces. Filter by type, switch grid/list, hover to preview, click to play. Each one shows client, title, type, year and his role. |
| Personal | 8 authored films and collaborations, in a wide 2.39:1 format. *Anselmo* opens a gallery of production stills. |
| Aerial | 24 drone photographs in a contact-sheet grid with a full-screen viewer (arrows, swipe, keyboard). |
| Graphic | 8 projects grouped from his 40 loose mockups (Leonora Carrington, Libros UAM, Galería Metropolitana…). |
| About | Short bio, services with his file-extension tags, tools. |
| Contact | Email with "copy" button, Telegram, Instagram, and a form that opens the visitor's email app. |

The whole site switches between Spanish (default) and English, and remembers the choice. It works on
phones (menu, swipe, previews play as you scroll), with the keyboard, and respects "reduce motion".

## To confirm with René (TODO)

These came from file names, Vimeo titles and his thumbnails, not from him:

1. **Bio** (About section, in `main.js` → `aboutLede`, `aboutBody`). Draft text written for review.
2. **Years**: most come from the Vimeo upload date, which can be later than the job.
3. **His role per spot**: shown as "Edición y post" unless set. Add `role:` where it was something
   else (motion, color, finishing…), and `credits:` for agency, production company, director.
4. **Types** used by the filter (spot, motion, doc, event) are a first guess, especially for
   *Marianela Fuentes* and *Oculta Supercool*.
5. **Graphic projects**: the groupings and names were inferred from the images.
6. **Aerial captions**: only four places are named (Torre Latinoamericana, Monumento a la Revolución,
   Castillo de Chapultepec, Reforma). Add `caption:` to the others in `data.js`.
7. **Tools**: only those his site's file tags show (Resolve, Final Cut, After Effects, Cinema 4D,
   Illustrator, Photoshop, DJI). Add or remove.
8. **Private videos**: six Vimeo videos only play on renerivas.xyz (Mastercard, Making of Vitara,
   Sense Appeal, Único, *Ganar la calle*, *Dato sensible*). In the preview they show a silent loop or
   still. Once the site is on his domain they will play normally, as long as Vimeo's
   "where can this be embedded" setting still lists renerivas.xyz.
9. **"Disponible para proyectos freelance"**: delete the line in `index.html` / `main.js` if it is
   not true.
10. **AFAC drone registration, gear**: worth adding to the Aerial section if he has them (see
    references below).

## Moving it to renerivas.xyz

1. Copy the `renerivas/` folder (everything in it) to the root of his web host. Any static host
   works: Netlify, Vercel, Cloudflare Pages or GitHub Pages (free), or the `public_html` folder of his
   current hosting.
2. In `index.html`, **delete the line** `<meta name="robots" content="noindex, nofollow" />`.
3. Point the domain to the new host and check that `https://renerivas.xyz/` loads.
4. The pink "preview" ribbon disappears by itself on renerivas.xyz.
5. Optional: add a real form service (Formspree, Netlify Forms) if he wants messages without the
   visitor's email app. Today the form builds a `mailto:` link, so it needs no server.

Fixes this also brings: on the current WordPress site, the *Edición y Postproducción* page shows
broken images. Its GIFs point to a raw Amazon server address
(`ec2-54-209-0-47.compute-1.amazonaws.com`) instead of renerivas.xyz. The new site keeps its own
copies, converted to small MP4 loops (about 70 KB each, instead of 2 MB GIFs).

## Adding work

Open `assets/js/data.js`, copy a block and change it. For a new spot:

1. Put a 16:9 still in `assets/img/spots/<name>.webp` and a short silent loop in
   `assets/video/<name>.mp4` (3–7 s, 640 px wide, no audio). With ffmpeg:
   `ffmpeg -i clip.mov -an -t 6 -vf "scale=640:-2,fps=24,format=yuv420p" -crf 29 <name>.mp4`
2. Add `{ client: "…", title: "…", type: "spot", year: "2026", vimeo: "123456789", preview: "<name>" }`.

## Research: portfolios this design borrows from

Reviewed in December 2026; all sites loaded at the time.

| Site | Discipline | Patterns borrowed |
| --- | --- | --- |
| [Final Cut](https://www.finalcut-edit.com/) | Editorial house | Brand as heading, title as subheading, credits as "Role – Name", empty fields hidden. |
| [Trim Editing](https://www.trimediting.com/) | Editorial | Credit labels; alt text with brand and title (good for SEO). |
| [Cosmo Street](https://www.cosmostreet.com/) | Editorial | Featured list with client / production / director and hosted silent previews. |
| [Whitehouse Post](https://www.whitehousepost.com/) | Editorial | One positioning sentence in the header; five-item nav. |
| [Ian Pons Jewell](https://ianponsjewell.com/) | Director | One chronological index with CLIENT as heading, TYPE tag and year; full films on Vimeo. → list view. |
| [ALT C (Ash Thorp)](https://altcinc.com/) | Art director | Type-led hero with discipline tags; "Copy email" button. |
| [Ordinary Folk](https://www.ordinaryfolk.co/) | Motion studio | "Play the reel" in the hero; muted looping thumbnails. |
| [Plenty](https://plenty.tv/) | Motion identity (AR) | Work organised by service, projects written up as case studies. |
| [LOBO](https://lobo.cx/) | Animation (BR) | Full-bleed muted loops; work split into three categories. |
| [Landia](https://www.landia.com/) | Production (LatAm) | Title / brand / director tiers; hreflang for languages. |
| [Cinemcgregor](https://www.cinemcgregor.com/) | Aerial DP | States the specialty outright; masonry grid of stills; credentials and gear. |
| [J-True FPV](https://jtruefpv.com/) | FPV pilot | Search-friendly title and description; FR/EN with hreflang. |

What was applied: dark, footage-first design; a hero loop with "watch the reel"; client strip;
hover-to-play previews (silent MP4, not GIF) with stills on reduced motion; credits in small
monospaced labels; a grid/list toggle; filters by type instead of separate pages; aerial as its own
section linked to the drone reel; graphic work as grouped projects; contact with copy-email,
availability and time zone; Spanish default with English; Person structured data and Open Graph.

Kept from his current site: the "Rr" logo, PT Serif and Montserrat, the magenta accent (#cc3366),
and the file-extension tags (`.mov .aep .dng .ai`) used as section labels.

Possible next steps: one page per project (`/trabajo/mitsubishi-outlander/`) with frame grabs and
full credits, which helps search; a sitemap; and a short "Cómo trabajo" (process) section.
