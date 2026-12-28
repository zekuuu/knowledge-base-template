#!/usr/bin/env node
// Knowledge base helper. Needs Node.js 20 or newer and no packages. Run "kb.mjs help" for the commands.

import { execFileSync, execSync } from 'node:child_process'
import { cpSync, existsSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

/** The version of the template that this file came from, and where to find newer ones. */
const VERSION = '0.2.0'
const TEMPLATE_URL = 'https://github.com/zekuuu/where-were-we'

/** The line at the top of AGENTS.md and CLAUDE.md that stops work until setup is finished. */
const SETUP_LINE = /^> \*\*Setup check, before anything else:\*\*.*\n\n?/m

const KB = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const ROOT = dirname(KB)
const LOGS = join(KB, '08-Logs')
const SESSIONS = join(LOGS, 'Agent-Sessions')
const ADRS = join(KB, '06-Decisions')
const TEMPLATES = join(KB, '07-AI-Agents', 'Templates')
const FACTS = join(KB, '00-Project-Core', 'Facts-Sheet.md')
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const STAMP = new RegExp(`(${DAYS.join('|')}), (${MONTHS.join('|')}) (\\d{1,2}), (\\d{4}) — (\\d{2}):(\\d{2})`)

// ---------- small helpers ----------

const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n')
/** Writes text and keeps the line endings the file already had. */
function write(p, text) {
  const crlf = existsSync(p) && readFileSync(p, 'utf8').includes('\r\n')
  writeFileSync(p, crlf ? text.replace(/\n/g, '\r\n') : text)
}
const rel = (p) => relative(ROOT, p).replace(/\\/g, '/')
function config() {
  const path = join(KB, '07-AI-Agents', 'kb.config.json')
  try {
    return JSON.parse(read(path))
  } catch (e) {
    throw new Error(`${rel(path)} cannot be read: ${e.message}`)
  }
}
const md = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : [])
const sessionLogs = () => md(SESSIONS).filter((f) => f !== 'README.md')
const adrFiles = () => md(ADRS).filter((f) => /^ADR-\d{3,}-/.test(f))
/** Makes a file name. Latin letters lose their accents; other scripts keep their marks, which can be vowels. */
const slug = (s) => s.normalize('NFKD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC').replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '').trim().replace(/[\s-]+/g, '-')
function git(args) {
  try {
    return execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 })
  } catch {
    return null
  }
}

/** The same without a shell, for arguments that hold paths or signs a shell would change. */
function gitWith(...args) {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024 })
  } catch {
    return null
  }
}

/** Uncommitted files of this project as { code, path }, or null outside a Git repository. */
function changedFiles() {
  const status = git('status --porcelain -z --untracked-files=all -- .')
  if (status === null) return null
  // Git reports paths from the top of the repository, which can be above this project.
  const prefix = (git('rev-parse --show-prefix') ?? '').trim()
  const files = []
  const entries = status.split('\0').filter(Boolean)
  for (let i = 0; i < entries.length; i++) {
    const code = entries[i].slice(0, 2)
    files.push({ code, path: entries[i].slice(3 + prefix.length) })
    // A renamed file is followed by its old name.
    if (/[RC]/.test(code)) i++
  }
  return files
}

function clock(date = new Date()) {
  const { timezone, timezoneLabel } = config()
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: timezone, weekday: 'long', year: 'numeric', month: 'long', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(date).map((p) => [p.type, p.value]),
  )
  const month = String(MONTHS.indexOf(parts.month) + 1).padStart(2, '0')
  return {
    stamp: `${parts.weekday}, ${parts.month} ${parts.day}, ${parts.year} — ${parts.hour}:${parts.minute} ${timezoneLabel}`,
    day: `${parts.year}-${month}-${parts.day}`,
  }
}

/** The moment that a written timestamp names, or null. */
function moment(text) {
  const m = text.match(STAMP)
  if (!m) return null
  const local = Date.UTC(+m[4], MONTHS.indexOf(m[2]), +m[3], +m[5], +m[6])
  const shown = clock(new Date(local)).stamp.match(STAMP)
  return local - (Date.UTC(+shown[4], MONTHS.indexOf(shown[2]), +shown[3], +shown[5], +shown[6]) - local)
}

/** The page with new text between <!-- name:start --> and <!-- name:end -->. */
function fillBlock(path, name, body) {
  const text = read(path)
  const re = new RegExp(`(<!-- ${name}:start -->\\n)[\\s\\S]*?(<!-- ${name}:end -->)`)
  if (!re.test(text)) throw new Error(`${rel(path)}: the line <!-- ${name}:start --> or <!-- ${name}:end --> is missing. Put it back.`)
  return text.replace(re, (_, a, b) => `${a}${body}\n${b}`)
}

// ---------- decisions ----------

function readAdr(file) {
  const text = read(join(ADRS, file))
  const [, num, title] = text.match(/^# ADR-(\d+):?\s*(.+)$/m) ?? [null, file.match(/\d+/)[0], file]
  const field = (name) => (text.match(new RegExp(`^\\*\\*${name}:\\*\\*[ \\t]*(.*)$`, 'm'))?.[1] ?? '').trim()
  return { file, text, num, title: title.trim(), status: field('Status'), date: field('Date') }
}
function adrTable() {
  const rows = adrFiles().map(readAdr).map((a) => `| [${a.num}](${a.file}) | ${a.title.replace(/\|/g, '\\|')} | ${a.status.replace(/\|/g, '\\|')} | ${a.date} |`)
  return ['| ADR | Title | Status | Date |', '|---|---|---|---|', ...rows].join('\n')
}
const adrIndexText = () => fillBlock(join(ADRS, 'ADR-Index.md'), 'kb:adrs', adrTable())

// ---------- facts ----------

function factsTable() {
  const rows = [`| Decision records (ADRs) | ${adrFiles().length} | \`06-Decisions/\` |`]
  for (const f of config().facts) {
    let value
    try {
      const out = execSync(f.command, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }).trim()
      value = f.count === 'lines' ? (out ? out.split(/\r?\n/).length : 0) : out.replace(/\s+/g, ' ')
    } catch {
      value = 'command failed'
    }
    rows.push(`| ${f.name} | ${value} | \`${f.command.replace(/\|/g, '\\|')}\` |`)
  }
  return ['| Fact | Value | Source |', '|---|---|---|', ...rows].join('\n')
}
const withoutCountTime = (s) => s.replace(/^Counted .*\n\n/m, '')
const factsText = () => fillBlock(FACTS, 'kb:facts', `Counted ${clock().stamp}.\n\n${factsTable()}`)

