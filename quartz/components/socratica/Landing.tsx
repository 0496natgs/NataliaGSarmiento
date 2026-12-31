import { QuartzComponent, QuartzComponentProps } from "../types"
import { Piece, getPieces } from "../sections/pieces"
import { GENRES, SECTIONS, SITE } from "../sections/sectionsConfig"
import { Lang, intlLocale, langOf, t, urlFor } from "../sections/i18n"
import { GoArrow } from "../sections/GoArrow"
import { PhotoCredit } from "../sections/PhotoCredit"
import { LOGO } from "../sections/gallery"
import { MateriaPrima } from "../sections/materia/MateriaPrima"
import { TlacuiloqueBlock } from "../sections/tlacuilo/TlacuiloqueBlock"
import { MarginIndex, Stop } from "../sections/MarginIndex"

/**
 * The writing site's home (W5): your line, the newest piece large, then one row per genre
 * (Flash, Poetry, Essays, Fiction) with up to three pieces each and an "All …" link that opens the
 * section filtered to that genre; then Materia Prima (MateriaPrima.tsx), Tlacuiloque, where the
 * visual notes now live (TlacuiloqueBlock.tsx), and the map. Genres come from GENRES in
 * sectionsConfig.ts; genres in HIDDEN_GENRES (essays, for now) have no row. On wide screens a side
 * menu (MarginIndex.tsx) lists these parts and marks the one you are reading.
 */
