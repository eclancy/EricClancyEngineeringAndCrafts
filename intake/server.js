// DrawFight fighter intake: receives the form at ecec.dev/draw, saves each submission as a
// folder of photos plus the answers, and emails a copy to Eric.
//
// The DrawFight game sends three things here: a fighter (POST /api/draw, the same as the form), a
// stage drawn in the game (POST /api/draw/stage), and a suggestion typed in the game (POST
// /api/draw/suggest). DrawPets sends a grown-up's bug report or idea (POST /api/draw/pets), saved
// under /data/drawpets-feedback. Fighters are saved at the top of /data as always; stages under
// /data/stages, suggestions under /data/suggestions. Each one is emailed to Eric.
//
// Runs as its own container next to the site (see docker-compose.yml). The site's nginx
// forwards /api/draw here. Submissions live in /data, a folder on the server outside the
// deployed app, so a deploy never touches them. DrawFight's tools/intake/pull_submissions.sh
// copies them down for Claude Code to rig.
//
// Deliberately small: no framework, one dependency (busboy, for the file upload).

import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import Busboy from 'busboy'

const PORT = 3000
const DATA = process.env.DATA_DIR || '/data'
const MAIL_TO = process.env.MAIL_TO || 'eric@ecec.dev'
const MAIL_FROM = process.env.MAIL_FROM || 'DrawFight <drawfight@ecec.dev>'
const RESEND_API_KEY = process.env.RESEND_API_KEY || ''

// The form itself sends at most 8 photos. The DrawFight game sends more: a fighter drawn in it
// can go as one picture per layer, a body part on each, plus pages for the things it uses. Host
// nginx caps a whole request at 60 MB, and the game keeps under that.
const MAX_FILES = 24
const MAX_FILE_BYTES = 12 * 1024 * 1024
const MAX_FIELD_CHARS = 2000
const IMAGE_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/heic': '.heic',
  'image/heif': '.heif',
}

// The type a picture is sent as is only the sender's word, so its first bytes decide what it is.
// Anything that is not really a photo is turned away, rather than saved and emailed to Eric under
// a photo's name. A real photo sent as the wrong type is filed as what it is: the DrawFight game
// sends every picture it can't name from its extension as a PNG, so a phone's HEIC arrives as one.
const PNG_START = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
const HEIF_BRANDS = {
  heic: 'image/heic',
  heix: 'image/heic',
  heim: 'image/heic',
  heis: 'image/heic',
  hevc: 'image/heic',
  hevx: 'image/heic',
  hevm: 'image/heic',
  hevs: 'image/heic',
  mif1: 'image/heif',
  msf1: 'image/heif',
}

function photoType(data) {
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'image/jpeg'
  if (data.subarray(0, 8).equals(PNG_START)) return 'image/png'
  if (
    data.toString('latin1', 0, 4) === 'RIFF' &&
    data.toString('latin1', 8, 12) === 'WEBP'
  )
    return 'image/webp'
  const brand = data.toString('latin1', 8, 12)
  if (data.toString('latin1', 4, 8) === 'ftyp' && Object.hasOwn(HEIF_BRANDS, brand))
    return HEIF_BRANDS[brand]
  return null
}

// Never fill the server's disk: the site needs room to run and to deploy. Below this much free
// space nothing more is taken in, and Eric is told, once a day while it lasts.
const MIN_FREE_BYTES = Number(process.env.INTAKE_MIN_FREE_GB || 3) * 1024 ** 3
const FULL_ALERT_MS = 24 * 60 * 60 * 1000
let lastFullAlert = 0

async function diskFull() {
  const { bavail, bsize } = await fs.statfs(DATA)
  const free = bavail * bsize
  if (free >= MIN_FREE_BYTES) return false
  if (Date.now() - lastFullAlert > FULL_ALERT_MS) {
    lastFullAlert = Date.now()
    tellFull(free).catch((err) => console.error(`disk-full email failed: ${err.message}`))
  }
  return true
}

