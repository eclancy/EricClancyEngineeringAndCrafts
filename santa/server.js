// Secret Santa sign-ups for ecec.dev/secretsanta2026. Friends sign up with their name, email and a
// few answers for their Santa. When Eric makes the call, the draw puts everyone in one random
// circle (nobody gets themself, and no two people get each other) and emails each person who
// they're buying for, with that person's answers and some ideas to get them started.
//
//   GET  /api/santa/state               the event, its questions, and whether the draw has happened
//   POST /api/santa/signup              { name, email, answers, website: '' } -> emails a link
//   GET  /api/santa/me?t=…              your sign-up (and, after the draw, who you're buying for)
//   POST /api/santa/me?t=…              { name, answers } -> saves changes
//   POST /api/santa/leave?t=…           takes you out (before the draw)
//   POST /api/santa/admin-link          emails Eric (MAIL_TO) the organizer's link
//   GET  /api/santa/admin?k=…           who's signed up (never answers or who has whom)
//   POST /api/santa/admin/draw?k=…      the draw: pairs everyone and emails them all
//   POST /api/santa/admin/resend?k=…    { id } -> emails one person their assignment again
//   POST /api/santa/admin/remove?k=…    { id } -> takes someone out; after the draw, their Santa
//                                       gets their giftee instead, so the circle stays whole
//
// The organizer page never shows who has whom or anyone's answers, so the organizer can play too.
//
// Everything lives in /data/santa.json (a Docker named volume, see docker-compose.yml). No IP
// addresses, and emails and answers never go to the logs. Only reachable through the web
// container's nginx.

import http from 'node:http'
import { randomBytes, randomInt } from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

const PORT = Number(process.env.PORT || 3004)
const DATA = process.env.DATA_DIR || '/data'
const FILE = path.join(DATA, 'santa.json')
const SITE = process.env.SITE_URL || 'https://ecec.dev'
const PAGE = `${SITE}/secretsanta2026/`
const RESEND_API_KEY = process.env.RESEND_API_KEY || ''
const MAIL_FROM = process.env.SANTA_MAIL_FROM || 'Secret Santa <santa@ecec.dev>'
const MAIL_TO = process.env.MAIL_TO || 'eric@ecec.dev'
const REPLY_TO = process.env.SANTA_REPLY_TO || 'eric@ecec.dev'

// --- The event ----------------------------------------------------------------------------------

const EVENT = {
  title: 'Nerds Secret Santa 2026',
  budget: 'about $30',
  signupsClose: 'Sunday, December 6',
  drawDate: 'Monday, December 7',
  party: "the New Year's party on December 31st",
}

// Every question is optional: two or three good answers help a Santa more than twenty short ones.
// Open-ended on purpose, each with examples, and aimed at gifts rather than at getting to know
// someone: what they'd like for about $30, the thing they'd never buy themself, and what to avoid.
// `id`s are stored with the answers, so change the wording freely but keep the ids.
const QUESTIONS = [
  {
    id: 'into',
    label: 'What are you into right now?',
    hint: "Hobbies, games, shows, fandoms: whatever you've been spending your time on lately.",
    example:
      "Baldur's Gate 3, rewatching Doctor Who, learning to bind books, your latest D&D campaign",
  },
  {
    id: 'wish',
    label: "Name a few things you'd be happy to get for around $30.",
    hint: 'The more specific the better: a thing, a brand, a link. Your Santa can pick one or riff on it.',
    example:
      'A dot grid notebook, a Lego Botanicals set, nice gel pens, any Brandon Sanderson hardcover',
  },
  {
    id: 'never',
    label: "What's something you'd love but would never buy for yourself?",
    hint: 'A nicer version of something you use every day, a treat, a little splurge.',
    example:
      'Artist-grade watercolors, a fancy fountain pen ink, a special edition of a favorite book',
  },
  {
    id: 'read',
    label: 'What do you love to read?',
    hint: "Genres, authors, a series you're partway through. Paper, ebook or audiobook?",
    example:
      'Cozy fantasy and sci-fi, anything by Becky Chambers, halfway through Discworld. Paperbacks please!',
  },
  {
    id: 'make',
    label: 'Do you make things? What would you love supplies for?',
    hint: "Art, crafts, cosplay, minis, baking, anything. Supplies you're running low on, or something you've wanted to try.",
    example: 'I crochet (worsted weight, warm colors) and want to try linocut printing',
  },
  {
    id: 'treats',
    label: 'Favorite snacks, treats or drinks?',
    hint: 'Sweet or savory, coffee or tea, a candy, a restaurant you love.',
    example: 'Sour gummies, chai, anything matcha, Thai food',
  },
  {
    id: 'love',
    label: 'Anything you collect, or an animal, character or style you love?',
    hint: 'Handy for small gifts and homemade ones.',
    example: 'Frogs, anything Studio Ghibli, enamel pins, cottagecore, moths',
  },
  {
    id: 'wishlist',
    label: 'Got a wishlist, or a store you love?',
    hint: 'Paste a link or two (Steam, Amazon, Goodreads, Etsy), or name a shop.',
    example: 'https://store.steampowered.com/wishlist/… or the local game store',
    short: true,
  },
  {
    id: 'avoid',
    label: 'Anything your Santa should avoid?',
    hint: "Allergies, things you don't like, stuff you already have too much of.",
    example: 'Allergic to nuts, no more mugs please, I already own every Pratchett',
  },
  {
    id: 'else',
    label: 'Anything else your Santa should know?',
    hint: 'Sizes, your pets, an inside joke, your hero.',
    example: 'I wear a medium. My cat is named Pancake.',
  },
]

