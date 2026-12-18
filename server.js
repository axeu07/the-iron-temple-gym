// The Iron Temple — zero-dependency live gym server
// Run: node server.js   (PORT, SIMULATE=0 optional)
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DB_FILE = path.join(ROOT, 'data', 'db.json');
const SEED_FILE = path.join(ROOT, 'data', 'seed.json');
const SIMULATE = process.env.SIMULATE !== '0';

// ---------- persistence ----------
function loadDb() {
  const file = fs.existsSync(DB_FILE) ? DB_FILE : SEED_FILE;
  const db = JSON.parse(fs.readFileSync(file, 'utf8'));
  db.bookings ||= [];
  db.leads ||= [];
  db.announcements ||= [];
  db.leaderboard ||= [];
  return db;
}
const db = loadDb();
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), (e) => e && console.error('save failed', e));
  }, 300);
}

// ---------- helpers ----------
const id = () => crypto.randomBytes(5).toString('hex');
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const pad = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const clean = (s, max = 80) => String(s ?? '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, max);
const firstNameInitial = (name) => {
  const parts = clean(name).split(/\s+/).filter(Boolean);
  if (!parts.length) return 'A member';
  return parts.length > 1 ? `${parts[0]} ${parts[1][0].toUpperCase()}.` : parts[0];
};

// Typical crowd curve (share of capacity) per hour, weekday vs weekend.
const CURVE_WEEKDAY = [0, 0, 0, 0, 0, 0.18, 0.42, 0.55, 0.4, 0.28, 0.24, 0.27, 0.38, 0.33, 0.22, 0.24, 0.38, 0.66, 0.82, 0.74, 0.5, 0.3, 0.12, 0];
const CURVE_WEEKEND = [0, 0, 0, 0, 0, 0, 0, 0.16, 0.35, 0.55, 0.62, 0.58, 0.48, 0.4, 0.36, 0.34, 0.33, 0.3, 0.24, 0.16, 0.08, 0, 0, 0];
function forecastFor(date) {
  const wk = date.getDay() === 0 || date.getDay() === 6;
  return (wk ? CURVE_WEEKEND : CURVE_WEEKDAY).map((v) => Math.round(v * 100));
}
function isOpen(date) {
  const h = db.gym.hours[date.getDay()];
  if (!h) return false;
  const mins = date.getHours() * 60 + date.getMinutes();
  const [o, c] = h.map((t) => { const [hh, mm] = t.split(':').map(Number); return hh * 60 + mm; });
  return mins >= o && mins < c;
}
function targetOccupancy(date) {
  if (!isOpen(date)) return 0;
  const curve = forecastFor(date);
  const h = date.getHours();
  const frac = date.getMinutes() / 60;
  const v = curve[h] + (curve[(h + 1) % 24] - curve[h]) * frac;
  return Math.round((v / 100) * db.gym.capacity);
}

// ---------- live state (memory) ----------
const live = {
  occupancy: targetOccupancy(new Date()),
  hourly: {},            // hour -> [sum, samples] for today
  hourlyDate: isoDate(new Date()),
  feed: [],
};
function recordHourly() {
  const now = new Date();
  if (live.hourlyDate !== isoDate(now)) { live.hourly = {}; live.hourlyDate = isoDate(now); }
  const h = now.getHours();
  const slot = (live.hourly[h] ||= [0, 0]);
  slot[0] += live.occupancy; slot[1] += 1;
}
function hourlyActual() {
  const out = Array(24).fill(null);
  for (const [h, [sum, n]] of Object.entries(live.hourly)) out[h] = Math.round((sum / n / db.gym.capacity) * 100);
  return out;
}

function bookingCounts() {
  const counts = {};
  const today = isoDate(new Date());
  for (const b of db.bookings) {
    if (b.date < today) continue;
    const k = `${b.classId}|${b.date}`;
    counts[k] = (counts[k] || 0) + 1;
  }
  return counts;
}

function publicState() {
  const now = new Date();
  return {
    serverTime: now.toISOString(),
    gym: db.gym,
    open: isOpen(now),
    occupancy: live.occupancy,
    forecast: forecastFor(now),
    actual: hourlyActual(),
    classes: db.classes,
    trainers: db.trainers,
    counts: bookingCounts(),
    leaderboard: topBoard(),
    announcements: db.announcements.slice(-5).reverse(),
    feed: live.feed.slice(0, 20),
    viewers: clients.size,
  };
}
function topBoard() {
  return [...db.leaderboard].sort((a, b) => b.score - a.score).slice(0, 8);
}

// ---------- SSE ----------
const clients = new Set();
function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of clients) res.write(msg);
}
function pushFeed(type, text) {
  const item = { id: id(), type, text, at: new Date().toISOString() };
  live.feed.unshift(item);
  live.feed.length = Math.min(live.feed.length, 50);
  broadcast('feed', item);
  return item;
}
setInterval(() => broadcast('ping', { t: Date.now() }), 20000);