async function tellFull(free) {
  const gb = (free / 1024 ** 3).toFixed(1)
  console.log(`only ${gb} GB free on the server: turning submissions away`)
  if (!RESEND_API_KEY) return
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [MAIL_TO],
      subject: 'The ecec.dev server is nearly full: drawings are being turned away',
      html:
        `<p style="font-family:sans-serif">Only ${gb} GB is free on the ecec.dev server, so the ` +
        `DrawFight form, the games' bug reports and DrawPets' feedback are turned away until ` +
        `there is more than ${MIN_FREE_BYTES / 1024 ** 3} GB again. Submissions already saved ` +
        `are in /var/lib/drawfight-submissions; <code>docker system df</code> shows what ` +
        `else is taking the room. This email comes at most once a day while it lasts.</p>`,
    }),
  })
}

// The questions on the form, in order, with the headings the answers are filed under.
const QUESTIONS = [
  ['name', 'Fighter name'],
  ['artist', 'Drawn by'],
  ['age', 'Age (if they said)'],
  ['what', 'What are they?'],
  ['amazing', 'AMAZING at'],
  ['terrible', 'TERRIBLE at'],
  ['coolest', 'Coolest move (neutral special)'],
  ['reach', 'Move for reaching someone far away (side special)'],
  ['recover', 'Move for getting back onto the stage (up special)'],
  ['protect', 'Move that protects them (down special)'],
  ['story', 'Their story (why they fight for a place on the fridge)'],
  ['like', 'What they are like (hobbies, attitude, how they talk, he/she/they)'],
  ['catchphrase', 'Catchphrase (said when they taunt)'],
  ['skins', 'Another look (a skin they drew or an idea, for this fighter or another)'],
  ['extra', 'Anything else'],
]

// A stage drawn in the game: the same kind of sheet, about a place to fight instead.
const STAGE_QUESTIONS = [
  ['name', 'Stage name'],
  ['artist', 'Drawn by'],
  ['age', 'Age (if they said)'],
  ['what', 'Where is it?'],
  ['ground', 'What can you stand on?'],
  ['hazards', 'Any hazards?'],
  ['moving', 'Do any parts move?'],
  ['look', 'What is it like there?'],
  ['extra', 'Anything else'],
]

// What a fighter, a stage and a suggestion are called, in the email and on the server.
const KINDS = {
  fighter: { questions: QUESTIONS, folder: '', noun: 'fighter' },
  stage: { questions: STAGE_QUESTIONS, folder: 'stages', noun: 'stage' },
}

// A few submissions an hour from one address is plenty for a person and useless to a bot.
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000
const recent = new Map()

function rateLimited(ip) {
  const now = Date.now()
  const times = (recent.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.set(ip, times)
  if (times.length >= RATE_LIMIT) return true
  times.push(now)
  return false
}

function slug(text, fallback = 'fighter') {
  return (
    String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || fallback
  )
}

// photo-1.png, photo-2.png ... in the order sent, each keeping the name it came with after its
// number: photo-1-fighter-head.png. The DrawFight game names every layer after the body part on
// it, and the importer matches parts to bones by name, so the name is worth more than the number.
function pictureName(file, i) {
  const name = slug(String(file.original || '').replace(/\.[a-z0-9]+$/i, ''), '')
  return `photo-${i + 1}${name ? `-${name}` : ''}${file.ext}`
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

function parse(req) {
  return new Promise((resolve, reject) => {
    const fields = {}
    const files = []
    let failed = null
    let bb
    try {
      bb = Busboy({
        headers: req.headers,
        limits: {
          files: MAX_FILES,
          fileSize: MAX_FILE_BYTES,
          fields: 30,
          fieldSize: MAX_FIELD_CHARS * 4,
        },
      })
    } catch (err) {
      reject(err)
      return
    }
    bb.on('field', (name, value) => {
      fields[name] = String(value).slice(0, MAX_FIELD_CHARS).trim()
    })
    bb.on('file', (name, stream, info) => {
      if (!Object.hasOwn(IMAGE_TYPES, info.mimeType)) {
        failed = failed || 'Only photos can be sent (JPG, PNG, WEBP or HEIC).'
        stream.resume()
        return
      }
      const chunks = []
      stream.on('data', (c) => chunks.push(c))
      stream.on('limit', () => {
        failed = failed || 'One of the photos is too big. Each one has to be under 12 MB.'
      })
      stream.on('end', () => {
        const data = Buffer.concat(chunks)
        const mime = photoType(data)
        if (!mime) {
          failed = failed || 'Only photos can be sent (JPG, PNG, WEBP or HEIC).'
          return
        }
        files.push({ ext: IMAGE_TYPES[mime], mime, original: info.filename, data })
      })
    })
    bb.on('filesLimit', () => {
      failed = failed || `Please send ${MAX_FILES} photos or fewer.`
    })
    bb.on('close', () =>
      failed ? reject(new Error(failed)) : resolve({ fields, files }),
    )
    bb.on('error', reject)
    req.pipe(bb)
  })
}

function sheet(fields, id, kind = KINDS.fighter) {
  const lines = [
    `# ${fields.name || `Unnamed ${kind.noun}`}`,
    '',
    `Submitted ${new Date().toISOString()} (${id})`,
    '',
  ]
  for (const [key, label] of kind.questions) {
    if (key === 'name') continue
    lines.push(`## ${label}`, '', fields[key] || '(left blank)', '')
  }
  return lines.join('\n')
}

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  )
}

