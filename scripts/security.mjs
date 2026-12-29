// Runs after the build and tells the browser what each page may load: files from this site, plus the
// few services listed below. Scripts written inside the pages are allowed one by one, by their hash,
// so any other script, ours or not, never runs.
//
//   npx quartz build && node scripts/security.mjs
//
// To embed something from a new service (a video player, for example), add its address to FRAMES.
import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(process.argv[2] ?? "public")

const ANALYTICS = "https://plausible.io"
const FRAMES = [
  "https://www-ccv.adobe.io", // Behance videos in the consulting projects
  "https://www.youtube.com",
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
]
// The graph of linked pages draws with these two libraries. Its plugin fixes their exact version and
// checks their contents, so only those files are allowed, not the whole service.
const GRAPH = /https:\/\/cdn\.jsdelivr\.net\/npm\/(?:d3|pixi\.js)@[\d.]+\/dist\/[\w.-]+\.js/g

const MARK = '<meta http-equiv="Content-Security-Policy"'
const files = fs.readdirSync(root, { recursive: true }).map(String)
const read = (name) => fs.readFileSync(path.join(root, name), "utf8")

// Everything in static/ is a separate page with its own rules (René Rivas's portfolio, for example).
const pages = files.filter((f) => f.endsWith(".html") && !f.startsWith("static" + path.sep))
if (!pages.length) throw new Error(`No pages in ${root}: build the site first`)

// The site changes pages without reloading, so the first page's rules stay in force: all pages share
// the same list.
const hashes = new Set()
const unknown = new Map()
for (const page of pages) {
  const html = read(page)
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\ssrc\s*=/i.test(attributes) || !body) continue
    hashes.add(`'sha256-${crypto.createHash("sha256").update(body, "utf8").digest("base64")}'`)
  }
  for (const [, tag, url] of html.matchAll(
    /<(script|iframe|link)\b(?![^>]*\srel="(?:canonical|alternate)")[^>]*\s(?:src|href)="((?:https?:)?\/\/[^"]+)"/gi,
  )) {
    const { origin } = new URL(url.replaceAll("&amp;", "&"), "https://x")
    const allowed = tag.toLowerCase() === "iframe" ? FRAMES : [ANALYTICS]
    if (!allowed.includes(origin)) unknown.set(`${tag} ${origin}`, page)
  }
}
const graph = new Set(
  files.filter((f) => f.endsWith(".js")).flatMap((f) => read(f).match(GRAPH) ?? []),
)

const policy = [
  "default-src 'self'",
  // 'unsafe-eval' is for the graph's drawing library; it does not let in scripts from elsewhere.
  ["script-src 'self'", "'unsafe-eval'", ANALYTICS, ...[...graph].sort(), ...[...hashes].sort()],
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https:",
  "font-src 'self'",
  `connect-src 'self' ${ANALYTICS} data: blob:`,
  "worker-src 'self' blob:",
  ["frame-src", ...FRAMES],
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
]
  .map((rule) => (Array.isArray(rule) ? rule.join(" ") : rule))
  .join("; ")

let done = 0
for (const page of pages) {
  const html = read(page)
  if (html.includes(MARK)) continue
  const meta = `${MARK} content="${policy}"/>`
  const next = html.replace(/<head[^>]*>/i, (head) => head + meta)
  if (next === html) throw new Error(`${page} has no <head>`)
  fs.writeFileSync(path.join(root, page), next)
  done++
}
for (const [what, page] of unknown) {
  console.log(`::warning::${page} uses ${what}, which is not allowed, so visitors will not see it.`)
}
console.log(`${done} pages protected`)
