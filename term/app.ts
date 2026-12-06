// odonckers.dev in a terminal: the same pages as the web site, driven with the same Neovim keys.
// term/server.mjs starts one of these per SSH visitor, each on its own terminal. Run it locally with
// `npm run term`. The pages come from term/build/content.ts, which scripts/term.mjs builds from src/content.
import {
  createMarkdown,
  drawLines,
  type Frame,
  type Key,
  type Line,
  paint,
  type StyleInput,
  runApp,
  split,
  text,
  truncate,
  widthOf,
} from "./.tui/packages/tui/src/index.ts"
import { built, nav, pages } from "./build/content.ts"

const QUIT = "Close the laptop. Call someone you like."
const WIDTH = 88 // the longest a line of text gets, as on the web
const FIELD: StyleInput = { fg: "#1c1a14", bg: "#f3cd3a" } // the web header's yellow field
const BAR: StyleInput = { fg: "#efede6", bg: "#2b2a26" } // the statusline
const COMMANDS = ["help", "journal", "now", "writing", "projects", "stack", "values", "home", "q"]
const names = Object.keys(pages)

let page = "home"
let offset = 0
let back: { page: string; offset: number }[] = []
let mode: "NORMAL" | "COMMAND" = "NORMAL"
let command = ""
let message = `Built ${built}. Press ? for keys.`
let pending = "" // the first key of a two-key command, such as gg
let lines: Line[] = []
let laidOut = ""
let markdown: ReturnType<typeof createMarkdown> | null = null
let height = 0 // rows of page on screen, for half-page moves

function open(name: string, keepHistory = true) {
  if (!pages[name]) return say(`E492: No such page: ${name}`)
  if (keepHistory && name !== page) back.push({ page, offset })
  if (back.length > 50) back = back.slice(-50)
  page = name
  offset = 0
  say("")
}

function say(text: string) {
  message = text
}

/** The first page whose name is `arg`, or starts with it. */
function find(arg: string) {
  return names.find((n) => n === arg) ?? names.find((n) => n.startsWith(arg))
}

function run(raw: string): boolean {
  const cmd = raw.trim().replace(/^:/, "")
  if (!cmd) return false
  const [head, ...rest] = cmd.split(/\s+/)
  const arg = rest.join(" ")
  if (/^(q|q!|qa|qa!|wq|x|quit)$/.test(head)) return true
  if (head === "w") say("Nothing to write. It’s all Markdown in the repo.")
  else if (head === "h" || head === "help") open("help")
  else if (head === "$") offset = Number.MAX_SAFE_INTEGER
  else if (/^\d+$/.test(head)) offset = Math.max(0, Number(head) - 1)
  else if ((head === "e" || head === "edit") && arg) {
    const hit = find(arg)
    if (hit) open(hit)
    else say(`E492: No such file: ${arg}`)
  } else if (pages[head]) open(head)
  else say(`E492: Not an editor command: ${cmd}`)
  return false
}

/** Tab in the command line: finish the command or the page name. */
function complete() {
  const [head, arg = ""] = command.split(/\s+/, 2)
  if (head === "e" || head === "edit") {
    const hits = names.filter((n) => n.startsWith(arg))
    if (hits.length) command = `${head} ${hits[0]}`
    if (hits.length > 1) say(hits.slice(0, 8).join("  ") + (hits.length > 8 ? "  …" : ""))
  } else {
    const hit = COMMANDS.find((c) => c.startsWith(head))
    if (hit) command = hit
  }
}