async function email(fields, files, id, kind = KINDS.fighter) {
  if (!RESEND_API_KEY) return 'skipped (no RESEND_API_KEY)'
  const rows = kind.questions
    .filter(([k]) => k !== 'name')
    .map(
      ([k, label]) =>
        `<h3 style="margin:18px 0 4px;font-family:sans-serif">${escapeHtml(label)}</h3>` +
        `<p style="margin:0;font-family:sans-serif;white-space:pre-wrap">${escapeHtml(fields[k] || '(left blank)')}</p>`,
    )
    .join('')
  const html =
    `<h2 style="font-family:sans-serif">New DrawFight ${kind.noun}: ${escapeHtml(fields.name || 'Unnamed')}</h2>` +
    rows +
    `<p style="font-family:sans-serif;color:#666;margin-top:24px">${files.length} photo(s) attached. Saved on the server as <code>${kind.folder ? kind.folder + '/' : ''}${id}</code>; in Claude Code, ask to check for new fighters.</p>`
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [MAIL_TO],
      subject: `New DrawFight ${kind.noun}: ${fields.name || 'Unnamed'}${fields.artist ? ` (by ${fields.artist})` : ''}`,
      html,
      attachments: files.map((f, i) => ({
        filename: pictureName(f, i),
        content: f.data.toString('base64'),
      })),
    }),
  })
  // Resend's id for the email goes in the log: "sent" only means Resend took it, and the id is
  // what finds it on resend.com/emails to see whether it was delivered or bounced.
  if (!response.ok)
    return `failed (${response.status}: ${(await response.text()).slice(0, 200)})`
  const { id: resendId } = await response.json().catch(() => ({}))
  return `sent to ${MAIL_TO} (resend id ${resendId || 'unknown'})`
}

// Which game a report came from, for its subject line. An allowlist rather than the raw field, so a
// form on the open internet cannot write its own email subject. A report without one is DrawFight's,
// which sent no game field before this existed, and keeps exactly the subject it always had.
//
// The Last Wizard: Survivors is keyed by its old name, The One He Missed, on purpose and for good:
// the game's "Report a bug" and its Spell Index vote page both post game=The One He Missed, and
// the copies already installed always will. Only the subject says the name it has now.
const REPORT_GAMES = {
  'The One He Missed': 'The Last Wizard: Survivors bug report',
  DrawFight: 'DrawFight suggestion',
  DrawPets: 'DrawPets bug report',
  'Wizard Wars': 'Wizard Wars bug report',
}

// A game's name from before it was renamed, and its key above. Kept on purpose: The Last
// Wizard: Survivors was first called Wizard Survivors, and every copy installed before its first
// rename still sends game=Wizard Survivors with its bug reports. Those are filed and titled with
// the rest of that game's.
const RENAMED_GAMES = {
  'Wizard Survivors': 'The One He Missed',
}

const has = (table, key) => Object.prototype.hasOwnProperty.call(table, key)

