{
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const press = (box, key, val) => document.querySelectorAll(box + ' button').forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === String(val)));
const img = (f, alt = '') => `<img class="f${f.cut || /^(switzerland|nepal|vatican-city)$/.test(f.id) ? ' cut' : ''}" src="${flagUri(f)}" alt="${esc(alt)}">`;

const KINDS = { pride: 'Pride flags', country: 'Country flags', place: 'Territories and regions', other: 'Other flags' };

/* ---------- saved between visits, in this browser only ---------- */
const KEY = 'flag-game-v1';
// top and topFind: best scores, easy and hard. sets and study: the flags chosen for the games and the flashcards, or null for the usual ones. known: how many times in a row you got each card right. tally: times right and times asked, for each card
const S = { top: [0, 0], topFind: [0, 0], names: false, hard: false, sets: null, study: null, known: {}, tally: {} };
try {
  Object.assign(S, JSON.parse(localStorage.getItem(KEY)));
  delete S.cards; delete S.cardsHard; S.known = S.known || {}; S.tally = S.tally || {}; // left by older versions
} catch (e) {}
/* ---------- which flags are in play ---------- */
const famous = f => FAMOUS.includes(f.name);
const SETS = { // every flag is in exactly one; the number is its share of a True Colors game
  countries: ['Famous countries', f => f.kind === 'country' && famous(f), 2],
  pride: ['Famous pride flags', f => f.kind === 'pride' && famous(f), 2],
  countries2: ['More countries', f => f.kind === 'country' && !famous(f), 2],
  pride2: ['More pride flags', f => f.kind === 'pride' && !famous(f), 2],
  places: ['Territories and regions', f => f.kind === 'place', 1],
  history: ['Historical flags', f => f.region === 'History', 1.5],
  race: ['Racing flags', f => f.region === 'Racing', .5],
  pirates: ['Pirate flags', f => f.region === 'Pirates', .5],
  signals: ['Ship signal flags', f => f.region === 'Signal flags', .5],
  groups: ['Cultures and world groups', f => /^(Cultures and causes|World groups)$/.test(f.region), .5]
};
const USUAL = [['countries', 'pride'], ['countries', 'pride', 'countries2', 'pride2']]; // easy, hard: the other sets are extras to add
const same = (a, b) => a.length === b.length && a.every(k => b.includes(k));
const chosen = hard => S.sets || USUAL[hard ? 1 : 0];
const inSets = on => FLAGS.filter(f => on.some(k => SETS[k][1](f)));
const deck = hard => inSets(chosen(hard));
if (Array.isArray(S.sets)) { // racing and pirates used to be one set
  if (!S.split && S.sets.includes('race')) S.sets.push('pirates');
  S.sets = [...new Set(S.sets.filter(k => SETS[k]))];
  if (!S.sets.length || same(S.sets, USUAL[0])) S.sets = null;
} else S.sets = null;
if (Array.isArray(S.study)) S.study = S.study.filter(k => SETS[k]);
if (!S.study || !S.study.length) S.study = null;
S.split = 1;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- color ---------- */
const labs = {};
function lab(h) { // OKLab, where equal distances look about equally different
  if (labs[h]) return labs[h];
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return labs[h] = [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
}
const dist = (a, b) => { const x = lab(a), y = lab(b); return Math.sqrt((x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2); };
const near = (c, cs) => Math.min(...cs.map(x => dist(c, x)));
const NAMES = Object.entries({ black: '#000000', charcoal: '#3A3A3A', gray: '#858585', 'light gray': '#C6C6C6', white: '#FFFFFF', cream: '#FFF0D0', red: '#DC1428', 'dark red': '#961E32', maroon: '#6E1230', orange: '#FF8C1A', peach: '#FFC2A0', 'burnt orange': '#D7460A', yellow: '#FFDC1E', gold: '#E6B414', 'pale yellow': '#FFF6A0', lime: '#B4F082', 'light green': '#78C88C', green: '#1E9B46', 'dark green': '#0A5A32', olive: '#6E7D28', mint: '#9AE6C4', turquoise: '#1EC8BE', teal: '#0A7D82', 'sky blue': '#6EC3F0', 'bright blue': '#1E96F5', blue: '#1446AF', navy: '#0F1E5A', indigo: '#46289B', purple: '#821E96', violet: '#9650D2', lavender: '#C0A0E8', magenta: '#C814A0', 'hot pink': '#FF3C96', rose: '#DC466E', orchid: '#D264A5', pink: '#F596BE', 'pale pink': '#FFDCE6', brown: '#6E4119', tan: '#C8965A', plum: '#5A1450' });
// for names, hue matters more than lightness
const hue = (a, b) => { const x = lab(a), y = lab(b); return Math.hypot((x[0] - y[0]) * .6, x[1] - y[1], x[2] - y[2]); };
const named = {};
const nameOf = c => named[c] = named[c] || NAMES.reduce((a, n) => hue(c, n[1]) < hue(c, a[1]) ? n : a)[0];
const cols = f => PAL[f.id].map(p => p[0]);
const colNames = f => list([...new Set(PAL[f.id].map(p => nameOf(p[0])))]);
// average gap between two sets of colors, both ways
const apart = (A, B) => (A.reduce((s, c) => s + near(c, B), 0) / A.length + B.reduce((s, c) => s + near(c, A), 0) / B.length) / 2;
const gap = (a, b) => apart(cols(a), cols(b));
const twin = (a, b) => a !== b && cols(a).every(c => near(c, cols(b)) < .085) && cols(b).every(c => near(c, cols(a)) < .085);
const rank = (fs, score) => fs.map(f => [score(f), f]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const twins = f => FLAGS.filter(g => twin(f, g));
const namesBox = '<label><input type="checkbox" class="names"> Show color names</label>';
const about = f => ({
  pride: () => [f.note, f.more],
  country: () => ['Capital: ' + f.cap, f.note],
  place: () => [f.status + '.' + (f.cap ? ` Capital: ${f.cap}.` : ''), f.note],
  other: () => [f.about, f.note]
})[f.kind]().filter(Boolean).map(t => `<p>${esc(t)}</p>`).join('');

/* ---------- the little flag in the name ---------- */
const HOUSE = ['#FF5A4E', '#FFE14A', '#2FC48D', '#38B6F0', '#F0468F'];
const still = matchMedia('(prefers-reduced-motion:reduce)');
let stripes = HOUSE, flight = 0;
function drawFlag(t = 0) {
  const each = 34 / stripes.length, xs = Array.from({ length: 23 }, (_, i) => i * 3);
  const y = x => 4.5 * Math.sqrt(x / 66) * Math.sin(x / 66 * 2 * Math.PI - t); // held still at the pole
  const edge = (top, across) => across.map(x => `${x},${(top + y(x)).toFixed(1)}`).join(' '), back = xs.slice().reverse();
  const band = (top, tall, look) => `<polygon points="${edge(top, xs)} ${edge(top + tall, back)}" ${look}/>`;
  $('#flag').innerHTML = band(3, 34, 'fill="none" stroke="currentColor" stroke-width="3" stroke-opacity=".4"')
    + stripes.map((c, i) => band(3 + i * each, each + (i < stripes.length - 1 ? .5 : 0), `fill="${c}"`)).join('');
}
function fly(cs) {
  stripes = cs.slice(0, 6); cancelAnimationFrame(flight); drawFlag();
  if (still.matches) return;
  let begin;
  const step = now => { // three waves, easing to a stop
    begin = begin || now;
    const p = Math.min(1, (now - begin) / 2600);
    drawFlag(p < 1 ? 6 * Math.PI * (1 - (1 - p) ** 2) : 0);
    if (p < 1) flight = requestAnimationFrame(step);
  };
  flight = requestAnimationFrame(step);
}

/* ---------- two games on one stage: True Colors goes from colors to a name, Capture the Flag from a name to a flag ---------- */
// colors in different groups look different to anyone, even when they are close on paper
const GROUPS = ['black,charcoal', 'gray,light gray', 'white,cream,pale pink', 'red,dark red,maroon', 'orange,burnt orange,peach', 'yellow,gold,pale yellow', 'lime,light green,green,dark green,olive,mint', 'turquoise,teal', 'sky blue,bright blue,blue,navy', 'indigo,purple,violet,lavender,plum', 'magenta,hot pink,rose,orchid,pink', 'brown,tan'].map(g => g.split(','));
const group = c => GROUPS.findIndex(g => g.includes(nameOf(c)));
const clear = (c, cs) => cs.every(x => { const d = dist(c, x); return d > .22 || d > .11 && group(c) !== group(x); });
// can you tell these colors are not that flag's? small details don't count: [[color, percent of the flag]]
const SMALL = 4;
const differ = (A, B) => [[A, B], [B, A]].some(([x, y]) => x.some(([c, p]) => p >= SMALL && clear(c, y.map(q => q[0]))));
const pal = f => PAL[f.id];
const kin = f => f.kind === 'place' || f.region === 'History' ? 'country' : f.kind;
const plays = f => cols(f).length > 1; // a curtain in one color wouldn't be much of a puzzle

const games = {}; // guess is True Colors, find is Capture the Flag
let G; // the one on stage: { hard, qs: [{ id, card: a name to find the flag for, show: colors, opts: ids or 'none', extra: added color, right }], i, log: [{ ok, said }], shown, done, record }

// a color borrowed from look-alikes that the flag has no shade of, and that doesn't turn it into some other flag
function fake(f, hard) {
  const inks = [...new Set(flagSvg(f).match(/#[0-9A-F]{6}/gi))]; // every color in the drawing, even details too small for a curtain
  const like = rank(FLAGS.filter(g => g !== f && kin(g) === kin(f)), g => gap(f, g)).slice(0, hard ? 20 : 45);
  const tries = shuffle([...new Set(like.flatMap(g => pal(g).filter(p => p[1] >= 8).map(p => p[0])))].filter(c => clear(c, inks) && !inks.some(x => group(x) === group(c))));
  return tries.find(c => FLAGS.every(g => differ([...pal(f), [c, 50]], pal(g))));
}
// trick: 'extra' slips in a color, 'absent' leaves the real flag off the tickets. Either way it's none of these.
function question(f, hard, trick, none) {
  const extra = trick === 'extra' ? fake(f, hard) : null;
  if (trick === 'extra' && !extra) trick = null;
  const show = extra ? [...pal(f), [extra, 50]] : pal(f), cs = show.map(p => p[0]);
  const picks = trick === 'absent' ? [] : [f], want = trick || none ? 3 : 4;
  // the closest colors first, and about as many of them
  const nearest = from => rank(from.filter(g => g !== f && plays(g)), g => apart(cs, cols(g)) + .025 * Math.abs(cs.length - cols(g).length));
  let pool = nearest(deck(hard)), wide = false;
  // the first few that are clearly not these colors, and not the same as another ticket's
  const deep = cs.length > 5 ? 4 : hard ? 5 : 8;
  const few = kind => { const out = []; for (const g of pool) { if ((!kind || kin(g) === kind) && !picks.includes(g) && differ(show, pal(g)) && picks.every(p => differ(pal(p), pal(g)))) out.push(g); if (out.length === deep) break; } return out; };
  const alike = kin(f) === 'pride' && cs.length > 5 || Math.random() < .45; // all pride, or all places
  const pair = rnd(2) > 0; // otherwise at least two of a kind, but not always, or the odd one out could never be right
  while (picks.length < want) {
    let from = few(alike || pair && !picks.some(p => p !== f) ? kin(f) : '');
    if (!from.length) from = few('');
    if (!from.length && !wide) { wide = true; pool = nearest(FLAGS); from = few(''); } // too few different ones among the chosen flags
    if (!from.length) break;
    picks.push(from[rnd(from.length)]);
  }
  const opts = shuffle(picks).map(g => g.id); if (want === 3) opts.push('none');
  const order = cols(f).filter((c, i, all) => !all.slice(0, i).some(x => dist(c, x) < .05)); if (extra) // two shades nobody could tell apart show as one
     order.splice(rnd(order.length + 1), 0, extra);
  return { id: f.id, show: hard ? shuffle(order) : order, opts, extra, right: trick ? 'none' : f.id }; // easy keeps the flag's own color order
}
function lineup(f, hard) { // a name, and the four flags to find it among
  const mine = deck(hard), all = LOOKS[f.id].split(' ').map(id => byId[id]); // look-alikes, closest first; never one with the same picture
  const close = [...all.filter(g => mine.includes(g)), ...all.filter(g => !mine.includes(g))]; // from the chosen flags if they have enough
  let picks = [f];
  if (hard) picks.push(...shuffle(close.slice(0, 4)).slice(0, 3));
  else { // one look-alike, and two with clearly different colors
    const own = close.filter(g => mine.includes(g)), like = g => g.kind === f.kind && (f.kind !== 'other' || g.region === f.region);
    picks.push(shuffle(own.length ? own : close)[0]);
    for (const from of [mine, FLAGS]) for (const g of shuffle(from.filter(like))) if (picks.length < 4 && !picks.includes(g) && !picks.some(p => twin(p, g))) picks.push(g);
    for (const g of close) if (picks.length < 4 && !picks.includes(g)) picks.push(g);
  }
  return { id: f.id, card: true, opts: shuffle(picks).map(g => g.id), right: f.id };
}
function newGame() {
  const hard = S.hard, find = view === 'find', picked = [], pools = {}, count = {};
  chosen(hard).forEach(k => { pools[k] = shuffle(FLAGS.filter(f => SETS[k][1](f))); count[k] = 0; });
  for (const strict of [true, false]) while (picked.length < 10) { // no two with the same colors, unless that's all there is
    const ok = f => (find || plays(f)) && !picked.includes(f) && !(strict && picked.some(p => twin(p, f))), open = Object.keys(pools).filter(k => pools[k].some(ok));
    if (!open.length) break;
    const k = rank(open, k => (count[k] + 2 * Math.random()) / SETS[k][2])[0]; // whichever set is furthest behind its share, give or take
    picked.push(pools[k].find(ok)); count[k]++;
  }
  if (find) return G = games.find = { hard, qs: picked.map(f => lineup(f, hard)), i: 0, log: [], shown: false, done: false };
  // flags with a tiny extra color of their own never get a None ticket: that would be unfair
  const plainOnes = shuffle(picked.filter(f => pal(f).every(p => p[1] >= SMALL))), role = new Map();
  let tricks = hard ? 2 + rnd(2) : 1 + rnd(2), none = hard ? 3 + rnd(2) : 2 + rnd(2);
  const busy = plainOnes.filter(f => cols(f).length > 5)[0]; // a rainbow is the best place to hide a color
  if (busy && tricks && rnd(3)) { role.set(busy, 'extra'); tricks--; }
  for (const f of plainOnes) if (!role.has(f)) { if (tricks) { role.set(f, rnd(3) ? 'extra' : 'absent'); tricks--; } else if (none) { role.set(f, 'none'); none--; } }
  return G = games.guess = { hard, qs: shuffle(picked).map(f => { const r = role.get(f); return question(f, hard, r === 'none' ? null : r, !!r); }), i: 0, log: [], shown: false, done: false };
}
const cur = () => G.qs[G.i];
const best = () => view === 'find' ? S.topFind : S.top;
const points = () => G.log.filter(l => l.ok).length;
const dot = c => `<i class="dot" style="background:${c}" role="img" aria-label="${nameOf(c)}"></i>`;

const PLUSH = Array(4).fill('#C4286F'); // the theater's own curtain, which gives nothing away
function hangDrapes(slide) {
  const q = cur(), cards = q.card, cs = G.done || cards ? PLUSH : q.show, n = cs.length, box = $('#drapes'), house = $('#house'), stage = $('.stage'), told = stage.classList.contains('told');
  if (slide) { house.classList.add('open'); stage.classList.add('told'); }
  box.innerHTML = cs.map((c, i) => `<div style="background-color:${c};--go:${i < n / 2 ? `calc(${-i}00% - 72%)` : `calc(${n - 1 - i}00% + 72%)`}">${S.names && !G.done && !cards ? `<span>${nameOf(c)}</span>` : ''}</div>`).join('');
  const f = byId[q.id], sort = { pride: 'Pride flag', place: f.status, country: f.region, other: f.region }[f.kind];
  $('#bill').innerHTML = cards && !G.done ? `<div><p class="ticket c"><span style="${fit(f.name)}">${esc(f.name)}</span><em>${esc(sort)}</em></p></div>` : '';
  if (slide) { box.offsetWidth; house.classList.remove('open'); stage.classList.toggle('told', told); }
}

function drawGuess(fresh) {
  const q = cur(), f = byId[q.id], house = $('#house'), stage = $('.stage'), last = G.shown && G.log[G.log.length - 1];
  press('#g-mode', 'hard', S.hard ? 1 : 0);
  $('#ask').textContent = view === 'find' ? 'Which flag goes with this name?' : 'Which flag has these colors?';
  stage.classList.toggle('cards', view === 'find'); stage.classList.toggle('told', G.shown || G.done); stage.classList.toggle('named', S.names);
  $('#g-set').textContent = G.done ? 'Curtain call' : `Flag ${G.i + 1} of 10`;
  $('#g-score').textContent = `Score ${points()}`;
  $('#g-bulbs').innerHTML = G.qs.map((_, i) => `<i class="${G.log[i] ? (G.log[i].ok ? 'on' : 'off') : i === G.i && !G.done ? 'now' : ''}"></i>`).join('');
  $('#g-bulbs').setAttribute('aria-label', `${points()} right and ${G.log.length - points()} wrong so far`);
  house.classList.toggle('cheer', !!(last && last.ok && !G.done));
  house.classList.toggle('boo', !!(last && !last.ok && !G.done));
  $('#total').innerHTML = '';
  if (G.done) {
    $('#hang').innerHTML = '';
    hangDrapes(fresh !== 'still'); house.classList.remove('open');
    $('#total').innerHTML = `<b>${points()}</b>out of 10`;
    return drawEnd(points());
  }
  if (fresh) hangDrapes(fresh === 'slide');
  if (G.shown) {
    $('#hang').innerHTML = `<div>${img(f, 'Flag: ' + f.name)}</div>`;
    crowd(cols(f)); house.classList.add('open');
  } else { if (fresh !== 'slide') house.classList.remove('open'); setTimeout(() => { if (!G.shown) $('#hang').innerHTML = ''; }, fresh === 'slide' ? 750 : 0); }
  drawAct();
}

// about how wide some ticket lettering is, in ems, so it can shrink to fit
const across = t => +[...t].reduce((n, c) => n + (/[mw]/i.test(c) ? 1.05 : /[A-Z]/.test(c) ? .8 : /[ijltf’()]/.test(c) ? .43 : /[rsce ]/.test(c) ? .6 : .7), 0).toFixed(1);
const longest = t => Math.max(...t.split(/[\s-]+/).map(across));
// the widest line when the words are split over n lines as evenly as they can be
const inLines = (ws, n) => n < 2 || ws.length < 2 ? across(ws.join(' ')) : Math.min(...ws.slice(1).map((_, i) => Math.max(across(ws.slice(0, i + 1).join(' ')), inLines(ws.slice(i + 1), n - 1))));
const fit = t => `--w:${longest(t)};` + [1, 2, 3].map(n => `--l${n}:${inLines(t.split(/[\s-]+/), n)}`).join(';');
// text that has to fit a box without scrolling: each class packs it a bit tighter than the last
const PACK = ['snug', 'tight', 'tiny', 'bare'];
function pack(box) {
  if (!box) return;
  const over = () => box.scrollHeight > box.clientHeight + 1;
  box.classList.remove(...PACK, 'over');
  for (const c of PACK) if (over()) box.classList.add(c);
  box.classList.toggle('over', over());
}
const packAll = () => { pack($('.verdict')); pack($('.back')); };
addEventListener('resize', packAll);
if (document.fonts) document.fonts.ready.then(packAll);
function drawAct() {
  const q = cur(), f = byId[q.id], act = $('#act'), cards = q.card;
  if (G.shown) {
    const { ok, said } = G.log[G.log.length - 1], none = q.right === 'none', tw = q.extra || cards ? [] : twins(f);
    const line = ok ? (none ? 'Right, none of these' : 'Right') : none ? `${said === f.id ? 'Close, but it’s' : 'No, it’s'} none of these` : said === 'none' ? 'It was on the tickets' : `${cards ? 'You picked' : 'Not'} ${esc(byId[said].name)}`;
    const rest = q.opts.filter(o => o !== 'none' && o !== f.id);
    act.innerHTML = `<div class="verdict ${ok ? 'yes' : ''}"><div><p><b>${line}</b></p>
      ${q.extra ? `<p class="big">One color was added</p><p>Take away ${dot(q.extra)} and you have the ${esc(f.name)} flag.</p>` : `<p class="big" style="${fit(f.name)}">${esc(f.name)}</p>${about(f)}`}
      ${tw.length ? `<p>Same colors: ${esc(list(tw.slice(0, 4).map(t => t.name)))}${tw.length > 4 ? `, plus ${tw.length - 4} more` : ''}.</p>` : ''}</div>
      <button class="go" id="g-next">${G.i === 9 ? 'See your score' : 'Next flag'}</button>
      <div class="rest" role="group" aria-label="The other ${cards ? 'flags' : 'tickets'}">${rest.map(o => `<button data-info="${o}">${img(byId[o])}<b>${esc(byId[o].name)}</b>${o === said ? '<span>Your pick</span>' : ''}</button>`).join('')}</div></div>`;
    pack($('.verdict')); return;
  }
  act.innerHTML = `<div class="tickets">${q.opts.map((o, i) => {
    if (cards) { const cs = esc(colNames(byId[o])); return `<button class="look${cs.length > 44 ? ' many' : ''}" data-say="${o}" aria-label="Flag ${i + 1}, in ${cs}">${img(byId[o])}<span><b>${i + 1}</b><em>${cs}</em></span></button>`; }
    const t = o === 'none' ? 'None of these' : byId[o].name; return `<button class="ticket${o === 'none' ? ' c' : ''}" data-say="${o}"><small aria-hidden="true">${i + 1}</small><span style="${fit(t)}">${esc(t)}</span>${o === 'none' ? '<em>Extra color, or flag not here</em>' : ''}</button>`; }).join('')}</div>
    <div class="under">${namesBox}<span>Best: ${best()[G.hard ? 1 : 0]} of 10</span></div>`;
  act.querySelector('.names').checked = S.names;
}
function answer(said) {
  const q = cur(), f = byId[q.id], ok = said === q.right;
  G.log.push({ ok, said }); G.shown = true;
  drawGuess(); $('#g-next').focus({ preventScroll: true });
  if (ok) fly(cols(f));
  $('#say').textContent = `${ok ? 'Right' : 'Wrong'}. ${q.extra ? `None of these. It was the ${f.name} flag with ${nameOf(q.extra)} added` : (q.right === 'none' ? 'None of these. It was ' : '') + f.name}.`;
}
function nextFlag() {
  if (G.i === 9) {
    G.done = true; const k = G.hard ? 1 : 0, p = points();
    G.record = p > best()[k]; if (G.record) { best()[k] = p; save(); }
    return drawGuess();
  }
  G.i++; G.shown = false; drawGuess('slide');
  const h = $('.stage'); if (h.getBoundingClientRect().top < 0) h.scrollIntoView();
}
function drawEnd(p) {
  const line = p === 10 ? 'You passed with flying colors' : p > 7 ? 'Standing ovation' : p > 4 ? 'Warm applause' : 'Tough crowd tonight';
  $('#act').innerHTML = `<div class="head"><div><p class="big">${line}</p><p>${G.record ? 'That’s your new best score.' : `Your best ${G.hard ? 'hard' : 'easy'} score is ${best()[G.hard ? 1 : 0]} out of 10.`}</p></div><button class="go" id="g-again">Play again</button></div>
    <div class="strip">${G.log.map((l, i) => { const q = G.qs[i], f = byId[q.id]; return `<button data-info="${f.id}">${img(f)}<b>${esc(f.name)}${q.extra ? ' plus ' + dot(q.extra) : ''}</b><span>${l.ok ? 'Right' : 'Missed'}</span></button>`; }).join('')}</div>`;
  $('#say').textContent = `${line}. ${p} out of 10.`;
}
function restart() { // the level and the flags are the same in both games, so both start over
  delete games.guess; delete games.find; save();
  newGame(); drawSets(); drawGuess('slide');
}
$('#g-mode').onclick = e => { const b = e.target.closest('button'); if (b) { S.hard = b.dataset.hard === '1'; restart(); } };
$('#act').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say) answer(b.dataset.say);
  else if (b.id === 'g-next') nextFlag();
  else if (b.id === 'g-again') { newGame(); drawGuess('slide'); scrollTo(0, 0); }
};
document.addEventListener('change', e => { // the same option sits under the stage and in the flag details
  if (!e.target.matches('.names')) return;
  S.names = e.target.checked; save();
  document.querySelectorAll('.names').forEach(b => b.checked = S.names);
  $('#info').classList.toggle('named', S.names);
  $('.stage').classList.toggle('named', S.names);
  if (G && !G.shown && !G.done) hangDrapes();
});

function crowd(cs) {
  const heads = [
    '', // plain
    '<path d="M-6-22L-14-44-4-34 0-52 5-34 14-46 8-22z"/>', // mohawk
    '<circle cy="-32" r="12"/>', // bun
    '<path d="M-26-15h52v5h-52zM-17-52h34v40h-34z"/>', // top hat
    '<circle cy="-6" r="36"/>', // afro
    '<path d="M-23-6L-24-40-6-22zM23-6L24-40 6-22z"/>', // cat ears
    '<path d="M-27 40V-4C-27-36 27-36 27-4V40z"/>', // long hair
    '<path d="M-25-6C-25-32 25-32 25-6L42-3V2H-25z"/>', // cap
    '<circle cx="-24" cy="-16" r="13"/><circle cx="24" cy="-16" r="13"/>', // space buns
    '<path d="M-20-14L-12-42-2-24 6-46 12-22 24-38 21-8z"/>' // spikes
  ];
  const at = i => `translate(${26 + i * 75} ${50 + i * 37 % 13}) scale(${.92 + i * 7 % 5 * .05})`, all = Array.from({ length: 19 }, (_, i) => i);
  const body = i => `<g transform="${at(i)}"><g class="fan" style="--i:${i * 5 % 7}"><circle r="25"/>${heads[i * 7 % 10]}<path d="M-46 70C-46 30-20 30-12 22H12C20 30 46 30 46 70z"/></g></g>`;
  const flag = i => `<g transform="${at(i)}"><g class="fan pen" style="--i:${i * 5 % 7}"><path d="M34 60L38-52H42L40 60z"/>${cs.map((c, k) => `<rect x="${42 + k * 40 / cs.length}" y="-54" width="${40 / cs.length + .5}" height="26" fill="${c}"/>`).join('')}</g></g>`;
  $('#crowd').innerHTML = all.map(body).join('') + all.filter(i => i % 3 === 1).map(flag).join('');
}

/* ---------- flashcards: for learning, at your own pace ---------- */
const NEED = 2; // right answers in a row before a card is learned
let T; // { q: ids still to come, id, opts: the four names, over: answered, said: the answer, or null for "I don't know" }
const known = f => S.known[f.id] || 0, learned = f => known(f) >= NEED;
const tried = f => S.tally[f.id] || [0, 0]; // times right, times asked
const cards = () => inSets(S.study || USUAL[0]);
function choices(f) { // the right name and three of the same kind: one look-alike at first, only look-alikes once you have had it right
  const kin = g => g !== f && g.kind === f.kind && (f.kind !== 'other' || g.region === f.region), mine = cards();
  const all = LOOKS[f.id].split(' ').map(id => byId[id]).filter(kin), alike = [...all.filter(g => mine.includes(g)), ...all.filter(g => !mine.includes(g))];
  const picks = [f, ...shuffle(alike.slice(0, 4)).slice(0, known(f) ? 3 : 1)];
  for (const from of [mine.filter(kin), FLAGS.filter(kin), FLAGS]) for (const g of shuffle(from)) if (picks.length < 4 && !picks.includes(g) && !twin(f, g)) picks.push(g);
  return shuffle(picks).map(g => g.id);
}
function dealCards() { // famous flags come up about half the time while there are any left, so a big pile starts gently
  const left = shuffle(cards().filter(f => !learned(f))), a = left.filter(famous), b = left.filter(f => !famous(f)), out = [];
  while (a.length && b.length) out.push((rnd(2) ? a : b).pop());
  T = { q: [...out, ...a, ...b].map(f => f.id) }; nextCard();
}
function nextCard() {
  T.id = T.q.shift() || null; T.opts = T.id ? choices(byId[T.id]) : []; T.over = false; T.said = null; drawCard();
}
function drawCard() {
  const f = byId[T.id];
  $('#study').innerHTML = '<div class="meter"><div role="img" id="c-bar"><i></i><i></i></div><p id="c-got"></p><p id="c-score"></p></div>' + (f
    ? `<div class="flip"><div><div class="front">${img(f, 'A flag in ' + colNames(f))}</div><div class="back"></div></div></div><div class="picks" id="c-picks" role="group" aria-label="Names" tabindex="-1"></div><div class="deal"></div>`
    : drawLearned());
  drawMeter(); if (f) drawPicks();
}
function drawMeter() {
  const all = cards(), got = all.filter(learned).length, half = all.filter(f => known(f) === 1).length, [bar, more] = $('#c-bar').children;
  const right = all.reduce((n, f) => n + tried(f)[0], 0), asked = all.reduce((n, f) => n + tried(f)[1], 0);
  bar.style.width = `${got / all.length * 100}%`; more.style.width = `${half / all.length / NEED * 100}%`;
  $('#c-bar').setAttribute('aria-label', `${got} of ${all.length} learned, ${half} halfway`);
  $('#c-got').textContent = `${got} of ${all.length} learned`;
  $('#c-score').textContent = asked ? `${right} right, ${asked - right} missed` : '';
}
function drawPicks() { // the four names, and after a guess the back of the card
  const f = byId[T.id], ok = T.said === f.id, [right, asked] = tried(f), card = $('.flip');
  $('#study').classList.toggle('told', T.over); card.classList.toggle('over', T.over); card.classList.toggle('miss', !ok);
  $('.front').setAttribute('aria-hidden', T.over); $('.back').setAttribute('aria-hidden', !T.over);
  $('.back').innerHTML = !T.over ? '' : `${img(f)}<div><p><b>${ok ? 'Right' : T.said ? 'Not ' + esc(byId[T.said].name) : 'Here it is'}</b></p><p class="big" style="${fit(f.name)}">${esc(f.name)}</p>${about(f)}<p><b>${esc(f.kind === 'pride' ? 'Pride flag' : f.region)}</b></p></div>`;
  $('#c-picks').innerHTML = T.opts.map((o, i) => {
    const what = !T.over ? '' : o === f.id ? ' right' : o === T.said ? ' wrong' : '', tag = what === ' right' ? (ok ? 'You got it' : 'Answer') : what ? 'Your pick' : '';
    return `<button class="pick${what}" ${T.over ? 'data-info' : 'data-pick'}="${o}">${T.over ? img(byId[o]) : `<small aria-hidden="true">${i + 1}</small>`}<b>${esc(byId[o].name)}</b>${tag && `<span>${tag}</span>`}</button>`;
  }).join('');
  const note = !T.over ? (asked ? `Right ${right} of ${asked} ${asked > 1 ? 'times' : 'time'} so far.` : 'First time for this one.') : learned(f) ? 'That’s twice in a row. Learned.' : ok ? 'One more and it’s learned.' : 'It will come back soon.';
  $('.deal').innerHTML = `${T.over ? '<button class="go" data-c="next">Next card</button>' : '<button class="go no" data-c="pass">I don’t know</button>'}<p class="note">${note}</p>`;
  pack($('.back'));
}
function guess(said) { // a miss starts the card's count over and brings it back soon; one right answer brings it back later
  const f = byId[T.id], ok = said === f.id, [right, asked] = tried(f);
  S.known[f.id] = ok ? known(f) + 1 : 0; S.tally[f.id] = [right + (ok ? 1 : 0), asked + 1];
  if (!learned(f)) T.q.splice(Math.min(T.q.length, ok ? 7 : 3), 0, f.id);
  T.over = true; T.said = said; save(); drawMeter(); drawPicks();
  $('.deal .go').focus({ preventScroll: true });
  if (ok) fly(cols(f));
  $('#say').textContent = `${ok ? 'Right' : said ? 'Wrong' : 'Missed'}. ${f.name}.`;
}
function drawLearned() { // the end of the pile, with the flags that took the most tries
  const all = cards(), missed = f => tried(f)[1] - tried(f)[0], worst = all.filter(missed).sort((a, b) => missed(b) - missed(a)).slice(0, 5);
  $('#study').classList.remove('told');
  return `<div class="all"><p class="big">You know all ${all.length} of these</p><p>Choose more flags above, or go through these again.</p>${worst.length ? `<h2>The ones you missed most</h2><div class="worst">${worst.map(f => `<button data-info="${f.id}">${img(f)}<b>${esc(f.name)}</b><span>Missed ${missed(f) > 1 ? missed(f) + ' times' : 'once'}</span></button>`).join('')}</div>` : ''}</div><div class="deal"><button class="go" data-c="again">Start over</button></div>`;
}
$('#study').onclick = e => {
  const b = e.target.closest('[data-pick],[data-c]'); if (!b) return;
  if (b.dataset.pick) return guess(b.dataset.pick);
  if (b.dataset.c === 'pass') return guess(null);
  if (b.dataset.c === 'next') nextCard();
  else { cards().forEach(f => { delete S.known[f.id]; delete S.tally[f.id]; }); save(); dealCards(); }
  const to = $('#c-picks') || $('.deal .go'); to.focus({ preventScroll: true });
};

/* ---------- the checklist ---------- */
function drawSets() {
  const study = view === 'cards', own = study ? S.study : S.sets, on = own || USUAL[!study && S.hard ? 1 : 0], all = on.length === Object.keys(SETS).length;
  const size = has => FLAGS.filter(f => has(f) && (view !== 'guess' || plays(f))).length; // the last one ticked stays ticked, so there is always something to play
  $(study ? '#c-sets' : '#g-sets').innerHTML = `<legend class="sr">Flags to include</legend><label class="every"><input type="checkbox" value="all"${all ? ' checked' : ''}> All flags<small>${size(() => true)}</small></label>` +
    Object.entries(SETS).map(([k, [name, has]]) => `<label><input type="checkbox" value="${k}"${on.includes(k) ? ' checked' : ''}${on.includes(k) && on.length === 1 ? ' disabled' : ''}> ${name}<small>${size(has)}</small></label>`).join('') +
    `<p>${all ? 'Uncheck All flags to go back to the defaults.' : own ? 'Your own mix. For the defaults, check All flags, then uncheck it.' : study ? 'These are the usual cards. Check more to learn more.' : `These are the defaults for ${S.hard ? 'Hard. Check more to make it harder' : 'Easy'}.`}${study ? '' : ' A change here starts a new game.'}</p>`;
}
document.querySelectorAll('.sets').forEach(box => box.onchange = e => {
  const study = view === 'cards', usual = USUAL[!study && S.hard ? 1 : 0], was = (study ? S.study : S.sets) || usual, k = e.target.value;
  const now = Object.keys(SETS).filter(x => x === k ? e.target.checked : was.includes(x)), own = k === 'all' ? e.target.checked ? Object.keys(SETS) : null : same(now, usual) ? null : now;
  if (study) { S.study = own; save(); drawSets(); dealCards(); } else { S.sets = own; restart(); }
  box.querySelector(`[value=${k}]`).focus();
});
const menus = [...document.querySelectorAll('.menu')];
document.addEventListener('click', e => menus.forEach(m => { if (m.open && !m.contains(e.target) && e.target.isConnected) m.open = false; }));
menus.forEach(m => m.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.firstElementChild.focus(); } }));

/* ---------- all flags ---------- */
const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9+ ]/g, ' ').replace(/ +/g, ' ').trim();
let wKind = 'all';
function drawWall() {
  press('#f-kind', 'kind', wKind);
  const q = plain($('#f-find').value), ok = f => (wKind === 'all' || f.kind === wKind) && (!q || plain([f.name, f.alias, f.note, f.region, f.cap || '', f.more || '', f.status || '', f.about || ''].join(' ')).includes(q));
  const some = FLAGS.filter(ok), wall = a => `<div class="wall">${a.map(f => `<button data-info="${f.id}">${img(f)}${esc(f.name)}</button>`).join('')}</div>`;
  const part = k => {
    const a = some.filter(f => f.kind === k), groups = k === 'other' ? [...new Set(a.map(f => f.region))] : [];
    return a.length ? `<section class="panel sheet"><h2>${KINDS[k]} <span>${a.length}</span></h2>${groups.length ? groups.map(g => `<h3>${g}</h3>${wall(a.filter(f => f.region === g))}`).join('') : wall(a)}</section>` : '';
  };
  $('#wall').innerHTML = Object.keys(KINDS).map(part).join('') || '<p class="panel sheet note">No flags match that. Try a shorter word.</p>';
}
$('#f-find').oninput = drawWall;
$('#f-kind').onclick = e => { const b = e.target.closest('button'); if (b) { wKind = b.dataset.kind; drawWall(); } };
const box = $('#info');
function info(id) {
  const f = byId[id];
  box.innerHTML = `${img(f, 'Flag: ' + f.name)}<p class="big" id="info-name">${esc(f.name)}</p>${about(f)}<p>${esc(f.kind === 'pride' || f.kind === 'other' ? 'Group: ' + f.region : f.region)}</p>
    <div class="dots">${cols(f).map(c => `<span><i style="background:${c}"></i>${nameOf(c)}</span>`).join('')}</div>
    <div class="row"><button class="go" data-close>Close</button>${namesBox}</div>`;
  box.querySelector('.names').checked = S.names; box.classList.toggle('named', S.names);
  box.showModal();
}
box.onclick = e => { if (e.target === box || e.target.closest('[data-close]')) box.close(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-info]'); if (b) info(b.dataset.info); });

/* ---------- pages and keys ---------- */
const OLD = { learn: 'cards', name: 'find' }; // older links
let view;
function show() {
  const h = location.hash.slice(1); view = ['find', 'cards', 'flags'].includes(h) ? h : OLD[h] || 'guess';
  const game = view === 'guess' || view === 'find';
  $('#v-game').hidden = !game; $('#v-cards').hidden = view !== 'cards'; $('#learn').hidden = view === 'cards'; $('#v-flags').hidden = view !== 'flags';
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (game) { G = games[view] || newGame(); drawSets(); drawGuess('still'); }
  else if (view === 'cards') { drawSets(); if (!T) dealCards(); }
  else if (!$('#wall').children.length) drawWall();
}
addEventListener('hashchange', () => { show(); scrollTo(0, 0); });
addEventListener('keydown', e => {
  if (box.open || menus.some(m => m.open) || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT)$/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
  if (view === 'cards') {
    if (T.id && !T.over && /^[1-4]$/.test(e.key)) guess(T.opts[e.key - 1]);
  } else if (view !== 'flags' && !G.shown && !G.done && /^[1-4]$/.test(e.key) && cur().opts[e.key - 1]) answer(cur().opts[e.key - 1]);
});

function boot(d) {
  if (d && d.v === 6 && Object.values(d.games).every(g => g.qs.every(q => byId[q.id]))) { Object.assign(games, d.games); T = d.T; } // not from an older version
  crowd(['#FF9AC6', '#FFE14A']); show();
  if (view === 'cards') drawCard();
  fly(HOUSE);
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ v: 6, games, T }));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
}
