// Secret Santa sign-ups for ecec.dev/secretsanta2026. Friends sign up with their name, email and a
// few answers for their Santa. When Eric makes the call, the draw puts everyone in one random
// circle (nobody gets themself, and no two people get each other) and emails each person who
// they drew, with that person's answers and some ideas to get them started.
//
//   GET  /api/santa/state               the event, its questions, and whether the draw has happened
//   POST /api/santa/signup              { name, email, answers, website: '' } -> a confirmation email
//                                       with a link to change your answers. Signing up again with
//                                       the same email changes nothing and just emails that link.
//   GET  /api/santa/me?t=…              your name and answers, and after the draw, who you drew
//                                       (the page keeps this device's sign-up, so it can open it)
//   POST /api/santa/me?t=…              { name, answers } -> saves changes, until names are drawn
//   POST /api/santa/admin-link          emails Eric (MAIL_TO) the organizer's link
//   GET  /api/santa/admin?k=…           who's signed up (never answers or who has whom)
//   POST /api/santa/admin/draw?k=…      the draw: pairs everyone, then emails them all in the
//                                       background (the organizer page shows each one go out)
//   POST /api/santa/admin/resend?k=…    { id } -> emails one person their assignment again
//   POST /api/santa/admin/remove?k=…    { id } -> takes someone out; after the draw, their Santa
//                                       gets their giftee instead, so the circle stays whole
//
// Answers can be changed until names are drawn, then they're final. The organizer page never shows
// who has whom or anyone's answers, so the organizer can play too.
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
  party: "the New Year's Eve party on December 31",
  // The three dates on the page, each shown as a little calendar page.
  dates: [
    {
      month: 'Dec',
      day: 6,
      weekday: 'Sun',
      title: 'Sign-ups close',
      text: 'Get your answers in.',
    },
    {
      month: 'Dec',
      day: 7,
      weekday: 'Mon',
      title: 'Names go out',
      text: "We'll email you who you drew.",
    },
    {
      month: 'Dec',
      day: 31,
      weekday: 'Thu',
      title: 'Party time!',
      text: 'Open your gift and guess your Santa.',
    },
  ],
}

// Every question is optional: two or three good answers help a Santa more than twenty short ones.
// Open-ended on purpose, each with an example, so a Santa comes up with the gift from what they
// learn rather than shopping from a list. `id`s are stored with the answers, so change the
// wording freely but keep the ids.
const QUESTIONS = [
  {
    id: 'into',
    label: 'What are you into right now?',
    hint: "Hobbies, games, shows, fandoms: anything you're enjoying lately.",
    example:
      "Baldur's Gate 3, rewatching Doctor Who, learning to bind books, my latest D&D campaign",
  },
  {
    id: 'day',
    label: 'What does a perfect day off look like for you?',
    hint: "Where you'd go, what you'd eat, what you'd do. Your Santa can find ideas in it.",
    example:
      'Sleep in, coffee from the good café, a long walk, then painting minis with a fantasy audiobook on',
  },
  {
    id: 'never',
    label: 'What little things make you happy?',
    hint: 'A favorite treat, a cozy thing, a small luxury, a nicer version of something you use every day.',
    example: 'Fresh flowers, fuzzy socks, a really good pen, fancy hot chocolate',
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
    label: 'Do you make things? What supplies would you love?',
    hint: "Art, crafts, cosplay, minis, baking. What needs restocking, or something you'd like to try.",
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
    hint: 'Paste a link (Steam, Amazon, Goodreads, Etsy), or name a shop.',
    example: 'My Steam wishlist link, or the local game store',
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
    hint: 'Clothing sizes, pets, inside jokes: anything that helps.',
    example: 'I wear a medium. My cat is named Pancake.',
  },
]