// A bug report can bring one screenshot of the game, which the player saw and chose to send. Only
// the first picture is kept, saved next to the report as screenshot<ext> and attached to the email.
async function screenshot(files, dir) {
  const shot = files[0]
  if (!shot) return { attachments: [], note: '' }
  const filename = `screenshot${shot.ext}`
  await fs.writeFile(path.join(dir, filename), shot.data)
  return {
    filename,
    attachments: [{ filename, content: shot.data.toString('base64') }],
    note: ' A screenshot is attached.',
  }
}

// A suggestion typed in the game: who sent it, if they said, and the idea - saved, and emailed.
async function suggestion(fields, files, res) {
  const idea = fields.suggestion || ''
  if (!idea) return send(res, 400, { error: 'Write your idea first.' })
  const named = has(RENAMED_GAMES, fields.game) ? RENAMED_GAMES[fields.game] : fields.game
  const game = has(REPORT_GAMES, named) ? named : 'DrawFight'
  // The Spell Index vote page (public/the-last-wizard-survivors/spell-index) posts here as The
  // One He Missed (the game's key above) with kind "vote", so its email says it is a vote from
  // that page, not a bug report from the game. Only that pair is read; every other post keeps
  // the email it always had.
  const vote = game === 'The One He Missed' && fields.kind === 'vote'
  const title = vote ? 'The Last Wizard: Survivors Spell Index vote' : REPORT_GAMES[game]
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const id = `${stamp}-${slug(fields.name, 'someone')}-${crypto.randomBytes(3).toString('hex')}`
  const dir = path.join(DATA, 'suggestions', id)
  await fs.mkdir(dir, { recursive: true })
  const shot = await screenshot(files, dir)
  const record = {
    id,
    submitted: new Date().toISOString(),
    name: fields.name || '',
    suggestion: idea,
    version: fields.version || '',
    game,
    screenshot: shot.filename || null,
  }
  await fs.writeFile(path.join(dir, 'suggestion.json'), JSON.stringify(record, null, 2))
  await fs.writeFile(
    path.join(dir, 'suggestion.md'),
    `# ${title} from ${record.name || 'someone'}\n\nSubmitted ${record.submitted} (${id}), game version ${record.version || 'unknown'}\n\n${idea}\n`,
  )

  let mail = 'skipped (no RESEND_API_KEY)'
  if (RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: MAIL_FROM,
          to: [MAIL_TO],
          subject: `${title}${record.name ? ` from ${record.name}` : ''}`,
          html:
            `<h2 style="font-family:sans-serif">${escapeHtml(title)}${record.name ? ` from ${escapeHtml(record.name)}` : ''}</h2>` +
            `<p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(idea)}</p>` +
            `<p style="font-family:sans-serif;color:#666;margin-top:24px">${vote ? 'Sent from the Spell Index vote page on ecec.dev' : `Sent from the game, version ${escapeHtml(record.version || 'unknown')}`}. Saved on the server as <code>suggestions/${id}</code>.${shot.note}</p>`,
          attachments: shot.attachments,
        }),
      })
      mail = response.ok ? `sent to ${MAIL_TO}` : `failed (${response.status})`
    } catch (err) {
      mail = `failed (${err.message})`
    }
  }
  console.log(`saved suggestion ${id}, email ${mail}`)
  return send(res, 200, { ok: true })
}

// DrawPets' feedback (its FeedbackScreen): a bug or an idea from a grown-up. DrawPets is for kids,
// so the game asks for no name and nothing personal (DrawPets .ai/sharing.md), and this keeps
// only the message, its kind, the game's version and platform, and a screenshot of the game if
// the grown-up turned that on and saw it first - no address, no name.
const PET_KINDS = { bug: 'bug report', idea: 'idea', other: 'message' }
const PETS_FROM = 'DrawPets <drawpets@ecec.dev>'