// ---------- issues ----------

const OPEN = ['FIX', 'AUDIT', 'DOC', 'DECIDE', 'LATER']
const NOTES = ['NOTE', 'VERIFY']
const issueFiles = () => md(LOGS).filter((f) => /Issues-and-TODOs\.md$/.test(f)).map((f) => join(LOGS, f))
const COUNT_LINE = /^Open: FIX .*\(updated .*\)\s*$/m

/** Blanks code so that examples are not counted or link-checked. Keeps line numbers. */
function prose(text) {
  let fenced = false
  return text.split('\n').map((line) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced
      return ''
    }
    return fenced ? '' : line.replace(/`[^`]*`/g, '')
  })
}
function countIssues(file) {
  const lines = prose(read(file))
  const open = (t) => lines.filter((l) => new RegExp(`^\\s*(?:-|\\d+\\.) \\[ \\] \\*\\*\\[${t}\\]\\*\\*`).test(l)).length
  const note = (t) => lines.filter((l) => new RegExp(`^\\s*- \\*\\*\\[${t}\\]\\*\\*`).test(l)).length
  // The archive belongs to the main file; a split file such as Backend-Issues-and-TODOs.md may have its own.
  const archive = join(LOGS, basename(file).replace('Issues-and-TODOs', 'Issues-Done-Archive'))
  const done = [file, archive].filter(existsSync).flatMap((p) => prose(read(p))).filter((l) => /^\s*(?:-|\d+\.) \[x\] \*\*\[DONE\]\*\*/i.test(l)).length
  return `Open: ${OPEN.map((t) => `${t} ${open(t)}`).join(' · ')} | Notes: ${NOTES.map((t) => `${t} ${note(t)}`).join(' · ')} | Done: ${done}`
}

// ---------- agent files ----------

const claudeFrom = (agents) =>
  agents.replace(/^# AGENTS\.md/m, '# CLAUDE.md').replace('`CLAUDE.md` is an exact copy of it', '`AGENTS.md` is an exact copy of it')

// ---------- check ----------

function anchors(text) {
  const seen = new Map()
  const out = new Set()
  for (const line of prose(text)) {
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/)
    if (!heading) continue
    const base = heading[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/ /g, '-')
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    out.add(n ? `${base}-${n}` : base)
  }
  return out
}
/** A link as a file name. A badly written one stays as it is, and is then reported as missing. */
function decoded(link) {
  try {
    return decodeURIComponent(link)
  } catch {
    return link
  }
}
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === 'node_modules' || e.name === '.git' || e.name === '.obsidian') return []
    const p = join(dir, e.name)
    return e.isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []
  })
}
const value = (text, name) => {
  const m = text.match(new RegExp(`^\\**${name}:\\**[ \\t]*([\\s\\S]*?)(?=\\n\\**[A-Z][A-Za-z/ ]{2,30}:|(?![\\s\\S]))`, 'm'))
  return m ? m[1].trim() : null
}

/** The files that a page names in code marks or links, and the folders on its "Covers" line. */
function named(page, text) {
  const plain = text.replace(/^\s*(```|~~~)[\s\S]*?^\s*\1/gm, '')
  const clean = (s) => s.trim().replace(/^\.?\//, '').replace(/:\d+(-\d+)?$/, '')
  const files = [
    ...[...plain.matchAll(/`([^`\n]+)`/g)].map((m) => clean(m[1])),
    ...[...plain.matchAll(/\]\(\s*<?([^)\s>#]+)/g)].filter((m) => !/^[a-z][a-z0-9+.-]*:/i.test(m[1])).map((m) => rel(resolve(dirname(page), decoded(m[1])))),
  ]
  const covers = plain.match(/^\*\*Covers:\*\*(.*)$/m)?.[1] ?? ''
  return { files: new Set(files), folders: [...covers.matchAll(/`([^`]+\/)`/g)].map((m) => clean(m[1])) }
}

