import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const app = readFileSync(resolve(root, 'src/App.jsx'), 'utf8')
const html = readFileSync(resolve(root, 'index.html'), 'utf8')
const css = readFileSync(resolve(root, 'src/styles.css'), 'utf8')
const security = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'))
const notFound = readFileSync(resolve(root, 'public/404.html'), 'utf8')
const robots = readFileSync(resolve(root, 'public/robots.txt'), 'utf8')

const failures = []
const checks = []

function check(name, condition, detail = '') {
  checks.push({ name, passed: Boolean(condition) })
  if (!condition) failures.push(`${name}${detail ? `: ${detail}` : ''}`)
}

const ids = new Set([
  ...[...app.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  ...[...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
])
const localLinks = [
  ...[...app.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1]),
  ...[...html.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1]),
]
const brokenLinks = [...new Set(localLinks.filter((id) => !ids.has(id)))]

check('Exactly one H1 exists', (app.match(/<h1\b/g) ?? []).length === 1)
check('All local anchor links resolve', brokenLinks.length === 0, brokenLinks.join(', '))
check('Mobile menu controls an existing navigation region', app.includes('aria-controls="menu-principal"') && app.includes('id="menu-principal"'))
check('FAQ buttons expose their controlled answer regions', app.includes('aria-controls={`faq-answer-${index}`}') && app.includes('id={`faq-answer-${index}`}'))
check('Reduced-motion support is present', css.includes('prefers-reduced-motion: reduce'))
check('Focus-visible styling is present', css.includes(':focus-visible'))
check('Portuguese document language is declared', /<html lang="pt-BR">/.test(html))
check('Page title and meta description exist', /<title>[^<]+<\/title>/.test(html) && /name="description"/.test(html))

const assetPaths = [
  ...new Set([
    ...[...app.matchAll(/["'](\/images\/[^"']+)["']/g)].map((match) => match[1]),
    ...[...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)]
      .map((match) => match[1])
      .filter((path) => path.startsWith('/favicon.')),
  ]),
]
const missingAssets = assetPaths.filter((path) => !existsSync(resolve(root, 'public', path.slice(1))))
check('All statically referenced public assets exist', missingAssets.length === 0, missingAssets.join(', '))

const images = [...app.matchAll(/<img\b[^>]*>/g)].map((match) => match[0])
const imagesWithoutAlt = images.filter((tag) => !/\balt=/.test(tag))
check('All JSX images declare alt text (empty alt is allowed for decoration)', imagesWithoutAlt.length === 0)

const newTabLinks = [...app.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0])
const unsafeNewTabLinks = newTabLinks.filter((tag) => !/rel="[^"]*noopener[^"]*"/.test(tag))
check('External new-tab links use noopener', unsafeNewTabLinks.length === 0)

check('No old brand palette tokens remain in the app stylesheet', !/--(sand|sand-bright|green|green-deep|coral)\b|#F4EFE8|#2D3A32|#E46B45/i.test(css))
check('Object imagery uses modern WebP assets', !/\/images\/objects\/[^'"]+\.png/i.test(app))

for (const result of checks) {
  process.stdout.write(`${result.passed ? 'PASS' : 'FAIL'}  ${result.name}\n`)
}

if (failures.length) {
  process.stderr.write(`\nStatic audit failed:\n- ${failures.join('\n- ')}\n`)
  process.exitCode = 1
} else {
  process.stdout.write(`\nStatic audit passed (${checks.length} checks).\n`)
}