// "Ideas to get you started", shown to each Santa with the answers of the person they drew:
// people often don't know them well.
const IDEAS = [
  'Start with something they named, or something from their wishlist.',
  'A book by an author they love, the next in their series, or a favorite in a nice edition.',
  "Supplies for what they make, or a small kit for something they'd like to try.",
  'A little everyday upgrade: a good pen, nice socks, a fancy version of a favorite treat.',
  'A few favorite treats, plus something small with an animal or character they love.',
  'Make something: baked goods, art, a zine, something knitted or 3D printed.',
  'Stuck? Quietly ask someone who knows them. Keep it secret!',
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

// Styled like the sign-up page: pine green behind a cream page in a candy-cane frame (a dashed red
// border), with the page's garland and snowy ground as images. Built from tables and inline
// styles, which is what email apps understand. Apps that block the web fonts fall back to Georgia
// and Arial.
const C = {
  pine: '#0e4d2c',
  paper: '#fff8ec',
  ink: '#2b1d14',
  muted: '#6f5f4f',
  line: '#efd9b4',
  red: '#c1121f',
  green: '#146b3a',
  snow: '#dfe9f7',
}
const SANS = "Nunito,'Segoe UI',Helvetica,Arial,sans-serif"
const FESTIVE = "'Mountains of Christmas',Georgia,'Times New Roman',serif"
const ART = `${SITE}/secretsanta2026`

function html(preheader, blocks) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<link href="https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&amp;family=Nunito:wght@400;700;800&amp;display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:${C.pine}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escape(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.pine}"><tr><td align="center" style="padding:14px 10px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
<tr><td><img src="${ART}/email-garland.png?v=1" width="560" alt="" style="display:block;width:100%;max-width:560px;height:auto;border:0"></td></tr>
<tr><td style="background:#ffffff;border:8px dashed ${C.red};border-radius:22px">
<div style="background:${C.paper};border-radius:14px;padding:26px 20px 24px;font-family:${SANS};font-size:17px;line-height:1.55;color:${C.ink}">
<p style="margin:0 0 4px;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${C.green}">New Year's Eve &middot; Guess-Your-Santa</p>
<p style="margin:0 0 18px;font-family:${FESTIVE};font-size:34px;font-weight:700;line-height:1.05;color:${C.red}">${escape(EVENT.title)}</p>
${blocks.join('\n')}
</div></td></tr>
<tr><td style="padding-top:6px"><img src="${ART}/email-ground.png?v=1" width="560" alt="" style="display:block;width:100%;max-width:560px;height:auto;border:0"></td></tr>
<tr><td style="background:${C.snow};padding:2px 16px 20px;text-align:center;font-family:${SANS};font-size:16px;font-weight:800;color:${C.pine}">Questions? Message Eric or Erin on Discord. &#127876;</td></tr>
</table></td></tr></table></body></html>`
}

const p = (s) => `<p style="margin:0 0 14px;font-size:17px;line-height:1.55">${s}</p>`
const big = (s) =>
  `<p style="margin:0 0 18px;font-family:${FESTIVE};font-size:46px;font-weight:700;line-height:1.05;color:${C.red}">${s}</p>`
const box = (label, inner) =>
  `<div style="background:#ffffff;border:2px solid ${C.line};border-radius:16px;padding:16px 16px 4px;margin:0 0 16px">
<p style="margin:0 0 12px;font-family:${SANS};font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${C.red}">${label}</p>
${inner}</div>`

// The budget and the party, as on the page.
const rulesBox = () =>
  box(
    'The gift',
    p(`&#128176; <b>About $30.</b> Homemade gifts are welcome too!`) +
      p(
        `&#127873; Bring it to ${escape(EVENT.party)}, labeled with the name of who it's for. We'll hide the gifts as people arrive, then everyone guesses who their Santa was.`,
      ),
  )
const rules = () =>
  `Aim for ${EVENT.budget}. Homemade gifts are welcome! Bring your gift to ${EVENT.party}, labeled with the name of who it's for. We'll hide the gifts as people arrive, hand them out anonymously, then everyone guesses who their Santa was.`
const FOOTER_TEXT = 'Questions? Message Eric or Erin on Discord.'

const answered = (person) => QUESTIONS.filter((q) => person.answers[q.id])

