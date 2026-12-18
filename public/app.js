// The Iron Temple — live front end (no framework)
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const pad = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const minsOf = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const timeAgo = (iso) => { const s = Math.max(0, (Date.now() - new Date(iso)) / 1000); return s < 60 ? 'just now' : s < 3600 ? `${Math.floor(s / 60)}m ago` : `${Math.floor(s / 3600)}h ago`; };

let S = null;                 // server state
let selectedDate = isoDate(new Date());
const myBookings = JSON.parse(localStorage.getItem('it-bookings') || '{}'); // key -> bookingId

async function api(path, body) {
  const r = await fetch(path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

// ---------- mobile menu ----------
(function menu() {
  const btn = $('#menu-btn'), nav = $('#site-nav');
  const set = (open) => { if (open) document.documentElement.style.setProperty('--menu-top', `${Math.max(0, $('.nav').getBoundingClientRect().bottom)}px`); document.body.classList.toggle('menu-open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  btn.onclick = () => set(!document.body.classList.contains('menu-open'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', (m) => m.matches && set(false));
})();

// ---------- boot ----------
(async function boot() {
  S = await api('/api/state');
  renderAll();
  connect();
  setInterval(tick, 1000);
  setInterval(() => document.querySelectorAll('[data-ago]').forEach((n) => (n.textContent = timeAgo(n.dataset.ago))), 30000);
})();

function renderAll() {
  renderOccupancy(); renderDayTabs(); renderClasses(); renderBars(); renderTrainers();
  renderBoard(); renderPlans(); renderFooter(); renderAnnouncement(S.announcements[0]);
  $('#feed').replaceChildren(); [...S.feed].reverse().forEach(addFeed);
  setViewers(S.viewers); tick();
}

// ---------- live stream ----------
function connect() {
  const es = new EventSource('/api/stream');
  es.onopen = () => ($('#conn').hidden = true);
  es.onerror = () => ($('#conn').hidden = false);
  const on = (ev, fn) => es.addEventListener(ev, (e) => fn(JSON.parse(e.data)));
  on('occupancy', (d) => { S.occupancy = d.occupancy; S.actual = d.actual; renderOccupancy(); renderBars(); });
  on('feed', addFeed);
  on('booking', (d) => { S.counts[d.key] = d.count; renderClasses(); });
  on('leaderboard', (list) => { S.leaderboard = list; renderBoard(true); });
  on('announce', renderAnnouncement);
  on('classes', (c) => { S.classes = c; renderClasses(); renderTrainers(); });
  on('viewers', (d) => setViewers(d.viewers));
}

// ---------- clock-driven updates ----------
function tick() {
  const now = new Date();
  $('#clock').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const h = S.gym.hours[now.getDay()];
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = h && mins >= minsOf(h[0]) && mins < minsOf(h[1]);
  const st = $('#open-status');
  st.textContent = open ? `Open · closes ${h[1]}` : `Closed · opens ${nextOpen(now)}`;
  st.className = `status ${open ? 'is-open' : 'is-closed'}`;
  if (now.getSeconds() % 15 === 0) { renderClasses(); renderTrainers(); }
  else updateCountdowns(now);
}
function nextOpen(now) {
  const h = S.gym.hours[now.getDay()];
  if (h && now.getHours() * 60 + now.getMinutes() < minsOf(h[0])) return h[0];
  const t = S.gym.hours[(now.getDay() + 1) % 7];
  return t ? `${DAYS[(now.getDay() + 1) % 7]} ${t[0]}` : 'soon';
}

// ---------- occupancy ----------
function renderOccupancy() {
  const pct = Math.round((S.occupancy / S.gym.capacity) * 100);
  $('#gauge').style.setProperty('--pct', pct);
  $('#occ-count').textContent = S.occupancy;
  $('#occ-cap').textContent = S.gym.capacity;
  $('#occ-label').textContent = pct === 0 ? 'Empty' : pct < 35 ? 'Quiet — plenty of racks' : pct < 65 ? 'Moderate' : pct < 85 ? 'Busy' : 'Packed';
  $('#gauge').dataset.level = pct < 35 ? 'low' : pct < 65 ? 'mid' : 'high';
}
function setViewers(n) { $('#viewers').textContent = n; }

// ---------- feed ----------
function addFeed(item) {
  const ul = $('#feed');
  const li = el('li', `feed-${item.type}`);
  li.append(el('span', null, item.text), ' ');
  const t = el('time', null, timeAgo(item.at)); t.dataset.ago = item.at; li.append(t);
  ul.prepend(li);
  while (ul.children.length > 8) ul.lastChild.remove();
}
function renderAnnouncement(a) {
  if (!a) return;
  $('#announce-text').textContent = a.text;
  $('#announce').hidden = false;
}

// ---------- classes ----------
function renderDayTabs() {
  const wrap = $('#day-tabs'); wrap.replaceChildren();
  for (let i = 0; i < 7; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const key = isoDate(d);
    const b = el('button', 'tab', i === 0 ? 'Today' : `${DAYS[d.getDay()]} ${d.getDate()}`);
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', key === selectedDate);
    b.onclick = () => { selectedDate = key; renderDayTabs(); renderClasses(); };
    wrap.append(b);
  }
}
function classTiming(c, date, now = new Date()) {
  const start = new Date(`${date}T${c.start}:00`);
  const end = new Date(start.getTime() + c.duration * 60000);
  if (now >= end) return { phase: 'done' };
  if (now >= start) return { phase: 'live', progress: (now - start) / (end - start), left: Math.ceil((end - now) / 60000) };
  return { phase: 'upcoming', mins: Math.ceil((start - now) / 60000) };
}
function fmtIn(m) { return m < 60 ? `${m} min` : m < 1440 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${Math.floor(m / 1440)}d`; }

function renderClasses() {
  const list = $('#class-list'); list.replaceChildren();
  const day = new Date(`${selectedDate}T00:00:00`).getDay();
  const items = S.classes.filter((c) => c.day === day).sort((a, b) => minsOf(a.start) - minsOf(b.start));
  if (!items.length) { list.append(el('p', 'muted', 'No classes scheduled on this day. The floor is still open.')); return; }
  for (const c of items) {
    const key = `${c.id}|${selectedDate}`;
    const booked = S.counts[key] || 0;
    const left = Math.max(0, c.capacity - booked);
    const t = classTiming(c, selectedDate);
    const coach = S.trainers.find((x) => x.id === c.coach);

    const card = el('article', `class-card phase-${t.phase}${c.cancelled ? ' is-cancelled' : ''}`);
    card.dataset.cls = c.id;
    const time = el('div', 'class-time'); time.append(el('strong', null, c.start), el('span', null, `${c.duration} min`));
    const info = el('div', 'class-info');
    info.append(el('h3', null, c.title), el('p', 'muted', `${coach ? coach.name : 'Coach TBA'} · ${c.intensity} intensity`));
    const spots = el('div', 'spots');
    const bar = el('div', 'spots-bar'); const fill = el('i'); fill.style.width = `${(booked / c.capacity) * 100}%`; bar.append(fill);
    spots.append(bar, el('span', null, left ? `${left} of ${c.capacity} spots left` : 'Full'));
    info.append(spots);

    const side = el('div', 'class-side');
    side.append(el('span', 'class-status', statusText(c, t)));
    if (myBookings[key]) {
      const b = el('button', 'btn btn-sm btn-ghost', 'Cancel my spot');
      b.onclick = () => cancelBooking(key);
      side.append(el('span', 'badge', '✓ Booked'), b);
    } else if (!c.cancelled && t.phase !== 'done' && left > 0) {
      const b = el('button', 'btn btn-sm', 'Book');
      b.onclick = () => openBooking(c, selectedDate);
      side.append(b);
    }
    if (t.phase === 'live') { const p = el('div', 'progress'); const pf = el('i'); pf.style.width = `${t.progress * 100}%`; p.append(pf); card.append(p); }
    card.append(time, info, side);
    list.append(card);
  }
}
function statusText(c, t) {
  if (c.cancelled) return 'Cancelled';
  if (t.phase === 'done') return 'Finished';
  if (t.phase === 'live') return `● Live · ${t.left} min left`;
  return `Starts in ${fmtIn(t.mins)}`;
}
function updateCountdowns(now) {
  document.querySelectorAll('.class-card').forEach((card) => {
    const c = S.classes.find((x) => x.id === card.dataset.cls);
    const t = classTiming(c, selectedDate, now);
    if (!card.classList.contains(`phase-${t.phase}`)) return renderClasses();
    card.querySelector('.class-status').textContent = statusText(c, t);
    const pf = card.querySelector('.progress i'); if (pf) pf.style.width = `${t.progress * 100}%`;
  });
}

// ---------- booking ----------
let pending = null;
function openBooking(c, date) {
  pending = { c, date };
  $('#book-title').textContent = `Book ${c.title}`;
  $('#book-meta').textContent = `${new Date(`${date}T00:00:00`).toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })} · ${c.start} · ${c.duration} min`;
  $('#book-msg').textContent = '';
  $('#book-dialog').showModal();
}
$('#book-close').onclick = () => $('#book-dialog').close();
$('#book-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = $('#book-msg');
  try {
    const r = await api('/api/book', { classId: pending.c.id, date: pending.date, name: f.get('name'), email: f.get('email') });
    myBookings[`${pending.c.id}|${pending.date}`] = r.bookingId;
    localStorage.setItem('it-bookings', JSON.stringify(myBookings));
    msg.textContent = "You're in. See you on the floor.";
    setTimeout(() => $('#book-dialog').close(), 1200);
    renderClasses();
  } catch (err) { msg.textContent = err.message; }
});
async function cancelBooking(key) {
  try {
    await api('/api/cancel', { bookingId: myBookings[key] });
  } catch { /* already gone */ }
  delete myBookings[key];
  localStorage.setItem('it-bookings', JSON.stringify(myBookings));
  renderClasses();
}

// ---------- busy-times bars ----------
function renderBars() {
  const wrap = $('#bars'); wrap.replaceChildren();
  const nowH = new Date().getHours();
  for (let h = 5; h <= 23; h++) {
    const col = el('div', `bar${h === nowH ? ' is-now' : ''}`);
    col.title = `${pad(h)}:00 — typical ${S.forecast[h]}%${S.actual[h] != null ? `, today ${S.actual[h]}%` : ''}`;
    const fc = el('i', 'fc'); fc.style.height = `${S.forecast[h]}%`;
    const ac = el('i', 'act'); ac.style.height = `${S.actual[h] ?? 0}%`;
    col.append(fc, ac, el('span', null, h % 3 === 0 ? `${h}` : ''));
    wrap.append(col);
  }
}

// ---------- trainers ----------
function renderTrainers() {
  const wrap = $('#trainers'); wrap.replaceChildren();
  const now = new Date(); const today = isoDate(now);
  for (const t of S.trainers) {
    const todays = S.classes.filter((c) => c.coach === t.id && c.day === now.getDay() && !c.cancelled);
    const live = todays.find((c) => classTiming(c, today, now).phase === 'live');
    const next = todays.filter((c) => classTiming(c, today, now).phase === 'upcoming').sort((a, b) => minsOf(a.start) - minsOf(b.start))[0];
    const status = live ? ['busy', `Coaching ${live.title} now`] : next ? ['free', `Next: ${next.title} at ${next.start}`] : ['off', 'No classes today'];
    const card = el('article', 'card trainer');
    const avatar = el('div', 'avatar', t.name.split(' ').map((p) => p[0]).join(''));
    card.append(avatar, el('h3', null, t.name), el('p', 'tag', t.specialty), el('p', 'muted', t.bio), el('p', `presence presence-${status[0]}`, status[1]));
    wrap.append(card);
  }
}

// ---------- leaderboard ----------
let lastBoard = {};
function renderBoard(flash) {
  const ol = $('#leaderboard'); ol.replaceChildren();
  S.leaderboard.forEach((e) => {
    const k = `${e.name}|${e.lift}`;
    const li = el('li', flash && lastBoard[k] !== e.score ? 'flash' : '');
    li.append(el('span', 'who', e.name), el('span', 'lift', e.lift), el('strong', null, `${e.score} kg`));
    ol.append(li);
    lastBoard[k] = e.score;
  });
}

// ---------- plans + join ----------
function renderPlans() {
  const wrap = $('#plans'); wrap.replaceChildren();
  const sel = $('#plan-select'); sel.replaceChildren();
  for (const p of S.gym.plans) {
    const card = el('article', `card plan${p.featured ? ' featured' : ''}`);
    const price = el('p', 'price'); price.append(`$${p.price}`, el('small', null, '/mo'));
    const ul = el('ul'); p.perks.forEach((x) => ul.append(el('li', null, x)));
    const b = el('button', 'btn btn-sm', `Choose ${p.name}`);
    b.onclick = () => { sel.value = p.id; $('#join-form').scrollIntoView({ behavior: 'smooth' }); $('#join-form input').focus({ preventScroll: true }); };
    card.append(el('h3', null, p.name), price, ul, b);
    wrap.append(card);
    const o = el('option', null, `${p.name} — $${p.price}/mo`); o.value = p.id; if (p.featured) o.selected = true; sel.append(o);
  }
}
$('#join-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const msg = $('#join-msg');
  try { await api('/api/join', f); msg.textContent = 'Welcome in. Check your inbox for your free week.'; e.target.reset(); }
  catch (err) { msg.textContent = err.message; }
});

// ---------- footer ----------
function renderFooter() {
  $('#f-address').textContent = S.gym.address;
  $('#f-phone').textContent = S.gym.phone;
  const tb = $('#hours'); tb.replaceChildren();
  const today = new Date().getDay();
  [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
    const tr = el('tr', d === today ? 'today' : '');
    const h = S.gym.hours[d];
    tr.append(el('td', null, DAYS[d]), el('td', null, h ? `${h[0]} – ${h[1]}` : 'Closed'));
    tb.append(tr);
  });
}
