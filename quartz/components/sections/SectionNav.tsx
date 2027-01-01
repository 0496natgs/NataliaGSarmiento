import { QuartzComponentProps } from "../types"
import {
  LINKEDIN_URL,
  SECTIONS,
  SITE,
  SUBSTACK_URL,
  TLACUILOQUE_URL,
  sectionOfSlug,
  spaceOfSlug,
  textOf,
} from "./sectionsConfig"
import { getPieces } from "./pieces"
import { LOGO } from "./gallery"
import { SiteSearch } from "./SiteSearch"
import { FILTER_JS } from "./Filters"
import { SHARE_JS } from "./ShareBar"
import { SIDENOTES_JS } from "./Sidenotes"
import { SVC_TARGET_JS } from "./ServicesPage"
import { OutArrow } from "./GoArrow"

// Scripts the pages rely on. They live in the menu, which is on every page, so they are loaded
// once whichever page the visitor lands on and keep working when pages change without a reload.
// The writing masthead is centred only at the top of a page; once you scroll down it becomes a
// thin bar (logo left, menu, links right), like therumpus.net. Two thresholds (120px down, 24px
// up) stop it flickering, and pages too short to scroll 240px keep the masthead.
const NAV_COMPACT_JS = `if(!window.__navCompact){window.__navCompact=1;var busy=false;
function f(){var n=document.querySelector(".site-nav");if(!n)return;var y=window.scrollY,c=n.classList.contains("is-compact");
if(document.documentElement.scrollHeight-window.innerHeight<240){if(c)n.classList.remove("is-compact");return}
if(!c&&y>120)n.classList.add("is-compact");else if(c&&y<24)n.classList.remove("is-compact")}
window.addEventListener("scroll",function(){if(!busy){busy=true;requestAnimationFrame(function(){busy=false;f()})}},{passive:true});
document.addEventListener("nav",f);f()}`

const PAGE_SCRIPTS = [FILTER_JS, SHARE_JS, SIDENOTES_JS, NAV_COMPACT_JS, SVC_TARGET_JS].join(";\n")
import { Lang, baseSlug, langOf, t, urlFor } from "./i18n"

/** The name with the full stop after the G in lime green. */
/**
 * The logo: "Natalia G." small and italic above a large, light "Sarmiento", with the lime dot set
 * over its last letter like an accent (Cormorant Garamond).
 */
function Wordmark() {
  const cut = SITE.name.lastIndexOf(" ")
  const first = SITE.name.slice(0, cut)
  const last = SITE.name.slice(cut + 1)
  return (
    <span class="logo-m1">
      <span class="logo-first">{first} </span>
      <span class="logo-last">
        {last.slice(0, -1)}
        <span class="logo-accent">{last.slice(-1)}</span>
      </span>
    </span>
  )
}

/** Text split into letters so each one can roll on hover (olhalazarieva.com). */
function Roll({ text, out = false }: { text: string; out?: boolean }) {
  const letters = [...text]
  const row = (hidden: boolean) => (
    <span class={hidden ? "roll-clone" : "roll-original"} aria-hidden={hidden ? "true" : undefined}>
      {letters.map((ch, i) => (
        <span style={`--i:${i}`}>{ch === " " ? " " : ch}</span>
      ))}
      {/* A drawn arrow for links to another site, rolling with the letters. */}
      {out && (
        <span class="nav-out" style={`--i:${letters.length}`}>
          <OutArrow />
        </span>
      )}
    </span>
  )
  return (
    <>
      {row(false)}
      {row(true)}
    </>
  )
}

/** Where the language switch goes: the same page in the other language if it exists, else its section, else home. */
function otherLanguageHref(
  allFiles: QuartzComponentProps["allFiles"],
  slug: string | undefined,
  to: Lang,
) {
  const base = baseSlug(slug)
  const has = (s: string) => allFiles.some((f) => f.slug === s)
  const candidate = (b: string) => (to === "es" ? `es/${b}` : b)
  if (has(candidate(base))) return urlFor(base, to)
  const section = sectionOfSlug(slug)
  if (section) {
    for (const b of [`${section.slug}/index`, section.slug]) {
      if (has(candidate(b))) return urlFor(section.slug, to)
    }
  }
  return urlFor("index", to)
}

// Closes the mobile menu after a link is followed (the page changes without a reload).
const CLOSE_ON_NAV = `if(!window.__navClose){window.__navClose=1;document.addEventListener("nav",function(){var c=document.getElementById("nav-toggle");if(c)c.checked=false})}`

