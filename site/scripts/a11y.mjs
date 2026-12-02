// Dev-only accessibility check: runs axe-core in headless Chrome (the puppeteer already in devDependencies)
// against every built page of the site (site/dist) and the guides (help/dist, served at /help).
// Nothing here ships: axe-core is injected into the page by this script only.
//
// Usage: npm run a11y --prefix site      (build both sites first, see RELEASING.md)
// Exit code 1 if any violation is found. A11Y_ONLY=/help/ limits it to URL paths containing that text.
import { createServer } from 'node:http'
import { readFile, readdir, stat } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const here = path.dirname(fileURLToPath(import.meta.url))
const siteDist = path.resolve(here, '../dist')
const helpDist = path.resolve(here, '../../help/dist')
const axeSource = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

for (const dir of [siteDist, helpDist]) {
  if (!(await stat(dir).catch(() => null))) {
    console.error(`Missing ${dir}. Build first: npm run build in site/ and in help/.`)
    process.exit(2)
  }
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.txt': 'text/plain', '.xml': 'application/xml' }

// The guides are served under /help from help/dist, the way deploy.yml lays them out.
function resolveFile(urlPath) {
  const p = decodeURIComponent(urlPath.split('?')[0])
  const [root, rel] = p === '/help' || p.startsWith('/help/') ? [helpDist, p.slice(5)] : [siteDist, p]
  const file = path.join(root, rel)
  return file.startsWith(root) ? file : null
}
const server = createServer(async (req, res) => {
  let file = resolveFile(req.url)
  try {
    if (file && (await stat(file)).isDirectory()) file = path.join(file, 'index.html')
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404).end('not found')
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}`

async function pages(root, prefix) {
  const out = []
  for (const e of await readdir(root, { withFileTypes: true })) {
    const full = path.join(root, e.name)
    if (e.isDirectory()) {
      if (prefix === '' && e.name === 'help') continue
      out.push(...(await pages(full, `${prefix}/${e.name}`)))
    } else if (e.name === 'index.html') out.push(prefix === '' ? '/' : `${prefix}/`)
  }
  return out
}
let urls = [...(await pages(siteDist, '')), ...(await pages(helpDist, '/help'))].sort()
if (process.env.A11Y_ONLY) urls = urls.filter((u) => u.includes(process.env.A11Y_ONLY))

const browser = await puppeteer.launch()
let total = 0
for (const u of urls) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.goto(base + u, { waitUntil: 'networkidle0' })
  await page.evaluate(axeSource)
  const { violations } = await page.evaluate(() => axe.run(document, { resultTypes: ['violations'] }))
  const n = violations.reduce((a, v) => a + v.nodes.length, 0)
  total += n
  console.log(`${n ? 'FAIL' : 'ok  '} ${u}${n ? `  (${violations.length} rules, ${n} elements)` : ''}`)
  for (const v of violations) {
    console.log(`  [${v.impact}] ${v.id}: ${v.help}  ${v.helpUrl}`)
    for (const node of v.nodes.slice(0, 5)) console.log(`    ${node.target.join(" ")}  ${(node.any[0]?.message || "")}`)
    if (v.nodes.length > 5) console.log(`    ...and ${v.nodes.length - 5} more`)
  }
  await page.close()
}
await browser.close()
server.close()
console.log(`\n${urls.length} pages, ${total} violating elements`)
process.exit(total ? 1 : 0)
