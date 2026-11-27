#!/usr/bin/env node
// Сборка лекционных слайдов: project/lectures/<id>/slides.md ->
// public/lectures/<id>/index.html, public/lectures/<id>.{pdf,pptx}
//
//   node scripts/build.mjs                   все лекции, все форматы
//   node scripts/build.mjs 01-intro          одна лекция (можно несколько)
//   node scripts/build.mjs --list            список лекций
//   node scripts/build.mjs --serve 01-intro  предпросмотр с автообновлением
//   --html / --pdf / --pptx                  только выбранные форматы
//
// Переменные окружения:
//   CHROME_PATH    путь к Chrome/Chromium (иначе используется Playwright)
//   OUT_DIR        каталог результата (по умолчанию <repo>/public/lectures)

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repo = resolve(root, '..', '..')
const outDir = resolve(process.env.OUT_DIR ?? join(repo, 'public', 'lectures'))
const executable = process.platform === 'win32' ? 'slidev.cmd' : 'slidev'
const slidevBin = join(root, 'node_modules', '.bin', executable)

const args = process.argv.slice(2)
const valueOptions = ['--host', '--port']
const flags = new Set(args.filter((a) => a.startsWith('--')))
const wanted = args
  .filter((a, index) => !a.startsWith('--') && !valueOptions.includes(args[index - 1]))
  .map((a) => a.replace(/\/+$/, ''))

function die(message) {
  console.error(`Ошибка: ${message}`)
  process.exit(1)
}

function option(name) {
  const index = args.indexOf(name)
  if (index < 0) return undefined
  const value = args[index + 1]
  if (!value || value.startsWith('--')) die(`для ${name} укажите значение`)
  return value
}

const host = option('--host')
const port = option('--port')
if (port && (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535))
  die(`некорректный порт «${port}»`)
if ((host || port) && !flags.has('--serve')) die('--host и --port поддерживаются только с --serve')

function lectures({ withHidden = false } = {}) {
  return readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(root, e.name, 'slides.md')))
    .map((e) => e.name)
    .filter((name) => withHidden || !name.startsWith('_'))
    .sort()
}

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  for (const name of ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable', 'microsoft-edge']) {
    const found = spawnSync('which', [name], { encoding: 'utf8' })
    if (found.status === 0) return found.stdout.trim()
  }
  return null
}

function slidev(slidevArgs) {
  const result = spawnSync(slidevBin, slidevArgs, {
    cwd: root,
    stdio: ['ignore', 'inherit', 'inherit'],
    env: process.env,
  })
  if (result.error) die(result.error.message)
  if (result.status !== 0) die(`slidev завершился с кодом ${result.status}`)
}

if (flags.has('--list')) {
  console.log(lectures().join('\n'))
  process.exit(0)
}

if (!existsSync(slidevBin)) die('зависимости не установлены: выполните `make setup`')

const all = lectures({ withHidden: true })
const targets = wanted.length ? wanted : lectures()
for (const id of targets) {
  if (!all.includes(id)) die(`лекция «${id}» не найдена. Доступные: ${all.join(', ') || '—'}`)
}
if (!targets.length) {
  console.log('Лекций пока нет: создайте первую командой `make lecture-new LECTURE=01-intro`.')
  process.exit(0)
}

if (flags.has('--serve')) {
  if (targets.length !== 1) die('для предпросмотра укажите одну лекцию')
  const serveArgs = ['--open', join(root, targets[0], 'slides.md')]
  if (port) serveArgs.push('--port', port)
  if (host && host !== 'localhost') serveArgs.push('--remote', '--bind', host)
  slidev(serveArgs)
  process.exit(0)
}

const formats = ['html', 'pdf', 'pptx'].filter((format) => (
  flags.has(`--${format}`) || !['--html', '--pdf', '--pptx'].some((flag) => flags.has(flag))
))
mkdirSync(outDir, { recursive: true })
const browser = findBrowser()

for (const id of targets) {
  const input = join(root, id, 'slides.md')
  const name = id.replace(/^_/, '')
  for (const format of formats) {
    if (format === 'html') {
      slidev(['build', input, '--out', join(outDir, name), '--base', './', '--router-mode', 'hash'])
      continue
    }
    const output = join(outDir, `${name}.${format}`)
    const extra = [
      ...(format === 'pdf' ? ['--with-toc'] : []),
      ...(browser ? ['--executable-path', browser] : []),
    ]
    slidev(['export', input, '--output', output, '--format', format, ...extra])
  }
}
console.log(`\nГотово: ${outDir}`)
