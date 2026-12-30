// Copied from the Tlacuiloque site (0496natgs/Tlacuiloque, quartz/components/tlacuiloque/Icono.tsx).
/**
 * Iconos propios, con la línea redonda del logo y signos de los códices: las huellas (el
 * camino), el libro plegado, la casa. Retícula de 64.
 * `a` son las zonas de color (toman --acento), `l` las líneas y `s` los puntos y zonas de tinta.
 * Un trazo puede llevar su movimiento: ["M…", "onda"]. Solo se mueven dentro de un elemento con la
 * clase `vivo` (ver «Iconos que se mueven» en tlacuiloque.scss).
 */
type Trazo = string | [d: string, movimiento: string]
interface Dibujo {
  a?: Trazo[]
  l: Trazo[]
  s?: Trazo[]
}
const punto = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const huella = (x: number, y: number) => ({
  planta: `M${x} ${y}c-6 0-8-7-6-13c1-6 11-6 12 0c2 6 0 13-6 13Z`,
  dedos: [-7, -2.6, 2, 6.6].map((d, i) => punto(x + d, y - 21 + [3, 0, 0, 2.6][i], 1.9)),
})
const h1 = huella(20, 58)
const h2 = huella(44, 38)
const con = (m: string, ...ds: string[]): Trazo[] => ds.map((d) => [d, m])

const DIBUJOS = {
  escuchar: {
    a: [
      "M22 47C15 40 13 31 16 24C20 14 32 11 40 17C48 23 47 34 40 39C35 43 37 49 32 52C28 54 24 52 22 47Z",
    ],
    l: [
      "M22 47C15 40 13 31 16 24C20 14 32 11 40 17C48 23 47 34 40 39C35 43 37 49 32 52C28 54 24 52 22 47",
      "M24 30C24 23 34 22 35 28C36 33 29 34 30 40",
      ["M51 15C55 20 56 27 54 33", "onda1"],
      ["M57.5 9.5C64 17.5 65 30 61 39", "onda2"],
    ],
  },
  pensar: {
    a: ["M9 11H55V43H32L20 56V43H9Z"],
    l: ["M9 11H55V43H32L20 56V43H9Z"],
    s: [
      [punto(21, 27, 3.6), "punto1"],
      [punto(32, 27, 3.6), "punto2"],
      [punto(43, 27, 3.6), "punto3"],
    ],
  },
  registrar: {
    a: ["M8 56H56V46H8Z"],
    l: [
      ["M54 8L36 28", "pincel"],
      ["M8 56H56", "renglon"],
    ],
    s: [
      ["M31 25C39 27 41 34 36 39C31 45 22 46 14 47C19 43 18 38 20 33C22 28 26 24 31 25Z", "pincel"],
    ],
  },
  conferencia: {
    a: ["M8 34H28L31 26H12Z", "M12 34H26V54H12Z"],
    l: [
      "M8 34H28L31 26H12Z",
      "M12 34V54H26V34",
      ["M39 14C44 20 44 29 39 35", "onda1"],
      ["M48 7C57 17 57 32 48 42", "onda2"],
      "M19 18V26",
    ],
    s: [[punto(19, 13, 5), "asentir"]],
  },
  taller: {
    a: con("lapiz", "M12 52L16 38L42 12L52 22L26 48Z"),
    l: [
      ...con("lapiz", "M12 52L16 38L42 12L52 22L26 48Z", "M35 19L45 29", "M16 38L26 48"),
      ["M14 57H54", "trazo"],
    ],
    s: con("lapiz", "M12 52L14 45L19 50Z"),
  },
  reunion: {
    a: [punto(32, 32, 13)],
    l: [punto(32, 32, 13), ["M27 32H37", "asentir"]],
    s: con("giro", punto(32, 9, 5), punto(55, 32, 5), punto(32, 55, 5), punto(9, 32, 5)),
  },
  proceso: {
    a: [punto(12, 48, 7), punto(52, 16, 7)],
    l: [punto(12, 48, 7), punto(52, 16, 7), "M19 48C36 48 28 32 32 32C36 32 28 16 45 16"],
    s: [[punto(32, 32, 5), "camino"]],
  },
  memoria: {
    a: con("fuelle", "M8 20L20 12V44L8 52Z", "M32 20L44 12V44L32 52Z"),
    l: con(
      "fuelle",
      "M8 20L20 12L32 20L44 12L56 20V52L44 44L32 52L20 44L8 52Z",
      "M20 12V44M32 20V52M44 12V44",
    ),
  },
  claridad: {
    a: ["M5 36C16 20 48 20 59 36C48 52 16 52 5 36Z"],
    l: ["M5 36C16 20 48 20 59 36C48 52 16 52 5 36Z", ["M32 8V15M13 13L17 19M51 13L47 19", "rayos"]],
    s: [[punto(32, 36, 8), "mirar"]],
  },
  accion: {
    a: [
      [h1.planta, "paso1"],
      [h2.planta, "paso2"],
    ],
    l: [
      [h1.planta, "paso1"],
      [h2.planta, "paso2"],
    ],
    s: [...con("paso1", ...h1.dedos), ...con("paso2", ...h2.dedos)],
  },
  presencial: {
    a: ["M12 26H52V54H12Z"],
    l: [
      "M12 54V26H7V14H57V26H52V54",
      "M12 26H52",
      "M7 54H57",
      "M24 54V37H40V54",
      ["M40 37V54", "puerta"],
    ],
  },
  virtual: {
    a: ["M8 11H56V43H8Z"],
    l: ["M8 11H56V43H8Z", "M32 43V54M21 54H43", "M22 43C22 34 26 31 32 31S42 34 42 43"],
    s: [[punto(32, 23, 5), "asentir"]],
  },
  hibrido: {
    a: ["M26 26H40V40H26Z"],
    l: ["M8 8H40V40H8Z", "M26 26H56V56H26Z"],
    s: [punto(18, 18, 3.5), punto(47, 47, 3.5)],
  },
  carta: { a: ["M7 14H57V50H7Z"], l: ["M7 14H57V50H7Z", "M8 16L32 35L56 16"] },
  lupa: {
    a: ["M27 10a17 17 0 1 0 0 34a17 17 0 1 0 0-34Z"],
    l: ["M27 10a17 17 0 1 0 0 34a17 17 0 1 0 0-34Z", "M40 40L55 55"],
  },
  flecha: { l: ["M8 32H54M38 16L55 32L38 48"] },
  indice: { l: ["M10 10H28V28H10ZM36 10H54V28H36ZM10 36H28V54H10ZM36 36H54V54H36Z"] },
  pantalla: { l: ["M10 24V10H24M40 10H54V24M54 40V54H40M24 54H10V40"] },
  pausa: { l: ["M22 14V50M42 14V50"] },
  seguir: { l: ["M20 12L50 32L20 52Z"] },
} satisfies Record<string, Dibujo>