// ---------- simulator ----------
const ZONES = ['Free Weights', 'Platform 2', 'Rig Bay', 'Turf Lane', 'Cardio Deck', 'Cable Row', 'Sauna'];
const ACTIONS = ['checked in', 'checked in', 'checked in', 'hit the platform', 'started a conditioning block', 'grabbed a rack'];
const NAMES = ['Ava', 'Marcus', 'Priya', 'Leo', 'Zara', 'Kenji', 'Imani', 'Diego', 'Noor', 'Theo', 'Sasha', 'Omar', 'Lena', 'Ravi', 'Jade', 'Felix'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

function simulateTick() {
  const now = new Date();
  const target = targetOccupancy(now);
  const drift = (target - live.occupancy) * 0.25;
  const noise = (Math.random() - 0.5) * 4;
  const prev = live.occupancy;
  live.occupancy = clamp(Math.round(live.occupancy + drift + noise), 0, db.gym.capacity);
  recordHourly();
  if (live.occupancy !== prev) broadcast('occupancy', { occupancy: live.occupancy, actual: hourlyActual(), at: now.toISOString() });
  if (live.occupancy > prev && Math.random() < 0.55) {
    pushFeed('checkin', `${pick(NAMES)} ${pick(ACTIONS)} · ${pick(ZONES)}`);
  }
  if (isOpen(now) && Math.random() < 0.04) simulatePR();
}
function simulatePR() {
  const lifts = [['Deadlift', 5], ['Back Squat', 5], ['Bench Press', 2.5], ['Clean & Jerk', 2.5]];
  const [lift, step] = pick(lifts);
  const pool = db.leaderboard.filter((e) => e.lift === lift);
  const entry = pick(pool.length ? pool : db.leaderboard);
  if (!entry) return;
  entry.score += step;
  entry.at = new Date().toISOString();
  save();
  pushFeed('pr', `🔥 ${entry.name} just hit a ${entry.score}kg ${entry.lift} PR`);
  broadcast('leaderboard', topBoard());
}
if (SIMULATE) {
  (function loop() { simulateTick(); setTimeout(loop, 3000 + Math.random() * 4000); })();
}

// ---------- http ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.json': 'application/json', '.webp': 'image/webp' };

function send(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 1e5) { reject(new Error('too large')); req.destroy(); } });
    req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('bad json')); } });
  });
}

const routes = {
  'GET /api/state': (req, res) => send(res, 200, publicState()),

  'GET /api/stream': (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 3000\n\n');
    clients.add(res);
    broadcast('viewers', { viewers: clients.size });
    req.on('close', () => { clients.delete(res); broadcast('viewers', { viewers: clients.size }); });
  },

  'POST /api/book': async (req, res) => {
    const { classId, date, name, email } = await readBody(req);
    const cls = db.classes.find((c) => c.id === classId);
    if (!cls) return send(res, 404, { error: 'Class not found' });
    const n = clean(name, 40);
    const em = clean(email, 120).toLowerCase();
    if (n.length < 2) return send(res, 400, { error: 'Please enter your name' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return send(res, 400, { error: 'Please enter a valid email' });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return send(res, 400, { error: 'Bad date' });
    const d = new Date(`${date}T${cls.start}:00`);
    if (d.getDay() !== cls.day) return send(res, 400, { error: 'That class does not run on that day' });
    const endsAt = new Date(d.getTime() + cls.duration * 60000);
    if (endsAt < new Date()) return send(res, 400, { error: 'This class has already finished' });
    if (d - new Date() > 8 * 864e5) return send(res, 400, { error: 'Bookings open 7 days ahead' });
    const taken = db.bookings.filter((b) => b.classId === classId && b.date === date);
    if (taken.some((b) => b.email === em)) return send(res, 409, { error: "You're already booked into this class" });
    if (taken.length >= cls.capacity) return send(res, 409, { error: 'Class is full' });
    const booking = { id: id(), classId, date, name: n, email: em, at: new Date().toISOString() };
    db.bookings.push(booking);
    save();
    const count = taken.length + 1;
    broadcast('booking', { key: `${classId}|${date}`, count });
    pushFeed('booking', `${firstNameInitial(n)} booked ${cls.title} · ${cls.start}`);
    send(res, 201, { ok: true, bookingId: booking.id, count });
  },

  'POST /api/cancel': async (req, res) => {
    const { bookingId } = await readBody(req);
    const i = db.bookings.findIndex((b) => b.id === bookingId);
    if (i < 0) return send(res, 404, { error: 'Booking not found' });
    const [b] = db.bookings.splice(i, 1);
    save();
    const count = db.bookings.filter((x) => x.classId === b.classId && x.date === b.date).length;
    broadcast('booking', { key: `${b.classId}|${b.date}`, count });
    send(res, 200, { ok: true, count });
  },

  'POST /api/join': async (req, res) => {
    const { name, email, plan, goal } = await readBody(req);
    const n = clean(name, 60), em = clean(email, 120).toLowerCase();
    if (n.length < 2) return send(res, 400, { error: 'Please enter your name' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return send(res, 400, { error: 'Please enter a valid email' });
    const p = db.gym.plans.find((x) => x.id === plan);
    if (!p) return send(res, 400, { error: 'Choose a plan' });
    db.leads.push({ id: id(), name: n, email: em, plan: p.id, goal: clean(goal, 300), at: new Date().toISOString() });
    save();
    pushFeed('join', `Welcome to the Temple, ${firstNameInitial(n)} — ${p.name} member`);
    send(res, 201, { ok: true });
  },
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const key = `${req.method} ${url.pathname}`;
  try {
    if (routes[key]) return await routes[key](req, res, url);
    if (url.pathname.startsWith('/api/')) return send(res, 404, { error: 'Not found' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Method not allowed' });

    let p = decodeURIComponent(url.pathname);
    if (p === '/') p = '/index.html';
    const file = path.normalize(path.join(PUBLIC, p));
    if (!file.startsWith(PUBLIC)) return send(res, 403, { error: 'Forbidden' });
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(data);
    });
  } catch (e) {
    send(res, 400, { error: e.message || 'Bad request' });
  }
});

server.listen(PORT, () => {
  console.log(`\n  🏛  The Iron Temple is live → http://localhost:${PORT}`);
  console.log(`  ⚙  Simulated floor traffic: ${SIMULATE ? 'ON (SIMULATE=0 to disable)' : 'OFF'}\n`);
});
