/**
 * Copied from the Tlacuiloque site (0496natgs/Tlacuiloque, quartz/components/tlacuiloque), where it
 * leads the home page. Its styles are in quartz/components/styles/tlacuilo.scss.
 *
 * El escriba de la portada: la misma figura del logo, en formas planas y sin contorno.
 *
 * Al llegar se arma pieza por pieza y luego escribe sin parar: el brazo tiene hombro, codo y muñeca,
 * y `poses` calcula sus giros para que la punta del pincel caiga sobre cada glifo mientras se traza.
 * Mismas coordenadas que trazos.ts. Las animaciones están en tlacuiloque.scss («El escriba»).
 */
type P = [x: number, y: number]
const RAD = Math.PI / 180

// ── La tabla y lo que se escribe en ella (coordenadas antes de inclinarla) ──
const TABLA = { centro: [190, 476] as P, giro: 18 }
const GLIFOS: { d: string; de: P; a: P; claro?: boolean }[] = [
  { d: "M94 461V440H116V461", de: [94, 461], a: [116, 461] },
  { d: "M140 440H164M140 461H164", de: [140, 440], a: [164, 461] },
  { d: "M188 440H210V461", de: [188, 440], a: [210, 461], claro: true },
  { d: "M94 489V511", de: [94, 489], a: [94, 511], claro: true },
  { d: "M116 511V489H138V511", de: [116, 511], a: [138, 511] },
  { d: "M160 489H186M173 489V511", de: [160, 489], a: [173, 511] },
  { d: "M208 489V511H228", de: [208, 489], a: [228, 511] },
]
const enPagina = ([x, y]: P): P => {
  const [cx, cy] = TABLA.centro
  const [c, s] = [Math.cos(TABLA.giro * RAD), Math.sin(TABLA.giro * RAD)]
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]
}

// ── El brazo que pinta ──
const HOMBRO: P = [520, 335]
const CODO: P = [392, 440]
const MANO: P = [258, 358]
const PINCEL = { largo: 94, inclina: 36 }
const resta = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]]
const largo = (v: P) => Math.hypot(...v)
const angulo = (v: P) => Math.atan2(v[1], v[0]) / RAD

/** Giros de hombro, codo y muñeca para que la punta toque `punta` con el pincel inclinado `inclina`. */
const alcanzar = (punta: P, inclina: number) => {
  const mano: P = [
    punta[0] + PINCEL.largo * Math.sin(inclina * RAD),
    punta[1] - PINCEL.largo * Math.cos(inclina * RAD),
  ]
  const [l1, l2] = [largo(resta(CODO, HOMBRO)), largo(resta(MANO, CODO))]
  const v = resta(mano, HOMBRO)
  const d = Math.min(largo(v), l1 + l2 - 1)
  const abre = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) / RAD
  const a1 = (angulo(v) + 360) % 360 // hacia la izquierda, cerca de 180
  const brazo = a1 - abre
  const codo: P = [HOMBRO[0] + l1 * Math.cos(brazo * RAD), HOMBRO[1] + l1 * Math.sin(brazo * RAD)]
  const m: P = [HOMBRO[0] + d * Math.cos(a1 * RAD), HOMBRO[1] + d * Math.sin(a1 * RAD)]
  const hombro = brazo - ((angulo(resta(CODO, HOMBRO)) + 360) % 360)
  const ante = ((angulo(resta(m, codo)) + 360) % 360) - ((angulo(resta(MANO, CODO)) + 360) % 360)
  return { hombro, codo: ante - hombro, mano: inclina - PINCEL.inclina - ante }
}

