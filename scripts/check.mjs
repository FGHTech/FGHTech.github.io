// Looks through dist after a build. Fails when a link or file is missing, when one brand's styles reach another
// brand's page, or when something is said or included that shouldn't be.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = 'dist'
const site = 'https://fghtech.com'
const problems = []
const files = readdirSync(root, { recursive: true }).map(String)
const pages = files.filter((file) => file.endsWith('.html'))
const read = (file) => readFileSync(join(root, file), 'utf8')

// Addresses that others link to. They must never disappear.
for (const kept of ['policies/privacy-policy', 'apps/gr-instant-sync', 'apps/gr-instant-sync/support', 'apps/gr-instant-sync/privacy'])
  if (!existsSync(join(root, kept, 'index.html'))) problems.push(`/${kept}/ is gone`)

// These belong to the repository gr-instant-sync-support. A folder here would get in its way.
if (existsSync(join(root, 'gr-instant-sync-support'))) problems.push('/gr-instant-sync-support/ belongs to another repository')

/** Selectors that reach outside their own component. */
const global = (css) =>
  [...css.replace(/@font-face\s*{[^}]*}/g, '').matchAll(/([^{}]+){/g)]
    .map(([, selector]) => selector.trim())
    .filter((selector) => selector && !selector.startsWith('@') && !/^(from|to|[\d.%, ]+)$/.test(selector) && !selector.includes('[data-astro-cid-'))

for (const page of pages) {
  const html = read(page)
  const brand = html.match(/<body[^>]*data-brand="([^"]+)"/)?.[1]
  if (!brand) problems.push(`${page}: no data-brand on the body`)
  for (const need of ['<title>', 'name="description"', 'property="og:image"', 'rel="icon"', '<h1'])
    if (!html.includes(need)) problems.push(`${page}: ${need} is missing`)

  const targets = [...html.matchAll(/(?:href|src|poster|content)="([^"]+)"/g)].map((match) => match[1])
  for (const set of html.matchAll(/srcset="([^"]+)"/g)) targets.push(...set[1].split(', ').map((part) => part.split(' ')[0]))
  for (let target of targets) {
    if (target.startsWith(site)) target = target.slice(site.length)
    if (!target.startsWith('/') || target.startsWith('//')) continue
    const path = decodeURIComponent(target.split(/[?#]/)[0])
    const file = path.endsWith('/') ? `${path}index.html` : path
    if (!existsSync(join(root, file)) && path !== '/404/') problems.push(`${page}: ${target} does not exist`)
  }
  if (/fastest (app )?(on the market|in the world)|the fastest app/i.test(html)) problems.push(`${page}: claims to be the fastest`)
}

// Styles that reach outside their component belong to one brand only.
const owners = new Map()
for (const page of pages) {
  const html = read(page)
  const brand = html.match(/data-brand="([^"]+)"/)?.[1]
  const sheets = [
    ...[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((match) => [match[1], read(match[1])]),
    ...[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => [match[1], match[1]]),
  ]
  for (const [key, css] of sheets) {
    const reach = global(css)
    if (!reach.length) continue
    const owner = owners.get(key)
    if (owner && owner !== brand) problems.push(`${page}: gets styles of ${owner} (${reach[0]})`)
    owners.set(key, brand)
  }
}

for (const file of files.filter((file) => /\.(html|js|css|xml|txt)$/.test(file)))
  if (/@gmail\.com|\/Users\//.test(read(file))) problems.push(`${file}: something private`)

console.log(problems.length ? problems.join('\n') : `${pages.length} pages, ${files.length} files, all well`)
process.exit(problems.length ? 1 : 0)
