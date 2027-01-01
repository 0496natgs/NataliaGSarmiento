import { Lang } from "./i18n"

export type Stop = [id: string, label: string]

/**
 * The side menu of the writing home, About and the consulting pages (home, Services, Experience).
 *
 * On wide screens it is an index in the margin, like a ruler: one short line and a number per
 * section, at the right edge. The section you are reading has the longest line, with the site's
 * green dot, and its name in italic beside it when there is room; every name shows when the pointer
 * or the keyboard reaches the menu. It has no ground of its own: each line turns light over dark
 * colours and photographs, and dark over light ones.
 *
 * Where the margin is too narrow for it (tablets, phones, short windows), it becomes a small pill at
 * the bottom of the screen that names the section you are in; a tap opens the list of sections.
 *
 * Both are there as soon as the page loads and step aside for the footer. Styles:
 * quartz/components/styles/margin-index.scss. Inspired by Tlacuiloque's side menu (Riel), with lines
 * and numbers instead of signs.
 */

// Marks the section you are in (aria-current) in the ruler and the pill (a section counts as
// reached a little below the spot where a click on the menu brings it, so it is marked at once), writes its name in the
// pill, hides both near the footer, and gives each line of the ruler the colour that contrasts with
// what is behind it: over a dark colour or a photograph it sets "on-dark" so that line turns light.
// Each name is looked under on its own too. It also closes the pill's list after a choice, a tap
// outside or Escape, and makes "Top" scroll to the top. The site changes pages without reloading,
// so it starts again on every "nav" event.
const INDEX_JS = `(function(){function lum(c){var m=c.match(/[\\d.]+/g);if(!m)return null;var a=m.length>3?+m[3]:1;if(a<0.4)return null;var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(+m[0])+0.7152*f(+m[1])+0.0722*f(+m[2])}function darkAt(nav,x,y){var els=document.elementsFromPoint(x,y);for(var i=0;i<els.length;i++){var el=els[i];if(nav.contains(el))continue;var t=el.tagName;if(t==="IMG"||t==="VIDEO"||t==="PICTURE")return true;var cs=getComputedStyle(el);if(cs.backgroundImage&&cs.backgroundImage!=="none"&&cs.backgroundImage.indexOf("gradient")<0)return true;var l=lum(cs.backgroundColor);if(l!==null)return l<0.4}return false}function init(){var nav=document.querySelector(".mindex");if(!nav){window.__miTick=null;return}var pill=document.querySelector(".mi-pill");var stops=[].slice.call(nav.querySelectorAll("a[data-to]")).map(function(a,i){var id=a.getAttribute("data-to");return{i:i,a:a,name:a.querySelector(".mi-name").textContent,el:document.getElementById(id),links:document.querySelectorAll('a[data-to="'+id+'"]')}}).filter(function(s){return s.el});var rows=[].slice.call(nav.querySelectorAll("a"));var inline=nav.classList.contains("is-inline");var num=pill&&pill.querySelector(".mi-pill-num"),name=pill&&pill.querySelector(".mi-pill-name"),first=name?name.textContent:"";nav.classList.add("is-ready");if(pill)pill.classList.add("is-ready");function tick(){var cur=null,h=innerHeight,pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;for(var i=0;i<stops.length;i++){var el=stops[i].el;if(el.getBoundingClientRect().top<=Math.min(pad+(parseFloat(getComputedStyle(el).scrollMarginTop)||0)+40,h*0.4))cur=stops[i]}stops.forEach(function(s){for(var j=0;j<s.links.length;j++){if(s===cur)s.links[j].setAttribute("aria-current","location");else s.links[j].removeAttribute("aria-current")}});if(num){num.textContent=cur?(cur.i<9?"0":"")+(cur.i+1):"";name.textContent=cur?cur.name:first}var f=document.querySelector(".site-foot");var nearFoot=!!(f&&f.getBoundingClientRect().top<h*0.85);nav.classList.toggle("is-shown",!nearFoot);if(pill){pill.classList.toggle("is-shown",!nearFoot);if(nearFoot&&pill.open)pill.open=false}if(inline||!nav.offsetWidth)return;rows.forEach(function(a){var r=a.getBoundingClientRect();if(!r.width)return;a.classList.toggle("on-dark",darkAt(nav,r.right-Math.min(24,r.width/2),r.top+r.height/2));var n=a.querySelector(".mi-name");if(n){var q=n.getBoundingClientRect();if(q.width){var d=darkAt(nav,q.left+q.width/2,q.top+q.height/2);n.classList.toggle("on-dark",d);n.classList.toggle("on-light",!d)}}})}var queued=0;window.__miTick=function(){if(queued)return;queued=1;requestAnimationFrame(function(){queued=0;tick()})};tick()}if(!window.__mi){window.__mi=1;var run=function(){window.__miTick&&window.__miTick()};addEventListener("scroll",run,{passive:true});addEventListener("resize",run);document.addEventListener("nav",init);document.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;var p=document.querySelector(".mi-pill[open]");if(t.closest(".mi-top")){e.preventDefault();if(p)p.open=false;scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return}if(p&&(t.closest("a[data-to]")||!p.contains(t)))p.open=false});document.addEventListener("keydown",function(e){var p=document.querySelector(".mi-pill[open]");if(e.key==="Escape"&&p){p.open=false;p.querySelector("summary").focus()}})}init()})()`

const TEXT = {
  en: { label: "On this page", top: "Top", open: "Sections of this page" },
  es: { label: "En esta página", top: "Arriba", open: "Secciones de esta página" },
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
  const num = (i: number) => String(i + 1).padStart(2, "0")
  const kind = `${consulting ? " is-consulting" : ""}${inline ? " is-inline" : ""}`
  const Up = () => (
    <svg class="mi-up" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" />
    </svg>
  )
  return (
    <>
      <nav class={`mindex${kind}`} aria-label={tt.label}>
        <ol>
          {stops.map(([id, label], i) => (
            <li>
              <a href={`#${id}`} data-to={id}>
                <span class="mi-num" aria-hidden="true">
                  {num(i)}
                </span>
                <span class="mi-tick" aria-hidden="true" />
                <span class="mi-name">{label}</span>
              </a>
            </li>
          ))}
        </ol>
        <a class="mi-top" href="#top">
          <Up />
          {tt.top}
        </a>
      </nav>
      {/* The same list, as a pill at the bottom of narrow screens. */}
      <details class={`mi-pill${kind}`}>
        <summary aria-label={tt.open}>
          <span class="mi-pill-num" aria-hidden="true" />
          <span class="mi-pill-name">{tt.label}</span>
          <span class="mi-pill-of" aria-hidden="true">
            /{String(stops.length).padStart(2, "0")}
          </span>
          <svg class="mi-pill-chev" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 7.5L6 4l3.5 3.5" />
          </svg>
        </summary>
        <nav aria-label={tt.label}>
          <ol>
            {stops.map(([id, label], i) => (
              <li>
                <a href={`#${id}`} data-to={id}>
                  <span class="mi-num" aria-hidden="true">
                    {num(i)}
                  </span>
                  <span class="mi-name">{label}</span>
                </a>
              </li>
            ))}
          </ol>
          <a class="mi-top" href="#top">
            <Up />
            {tt.top}
          </a>
        </nav>
      </details>
      <script dangerouslySetInnerHTML={{ __html: INDEX_JS }} />
    </>
  )
}