/**
 * The top menu on every page of the site: logo, a row of mono uppercase links whose letters roll on
 * hover (olhalazarieva.com), and on the right the language switch and one call-to-action. The
 * writer space and the consulting space each have their own menu. On small screens it folds into
 * a full-screen menu (pure CSS, no framework).
 */
export function SectionNav({ fileData, allFiles }: QuartzComponentProps) {
  const lang = langOf(fileData.slug)
  const tt = t(lang)
  const tag = baseSlug(fileData.slug).match(/^tags\/(.+)$/)?.[1]
  // A tag page belongs to the consulting space when any page with that tag does.
  const space = tag
    ? allFiles.some(
        (f) =>
          baseSlug(f.slug).startsWith("consulting") &&
          ((f.frontmatter?.tags as string[] | undefined) ?? []).includes(decodeURIComponent(tag)),
      )
      ? "consulting"
      : "writer"
    : spaceOfSlug(fileData.slug)
  const current = sectionOfSlug(fileData.slug)
  const other: Lang = lang === "es" ? "en" : "es"
  // Sections that are still empty (e.g. Insights) stay out of the menu until they have a piece.
  // The consulting home (Profile) is reached from the "Home" tab, so it is not listed twice.
  const links = SECTIONS.filter(
    (s) =>
      s.space === space &&
      s.slug !== "consulting" &&
      s.inNav !== false &&
      (!s.hideWhenEmpty || getPieces(allFiles, s.slug, lang).length > 0),
  )
  const home = urlFor(space === "consulting" ? "consulting" : "index", lang)
  const switchTo = otherLanguageHref(allFiles, fileData.slug, other)
  const cta =
    space === "consulting"
      ? { href: LINKEDIN_URL, label: tt.linkedin }
      : { href: SUBSTACK_URL, label: tt.substack }
  return (
    <header class={`site-nav space-${space}`}>
      <script dangerouslySetInnerHTML={{ __html: CLOSE_ON_NAV }} />
      <script dangerouslySetInnerHTML={{ __html: PAGE_SCRIPTS }} />
      <input type="checkbox" id="nav-toggle" class="nav-toggle" aria-label={tt.menu} />
      <a class="nav-logo" href={home} aria-label={`${SITE.name} — ${tt.home}`}>
        {LOGO ? <img src={LOGO} alt={SITE.name} /> : <Wordmark />}
      </a>
      {space === "consulting" && <span class="nav-space">{tt.consultingTag}</span>}
      <label class="nav-burger" for="nav-toggle">
        <span class="nav-burger-open">{tt.menu}</span>
        <span class="nav-burger-close">{tt.close}</span>
      </label>
      <nav class="nav-menu" aria-label={tt.sections}>
        {/* Home: the writing home on the personal site, the profile on the consulting site. */}
        <a
          class={`nav-link${baseSlug(fileData.slug).replace(/\/index$/, "") === (space === "consulting" ? "consulting" : "index") ? " active" : ""}`}
          href={home}
        >
          <Roll text={lang === "es" ? "Inicio" : "Home"} />
        </a>
        {links.map((s) => (
          <a
            class={`nav-link${current?.slug === s.slug ? " active" : ""}`}
            href={urlFor(s.slug, lang)}
          >
            <Roll text={textOf(s, lang).title} />
          </a>
        ))}
        {/* Tlacuiloque, the collective where the visual notes now live, on its own site. */}
        {space === "writer" && (
          <a
            class="nav-link"
            href={TLACUILOQUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-router-ignore
          >
            <Roll text="Tlacuiloque" out />
          </a>
        )}
        {/* The writing site links to the consulting site, as the consulting menu links back ("Writing →"). */}
        {space === "writer" && (
          <a class="nav-link nav-to-space" href={urlFor("consulting", lang)}>
            <Roll text={`${lang === "es" ? "Consultoría" : "Consulting"} →`} />
          </a>
        )}
        <span class="nav-end">
          <SiteSearch lang={lang} />
          <a class="nav-link" href={urlFor("contact", lang)}>
            <Roll text={tt.contact} />
          </a>
          <a
            class="nav-lang"
            href={switchTo}
            lang={other}
            hreflang={other}
            title={tt.otherLanguageName}
          >
            <Roll text={tt.otherLanguage} />
          </a>
          {space === "consulting" && (
            <a class="nav-link" href={urlFor("index", lang)}>
              <Roll text={`${lang === "es" ? "Escritura" : "Writing"} →`} />
            </a>
          )}
          <a
            class="nav-cta"
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            data-router-ignore
          >
            {cta.label}
            <span class="ext" aria-hidden="true" />
          </a>
        </span>
      </nav>
    </header>
  )
}
