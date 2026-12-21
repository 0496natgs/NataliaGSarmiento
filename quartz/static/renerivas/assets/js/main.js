/* René Rivas: site behaviour. Content lives in data.js; interface text lives in STRINGS below. */
;(() => {
  const D = window.RR
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
  const canHover = matchMedia("(hover: hover)").matches
  // Domain-restricted Vimeo videos only play on René's own domain.
  const onOwnDomain = /(^|\.)renerivas\.xyz$/.test(location.hostname)

  const STRINGS = {
    es: {
      skip: "Ir al contenido",
      previewRibbon: "Vista previa del nuevo sitio de René Rivas. Algunos videos privados solo se reproducen en renerivas.xyz.",
      menu: "Menú",
      navWork: "Trabajo",
      navPersonal: "Personal",
      navAerial: "Aéreo",
      navGraphic: "Gráfico",
      navAbout: "Sobre mí",
      navContact: "Contacto",
      available: "Disponible para proyectos freelance",
      heroRoles: "Edición, postproducción, motion, cámara\u00a0y\u00a0drone.",
      heroLede: "Doy forma a spots, documentales y piezas de autor, desde el rodaje aéreo hasta el último fotograma de color y animación.",
      watchReel: "Ver reel 2025",
      letsTalk: "Platiquemos",
      clientsLabel: "Trabajos para",
      reelNote: "Tres reels, uno por oficio. Menos de dos minutos cada uno.",
      workTitle: "Edición y postproducción",
      workNote: "Spots, motion y documental para marcas, agencias e instituciones. Pasa el cursor (o desliza, en el teléfono) para ver un avance; toca o haz clic para verlo completo.",
      all: "Todo",
      viewGrid: "Cuadrícula",
      viewList: "Lista",
      personalTitle: "Proyectos personales y de autor",
      personalNote: "Cortometrajes, piezas para exposiciones y colaboraciones con fotógrafos y artistas.",
      aerialTitle: "Fotografía aérea",
      aerialNote: "La Ciudad de México y otros paisajes, vistos desde arriba. Foto fija y video con drone para publicidad, documental y arquitectura.",
      aerialReel: "Ver reel de cámara y drone",
      graphicTitle: "Diseño gráfico",
      graphicNote: "Identidad, señalética, carteles y campañas para museos, universidades y marcas.",
      aboutTitle: "Sobre mí",
      aboutLede: "Soy René Rivas Ortega, realizador audiovisual en la Ciudad de México. Edito, postproduzco y animo spots y documentales, opero cámara y drone, y diseño identidades gráficas.",
      aboutBody: "He trabajado con agencias y casas productoras en campañas para marcas como Mitsubishi, Mastercard, Suzuki y BBVA, y con museos, universidades y artistas en proyectos de autor y exposiciones. Me interesa llevar una pieza de principio a fin: del rodaje, en tierra o en el aire, a la edición, el color y el motion.",
      servicesLabel: "Servicios",
      toolsLabel: "Herramientas",
      contactTitle: "Platiquemos sobre tu&nbsp;proyecto o&nbsp;colaboración.",
      copyEmail: "Copiar correo",
      copied: "Correo copiado",
      formNote: "O escríbeme aquí y se abrirá tu correo con el mensaje listo.",
      formName: "Nombre",
      formType: "Tipo de proyecto",
      formMsg: "Mensaje",
      formSend: "Enviar",
      formMissing: "Escribe tu nombre y un mensaje.",
      optEdit: "Edición y postproducción",
      optMotion: "Motion graphics",
      optDrone: "Cámara y drone",
      optGraphic: "Diseño gráfico",
      optOther: "Otro",
      footerMade: "Hecho en la Ciudad de México",
      backTop: "Volver arriba ↑",
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente",
      play: "Reproducir",
      photo: "imagen",
      photos: "imágenes",
      stills: "Fotos fijas",
      privateNote: "Este video es privado en Vimeo y solo se reproduce en renerivas.xyz. Aquí ves un avance sin sonido.",
      privateNoPreview: "Este video es privado en Vimeo y solo se reproduce en renerivas.xyz.",
      privateContact: "Si quieres verlo completo, escríbeme.",
      role: "Rol",
      client: "Cliente",
      year: "Año",
      type: "Tipo",
      editPost: "Edición y post",
      aerialAlt: "Fotografía aérea de René Rivas",
      services: [
        ["Edición", "Spots, branded content, documental, aftermovies y reels.", ".fcpxml .drp .xml"],
        ["Postproducción y color", "Corrección de color, limpieza, composición y finalizado para TV y redes.", ".drp .exr"],
        ["Motion graphics", "Animación 2D y 3D, cortinillas, openers y titulación.", ".aep .c4d .obj"],
        ["Cámara y drone", "Operación de cámara, foto y video aéreo, timelapse.", ".mov .mp4 .dng"],
        ["Diseño gráfico", "Identidad, señalética, editorial y campañas.", ".ai .psd"],
      ],
    },
    en: {
      skip: "Skip to content",
      previewRibbon: "Preview of René Rivas's new site. Some private videos only play on renerivas.xyz.",
      menu: "Menu",
      navWork: "Work",
      navPersonal: "Personal",
      navAerial: "Aerial",
      navGraphic: "Graphic",
      navAbout: "About",
      navContact: "Contact",
      available: "Available for freelance projects",
      heroRoles: "Editing, post-production, motion, camera\u00a0and\u00a0drone.",
      heroLede: "I shape commercials, documentaries and personal films, from the aerial shoot to the last frame of colour and animation.",
      watchReel: "Watch the 2025 reel",
      letsTalk: "Let's talk",
      clientsLabel: "Work for",
      reelNote: "Three reels, one per craft. Under two minutes each.",
      workTitle: "Editing & post-production",
      workNote: "Commercials, motion and documentary for brands, agencies and institutions. Hover (or scroll, on a phone) for a preview; click or tap to watch it in full.",
      all: "All",
      viewGrid: "Grid",
      viewList: "List",
      personalTitle: "Personal & authored projects",
      personalNote: "Short films, pieces for exhibitions, and collaborations with photographers and artists.",
      aerialTitle: "Aerial photography",
      aerialNote: "Mexico City and other landscapes, seen from above. Drone stills and video for advertising, documentary and architecture.",
      aerialReel: "Watch the camera & drone reel",
      graphicTitle: "Graphic design",
      graphicNote: "Identity, signage, posters and campaigns for museums, universities and brands.",
      aboutTitle: "About",
      aboutLede: "I'm René Rivas Ortega, a filmmaker based in Mexico City. I edit, finish and animate commercials and documentaries, operate camera and drone, and design visual identities.",
      aboutBody: "I've worked with agencies and production companies on campaigns for brands such as Mitsubishi, Mastercard, Suzuki and BBVA, and with museums, universities and artists on personal projects and exhibitions. I like to carry a piece from start to finish: from the shoot, on the ground or in the air, to the edit, the grade and the motion.",
      servicesLabel: "Services",
      toolsLabel: "Tools",
      contactTitle: "Let's talk about your&nbsp;project or&nbsp;collaboration.",
      copyEmail: "Copy email",
      copied: "Email copied",
      formNote: "Or write to me here and your email app will open with the message ready.",
      formName: "Name",
      formType: "Type of project",
      formMsg: "Message",
      formSend: "Send",
      formMissing: "Please add your name and a message.",
      optEdit: "Editing & post-production",
      optMotion: "Motion graphics",
      optDrone: "Camera & drone",
      optGraphic: "Graphic design",
      optOther: "Other",
      footerMade: "Made in Mexico City",
      backTop: "Back to top ↑",
      close: "Close",
      prev: "Previous",
      next: "Next",
      play: "Play",
      photo: "image",
      photos: "images",
      stills: "Stills",
      privateNote: "This video is private on Vimeo and only plays on renerivas.xyz. Here is a silent preview.",
      privateNoPreview: "This video is private on Vimeo and only plays on renerivas.xyz.",
      privateContact: "Write to me if you would like to see it in full.",
      role: "Role",
      client: "Client",
      year: "Year",
      type: "Type",
      editPost: "Editing & post",
      aerialAlt: "Aerial photograph by René Rivas",
      services: [
        ["Editing", "Commercials, branded content, documentary, aftermovies and reels.", ".fcpxml .drp .xml"],
        ["Post-production & colour", "Grading, clean-up, compositing and finishing for TV and social.", ".drp .exr"],
        ["Motion graphics", "2D and 3D animation, bumpers, openers and titles.", ".aep .c4d .obj"],
        ["Camera & drone", "Camera operation, aerial stills and video, timelapse.", ".mov .mp4 .dng"],
        ["Graphic design", "Identity, signage, editorial and campaigns.", ".ai .psd"],
      ],
    },
  }

  // ---------- language ----------
  const params = new URLSearchParams(location.search)
  let lang = params.get("lang") || localStorage.getItem("rr-lang") || "es"
  if (!STRINGS[lang]) lang = "es"
  const t = (k) => STRINGS[lang][k] ?? STRINGS.es[k] ?? k
  const tx = (v) => (v == null ? "" : typeof v === "string" ? v : v[lang] ?? v.es)
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])

  function applyStrings() {
    document.documentElement.lang = lang
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)))
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)))
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)))
    $$("[data-person]").forEach((el) => {
      const v = D.person[el.dataset.person]
      el.textContent = tx(v)
    })
    $$("[data-person-href]").forEach((el) => {
      const k = el.dataset.personHref
      el.href = k === "mailto" ? `mailto:${D.person.email}` : D.person[k]
    })
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)))
  }

  function setLang(l) {
    lang = l
    localStorage.setItem("rr-lang", l)
    applyStrings()
    renderAll()
  }

  // ---------- renderers ----------
  function renderClients() {
    const items = D.clients.map((c) => `<li>${esc(c)}</li>`).join('<li class="sep" aria-hidden="true">·</li>')
    // The list is doubled so the marquee loops without a gap; the copy is hidden from screen readers.
    $("#clients").innerHTML = items + `<li class="sep" aria-hidden="true">·</li>` + items.replace(/<li>/g, '<li aria-hidden="true">')
  }

  function renderReels() {
    $("#reels").innerHTML = D.reels
      .map(
        (r) => `
      <button class="reel-card" data-reel="${r.id}">
        <span class="media"><img src="${r.thumb}" alt="" loading="lazy" decoding="async" /><span class="play-badge" aria-hidden="true"></span></span>
        <span class="card-meta">
          <span class="card-title">${esc(tx(r.title))}</span>
          <span class="mono muted">${r.year} · ${r.duration}</span>
        </span>
        <span class="ext mono">${esc(r.ext)}</span>
      </button>`,
      )
      .join("")
  }

  let workFilter = "all"
  function renderWorkFilters() {
    const counts = {}
    D.work.forEach((w) => (counts[w.type] = (counts[w.type] || 0) + 1))
    const btn = (key, label, n) =>
      `<button data-filter="${key}" aria-pressed="${workFilter === key}">${esc(label)} <span class="count mono">${n}</span></button>`
    $("#work-filters").innerHTML =
      btn("all", t("all"), D.work.length) + Object.entries(D.workTypes).map(([k, v]) => (counts[k] ? btn(k, tx(v), counts[k]) : "")).join("")
  }

  function renderWork() {
    $("#work").innerHTML = D.work
      .map((w, i) => {
        const hidden = workFilter !== "all" && w.type !== workFilter
        const title = tx(w.title)
        return `
      <li class="work-item" ${hidden ? "hidden" : ""}>
        <button class="work-card" data-work="${i}" aria-label="${esc(t("play"))}: ${esc(w.client)}${title ? " · " + esc(title) : ""}">
          <span class="media">
            <img src="assets/img/spots/${w.preview}.webp" alt="" loading="lazy" decoding="async" />
            <video muted loop playsinline preload="none" data-src="assets/video/${w.preview}.mp4" aria-hidden="true"></video>
            <span class="play-badge" aria-hidden="true"></span>
          </span>
          <span class="card-meta">
            <span class="card-client">${esc(w.client)}</span>
            <span class="card-title">${esc(title)}</span>
            <span class="mono muted card-tags">${esc(tx(D.workTypes[w.type]))} · ${w.year}${w.duration ? " · " + w.duration : ""}</span>
          </span>
        </button>
      </li>`
      })
      .join("")
    bindPreviews()
  }

  function renderPersonal() {
    $("#personal-list").innerHTML = D.personal
      .map(
        (p, i) => `
      <li>
        <button class="personal-card" data-personal="${i}">
          <span class="media"><img src="${p.thumb}" alt="" loading="lazy" decoding="async" /><span class="${p.gallery ? "gallery-badge" : "play-badge"}" aria-hidden="true"></span></span>
          <span class="personal-meta">
            <span class="mono muted">${p.year}${p.duration ? " · " + p.duration : ""}</span>
            <span class="personal-title serif">${esc(p.title)}</span>
            ${p.by ? `<span class="personal-by">${esc(tx(p.by))}</span>` : ""}
            <span class="personal-role mono">${esc(tx(p.role))}</span>
            ${p.note ? `<span class="personal-note">${esc(tx(p.note))}</span>` : ""}
          </span>
        </button>
      </li>`,
      )
      .join("")
  }

  function renderAerial() {
    $("#aerial").innerHTML = D.aerial
      .map(
        (a, i) => `
      <li><button class="aerial-item" data-aerial="${i}" aria-label="${esc(a.caption || t("aerialAlt"))}">
        <img src="assets/img/aereo/${a.file}-sm.webp" alt="${esc(a.caption || t("aerialAlt"))}" loading="lazy" decoding="async" width="720" height="405" />
        ${a.caption ? `<span class="aerial-cap mono">${esc(a.caption)}</span>` : ""}
      </button></li>`,
      )
      .join("")
  }

  function renderGraphic() {
    $("#graphic").innerHTML = D.graphic
      .map(
        (g, i) => `
      <li><button class="graphic-card" data-graphic="${i}">
        <span class="media"><img src="assets/img/grafico/${g.images[0]}-sm.webp" alt="" loading="lazy" decoding="async" /></span>
        <span class="card-meta">
          <span class="card-title">${esc(g.title)}</span>
          <span class="muted">${esc(tx(g.kind))}</span>
          <span class="mono muted">${g.images.length} ${g.images.length === 1 ? t("photo") : t("photos")} · ${esc(g.ext)}</span>
        </span>
      </button></li>`,
      )
      .join("")
  }

  function renderAbout() {
    $("#services").innerHTML = t("services")
      .map(([name, desc, ext]) => `<li><span class="svc-name">${esc(name)}</span><span class="svc-desc">${esc(desc)}</span><span class="ext mono">${esc(ext)}</span></li>`)
      .join("")
    $("#tools").innerHTML = D.tools.map((x) => `<li>${esc(x)}</li>`).join("")
  }

  function renderAll() {
    renderClients()
    renderReels()
    renderWorkFilters()
    renderWork()
    renderPersonal()
    renderAerial()
    renderGraphic()
    renderAbout()
  }

  // ---------- hover previews on work cards ----------
  function bindPreviews() {
    $$(".work-card").forEach((card) => {
      const v = $("video", card)
      const start = () => {
        if (reduceMotion) return
        if (!v.src) v.src = v.dataset.src
        v.play().then(() => card.classList.add("is-playing")).catch(() => {})
      }
      const stop = () => {
        card.classList.remove("is-playing")
        v.pause()
      }
      if (canHover) {
        card.addEventListener("mouseenter", start)
        card.addEventListener("mouseleave", stop)
        card.addEventListener("focus", start)
        card.addEventListener("blur", stop)
      }
    })
    // On touch screens, play the preview of whichever card is in the middle of the screen.
    if (!canHover && !reduceMotion && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            const card = e.target
            const v = $("video", card)
            if (e.isIntersecting) {
              if (!v.src) v.src = v.dataset.src
              v.play().then(() => card.classList.add("is-playing")).catch(() => {})
            } else {
              card.classList.remove("is-playing")
              v.pause()
            }
          }),
        { rootMargin: "-40% 0px -40% 0px" },
      )
      $$(".work-card").forEach((c) => io.observe(c))
    }
  }

  // ---------- lightbox ----------
  const lb = $("#lightbox")
  const stage = $(".lb-stage", lb)
  let gallery = null // { items: [{src, caption}], index, title }
  let lastFocus = null

  function openLB() {
    lastFocus = document.activeElement
    if (!lb.open) lb.showModal()
    document.body.classList.add("lb-open")
  }
  function closeLB() {
    stage.innerHTML = ""
    gallery = null
    if (lb.open) lb.close()
    document.body.classList.remove("lb-open")
    lastFocus?.focus?.()
  }

  function vimeoSrc(id) {
    return `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1&color=cc3366`
  }

  function showVideo({ title, vimeo, isPrivate, preview, poster, meta }) {
    gallery = null
    lb.classList.remove("is-gallery")
    $(".lb-title", lb).textContent = title
    $(".lb-count", lb).textContent = ""
    $(".lb-meta", lb).innerHTML = meta || ""
    if (isPrivate && !onOwnDomain) {
      const media = preview
        ? `<video src="assets/video/${preview}.mp4" autoplay muted loop playsinline ${poster ? `poster="${poster}"` : ""}></video>`
        : `<img src="${poster}" alt="" />`
      stage.innerHTML = `<div class="frame">${media}</div><p class="private-note">${esc(preview ? t("privateNote") : t("privateNoPreview"))} ${esc(t("privateContact"))}</p>`
    } else {
      stage.innerHTML = `<div class="frame"><iframe src="${vimeoSrc(vimeo)}" title="${esc(title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
    }
    openLB()
  }

  function showGallery(items, index, title) {
    gallery = { items, index, title }
    lb.classList.add("is-gallery")
    $(".lb-title", lb).textContent = title
    $(".lb-meta", lb).innerHTML = ""
    drawGallery()
    openLB()
  }
  function drawGallery() {
    const { items, index } = gallery
    const it = items[index]
    $(".lb-count", lb).textContent = `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`
    stage.innerHTML = `<figure class="lb-figure"><img src="${it.src}" alt="${esc(it.caption || gallery.title)}" />${it.caption ? `<figcaption class="mono">${esc(it.caption)}</figcaption>` : ""}</figure>`
    // Preload the neighbours so arrows feel instant.
    ;[index - 1, index + 1].forEach((j) => {
      const n = items[(j + items.length) % items.length]
      if (n) new Image().src = n.src
    })
  }
  function step(d) {
    if (!gallery) return
    gallery.index = (gallery.index + d + gallery.items.length) % gallery.items.length
    drawGallery()
  }

  $(".lb-close", lb).addEventListener("click", closeLB)
  $(".lb-prev", lb).addEventListener("click", () => step(-1))
  $(".lb-next", lb).addEventListener("click", () => step(1))
  lb.addEventListener("cancel", (e) => {
    e.preventDefault()
    closeLB()
  })
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target === stage) closeLB()
  })
  document.addEventListener("keydown", (e) => {
    if (!lb.open || !gallery) return
    if (e.key === "ArrowRight") step(1)
    if (e.key === "ArrowLeft") step(-1)
  })
  // Swipe on touch screens.
  let touchX = null
  stage.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true })
  stage.addEventListener("touchend", (e) => {
    if (touchX == null) return
    const dx = e.changedTouches[0].clientX - touchX
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
    touchX = null
  })

  const metaRow = (pairs) =>
    pairs
      .filter(([, v]) => v)
      .map(([k, v]) => `<span><span class="muted">${esc(k)}</span> ${esc(v)}</span>`)
      .join("")

  function playReel(id) {
    const r = D.reels.find((x) => x.id === id)
    if (r) showVideo({ title: `Reel · ${tx(r.title)}`, vimeo: r.vimeo, meta: metaRow([[t("year"), r.year], ["", r.ext]]) })
  }

  // ---------- events (delegated, so they survive re-renders) ----------
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-reel],[data-play-reel],[data-work],[data-personal],[data-aerial],[data-graphic],[data-filter],[data-view],[data-lang]")
    if (!el) return
    const ds = el.dataset
    if (ds.reel || ds.playReel) return playReel(ds.reel || ds.playReel)
    if (ds.work) {
      const w = D.work[+ds.work]
      const title = [w.client, tx(w.title)].filter(Boolean).join(" · ")
      const credits = (w.credits || []).map((c) => [tx(c.label), c.value])
      return showVideo({
        title,
        vimeo: w.vimeo,
        isPrivate: w.private,
        preview: w.preview,
        poster: `assets/img/spots/${w.preview}.webp`,
        meta: metaRow([[t("role"), tx(w.role) || t("editPost")], [t("type"), tx(D.workTypes[w.type])], [t("year"), w.year], ...credits]),
      })
    }
    if (ds.personal) {
      const p = D.personal[+ds.personal]
      if (p.gallery) {
        const g = D.galleries[p.gallery]
        return showGallery(g.images.map((im) => ({ src: im.src })), 0, `${p.title} · ${t("stills")}`)
      }
      return showVideo({
        title: p.title,
        vimeo: p.vimeo,
        isPrivate: p.private,
        poster: p.thumb,
        meta: metaRow([[t("role"), tx(p.role)], [t("year"), p.year], ["", tx(p.by)]]),
      })
    }
    if (ds.aerial) {
      return showGallery(
        D.aerial.map((a) => ({ src: `assets/img/aereo/${a.file}.webp`, caption: a.caption })),
        +ds.aerial,
        t("aerialTitle"),
      )
    }
    if (ds.graphic) {
      const g = D.graphic[+ds.graphic]
      return showGallery(g.images.map((n) => ({ src: `assets/img/grafico/${n}.webp` })), 0, `${g.title} · ${tx(g.kind)}`)
    }
    if (ds.filter) {
      workFilter = ds.filter
      $$("#work-filters button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === workFilter)))
      $$("#work .work-item").forEach((li, i) => (li.hidden = workFilter !== "all" && D.work[i].type !== workFilter))
      return
    }
    if (ds.view) {
      $("#work").dataset.view = ds.view
      $$(".view-toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === ds.view)))
      return
    }
    if (ds.lang) return setLang(ds.lang)
  })

  // ---------- header, menu, contact ----------
  const header = $(".site-header")
  const onScroll = () => header.classList.toggle("is-solid", scrollY > 40)
  addEventListener("scroll", onScroll, { passive: true })
  onScroll()

  const toggle = $(".nav-toggle")
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true"
    toggle.setAttribute("aria-expanded", String(open))
    document.body.classList.toggle("nav-open", open)
  })
  $$("#nav-list a").forEach((a) =>
    a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false")
      document.body.classList.remove("nav-open")
    }),
  )

  const toast = $(".toast")
  function say(msg) {
    toast.textContent = msg
    toast.classList.add("show")
    clearTimeout(say.t)
    say.t = setTimeout(() => toast.classList.remove("show"), 2200)
  }
  $(".copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(D.person.email)
      say(t("copied"))
    } catch {
      location.href = `mailto:${D.person.email}`
    }
  })

  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault()
    const f = e.target.elements
    const name = f.namedItem("name").value.trim()
    const msg = f.namedItem("message").value.trim()
    if (!name || !msg) return say(t("formMissing"))
    const subject = `${f.namedItem("type").value} · ${name}`
    location.href = `mailto:${D.person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg + "\n\n" + name)}`
  })

  // The hero video stays still for people who prefer less motion.
  const hero = $(".hero-video")
  if (reduceMotion && hero) {
    hero.removeAttribute("autoplay")
    hero.pause()
  }

  if (!onOwnDomain) $(".preview-ribbon").hidden = false
  $("#year").textContent = new Date().getFullYear()

  applyStrings()
  renderAll()
})()
