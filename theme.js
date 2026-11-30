// Tema personalizável do site (cores, foto, fonte, textos, links e tamanhos).
// Os valores vêm do Supabase (tabela site_theme) e caem nestes padrões se faltar algo.
;(function () {
  const DEFAULT_THEME = {
    light: {
      backgrounds: ["./assets/novafoto.jpg"],
      library: [],
      overlay: 0,
      pageBg: "#f4ecd6",
      text: "#1f1a17",
      buttonBg: "#c8202a",
      buttonText: "#fffaf2",
      buttonTextAuto: true,
      buttonStyle: "solid",
    },
    dark: {
      backgrounds: ["./assets/darkmode1.png", "./assets/darkmode2.png"],
      library: [],
      overlay: 0,
      pageBg: "#141113",
      text: "#f4ecd6",
      buttonBg: "#e0313a",
      buttonText: "#fffaf2",
      buttonTextAuto: true,
      buttonStyle: "solid",
    },
  }

  // Textos e links (valem para os dois modos)
  const WHATSAPP =
    "https://api.whatsapp.com/send?phone=5551981900250&text=Ol%C3%A1%2C%20Gostaria%20de%20fazer%20meu%20pedido!"
  const DEFAULT_CONTENT = {
    handle: "@taikobashi.sushi",
    title: "Taiko Bashi",
    subtitle: "Sushi · Porto Alegre",
    marquee: "Peça já ✱ Delivery ✱ Retirada ✱ Feito na hora",
    links: [
      { text: "Siga Taiko Bashi no instagram", url: "https://www.instagram.com/taikobashi.sushi" },
      { text: "Faça seu pedido no Site", url: "https://taikobashi.com.br/" },
      { text: "WhatsApp", url: WHATSAPP },
      {
        text: "Nosso link no ifood",
        url: "https://www.ifood.com.br/delivery/porto-alegre-rs/taiko-bashi-sushi-poa-partenon/5557c01e-b323-4834-878c-9fd804023efc?utm_medium=share",
      },
    ],
    social: [
      { icon: "logo-instagram", url: "https://www.instagram.com/taikobashi.sushi" },
      { icon: "reader-outline", url: "https://taikobashi.com.br/" },
      { icon: "logo-whatsapp", url: WHATSAPP },
      { icon: "location-outline", url: "https://share.google/dYJksb6suRZLrI8tU" },
    ],
  }

  // Ícones que a admin pode escolher (nome do Ionicons → rótulo)
  const SOCIAL_ICONS = {
    "logo-instagram": "Instagram",
    "logo-whatsapp": "WhatsApp",
    "logo-facebook": "Facebook",
    "logo-tiktok": "TikTok",
    "logo-youtube": "YouTube",
    "reader-outline": "Cardápio",
    "location-outline": "Localização",
    "call-outline": "Telefone",
    "mail-outline": "E-mail",
    "globe-outline": "Site",
    "bicycle-outline": "Delivery",
    "star-outline": "Avaliações",
  }

  // Onde fica o botão claro/escuro
  const SWITCH_POS = {
    top: "Abaixo do título (padrão)",
    afterLinks: "Abaixo dos botões",
    afterSocial: "Abaixo dos ícones",
    cornerRight: "Canto superior direito",
    cornerLeft: "Canto superior esquerdo",
    hiddenLight: "Desativado: site sempre no modo claro",
    hiddenDark: "Desativado: site sempre no modo escuro",
  }

  // Estilos de botão
  const BUTTON_STYLES = {
    solid: "Cheio",
    soft: "Suave",
    outline: "Contorno",
  }

  // Fontes do título e da faixa (Google Fonts)
  const FONTS = {
    bricolage: { label: "Moderna", family: "Bricolage Grotesque", weight: 800, q: "Bricolage+Grotesque:opsz,wght@12..96,800" },
    fredoka: { label: "Divertida", family: "Fredoka", weight: 600, q: "Fredoka:wght@600" },
    shrikhand: { label: "Retrô", family: "Shrikhand", weight: 400, q: "Shrikhand" },
    bebas: { label: "Impacto", family: "Bebas Neue", weight: 400, q: "Bebas+Neue", upper: true },
    playfair: { label: "Elegante", family: "Playfair Display", weight: 700, q: "Playfair+Display:wght@700" },
    inter: { label: "Simples", family: "Inter", weight: 700, q: "Inter:wght@700" },
  }
  const DEFAULT_STYLE = { font: "bricolage" }

  // Visuais prontos: combinações testadas (aplicam nos dois modos)
  const PRESETS = {
    taiko: {
      label: "Taiko vermelho",
      font: "bricolage",
      radius: 18,
      light: { pageBg: "#f4ecd6", text: "#1f1a17", buttonBg: "#c8202a", buttonStyle: "solid" },
      dark: { pageBg: "#141113", text: "#f4ecd6", buttonBg: "#e0313a", buttonStyle: "solid" },
    },
    rosa: {
      label: "Rosa pop",
      font: "shrikhand",
      radius: 40,
      light: { pageBg: "#f9e1ea", text: "#3a0d1a", buttonBg: "#c2185b", buttonStyle: "solid" },
      dark: { pageBg: "#1d0f15", text: "#f9e1ea", buttonBg: "#f06292", buttonStyle: "solid" },
    },
    wasabi: {
      label: "Wasabi",
      font: "fredoka",
      radius: 16,
      light: { pageBg: "#eef1e4", text: "#1f2a17", buttonBg: "#4f6b1f", buttonStyle: "soft" },
      dark: { pageBg: "#10140c", text: "#e6edd5", buttonBg: "#9cc24a", buttonStyle: "soft" },
    },
    classico: {
      label: "Preto e branco",
      font: "inter",
      radius: 12,
      light: { pageBg: "#ffffff", text: "#111111", buttonBg: "#111111", buttonStyle: "solid" },
      dark: { pageBg: "#0e0e0e", text: "#f2f2f2", buttonBg: "#f2f2f2", buttonStyle: "solid" },
    },
    elegante: {
      label: "Elegante",
      font: "playfair",
      radius: 2,
      light: { pageBg: "#efe9df", text: "#2b2622", buttonBg: "#2b2622", buttonStyle: "outline" },
      dark: { pageBg: "#16130f", text: "#efe4d0", buttonBg: "#c9a86a", buttonStyle: "outline" },
    },
  }

  // Modo fixo quando o botão claro/escuro está desativado (null = visitante escolhe)
  function forcedMode(theme) {
    const p = merge(theme).layout.switchPos
    return p === "hiddenLight" ? "light" : p === "hiddenDark" ? "dark" : null
  }

  // Tamanhos em px: [padrão, mínimo, máximo]
  const SIZES = {
    width: [440, 300, 640],
    buttonPad: [16, 6, 36],
    buttonFont: [16, 12, 26],
    buttonRadius: [18, 0, 40],
    buttonGap: [12, 4, 40],
    logo: [88, 48, 240],
    handle: [15, 12, 28],
    icons: [22, 16, 40],
  }
  const DEFAULT_SIZES = Object.fromEntries(Object.entries(SIZES).map(([k, v]) => [k, v[0]]))

  const CACHE_KEY = "site-theme-v1"
  const lastBg = {}

  function clamp(v, min, max) {
    v = Number(v)
    if (!Number.isFinite(v)) v = min
    return Math.min(max, Math.max(min, v))
  }

  // Enquadramento de uma foto (celular e computador), com padrão centralizado
  function cleanFit(f) {
    f = f || {}
    return {
      x: f.x == null ? 50 : clamp(f.x, 0, 100),
      y: f.y == null ? 50 : clamp(f.y, 0, 100),
      zoom: f.zoom == null ? 100 : clamp(f.zoom, 100, 250),
    }
  }

  function getFit(modeTheme, url) {
    const f = (modeTheme.fit && modeTheme.fit[url]) || {}
    return { mobile: cleanFit(f.mobile), desktop: cleanFit(f.desktop) }
  }

  function isHex(v) {
    return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v)
  }

  function cleanText(v, max) {
    return typeof v === "string" ? v.slice(0, max) : ""
  }

  function textOr(v, max, def) {
    return typeof v === "string" ? v.slice(0, max) : def
  }

  // Só aceita links http(s), e-mail e telefone; "site.com" vira "https://site.com"
  function cleanUrl(v) {
    const u = typeof v === "string" ? v.trim() : ""
    if (!u) return ""
    if (/^(https?:\/\/|mailto:|tel:)/i.test(u)) return u
    if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(u)) return "https://" + u
    return ""
  }

  // Completa o tema com os padrões e descarta valores inválidos
  function merge(theme) {
    const out = {}
    for (const mode of ["light", "dark"]) {
      const def = DEFAULT_THEME[mode]
      const src = (theme && theme[mode]) || {}
      const backgrounds = Array.isArray(src.backgrounds)
        ? src.backgrounds.filter((u) => typeof u === "string" && u)
        : []
      out[mode] = {
        backgrounds: backgrounds.length ? backgrounds : [...def.backgrounds],
        // Fotos enviadas pela admin (marcadas ou não), para poder reescolher depois
        library: Array.isArray(src.library)
          ? [...new Set(src.library.filter((u) => typeof u === "string" && u))]
          : [],
        overlay: src.overlay == null ? def.overlay : clamp(src.overlay, 0, 90),
        pageBg: isHex(src.pageBg) ? src.pageBg : def.pageBg,
        text: isHex(src.text) ? src.text : def.text,
        buttonBg: isHex(src.buttonBg) ? src.buttonBg : def.buttonBg,
        buttonText: isHex(src.buttonText) ? src.buttonText : def.buttonText,
        buttonTextAuto: src.buttonTextAuto == null ? def.buttonTextAuto : !!src.buttonTextAuto,
        buttonStyle: BUTTON_STYLES[src.buttonStyle] ? src.buttonStyle : def.buttonStyle,
        fit: {},
      }
      if (src.fit && typeof src.fit === "object") {
        for (const url of Object.keys(src.fit)) out[mode].fit[url] = getFit(src, url)
      }
    }
    // Elementos do topo (valem para os dois modos)
    const lay = (theme && theme.layout) || {}
    out.layout = {
      showLogo: lay.showLogo !== false,
      showHandle: lay.showHandle !== false,
      switchPos: SWITCH_POS[lay.switchPos] ? lay.switchPos : "top",
    }
    // Fonte (vale para os dois modos)
    const sty = (theme && theme.style) || {}
    out.style = { font: FONTS[sty.font] ? sty.font : DEFAULT_STYLE.font }
    // Textos e links (valem para os dois modos)
    const con = (theme && theme.content) || {}
    out.content = {
      handle: textOr(con.handle, 60, DEFAULT_CONTENT.handle),
      title: textOr(con.title, 40, DEFAULT_CONTENT.title),
      subtitle: textOr(con.subtitle, 80, DEFAULT_CONTENT.subtitle),
      marquee: textOr(con.marquee, 120, DEFAULT_CONTENT.marquee),
      links: Array.isArray(con.links)
        ? con.links
            .filter((l) => l && typeof l === "object")
            .map((l) => ({ text: cleanText(l.text, 80), url: cleanText(l.url, 2000) }))
        : DEFAULT_CONTENT.links.map((l) => ({ ...l })),
      social: Array.isArray(con.social)
        ? con.social
            .filter((l) => l && typeof l === "object")
            .map((l) => ({
              icon: SOCIAL_ICONS[l.icon] ? l.icon : "globe-outline",
              url: cleanText(l.url, 2000),
            }))
        : DEFAULT_CONTENT.social.map((l) => ({ ...l })),
    }
    // Tamanhos (valem para os dois modos)
    const siz = (theme && theme.sizes) || {}
    out.sizes = {}
    for (const [k, [def, min, max]] of Object.entries(SIZES)) {
      out.sizes[k] = siz[k] == null ? def : clamp(siz[k], min, max)
    }
    return out
  }

  function hexToRgb(hex) {
    const n = parseInt(String(hex).slice(1), 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }

  function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((c) => {
      c /= 255
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  function contrastRatio(a, b) {
    const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (l1 + 0.05) / (l2 + 0.05)
  }

  // Letra clara ou escura, a que for mais legível sobre a cor dada
  const LIGHT_INK = "#fffaf2"
  const DARK_INK = "#161412"
  function inkOn(hex) {
    return contrastRatio(LIGHT_INK, hex) >= contrastRatio(DARK_INK, hex) ? LIGHT_INK : DARK_INK
  }

  // Cor que de fato aparece nas letras dos botões
  function buttonInk(t) {
    return t.buttonTextAuto ? inkOn(t.buttonBg) : t.buttonText
  }

  // Pares (letra, fundo) que importam para a leitura, conforme o estilo do botão
  function readability(t) {
    const pairs = [{ what: "Título e textos", fg: t.text, bg: t.pageBg }]
    if (t.buttonStyle === "solid") pairs.push({ what: "Letras dos botões", fg: buttonInk(t), bg: t.buttonBg })
    else if (t.buttonStyle === "outline") pairs.push({ what: "Botões (contorno)", fg: t.buttonBg, bg: t.pageBg })
    else pairs.push({ what: "Letras dos botões", fg: t.text, bg: t.pageBg })
    return pairs.map((p) => ({ ...p, ratio: contrastRatio(p.fg, p.bg) }))
  }

  function cssUrl(u) {
    return `url("${String(u).replace(/["\\\n\r]/g, (c) => encodeURIComponent(c))}")`
  }

  function loadFont(key) {
    const f = FONTS[key]
    if (!f || document.getElementById("font-" + key)) return
    const link = document.createElement("link")
    link.id = "font-" + key
    link.rel = "stylesheet"
    link.href = `https://fonts.googleapis.com/css2?family=${f.q}&display=swap`
    document.head.appendChild(link)
  }

  // Camada da foto de destaque
  function bgLayer() {
    let el = document.getElementById("site-bg")
    if (!el) {
      el = document.createElement("div")
      el.id = "site-bg"
      el.setAttribute("aria-hidden", "true")
      ;(document.getElementById("hero") || document.body).prepend(el)
    }
    return el
  }

  function setLink(a, url) {
    const u = cleanUrl(url)
    if (u) {
      a.href = u
      a.target = "_blank"
      a.rel = "noopener"
    } else {
      a.removeAttribute("href")
    }
  }

  // Reaproveita os elementos que já existem (assim a animação de entrada não repete)
  function syncChildren(parent, items, make, update) {
    while (parent.children.length > items.length) parent.lastElementChild.remove()
    items.forEach((item, i) => {
      const el = parent.children[i] || parent.appendChild(make())
      update(el, item, i)
    })
    parent.style.display = items.length ? "" : "none"
  }

  function setText(sel, text) {
    const el = document.querySelector(sel)
    if (!el) return
    if (el.textContent !== text) el.textContent = text
    el.hidden = !text.trim()
  }

  function renderMarquee(text) {
    const ribbon = document.getElementById("ribbon")
    if (!ribbon) return
    const items = text
      .split("✱")
      .map((s) => s.trim())
      .filter(Boolean)
    ribbon.hidden = !items.length
    const key = items.join("|")
    if (ribbon.dataset.key === key) return
    ribbon.dataset.key = key
    const track = ribbon.querySelector(".ribbon-track")
    track.innerHTML = ""
    // Duas metades iguais: a animação anda 50% e recomeça sem emenda
    for (let half = 0; half < 2; half++) {
      const group = document.createElement("span")
      group.className = "ribbon-group"
      if (half) group.setAttribute("aria-hidden", "true")
      for (let r = 0; r < 4; r++) {
        for (const item of items) {
          const s = document.createElement("span")
          s.textContent = item
          const star = document.createElement("span")
          star.className = "star"
          star.textContent = "✱"
          group.append(s, star)
        }
      }
      track.appendChild(group)
    }
  }

  function renderLinkContent(a, text, i) {
    let num = a.querySelector(".num")
    let label = a.querySelector(".label")
    let arrow = a.querySelector(".arrow")
    if (!num || !label || !arrow) {
      a.textContent = ""
      num = document.createElement("span")
      num.className = "num"
      label = document.createElement("span")
      label.className = "label"
      arrow = document.createElement("span")
      arrow.className = "arrow"
      arrow.setAttribute("aria-hidden", "true")
      arrow.innerHTML = '<ion-icon name="arrow-forward"></ion-icon>'
      a.append(num, label, arrow)
    }
    num.textContent = String(i + 1).padStart(2, "0")
    if (label.textContent !== text) label.textContent = text
  }

  function renderContent(c) {
    const handle = document.querySelector("#profile p")
    if (handle) handle.textContent = c.handle
    document.documentElement.classList.toggle("empty-handle", !c.handle.trim())
    setText("#title", c.title)
    setText("#subtitle", c.subtitle)
    renderMarquee(c.marquee)

    const ul = document.querySelector("#links")
    if (ul) {
      syncChildren(
        ul,
        c.links.filter((l) => l.text.trim()),
        () => document.createElement("li"),
        (li, l, i) => {
          const a = li.querySelector("a") || li.appendChild(document.createElement("a"))
          renderLinkContent(a, l.text, i)
          setLink(a, l.url)
          li.style.animationDelay = 0.25 + i * 0.07 + "s"
        }
      )
    }

    const social = document.getElementById("social-links")
    if (social) {
      syncChildren(
        social,
        c.social,
        () => document.createElement("a"),
        (a, l) => {
          const icon = a.querySelector("ion-icon") || a.appendChild(document.createElement("ion-icon"))
          if (icon.getAttribute("name") !== l.icon) icon.setAttribute("name", l.icon)
          a.setAttribute("aria-label", SOCIAL_ICONS[l.icon])
          setLink(a, l.url)
        }
      )
    }
  }

  // Move o botão claro/escuro só se precisar (mover reinicia a animação de entrada)
  function placeSwitch(pos) {
    const sw = document.getElementById("switch")
    if (!sw) return
    const anchorId = { afterLinks: "#links", afterSocial: "#social-links" }[pos] || "#subtitle"
    const anchor = document.querySelector(anchorId)
    if (anchor && anchor.nextElementSibling !== sw) anchor.after(sw)
    const cl = document.documentElement.classList
    cl.toggle("switch-corner", pos === "cornerRight" || pos === "cornerLeft")
    cl.toggle("switch-left", pos === "cornerLeft")
    cl.toggle("switch-hidden", pos === "hiddenLight" || pos === "hiddenDark")
  }

  // forcedBg: usado pela prévia do painel para mostrar a foto em ajuste
  function apply(theme, mode, forcedBg) {
    const full = merge(theme)
    const t = full[mode]
    const root = document.documentElement
    const cl = root.classList
    cl.toggle("hide-logo", !full.layout.showLogo)
    cl.toggle("hide-handle", !full.layout.showHandle)
    for (const k of Object.keys(BUTTON_STYLES)) cl.toggle("btn-" + k, t.buttonStyle === k)
    const s = root.style
    for (const [k, v] of Object.entries(full.sizes)) s.setProperty(`--size-${k}`, v + "px")
    renderContent(full.content)
    placeSwitch(full.layout.switchPos)

    s.setProperty("--page-bg", t.pageBg)
    s.setProperty("--text-color", t.text)
    s.setProperty("--accent", t.buttonBg)
    s.setProperty("--on-accent", buttonInk(t))
    s.setProperty("--on-accent-auto", inkOn(t.buttonBg))
    s.setProperty("--on-text", inkOn(t.text))

    const font = FONTS[full.style.font]
    loadFont(full.style.font)
    s.setProperty("--font-display", `"${font.family}"`)
    s.setProperty("--display-weight", String(font.weight))
    s.setProperty("--display-transform", font.upper ? "uppercase" : "none")

    // Barra do navegador no celular com a cor da página
    let meta = document.querySelector('meta[name="theme-color"]')
    if (!meta) {
      meta = document.createElement("meta")
      meta.name = "theme-color"
      document.head.appendChild(meta)
    }
    meta.content = t.pageBg

    let bg = forcedBg
    if (!bg) {
      bg = lastBg[mode]
      if (!t.backgrounds.includes(bg)) {
        bg = t.backgrounds[Math.floor(Math.random() * t.backgrounds.length)]
        lastBg[mode] = bg
      }
    }
    const fit = getFit(t, bg)
    const ls = bgLayer().style
    ls.setProperty("--bg-img", cssUrl(bg))
    ls.setProperty("--bg-ov", String(t.overlay / 100))
    for (const [dev, k] of [["mobile", "m"], ["desktop", "d"]]) {
      ls.setProperty(`--bg-x-${k}`, fit[dev].x + "%")
      ls.setProperty(`--bg-y-${k}`, fit[dev].y + "%")
      ls.setProperty(`--bg-z-${k}`, String(fit[dev].zoom / 100))
    }
  }

  async function fetchRemote() {
    const c = window.SITE_CONFIG
    if (!c || !c.supabaseUrl || !c.supabaseKey) return null
    try {
      const res = await fetch(`${c.supabaseUrl}/rest/v1/site_theme?id=eq.1&select=data`, {
        headers: { apikey: c.supabaseKey },
      })
      if (!res.ok) return null
      const rows = await res.json()
      return (rows[0] && rows[0].data) || null
    } catch {
      return null
    }
  }

  function loadCache() {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY)) || null
    } catch {
      return null
    }
  }

  function saveCache(theme) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(theme))
    } catch {}
  }

  window.ThemeKit = {
    DEFAULT_THEME,
    DEFAULT_CONTENT,
    DEFAULT_SIZES,
    SIZES,
    SOCIAL_ICONS,
    SWITCH_POS,
    BUTTON_STYLES,
    FONTS,
    PRESETS,
    forcedMode,
    cleanUrl,
    merge,
    getFit,
    apply,
    fetchRemote,
    loadCache,
    saveCache,
    contrastRatio,
    inkOn,
    buttonInk,
    readability,
    loadFont,
  }
})()