/** Cada glifo ocupa una décima del ciclo: siete para escribir y tres para descansar. */
const poses = () => {
  const cuadros: [number, ReturnType<typeof alcanzar>][] = []
  const inclina = (x: number) => 36 + Math.max(0, (215 - x) / 6.5)
  GLIFOS.forEach((g, i) => {
    const [de, a] = [enPagina(g.de), enPagina(g.a)]
    cuadros.push([i * 10, alcanzar(de, inclina(de[0]))], [i * 10 + 7, alcanzar(a, inclina(a[0]))])
  })
  const descanso = alcanzar([236, 398], 30)
  cuadros.push([75, descanso], [94, descanso], [100, cuadros[0][1]])
  return (["hombro", "codo", "mano"] as const)
    .map(
      (j) =>
        `@keyframes esc-${j}{${cuadros.map(([t, p]) => `${t}%{transform:rotate(${p[j].toFixed(2)}deg)}`).join("")}}`,
    )
    .join("")
}

export const EscribaMinimo = ({ label }: { label: string }) => (
  <svg class="escriba" viewBox="22 8 624 715.5" role="img" aria-label={label}>
    <style dangerouslySetInnerHTML={{ __html: poses() }} />
    <path class="e-pieza e-tubo e-piel" style="--n:1" d="M520 612L292 556L176 690H122" />
    <path
      class="e-pieza e-jade"
      style="--n:0"
      d="M424 536H622C632 572 640 606 636 634C628 688 580 718 520 718H298A38 38 0 0 1 298 642H372C408 642 420 604 424 536Z"
    />
    <g class="e-pieza e-tabla" style="--n:5">
      <g transform="rotate(18 190 476)">
        <rect class="e-jade" x="66" y="414" width="252" height="124" rx="10" />
        {GLIFOS.map((g, i) => (
          <path
            class={`e-glifo ${g.claro ? "e-glifo-claro" : ""}`}
            style={`--i:${i}`}
            pathLength={1}
            d={g.d}
          />
        ))}
      </g>
    </g>
    <g class="e-pieza" style="--n:4">
      <g class="e-hombro">
        <path class="e-tubo e-manga-2" d="M520 335L392 440" />
        <g class="e-codo">
          <path class="e-tubo e-manga-2" d="M392 440L282 372.700" />
          <g class="e-mano">
            <g transform="translate(258 358) rotate(36)">
              <path class="e-tinta" d="M-4.500 -92a4.500 4.500 0 0 1 9 0V44H-4.500Z" />
              <path class="e-tinta" d="M-9 42H9C16 60 8 78 0 94C-8 78 -16 60 -9 42Z" />
            </g>
            <circle class="e-ocre" cx="258" cy="358" r="31" />
          </g>
        </g>
      </g>
    </g>
    <path
      class="e-pieza e-terracota"
      style="--n:2"
      d="M512 280C452 306 420 400 412 538Q411 552 424 552H614Q627 552 626 538C620 450 606 330 566 280Z"
    />
    <g class="e-pieza" style="--n:3">
      <path class="e-corte" d="M540 384V496H350" />
      <path class="e-tubo e-piel e-mano-2" d="M356 496H324" />
      <path class="e-tubo e-manga" d="M540 356V496H376" />
    </g>
    <g class="e-pieza" style="--n:6">
      <g class="e-cabeza">
        <path
          class="e-ocre"
          d="M396 140L371 224Q368 233 378 233H389Q396 233 396.500 240C398 264 404 280 426 280H450Q458 280 460 288L466 308C480 320 520 308 530 288L520 140Z"
        />
        <path class="e-ojo" d="M409 193Q420 203 432 194" />
        <path
          class="e-tinta"
          d="M462 140H556C574 190 588 236 594 276Q595 288 584 288H514Q506 288 504 279C496 236 482 186 462 150Z"
        />
        <circle class="e-orejera" cx="496" cy="216" r="27" />
        <path class="e-pluma e-p1" style="--n:0" d="M406 114V36H446" />
        <path class="e-pluma e-p2" style="--n:1" d="M470 114V30H532" />
        <path class="e-pluma e-p3" style="--n:2" d="M524 114L560 66H616" />
        <path class="e-pluma e-p4" style="--n:3" d="M552 126H590V186H622" />
        <rect class="e-terracota" x="378" y="104" width="190" height="44" rx="3" />
      </g>
    </g>
  </svg>
)