// Shown to each Santa with their giftee's answers: people often do not know their giftee well.
const IDEAS = [
  'Start from their "around $30" list or wishlist. Buying something they named is never a miss.',
  'A book they will love: a new one by an author they named, the next in their series, or a nice edition of a favorite. Tuck in a bookmark.',
  'Supplies for what they make: good paper, paints, pens, yarn in colors they like, or a starter kit for the craft they want to try.',
  'Upgrade something they use every day: their favorite snack in a fancy version, nicer socks, a good pen.',
  'A small bundle beats one big thing: a few of their favorite treats, plus something with their favorite animal or character on it.',
  'Homemade is welcome: baked goods, a drawing or print, a zine, something knit, painted or 3D printed.',
  'Still stuck? Ask someone who knows them, quietly. Do not give it away!',
]

const MAX = { name: 60, email: 200, answer: 1000, people: 80 }

// --- Storage: one small JSON file, written whole and swapped in, one write at a time. ---------

let db = { adminKey: null, drawnAt: null, people: [] }
let writing = Promise.resolve()

async function load() {
  try {
    db = { ...db, ...JSON.parse(await fs.readFile(FILE, 'utf8')) }
  } catch (err) {
    if (err.code !== 'ENOENT') throw err
  }
  if (!db.adminKey) {
    db.adminKey = token()
    await save()
  }
}

function save() {
  writing = writing.then(async () => {
    const tmp = `${FILE}.tmp`
    await fs.writeFile(tmp, JSON.stringify(db, null, 2))
    await fs.rename(tmp, FILE)
  })
  return writing
}

const token = () => randomBytes(24).toString('base64url')
const byToken = (t) => (t ? db.people.find((p) => p.token === t) : undefined)
const byId = (id) => db.people.find((p) => p.id === id)

// --- Email -----------------------------------------------------------------------------------

// Without a Resend key (running locally), emails are printed instead of sent.
async function send(messages) {
  if (!messages.length) return
  if (!RESEND_API_KEY) {
    for (const m of messages)
      console.log(`[dry run] to ${m.to[0]}: ${m.subject}\n${m.text}\n`)
    return
  }
  for (let i = 0; i < messages.length; i += 100) {
    const response = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messages.slice(i, i + 100)),
    })
    if (!response.ok)
      throw new Error(`Resend ${response.status}: ${await response.text()}`)
  }
}

const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )

const RED = '#b3261e'
const INK = '#2b2118'