const DAY = 24 * 60 * 60 * 1000
/** Pages whose files changed more than a day after "Last checked". The day leaves room for work that is committed later. */
function stalePages() {
  const pages = walk(KB).filter((p) => !p.startsWith(TEMPLATES) && !p.startsWith(LOGS) && !p.startsWith(ADRS)).flatMap((p) => {
    const text = read(p)
    const line = text.match(/^\*\*Last checked:\*\*(.*)$/m)?.[1] ?? ''
    const at = /not filled in yet/.test(line) ? null : moment(line)
    return at === null ? [] : [{ p, at, ...named(p, text) }]
  })
  if (!pages.length) return []
  const since = Math.min(...pages.map((p) => p.at))
  const history = gitWith('-c', 'core.quotePath=false', 'log', `--since=${Math.floor(since / 1000)}`, '--format=@%ct', '--name-only', '--relative', '--', '.')
  if (history === null) return []
  const times = new Map()
  let when = 0
  for (const line of history.split('\n')) {
    if (/^@\d+$/.test(line)) when = +line.slice(1) * 1000
    else if (line && !times.has(line)) times.set(line, when)
  }
  for (const { path } of changedFiles() ?? []) times.set(path, fileTime(path) ?? Date.now())
  const outside = [...times].filter(([f]) => !f.startsWith(`${rel(KB)}/`))
  return pages.flatMap(({ p, at, files, folders }) => {
    const later = (from) => outside.filter(([f, t]) => t > from + DAY && (files.has(f) || folders.some((d) => f.startsWith(d)))).sort((a, b) => b[1] - a[1])
    if (!later(at).length) return []
    // A page that was committed late was still checked together with the work it was committed with.
    const committed = +(gitWith('log', '-1', '--format=%ct', '-G', '^\\*\\*Last checked:', '--', rel(p)) ?? 0) * 1000
    const from = Math.max(at, committed)
    const found = later(from)
    if (!found.length) return []
    const [file, time] = found[0]
    const days = Math.round((time - at) / DAY)
    return [`${rel(p)}: ${file} ${existsSync(join(ROOT, file)) ? 'changed' : 'was removed'} ${days} day${days === 1 ? '' : 's'} after "Last checked"${found.length > 1 ? `, and ${found.length - 1} more` : ''}`]
  })
}

// ---------- where and why ----------

const clip = (text, max) => {
  const line = (text ?? '').replace(/\s+/g, ' ').trim()
  return line.length > max ? `${[...line].slice(0, max - 3).join('').trimEnd()}...` : line
}
/** Session logs, newest first. */
const history = () => sessionLogs().map((f) => {
  const text = read(join(SESSIONS, f))
  const get = (name) => value(text, name) ?? ''
  return { f, text, get, when: get('Date/Day/Time'), at: moment(get('Date/Day/Time')) ?? (Date.parse(f.slice(0, 10)) || 0) }
}).sort((a, b) => b.at - a.at || b.f.localeCompare(a.f))