export type NombreIcono = keyof typeof DIBUJOS

export function Icono({ n, clase = "" }: { n: NombreIcono; clase?: string }) {
  const d: Dibujo = DIBUJOS[n]
  const trazos = (ts: Trazo[] | undefined, c: string, largo?: number) =>
    ts?.map((t) => {
      const [p, m] = typeof t === "string" ? [t] : t
      return <path class={m ? `${c} mv-${m}` : c} d={p} pathLength={largo} />
    })
  return (
    <svg class={`icono ${clase}`} viewBox="0 0 64 64" aria-hidden="true">
      {trazos(d.a, "ic-a")}
      {trazos(d.l, "ic-l", 1)}
      {trazos(d.s, "ic-s")}
    </svg>
  )
}

/** Qué icono le toca a cada punto de una lista, por su primera palabra. */
const POR_PALABRA: [RegExp, NombreIcono][] = [
  [/^escuch/i, "escuchar"],
  [/^pens/i, "pensar"],
  [/^registr/i, "registrar"],
  [/^conferenc|^charla/i, "conferencia"],
  [/^taller/i, "taller"],
  [/^reuni/i, "reunion"],
  [/^proceso/i, "proceso"],
  [/^memoria/i, "memoria"],
  [/^claridad/i, "claridad"],
  [/^acci/i, "accion"],
  [/^presencial/i, "presencial"],
  [/^virtual/i, "virtual"],
  [/^h[ií]brid/i, "hibrido"],
  [/^estudiant/i, "memoria"],
  [/^docent/i, "conferencia"],
  [/^equipo/i, "reunion"],
  [/^profesion/i, "pensar"],
  [/lucha/i, "accion"],
  [/procesos/i, "proceso"],
  [/eventos/i, "conferencia"],
  [/investigaci/i, "lupa"],
]
export const iconoPara = (t: string): NombreIcono =>
  POR_PALABRA.find(([re]) => re.test(t.trim()))?.[1] ?? "memoria"
