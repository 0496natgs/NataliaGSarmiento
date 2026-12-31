import { Lang } from "../i18n"
import { TLACUILOQUE_URL } from "../sectionsConfig"
import { EscribaMinimo } from "./EscribaMinimo"
import { Icono, NombreIcono } from "./Icono"

/**
 * The Tlacuiloque block on the writing home, where the Visual notes row used to be: a few words on
 * the collective and its scribe (the figure of its logo), who builds himself piece by piece and then
 * paints glyphs without stopping, with twelve moving signs around him. Both come from tlacuiloque.com.
 * The pause button stops every movement; "reduce motion" in the visitor's settings never starts it.
 * Its two buttons are small pills with a sign each (the brush, the letter) whose lines draw themselves
 * again under the pointer, as on tlacuiloque.com.
 */

type Tile = [NombreIcono, "terracota" | "ocre" | "jade" | "tinta"]

// The same twelve signs, in the same order, as on the Tlacuiloque home page.
const TILES: Tile[] = [
  ["conferencia", "terracota"],
  ["escuchar", "ocre"],
  ["virtual", "tinta"],
  ["reunion", "jade"],
  ["memoria", "jade"],
  ["taller", "ocre"],
  ["claridad", "tinta"],
  ["accion", "terracota"],
  ["presencial", "ocre"],
  ["pensar", "terracota"],
  ["registrar", "jade"],
  ["proceso", "tinta"],
]

const TEXT = {
  en: {
    kicker: "Visual notes",
    lead: "My visual notes now live with Tlacuiloque, the collective of visual scribes I draw with. We turn talks, meetings and conversations into graphic memory, live, while the conversation happens.",
    visit: "Visit tlacuiloque.com",
    event: "Document your event",
    scribe: "A seated scribe painting glyphs",
    pause: "Pause the animation",
  },
  es: {
    kicker: "Notas visuales",
    lead: "Mis notas visuales ahora viven en Tlacuiloque, el colectivo de escribas visuales con el que dibujo. Convertimos charlas, reuniones y conversaciones en memoria gráfica, en vivo, mientras la conversación sucede.",
    visit: "Visita tlacuiloque.com",
    event: "Documenta tu evento",
    scribe: "Escriba sentado que pinta glifos",
    pause: "Pausar la animación",
  },
}

// One listener for every page: the site changes pages without reloading.
const PAUSE_JS = `if(!window.__tlPause){window.__tlPause=1;document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".tl-block .pausar");if(!b)return;var q=b.closest(".tl-block").classList.toggle("quieto");b.setAttribute("aria-pressed",String(q))})}`

export function TlacuiloqueBlock({ lang }: { lang: Lang }) {
  const tt = TEXT[lang]
  const site = TLACUILOQUE_URL.replace(/\/+$/, "")
  const out = { target: "_blank", rel: "noopener noreferrer", "data-router-ignore": true }
  return (
    <section class="tl-block" id="tlacuiloque" aria-labelledby="tl-block-title">
      <script dangerouslySetInnerHTML={{ __html: PAUSE_JS }} />
      <div class="tl-text">
        <p class="tl-kicker">{tt.kicker}</p>
        <h2 id="tl-block-title" class="tl-title">
          Tlacuiloque
        </h2>
        <p class="tl-lead">{tt.lead}</p>
        <p class="tl-actions">
          <a class="tl-btn" href={`${site}/`} {...out}>
            <Icono n="registrar" />
            {tt.visit}
          </a>
          <a class="tl-btn is-line" href={`${site}/contacto?para=evento`} {...out}>
            <Icono n="carta" />
            {tt.event}
          </a>
        </p>
      </div>
      <div class="corro-marco">
        <a class="corro vivo" href={`${site}/`} {...out} aria-label={tt.visit} id="tl-corro">
          <span class="corro-escriba">
            <EscribaMinimo label={tt.scribe} />
          </span>
          {TILES.map(([n, c], i) => (
            <span class={`loseta-${c}`} style={`--i:${i}`} aria-hidden="true">
              <Icono n={n} />
            </span>
          ))}
        </a>
        <button type="button" class="pausar" aria-controls="tl-corro" aria-pressed="false">
          <Icono n="pausa" />
          <Icono n="seguir" />
          <span class="sr-only">{tt.pause}</span>
        </button>
      </div>
    </section>
  )
}
