import { PageFrame, PageFrameProps } from "./types"
import { DefaultFrame } from "./DefaultFrame"
import { Landing } from "../socratica/Landing"
import { cardForSlug } from "../socratica/Cards"
import landingStyle from "../styles/landing.scss"
import sectionsStyle from "../styles/sections.scss"
import siteStyle from "../styles/site.scss"
import materiaStyle from "../styles/materia.scss"
import tlacuiloStyle from "../styles/tlacuilo.scss"
import marginIndexStyle from "../styles/margin-index.scss"
import { SectionNav } from "../sections/SectionNav"
import { renderSection } from "../sections/SectionLayouts"
import { SITE_MARQUEE, isSectionSlug, sectionOfSlug, textOf } from "../sections/sectionsConfig"
import { baseSlug, langOf } from "../sections/i18n"
import { SiteFooter } from "../sections/SiteFooter"
import { MARQUEE_PHRASES } from "../socratica/siteContent"

// Fonts. Writing site (F2): Cormorant Garamond for titles and the logo, EB Garamond for reading and
// the menu, Jost for labels and dates (sentence case). Consulting site (F3): Spectral Light for titles,
// Hanken Grotesk for text and UI. Spectral is loaded at 300 only, so every title there is light.
// The files are served from quartz/static/fonts and listed in quartz/styles/fonts.scss.

const slug = (props: { componentData: { fileData: { slug?: string } } }) =>
  props.componentData.fileData.slug

const isLanding = (slugValue?: string) => baseSlug(slugValue) === "index"
/** Pages that belong to this site (landing, sections, their Spanish twins), as opposed to the Socratica guide. */
const isTagPage = (slugValue?: string) => baseSlug(slugValue).startsWith("tags/")
const isSitePage = (slugValue?: string) =>
  isLanding(slugValue) || isSectionSlug(slugValue) || isTagPage(slugValue)

/**
 * Socratica-style frame: a scrolling marquee above the page, a card-grid
 * landing page at `/`, and an issue "card" under the site title (desktop)
 * or above the article title (mobile). Everything else is the default layout.
 */
export const SocraticaFrame: PageFrame = {
  name: "socratica",
  css: landingStyle + sectionsStyle + siteStyle + materiaStyle + tlacuiloStyle + marginIndexStyle,
  prelude: (props) => (
    <>
      {/*
        The explorer plugin calls scrollIntoView() on the active item at first load when it has no
        saved scroll position, which scrolls the whole page down. Seeding its key avoids that.
      */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("explorerScrollTop")===null)sessionStorage.setItem("explorerScrollTop","0")}catch(e){}`,
        }}
      />
      {isSitePage(slug(props)) && <SectionNav {...props.componentData} />}
    </>
  ),
  render(props: PageFrameProps) {
    const { componentData, left } = props
    const slug = componentData.fileData.slug
    if (isLanding(slug)) {
      return (
        <>
          <Landing
            componentData={componentData}
            graph={props.right.find((c) => c.name === "Graph")}
          />
          <SiteFooter slug={slug} />
        </>
      )
    }
    // The site's own pages end with its footer (SiteFooter), in place of the theme's credit line.
    if (isSectionSlug(slug)) {
      return (
        <>
          {renderSection({ ...props, footer: [] })}
          <SiteFooter slug={slug} />
        </>
      )
    }

    // Tag pages (the chips on every project): the site menu, without the guide's sidebar.
    if (isTagPage(slug)) {
      return (
        <>
          {DefaultFrame.render({ ...props, left: [], right: [], footer: [] })}
          <SiteFooter slug={slug} />
        </>
      )
    }

    const card = cardForSlug(slug)
    // Put the card right after the page title (first left-sidebar component).
    const [pageTitle, ...restLeft] = left
    return DefaultFrame.render({
      ...props,
      left: [
        ...(pageTitle ? [pageTitle] : []),
        ...(card ? [() => <div class="header-card desktop-only">{card}</div>] : []),
        ...restLeft,
      ],
      beforeBody: [
        ...(card ? [() => <div class="header-card mobile-only">{card}</div>] : []),
        ...props.beforeBody,
      ],
    })
  },
}