async function petsFeedback(fields, files, res) {
  const message = fields.message || ''
  if (!message) return send(res, 400, { error: 'Write a message first.' })
  const kind = PET_KINDS[fields.kind] ? fields.kind : 'other'
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const id = `${stamp}-${kind}-${crypto.randomBytes(3).toString('hex')}`
  const dir = path.join(DATA, 'drawpets-feedback', id)
  await fs.mkdir(dir, { recursive: true })
  const shot = await screenshot(files, dir)
  const record = {
    id,
    submitted: new Date().toISOString(),
    kind,
    message,
    version: (fields.version || '').slice(0, 20),
    platform: (fields.platform || '').slice(0, 20),
    screenshot: shot.filename || null,
  }
  await fs.writeFile(path.join(dir, 'feedback.json'), JSON.stringify(record, null, 2))

  let mail = 'skipped (no RESEND_API_KEY)'
  if (RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: PETS_FROM,
          to: [MAIL_TO],
          subject: `DrawPets ${PET_KINDS[kind]}`,
          html:
            `<h2 style="font-family:sans-serif">A DrawPets ${PET_KINDS[kind]}</h2>` +
            `<p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(message)}</p>` +
            `<p style="font-family:sans-serif;color:#666;margin-top:24px">Sent from DrawPets ${escapeHtml(record.version || 'unknown')} on ${escapeHtml(record.platform || 'unknown')}. Saved on the server as <code>drawpets-feedback/${id}</code>.${shot.note}</p>`,
          attachments: shot.attachments,
        }),
      })
      mail = response.ok ? `sent to ${MAIL_TO}` : `failed (${response.status})`
    } catch (err) {
      mail = `failed (${err.message})`
    }
  }
  console.log(`saved drawpets feedback ${id}, email ${mail}`)
  return send(res, 200, { ok: true })
}

async function handle(req, res) {
  if (req.method === 'GET' && req.url === '/api/draw/health')
    return send(res, 200, { ok: true })
  if (req.method !== 'POST' || !req.url.startsWith('/api/draw'))
    return send(res, 404, { error: 'Not found' })
  const route = req.url.split('?')[0].replace(/\/+$/, '')

  const ip = String(req.headers['x-real-ip'] || req.socket.remoteAddress || '')
  if (rateLimited(ip))
    return send(res, 429, {
      error: 'That is a lot of fighters! Please wait a while before sending another.',
    })
  if (await diskFull())
    return send(res, 503, {
      error: 'We can’t take any more drawings right now. Please try again in a few days.',
    })

  let parsed
  try {
    parsed = await parse(req)
  } catch (err) {
    return send(res, 400, {
      error: err.message || 'Something went wrong reading the form.',
    })
  }
  const { fields, files } = parsed

  // The hidden "website" field is invisible to people; only bots fill it in. Pretend it worked.
  if (fields.website) return send(res, 200, { ok: true })
  if (route === '/api/draw/suggest') return suggestion(fields, files, res)
  if (route === '/api/draw/pets') return petsFeedback(fields, files, res)
  const kind = route === '/api/draw/stage' ? KINDS.stage : KINDS.fighter
  if (!fields.name) return send(res, 400, { error: `Your ${kind.noun} needs a name.` })
  if (files.length === 0)
    return send(res, 400, { error: 'Add at least one photo of the drawing.' })

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const id = `${stamp}-${slug(fields.name)}-${crypto.randomBytes(3).toString('hex')}`
  const dir = path.join(DATA, kind.folder, id)
  await fs.mkdir(dir, { recursive: true })
  await Promise.all(
    files.map((f, i) => fs.writeFile(path.join(dir, pictureName(f, i)), f.data)),
  )
  const answers = Object.fromEntries(kind.questions.map(([k]) => [k, fields[k] || '']))
  await fs.writeFile(
    path.join(dir, 'answers.json'),
    JSON.stringify(
      { id, kind: kind.noun, submitted: new Date().toISOString(), ...answers },
      null,
      2,
    ),
  )
  await fs.writeFile(path.join(dir, 'sheet.md'), sheet(fields, id, kind))

  let mail
  try {
    mail = await email(fields, files, id, kind)
  } catch (err) {
    mail = `failed (${err.message})`
  }
  console.log(`saved ${kind.noun} ${id}: ${files.length} photo(s), email ${mail}`)
  return send(res, 200, { ok: true })
}

http
  .createServer((req, res) => {
    handle(req, res).catch((err) => {
      console.error(err)
      send(res, 500, { error: 'Something went wrong on our end. Please try again.' })
    })
  })
  .listen(PORT, () =>
    console.log(
      `drawfight intake on :${PORT}, saving to ${DATA}, email ${RESEND_API_KEY ? 'on' : 'off'}`,
    ),
  )
