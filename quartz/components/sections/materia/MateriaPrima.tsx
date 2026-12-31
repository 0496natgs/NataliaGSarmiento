import { Lang } from "../i18n"
import { MATERIA_PRIMA, SUBSTACK_URL } from "../sectionsConfig"
import tezontle from "./tezontle.json"

/**
 * Materia Prima on the writing home, with its identity (Tezontle, December 2026): a compact band with
 * the stone of the logo, the name and its four sections, on the newsletter's own paper.
 *
 * Movement (styles in quartz/components/styles/materia.scss), only when the visitor allows it: when
 * the band first comes into view the stone settles and its pores open one by one, like gas leaving
 * lava as it cools. A section lifts a little only under the pointer (or the keyboard), and a thin
 * Óxido line draws under its name.
 */

const TEXT = {
  en: {
    kicker: "My newsletter on Substack",
    subscribe: "Subscribe on Substack",
    read: "Read Materia Prima",
    sections: "Its sections",
    logo: "Materia Prima: a black volcanic stone full of pores",
  },
  es: {
    kicker: "Mi boletín en Substack",
    subscribe: "Suscríbete en Substack",
    read: "Leer Materia Prima",
    sections: "Sus secciones",
    logo: "Materia Prima: una piedra volcánica negra llena de poros",
  },
}

// Starts the movement when the block comes into view, once per page. The site changes pages without
// reloading, so it listens for "nav" (each new page) as well as running now.
const ARRIVE_JS = `(function(){if(window.__mpArrive)return window.__mpArrive();var still=matchMedia("(prefers-reduced-motion: reduce)");function arm(){if(still.matches||!window.IntersectionObserver)return;document.querySelectorAll(".mp:not(.is-in):not(.mp-wait)").forEach(function(el){el.classList.add("mp-wait");var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.disconnect();el.classList.remove("mp-wait");el.classList.add("is-in")})},{rootMargin:"0px 0px -25% 0px"});o.observe(el)})}window.__mpArrive=arm;document.addEventListener("nav",arm);arm()})()`

// Substack's mark, in its own orange: its top bar, middle bar and ribbon, so the ribbon can drop a
// little on hover.
const SubstackMark = () => (
  <svg class="mp-ss" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.54 0H1.46v2.84h21.08z" />
    <path d="M22.54 8.24H1.46V5.41h21.08z" />
    <path class="mp-ss-flag" d="M1.46 10.81V24L12 18.11 22.54 24V10.81z" />
  </svg>
)

// A small arrow for "leaves this site".
const Out = () => (
  <svg class="mp-out" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 9L9 3M4 3h5v5" />
  </svg>
)

const out = { target: "_blank", rel: "noopener noreferrer", "data-router-ignore": true }

export function MateriaPrima({ lang }: { lang: Lang }) {
  const tt = TEXT[lang]
  const mp = MATERIA_PRIMA
  const base = SUBSTACK_URL.replace(/\/+$/, "")
  const { paper, ink, oxide } = mp.colors
  return (
    <section
      class="mp"
      id="materia-prima"
      aria-labelledby="mp-title"
      style={`--mp-paper:${paper};--mp-ink:${ink};--mp-oxide:${oxide}`}
    >
      <div class="mp-head">
        <a class="mp-logo" href={`${base}/`} {...out} aria-label={`${mp.name}: ${tt.read}`}>
          <svg viewBox={tezontle.viewBox} role="img" aria-label={tt.logo}>
            <path class="mp-rock" d={tezontle.rock} />
            {tezontle.pores.map((d, i) => (
              <path class="mp-pore" style={`--i:${i}`} d={d} />
            ))}
          </svg>
        </a>
        <div class="mp-intro">
          <p class="mp-kicker">{tt.kicker}</p>
          <h2 id="mp-title" class="mp-name">
            {mp.name}
          </h2>
          <p class="mp-tagline" lang="es">
            {mp.tagline}
          </p>
          {lang === "en" && <p class="mp-gloss">{mp.tagline_en}</p>}
          <p class="mp-actions">
            <a class="mp-btn" href={`${base}/subscribe`} {...out}>
              <SubstackMark />
              {tt.subscribe}
            </a>
            <a class="mp-btn is-line" href={`${base}/`} {...out}>
              {tt.read}
              <Out />
            </a>
          </p>
        </div>
      </div>

      <div class="mp-sections-wrap">
        <h3 class="mp-sections-title">{tt.sections}</h3>
        <ul class="mp-sections">
          {mp.sections.map((s, i) => (
            <li style={`--i:${i}`}>
              <a
                class="mp-section"
                href={`${base}/s/${s.slug}`}
                title={lang === "es" ? s.blurb_es : s.blurb}
                {...out}
              >
                <span class={`mp-tile mp-${s.slug}`} style={`background-color:${s.ground}`}>
                  <img src={`/static/materia-prima/${s.slug}.svg`} alt="" loading="lazy" />
                </span>
                <span class="mp-section-name">
                  {s.name}
                  <span class="ext" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <script dangerouslySetInnerHTML={{ __html: ARRIVE_JS }} />
    </section>
  )
}
