import { Lang } from "./i18n"

export type Stop = [id: string, label: string]

/**
 * The side menu (an index in the margin, like a ruler) of the writing home, About and the
 * consulting home: one short line and a number per section, at the right edge of wide screens. The section you are reading has the
 * longest line, with the site's green dot, and its name in italic beside it when there is room;
 * every name shows when the pointer or the keyboard reaches the menu. It is there as soon as the
 * page loads and steps aside for the footer. It has no ground of its own: each line turns light
 * over dark colours and photographs, and dark over light ones. Styles: quartz/components/styles/margin-index.scss.
 *
 * Inspired by Tlacuiloque's side menu (Riel), with lines and numbers instead of signs.
 */

// Marks the section you are in (aria-current), hides the menu near the footer, and gives each line
// the colour that contrasts with what is behind it: it looks under every line (and "Top") and, over
// a dark colour or a photograph, sets "on-dark" so that line turns light. Each name is looked under
// on its own too, as it can sit over something else than its line. The site changes pages
// without reloading, so it starts again on every "nav" event.
const INDEX_JS = `(function(){function lum(c){var m=c.match(/[\\d.]+/g);if(!m)return null;var a=m.length>3?+m[3]:1;if(a<0.4)return null;var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(+m[0])+0.7152*f(+m[1])+0.0722*f(+m[2])}function darkAt(nav,x,y){var els=document.elementsFromPoint(x,y);for(var i=0;i<els.length;i++){var el=els[i];if(nav.contains(el))continue;var t=el.tagName;if(t==="IMG"||t==="VIDEO"||t==="PICTURE")return true;var cs=getComputedStyle(el);if(cs.backgroundImage&&cs.backgroundImage!=="none"&&cs.backgroundImage.indexOf("gradient")<0)return true;var l=lum(cs.backgroundColor);if(l!==null)return l<0.4}return false}function init(){var nav=document.querySelector(".mindex");if(!nav){window.__miTick=null;return}var stops=[].slice.call(nav.querySelectorAll("a[data-to]")).map(function(a){return{a:a,el:document.getElementById(a.getAttribute("data-to"))}}).filter(function(s){return s.el});var rows=[].slice.call(nav.querySelectorAll("a"));var inline=nav.classList.contains("is-inline");nav.classList.add("is-ready");function tick(){var cur=null,h=innerHeight;for(var i=0;i<stops.length;i++){if(stops[i].el.getBoundingClientRect().top<=Math.min(h*0.25,150))cur=stops[i]}stops.forEach(function(s){if(s===cur)s.a.setAttribute("aria-current","location");else s.a.removeAttribute("aria-current")});var f=document.querySelector(".site-foot");var nearFoot=f&&f.getBoundingClientRect().top<h*0.85;nav.classList.toggle("is-shown",!nearFoot);if(inline)return;rows.forEach(function(a){var r=a.getBoundingClientRect();if(!r.width)return;a.classList.toggle("on-dark",darkAt(nav,r.right-Math.min(24,r.width/2),r.top+r.height/2));var n=a.querySelector(".mi-name");if(n){var q=n.getBoundingClientRect();if(q.width){var d=darkAt(nav,q.left+q.width/2,q.top+q.height/2);n.classList.toggle("on-dark",d);n.classList.toggle("on-light",!d)}}})}var queued=0;window.__miTick=function(){if(queued)return;queued=1;requestAnimationFrame(function(){queued=0;tick()})};tick()}if(!window.__mi){window.__mi=1;var run=function(){window.__miTick&&window.__miTick()};addEventListener("scroll",run,{passive:true});addEventListener("resize",run);document.addEventListener("nav",init)}init()})()`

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
