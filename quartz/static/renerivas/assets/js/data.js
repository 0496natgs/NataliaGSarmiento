/*
 * René Rivas: all the content of the site lives in this file.
 * To add a piece, copy one block, change its fields and save. No build step is needed.
 *
 * Text that changes with the language is written as { es: "…", en: "…" }.
 * Brand names and titles stay as they are in both languages.
 *
 * vimeo:   the number at the end of the Vimeo link (vimeo.com/1094581530 → "1094581530").
 * private: true when the Vimeo video only plays on renerivas.xyz (domain-restricted). On any other
 *          address the site shows the silent preview and a link instead of the player.
 * preview: a short silent loop in assets/video/ (name without .mp4), played on hover.
 * Items marked TODO in README.md still need René's confirmation (year, agency, his exact role…).
 */
window.RR = {
  person: {
    name: "René Rivas",
    email: "hola@renerivas.xyz",
    telegram: "https://t.me/rivasjrene",
    instagram: "https://www.instagram.com/rivasrene/",
    instagramHandle: "@rivasrene",
    vimeo: "https://vimeo.com/",
    city: { es: "Ciudad de México", en: "Mexico City" },
  },

  reels: [
    {
      id: "editor",
      vimeo: "1099814410",
      title: { es: "Edición", en: "Editing" },
      year: "2025",
      duration: "1:54",
      thumb: "assets/img/reel/editor.webp",
      ext: ".fcpxml .drp .xml",
    },
    {
      id: "motion",
      vimeo: "1097400955",
      title: { es: "Motion graphics", en: "Motion graphics" },
      year: "2025",
      duration: "1:56",
      thumb: "assets/img/reel/motion.webp",
      ext: ".aep .obj .c4d .exr",
    },
    {
      id: "camara-drone",
      vimeo: "1103347479",
      title: { es: "Cámara y drone", en: "Camera & drone" },
      year: "2025",
      duration: "1:53",
      thumb: "assets/img/reel/camara-drone.webp",
      ext: ".mov .mp4 .dng",
    },
  ],

  // Categories used by the filter on "Trabajo / Work".
  workTypes: {
    spot: { es: "Spots", en: "Commercials" },
    motion: { es: "Motion", en: "Motion" },
    doc: { es: "Documental e institucional", en: "Documentary & corporate" },
    event: { es: "Aftermovie y making of", en: "Aftermovies & making-of" },
  },

  work: [
    { client: "Mitsubishi Motors", title: "Outlander · versión México 30s", type: "spot", year: "2025", duration: "0:30", vimeo: "1094581530", preview: "mitsubishi-outlander-version-mexico-30s" },
    { client: "Calorex", title: "Spot 30s", type: "spot", year: "2025", duration: "0:30", vimeo: "1105613750", preview: "15-master-calorex-30s-16x9-30052025" },
    { client: "BanBajío", title: "Chavos", type: "spot", year: "2025", duration: "0:48", vimeo: "1058359287", preview: "banbajio-chavos" },
    { client: "Toyota Financial Services", title: "Spot", type: "spot", year: "2025", duration: "0:15", vimeo: "1058357321", preview: "toyota-financial-services" },
    { client: "Best Foods", title: "Mayonesa 20s", type: "spot", year: "2024", duration: "0:20", vimeo: "1092208784", preview: "01-wip-ml-mayonesa-best-foods-20s-16x9-30ago24-master-dc" },
    { client: "Behr", title: { es: "Cortinilla 2024", en: "Bumper 2024" }, type: "motion", year: "2024", duration: "0:13", vimeo: "1058361599", preview: "cortinilla-behr-2024" },
    { client: "Pronatura", title: { es: "Informe anual · opener", en: "Annual report · opener" }, type: "motion", year: "2025", duration: "1:20", vimeo: "1092975502", preview: "informe-pronatura-opener" },
    { client: "Odisea", title: "Aftermovie 2024", type: "event", year: "2024", duration: "1:00", vimeo: "1092973559", preview: "aftermovie-odisea-2024" },
    { client: "Oculta", title: "Supercool · Banding 4K", type: "spot", year: "2025", duration: "1:30", vimeo: "1092977102", preview: "oculta-supercool-banding-4k" },
    {
      client: "Casa Estudio Leonora Carrington",
      title: { es: "Promocional", en: "Promo film" },
      type: "doc",
      year: "2021",
      duration: "1:56",
      vimeo: "557691460",
      preview: "casa-estudio-leonora-carrington-promocional",
      role: { es: "Realización, fotografía, edición y post", en: "Direction, cinematography, editing & post" },
      credits: [
        { label: { es: "Fotogrametría", en: "Photogrammetry" }, value: "Kinomorfosis" },
        { label: { es: "Animación 3D", en: "3D animation" }, value: "Carlos Madariaga" },
      ],
    },
    { client: "Mastercard", title: "World Elite", type: "spot", year: "2022", vimeo: "732034680", private: true, preview: "mastercard-world-elite" },
    { client: "Suzuki", title: "Burgman 125", type: "spot", year: "2022", duration: "0:40", vimeo: "732029713", preview: "suzuki-burgman-125" },
    { client: "Suzuki", title: "Making of Vitara", type: "event", year: "2022", vimeo: "732031449", private: true, preview: "making-of-suzuki-vitara" },
    { client: "Seguros Atlas", title: { es: "Gastos médicos", en: "Health insurance" }, type: "spot", year: "2022", duration: "0:27", vimeo: "732033050", preview: "seguros-atlas-gastos-medicos" },
    { client: "BBVA", title: "Torre Reforma y Polanco", type: "doc", year: "2020", duration: "1:29", vimeo: "385551050", preview: "torre-reforma-y-polanco-bbva" },
    { client: "Niparajá", title: "Queremos pescar hoy y mañana también", type: "doc", year: "2019", duration: "5:31", vimeo: "325765230", preview: "niparaja-queremos-pescar-hoy-y-manana-tambien" },
    { client: "Marianela Fuentes", title: "", type: "doc", year: "2020", duration: "1:58", vimeo: "453384656", preview: "marianela-fuentes" },
    { client: "Sense Appeal", title: "Spot", type: "spot", year: "2022", vimeo: "730390237", private: true, preview: "sense-appeal" },
    { client: "Único", title: "Fresco 10s", type: "spot", year: "2022", vimeo: "732038199", private: true, preview: "unico-fresco-10s" },
    {
      client: "FIPROS",
      title: { es: "Video de servicios", en: "Services video" },
      type: "motion",
      year: "2017",
      duration: "1:34",
      vimeo: "227985207",
      preview: "motion-graphic-fipros",
      role: { es: "Motion graphics", en: "Motion graphics" },
      credits: [{ label: { es: "Producción", en: "Production" }, value: "Quatro Imagen" }],
    },
  ],

  // Personal and authorial projects. Wide 2.39:1 cards.
  personal: [
    {
      title: "Un domingo en Chapultepec",
      year: "2025",
      duration: "1:44",
      role: { es: "Edición y fotografía", en: "Editing & cinematography" },
      vimeo: "1105608789",
      thumb: "assets/img/personal/chapultepec.webp",
    },
    {
      title: "Ciudadanía Universitaria",
      by: { es: "MUCA Campus, UNAM", en: "MUCA Campus, UNAM" },
      year: "2023",
      duration: "9:51",
      role: { es: "Edición y fotografía", en: "Editing & cinematography" },
      vimeo: "823159316",
      thumb: "assets/img/personal/ciudadania-universitaria.webp",
    },
    {
      title: "Anselmo",
      by: { es: "cortometraje de Diego Zamane", en: "a short film by Diego Zamane" },
      year: "2022",
      role: { es: "Diseño de producción", en: "Production design" },
      gallery: "anselmo",
      thumb: "assets/img/anselmo/dsc2384.webp",
    },
    {
      title: "Ganar la calle",
      by: { es: "de Alfonso Díaz Tovar", en: "by Alfonso Díaz Tovar" },
      year: "2022",
      role: { es: "Fotografía aérea", en: "Aerial cinematography" },
      vimeo: "729098819",
      private: true,
      thumb: "assets/img/personal/ganar-la-calle.webp",
    },
    {
      title: "Dato sensible",
      by: { es: "de Anne Huffschmid y Alfonso Díaz Tovar", en: "by Anne Huffschmid & Alfonso Díaz Tovar" },
      year: "2022",
      role: { es: "Fotografía", en: "Cinematography" },
      vimeo: "729099745",
      private: true,
      thumb: "assets/img/personal/dato-sensible.webp",
    },
    {
      title: "Mandala urbano",
      year: "2018",
      duration: "2:52",
      role: { es: "Fotografía, edición y post", en: "Cinematography, editing & post" },
      note: {
        es: "Drone, timelapse y caleidoscopio. Presentada en la exposición Ícaro, Foto Museo Cuatro Caminos.",
        en: "Drone, timelapse and kaleidoscope. Shown in the exhibition Ícaro, Foto Museo Cuatro Caminos.",
      },
      vimeo: "288662038",
      thumb: "assets/img/personal/mandala-urbano.webp",
    },
    {
      title: "Casa Leonora Carrington",
      by: { es: "por Pablo Weisz · proyecto UAM", en: "with Pablo Weisz · UAM project" },
      year: "2019",
      duration: "3:00",
      role: { es: "Fotografía y edición", en: "Cinematography & editing" },
      vimeo: "320867421",
      thumb: "assets/img/personal/casa-leonora-carrington.webp",
    },
    {
      title: "La Línea · Trayecto",
      by: { es: "un proyecto de Francisco Mata Rosas", en: "a project by Francisco Mata Rosas" },
      year: "2015",
      duration: "15:18",
      role: { es: "Edición y postproducción", en: "Editing & post-production" },
      note: {
        es: "Pieza audiovisual de la exposición La Línea.",
        en: "Video piece for the exhibition La Línea.",
      },
      vimeo: "145234369",
      thumb: "assets/img/personal/la-linea-trayecto.webp",
    },
  ],

  // Photo galleries opened from the cards (film stills, graphic projects).
  galleries: {
    anselmo: {
      title: "Anselmo",
      images: ["dsc2384", "dsc2133", "dsc2138", "dsc2142", "dsc2144", "dsc2186", "dsc2199", "dsc2208", "dsc2215", "dsc2236", "dsc2242", "dsc2256", "dsc2285", "dsc2328", "dsc2406", "dsc2438"].map(
        (n) => ({ src: `assets/img/anselmo/${n}.webp`, sm: `assets/img/anselmo/${n}-sm.webp` }),
      ),
    },
  },

  aerial: [
    { file: "dji-0063", caption: "Torre Latinoamericana, CDMX" },
    { file: "dji-0004" },
    { file: "dji-0196-copy", caption: "Monumento a la Revolución, CDMX" },
    { file: "dji-0021" },
    { file: "dji-0140-1" },
    { file: "dji-0026" },
    { file: "dji-0007-1" },
    { file: "dji-0088-1" },
    { file: "dji-0077", caption: "Castillo de Chapultepec, CDMX" },
    { file: "dji-0615-3", caption: "Paseo de la Reforma, CDMX" },
    { file: "dji-0343-2" },
    { file: "dji-0350-copy" },
    { file: "dji-0005-3" },
    { file: "dji-003" },
    { file: "dji-0046" },
    { file: "dji-0030-3" },
    { file: "dji-0033" },
    { file: "dji-004" },
    { file: "dji-0085-1" },
    { file: "dji-0106-copy" },
    { file: "dji-0371" },
    { file: "dsc0757" },
    { file: "dsc0770" },
    { file: "dsc1328" },
  ],

  // Graphic design, grouped as projects. The first image is the cover.
  graphic: [
    {
      title: "Casa Estudio Leonora Carrington",
      kind: { es: "Identidad, señalética y difusión", en: "Identity, signage & promotion" },
      ext: ".ai .psd",
      images: ["street-metallic-sign-mockup", "01-brand-identity-mockups", "89", "street-billboard-mockup", "dcs-7558-mockup", "vertical-banner-mock-up", "rusty-vintage-banner-mock-up", "116-one-page-post-card-mockup-01"],
    },
    {
      title: "Libros UAM 2020",
      kind: { es: "Campaña y piezas para redes", en: "Campaign & social media" },
      ext: ".ai .psd",
      images: ["libros-uam-logo", "artboard-13-2", "artboard-11-2", "artboard-14-2", "artboard-14-copy", "artboard-11", "artboard-14", "miralee-de-cerca", "libros-uam-lentes", "libros-uam-vision-2020"],
    },
    {
      title: "Galería Metropolitana · 40 años",
      kind: { es: "Identidad de aniversario", en: "Anniversary identity" },
      ext: ".ai .psd",
      images: ["gm401", "faded-glass-logo-mockup", "a4-paper-mockup", "gm40-2"],
    },
    {
      title: "La Línea · Francisco Mata Rosas",
      kind: { es: "Diseño de exposición y editorial", en: "Exhibition & editorial design" },
      ext: ".ai .psd",
      images: ["001-1", "012-1", "017", "untitled-1", "linea", "lalinea-trifold"],
    },
    {
      title: "Difusión Cultural UAM",
      kind: { es: "Identidad y carteles", en: "Identity & posters" },
      ext: ".ai .psd",
      images: ["difu1", "difu5", "iphone-paper-mockup", "street-wall-mockup-poster-1", "banner1-1"],
    },
    {
      title: "Design Week México 2018",
      kind: { es: "Carteles · Casa del Tiempo", en: "Posters · Casa del Tiempo" },
      ext: ".ai .psd",
      images: ["cartel-diseno", "cartel001", "cartel002"],
    },
    {
      title: "Camaleón Marketing",
      kind: { es: "Identidad", en: "Identity" },
      ext: ".ai .psd",
      images: ["artboard-2-100", "artboard-1-100", "camaleonv2"],
    },
    {
      title: "San Güich",
      kind: { es: "Empaque", en: "Packaging" },
      ext: ".ai .psd",
      images: ["sanguichok"],
    },
  ],

  clients: ["Mitsubishi", "Mastercard", "Suzuki", "BBVA", "Toyota Financial Services", "BanBajío", "Calorex", "Behr", "Best Foods", "Seguros Atlas", "Pronatura", "Niparajá", "UNAM", "UAM"],

  tools: ["DaVinci Resolve", "Final Cut Pro", "After Effects", "Cinema 4D", "Illustrator", "Photoshop", "DJI"],
}