function html(heading, blocks, button) {
  return `<!doctype html><html><body style="margin:0;background:#f7f1e6;font-family:Georgia,'Times New Roman',serif;color:${INK}">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="margin:0 0 6px;font:600 12px system-ui,Segoe UI,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:${RED}">${escape(EVENT.title)}</p>
<h1 style="font-size:26px;margin:0 0 18px;line-height:1.25">${heading}</h1>
${blocks.join('\n')}
${button ? `<p style="margin:24px 0"><a href="${button.href}" style="background:${RED};color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font:700 15px system-ui,Segoe UI,sans-serif;display:inline-block">${button.label}</a></p>` : ''}
<p style="margin:30px 0 0;font:13px system-ui,Segoe UI,sans-serif;color:#7a6c5d">Questions? Just reply to this email.</p></div></body></html>`
}

const p = (s) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.5">${s}</p>`

const rules = () =>
  `Budget: ${EVENT.budget}. Homemade gifts are welcome too. Bring your gift to ${EVENT.party} in a trash bag, with your giftee's name on a sticky note. We hand the gifts out anonymously and everyone tries to guess who their Santa was.`

const answered = (person) => QUESTIONS.filter((q) => person.answers[q.id])

function answersBlock(person) {
  const rows = answered(person)
  if (!rows.length)
    return p(
      `<em>${escape(person.name)} didn't answer any questions, so the ideas below are your friends. Asking around quietly helps too.</em>`,
    )
  return rows
    .map(
      (q) =>
        `<p style="margin:0 0 4px;font:600 13px system-ui,Segoe UI,sans-serif;color:#7a6c5d">${escape(q.label)}</p>
<p style="margin:0 0 16px;font-size:16px;line-height:1.5;white-space:pre-wrap">${escape(person.answers[q.id])}</p>`,
    )
    .join('\n')
}

function signupEmail(person) {
  const link = `${PAGE}#t=${person.token}`
  return {
    from: MAIL_FROM,
    to: [person.email],
    reply_to: REPLY_TO,
    subject: `You're in: ${EVENT.title}`,
    html: html(
      `You're in, ${escape(person.name)}!`,
      [
        p(
          `Sign-ups close ${EVENT.signupsClose}. On ${EVENT.drawDate}, names get drawn and you'll get an email saying who you're buying for, with their answers.`,
        ),
        p(
          'Thought of something else your Santa should know? The button below opens your answers so you can change them, any time.',
        ),
        p(escape(rules())),
      ],
      { href: link, label: 'See or change your answers' },
    ),
    text: `You're in, ${person.name}!\n\nSign-ups close ${EVENT.signupsClose}. On ${EVENT.drawDate}, names get drawn and you'll get an email saying who you're buying for, with their answers.\n\nSee or change your answers: ${link}\n\n${rules()}`,
  }
}

function assignmentEmail(santa, giftee) {
  const link = `${PAGE}#t=${santa.token}`
  const ideas = IDEAS.map((i) => `<li style="margin:0 0 8px">${escape(i)}</li>`).join('')
  return {
    from: MAIL_FROM,
    to: [santa.email],
    reply_to: REPLY_TO,
    subject: `Your Secret Santa giftee is ${giftee.name}`,
    html: html(
      `${escape(santa.name)}, you're the Secret Santa for <span style="color:${RED}">${escape(giftee.name)}</span>`,
      [
        p(escape(rules())),
        `<div style="background:#fff;border:1px solid #e6dccb;border-radius:12px;padding:18px 18px 4px;margin:20px 0">
<p style="margin:0 0 14px;font:700 13px system-ui,Segoe UI,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${RED}">What ${escape(giftee.name)} told their Santa</p>
${answersBlock(giftee)}</div>`,
        `<p style="margin:0 0 10px;font:700 13px system-ui,Segoe UI,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${RED}">Ideas to get you started</p>
<ul style="margin:0 0 14px;padding-left:20px;font-size:15px;line-height:1.5">${ideas}</ul>`,
        p(
          `If ${escape(giftee.name)} adds to their answers later, the button below always shows the latest.`,
        ),
      ],
      { href: link, label: `See ${escape(giftee.name)}'s answers` },
    ),
    text:
      `${santa.name}, you're the Secret Santa for ${giftee.name}!\n\n${rules()}\n\n` +
      `What ${giftee.name} told their Santa:\n\n` +
      (answered(giftee)
        .map((q) => `${q.label}\n${giftee.answers[q.id]}\n`)
        .join('\n') || '(no answers)\n') +
      `\nIdeas to get you started:\n${IDEAS.map((i) => `- ${i}`).join('\n')}\n\n` +
      `The latest answers are always here: ${link}`,
  }
}