function answersBlock(person) {
  const rows = answered(person)
  if (!rows.length)
    return p(
      `<em>${escape(person.name)} didn't answer the questions. Try the gift ideas below, or quietly ask someone who knows them.</em>`,
    )
  return rows
    .map(
      (q) =>
        `<p style="margin:0 0 2px;font-size:14px;font-weight:700;color:${C.muted}">${escape(q.label)}</p>
<p style="margin:0 0 16px;font-size:17px;line-height:1.5;white-space:pre-wrap">${escape(person.answers[q.id])}</p>`,
    )
    .join('\n')
}

const button = (href, label) =>
  `<p style="margin:6px 0 22px"><a href="${href}" style="background:${C.red};color:#ffffff;text-decoration:none;padding:14px 24px;border-radius:999px;font-family:${SANS};font-size:17px;font-weight:800;display:inline-block">${label}</a></p>`

// Each person's own link: the page opens their answers to change, until names are drawn. The
// token sits after a #, so it never reaches the server's logs.
const editLink = (person) => `${PAGE}#t=${person.token}`
const UNTIL = `You can change your answers until names are drawn on ${EVENT.drawDate}.`

function signupEmail(person) {
  const when = `Sign-ups close ${EVENT.signupsClose}. On ${EVENT.drawDate}, we'll email you who you drew, with their answers and some gift ideas.`
  return {
    from: MAIL_FROM,
    to: [person.email],
    reply_to: REPLY_TO,
    subject: `You're in: ${EVENT.title}`,
    html: html(when, [
      big(`You're in, ${escape(person.name)}!`),
      p(escape(when)),
      p(escape(UNTIL)),
      button(editLink(person), 'See or change my answers'),
      rulesBox(),
    ]),
    text: `You're in, ${person.name}!\n\n${when}\n\n${UNTIL}\nSee or change your answers: ${editLink(person)}\n\n${rules()}\n\n${FOOTER_TEXT}`,
  }
}

// For someone who signs up again with an email that's already on the list.
function linkEmail(person) {
  const intro = `Here's your link to see or change your Secret Santa answers. It works until names are drawn on ${EVENT.drawDate}.`
  return {
    from: MAIL_FROM,
    to: [person.email],
    reply_to: REPLY_TO,
    subject: `Your answers: ${EVENT.title}`,
    html: html(intro, [
      big(`Hi ${escape(person.name)}!`),
      p(escape(intro)),
      button(editLink(person), 'See or change my answers'),
      p(
        `<span style="color:${C.muted};font-size:15px">Didn't ask for this? You can ignore it. Nothing has changed.</span>`,
      ),
    ]),
    text: `Hi ${person.name}!\n\n${intro}\n\n${editLink(person)}\n\nDidn't ask for this? You can ignore it. Nothing has changed.\n\n${FOOTER_TEXT}`,
  }
}

function assignmentEmail(santa, giftee) {
  return {
    from: MAIL_FROM,
    to: [santa.email],
    reply_to: REPLY_TO,
    subject: `\u{1F385} ${EVENT.title}: you drew ${giftee.name}!`,
    html: html(`You drew ${giftee.name}! Here's what they told their Santa.`, [
      `<p style="margin:0;font-size:19px">${escape(santa.name)}, you drew</p>`,
      big(`${escape(giftee.name)}!`),
      box(`What ${escape(giftee.name)} told their Santa`, answersBlock(giftee)),
      box(
        'Ideas to get you started',
        `<ul style="margin:0 0 12px;padding-left:20px;font-size:17px;line-height:1.5">${IDEAS.map(
          (i) => `<li style="margin:0 0 8px">${escape(i)}</li>`,
        ).join('')}</ul>`,
      ),
      rulesBox(),
    ]),
    text:
      `${santa.name}, you drew ${giftee.name}!\n\n` +
      `What ${giftee.name} told their Santa:\n\n` +
      (answered(giftee)
        .map((q) => `${q.label}\n${giftee.answers[q.id]}\n`)
        .join('\n') ||
        `${giftee.name} didn't answer the questions. Try the gift ideas below.\n`) +
      `\nIdeas to get you started:\n${IDEAS.map((i) => `- ${i}`).join('\n')}\n\n` +
      `${rules()}\n\n${FOOTER_TEXT}`,
  }
}

