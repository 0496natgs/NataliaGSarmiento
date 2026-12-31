import { Lang } from "./i18n"

export type Stop = [id: string, label: string]

/**
 * The side menu (an index in the margin, like a ruler) of the writing home, About and the
 * consulting home: one short line and a number per section, at the right edge of wide screens. The section you are reading has the
 * longest line, with the site's green dot, and its name in italic beside it when there is room;
 * every name shows when the pointer or the keyboard reaches the menu. It is there as soon as the
 * page loads, on a pale ground so it reads over photographs, and steps aside for the footer. Styles: quartz/components/styles/margin-index.scss.
 *
 * Inspired by Tlacuiloque's side menu (Riel), with lines and numbers instead of signs.
 */

// Marks the section you are in (aria-current) and hides the menu near the footer. The
// site changes pages without reloading, so it starts again on every "nav" event.
const INDEX_JS = `(function(){function init(){var nav=document.querySelector(".mindex");if(!nav){window.__miTick=null;return}var stops=[].slice.call(nav.querySelectorAll("a[data-to]")).map(function(a){return{a:a,el:document.getElementById(a.getAttribute("data-to"))}}).filter(function(s){return s.el});nav.classList.add("is-ready");function tick(){var cur=null,h=innerHeight;for(var i=0;i<stops.length;i++){if(stops[i].el.getBoundingClientRect().top<=Math.min(h*0.25,150))cur=stops[i]}stops.forEach(function(s){if(s===cur)s.a.setAttribute("aria-current","location");else s.a.removeAttribute("aria-current")});var f=document.querySelector(".site-foot");var nearFoot=f&&f.getBoundingClientRect().top<h*0.85;nav.classList.toggle("is-shown",!nearFoot)}window.__miTick=tick;tick()}if(!window.__mi){window.__mi=1;var run=function(){window.__miTick&&window.__miTick()};addEventListener("scroll",run,{passive:true});addEventListener("resize",run);document.addEventListener("nav",init)}init()})()`

const TEXT = {
  en: { label: "On this page", top: "Top" },
  es: { label: "En esta página", top: "Arriba" },
}

export function MarginIndex({
  stops,
  lang,
  consulting = false,
  inline = false,
}: {
  stops: Stop[]
  lang: Lang
  consulting?: boolean
  /** In a page's right column (About) instead of fixed at the edge of the window. */
  inline?: boolean
}) {
  const tt = TEXT[lang]
  if (stops.length < 2) return null
  return (
    <nav
      class={`mindex${consulting ? " is-consulting" : ""}${inline ? " is-inline" : ""}`}
      aria-label={tt.label}
    >
      <ol>
        {stops.map(([id, label], i) => (
          <li>
            <a href={`#${id}`} data-to={id}>
              <span class="mi-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span class="mi-tick" aria-hidden="true" />
              <span class="mi-name">{label}</span>
            </a>
          </li>
        ))}
      </ol>
      <a class="mi-top" href="#top">
        ↑ {tt.top}
      </a>
      <script dangerouslySetInnerHTML={{ __html: INDEX_JS }} />
    </nav>
  )
}