function adminEmail() {
  const link = `${PAGE}#admin=${db.adminKey}`
  return {
    from: MAIL_FROM,
    to: [MAIL_TO],
    subject: `Organizer link: ${EVENT.title}`,
    html: html(
      'Your organizer link',
      [
        p(
          "This page shows who has signed up and runs the draw. It never shows anyone's answers or who has whom, so you can play too. Keep the link to yourself.",
        ),
      ],
      { href: link, label: 'Open the organizer page' },
    ),
    text: `Your organizer link (keep it to yourself): ${link}`,
  }
}

// --- The draw ----------------------------------------------------------------------------------

// One random circle: shuffle everyone, and each person buys for the next. Nobody gets themself,
// and with three or more people nobody gets the person who has them, which keeps the guessing fun.
function draw() {
  const order = [...db.people]
  for (let i = order.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  order.forEach((person, i) => (person.giftee = order[(i + 1) % order.length].id))
}

// --- HTTP --------------------------------------------------------------------------------------

function reply(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  })
  res.end(JSON.stringify(body))
}

async function readJson(req) {
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > 32_000) throw Object.assign(new Error('too big'), { status: 413 })
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
  } catch {
    throw Object.assign(new Error('bad json'), { status: 400 })
  }
}

const clean = (s, max) =>
  String(s ?? '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, max)

function cleanAnswers(raw) {
  const answers = {}
  for (const q of QUESTIONS) {
    const value = clean(raw?.[q.id], MAX.answer)
    if (value) answers[q.id] = value
  }
  return answers
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const publicMe = (person) => {
  const giftee = db.drawnAt && person.giftee ? byId(person.giftee) : null
  return {
    name: person.name,
    email: person.email,
    answers: person.answers,
    drawn: Boolean(db.drawnAt),
    giftee: giftee ? { name: giftee.name, answers: giftee.answers } : null,
  }
}

const adminView = () => ({
  drawn: Boolean(db.drawnAt),
  drawnAt: db.drawnAt,
  people: db.people.map((person) => ({
    id: person.id,
    name: person.name,
    email: person.email,
    opened: Boolean(person.opened),
    answered: answered(person).length,
    joined: person.joined,
    emailed: person.emailed || null,
  })),
})

let lastAdminLink = 0

async function handle(req, res) {
  const url = new URL(req.url, 'http://x')
  const route = `${req.method} ${url.pathname.replace(/\/+$/, '')}`
  const t = url.searchParams.get('t')
  const k = url.searchParams.get('k')

  if (route === 'GET /api/santa/state')
    return reply(res, 200, {
      event: EVENT,
      questions: QUESTIONS,
      ideas: IDEAS,
      drawn: Boolean(db.drawnAt),
      count: db.people.length,
    })

  if (route === 'POST /api/santa/signup') {
    const body = await readJson(req)
    if (body.website) return reply(res, 200, { ok: true }) // the honeypot field people never see
    if (db.drawnAt)
      return reply(res, 409, {
        error: 'Names have already been drawn, so sign-ups are closed.',
      })
    const name = clean(body.name, MAX.name)
    const email = clean(body.email, MAX.email).toLowerCase()
    if (!name) return reply(res, 400, { error: 'Please add your name.' })
    if (!EMAIL.test(email))
      return reply(res, 400, { error: 'That email does not look right.' })
    const existing = db.people.find((person) => person.email === email)
    if (existing) {
      // Never overwrite from here (anyone can type anyone's email): send them their own link.
      await send([signupEmail(existing)])
      return reply(res, 200, { ok: true, existing: true })
    }
    if (db.people.length >= MAX.people)
      return reply(res, 409, { error: 'The list is full.' })
    const person = {
      id: token().slice(0, 10),
      token: token(),
      name,
      email,
      answers: cleanAnswers(body.answers),
      joined: new Date().toISOString(),
    }
    db.people.push(person)
    await save()
    await send([signupEmail(person)]).catch((err) =>
      console.error('signup email failed', err.message),
    )
    console.log(`sign-up (${db.people.length} so far)`)
    return reply(res, 200, { ok: true, token: person.token })
  }

  if (route === 'GET /api/santa/me') {
    const person = byToken(t)
    if (!person) return reply(res, 404, { error: 'That link is not one we know.' })
    if (!person.opened) {
      person.opened = new Date().toISOString()
      await save()
    }
    return reply(res, 200, publicMe(person))
  }

  if (route === 'POST /api/santa/me') {
    const person = byToken(t)
    if (!person) return reply(res, 404, { error: 'That link is not one we know.' })
    const body = await readJson(req)
    const name = clean(body.name, MAX.name)
    if (name) person.name = name
    person.answers = cleanAnswers(body.answers)
    await save()
    return reply(res, 200, publicMe(person))
  }

  if (route === 'POST /api/santa/leave') {
    const person = byToken(t)
    if (!person) return reply(res, 404, { error: 'That link is not one we know.' })
    if (db.drawnAt)
      return reply(res, 409, {
        error:
          'Names have already been drawn. Reply to your email and Eric will sort it out.',
      })
    db.people = db.people.filter((x) => x !== person)
    await save()
    return reply(res, 200, { ok: true })
  }

  if (route === 'POST /api/santa/admin-link') {
    // Goes only to MAIL_TO, so asking for it gets a stranger nothing. Once a minute at most.
    if (Date.now() - lastAdminLink > 60_000) {
      lastAdminLink = Date.now()
      await send([adminEmail()])
    }
    return reply(res, 200, { ok: true })
  }

  if (url.pathname.startsWith('/api/santa/admin')) {
    if (!k || k !== db.adminKey)
      return reply(res, 403, { error: 'That organizer link is not right.' })

    if (route === 'GET /api/santa/admin') return reply(res, 200, adminView())

    if (route === 'POST /api/santa/admin/draw') {
      if (db.drawnAt) return reply(res, 409, { error: 'Names have already been drawn.' })
      if (db.people.length < 3)
        return reply(res, 400, { error: 'The draw needs at least 3 people.' })
      draw()
      db.drawnAt = new Date().toISOString()
      await save()
      const failed = []
      for (const santa of db.people) {
        try {
          await send([assignmentEmail(santa, byId(santa.giftee))])
          santa.emailed = new Date().toISOString()
        } catch (err) {
          console.error('assignment email failed', err.message)
          failed.push(santa.name)
        }
      }
      await save()
      console.log(
        `drew names for ${db.people.length} people, ${failed.length} email(s) failed`,
      )
      return reply(res, 200, { ...adminView(), failed })
    }

    if (route === 'POST /api/santa/admin/resend') {
      const santa = byId((await readJson(req)).id)
      if (!santa || !db.drawnAt) return reply(res, 404, { error: 'Nobody to email.' })
      await send([assignmentEmail(santa, byId(santa.giftee))])
      santa.emailed = new Date().toISOString()
      await save()
      return reply(res, 200, adminView())
    }

    if (route === 'POST /api/santa/admin/remove') {
      const person = byId((await readJson(req)).id)
      if (!person) return reply(res, 404, { error: 'Nobody by that id.' })
      if (db.drawnAt) {
        if (db.people.length <= 3)
          return reply(res, 400, { error: 'The circle needs at least 3 people.' })
        // Their Santa takes over their giftee, so the circle stays whole, and gets a new email.
        const santa = db.people.find((x) => x.giftee === person.id)
        santa.giftee = person.giftee
        db.people = db.people.filter((x) => x !== person)
        await save()
        await send([assignmentEmail(santa, byId(santa.giftee))])
        santa.emailed = new Date().toISOString()
      } else {
        db.people = db.people.filter((x) => x !== person)
      }
      await save()
      return reply(res, 200, adminView())
    }
  }

  reply(res, 404, { error: 'Not found' })
}

await fs.mkdir(DATA, { recursive: true })
await load()

http
  .createServer((req, res) =>
    handle(req, res).catch((err) => {
      console.error(err.message)
      if (!res.headersSent)
        reply(res, err.status || 500, { error: 'Something went wrong. Try again?' })
    }),
  )
  .listen(PORT, () =>
    console.log(
      `santa on :${PORT} (${RESEND_API_KEY ? 'sending email' : 'dry run: no RESEND_API_KEY'}), ${db.people.length} signed up`,
    ),
  )
