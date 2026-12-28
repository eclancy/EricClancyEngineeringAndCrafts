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
const S = { top: [0, 0], known: {}, names: false, hard: false, cardsHard: false, sets: null }; // sets: null means the usual flags for the level
try {
  const old = JSON.parse(localStorage.getItem('stripe-tease-v1')); // cards learned before the site was renamed
  Object.assign(S, old && { known: old.known }, JSON.parse(localStorage.getItem(KEY)));
} catch (e) {}
/* ---------- which flags are in play: one choice for both games ---------- */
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
const USUAL = [['countries', 'pride'], ['countries2', 'pride2', 'places', 'history', 'race', 'pirates', 'groups']]; // easy, hard
const same = (a, b) => a.length === b.length && a.every(k => b.includes(k));
const chosen = hard => S.sets || USUAL[hard ? 1 : 0];
const deck = hard => FLAGS.filter(f => chosen(hard).some(k => SETS[k][1](f)));
if (Array.isArray(S.sets)) { // racing and pirates used to be one set
  if (!S.split && S.sets.includes('race')) S.sets.push('pirates');
  S.sets = [...new Set(S.sets.filter(k => SETS[k]))];
  if (!S.sets.length || same(S.sets, USUAL[0])) S.sets = null;
} else S.sets = null;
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

/* ---------- true colors: which of four flags has these colors? ---------- */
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

let G; // { hard, qs: [{ id, show: colors, opts: ids or 'none', extra: added color, right }], i, log: [{ ok, said }], shown, done, record }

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
function newGame(hard) {
  const picked = [], pools = {}, count = {};
  chosen(hard).forEach(k => { pools[k] = shuffle(FLAGS.filter(f => SETS[k][1](f) && plays(f))); count[k] = 0; });
  for (const strict of [true, false]) while (picked.length < 10) { // no two with the same colors, unless that's all there is
    const ok = f => !picked.includes(f) && !(strict && picked.some(p => twin(p, f))), open = Object.keys(pools).filter(k => pools[k].some(ok));
    if (!open.length) break;
    const k = rank(open, k => (count[k] + 2 * Math.random()) / SETS[k][2])[0]; // whichever set is furthest behind its share, give or take
    picked.push(pools[k].find(ok)); count[k]++;
  }
  // flags with a tiny extra color of their own never get a None ticket: that would be unfair
  const plainOnes = shuffle(picked.filter(f => pal(f).every(p => p[1] >= SMALL))), role = new Map();
  let tricks = hard ? 2 + rnd(2) : 1 + rnd(2), none = hard ? 3 + rnd(2) : 2 + rnd(2);
  const busy = plainOnes.filter(f => cols(f).length > 5)[0]; // a rainbow is the best place to hide a color
  if (busy && tricks && rnd(3)) { role.set(busy, 'extra'); tricks--; }
  for (const f of plainOnes) if (!role.has(f)) { if (tricks) { role.set(f, rnd(3) ? 'extra' : 'absent'); tricks--; } else if (none) { role.set(f, 'none'); none--; } }
  G = { hard, qs: shuffle(picked).map(f => { const r = role.get(f); return question(f, hard, r === 'none' ? null : r, !!r); }), i: 0, log: [], shown: false, done: false };
  S.hard = hard; save();
}
const cur = () => G.qs[G.i];
const points = () => G.log.filter(l => l.ok).length;
const dot = c => `<i class="dot" style="background:${c}" role="img" aria-label="${nameOf(c)}"></i>`;

function hangDrapes(cs, slide) {
  const n = cs.length, box = $('#drapes'), house = $('#house');
  if (slide) house.classList.add('open');
  box.innerHTML = cs.map((c, i) => `<div style="background-color:${c};--go:${i < n / 2 ? `calc(${-i}00% - 72%)` : `calc(${n - 1 - i}00% + 72%)`}">${S.names && !G.done ? `<span>${nameOf(c)}</span>` : ''}</div>`).join('');
  if (slide) { box.offsetWidth; house.classList.remove('open'); }
}