function adminEmail() {
  const link = `${PAGE}#admin=${db.adminKey}`
  return {
    from: MAIL_FROM,
    to: [MAIL_TO],
    subject: `Organizer link: ${EVENT.title}`,
    html: html('Your organizer link', [
      big('Your organizer link'),
      p(
        'Use this page to check sign-ups and draw names. Answers and matches stay hidden, so you can play too. Keep this link private.',
      ),
      button(link, 'Open the organizer page'),
    ]),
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
    answers: person.answers,
    drawn: Boolean(db.drawnAt),
    giftee: giftee ? { name: giftee.name, answers: giftee.answers, ideas: IDEAS } : null,
  }
}

// After the draw: emails everyone, one at a time.
let sendingAll = null
async function emailEveryone() {
  let failed = 0
  for (const santa of db.people) {
    try {
      await send([assignmentEmail(santa, byId(santa.giftee))])
      santa.emailed = new Date().toISOString()
    } catch (err) {
      console.error('assignment email failed', err.message)
      failed++
    }
    await save()
  }
  console.log(`drew names for ${db.people.length} people, ${failed} email(s) failed`)
}

const adminView = () => ({
  drawn: Boolean(db.drawnAt),
  drawnAt: db.drawnAt,
  sending: Boolean(sendingAll),
  people: db.people.map((person) => ({
    id: person.id,
    name: person.name,
    email: person.email,
    answered: answered(person).length,
    joined: person.joined,
    emailed: person.emailed || null,
  })),
})

let lastAdminLink = 0
const lastLink = new Map() // person id -> when their link was last emailed

async function handle(req, res) {
  const url = new URL(req.url, 'http://x')
  const route = `${req.method} ${url.pathname.replace(/\/+$/, '')}`
  const t = url.searchParams.get('t')
  const k = url.searchParams.get('k')

  if (route === 'GET /api/santa/state')
    return reply(res, 200, {
      event: EVENT,
      questions: QUESTIONS,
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
      return reply(res, 400, { error: 'Please check your email address.' })
    const existing = db.people.find((person) => person.email === email)
    if (existing) {
      // Never overwrite from here (anyone can type anyone's email). Email them their own link
      // instead, at most once every two minutes so nobody can flood an inbox.
      if (Date.now() - (lastLink.get(existing.id) || 0) > 120_000) {
        lastLink.set(existing.id, Date.now())
        await send([linkEmail(existing)]).catch((err) =>
          console.error('link email failed', err.message),
        )
      }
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
    if (!person)
      return reply(res, 404, {
        error: "We couldn't find your sign-up.",
      })
    return reply(res, 200, publicMe(person))
  }

  if (route === 'POST /api/santa/me') {
    const person = byToken(t)
    if (!person)
      return reply(res, 404, {
        error: "We couldn't find your sign-up.",
      })
    const body = await readJson(req)
    if (db.drawnAt)
      return reply(res, 409, {
        error: 'Names have already been drawn, so answers are final now.',
      })
    const name = clean(body.name, MAX.name)
    if (name) person.name = name
    person.answers = cleanAnswers(body.answers)
    person.changed = new Date().toISOString()
    await save()
    console.log('answers changed')
    return reply(res, 200, publicMe(person))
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
      // Answers straight away; the emails go out in the background, and the organizer page
      // shows each one as it's sent.
      sendingAll = emailEveryone().finally(() => (sendingAll = null))
      return reply(res, 200, adminView())
    }

    if (route === 'POST /api/santa/admin/resend') {
      const santa = byId((await readJson(req)).id)
      if (!santa || !db.drawnAt)
        return reply(res, 404, { error: "Couldn't resend that email." })
      await send([assignmentEmail(santa, byId(santa.giftee))])
      santa.emailed = new Date().toISOString()
      await save()
      return reply(res, 200, adminView())
    }

    if (route === 'POST /api/santa/admin/remove') {
      const person = byId((await readJson(req)).id)
      if (!person) return reply(res, 404, { error: "That person isn't on the list." })
      if (db.drawnAt) {
        if (db.people.length <= 3)
          return reply(res, 400, {
            error: 'Removing someone would leave fewer than 3 people.',
          })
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