export function Landing({
  componentData,
  graph: Graph,
}: {
  componentData: QuartzComponentProps
  graph?: QuartzComponent
}) {
  const lang: Lang = langOf(componentData.fileData.slug)
  const tt = t(lang)
  // Every published piece on the writing side, newest first (one copy per piece). A piece with
  // only a year counts as the start of that year.
  const when = (p: Piece) => p.date?.getTime() ?? (p.year ? Date.UTC(Number(p.year), 0, 1) : 0)
  const seen = new Set<string>()
  const all = SECTIONS.filter((s) => s.kind === "collection" && s.space === "writer")
    .flatMap((s) => getPieces(componentData.allFiles, s.slug, lang))
    .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)))
    .sort((a, b) => when(b) - when(a))
  const writing = all.filter((p) => p.genre !== "visual-notes")
  // The feature: the newest piece with an image (W5's "Latest").
  const feature = writing.find((p) => p.cover) ?? writing[0]
  const monthYear = (d?: Date) =>
    d ? d.toLocaleDateString(intlLocale(lang), { month: "short", year: "numeric" }) : ""
  const whereWhen = (p: Piece) =>
    [[p.publication, p.issue?.split(" · ")[0]].filter(Boolean).join(", "), monthYear(p.date)]
      .filter(Boolean)
      .join(" · ")
  // One row per genre that has pieces; "All …" opens the section that holds most of them,
  // already filtered to the genre (?genre=…), with its list/grid switch and filters.
  // Visual notes have no row: the Tlacuiloque block stands in for them.
  const genres = GENRES.filter((g) => g.id !== "visual-notes")
    .map((g) => {
      const pieces = all.filter((p) => p.genre === g.id)
      const bySection = new Map<string, number>()
      for (const p of pieces) bySection.set(p.section, (bySection.get(p.section) ?? 0) + 1)
      const section = [...bySection.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
      const title = lang === "es" ? g.title_es : g.title
      // A genre that is a whole section (Visual notes) opens it as it is.
      const filter = section === g.id ? "" : `?genre=${g.id}`
      return { ...g, title, pieces, href: section ? `${urlFor(section, lang)}${filter}` : "" }
    })
    .filter((g) => g.pieces.length > 0)
  // Writing without a genre (e.g. a new Substack post you haven't given one) still shows, in
  // "More writing", before Visual notes.
  const known = new Set(GENRES.map((g) => g.id))
  const other = writing.filter((p) => !p.genre || !known.has(p.genre))
  if (other.length > 0) {
    genres.push({
      id: "other",
      title: tt.moreWriting,
      title_es: tt.moreWriting,
      pieces: other,
      href: urlFor("writing", lang),
    })
  }

  const showMap = !!Graph && lang === "en"
  const stops: Stop[] = [
    ...(feature ? [["latest", tt.latest] as Stop] : []),
    ...genres.map((g) => [`genre-${g.id}`, g.title] as Stop),
    ["materia-prima", "Materia Prima"],
    ["tlacuiloque", "Tlacuiloque"],
    ...(showMap ? [["map", tt.map] as Stop] : []),
  ]

  return (
    <div class="center content-container d-home w5">
      <section class="w5-intro" id="top">
        <h1 class="w5-line">{tt.heroTitle}</h1>
      </section>

      {feature && (
        <a
          id="latest"
          class={`w5-feature${feature.cover ? "" : " is-blank"}`}
          href={feature.href}
          {...(feature.external
            ? { target: "_blank", rel: "noopener noreferrer", "data-router-ignore": true }
            : {})}
        >
          {feature.cover && <img src={feature.cover} alt="" />}
          <span class="w5-feature-text">
            <span class="w5-feature-kicker">
              {[
                tt.latest,
                genres.find((g) => g.id === feature.genre)?.title,
                [feature.publication, feature.issue?.split(" · ")[0]].filter(Boolean).join(", "),
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
            <span class="w5-feature-title">
              {feature.title}
              {feature.external && <span class="ext" aria-hidden="true" />}
            </span>
          </span>
        </a>
      )}
      <PhotoCredit src={feature?.cover} lang={lang} class="w5-credit" />

      <section class="w5-genres">
        {genres.map((g) => (
          <div class="w5-genre" id={`genre-${g.id}`}>
            <div class="w5-genre-head">
              <h2>{g.title}</h2>
              <a href={g.href}>
                {tt.articles(g.pieces.length)} ·{" "}
                {g.id === "other" ? tt.seeAllWriting : tt.allOf(g.title)} →
              </a>
            </div>
            <div class="w5-rows">
              {g.pieces.slice(0, 3).map((p, i) => (
                <a
                  class="w5-row"
                  href={p.href}
                  {...(p.external
                    ? { target: "_blank", rel: "noopener noreferrer", "data-router-ignore": true }
                    : {})}
                >
                  <span
                    class={`w5-thumb${p.cover ? "" : " is-blank"}`}
                    style={p.cover ? undefined : `background-color:var(--tile-${(i % 2) + 1})`}
                  >
                    {p.cover ? (
                      <img src={p.cover} alt="" loading="lazy" />
                    ) : (
                      <span class="w5-thumb-title">{p.title}</span>
                    )}
                  </span>
                  <span class="w5-row-text">
                    <span class="w5-row-title">
                      {p.title}
                      {p.external && <span class="ext" aria-hidden="true" />}
                      <GoArrow external={!!p.external} />
                    </span>
                    {p.description && <span class="w5-row-quote">{p.description}</span>}
                  </span>
                  <span class="w5-row-meta">{whereWhen(p)}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>

      <MateriaPrima lang={lang} />
      <TlacuiloqueBlock lang={lang} />

      {showMap && Graph && (
        <>
          <h2 class="d-section-title" id="map">
            {tt.map}
          </h2>
          <p class="d-section-note">{tt.mapNote}</p>
          <div class="d-graph">
            <Graph {...componentData} />
          </div>
        </>
      )}
      <MarginIndex stops={stops} lang={lang} />
      <p class="d-signoff">
        {LOGO ? (
          <img src={LOGO} alt={SITE.name} />
        ) : (
          <>
            {SITE.name.split(". ")[0]}
            <span class="logo-dot">.</span> {SITE.name.split(". ")[1]}
          </>
        )}
      </p>
    </div>
  )
}