function drawGuess(fresh) {
  const q = cur(), f = byId[q.id], house = $('#house'), last = G.shown && G.log[G.log.length - 1];
  press('#g-mode', 'hard', G.hard ? 1 : 0);
  $('#g-set').textContent = G.done ? 'Curtain call' : `Flag ${G.i + 1} of 10`;
  $('#g-score').textContent = `Score ${points()}`;
  $('#g-bulbs').innerHTML = G.qs.map((_, i) => `<i class="${G.log[i] ? (G.log[i].ok ? 'on' : 'off') : i === G.i && !G.done ? 'now' : ''}"></i>`).join('');
  $('#g-bulbs').setAttribute('aria-label', `${points()} right and ${G.log.length - points()} wrong so far`);
  house.classList.toggle('cheer', !!(last && last.ok && !G.done));
  house.classList.toggle('boo', !!(last && !last.ok && !G.done));
  $('#total').innerHTML = '';
  if (G.done) {
    $('#hang').innerHTML = '';
    hangDrapes(['#C4286F', '#C4286F', '#C4286F', '#C4286F'], true);
    $('#total').innerHTML = `<b>${points()}</b>out of 10`;
    return drawEnd(points());
  }
  if (fresh) hangDrapes(q.show, fresh === 'slide');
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
function drawAct() {
  const q = cur(), f = byId[q.id], act = $('#act');
  if (G.shown) {
    const { ok, said } = G.log[G.log.length - 1], none = q.right === 'none', tw = q.extra ? [] : twins(f);
    const line = ok ? (none ? 'Right, none of these' : 'Right') : none ? `${said === f.id ? 'Close, but it’s' : 'No, it’s'} none of these` : said === 'none' ? 'It was on the tickets' : `Not ${esc(byId[said].name)}`;
    const rest = q.opts.filter(o => o !== 'none' && o !== f.id);
    act.innerHTML = `<div class="verdict ${ok ? 'yes' : ''}"><div><p><b>${line}</b></p>
      ${q.extra ? `<p class="big">One color was added</p><p>Take away ${dot(q.extra)} and you have the ${esc(f.name)} flag.</p>` : `<p class="big">${esc(f.name)}</p>${about(f)}`}
      ${tw.length ? `<p>Same colors: ${esc(list(tw.slice(0, 4).map(t => t.name)))}${tw.length > 4 ? `, plus ${tw.length - 4} more` : ''}.</p>` : ''}</div>
      <button class="go" id="g-next">${G.i === 9 ? 'See your score' : 'Next flag'}</button>
      <div class="rest" role="group" aria-label="The other tickets">${rest.map(o => `<button data-info="${o}">${img(byId[o])}${esc(byId[o].name)}${o === said ? '<span>Your pick</span>' : ''}</button>`).join('')}</div></div>`;
    $('#g-next').focus({ preventScroll: true });
    return;
  }
  act.innerHTML = `<div class="tickets">${q.opts.map((o, i) => { const t = o === 'none' ? 'None of these' : byId[o].name; return `<button class="ticket${o === 'none' ? ' c' : ''}" data-say="${o}"><small aria-hidden="true">${i + 1}</small><span style="${fit(t)}">${esc(t)}</span>${o === 'none' ? '<em>Extra color, or flag not here</em>' : ''}</button>`; }).join('')}</div>
    <div class="under">${namesBox}<span>Best: ${S.top[G.hard ? 1 : 0]} of 10</span></div>`;
  act.querySelector('.names').checked = S.names;
}
function answer(said) {
  const q = cur(), f = byId[q.id], ok = said === q.right;
  G.log.push({ ok, said }); G.shown = true;
  drawGuess();
  if (ok) fly(cols(f));
  $('#say').textContent = `${ok ? 'Right' : 'Wrong'}. ${q.extra ? `None of these. It was the ${f.name} flag with ${nameOf(q.extra)} added` : (q.right === 'none' ? 'None of these. It was ' : '') + f.name}.`;
}
function nextFlag() {
  if (G.i === 9) {
    G.done = true; const k = G.hard ? 1 : 0, p = points();
    G.record = p > S.top[k]; if (G.record) { S.top[k] = p; save(); }
    return drawGuess();
  }
  G.i++; G.shown = false; drawGuess('slide');
  const h = $('.stage'); if (h.getBoundingClientRect().top < 0) h.scrollIntoView();
}
function drawEnd(p) {
  const line = p === 10 ? 'You passed with flying colors' : p > 7 ? 'Standing ovation' : p > 4 ? 'Warm applause' : 'Tough crowd tonight';
  $('#act').innerHTML = `<div class="head"><div><p class="big">${line}</p><p>${G.record ? 'That’s your new best score.' : `Your best ${G.hard ? 'hard' : 'easy'} score is ${S.top[G.hard ? 1 : 0]} out of 10.`}</p></div><button class="go" id="g-again">Play again</button></div>
    <div class="strip">${G.log.map((l, i) => { const q = G.qs[i], f = byId[q.id]; return `<button data-info="${f.id}">${img(f)}<b>${esc(f.name)}${q.extra ? ' plus ' + dot(q.extra) : ''}</b><span>${l.ok ? 'Right' : 'Missed'}</span></button>`; }).join('')}</div>`;
  $('#say').textContent = `${line}. ${p} out of 10.`;
}
$('#g-mode').onclick = e => { const b = e.target.closest('button'); if (b) { newGame(b.dataset.hard === '1'); drawSets(); drawGuess('slide'); } };
$('#act').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say) answer(b.dataset.say);
  else if (b.id === 'g-next') nextFlag();
  else if (b.id === 'g-again') { newGame(G.hard); drawGuess('slide'); scrollTo(0, 0); }
};
document.addEventListener('change', e => { // the same option sits under the stage and in the flag details
  if (!e.target.matches('.names')) return;
  S.names = e.target.checked; save();
  document.querySelectorAll('.names').forEach(b => b.checked = S.names);
  $('#info').classList.toggle('named', S.names);
  if (!G.shown && !G.done) hangDrapes(cur().show);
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

/* ---------- flashcards ---------- */
const NEED = 2; // right answers in a row before a card counts as learned
let T; // { q: ids still to show, id, opts, said, done }
const known = f => S.known[f.id] || 0;
const pile = () => shuffle(deck(S.cardsHard).filter(f => known(f) < NEED)).map(f => f.id);
function startLearn() { T = { q: pile() }; nextCard(); }
function nextCard() {
  T.id = T.q.shift() || null; T.said = null; T.done = !T.id;
  if (T.id) {
    const f = byId[T.id], near = LOOKS[T.id].split(' '); // flags with the same picture are never in each other's list
    if (S.cardsHard) T.opts = shuffle([T.id, ...shuffle(near.slice(0, 4)).slice(0, 3)]); // three of the four closest
    else { // one look-alike, and two with clearly different colors
      const picks = [f, byId[shuffle(near)[0]]], like = g => g.kind === f.kind && (f.kind !== 'other' || g.region === f.region);
      for (const from of [deck(false), FLAGS]) for (const g of shuffle(from.filter(like))) if (picks.length < 4 && !picks.includes(g) && !picks.some(p => twin(p, g))) picks.push(g);
      for (const id of near) if (picks.length < 4 && !picks.includes(byId[id])) picks.push(byId[id]);
      T.opts = shuffle(picks.map(g => g.id));
    }
  }
  drawLearn();
}
function drawSets() {
  press('#l-mode', 'hard', S.cardsHard ? 1 : 0);
  for (const box of document.querySelectorAll('.sets')) {
    const game = box.id === 'g-sets', hard = game ? S.hard : S.cardsHard, on = chosen(hard), all = on.length === Object.keys(SETS).length;
    const size = has => FLAGS.filter(f => has(f) && (!game || plays(f))).length; // the last one ticked stays ticked, so there is always something to play
    box.innerHTML = `<legend class="sr">Flags to include</legend><label class="every"><input type="checkbox" value="all"${all ? ' checked' : ''}> All flags<small>${size(() => true)}</small></label>` +
      Object.entries(SETS).map(([k, [name, has]]) => `<label><input type="checkbox" value="${k}"${on.includes(k) ? ' checked' : ''}${on.includes(k) && on.length === 1 ? ' disabled' : ''}> ${name}<small>${size(has)}</small></label>`).join('') +
      `<p>${all ? 'Uncheck All flags to go back to the defaults.' : S.sets ? 'Your own mix. For the defaults, check All flags, then uncheck it.' : `These are the defaults for ${hard ? 'Hard' : 'Easy'}.`} ${game ? 'A change here starts a new game.' : ''}</p>`;
  }
}
function drawLearn() {
  const d = deck(S.cardsHard), got = d.filter(f => known(f) >= NEED).length, half = d.filter(f => known(f) === 1).length, f = byId[T.id], said = T.said;
  const meter = `<div class="meter"><div role="img" aria-label="${got} of ${d.length} learned"><i style="width:${got / d.length * 100}%"></i><i style="width:${half / d.length * 100}%"></i></div><span>${got} of ${d.length} learned</span></div>`;
  if (T.done) {
    $('#learn').innerHTML = meter + `<div class="done"><p class="big">You know all ${d.length} of these</p><p>Choose more flags above, or start these again from scratch.</p><p style="margin-top:16px"><button class="go" data-l="reset">Start again</button></p></div>`;
    return;
  }
  const hint = { pride: f.note, country: f.region, place: f.status, other: f.about }[f.kind], right = said === f.id;
  const front = `<div class="front"${said ? ' aria-hidden="true"' : ''}><p class="big" style="--w:${longest(f.name)}">${esc(f.name)}</p><p>${esc(hint)}</p></div>`;
  const back = `<div class="back"${said ? '' : ' aria-hidden="true"'}>${img(f)}<p class="big">${esc(f.name)}</p>${about(f)}<p><b>${esc(f.region)}</b></p></div>`;
  const looks = T.opts.map((id, i) => {
    const g = byId[id], st = !said ? '' : id === f.id ? 'right' : id === said ? 'wrong' : '';
    return `<button class="look ${st}" data-pick="${id}"${said ? ' disabled' : ` aria-label="Flag ${i + 1}, in ${esc(colNames(g))}"`}>${img(g)}<span>${said ? esc(g.name) : i + 1}${st ? `<b>${st === 'right' ? 'Correct' : 'Your pick'}</b>` : ''}</span></button>`; }).join('');
  const note = !said ? 'Get a card right twice in a row and it counts as learned.' : !right ? 'Not that one. This card will come back soon.' : known(f) >= NEED ? 'Right. That one’s learned, so it’s out of the pile.' : 'Right. Once more and it counts as learned.';
  $('#learn').innerHTML = meter + `<div class="card3${said ? ' over' : ''}" id="card"><div>${front}${back}</div></div>
    <div class="picks"><div class="looks">${looks}</div>${said ? '<button class="go" data-l="next">Next card</button>' : ''}<p class="note">${note}</p>${said ? `<div class="facts">${about(f).replace(`<p>${esc(hint)}</p>`, '')}</div>` : ''}</div>`;
}
function choose(id) {
  if (T.said || T.done) return;
  const ok = id === T.id, n = S.known[T.id] = ok ? Math.min(NEED, (S.known[T.id] || 0) + 1) : 0; save();
  if (n < NEED) T.q.splice(Math.min(T.q.length, ok ? 7 : 3), 0, T.id);
  T.said = id; drawLearn();
  const c = $('#card'); c.classList.remove('over'); c.offsetWidth; c.classList.add('over'); // turn the card over
  $('[data-l=next]').focus({ preventScroll: true });
  $('.looks').scrollIntoView({ block: 'nearest' }); // on a small screen, the flags stay clear of the button
  $('#say').textContent = ok ? `Right, ${byId[id].name}.` : `No, that’s ${byId[id].name}.`;
}
$('#learn').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.pick) choose(b.dataset.pick);
  else if (b.dataset.l === 'next') nextCard();
  else if (b.dataset.l === 'reset') { deck(S.cardsHard).forEach(f => delete S.known[f.id]); save(); startLearn(); }
});
$('#l-mode').onclick = e => { const b = e.target.closest('button'); if (b) { S.cardsHard = b.dataset.hard === '1'; save(); drawSets(); startLearn(); } };
document.querySelectorAll('.sets').forEach(box => box.onchange = e => {
  const k = e.target.value, game = box.id === 'g-sets', hard = game ? S.hard : S.cardsHard, was = chosen(hard);
  const now = Object.keys(SETS).filter(x => x === k ? e.target.checked : was.includes(x));
  S.sets = k === 'all' ? e.target.checked ? Object.keys(SETS) : null : same(now, USUAL[hard ? 1 : 0]) ? null : now;
  save(); drawSets(); box.querySelector(`[value=${k}]`).focus();
  if (game || !G.log.length || G.done) { newGame(G.hard); drawGuess(game ? 'slide' : 'still'); } // a game half played in the other tab can be finished first
  if (T.id && deck(S.cardsHard).includes(byId[T.id])) { T.q = pile().filter(id => id !== T.id || T.said); drawLearn(); } else startLearn(); // keep the card in play if it still belongs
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
const VIEWS = ['guess', 'cards', 'flags'];
let view;
function show() {
  const h = location.hash.slice(1); view = VIEWS.includes(h) ? h : h === 'learn' || h === 'name' ? 'cards' : 'guess'; // older links
  VIEWS.forEach(v => $('#v-' + v).hidden = v !== view);
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (view === 'flags' && !$('#wall').children.length) drawWall();
}
addEventListener('hashchange', () => { show(); scrollTo(0, 0); });
addEventListener('keydown', e => {
  if (box.open || menus.some(m => m.open) || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT)$/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
  if (view === 'guess' && !G.shown && !G.done && /^[1-4]$/.test(e.key) && cur().opts[e.key - 1]) answer(cur().opts[e.key - 1]);
  if (view === 'cards' && !T.done && !T.said && /^[1-4]$/.test(e.key)) choose(T.opts[e.key - 1]);
});

function boot(d) {
  if (!d || d.v !== 2) d = {}; // ignore a game left open in an older version
  if (d.G && d.G.qs && d.G.qs.every(q => byId[q.id])) G = d.G; else newGame(S.hard);
  drawSets();
  if (d.T && d.T.q && d.T.opts && byId[d.T.id] && deck(S.cardsHard).includes(byId[d.T.id])) { T = d.T; drawLearn(); } else startLearn();
  crowd(['#FF9AC6', '#FFE14A']);
  drawGuess('still'); show();
  fly(HOUSE);
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ v: 2, G, T }));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
}