/** Rows of the page where a heading starts. */
function headings() {
  const rows: number[] = []
  const source = pages[page].md.split("\n")
  // The layout keeps the order of the source, so the nth heading row is the nth line laid out bold
  // after a blank one. Find them from the laid-out text instead: a row whose text is a heading's.
  const titles = new Set(source.filter((l) => /^#{1,3} /.test(l)).map((l) => l.replace(/^#+ /, "").trim()))
  lines.forEach((line, i) => {
    const row = line.map((s) => s.text).join("").trim()
    if (titles.has(row)) rows.push(i)
  })
  return rows
}

function normal(key: Key, frame: Frame): boolean {
  const t = key.text
  const max = Math.max(0, lines.length - height)
  if (pending === "g") {
    pending = ""
    if (t === "g") offset = 0
    return true
  }
  if (t === ":") {
    mode = "COMMAND"
    command = ""
    say("")
  } else if (t === "j" || key.name === "down") offset++
  else if (t === "k" || key.name === "up") offset--
  else if ((key.ctrl && key.base === "d") || key.name === "pagedown" || t === " ") offset += Math.max(1, height >> 1)
  else if ((key.ctrl && key.base === "u") || key.name === "pageup") offset -= Math.max(1, height >> 1)
  else if ((key.ctrl && key.base === "f")) offset += height
  else if ((key.ctrl && key.base === "b")) offset -= height
  else if (t === "G" || key.name === "end") offset = max
  else if (t === "g") pending = "g"
  else if (key.name === "home") offset = 0
  else if (t === "}") offset = headings().find((r) => r > offset) ?? max
  else if (t === "{") offset = [...headings()].reverse().find((r) => r < offset) ?? 0
  else if (t === "?") open("help")
  else if ((key.ctrl && key.base === "o") || key.name === "backspace") {
    const last = back.pop()
    if (last) {
      page = last.page
      offset = last.offset
      say("")
    } else say("Already at the first page.")
  } else if (key.name === "tab") {
    const i = nav.indexOf(page)
    open(key.shift ? (i <= 0 ? "home" : nav[i - 1]) : nav[(i + 1) % nav.length])
  } else if (t === "q") say("Type :q and press Enter to leave.")
  else if (key.name === "escape") say("")
  else return false
  frame.redraw()
  return true
}

function commandKey(key: Key, frame: Frame): boolean {
  if (key.name === "escape" || (key.ctrl && key.base === "c")) {
    mode = "NORMAL"
  } else if (key.name === "enter") {
    mode = "NORMAL"
    if (run(command)) {
      app.stop()
      return true
    }
  } else if (key.name === "tab") complete()
  else if (key.name === "backspace") {
    if (command) command = command.slice(0, -1)
    else mode = "NORMAL"
  } else if (key.text && !key.ctrl && !key.alt) command += key.text
  frame.redraw()
  return true
}

function view(frame: Frame) {
  markdown ??= createMarkdown(frame.styles, frame.theme)
  const [top, body, status, bottom] = split(frame.rect, "rows", [1, -1, 1, 1])

  // Header: the name on the yellow field, then the areas of the site.
  paint(frame, top, FIELD)
  let x = text(frame, top.x + 1, top.y, "owen donckers", { ...FIELD, bold: true })
  x += 2
  for (const name of nav) {
    if (x + widthOf(name) + 1 > top.x + top.columns) break
    const here = name === page
    x = text(frame, x, top.y, ` ${name} `, here ? { fg: FIELD.bg, bg: FIELD.fg, bold: true } : FIELD)
  }

  // The page, as wide as the web's text column, in the middle.
  const columns = Math.min(WIDTH, body.columns - 4)
  const left = body.x + Math.max(2, (body.columns - columns) >> 1)
  const key = `${page}:${columns}`
  if (key !== laidOut) {
    lines = markdown.lines(pages[page].md, columns)
    laidOut = key
  }
  height = body.rows - 1
  const max = Math.max(0, lines.length - height)
  offset = Math.max(0, Math.min(offset, max))
  drawLines(frame, { x: left, y: body.y + 1, columns, rows: height }, lines, offset)

  // Statusline, as on the web: mode, file, message, how far down.
  paint(frame, status, BAR)
  const pct = max === 0 ? "All" : offset === 0 ? "Top" : offset >= max ? "Bot" : `${Math.round((offset / max) * 100)}%`
  let sx = text(frame, status.x, status.y, ` ${mode} `, { fg: FIELD.fg, bg: FIELD.bg, bold: true })
  sx = text(frame, sx + 1, status.y, pages[page].file, BAR)
  const right = ` ${pct} `
  text(frame, status.x + status.columns - widthOf(right), status.y, right, BAR)
  void sx

  // Command line, or the last message.
  if (mode === "COMMAND") {
    text(frame, bottom.x, bottom.y, `:${command}`)
    frame.cursor = { x: bottom.x + 1 + widthOf(command), y: bottom.y }
  } else {
    text(frame, bottom.x, bottom.y, truncate(message, bottom.columns), { dim: true })
  }
}

const app = runApp({
  view,
  keys: (key, frame) => (mode === "COMMAND" ? commandKey(key, frame) : normal(key, frame)),
  theme: {
    primary: { fg: 3, bold: true },
    success: { fg: 2, bold: true },
    destructive: { fg: 1, bold: true },
    muted: { dim: true },
    highlight: { inverse: true },
    selected: { bold: true },
    code: { fg: 6 },
    link: { fg: 4, underline: true },
    heading: { fg: 3, bold: true },
    border: { dim: true },
    match: { fg: 0, bg: 3 },
  },
})

// What :q leaves on the screen once the app has given the terminal back.
app.done().then(() => {
  process.stdout.write(`\n  ${QUIT}\n  Then, if you have work for an agent: https://odonckers.dev\n\n`)
})