/** Open items as { tag, title }, the most pressing kind first. */
function openIssues() {
  const items = issueFiles().flatMap((p) => {
    let fenced = false
    return read(p).split('\n').flatMap((line) => {
      if (/^\s*(```|~~~)/.test(line)) fenced = !fenced
      const m = fenced ? null : line.match(/^\s*(?:-|\d+\.) \[ \] \*\*\[([A-Z]+)\]\*\*\s*(.*)$/)
      return m && OPEN.includes(m[1]) ? [{ tag: m[1], title: m[2].match(/^\*\*(.+?)\*\*/)?.[1] ?? m[2] }] : []
    })
  })
  return items.sort((a, b) => OPEN.indexOf(a.tag) - OPEN.indexOf(b.tag))
}

function where() {
  const out = []
  const project = existsSync(join(ROOT, 'AGENTS.md')) ? read(join(ROOT, 'AGENTS.md')).match(/^You are working on \*\*(.+?)\*\*/m)?.[1] : null
  out.push(`${project ?? basename(ROOT)}, ${clock().stamp}`)
  const changed = changedFiles()
  if (changed) {
    const paths = changed.map((c) => c.path)
    const branch = (git('branch --show-current') ?? '').trim() || 'no branch'
    out.push(`Branch ${branch}. ${paths.length ? `${paths.length} uncommitted file(s): ${paths.slice(0, 5).join(', ')}${paths.length > 5 ? ' ...' : ''}` : 'Nothing uncommitted.'}`)
  }
  const logs = history()
  out.push('', logs.length ? 'LAST REQUESTS' : 'No session logs yet.')
  for (const l of logs.slice(0, 3)) {
    out.push(`- ${clip(l.when, 60)}, ${clip(l.get('Agent'), 40)}: ${clip(l.get('Task'), 100)} (${clip(l.get('Status'), 60)})`)
    out.push(`  Asked: ${clip(l.get('Prompt/Request'), 160)}`)
    for (const name of ['Known Issues', 'Next Steps']) if (l.get(name) && !/^(none|n\/a|-)\b\.?$/i.test(l.get(name))) out.push(`  ${name}: ${clip(l.get(name), 160)}`)
  }
  const adrs = adrFiles().map(readAdr).slice(-3).reverse()
  if (adrs.length) out.push('', 'LATEST DECISIONS', ...adrs.map((a) => `- ADR-${a.num} ${clip(a.title, 100)} (${clip(a.status, 60) || 'no status'})`))
  const open = openIssues()
  out.push('', open.length ? `OPEN (${open.length})` : 'Nothing open in the issues list.', ...open.slice(0, 5).map((i) => `- ${i.tag}: ${clip(i.title, 100)}`))
  if (open.length > 5) out.push(`- ... and ${open.length - 5} more`)
  const stale = stalePages()
  if (stale.length) out.push('', `PAGES OLDER THAN THE WORK (${stale.length})`, ...stale.slice(0, 5).map((s) => `- ${s}`))
  if (stale.length > 5) out.push(`- ... and ${stale.length - 5} more`)
  console.log(out.join('\n'))
}

function why(input) {
  if (!input) throw new Error('Give a file or folder, for example: kb why src/settings.js')
  const here = resolve(input)
  const full = existsSync(here) ? here : resolve(ROOT, input)
  const path = rel(full)
  if (!path || path.startsWith('..')) throw new Error(`${input} is not a file or folder inside this project.`)
  const folder = statSync(full, { throwIfNoEntry: false })?.isDirectory() ?? false
  const escaped = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // Older logs hold the names the file had before it was moved or renamed.
  const moves = folder ? '' : gitWith('-c', 'core.quotePath=false', 'log', '--follow', '--diff-filter=R', '--name-status', '--format=', '--', path) ?? ''
  const top = (git('rev-parse --show-prefix') ?? '').trim()
  const earlier = [...new Set([...moves.matchAll(/^R\d*\t([^\t\n]+)\t/gm)].map((m) => m[1]).filter((f) => f.startsWith(top)).map((f) => f.slice(top.length)))].filter((f) => f !== path)
  // Pages are often written without the name of the knowledge base folder.
  const inside = path.startsWith(`${rel(KB)}/`) ? [path.slice(rel(KB).length + 1)] : []
  // A name without its folder counts only when no other file has it.
  const files = (gitWith('-c', 'core.quotePath=false', 'ls-files', '--cached', '--others', '--exclude-standard') ?? '').split('\n')
  const bare = !folder && files.filter((f) => basename(f) === basename(path)).length === 1 ? [basename(path)] : []
  const exact = new RegExp(`(?<![\\p{L}\\p{N}_./-])(?:\\./)?(?:${[path, ...earlier, ...inside, ...bare].map(escaped).join('|')})${folder ? '(?=/|(?![\\p{L}\\p{N}_.-]))' : '(?![\\p{L}\\p{N}_/-]|\\.[\\p{L}\\p{N}])'}`, 'u')
  const parents = [...path.matchAll(/\//g)].map((m) => path.slice(0, m.index + 1))
  const names = (text) => exact.test(text) || text.split(/[\s,;`()]+/).some((t) => parents.includes(t.replace(/^\.\//, '')))
  const logs = history().filter((l) => names(l.get('Files Modified')))
  // A request that names many decisions was wide work, so those say little about this one file.
  const numbers = new Set(logs.flatMap((l) => {
    const cited = new Set([...`${l.get('Reason')} ${l.get('Changes Made')}`.matchAll(/ADR-(\d+)/g)].map((m) => +m[1]))
    return cited.size > 3 ? [] : [...cited]
  }))
  // Decisions that name the file come first, then the ones its requests give as their reason.
  const direct = (a) => (exact.test(a.text) ? 1 : 0)
  const adrs = adrFiles().map(readAdr).filter((a) => numbers.has(+a.num) || direct(a)).reverse().sort((a, b) => direct(b) - direct(a))
  if (!logs.length && !adrs.length) {
    console.log(`No session log or decision names ${path}. It can be older than this knowledge base, or was changed without a log. Ask the owner before you remove something that looks odd.`)
    return
  }
  console.log(`${path}: ${adrs.length} decision(s) and ${logs.length} request(s)${earlier.length ? `. Earlier name: ${earlier.join(', ')}` : ''}`)
  for (const a of adrs.slice(0, 5)) {
    const decision = a.text.match(/^## Decision\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1]
    console.log(`\nADR-${a.num} ${a.title} (${clip(a.status, 80) || 'no status'})\n  Decided: ${clip(decision, 240) || 'not written'}\n  Record:  ${rel(ADRS)}/${a.file}`)
  }
  if (adrs.length > 5) console.log(`\n... and ${adrs.length - 5} more: ${adrs.slice(5).map((a) => `ADR-${a.num}`).join(', ')}`)
  for (const l of logs.slice(0, 10)) {
    console.log(`\n${clip(l.when, 60)}, ${clip(l.get('Agent'), 40)}\n  Asked:   ${clip(l.get('Prompt/Request'), 240)}\n  Changed: ${clip(l.get('Changes Made'), 240)}`)
    if (l.get('Reason')) console.log(`  Reason:  ${clip(l.get('Reason'), 240)}`)
    console.log(`  Log:     ${rel(SESSIONS)}/${l.f}`)
  }
  if (logs.length > 10) console.log(`\n... and ${logs.length - 10} older request(s)`)
}

/** A finding for a timestamp that is missing, impossible or in the future. */
function badStamp(text) {
  if (/no clock|time not available/i.test(text)) return null
  const m = text.match(STAMP)
  if (!m) return 'has no real timestamp (use "kb now")'
  const [, weekday, month, day, year, hour, minute] = m
  const date = new Date(Date.UTC(+year, MONTHS.indexOf(month), +day, +hour, +minute))
  if (date.getUTCDate() !== +day || +hour > 23 || +minute > 59) return 'has a date or time that does not exist'
  if (DAYS[date.getUTCDay()] !== weekday) return `says ${weekday}, but that date is a ${DAYS[date.getUTCDay()]}`
  // Times written before the time zone setting changed cannot be compared with the clock of today.
  if (!text.includes(config().timezoneLabel)) return null
  const now = clock().stamp.match(STAMP)
  const local = Date.UTC(+now[4], MONTHS.indexOf(now[2]), +now[3], +now[5], +now[6])
  return date.getTime() > local + 2 * 60 * 1000 ? 'is in the future' : null
}

function check() {
  const results = []
  const report = (name, bad) => results.push({ name, bad })
  const notes = []

  // Agent files
  const agents = join(ROOT, 'AGENTS.md')
  const claude = join(ROOT, 'CLAUDE.md')
  report('AGENTS.md and CLAUDE.md match', existsSync(agents) && existsSync(claude) && claudeFrom(read(agents)) === read(claude) ? [] : ['Different or missing. Edit AGENTS.md, then run "kb sync-agents".'])

  // Session logs
  const logs = sessionLogs().map((f) => ({ f, text: read(join(SESSIONS, f)) }))
  const bad = []
  for (const { f, text } of logs) {
    if (!/^\d{4}-\d{2}-\d{2}-.+\.md$/.test(f)) bad.push(`${f}: the name must be YYYY-MM-DD-short-topic.md`)
    const when = badStamp(value(text, 'Date/Day/Time') ?? '')
    if (when) bad.push(`${f}: Date/Day/Time ${when}`)
    for (const name of ['Agent', 'Task', 'Status', 'Prompt/Request', 'Files Modified', 'Changes Made', 'Testing Performed', 'Next Steps']) {
      if (!value(text, name)) bad.push(`${f}: "${name}" is missing or empty`)
    }
    if (value(text, 'Status')?.includes('Completed / Partial')) bad.push(`${f}: choose one Status`)
  }
  report(`session logs are complete (${logs.length})`, bad)

  // Every request is logged, every change is in a changelog, old logs are untouched
  const changed = changedFiles()
  if (changed === null) notes.push('Not a Git repository, so uncommitted work was not compared with the logs.')
  else if (git(`check-ignore -q "${rel(SESSIONS)}/new.md"`) !== null) notes.push('Git ignores the session logs, so uncommitted work was not compared with them.')
  else {
    const inSessions = (c) => c.path.startsWith(`${rel(SESSIONS)}/`) && !c.path.endsWith('/README.md')
    const added = changed.filter((c) => inSessions(c) && /[?A]/.test(c.code))
    const work = changed.filter((c) => !inSessions(c))
    report('uncommitted work has a session log', work.length && !added.length ? [`${work.length} changed file(s), no new log. Run "kb log short-topic".`] : [])
    // Work can stay uncommitted across many requests, so compare with the newest log as well.
    const newest = Math.max(0, ...added.map((c) => fileTime(c.path) ?? 0))
    const later = newest ? work.filter((c) => !c.path.startsWith(rel(KB)) && fileTime(c.path) > newest + 1000).map((c) => c.path) : []
    if (later.length) notes.push(`${later.length} file(s) changed after the newest session log: ${later.slice(0, 5).join(', ')}${later.length > 5 ? ' ...' : ''}. If that was a later request, log it too.`)
    report('old session logs are unchanged', changed.filter((c) => inSessions(c) && /[MDR]/.test(c.code) && !c.code.includes('A')).map((c) => `${c.path}: add a new log instead of editing or removing this one`))
  }
  const changelogs = md(LOGS).filter((f) => /Changelog\.md$/.test(f)).map((f) => read(join(LOGS, f))).join('\n')
  report('every change is in a changelog', logs.filter(({ f, text }) => !/^none\b/i.test(value(text, 'Files Modified') ?? '') && !changelogs.includes(f)).map(({ f }) => `${f}: no changelog row links to it`))
  const rows = changelogs.split('\n').filter((l) => /^\|/.test(l) && !/^\|\s*(When|-+)/.test(l))
  report('changelog rows are complete', rows.map((l) => [l.includes('| What changed |') ? 'does not say what changed' : badStamp(l), l]).filter(([b]) => b).map(([b, l]) => `"${l.slice(0, 70)}" ${b}`))

  // Issues, decisions, facts
  report('issue counts are current', issueFiles().filter((p) => !read(p).includes(`${countIssues(p)} (`)).map((p) => `${rel(p)}: run "kb issues"`))
  report('resolved issues are in the archive', existsSync(join(LOGS, 'Issues-Done-Archive.md'))
    ? prose(read(join(LOGS, 'Issues-and-TODOs.md'))).flatMap((l, i) => (/^\s*(?:-|\d+\.) \[x\]/i.test(l) ? [`Issues-and-TODOs.md:${i + 1}: move it to Issues-Done-Archive.md`] : [])) : [])
  const adrs = adrFiles().map(readAdr)
  const sample = read(join(ADRS, 'ADR-Template.md')).split('\n').filter((l) => /^(> )?[A-Z].{20,}/.test(l))
  report(`decisions are complete (${adrs.length})`, [
    ...adrs.filter((a) => badStamp(a.date)).map((a) => `${a.file}: Date ${badStamp(a.date)}`),
    ...adrs.filter((a) => !a.status || a.status.includes(' / ')).map((a) => `${a.file}: choose one Status`),
    ...adrs.filter((a, i) => adrs.findIndex((b) => +b.num === +a.num) !== i).map((a) => `${a.file}: the number ${a.num} is used twice`),
    ...adrs.filter((a) => sample.some((l) => a.text.includes(l))).map((a) => `${a.file}: still holds text from the template`),
    ...(adrIndexText() === read(join(ADRS, 'ADR-Index.md')) ? [] : ['ADR-Index.md is out of date: run "kb adrs"']),
  ])
  const summary = read(join(ADRS, 'Decisions-Summary.md'))
  report('every decision is in the summary', adrs.filter((a) => !new RegExp(`^## (?:ADR-)?0*${+a.num}\\b`, 'm').test(summary)).map((a) => `ADR-${a.num} has no entry in Decisions-Summary.md`))
  report('counted facts are current', withoutCountTime(factsText()) === withoutCountTime(read(FACTS)) ? [] : ['Facts-Sheet.md: run "kb facts"'])

  const skills = join(ROOT, '.claude', 'skills')
  const listed = read(join(KB, '07-AI-Agents', 'Skills-Setup.md'))
  report('every skill is listed', (existsSync(skills) ? readdirSync(skills) : []).filter((d) => existsSync(join(skills, d, 'SKILL.md')) && !listed.includes(`\`${d}\``)).map((d) => `${d} is not in Skills-Setup.md`))

  // Pages
  // The project README template holds links that are right only once it is in the root.
  const pages = [...walk(KB).filter((p) => basename(p) !== 'Project-README.md'), ...md(ROOT).map((f) => join(ROOT, f))]
  const living = pages.filter((p) => !p.startsWith(SESSIONS) || basename(p) === 'README.md')
  const cache = new Map()
  const links = []
  for (const p of living) {
    prose(read(p)).forEach((line, i) => {
      for (const [, target] of line.matchAll(/\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
        if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue
        const [path, hash] = target.split('#')
        // On GitHub a link that starts with / begins at the root of the repository.
        const full = path.startsWith('/') ? join(ROOT, decoded(path)) : path ? resolve(dirname(p), decoded(path)) : p
        if (!existsSync(full)) links.push(`${rel(p)}:${i + 1}: missing ${target}`)
        else if (hash && full.endsWith('.md')) {
          if (!cache.has(full)) cache.set(full, anchors(read(full)))
          if (!cache.get(full).has(decoded(hash).toLowerCase())) links.push(`${rel(p)}:${i + 1}: no heading for #${hash}`)
        }
      }
    })
  }
  report(`links work (${living.length} pages)`, links)

  const past = /\b(no longer|not|never|removed|replaced|dropped|instead|was|were|formerly|earlier|superseded|reversed|rejected|out of scope)\b|ADR-\d/i
  const retired = config().retired
  const current = living.filter((p) => !/[\\/](06-Decisions|08-Logs|\d\d-Project-Documents)[\\/]/.test(p))
  report('nothing retired is described as current', current.flatMap((p) => prose(read(p)).flatMap((line, i) =>
    past.test(line) ? [] : retired.filter((r) => new RegExp(r.pattern, 'i').test(line)).map((r) => `${rel(p)}:${i + 1}: ${r.what}`))))
  report('setup is finished', [
    ...(existsSync(join(ROOT, 'SETUP.md')) ? ['SETUP.md is still here. Finish its steps, then run "kb finish".'] : []),
    ...[agents, claude].filter((p) => existsSync(p) && SETUP_LINE.test(read(p))).map((p) => `${rel(p)} still has the "Setup check" line. Run "kb finish".`),
  ])
  report('no setup markers are left', living.filter((p) => p !== join(ROOT, 'SETUP.md') && !p.startsWith(TEMPLATES)).flatMap((p) => prose(read(p)).flatMap((l, i) => (/\{\{(PROJECT_NAME|OWNER|NOW)\}\}/.test(l) ? [`${rel(p)}:${i + 1}`] : []))))

  const secret = /(^|\/)(\.env(\..+)?|id_rsa.*|.+\.(pem|key|p12|pfx|jks|keystore)|credentials\.json|service-account.*\.json|token\.json|\.npmrc|\.pypirc|\.netrc)$/i
  report('no secret files are tracked by Git', (git('ls-files') ?? '').split('\n').filter((f) => secret.test(f) && !/\.(example|sample|template)$/i.test(f)))

  const unfilled = living.filter((p) => !p.startsWith(TEMPLATES) && /^> To fill:|\| To fill \||\(not filled in yet\)/m.test(prose(read(p)).join('\n')))
  if (unfilled.length) notes.push(`${unfilled.length} page(s) are not filled in yet${unfilled.length > 15 ? '' : `: ${unfilled.map((p) => basename(p, '.md') === 'README' ? basename(dirname(p)) : basename(p, '.md')).join(', ')}`}.`)

  const stale = stalePages()
  if (stale.length) notes.push([`${stale.length} page(s) are older than the work they describe. Compare each with the work, correct it, then update "Last checked".`, ...stale.slice(0, 15), ...(stale.length > 15 ? [`... and ${stale.length - 15} more`] : [])].join('\n      '))

  for (const r of results) {
    console.log(`${r.bad.length ? 'FAIL' : 'PASS'}  ${r.name}`)
    r.bad.slice(0, 30).forEach((b) => console.log(`      ${b}`))
    if (r.bad.length > 30) console.log(`      ... and ${r.bad.length - 30} more`)
  }
  notes.forEach((n) => console.log(`NOTE  ${n}`))
  const failed = results.filter((r) => r.bad.length).length
  console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks passed.')
  return failed ? 1 : 0
}

// ---------- commands ----------

function create(path, text) {
  if (existsSync(path)) throw new Error(`${rel(path)} already exists. Choose another name.`)
  writeFileSync(path, text)
  console.log(rel(path))
}

/** Reads the JSON that Claude Code sends to a hook. */
const hookInput = () => {
  try {
    return JSON.parse(readFileSync(0, 'utf8'))
  } catch {
    return {}
  }
}
const fileTime = (p) => statSync(join(ROOT, p), { throwIfNoEntry: false })?.mtimeMs ?? null
/** What Git sees now, to compare the start and the end of a request. */
function snapshot() {
  const files = changedFiles()
  return files && { head: (git('rev-parse --verify HEAD') ?? '').trim(), files: Object.fromEntries(files.map((f) => [f.path, fileTime(f.path)])) }
}
const marker = (id) => join(tmpdir(), `kb-request-${String(id ?? 'none').replace(/[^\w-]/g, '')}`)

const commands = {
  now: () => console.log(clock().stamp),
  where,
  why: (words) => why(words.join(' ').trim()),
  version: () => console.log(`Where Were We ${VERSION}\n${TEMPLATE_URL}`),
  log(words) {
    const topic = slug(words.join(' ')).toLowerCase()
    if (!topic) throw new Error('Give a short topic, for example: kb log fix-login-error')
    const { stamp, day } = clock()
    const name = `${day}-${topic}.md`
    create(join(SESSIONS, name), read(join(TEMPLATES, 'Session-Log.md')).replace('TIMESTAMP', stamp))
    console.log(`\nIf a file changed, add this on top of the Changelog table:\n| ${stamp} | What changed | [session](Agent-Sessions/${name}) |`)
  },
  adr(words) {
    const title = words.join(' ').trim()
    if (!title) throw new Error('Give a title, for example: kb adr Use one shared calendar')
    const num = String(Math.max(0, ...adrFiles().map((f) => +f.match(/\d+/)[0])) + 1).padStart(3, '0')
    const text = read(join(ADRS, 'ADR-Template.md')).replace('# ADR-NNN: Title', () => `# ADR-${num}: ${title}`).replace('TIMESTAMP', clock().stamp)
    create(join(ADRS, `ADR-${num}-${slug(title)}.md`), text)
    console.log(`\nFill it in, add "## ${num} ${title}" to Decisions-Summary.md, then run "kb adrs" and "kb facts".`)
  },
  adrs: () => write(join(ADRS, 'ADR-Index.md'), adrIndexText()),
  facts: () => write(FACTS, factsText()),
  issues() {
    for (const p of issueFiles()) {
      const text = read(p)
      const counts = countIssues(p)
      if (!COUNT_LINE.test(text)) throw new Error(`${rel(p)}: the "Open: FIX ..." line is missing.`)
      if (!text.includes(`${counts} (`)) write(p, text.replace(COUNT_LINE, () => `${counts} (updated ${clock().stamp})`))
      console.log(`${basename(p)}: ${counts}`)
    }
  },
  'sync-agents': () => write(join(ROOT, 'CLAUDE.md'), claudeFrom(read(join(ROOT, 'AGENTS.md')))),
  refresh() {
    commands.adrs()
    commands.facts()
    commands.issues()
  },
  // Setting the code instead of exiting lets every line reach a slow terminal first.
  check() {
    process.exitCode = check()
  },

  // Claude Code reminders, set in .claude/settings.json.
  /** Gives a new session the screen of "kb where". It stays silent on any problem, because work can start without it. */
  'hook-start'() {
    if (existsSync(join(ROOT, 'SETUP.md'))) return
    try {
      console.log('Where this project was left, from "kb where":\n')
      where()
    } catch {}
  },
  'hook-request'() {
    writeFileSync(marker(hookInput().session_id), JSON.stringify(snapshot()))
    if (existsSync(join(ROOT, 'SETUP.md'))) console.log('This knowledge base is not set up yet. Before any other task, tell the owner and finish SETUP.md. If the owner is changing the template itself, go on without it.')
    console.log(`The real time is ${clock().stamp}. If this request changes anything, log it in ${rel(SESSIONS)}/ before you finish (AGENTS.md, "After you finish").`)
  },
  'hook-finish'() {
    const input = hookInput()
    const saved = marker(input.session_id)
    // Setup writes its one log at the end.
    if (existsSync(join(ROOT, 'SETUP.md'))) return
    if (input.stop_hook_active || input.permission_mode === 'plan' || !existsSync(saved)) return
    const before = JSON.parse(readFileSync(saved, 'utf8'))
    const now = snapshot()
    if (!before || !now) return
    // Files that differ from the start of the request, including ones that were committed since.
    const committed = before.head && now.head !== before.head ? (git(`diff --name-only --relative -z ${before.head} ${now.head}`) ?? '').split('\0').filter(Boolean) : []
    const paths = new Set([...Object.keys(before.files), ...Object.keys(now.files), ...committed])
    const touched = [...paths].filter((p) => !(p in before.files) || fileTime(p) !== before.files[p])
    const isLog = (p) => p.startsWith(`${rel(SESSIONS)}/`)
    // Read the folder as well, because Git may be set to ignore the logs.
    const started = statSync(saved).mtimeMs
    const logged = touched.some(isLog) || sessionLogs().some((f) => statSync(join(SESSIONS, f)).mtimeMs >= started)
    if (logged || !touched.some((p) => !isLog(p))) return
    console.error(`Files changed, but no session log was written for this request. Create one with "node ${rel(KB)}/07-AI-Agents/tools/kb.mjs log short-topic", fill it in, and add the Changelog row. If the files were changed only by a pull or by someone else, say so and finish.`)
    process.exitCode = 2
  },
  /** The last step of SETUP.md. */
  finish() {
    if (read(join(KB, 'README.md')).includes('{{PROJECT_NAME}}')) throw new Error('The setup command has not run yet. Follow SETUP.md from the start. Nothing was changed.')
    for (const p of ['AGENTS.md', 'CLAUDE.md'].map((f) => join(ROOT, f)).filter(existsSync)) write(p, read(p).replace(SETUP_LINE, ''))
    rmSync(join(ROOT, 'SETUP.md'), { force: true })
    console.log('Setup is finished. SETUP.md and the "Setup check" line in AGENTS.md and CLAUDE.md are gone. Run "kb check".')
  },
  setup(args) {
    const { values: opt } = parseArgs({
      args,
      options: { name: { type: 'string' }, owner: { type: 'string' }, add: { type: 'string' }, folder: { type: 'string' }, timezone: { type: 'string' }, 'tz-label': { type: 'string' } },
    })
    if (!read(join(KB, 'README.md')).includes('{{PROJECT_NAME}}')) throw new Error('This knowledge base is already set up. Nothing was changed.')
    if (!opt.name?.trim() || !opt.owner?.trim()) throw new Error('Give --name and --owner. SETUP.md explains each option.')
    const optional = join(ROOT, 'optional-folders')
    const offered = existsSync(optional) ? readdirSync(optional) : []
    if (opt.add === undefined) throw new Error('Give --add with the folders the owner chose, such as --add "Planning, Brand", or --add none. Nothing was changed.')
    const names = opt.add.trim().toLowerCase() === 'none' ? [] : opt.add.split(',').map((s) => s.trim()).filter(Boolean)
    const wanted = new Set(names.map((s) => {
      const found = offered.find((d) => d.toLowerCase() === slug(s).toLowerCase())
      if (!found) throw new Error(`There is no optional folder "${s}". Choose from: ${offered.join(', ')}. Nothing was changed.`)
      return found
    }))
    // Chosen folders are numbered in the order given, after the ones already there. A folder the project has keeps its number.
    const present = readdirSync(KB).filter((d) => /^\d\d-/.test(d))
    let last = Math.max(...present.map((d) => Number(d.slice(0, 2))))
    const numbered = new Map(offered.flatMap((d) => present.filter((p) => p.slice(3) === d).map((p) => [d, p])))
    for (const s of wanted) if (!numbered.has(s)) numbered.set(s, `${String(++last).padStart(2, '0')}-${s}`)
    const name = opt.name.trim()
    const folder = opt.folder ?? (slug(name) ? `${slug(name)}-Knowledge-Base` : 'Knowledge-Base')
    if (!/^[\p{L}\p{N}][\p{L}\p{M}\p{N}._-]*$/u.test(folder)) throw new Error('--folder may hold letters, numbers, dots, hyphens and underscores only.')
    const target = join(ROOT, folder)
    if (target !== KB && existsSync(target)) throw new Error(`${folder} already exists. Nothing was changed.`)
    const settings = config()
    if (opt.timezone) Object.assign(settings, { timezone: opt.timezone, timezoneLabel: opt['tz-label'] ?? opt.timezone })
    else if (opt['tz-label']) settings.timezoneLabel = opt['tz-label']
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: settings.timezone })
    } catch {
      throw new Error(`Unknown time zone "${settings.timezone}". Use a name such as Europe/Paris.`)
    }

    // Renaming comes first: if a program holds the folder open, it fails before anything else changes.
    if (target !== KB) {
      try {
        renameSync(KB, target)
      } catch (e) {
        throw new Error(`Could not rename ${basename(KB)} (${e.code}). Close Obsidian and other programs that use it, then run setup again. Nothing was changed.`)
      }
    }
    const at = (...p) => join(target, ...p)
    writeFileSync(at('07-AI-Agents', 'kb.config.json'), `${JSON.stringify(settings, null, 2)}\n`)
    // A page the project already has is never overwritten.
    wanted.forEach((dir) => cpSync(join(optional, dir), at(numbered.get(dir)), { recursive: true, force: false }))
    const tool = at('07-AI-Agents', 'tools', 'kb.mjs')
    const stamp = execFileSync(process.execPath, [tool, 'now'], { encoding: 'utf8' }).trim()
    const fill = (text) => {
      // A table row that links to a folder this project does not have is dropped.
      for (const [dir, to] of numbered) text = text.replaceAll(`[\`${dir}\`](../optional-folders/`, `[\`${to}\`](../optional-folders/`).replaceAll(`../optional-folders/${dir}/`, `${to}/`)
      text = text.split('\n').filter((l) => !(l.startsWith('|') && l.includes('../optional-folders/'))).join('\n')
      text = text.replace(/(^\| \[`\d\d-.*\n)+/gm, (rows) => `${rows.trimEnd().split('\n').sort().join('\n')}\n`)
      const words = { PROJECT_NAME: name, OWNER: opt.owner.trim(), NOW: stamp }
      return text.replace(/\{\{(PROJECT_NAME|OWNER|NOW)\}\}/g, (_, key) => words[key]).replace(/(?<![\w-])Knowledge-Base(?=\/)/g, () => folder)
    }
    // Only the template's own files are filled in. Other files in an existing project are not touched.
    const own = ['AGENTS.md', 'CLAUDE.md', '.claude/settings.json'].map((p) => join(ROOT, p))
    for (const p of [...walk(target), ...own.filter(existsSync)]) write(p, fill(read(p)))
    const readme = join(ROOT, 'README.md')
    const fresh = existsSync(readme) && /^# Where Were We$/m.test(read(readme))
    if (fresh || !existsSync(readme)) writeFileSync(readme, read(at('07-AI-Agents', 'Templates', 'Project-README.md')))
    // Pictures for the template's own README.
    rmSync(join(ROOT, 'template-assets'), { recursive: true, force: true })
    // The template's changelog lists changes to the template, not to the project.
    const changes = join(ROOT, 'CHANGELOG.md')
    if (fresh && existsSync(changes) && read(changes).includes('changes to Where Were We')) rmSync(changes)
    // The template's license must not become the license of the project. A license the owner already wrote stays.
    const license = join(ROOT, 'LICENSE')
    if (fresh && existsSync(license) && read(license).startsWith('MIT No Attribution')) rmSync(license)
    execFileSync(process.execPath, [tool, 'refresh'], { stdio: 'ignore' })
    rmSync(optional, { recursive: true, force: true })
    console.log(`Set up "${name}" in ${folder}, from template version ${VERSION}. Optional folders added: ${[...wanted].map((d) => numbered.get(d)).join(', ') || 'none'}. Continue with the next step in SETUP.md.`)
  },
  help() {
    console.log(`kb <command>

  where             Where were we? The last requests, decisions, open items and old pages on one screen
  why path          The decisions and requests behind a file or folder
  now               Print the real timestamp
  log short-topic   Create a session log
  adr Short title   Create the next decision record
  adrs              Rebuild the ADR index
  facts             Recount the automatic facts
  issues            Recount the issue summary
  refresh           adrs + facts + issues
  finish            Last step of SETUP.md: delete it, and the "Setup check" line that points to it
  sync-agents       Overwrite CLAUDE.md with a copy of AGENTS.md
  check             Check everything; changes nothing
  version           Print the template version this knowledge base came from`)
  },
}

const [name = 'help', ...rest] = process.argv.slice(2)
if (!Object.hasOwn(commands, name)) {
  console.error(`Unknown command: ${name}. Run "kb help".`)
  process.exit(1)
}
try {
  commands[name](rest)
} catch (e) {
  console.error(e.message)
  process.exit(1)
}
