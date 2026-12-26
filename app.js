'use strict';
/* =====================================================================
   Family Christmas Games — TV is the host, phones are the controllers.
   Networking: MQTT relay over secure WebSockets. The TV opens a room; phones message it through the relay.
   ===================================================================== */

const CODE_CHARS = 'BCDFGHJKLMNPQRSTVWXZ';
const COLORS = ['#6F8FD1', '#3FA39C', '#C9A84C', '#E8ECF3', '#A9BEE6', '#8CCFC9', '#E3CF92', '#8C95A6', '#D9A38C', '#B79CD9'];
const TEAMS = [
  { id: 't0', name: 'Team Holly', color: '#3FA39C' },
  { id: 't1', name: 'Team Star', color: '#C9A84C' },
  { id: 't2', name: 'Team Frost', color: '#6F8FD1' },
  { id: 't3', name: 'Team Snow', color: '#E8ECF3' },
];

const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr, n) => shuffle(arr).slice(0, n);
const rand = (n) => Math.floor(Math.random() * n);
const initials = (n) => (String(n || '?').trim().charAt(0) || '?').toUpperCase();
const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)] || 'th');
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
};

/* ---------------- snow ---------------- */
function makeSnow() {
  const s = $('#snow'); if (!s) return;
  let h = '';
  for (let i = 0; i < 28; i++) {
    h += `<i style="left:${rand(100)}%;font-size:${8 + rand(14)}px;animation-duration:${9 + rand(14)}s;animation-delay:-${rand(20)}s">❄</i>`;
  }
  s.innerHTML = h;
}

/* ---------------- sound ---------------- */
let AC = null;
function audioInit() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.resume) AC.resume(); } catch (e) { /* no audio */ } }
function tone(f, d = 0.15, type = 'sine', vol = 0.15, when = 0) {
  if (!AC) return;
  try {
    const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) { /* ignore */ }
}
const SFX = {
  buzz() { tone(220, 0.35, 'square', 0.12); },
  lock() { tone(660, 0.08, 'sine', 0.1); },
  good() { tone(523, 0.12); tone(659, 0.12, 'sine', 0.15, 0.12); tone(784, 0.3, 'sine', 0.15, 0.24); },
  bad() { tone(200, 0.3, 'sawtooth', 0.08); tone(150, 0.4, 'sawtooth', 0.08, 0.2); },
  tick() { tone(1000, 0.03, 'square', 0.04); },
  join() { tone(880, 0.08); tone(1175, 0.12, 'sine', 0.15, 0.08); },
  reveal() { tone(440, 0.06, 'triangle', 0.08); },
};

let wakeLockObj = null;
async function wakeLock() {
  try { if ('wakeLock' in navigator) wakeLockObj = await navigator.wakeLock.request('screen'); } catch (e) { /* not allowed */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wakeLockObj) wakeLock(); });

/* =====================================================================
   HOME
   ===================================================================== */
function renderHome() {
  app.innerHTML = `<div id="tv"><div></div><div id="stage"><div class="home">
    <h1>Family <span>Christmas</span><br>Game Night</h1><div class="brandline">An Estratega production</div>
    <p class="subtitle">On the TV, press Host. On phones, scan the QR code that appears on the TV.</p>
    <div class="row"><button class="btn" id="hostBtn" style="font-size:1.4em">📺 Host on this screen</button></div>
    <div class="row"><input id="codeIn" maxlength="4" placeholder="CODE" autocomplete="off"><button class="btn ghost" id="joinBtn">📱 Join with code</button></div>
    ${resumeSnap() ? `<div class="row"><button class="btn ghost" id="resumeBtn">↻ Resume room ${esc(resumeSnap().code)} (${resumeSnap().players.length} players, scores kept)</button></div>` : ''}
  </div></div><div></div></div>`;
  $('#hostBtn').onclick = () => hostStart();
  if ($('#resumeBtn')) $('#resumeBtn').onclick = () => hostStart(resumeSnap());
  const go = () => { const c = $('#codeIn').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length === 4) startPlayer(c); };
  $('#joinBtn').onclick = go;
  $('#codeIn').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}

/* =====================================================================
   HOST (TV)
   ===================================================================== */
const H = {
  peer: null, code: '', open: false, players: new Map(), mode: 'solo', teamCount: 2, format: 'ffa', fmt: null, only: null, mirror: !!(typeof localStorage !== 'undefined' && (() => { try { return localStorage.getItem('xg_mirror'); } catch (e) { return ''; } })()),
  totals: {}, game: null, view: 'lobby', viewFn: null, controls: [], onControl: null,
  inputHandler: null, token: 0, pending: new Set(), colorIdx: 0, words: null,
  diff: (() => { try { return localStorage.getItem('xg_diff') || 'hard'; } catch (e) { return 'hard'; } })(),
};
let stage = null;

function loadWords() {
  fetch('words.txt').then((r) => (r.ok ? r.text() : '')).then((t) => {
    if (t && t.length > 1000) H.words = new Set(t.split(/\r?\n/).map((w) => w.trim().toLowerCase()).filter(Boolean));
  }).catch(() => {});
}

function resumeSnap() {
  try { const s = JSON.parse(store.get('xg_host_snap') || 'null'); if (s && s.code && Date.now() - s.at < 12 * 3600e3) return s; } catch (e) { /* ignore */ }
  return null;
}
function makeSnap() {
  return { code: H.code, at: Date.now(), mode: H.mode, teamCount: H.teamCount, colorIdx: H.colorIdx, totals: H.totals, broker: H.broker,
    players: [...H.players.values()].map((p) => ({ pid: p.pid, name: p.name, color: p.color, team: p.team, joinedAt: p.joinedAt })) };
}
function restoreSnap(s) {
  if (!s) return;
  H.mode = s.mode || 'solo'; H.teamCount = s.teamCount || 2; H.colorIdx = s.colorIdx || 0;
  H.totals = { ...(s.totals || {}) };
  for (const q of s.players || []) if (!H.players.has(q.pid)) H.players.set(q.pid, { ...q, connected: false, conn: null });
}
function hostStart(snap) {
  audioInit(); wakeLock(); loadWords();
  H.resume = snap || null;
  try { const r = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* ignore */ }
  app.innerHTML = `<div id="tv">
    <div id="tvTop"><button class="btn ghost" id="lobbyBtn" style="font-size:.8em;padding:.4em 1em">⌂ Lobby</button><button class="btn ghost" id="pauseBtn" style="font-size:.8em;padding:.4em 1em;margin-left:.4em">⏸ Pause</button><div class="code"></div><div id="scorebar"></div></div>
    <div id="stage"><div class="center"><div class="title">Opening the room…</div></div></div>
    <div id="tvBottom"></div></div>`;
  stage = $('#stage');
  $('#lobbyBtn').onclick = () => {
    if (H.game && !confirm('End this game and go back to the lobby? Scores from this game will be lost.')) return;
    setPaused(false); abortAll(); H.game = null; renderLobby();
  };
  $('#pauseBtn').onclick = () => setPaused(!H.pausedAt);
  document.addEventListener('keydown', onTvKey);
  openRoom();
  setInterval(() => { if (H.open) { const s = makeSnap(); store.set('xg_host_snap', JSON.stringify(s)); if (H.mq && H.mq.connected) H.mq.publish(TOPIC + H.code + '/all', JSON.stringify({ t: 'snap', s }), { qos: 0 }); } }, 6000);
}

function stageMsg(t, sub = '') { stage.innerHTML = `<div class="center"><div class="title">${esc(t)}</div><div class="subtitle">${esc(sub)}</div></div>`; }

/* ---------- relay transport (MQTT over secure WebSocket, port 443) ---------- */
const BROKERS = [
  { url: 'wss://public.cloud.shiftr.io', opts: { username: 'public', password: 'public' } },
  { url: 'wss://broker.emqx.io:8084/mqtt', opts: {} },
];
const TOPIC = 'famxmasgames/v2/';
function mqttConnect(idx) {
  return new Promise((res, rej) => {
    const b = BROKERS[idx];
    let c;
    try {
      c = mqtt.connect(b.url, { ...b.opts, clientId: 'fx' + Math.random().toString(36).slice(2, 12), connectTimeout: 8000, reconnectPeriod: 2000, keepalive: 20, clean: true });
    } catch (e) { rej(e); return; }
    c.on('error', () => {});
    let done = false;
    const t = setTimeout(() => { if (!done) { done = true; try { c.end(true); } catch (e) { /* ignore */ } rej(new Error('timeout')); } }, 9000);
    c.once('connect', () => { if (done) return; done = true; clearTimeout(t); res(c); });
  });
}
async function connectAny(start = 0) {
  for (let i = start; i < BROKERS.length; i++) {
    try { return { c: await mqttConnect(i), idx: i }; } catch (e) { /* try next */ }
  }
  throw new Error('No relay reachable');
}

H.conns = new Map(); H.lastSeen = {}; H.broker = 0;
function hostConn(pid) {
  let c = H.conns.get(pid);
  if (!c) {
    c = { pid, open: true, close() {}, send: (m) => { if (H.mq && H.mq.connected) H.mq.publish(TOPIC + H.code + '/p/' + pid, JSON.stringify(m), { qos: 1 }); } };
    H.conns.set(pid, c);
  }
  return c;
}

async function openRoom() {
  if (typeof mqtt === 'undefined') { stageMsg('Could not load the connection library', 'Check the internet connection and refresh the page.'); return; }
  H.code = H.resume?.code || Array.from({ length: 4 }, () => CODE_CHARS[rand(CODE_CHARS.length)]).join('');
  if (H.resume) { restoreSnap(H.resume); toast(`↻ Room ${H.code} is back. Phones will reconnect by themselves.`); }
  let r;
  try { r = await connectAny(H.resume?.broker || 0); } catch (e) { stageMsg('Could not reach the game server', 'Check the internet connection, then refresh the page.'); return; }
  H.mq = r.c; H.broker = r.idx;
  const inbox = TOPIC + H.code + '/h';
  H.mq.subscribe(inbox, { qos: 1 });
  H.mq.on('connect', () => { H.mq.subscribe(inbox, { qos: 1 }); });
  H.mq.on('message', (topic, buf) => {
    if (topic !== inbox) return;
    let d; try { d = JSON.parse(buf.toString()); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    const pid = String(d.from || '').slice(0, 40); if (!pid) return;
    const conn = hostConn(pid); conn.pid = pid;
    H.lastSeen[pid] = Date.now();
    if (d.t === 'ping') conn.send({ t: 'pong' });
    const p = H.players.get(pid);
    if (d.t !== 'hello' && p && (!p.connected || p.conn !== conn)) { p.conn = conn; p.connected = true; onRosterChange(); }
    if (d.t === 'ping') return;
    d.pid = pid;
    onHostData(conn, d);
  });
  setInterval(() => {
    const now = Date.now();
    for (const p of H.players.values()) if (p.connected && now - (H.lastSeen[p.pid] || 0) > 12000 && p.conn) onHostClose(p.conn);
  }, 2000);
  H.open = true;
  startMirror();
  $('#tvTop .code').innerHTML = `<small>Room</small>${H.code}`;
  renderLobby();
}

function mirrorTick() {
  clearTimeout(H.mirT);
  H.mirT = setTimeout(() => {
    if (!H.mq || !H.mq.connected) return;
    let html = '';
    if (H.mirror && H.view === 'game' && stage) {
      html = stage.innerHTML.replace(/<div class="timerwrap">[\s\S]*?<\/div><div class="tnum" id="tvTnum">[^<]*<\/div><\/div>/g, '');
      const bar = $('#scorebar'); if (bar) html = `<div class="mbar">${bar.innerHTML}</div>` + html;
    }
    if (html === H.mirLast) return;
    if (html.length > 120000) html = html.slice(0, 120000);
    H.mirLast = html;
    H.mq.publish(TOPIC + H.code + '/all', JSON.stringify({ t: 'mirror', html }), { qos: 0 });
  }, 250);
}
function startMirror() {
  if (H.mirObs) return;
  H.mirObs = new MutationObserver(mirrorTick);
  H.mirObs.observe($('#tv'), { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style'] });
}
function openEmbed() {
  let w = $('#embedWrap');
  if (!w) {
    w = document.createElement('div'); w.id = 'embedWrap';
    w.innerHTML = `<div class="embedbar"><span>📱 Playing on the host device · Room ${esc(H.code)}</span><button class="btn ghost" id="embedHide">📺 Host screen</button></div><iframe id="embedFrame" src="${joinUrl()}&embed=1" allow="autoplay; vibrate; screen-wake-lock"></iframe>`;
    document.body.appendChild(w);
    $('#embedHide').onclick = () => { w.classList.add('hidden'); showEmbedTab(); };
  }
  w.classList.remove('hidden'); const t = $('#embedTab'); if (t) t.remove();
}
function showEmbedTab() {
  if ($('#embedTab')) return;
  const b = document.createElement('button'); b.id = 'embedTab'; b.className = 'btn'; b.textContent = '📱 My controller';
  b.onclick = openEmbed; document.body.appendChild(b);
}

function joinUrl() { return location.origin + location.pathname + '?join=' + H.code + (H.broker ? '&b=' + H.broker : ''); }

function onHostData(conn, d) {
  if (!d || typeof d !== 'object') return;
  if (d.t === 'hello') {
    const pid = String(d.pid || '').slice(0, 40);
    if (!pid) return;
    let name = String(d.name || '').trim().replace(/\s+/g, ' ').slice(0, 14) || 'Player';
    let p = H.players.get(pid);
    if (p) {
      if (p.conn && p.conn !== conn) { try { p.conn.close(); } catch (e) { /* ignore */ } }
      p.conn = conn; p.connected = true;
    } else {
      if (H.players.size >= 10) { try { conn.send({ t: 'full' }); } catch (e) { /* ignore */ } setTimeout(() => conn.close(), 800); return; }
      const taken = new Set([...H.players.values()].map((x) => x.name.toLowerCase()));
      const base = name; let n = 2;
      while (taken.has(name.toLowerCase())) name = base.slice(0, 11) + ' ' + (n++);
      p = { pid, name, conn, connected: true, color: COLORS[H.colorIdx++ % COLORS.length], team: smallestTeam(), joinedAt: Date.now() };
      H.players.set(pid, p);
      SFX.join();
    }
    conn.pid = pid;
    onRosterChange();
    return;
  }
  const p = H.players.get(conn.pid);
  if (!p || p.conn !== conn) return;
  if (d.t === 'input') { if (H.inputHandler && !H.pausedAt && inOnly(p.pid)) H.inputHandler(p, d); }
  else if (d.t === 'leave') removePlayer(p.pid, false);
  else if (d.t === 'ctl') { if (vip() !== p) return; if (d.id === '__lobby') { if (H.game) { setPaused(false); abortAll(); H.game = null; renderLobby(); toast('👑 The captain ended the game'); } return; } if (d.id === '__pause') { setPaused(!H.pausedAt); return; } triggerControl(String(d.id)); }
}

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3500);
}
function removePlayer(pid, kicked) {
  const p = H.players.get(pid);
  if (!p) return;
  if (kicked && p.conn) { try { p.conn.send({ t: 'removed' }); } catch (e) { /* ignore */ } }
  H.players.delete(pid);
  delete H.lastSeen[pid];
  try { toast(`👋 ${p.name} has left the game`); } catch (e) { /* ignore */ }
  onRosterChange();
}

function onHostClose(conn) {
  const p = H.players.get(conn.pid);
  if (p && p.conn === conn) { p.connected = false; p.conn = null; onRosterChange(); }
}

function onRosterChange() {
  if (H.view === 'lobby') renderLobby(); else { renderScorebar(); refreshPhones(); }
}

function smallestTeam() {
  const counts = Array(H.teamCount).fill(0);
  for (const p of H.players.values()) if (p.team < H.teamCount) counts[p.team]++;
  return counts.indexOf(Math.min(...counts));
}
function playersSorted() { return [...H.players.values()].sort((a, b) => a.joinedAt - b.joinedAt); }
function vip() { return playersSorted().find((p) => p.connected) || null; }
function inOnly(pid) { if (!H.only) return true; const p = H.players.get(pid); if (!p) return false; return H.only.has(H.mode === 'solo' ? pid : TEAMS[p.team]?.id); }
function connectedPids() { return playersSorted().filter((p) => p.connected && inOnly(p.pid)).map((p) => p.pid); }

function sides() {
  const ps = playersSorted();
  const all = H.mode === 'solo' ? ps.map((p) => ({ id: p.pid, name: p.name, color: p.color, members: [p.pid] }))
    : TEAMS.slice(0, H.teamCount).map((t, i) => ({ id: t.id, name: t.name, color: t.color, members: ps.filter((p) => p.team === i).map((p) => p.pid) })).filter((s) => s.members.length);
  return H.only ? all.filter((s) => H.only.has(s.id)) : all;
}
function sideOf(pid) { return sides().find((s) => s.members.includes(pid)) || null; }

/* ---------- scores ---------- */
function curScores() { return H.game ? H.game.scores : H.totals; }
function addScore(sideId, pts) {
  if (!H.game || !sideId) return;
  H.game.scores[sideId] = (H.game.scores[sideId] || 0) + pts;
  renderScorebar();
}
function awardSide(sideId, pts) { addScore(sideId, Math.round(pts)); }
/* When everyone answers at once: in team mode the team gets the AVERAGE of its members (fair for uneven teams). */
function awardEach(pid, pts) { const s = sideOf(pid); if (!s) return; addScore(s.id, H.mode === 'solo' ? pts : pts / s.members.length); }
function rankSides(scores) {
  const ss = sides().map((s) => ({ ...s, pts: Math.round(scores[s.id] || 0) })).sort((a, b) => b.pts - a.pts);
  let rank = 0, prev = null;
  ss.forEach((s, i) => { if (s.pts !== prev) { rank = i + 1; prev = s.pts; } s.rank = rank; });
  return ss;
}

function renderScorebar() {
  const el = $('#scorebar'); if (!el) return;
  const sc = curScores();
  el.innerHTML = sides().map((s) => {
    const off = H.mode === 'solo' && !H.players.get(s.id)?.connected;
    return `<span class="chip ${off ? 'off' : ''}"><span class="dot" style="background:${s.color}"></span>${esc(s.name)} <b>${Math.round(sc[s.id] || 0)}</b></span>`;
  }).join('');
}

/* ---------- phones ---------- */
function defaultView() {
  return H.view === 'lobby'
    ? { screen: 'wait', title: "You're in! 🎄", msg: 'Waiting for a game to start…' }
    : { screen: 'wait', title: '👀 Watch the TV', msg: '' };
}
function sendView(p) {
  if (!p.conn || !p.connected) return;
  const s = sideOf(p.pid);
  const h = { name: p.name, color: p.color, side: H.mode === 'teams' && s ? s.name : '', sideColor: s ? s.color : p.color, score: s ? Math.round(curScores()[s.id] || 0) : 0 };
  if (s) {
    const ranked = rankSides(curScores());
    const me = ranked.find((x) => x.id === s.id);
    if (me && ranked.length > 1) { h.rank = me.rank; h.of = ranked.length; h.tied = ranked.filter((x) => x.rank === me.rank).length > 1; }
  }
  let v = (H.viewFn && H.viewFn(p)) || defaultView();
  if (H.only && H.view === 'game' && !inOnly(p.pid)) v = { screen: 'wait', title: '👀 You\'re watching', msg: [...H.only].map(sideName).join(' vs ') };
  const isVip = vip() === p;
  const ctl = isVip ? H.controls.map((c) => ({ id: c.id, label: c.label })) : [];
  const ctlLabel = isVip && ctl.length ? (H.view === 'lobby' ? "👑 You're the captain: pick a game" : '👑 Captain controls') : '';
  if (H.timer && !H.pausedAt && v.screen && v.screen !== 'wait' && v.screen !== 'review') { const left = (H.timer.end - gnow()) / 1000; if (left > 0) h.tleft = Math.round(left * 10) / 10; }
  if (H.pausedAt) h.paused = true;
  const lobby = isVip && !!H.game;
  try { p.conn.send({ t: 'view', h, v, ctl, ctlLabel, lobby, paused: !!H.pausedAt }); } catch (e) { /* ignore */ }
}
function refreshPhones() { for (const p of H.players.values()) sendView(p); }
function setView(fn) { H.viewFn = fn; refreshPhones(); }

/* ---------- controls (TV buttons + captain's phone + keyboard) ---------- */
function setControls(list, opts = {}) {
  H.controls = list || [];
  const el = $('#tvBottom');
  if (el && opts.tv === false) {
    el.innerHTML = H.controls.length ? '<span class="hint">Click a game above, or the captain 👑 picks one on their phone</span>' : '';
  } else if (el) {
    el.innerHTML = H.controls.map((c, i) => `<button class="btn ${i === 0 ? '' : 'ghost'}" data-c="${esc(c.id)}">${esc(c.label)}</button>`).join('')
      + (H.controls.length ? `<span class="hint">Space = ${esc(H.controls[0].label)} · captain can also press it on their phone</span>` : '');
    el.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => triggerControl(b.dataset.c); });
  }
  refreshPhones();
}
function triggerControl(id) {
  if (!H.controls.find((c) => c.id === id)) return;
  if (H.onControl) H.onControl(id);
}
function onTvKey(e) {
  if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (H.view === 'lobby') return;
  if (e.key === 'p' || e.key === 'P') { setPaused(!H.pausedAt); return; }
  if ((e.key === ' ' || e.key === 'Enter') && H.controls[0]) { e.preventDefault(); triggerControl(H.controls[0].id); }
  else if (/^[1-9]$/.test(e.key) && H.controls[+e.key - 1]) triggerControl(H.controls[+e.key - 1].id);
}

/* ---------- cancellable waits ---------- */
class Abort extends Error {}
function pend(setup) {
  const tok = H.token;
  return new Promise((res, rej) => {
    if (tok !== H.token) { rej(new Abort()); return; }
    const e = { rej, cleanup: null, done: false };
    const done = (v) => {
      if (e.done) return; e.done = true; H.pending.delete(e);
      try { if (e.cleanup) e.cleanup(); } catch (x) { /* ignore */ }
      res(v);
    };
    H.pending.add(e);
    const c = setup(done);
    if (e.done) { if (c) c(); } else e.cleanup = c || null;
  });
}
function abortAll() {
  H.token++;
  const list = [...H.pending]; H.pending.clear();
  for (const e of list) { e.done = true; try { if (e.cleanup) e.cleanup(); } catch (x) { /* ignore */ } e.rej(new Abort()); }
  H.inputHandler = null; H.onControl = null; H.viewFn = null;
  setControls([]);
}
/* Game clock: freezes while the game is paused. */
const gnow = () => performance.now() - (H.pausedTotal || 0) - (H.pausedAt ? performance.now() - H.pausedAt : 0);
function setPaused(on) {
  if (!H.game && on) return;
  if (on && !H.pausedAt) H.pausedAt = performance.now();
  else if (!on && H.pausedAt) { H.pausedTotal = (H.pausedTotal || 0) + (performance.now() - H.pausedAt); H.pausedAt = 0; }
  let ov = document.getElementById('pauseOv');
  if (H.pausedAt) { if (!ov) { ov = document.createElement('div'); ov.id = 'pauseOv'; ov.innerHTML = '<div>⏸ PAUSED</div><small>The captain can resume from their phone (or press P)</small>'; document.body.appendChild(ov); } }
  else if (ov) ov.remove();
  const pb = $('#pauseBtn'); if (pb) pb.textContent = H.pausedAt ? '▶ Resume' : '⏸ Pause';
  refreshPhones();
}
const sleep = (ms) => pend((done) => { const end = gnow() + ms; const t = setInterval(() => { if (gnow() >= end) done(); }, 50); return () => clearInterval(t); });
function waitControl(buttons) {
  return pend((done) => {
    setControls(buttons);
    H.onControl = (id) => done(id);
    return () => { H.onControl = null; setControls([]); };
  });
}


/* Auto-advance after a reveal: counts down 5s; host or captain can skip (Next) or Pause. */
function autoNext(label, secs = 5) {
  return pend((done) => {
    let left = secs, paused = false;
    const draw = () => setControls(paused ? [{ id: 'next', label }] : [{ id: 'next', label: `${label} (${left})` }, { id: 'pause', label: '⏸ Pause' }]);
    draw();
    H.onControl = (id) => { if (id === 'next') done(); else if (id === 'pause') { paused = true; draw(); } };
    const iv = setInterval(() => { if (paused) return; left--; if (left <= 0) done(); else draw(); }, 1000);
    return () => { clearInterval(iv); H.onControl = null; setControls([]); };
  });
}

function timerHTML() { return `<div class="timerwrap"><div class="timer" id="tvTimer"><div style="width:100%"></div></div><div class="tnum" id="tvTnum"></div></div>`; }
function runTimer(seconds, onEnd, total = seconds) {
  const t0 = gnow(); let lastSec = null;
  const tok = { end: t0 + seconds * 1000 }; H.timer = tok;
  setTimeout(refreshPhones, 0);
  const iv = setInterval(() => {
    const left = Math.max(0, seconds - (gnow() - t0) / 1000);
    const bar = $('#tvTimer > div'), num = $('#tvTnum');
    if (bar) { bar.style.width = Math.min(100, (left / total) * 100) + '%'; bar.parentElement.classList.toggle('low', left <= 5); }
    const s = Math.ceil(left);
    if (num) num.textContent = s;
    if (s !== lastSec) { if (s <= 5 && s > 0) SFX.tick(); lastSec = s; }
    if (left <= 0) { clearInterval(iv); if (H.timer === tok) H.timer = null; onEnd(); }
  }, 100);
  return () => { clearInterval(iv); if (H.timer === tok) H.timer = null; };
}

/* Everyone answers at once. Resolves with Map(pid -> {value, ms}). */
function collect({ seconds, eligible, view, onAnswer, lockedMsg, outView }) {
  return pend((done) => {
    const answers = new Map(), t0 = gnow(), elig = new Set(eligible);
    const allIn = () => [...elig].filter((pid) => H.players.get(pid)?.connected).every((pid) => answers.has(pid));
    const finish = () => done(answers);
    H.viewFn = (p) => (!elig.has(p.pid) ? (outView ? outView(p) : { screen: 'wait', title: '👀 Watch the TV', msg: 'Sit this one out' })
      : answers.has(p.pid) ? { screen: 'wait', title: 'Locked in ✓', msg: lockedMsg || 'Watch the TV for the answer' } : view(p));
    refreshPhones();
    H.inputHandler = (p, d) => {
      if (d.kind !== 'answer' || !elig.has(p.pid) || answers.has(p.pid)) return;
      answers.set(p.pid, { value: d.value, ms: gnow() - t0 });
      SFX.lock(); sendView(p);
      if (onAnswer) onAnswer(p, answers);
      if (allIn()) finish();
    };
    const stop = runTimer(seconds, finish);
    if (!elig.size) setTimeout(finish, 0);
    return () => { stop(); H.inputHandler = null; };
  });
}

/* First to buzz. Resolves with pid, or null on timeout / skip. */
function waitBuzz({ seconds, total, eligible, skipLabel = 'Skip' }) {
  return pend((done) => {
    const elig = new Set(eligible);
    H.viewFn = (p) => (elig.has(p.pid) ? { screen: 'buzz' } : { screen: 'wait', title: '🔒 Locked out', msg: 'Wait for the next one' });
    refreshPhones();
    H.inputHandler = (p, d) => { if (d.kind === 'buzz' && elig.has(p.pid)) { SFX.buzz(); done(p.pid); } };
    setControls(skipLabel ? [{ id: 'skip', label: skipLabel }] : []);
    H.onControl = () => done(null);
    const stop = seconds != null ? runTimer(seconds, () => done(null), total || seconds) : () => {};
    return () => { stop(); H.inputHandler = null; H.onControl = null; setControls([]); };
  });
}

/* One player types an answer. Resolves with the string, or null on timeout. */
function askText(pid, o) {
  return pend((done) => {
    const who = H.players.get(pid);
    H.viewFn = (p) => (p.pid === pid
      ? { screen: 'text', title: o.prompt, maxLen: o.maxLen || 40, upper: !!o.upper, letters: o.letters || null, placeholder: o.placeholder || '' }
      : { screen: 'wait', title: `✋ ${who ? who.name : 'Someone'} is answering…`, msg: '' });
    refreshPhones();
    H.inputHandler = (p, d) => { if (p.pid === pid && d.kind === 'answer') done(String(d.value ?? '')); };
    const stop = runTimer(o.seconds || 15, () => done(null));
    return () => { stop(); H.inputHandler = null; };
  });
}

function lockedChips(elig, answers) {
  const el = $('#locked'); if (!el) return;
  el.innerHTML = elig.map((pid) => {
    const p = H.players.get(pid); if (!p) return '';
    const ok = answers && answers.has(pid);
    return `<span class="chip ${ok ? 'ok' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${ok ? ' ✓' : ''}</span>`;
  }).join('');
}
function banner(html) { const b = $('#banner'); if (b) { b.innerHTML = html; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }
function pname(pid) { const p = H.players.get(pid); return p ? esc(p.name) : '?'; }

/* =====================================================================
   LOBBY
   ===================================================================== */
const GAME_LIST = [
  { id: 'millionaire', name: 'Millionaire', ico: '💰', desc: '10 questions to £1M', c1: '#2E4C8C',
    how: ['A question and four answers appear on the TV. Everyone picks A, B, C or D on their phone, at the same time.', 'Questions get harder and are worth more as you climb. Faster answers score bonus points.', 'Everyone has 4 lifelines, each once per game: 50:50, Phone a Friend (+20 seconds), Ask the Audience, and Pass (skip the question for half points).'] },
  { id: 'chase', name: 'The Chase', ico: '😈', desc: 'Outrun the Chaser', c1: '#1E2761',
    how: ['KNOCKOUT: every round, everyone starts 3 steps ahead of the Chaser. Answer right to step towards HOME (+50 points). If the Chaser gets it right, it steps closer.', 'Reach HOME to be safe (+100). If the Chaser catches you, you are OUT.', 'If nobody gets caught, the lowest scorer that round goes out. The Chaser gets sharper every round. Last one standing wins +300.'] },
  { id: 'catchphrase', name: 'Catchphrase', ico: '🖼️', desc: 'Say what you see', c1: '#1F6B66',
    how: ['A picture clue made of emoji is hidden behind tiles, which disappear one by one.', 'Buzz on your phone as soon as you know it, then type the saying.', 'The fewer tiles revealed when you buzz, the more points. A wrong answer locks you out of that clue.'] },
  { id: 'lingo', name: 'Lingo', ico: '🔤', desc: 'Find the 5, 6 or 7-letter word', c1: '#3A4250',
    how: ['The captain picks 5, 6 or 7 letters. Find the hidden word (on Normal the first letter is given; on Hard you get nothing).', 'Buzz, then type a guess. 🟥 = right letter, right spot. 🟡 = in the word, wrong spot.', 'Fewer guesses means more points. Whoever guessed wrong sits out the next guess.'] },
  { id: 'tube', name: 'Mind the Gap', ico: '🚇', desc: 'Emoji Tube stations', c1: '#003688',
    how: ['Like Catchphrase, but every picture is a London Underground station (every station on the network).', 'Tiles slide away to reveal the emoji. Buzz, then type the station name. The Tube line(s) appear as a clue (on Hard, only after 4 tiles).', 'The earlier you buzz, the more points. A wrong guess locks you out for the rest of that clue.'] },
  { id: 'countdown', name: 'Countdown', ico: '⏱️', desc: 'Letters & numbers', c1: '#0F1A33',
    how: ['Letters round: the captain picks 9 letters, then everyone types their longest word.', 'Numbers round: use the numbers to hit the target, with the keypad on your phone.', 'The last round is the Conundrum: buzz in to unscramble a 9-letter word.'] },
  { id: 'price', name: 'Price is Right', ico: '🏷️', desc: 'Guess the price', c1: '#1F6B66',
    how: ['An item appears on the TV. Everyone types their guess at its price on their phone.', 'Closest WITHOUT going over wins 100 points. A spot-on guess wins 100 more.', 'Within 10% (and not over) still gets 40.'] },
  { id: 'pointless', name: 'Pointless', ico: '⭕', desc: 'The obscure answer wins', c1: '#2E4C8C',
    how: ['We asked 100 people a question. Type an answer on your phone.', 'The FEWER people who gave your answer, the better. A pointless answer (0) scores 150.', 'A wrong answer scores nothing.'] },
  { id: 'onepct', name: 'The 1% Club', ico: '🧠', desc: 'Logic, not knowledge', c1: '#3A4250',
    how: ['Puzzles start easy (90% of people get it right) and end at the 1% question.', 'Get one wrong and you are OUT for the rest of the game.', 'Harder questions are worth more. Survive to the end for a 150 bonus.'] },
  { id: 'traitors', name: 'The Traitors', ico: '🗡️', desc: 'Find the Traitors among you', c1: '#5B1A24',
    how: ['Your phone secretly tells you if you are Faithful or a Traitor (1 Traitor for 4–5 players, 2 for 6–8). Keep your screen hidden!', 'Each night the Traitors secretly murder someone. At the Round Table everyone discusses, then votes to banish. The banished player reveals their role.', 'Faithful win by banishing every Traitor. Traitors win if they ever equal the Faithful in number. Needs 4+ players.'] },
  { id: 'tictactoe', name: 'Tic-Tac-Toe', ico: '⭕', desc: 'Noughts and crosses', c1: '#1E2761',
    how: ['Two players (or teams) go head to head. Tap a square on your phone to place your X or O.', 'Each match is 3 games, swapping who goes first. 20 seconds per move.', 'Win the most games to win the match (200). Winner stays on. Everyone gets a match.'] },
  { id: 'checkers', name: 'Checkers', ico: '⚫', desc: 'Draughts, head to head', c1: '#0F1A33',
    how: ['Two players (or teams) play English draughts. Tap a piece on your phone, then tap where it goes.', 'Captures are compulsory, and you keep jumping if you can. Reach the far side to get a king. 20 seconds per move.', 'Take all their pieces or leave them with no moves to win (200). Winner stays on.'] },
  { id: 'blackjack', name: 'Blackjack', ico: '🃏', desc: 'Beat the dealer to 21', c1: '#1F6B66',
    how: ['Everyone starts with £100 and plays against the dealer. Bet with 20p, £1, £5, £20 and £100 chips (max bet £500).', 'Hit, stand or double down on your phone. Go over 21 and you bust. Dealer stands on 17. Blackjack pays 3:2.', '10 hands. Finishing on £100 = 10 points, and every £1 of profit on top = 1 more point.'] },
  { id: 'roulette', name: 'Roulette', ico: '🎡', desc: 'Place your bets', c1: '#0F1A33',
    how: ['Everyone starts with £100. Chips start at 20p, max stake £500 per spin.', 'Double down (×2) doubles every bet you have on the table, after a warning. Single-zero wheel. Number 35/1 · split 17/1 · street or trio 11/1 · corner or first four 8/1 · six line 5/1 · dozens and columns 2/1 · red/black, odd/even, 1–18/19–36 evens. Zoom in on your phone to hit the lines.', '10 spins. Finishing on £100 = 10 points, and every £1 of profit on top = 1 more point.'] },
  { id: 'connect4', name: 'Connect 4', ico: '🟡', desc: 'Four in a row', c1: '#1E2761',
    how: ['Two players (or teams) take turns dropping counters by tapping a column on their phone.', 'Get four in a row: across, down or diagonal. You have 30 seconds per move.', 'Winner stays on. Everyone gets a match. A win is worth 200.'] },
  { id: 'dond', name: 'Deal or No Deal', ico: '📦', desc: '22 boxes, 1p to £250,000', c1: '#9B2335',
    how: ['Everyone picks their own box (1p to £250,000 inside). Players take turns opening the other boxes on their phone.', 'After each round the Banker calls with an offer. Everyone still in chooses DEAL or NO DEAL on their phone.', "Refuse every offer and you win what's in your own box. Points: 1p = 0, £1 = 40, £100 = 80, £10,000 = 120, £250,000 = 148."] },
  { id: 'drinks', name: 'Match the Drinks', ico: '🍹', desc: 'Crack the hidden order', c1: '#2E4C8C',
    how: ['The TV hides the drinks in a secret order. You get the same drinks, jumbled, on your phone.', 'Tap two drinks to swap them, then press Check. You only find out HOW MANY are in the right place, not which ones.', '3 rounds (5, 6, then 7 drinks). Solve it in fewer checks for more points, plus a bonus for 1st and 2nd to crack it.'] },
  { id: 'fortunes', name: 'Family Fortunes', ico: '👪', desc: 'We asked 100 people', c1: '#0F1A33',
    how: ['We asked 100 people a question. Type the answer you think most people gave.', 'You score one point for every person who gave the same answer.', 'Aim for the top answer!'] },
  { id: 'blankety', name: 'Blankety Blank', ico: '✏️', desc: 'Fill in the blank', c1: '#2E4C8C',
    how: ['A sentence with a BLANK appears on the TV. Fill it in on your phone.', 'You score 50 points for every other player who wrote the same thing as you.', 'Think like your family!'] },
  { id: 'hangman', name: 'Hangman', ico: '🪢', desc: 'Guess the letters', c1: '#3A4250',
    how: ['Take turns picking letters on your phone. Each correct letter scores 10 per time it appears, and you go again.', 'A wrong letter adds to the gallows and passes the turn. 12 wrong and everyone loses.', 'Tap Solve to guess the whole thing: 50 points plus 10 for every letter still hidden. Guess wrong and it counts as a miss.'] },
  { id: 'country', name: 'Guess the Country', ico: '🌍', desc: '5 facts, 1 country', c1: '#1F6B66',
    how: ['Five facts about a mystery country appear one at a time, hardest first.', 'Type a guess on your phone whenever you like, as many times as you like.', 'Get it after fact 1 for 100 points, after fact 2 for 80, down to 20 after fact 5.'] },
  { id: 'mastermind', name: 'Mastermind', ico: '🪑', desc: 'The black chair', c1: '#0F1A33',
    how: ['Each player (or team) takes the black chair in turn.', '60 seconds of quick-fire questions. Tap A, B or C on your phone, or Pass.', "When time runs out you finish the current question. Each correct answer is worth 20 points."] },

  { id: 'borough', name: 'Guess the London Borough', ico: '🏘️', desc: 'Borough shape → name', c1: '#1E2761',
    how: ["A London borough's outline appears on the TV (all 32 boroughs plus the City of London).", 'Pick the right borough from 4 options on your phone. On Hard, the wrong answers are from the same side of London.', '10 outlines. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'londonpc', name: 'Guess the London Postcode', ico: '🏙️', desc: 'SE11 → which area?', c1: '#9B2335',
    how: ['A London postcode district appears on the TV, like SE11.', 'Pick the right area from 4 options on your phone. On Hard, all 4 options come from the same postcode area (all SE, all NW…).', '10 postcodes. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'postcode', name: 'Guess the Postcode', ico: '📮', desc: 'Postcode area → town', c1: '#2E4C8C',
    how: ['A postcode area from England appears on the TV, like LS or NG.', 'Pick the town or city it belongs to from 4 options on your phone.', '10 questions. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'currency', name: 'Guess the Currency', ico: '💱', desc: 'Currency → country', c1: '#1F6B66',
    how: ['A currency and its symbol appear on the TV.', 'Pick the country that uses it from 4 options on your phone.', '10 questions. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'dialling', name: 'Guess the Dialling Code', ico: '☎️', desc: 'Code → country', c1: '#1E2761',
    how: ['An international dialling code appears on the TV, like +234.', 'Pick the country it belongs to from 4 options on your phone.', '10 questions. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'riddler', name: 'The Riddler', ico: '🎩', desc: 'Solve the riddle', c1: '#1F6B66',
    how: ['A riddle appears on the TV. Type your answer on your phone, as many guesses as you like.', 'The faster you solve it, the more points: 100 at the start, dropping to 30.', 'Stuck? Tap "Get a hint" on your phone, but it costs 30 points. After 30 seconds everyone gets the hint for free. 8 riddles per game.'] },
  { id: 'biblebook', name: 'Guess the Book of the Bible', ico: '📜', desc: '5 clues, 1 book', c1: '#5B1A24',
    how: ['Clues about a book of the Bible appear one at a time, hardest first (all 66 books).', 'Type your guess on your phone as often as you like. For numbered books the number must be right: 1 Kings is not 2 Kings!', 'Get it after clue 1 for 100 points, down to 20 after the last clue.'] },
  { id: 'unscramble', name: 'Unscramble the Country', ico: '🔀', desc: 'Jumbled letters → country', c1: '#2E4C8C',
    how: ["A country's name appears with its letters jumbled up (each word scrambled separately).", 'Type the country on your phone as often as you like. On Normal, the first letter of each word is shown halfway through.', '10 countries. The faster you solve it, the more points (100 down to 30).'] },
  { id: 'bible', name: 'Guess the Bible Character', ico: '📖', desc: '5 clues, 1 person', c1: '#1E2761',
    how: ['Five clues about a Bible character appear one at a time, hardest first.', 'Type a guess on your phone whenever you like, as many times as you like.', 'Get it after clue 1 for 100 points, after clue 2 for 80, down to 20 after clue 5.'] },
  { id: 'biblequote', name: 'Who Said It? (Bible)', ico: '🗣️', desc: 'Famous Bible quotes', c1: '#3A4250',
    how: ['A famous line from the Bible appears on the TV (King James Version).', 'Pick who said it from 4 options on your phone.', 'After each answer you get a few lines on the story behind it. 10 questions. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'stopclock', name: 'Stop the Clock', ico: '⏱️', desc: 'Stop it at exactly 10.00s', c1: '#1F6B66',
    how: ['After a 3-2-1 countdown, the clock starts. Tap STOP on your phone when you think exactly 10 seconds have passed.', 'On Normal you can see the clock running. On Hard it is hidden, so you have to count in your head!', '3 rounds. Up to 100 points for accuracy, +50 for the closest, +100 bonus for a perfect 10.00 (within 0.01s).'] },
  { id: 'superhero', name: 'Guess the Superhero', ico: '🦸', desc: 'Marvel, DC or both', c1: '#2E4C8C',
    how: ['First pick Marvel, DC or Combined.', 'Five clues about a hero or villain appear one at a time, hardest first. Type a guess whenever you like, as often as you like.', 'Get it after clue 1 for 100 points, after clue 2 for 80, down to 20 after clue 5.'] },
  { id: 'sequence', name: 'Number Sequences', ico: '🔢', desc: 'What comes next?', c1: '#2E4C8C',
    how: ['A number pattern appears on the TV, like 1, 3, 5, 7, ?', 'Pick the next number from 4 options on your phone: 20 seconds on Normal, 15 on Hard (with harder patterns).', 'After each one the TV shows the answer and explains the logic. 10 sequences, 50 points plus up to 50 for speed.'] },
  { id: 'sign', name: 'Guess the Traffic Sign', ico: '🚸', desc: 'UK road signs', c1: '#2E4C8C',
    how: ['A UK road sign appears on the TV.', 'Pick what it means from 4 options on your phone.', '10 questions. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'airport', name: 'Guess the Airport', ico: '✈️', desc: '3-letter airport codes', c1: '#2E4C8C',
    how: ['A three-letter airport code appears on the TV, like LHR or LOS.', 'Pick the airport it belongs to from 4 options on your phone.', '10 questions. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'outline', name: 'Guess the Outline', ico: '🗺️', desc: 'Country shape → country', c1: '#1F6B66',
    how: ["A country's outline appears on the TV, no labels, no neighbours, not to scale.", 'Pick the right country from 4 options on your phone. On Hard, the wrong answers are its neighbours.', '10 outlines. Right answers score 50, plus up to 50 more for speed.'] },
  { id: 'flag', name: 'Guess the Flag', ico: '🏳️', desc: 'Flag → country', c1: '#3A4250',
    how: ['A country flag appears on the TV.', 'Pick the country from 4 options on your phone.', '10 questions. Right answers score 50, plus up to 50 more for speed.'] },];

// Games shown A–Z (ignoring a leading "The")
const sortKey = (g) => g.name.replace(/^The\s+/i, '').toLowerCase();
GAME_LIST.sort((x, y) => sortKey(x).localeCompare(sortKey(y), 'en', { numeric: true }));

function leaderboardHTML() {
  const ranked = rankSides(H.totals).filter((s) => s.members.length || s.pts);
  if (!ranked.length) return '';
  const medal = ['🥇', '🥈', '🥉'];
  const gap = (i) => {
    if (i === 0) return ranked.length > 1 && ranked[0].pts === ranked[1].pts ? 'Tied for the lead' : 'Leader';
    const up = ranked.slice(0, i).reverse().find((x) => x.pts > ranked[i].pts);
    if (!up) return `Tied with ${esc(ranked[i - 1].name)}`;
    return `${up.pts - ranked[i].pts + 1} pts to overtake ${esc(up.name)}`;
  };
  const podium = [1, 0, 2].filter((i) => ranked[i]).map((i) => { const s = ranked[i]; return `<div class="lbpod p${i + 1}"><div class="pmedal">${medal[s.rank - 1] || medal[i]}</div><div class="pname" style="color:${s.color}">${esc(s.name)}</div><div class="ppts">${s.pts}</div><div class="pgap">${gap(i)}</div><div class="pblock">${s.rank}</div></div>`; }).join('');
  const rest = ranked.slice(3).map((s, k) => `<div class="lbrow"><span class="lbr">${s.rank}</span><span class="dot" style="background:${s.color}"></span><b>${esc(s.name)}</b><span class="lbp">${s.pts}</span><span class="lbg">${gap(k + 3)}</span></div>`).join('');
  return `<div class="leader"><div class="lbt">🏆 Leaderboard</div><div class="lbpodium">${podium}</div>${rest ? `<div class="lbrest">${rest}</div>` : ''}</div>`;
}

function renderLobby() {
  H.view = 'lobby'; H.viewFn = null;
  { const pb = $('#pauseBtn'); if (pb) pb.style.visibility = 'hidden'; }
  const ps = playersSorted();
  const captain = vip();
  const chip = (p, movable) => `<div class="pchip ${movable ? 'clickable' : ''}" data-pid="${esc(p.pid)}" style="${p.connected ? '' : 'opacity:.45'}">
      <span class="av" style="background:${p.color}">${esc(initials(p.name))}</span>${esc(p.name)}${captain === p ? ' <span class="crown" title="Captain">👑</span>' : ''}
      <span data-kick="${esc(p.pid)}" title="Remove ${esc(p.name)}" class="kick">✕</span></div>`;
  let playersHTML;
  if (H.mode === 'solo') {
    playersHTML = ps.length ? `<div class="players">${ps.map((p) => chip(p, false)).join('')}</div>` : '<div class="empty">Scan the QR code to join…</div>';
  } else {
    playersHTML = `<div class="teams">${TEAMS.slice(0, H.teamCount).map((t, i) => `<div class="team" style="border-color:${t.color};background:${t.color}22">
        <div class="tname" style="color:${t.color}">${t.name}</div>
        <div class="players">${ps.filter((p) => p.team === i).map((p) => chip(p, true)).join('') || '<span class="empty">empty</span>'}</div></div>`).join('')}</div>
      <p class="subtitle" style="font-size:.75em;text-align:left;margin-top:.5em">Click a player to move them to the next team.</p>`;
  }
  const hasTotals = Object.values(H.totals).some((v) => v);
  stage.innerHTML = `<div class="lobby">
    <div class="joinbox">
      <div style="font-size:1.2em">📱 Scan to join</div>
      <div class="qr" id="qr"></div>
      <div style="color:var(--muted)">or open the site and enter</div>
      <div class="bigcode">${esc(H.code)}</div>
      <div class="url">${esc(joinUrl())}</div>
      ${hasTotals ? leaderboardHTML() : ''}
    </div>
    <div class="lobbyright">
      <div class="panel">
        <h3><span>Players (${ps.length}/10)</span>
          <span class="seg" id="modeSeg"><button data-m="solo" class="${H.mode === 'solo' ? 'on' : ''}">Individual</button><button data-m="teams" class="${H.mode === 'teams' ? 'on' : ''}">Teams</button></span> <span class="seg" id="diffSeg"><button data-d="normal" class="${H.diff === 'normal' ? 'on' : ''}">Normal</button><button data-d="hard" class="${H.diff !== 'normal' ? 'on' : ''}">Hard</button></span></h3>
        ${H.mode === 'teams' ? `<div style="margin-bottom:.7em;display:flex;gap:.8em;align-items:center;flex-wrap:wrap">
          <span class="seg" id="teamSeg">${[2, 3, 4].map((n) => `<button data-n="${n}" class="${H.teamCount === n ? 'on' : ''}">${n} teams</button>`).join('')}</span>
          <button class="btn ghost" id="shuffleBtn" style="font-size:.8em;padding:.4em 1em">🔀 Shuffle teams</button></div>` : ''}
        ${playersHTML}
        <div class="fmtsel"><span class="seg" id="tvSeg"><button data-m="tv" class="${H.mirror ? '' : 'on'}">📺 TV shows the game</button><button data-m="phones" class="${H.mirror ? 'on' : ''}">📱 No TV: phones show it</button></span><button class="btn ghost" id="playHere" style="font-size:.75em;padding:.3em .8em">🙋 Play on this device too</button></div>
        <div class="fmtsel"><span class="seg" id="fmtSeg"><button data-f="ffa" class="${H.format === 'ffa' ? 'on' : ''}">Everyone plays</button><button data-f="tour" class="${H.format === 'tour' ? 'on' : ''}">🏆 Tournament</button><button data-f="king" class="${H.format === 'king' ? 'on' : ''}">👑 King of the Ring</button></span>
          ${H.fmt ? `<button class="btn ghost" id="fmtRestart" style="font-size:.75em;padding:.3em .8em">↻ Restart</button><button class="btn" id="fmtRandom" style="font-size:.75em;padding:.3em .8em" ${H.fmt.champion ? 'disabled' : ''}>🎲 Random game</button>` : ''}</div>
        ${fmtStatusHTML()}
      </div>
      <div class="panel" style="flex:1">
        <h3><span>Pick a game</span><span style="font-size:.85em">${ps.length ? (hasTotals ? '<button class="btn ghost" id="resetBtn" style="font-size:.8em;padding:.3em .9em">Reset scores</button>' : '') : 'Waiting for players'}</span></h3>
        <div class="games">${GAME_LIST.map((g) => `<button class="gamecard" data-g="${g.id}" style="--c1:${g.c1}" ${ps.length ? '' : 'disabled'}><span class="ico">${g.ico}</span>${g.name}<small>${g.desc}</small></button>`).join('')}</div>
      </div>
    </div></div>`;

  try {
    if (window.QRCode) new QRCode($('#qr'), { text: joinUrl(), width: hasTotals ? 150 : 256, height: hasTotals ? 150 : 256, colorDark: '#0F1A33', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    else $('#qr').textContent = 'QR unavailable';
  } catch (e) { $('#qr').textContent = 'QR unavailable'; }

  stage.querySelectorAll('#modeSeg button').forEach((b) => { b.onclick = () => { H.mode = b.dataset.m; renderLobby(); }; });
  stage.querySelectorAll('#diffSeg button').forEach((b) => { b.onclick = () => { H.diff = b.dataset.d; try { localStorage.setItem('xg_diff', H.diff); } catch (e) { /* ignore */ } renderLobby(); }; });
  stage.querySelectorAll('#teamSeg button').forEach((b) => {
    b.onclick = () => {
      H.teamCount = +b.dataset.n;
      for (const p of playersSorted()) if (p.team >= H.teamCount) p.team = smallestTeam();
      renderLobby();
    };
  });
  const sh = $('#shuffleBtn'); if (sh) sh.onclick = () => { shuffle(playersSorted()).forEach((p, i) => { p.team = i % H.teamCount; }); renderLobby(); };
  const rs = $('#resetBtn'); if (rs) rs.onclick = () => { if (confirm('Reset all overall scores to zero?')) { H.totals = {}; renderLobby(); } };
  stage.querySelectorAll('[data-kick]').forEach((k) => {
    k.onclick = (e) => {
      e.stopPropagation();
      const p = H.players.get(k.dataset.kick);
      if (p && (!p.connected || confirm(`Remove ${p.name} from the game?`))) removePlayer(p.pid, true);
    };
  });
  if (H.mode === 'teams') {
    stage.querySelectorAll('.pchip.clickable').forEach((c) => {
      c.onclick = () => { const p = H.players.get(c.dataset.pid); if (p) { p.team = (p.team + 1) % H.teamCount; renderLobby(); } };
    });
  }
  stage.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => fmtPick(b.dataset.g); });
  stage.querySelectorAll('#tvSeg button').forEach((b) => { b.onclick = () => { H.mirror = b.dataset.m === 'phones'; store.set('xg_mirror', H.mirror ? '1' : ''); renderLobby(); mirrorTick(); }; });
  if ($('#playHere')) $('#playHere').onclick = () => { if (!H.mirror && confirm('Also switch to No-TV mode, so this device and every phone show the game screen?')) { H.mirror = true; store.set('xg_mirror', '1'); renderLobby(); } openEmbed(); };
  stage.querySelectorAll('#fmtSeg button').forEach((b) => { b.onclick = () => { fmtInit(b.dataset.f); renderLobby(); }; });
  if ($('#fmtRestart')) $('#fmtRestart').onclick = () => { fmtInit(H.format); renderLobby(); };
  if ($('#fmtRandom')) $('#fmtRandom').onclick = () => fmtPick('random');

  setControls(ps.length ? [...(H.fmt && !H.fmt.champion ? [{ id: 'random', label: '🎲 Random game' }] : []), ...GAME_LIST.map((g) => ({ id: g.id, label: g.ico + ' ' + g.name }))] : [], { tv: false });
  H.onControl = (id) => fmtPick(id);
  renderScorebar();
  refreshPhones();
}

/* =====================================================================
   MATCH FORMATS: Tournament (knockout) and King of the Ring
   ===================================================================== */
const sideName = (id) => { const p = H.players.get(id); if (p) return p.name; const t = TEAMS.find((x) => x.id === id); return t ? t.name : '?'; };
const sideColor = (id) => H.players.get(id)?.color || TEAMS.find((x) => x.id === id)?.color || '#888';
function fmtSideIds() { const keep = H.only; H.only = null; const ids = sides().filter((s) => s.members.some((pid) => H.players.get(pid)?.connected)).map((s) => s.id); H.only = keep; return ids; }
function fmtBonus(id, pts) { H.totals[id] = (H.totals[id] || 0) + Math.round(pts); renderScorebar(); }
function fmtInit(type) {
  const ids = fmtSideIds();
  H.format = type;
  if (type === 'ffa' || ids.length < 2) { H.fmt = null; if (type !== 'ffa' && ids.length < 2) { H.format = 'ffa'; toast('You need at least 2 players (or teams) for that'); } return; }
  if (type === 'tour') { H.fmt = { type, all: ids, alive: ids.slice(), round: 1, queue: shuffle(ids.slice()), winners: [], current: null, champion: null, last: '' }; }
  else { const order = shuffle(ids.slice()); H.fmt = { type, all: ids, king: order[0], streak: 0, beaten: [], queue: order.slice(1), current: null, champion: null, last: '', wins: {} }; }
  fmtNext();
}
function fmtNext() {
  const F = H.fmt; if (!F || F.champion) return;
  if (F.type === 'tour') {
    if (F.alive.length === 1) { F.champion = F.alive[0]; F.current = null; return; }
    if (F.queue.length >= 2) { F.current = [F.queue.pop(), F.queue.pop()]; F.extra = false; return; }
    if (F.queue.length === 1) {
      const x = F.queue.pop(), pool = F.winners.filter((w) => F.alive.includes(w) && w !== x);
      if (pool.length) { F.current = [x, pool[rand(pool.length)]]; F.extra = true; return; }
      F.queue = [x];
    }
    // new round
    F.round++; F.winners = []; F.queue = shuffle(F.alive.slice()); fmtNext();
  } else {
    if (!F.queue.length) { F.champion = F.king; F.current = null; return; }
    F.current = [F.king, F.queue.shift()];
  }
}
async function fmtAfterMatch(match, scores) {
  const F = H.fmt; if (!F) return;
  const [a, b] = match;
  let sa = Math.round(scores[a] || 0), sb = Math.round(scores[b] || 0), note = '';
  let winner;
  if (sa !== sb) winner = sa > sb ? a : b;
  else if (F.type === 'king') { winner = F.king; note = 'Tie, so the king keeps the crown 👑'; }
  else { winner = [a, b][rand(2)]; note = 'Tie! Settled by a coin toss 🪙'; }
  const loser = winner === a ? b : a;
  let head = '', sub = '', bonus = 0;
  if (F.type === 'tour') {
    F.alive = F.alive.filter((x) => x !== loser);
    F.winners = F.winners.filter((x) => x !== loser); if (!F.winners.includes(winner)) F.winners.push(winner);
    bonus = 100; fmtBonus(winner, bonus);
    head = `${esc(sideName(winner))} goes through!`; sub = `${esc(sideName(loser))} is knocked out ❌`;
    if (F.alive.length === 1) { F.champion = winner; fmtBonus(winner, 300); head = `🏆 ${esc(sideName(winner))} wins the tournament!`; sub = '+300 champion bonus'; }
  } else {
    if (winner === F.king) { F.streak++; F.beaten.push(loser); }
    else { const old = F.king; F.king = winner; F.streak = 1; F.beaten = [old]; F.queue = shuffle(F.all.filter((x) => x !== winner && x !== old)); head = '👑 NEW KING!'; }
    const mult = 1 + 0.1 * F.streak; bonus = Math.round(100 * mult); fmtBonus(winner, bonus);
    F.wins[winner] = (F.wins[winner] || 0) + 1;
    head = head || `👑 ${esc(sideName(winner))} stays on!`;
    sub = `${esc(sideName(winner))}: ${F.streak} win streak · ×${mult.toFixed(1)} bonus = +${bonus}`;
    if (F.beaten.length >= F.all.length - 1) { F.champion = winner; fmtBonus(winner, 300); head = `🏆 ${esc(sideName(winner))} is King of the Ring!`; sub = `Beat all ${F.all.length - 1} challengers in a row · +300 bonus`; }
  }
  F.last = `${sideName(winner)} beat ${sideName(loser)} (${scores[winner] ?? 0}–${scores[loser] ?? 0})`;
  fmtNext();
  stage.innerHTML = `<div class="center"><div class="subtitle">${esc(sideName(a))} ${sa} – ${sb} ${esc(sideName(b))}${note ? ' · ' + note : ''}</div>
    <div class="title pop">${head}</div><div class="subtitle">${sub}${F.type === 'tour' && !F.champion ? ` · +${bonus} for the win` : ''}</div>
    ${fmtStatusHTML()}</div>`;
  if (F.champion) SFX.good();
  setView((p) => { const s = sideOf(p.pid); const id = s && s.id; return { screen: 'wait', title: id === winner ? (F.champion === winner ? '🏆 CHAMPION!' : '✅ You won the match!') : id === loser ? (F.type === 'tour' ? '❌ Knocked out' : 'You lost this one') : `${sideName(winner)} won`, msg: F.champion ? `${sideName(F.champion)} is the champion` : F.current ? `Next: ${sideName(F.current[0])} vs ${sideName(F.current[1])}` : '' }; });
  await waitControl([{ id: 'next', label: 'Back to the lobby ▶' }]);
}
function fmtStatusHTML() {
  const F = H.fmt; if (!F) return '';
  const chip = (id, extra = '', cls = '') => `<span class="chip ${cls}"><span class="dot" style="background:${sideColor(id)}"></span>${esc(sideName(id))}${extra}</span>`;
  if (F.type === 'tour') {
    const out = F.all.filter((x) => !F.alive.includes(x));
    return `<div class="fmtbox"><div class="fmth">🏆 Tournament · Round ${F.round}</div>
      ${F.champion ? `<div class="fmtnext">🏆 Champion: <b>${esc(sideName(F.champion))}</b></div>` : F.current ? `<div class="fmtnext">Next match${F.extra ? ' (odd one out vs a winner)' : ''}: <b>${esc(sideName(F.current[0]))}</b> vs <b>${esc(sideName(F.current[1]))}</b></div>` : ''}
      <div class="fmtrow"><span class="fmtl">Still in</span>${F.alive.map((id) => chip(id, F.winners.includes(id) ? ' ✓' : '')).join('')}</div>
      ${out.length ? `<div class="fmtrow"><span class="fmtl">Out</span>${out.map((id) => chip(id, '', 'dead')).join('')}</div>` : ''}
      ${F.last ? `<div class="fmtlast">Last: ${esc(F.last)}</div>` : ''}</div>`;
  }
  const need = F.all.length - 1 - F.beaten.length;
  return `<div class="fmtbox"><div class="fmth">👑 King of the Ring</div>
    ${F.champion ? `<div class="fmtnext">🏆 King of the Ring: <b>${esc(sideName(F.champion))}</b></div>` : `<div class="fmtnext">👑 <b>${esc(sideName(F.king))}</b>${F.streak ? ` · ${F.streak} win streak · next win ×${(1 + 0.1 * (F.streak + 1)).toFixed(1)}` : ''} · needs ${need} more win${need === 1 ? '' : 's'} in a row</div>
    ${F.current ? `<div class="fmtnext">Next: <b>${esc(sideName(F.current[0]))}</b> 👑 vs <b>${esc(sideName(F.current[1]))}</b></div>` : ''}`}
    <div class="fmtrow"><span class="fmtl">Beaten this reign</span>${F.beaten.map((id) => chip(id)).join('') || '<span class="hint">nobody yet</span>'}</div>
    ${F.last ? `<div class="fmtlast">Last: ${esc(F.last)}</div>` : ''}</div>`;
}
const FMT_BANNED = new Set(['traitors']);
function fmtPick(id) {
  if (H.fmt && !H.fmt.champion) {
    if (id === 'random') { const ok = GAME_LIST.filter((g) => !FMT_BANNED.has(g.id)); id = ok[rand(ok.length)].id; }
    if (FMT_BANNED.has(id)) { toast("The Traitors can't be played 1v1. Pick another game"); return; }
  }
  if (id === 'random') return;
  runGame(id);
}

/* =====================================================================
   GAME RUNNER
   ===================================================================== */
async function runGame(id) {
  const g = GAMES[id]; const meta = GAME_LIST.find((x) => x.id === id);
  if (!g || !meta || !H.players.size || H.view !== 'lobby') return;
  abortAll();
  const tok = H.token;
  H.view = 'game';
  { const pb = $('#pauseBtn'); if (pb) pb.style.visibility = 'visible'; }
  const match = H.fmt && !H.fmt.champion && H.fmt.current ? H.fmt.current.slice() : null;
  H.only = match ? new Set(match) : null;
  H.game = { id, scores: {} };
  for (const s of sides()) H.game.scores[s.id] = 0;
  renderScorebar();
  try {
    await intro(meta);
    await g();
    const final = { ...H.game.scores };
    await showResults(meta);
    if (match) { H.only = null; await fmtAfterMatch(match, final); }
  } catch (e) {
    if (!(e instanceof Abort)) { console.error(e); alert('Something went wrong: ' + e.message); }
  }
  H.only = null;
  if (tok === H.token) { setPaused(false); H.game = null; abortAll(); renderLobby(); }
}

async function intro(meta) {
  stage.innerHTML = `<div class="center">
    <div style="font-size:6em" class="pop">${meta.ico}</div>
    <div class="title">${meta.name}</div>
    <div class="panel" style="text-align:left;max-width:40em;font-size:1.15em;line-height:1.5">${meta.how.map((h, i) => `<div>${i + 1}. ${esc(h)}</div>`).join('')}</div>
    ${H.mode === 'teams' ? '<div class="subtitle">Playing in teams. Points go to your team.</div>' : ''}
  </div>`;
  setView(() => ({ screen: 'wait', title: `${meta.ico} ${meta.name}`, msg: 'Get ready! Read the rules on the TV.' }));
  await waitControl([{ id: 'start', label: '▶ Start game' }]);
}

function podiumHTML(scores) {
  return `<div class="podium">${rankSides(scores).map((s, i) => `<div class="prow ${s.rank === 1 ? 'first' : ''} pop" style="animation-delay:${i * 0.08}s">
    <div class="pos">${s.rank === 1 ? '🏆' : s.rank}</div>
    <div><span style="display:inline-block;width:.9em;height:.9em;background:${s.color};margin-right:.4em"></span>${esc(s.name)}
      ${H.mode === 'teams' ? `<span class="sub">${s.members.map((pid) => pname(pid)).join(', ')}</span>` : ''}</div>
    <div class="pts">${s.pts}</div></div>`).join('')}</div>`;
}


/* ---------- per-question log for the end-of-game breakdown ---------- */
function logQ(q, ans, pids, fn) {
  if (!H.game) return;
  (H.game.log = H.game.log || []).push({ q: String(q), a: String(ans), r: Object.fromEntries(pids.map((pid) => [pid, fn(pid)])) });
}

async function showResults(meta) {
  const sc = H.game.scores;
  for (const [k, v] of Object.entries(sc)) H.totals[k] = (H.totals[k] || 0) + v;
  const ranked = rankSides(sc);
  const log = (H.game.log || []).filter((x) => Object.keys(x.r).length);
  let qsum = '';
  if (log.length) {
    const MAX = 14;
    qsum = `<div class="qsum"><h3>Question by question</h3>${log.slice(0, MAX).map((x, i) => {
      const vals = Object.values(x.r), right = vals.filter((v) => v.ok).length, tot = vals.length;
      return `<div class="qs"><span class="qn">${i + 1}</span><span class="qq">${esc(x.q)}<small>${esc(x.a)}</small></span><span class="qc ${right === tot ? 'all' : right === 0 ? 'none' : ''}">${right}/${tot}</span></div>`;
    }).join('')}${log.length > MAX ? `<div class="subtitle" style="font-size:.8em">+ ${log.length - MAX} more</div>` : ''}</div>`;
  }
  stage.innerHTML = `<div class="center"><div class="title">${meta.ico} ${meta.name}: Results</div>
    <div class="${qsum ? 'resgrid' : ''}">${podiumHTML(sc)}${qsum}</div>
    <div class="subtitle">${qsum ? 'Check your phone to see which ones you got wrong. ' : ''}Overall scores across all games are shown at the top in the lobby.</div></div>`;
  SFX.good();
  setView((p) => {
    const s = sideOf(p.pid); const r = ranked.find((x) => s && x.id === s.id);
    const title = r ? (r.rank === 1 ? '🏆 You won!' : `You came ${ordinal(r.rank)}`) : 'Game over';
    const mine = log.filter((x) => x.r[p.pid]);
    if (!mine.length) return { screen: 'wait', title, msg: r ? `${r.pts} points this game` : '' };
    const wrong = mine.filter((x) => !x.r[p.pid].ok).map((x) => ({ q: x.q, a: x.a, yours: x.r[p.pid].yours || '', pass: !!x.r[p.pid].pass }));
    return { screen: 'review', title, msg: r ? `${r.pts} points this game` : '', right: mine.length - wrong.length, total: mine.length, wrong };
  });
  await waitControl([{ id: 'lobby', label: H.only ? (H.fmt?.type === 'king' ? 'Who wears the crown? ▶' : 'Who goes through? ▶') : 'Back to lobby ▶' }]);
}


/* ---------- no-repeat picking: the TV remembers what it has already asked ---------- */
const itemId = (x) => String(typeof x === 'string' ? x : (x.q || x.clue || x.name || JSON.stringify(x))).slice(0, 120);
function seenGet(key) { try { return new Set(JSON.parse(store.get('xg_seen_' + key) || '[]')); } catch (e) { return new Set(); } }
function seenSave(key, set) { store.set('xg_seen_' + key, JSON.stringify([...set].slice(-2000))); }
function freshPick(key, arr, n) {
  n = Math.min(n, arr.length);
  let seen = seenGet(key);
  const unseen = arr.filter((x) => !seen.has(itemId(x)));
  let chosen;
  if (unseen.length >= n) chosen = pick(unseen, n);
  else { // bank used up: take what's left, then start a fresh cycle
    const rest = pick(arr.filter((x) => seen.has(itemId(x))), n - unseen.length);
    chosen = [...shuffle(unseen), ...rest];
    seen = new Set();
  }
  chosen.forEach((x) => seen.add(itemId(x)));
  seenSave(key, seen);
  return chosen;
}

/* =====================================================================
   GAMES
   ===================================================================== */
const GAMES = {};

/* ---------------- MILLIONAIRE ---------------- */
const MIL_LADDER = ['£500', '£1,000', '£2,000', '£5,000', '£10,000', '£25,000', '£50,000', '£100,000', '£500,000', '£1 MILLION'];
/* Millionaire round with per-player lifelines: 50:50, Phone a Friend (+20s), Ask the Audience, Pass. */
function milCollect({ seconds, elig, opts, correct, qi, lvl }) {
  return pend((done) => {
    const answers = new Map(), st = {}, t0 = gnow();
    let deadline = seconds;
    const life = H.game.life;
    elig.forEach((pid) => { if (!life[pid]) life[pid] = { fifty: true, phone: true, audience: true, pass: true }; st[pid] = {}; });
    const log = (html) => { const el = $('#lifelog'); if (el) el.insertAdjacentHTML('beforeend', `<span class="chip pop">${html}</span>`); };
    const finish = () => done(answers);
    const allIn = () => elig.filter((pid) => H.players.get(pid)?.connected).every((pid) => answers.has(pid));
    H.viewFn = (p) => {
      if (!elig.includes(p.pid)) return { screen: 'wait', title: '👀 Watch the TV', msg: '' };
      const s = st[p.pid] || {};
      if (answers.has(p.pid)) return { screen: 'wait', title: answers.get(p.pid).pass ? '⏭ Passed' : 'Locked in ✓', msg: s.note || 'Watch the TV for the answer' };
      const L = life[p.pid];
      return {
        screen: 'choice', title: `Q${qi + 1} · ${MIL_LADDER[qi]}`,
        options: opts.map((t, k) => ({ L: 'ABCD'[k], text: t, off: !!(s.removed && s.removed.includes(k)) })),
        lifelines: [{ id: 'fifty', label: '50:50', used: !L.fifty }, { id: 'phone', label: '📞 Phone', used: !L.phone }, { id: 'audience', label: '👥 Audience', used: !L.audience }, { id: 'pass', label: '⏭ Pass', used: !L.pass }],
        friends: L.phone ? playersSorted().filter((x) => x.pid !== p.pid).map((x) => ({ id: x.pid, name: x.name })) : null,
        poll: s.poll || null, note: s.note || '',
      };
    };
    refreshPhones();
    H.inputHandler = (p, d) => {
      if (!elig.includes(p.pid) || answers.has(p.pid)) return;
      const L = life[p.pid], s = st[p.pid];
      if (d.kind === 'answer') {
        const v = +d.value; if (!(v >= 0 && v < opts.length) || (s.removed && s.removed.includes(v))) return;
        answers.set(p.pid, { value: v, ms: gnow() - t0 }); SFX.lock();
      } else if (d.kind === 'lifeline') {
        const id = String(d.value);
        if (id === 'fifty' && L.fifty) {
          L.fifty = false;
          s.removed = shuffle([0, 1, 2, 3].filter((k) => k !== correct)).slice(0, 2);
          log(`✂️ ${pname(p.pid)} used 50:50`);
        } else if (id === 'audience' && L.audience) {
          L.audience = false;
          const live = [0, 1, 2, 3].filter((k) => !(s.removed && s.removed.includes(k)));
          const pc = Math.min(0.9, Math.max(0.3, [0.72, 0.56, 0.44][(lvl || 2) - 1] + (Math.random() - 0.5) * 0.2));
          const w = live.map((k) => (k === correct ? 0 : Math.random() + 0.2));
          const wsum = w.reduce((x, y) => x + y, 0) || 1;
          const raw = live.map((k, i) => (k === correct ? pc : (1 - pc) * w[i] / wsum) * 100);
          const pct = raw.map((x) => Math.round(x)); pct[live.indexOf(correct)] += 100 - pct.reduce((x, y) => x + y, 0);
          s.poll = live.map((k, i) => ({ L: 'ABCD'[k], pct: pct[i] }));
          log(`👥 ${pname(p.pid)} asked the audience`);
        } else if (id === 'phone' && L.phone) {
          L.phone = false;
          deadline += 20;
          const f = d.friend && H.players.get(String(d.friend));
          const fname = f ? f.name : 'a friend';
          s.note = `📞 You're phoning ${fname}. You have an extra 20 seconds!`;
          if (f && st[f.pid] !== undefined) { st[f.pid].note = `📞 ${p.name} is phoning you! Tell them what you think.`; sendView(f); }
          else if (f) { st[f.pid] = { note: `📞 ${p.name} is phoning you! Tell them what you think.` }; sendView(f); }
          log(`📞 ${pname(p.pid)} is phoning ${esc(fname)} (+20s)`);
          if (H.timer) H.timer.end = t0 + deadline * 1000; setTimeout(refreshPhones, 0);
        } else if (id === 'pass' && L.pass) {
          L.pass = false;
          answers.set(p.pid, { pass: true, ms: gnow() - t0 });
          log(`⏭ ${pname(p.pid)} passed`);
        } else return;
      } else return;
      sendView(p); lockedChips(elig, answers);
      if (allIn()) finish();
    };
    // timer that can be extended by Phone a Friend
    let lastSec = null;
    const tok = { end: t0 + deadline * 1000 }; H.timer = tok; refreshPhones();
    const iv = setInterval(() => {
      const left = Math.max(0, deadline - (gnow() - t0) / 1000);
      const bar = $('#tvTimer > div'), num = $('#tvTnum');
      if (bar) { bar.style.width = Math.min(100, (left / deadline) * 100) + '%'; bar.parentElement.classList.toggle('low', left <= 5); }
      const sec = Math.ceil(left); if (num) num.textContent = sec;
      if (sec !== lastSec) { if (sec <= 5 && sec > 0) SFX.tick(); lastSec = sec; }
      tok.end = t0 + deadline * 1000;
      if (left <= 0) { clearInterval(iv); finish(); }
    }, 100);
    return () => { clearInterval(iv); H.inputHandler = null; if (H.timer === tok) H.timer = null; };
  });
}

GAMES.millionaire = async function () {
  const Q = window.QUESTIONS.millionaire;
  const qs = HARD()
    ? [...freshPick('mil2', Q.filter((q) => q.lvl === 2), 3), ...freshPick('mil3', Q.filter((q) => q.lvl === 3), 4), ...freshPick('mil4', Q.filter((q) => q.lvl === 4), 3)]
    : [...freshPick('mil1', Q.filter((q) => q.lvl === 1), 3), ...freshPick('mil2', Q.filter((q) => q.lvl === 2), 4), ...freshPick('mil3', Q.filter((q) => q.lvl === 3), 3)];
  const MS = hardT(20) * 1000;
  H.game.life = {};
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i], opts = shuffle(q.a), correct = opts.indexOf(q.a[0]);
    const elig = connectedPids();
    stage.innerHTML = `<div class="mil"><div class="main">
        <div class="qbox pop">${esc(q.q)}</div>
        <div class="opts">${opts.map((t, k) => `<div class="opt" id="opt${k}"><span class="L">${'ABCD'[k]}:</span> ${esc(t)}<span class="who"></span></div>`).join('')}</div>
        ${timerHTML()}<div class="locked" id="locked"></div><div class="locked" id="lifelog"></div><div class="banner" id="banner"></div></div>
      <div class="ladder">${MIL_LADDER.map((l, k) => `<div class="${k < i ? 'done' : ''} ${k === i ? 'cur' : ''} ${k === 4 || k === 9 ? 'safe' : ''}"><span>${k + 1}</span><span>${l}</span></div>`).join('')}</div></div>`;
    lockedChips(elig, null);
    setView(() => ({ screen: 'wait', title: `Question ${i + 1}`, msg: 'Read the question on the TV…' }));
    await sleep(2500);
    const answers = await milCollect({ seconds: MS / 1000, elig, opts, correct, qi: i, lvl: q.lvl });
    banner('<span class="y">Final answers locked in…</span>');
    await sleep(1500);
    const res = {}; const winners = [], passers = [];
    const base = 10 * (i + 1);
    for (const [pid, a] of answers) {
      if (a.pass) { const pts = Math.round(base / 2); awardEach(pid, pts); res[pid] = { pass: true, pts }; passers.push(pid); continue; }
      const ok = a.value === correct;
      const pts = ok ? base + Math.round(20 * Math.max(0, 1 - a.ms / MS)) : 0;
      if (ok) { awardEach(pid, pts); winners.push(pid); }
      res[pid] = { ok, pts };
      const who = $(`#opt${a.value} .who`);
      const p = H.players.get(pid);
      if (who && p) who.insertAdjacentHTML('beforeend', `<span style="background:${p.color}"></span>`);
    }
    opts.forEach((_, k) => $(`#opt${k}`).classList.add(k === correct ? 'correct' : 'wrong'));
    logQ(q.q, opts[correct], elig, (pid) => { const x = answers.get(pid); return { ok: !!x && !x.pass && x.value === correct, pass: !!(x && x.pass), yours: !x ? 'No answer' : x.pass ? 'Passed' : opts[x.value] }; });
    if (winners.length) SFX.good(); else SFX.bad();
    banner((winners.length ? `<span class="g">✅ ${winners.map(pname).join(', ')}</span>` : '<span class="r">Nobody got that one!</span>')
      + (passers.length ? ` &nbsp; <span class="y">⏭ ${passers.map(pname).join(', ')} (+${Math.round(base / 2)})</span>` : ''));
    const ans = `${'ABCD'[correct]}: ${opts[correct]}`;
    setView((p) => {
      const r = res[p.pid];
      if (!r) return { screen: 'wait', title: '⏱️ Too slow!', msg: `The answer was ${ans}` };
      if (r.pass) return { screen: 'wait', title: `⏭ Passed: +${r.pts}`, msg: `The answer was ${ans}` };
      return r.ok ? { screen: 'wait', title: `✅ Correct! +${r.pts}`, msg: '' } : { screen: 'wait', title: '❌ Wrong', msg: `The answer was ${ans}` };
    });
    await autoNext(i < qs.length - 1 ? 'Next question ▶' : 'See results ▶');
  }
};

/* ---------------- THE CHASE (knockout) ---------------- */
GAMES.chase = async function () {
  const HOME = 8, START = 3, PERQ = 12, PTS_RIGHT = 50, PTS_HOME = 100, PTS_WIN = 300, MAX_ROUNDS = 7;
  let alive = sides().filter((s) => s.members.some((pid) => H.players.get(pid)?.connected));
  const total = {}; alive.forEach((s) => { total[s.id] = 0; });
  const add = (sid, pts) => { total[sid] = (total[sid] || 0) + pts; awardSide(sid, pts); };
  const knockout = alive.length > 1;
  for (let round = 1; round <= MAX_ROUNDS && (alive.length > 1 || round === 1); round++) {
    const ss = alive.slice();
    const st = new Map(ss.map((s) => [s.id, { pos: START, state: 'play', right: 0, roundPts: 0, last: '' }]));
    let chaser = 0;
    const acc = Math.min(0.92, (HARD() ? 0.72 : 0.62) + 0.05 * round);
    const qs = HARD() ? freshPick('chaseH', [...window.QUESTIONS.chaseHard, ...window.QUESTIONS.chase.filter((_, k) => k % 2)], PERQ) : freshPick('chase', window.QUESTIONS.chase, PERQ);
    const tracks = () => `<div class="tracks">${ss.map((s) => {
      const t = st.get(s.id);
      const cells = Array.from({ length: HOME + 1 }, (_, i) => {
        if (i === HOME) return `<div class="cell home">${t.state === 'home' ? '<span style="font-size:1.6em">🏠</span>' : 'HOME'}</div>`;
        if (i === chaser) return '<div class="cell chaser">😈</div>';
        if (i === t.pos && t.state === 'play') return `<div class="cell"><span style="width:1.4em;height:1.4em;background:${s.color};display:grid;place-items:center;font-weight:700;color:#0F1A33;font-size:.8em">${esc(initials(s.name.replace(/^Team /, '')))}</span></div>`;
        return '<div class="cell"></div>';
      }).join('');
      const tag = t.state === 'home' ? ' 🏠' : t.state === 'caught' ? ' · CAUGHT' : '';
      return `<div class="track ${t.state === 'caught' ? 'caught' : ''} ${t.state === 'home' ? 'homeok' : ''}">
        <div class="lab"><span style="width:.8em;height:.8em;background:${s.color};flex:none"></span>${esc(s.name)}${tag}</div>${cells}
        <div class="cpts"><b>${total[s.id] || 0}</b>${t.last ? `<span class="pop">${t.last}</span>` : ''}</div></div>`;
    }).join('')}</div>`;

    if (knockout) {
      stage.innerHTML = `<div class="center"><div class="title">Round ${round}</div>
        <div class="subtitle">${alive.length} left · anyone the Chaser catches is OUT · the Chaser gets ${round > 1 ? 'sharper' : 'ready'}…</div>
        <div class="podium">${alive.map((s) => `<div class="prow"><div class="pos">😬</div><div>${esc(s.name)}</div><div class="pts">${total[s.id] || 0}</div></div>`).join('')}</div></div>`;
      setView((p) => { const s = sideOf(p.pid); return alive.some((x) => s && x.id === s.id) ? { screen: 'wait', title: `Round ${round}`, msg: 'Stay ahead of the Chaser!' } : { screen: 'wait', title: '❌ Knocked out', msg: 'Watch who survives…' }; });
      await waitControl([{ id: 'go', label: `▶ Start round ${round}` }]);
    }

    for (let n = 0; n < qs.length; n++) {
      const active = ss.filter((s) => st.get(s.id).state === 'play');
      if (!active.length) break;
      ss.forEach((s) => { st.get(s.id).last = ''; });
      const q = qs[n], opts = shuffle(q.a), correct = opts.indexOf(q.a[0]);
      const elig = active.flatMap((s) => s.members).filter((pid) => H.players.get(pid)?.connected);
      stage.innerHTML = `<div class="chase"><div class="subtitle" style="margin:0;text-align:left">${knockout ? `Round ${round} · ${alive.length} left · ` : ''}Question ${n + 1} · +${PTS_RIGHT} per correct answer, +${PTS_HOME} for getting home</div>
        <div id="tracks">${tracks()}</div>
        <div class="qbox pop" style="font-size:1.4em">${esc(q.q)}</div>
        <div class="opts three">${opts.map((t, k) => `<div class="opt" id="opt${k}"><span class="L">${'ABC'[k]}:</span> ${esc(t)}<span class="who"></span></div>`).join('')}</div>
        ${timerHTML()}<div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
      lockedChips(elig, null);
      setView((p) => (elig.includes(p.pid) ? { screen: 'wait', title: `Question ${n + 1}`, msg: 'Read the question on the TV…' } : { screen: 'wait', title: '👀 Watch the TV', msg: '' }));
      await sleep(2000);
      const answers = await collect({
        seconds: 15, eligible: elig,
        view: () => ({ screen: 'choice', title: `Question ${n + 1}`, options: opts.map((t, k) => ({ L: 'ABC'[k], text: t })) }),
        onAnswer: (p, x) => lockedChips(elig, x),
      });
      const chaserRight = Math.random() < acc;
      const wrongIdx = [0, 1, 2].filter((k) => k !== correct);
      const chaserPick = chaserRight ? correct : wrongIdx[rand(2)];
      for (const [pid, x] of answers) { const p = H.players.get(pid), who = $(`#opt${x.value} .who`); if (who && p) who.insertAdjacentHTML('beforeend', `<span style="background:${p.color}"></span>`); }
      banner(`😈 The Chaser says… <span class="y">${'ABC'[chaserPick]}</span>`);
      await sleep(1600);
      opts.forEach((_, k) => $(`#opt${k}`).classList.add(k === correct ? 'correct' : 'wrong'));
    logQ(q.q, opts[correct], elig, (pid) => { const x = answers.get(pid); return { ok: !!x && !x.pass && x.value === correct, pass: !!(x && x.pass), yours: !x ? 'No answer' : x.pass ? 'Passed' : opts[x.value] }; });
      const moved = [];
      for (const s of active) {
        const members = s.members.filter((pid) => elig.includes(pid));
        const nRight = members.filter((pid) => answers.get(pid)?.value === correct).length;
        if (members.length && nRight / members.length >= 0.5) { const t = st.get(s.id); t.pos++; t.right++; t.roundPts += PTS_RIGHT; t.last = `+${PTS_RIGHT}`; add(s.id, PTS_RIGHT); moved.push(s.id); }
      }
      if (chaserRight) chaser++;
      const caughtNow = [], homeNow = [];
      for (const s of active) {
        const t = st.get(s.id);
        if (t.pos >= HOME) { t.state = 'home'; add(s.id, PTS_HOME); t.last = `+${(t.last ? PTS_RIGHT : 0) + PTS_HOME}`; homeNow.push(s); }
        else if (chaser >= t.pos) { t.state = 'caught'; caughtNow.push(s); }
      }
      $('#tracks').innerHTML = tracks();
      const bits = [chaserRight ? '<span class="r">😈 The Chaser got it right!</span>' : '<span class="g">😈 The Chaser got it wrong!</span>'];
      if (homeNow.length) bits.push(`<span class="y">🏠 Safe: ${homeNow.map((s) => esc(s.name)).join(', ')}</span>`);
      if (caughtNow.length) bits.push(`<span class="r">🚨 CAUGHT: ${caughtNow.map((s) => esc(s.name)).join(', ')}</span>`);
      banner(bits.join(' &nbsp; '));
      if (caughtNow.length) SFX.bad(); else if (moved.length || homeNow.length) SFX.good(); else SFX.bad();
      setView((p) => {
        const s = sideOf(p.pid); const t = s && st.get(s.id);
        if (!t) return { screen: 'wait', title: '👀 Watch the TV', msg: '' };
        if (t.state === 'home') return { screen: 'wait', title: '🏠 Safe!', msg: `${total[s.id]} points so far` };
        if (t.state === 'caught') return { screen: 'wait', title: '🚨 CAUGHT!', msg: knockout ? 'You might be out…' : `${total[s.id]} points` };
        return { screen: 'wait', title: moved.includes(s.id) ? `✅ +${PTS_RIGHT}, one step closer!` : '❌ No move', msg: `${total[s.id]} points · ${HOME - t.pos} step(s) from home · Chaser is ${t.pos - chaser} behind` };
      });
      const still = ss.some((s) => st.get(s.id).state === 'play');
      await autoNext(still && n < qs.length - 1 ? 'Next question ▶' : 'End of round ▶');
    }

    // anyone still running when the questions run out is safe
    ss.forEach((s) => { const t = st.get(s.id); if (t.state === 'play') t.state = 'home'; });
    if (!knockout) { ss.forEach((s) => { if (st.get(s.id).state === 'home') add(s.id, 0); }); break; }

    // who goes out?
    let out = ss.filter((s) => st.get(s.id).state === 'caught');
    if (out.length === ss.length) {
      // everyone caught: the ones who got furthest survive
      const best = Math.max(...ss.map((s) => st.get(s.id).right));
      out = ss.filter((s) => st.get(s.id).right < best);
    } else if (!out.length) {
      // nobody caught: the lowest scorer this round goes out (unless all tied)
      const worst = Math.min(...ss.map((s) => st.get(s.id).roundPts));
      const lows = ss.filter((s) => st.get(s.id).roundPts === worst);
      if (lows.length < ss.length) out = lows;
    }
    alive = alive.filter((s) => !out.includes(s));
    stage.innerHTML = `<div class="center"><div class="title">End of round ${round}</div>
      ${out.length ? `<div class="banner"><span class="r">❌ Knocked out: ${out.map((s) => esc(s.name)).join(', ')}</span></div>` : '<div class="banner"><span class="y">Nobody knocked out, so everyone goes again!</span></div>'}
      <div class="subtitle">${alive.length > 1 ? `${alive.length} still in` : alive.length === 1 ? 'We have a winner!' : ''}</div>
      <div class="podium">${[...alive, ...out].map((s) => `<div class="prow ${out.includes(s) ? '' : 'first'}"><div class="pos">${out.includes(s) ? '❌' : '✅'}</div><div>${esc(s.name)}</div><div class="pts">${total[s.id] || 0}</div></div>`).join('')}</div></div>`;
    if (out.length) SFX.bad(); else SFX.reveal();
    setView((p) => { const s = sideOf(p.pid); return out.some((x) => s && x.id === s.id) ? { screen: 'wait', title: '❌ Knocked out!', msg: `${total[s.id]} points` } : alive.some((x) => s && x.id === s.id) ? { screen: 'wait', title: alive.length === 1 ? '🏆 You beat the Chaser!' : '✅ Through to the next round!', msg: `${total[s.id]} points` } : { screen: 'wait', title: '👀 Watch the TV', msg: '' }; });
    await autoNext(alive.length > 1 ? `Round ${round + 1} ▶` : 'Crown the winner ▶');
  }
  if (knockout) {
    let champ = alive.length === 1 ? alive[0] : alive.slice().sort((x, y) => (total[y.id] || 0) - (total[x.id] || 0))[0];
    if (champ) {
      add(champ.id, PTS_WIN);
      stage.innerHTML = `<div class="center"><div style="font-size:6em" class="pop">🏆</div><div class="title">${esc(champ.name)} beat the Chaser!</div><div class="subtitle">+${PTS_WIN} winner's bonus · ${total[champ.id]} points</div></div>`;
      SFX.good();
      setView((p) => (champ.members.includes(p.pid) ? { screen: 'wait', title: '🏆 You won The Chase!', msg: `+${PTS_WIN} bonus` } : { screen: 'wait', title: `${champ.name} won`, msg: '' }));
      await autoNext('See results ▶');
    }
  }
};

/* ---------------- CATCHPHRASE (emoji) ---------------- */
function normAns(s) {
  return String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9 ]/g, '')
    .replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, '');
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function fuzzyMatch(guess, answers) {
  const g = normAns(guess); if (!g) return false;
  return answers.some((a) => { const t = normAns(a); const tol = t.length <= 5 ? 1 : t.length <= 10 ? 2 : 3; return lev(g, t) <= tol; });
}

const TUBE_LINES = { B: ['Bakerloo', '#B36305'], C: ['Central', '#E32017'], Ci: ['Circle', '#FFD300'], D: ['District', '#00782A'], H: ['Hammersmith & City', '#F3A9BB'], J: ['Jubilee', '#A0A5A9'], M: ['Metropolitan', '#9B0056'], N: ['Northern', '#000000'], P: ['Piccadilly', '#003688'], V: ['Victoria', '#0098D4'], W: ['Waterloo & City', '#95CDBA'] };
const tubeLinesHTML = (ls) => ls.map((k) => `<span class="tl" style="background:${TUBE_LINES[k][1]};color:${['Ci', 'H', 'W', 'J'].includes(k) ? '#0F1A33' : '#fff'}">${TUBE_LINES[k][0]}</span>`).join('');
GAMES.catchphrase = () => cpGame({ key: 'catchphrase', items: window.QUESTIONS.catchphrase, prompt: 'What do you see?', placeholder: 'Type the saying' });
GAMES.tube = () => cpGame({
  key: 'tube', items: window.QUESTIONS.tube, prompt: 'Which Tube station?', placeholder: 'Station name', tube: true,
  hint: (c) => `<div class="tubehint"><span class="roundel"><i></i><b>UNDERGROUND</b></span><span>${tubeLinesHTML(c.lines)}</span></div>`,
});
async function cpGame({ key, items, prompt, placeholder, hint, tube }) {
  const clues = freshPick(key, items, 8);
  const TILE_MS = 2500, TOTAL = 35;
  for (let n = 0; n < clues.length; n++) {
    const c = clues[n], order = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    let revealed = 0, remaining = TOTAL, winner = null;
    const locked = new Set();
    stage.innerHTML = `<div class="cp">
      <div class="subtitle" style="margin:0">Clue ${n + 1} of ${clues.length}</div>
      ${hint ? `<div id="cphint" style="visibility:${HARD() ? 'hidden' : 'visible'}">${hint(c)}</div>` : ''}
      <div class="cpboard ${tube ? 'tube' : ''}"><div class="emoji ${[...c.clue.replace(/[\uFE0F\u200D]/g, '')].length > 3 ? 'long' : ''}">${esc(c.clue)}</div>
        <div class="cpgrid">${Array.from({ length: 9 }, (_, i) => `<div id="t${i}">${i + 1}</div>`).join('')}</div></div>
      <div style="width:min(70vw,60vh*1.6)">${timerHTML()}</div>
      <div class="banner" id="banner">Buzz as soon as you know it!</div></div>`;
    setView(() => ({ screen: 'wait', title: `Clue ${n + 1}`, msg: 'Get your finger ready…' }));
    await sleep(1500);
    const revealOne = () => { if (revealed < 9) { const el = $('#t' + order[revealed]); if (el) el.classList.add('gone'); revealed++; SFX.reveal(); if (revealed === 4 && $('#cphint')) $('#cphint').style.visibility = 'visible'; } };
    while (remaining > 0.5) {
      const elig = connectedPids().filter((pid) => !locked.has(sideOf(pid)?.id));
      if (!elig.length) break;
      const t0 = performance.now();
      const iv = setInterval(revealOne, TILE_MS);
      let pid;
      try { pid = await waitBuzz({ seconds: remaining, total: TOTAL, eligible: elig, skipLabel: 'Skip clue' }); }
      finally { clearInterval(iv); }
      remaining -= (performance.now() - t0) / 1000;
      if (!pid) break;
      const hidden = 9 - revealed;
      banner(`✋ <span class="y">${pname(pid)}</span> buzzed! Typing…`);
      const ans = await askText(pid, { prompt, seconds: 20, maxLen: 40, placeholder });
      if (ans !== null && fuzzyMatch(ans, [c.answer, ...(c.alt || [])])) { winner = { pid, pts: 50 + 15 * hidden }; break; }
      banner(`❌ ${pname(pid)}: “${esc(ans || 'no answer')}”`);
      SFX.bad();
      const s = sideOf(pid); if (s) locked.add(s.id);
      await sleep(1600);
      if (!$('#tvTimer')) break;
    }
    for (let i = 0; i < 9; i++) { const el = $('#t' + i); if (el) el.classList.add('gone'); }
    if (winner) {
      const s = sideOf(winner.pid); if (s) awardSide(s.id, winner.pts);
      SFX.good();
      banner(`🎉 <span class="g">${pname(winner.pid)}</span> got it: <span class="y">${esc(c.answer)}</span> (+${winner.pts})`);
    } else {
      SFX.bad();
      banner(`It was: <span class="y">${esc(c.answer)}</span>`);
    }
    setView((p) => (winner && winner.pid === p.pid ? { screen: 'wait', title: `🎉 Correct! +${winner.pts}`, msg: c.answer }
      : { screen: 'wait', title: winner ? `${H.players.get(winner.pid)?.name || 'Someone'} got it` : 'Nobody got it', msg: `It was: ${c.answer}` }));
    await waitControl([{ id: 'next', label: n < clues.length - 1 ? 'Next clue ▶' : 'See results ▶' }]);
  }
};

/* ---------------- LINGO ---------------- */
function lingoMarks(guess, word) {
  const L = word.length, res = Array(L).fill('x'), pool = {};
  for (let i = 0; i < L; i++) { if (guess[i] === word[i]) res[i] = 'g'; else pool[word[i]] = (pool[word[i]] || 0) + 1; }
  for (let i = 0; i < L; i++) { if (res[i] !== 'g' && pool[guess[i]]) { res[i] = 'y'; pool[guess[i]]--; } }
  return res;
}
GAMES.lingo = async function () {
  stageMsg('🔤 Lingo', 'Captain: how many letters?');
  setView(() => ({ screen: 'wait', title: 'Lingo', msg: 'The captain is choosing the word length…' }));
  const L = +(await waitControl([{ id: '5', label: '5 letters' }, { id: '6', label: '6 letters' }, { id: '7', label: '7 letters' }]));
  const src = L === 5 ? window.QUESTIONS.lingo : window.QUESTIONS['lingo' + L];
  const list = src.map((w) => String(w).toUpperCase()).filter((w) => w.length === L && /^[A-Z]+$/.test(w));
  const listSet = new Set(list);
  const words = freshPick('lingo' + (L === 5 ? '' : L), list, 6);
  for (let n = 0; n < words.length; n++) {
    const word = words[n], rows = [], known = Array.from({ length: L }, (_, i) => (i === 0 && !HARD() ? word[0] : null));
    let solved = null, lockSide = null, done = false;
    const draw = (final) => {
      const grid = [];
      for (let r = 0; r < 5; r++) {
        let cells, who = '';
        if (r < rows.length) { cells = rows[r].guess.split('').map((ch, i) => `<div class="lcell ${rows[r].marks[i]}">${esc(ch.trim())}</div>`); who = rows[r].who; }
        else if (r === rows.length && !final) cells = known.map((ch) => `<div class="lcell hint">${ch || '·'}</div>`);
        else cells = Array(L).fill('<div class="lcell"></div>');
        grid.push(`<div class="lrow">${cells.join('')}<span class="who">${who}</span></div>`);
      }
      if (final) grid.push(`<div class="lrow" style="margin-top:.6em">${word.split('').map((ch) => `<div class="lcell g">${ch}</div>`).join('')}<span class="who">answer</span></div>`);
      $('#lgrid').innerHTML = grid.join('');
    };
    stage.innerHTML = `<div class="lingo" style="--L:${L}"><div class="subtitle" style="margin:0">Word ${n + 1} of ${words.length} · ${L} letters</div>
      <div class="lgrid" id="lgrid"></div><div style="width:min(60vw,40em)">${timerHTML()}</div><div class="banner" id="banner">Buzz in to guess!</div></div>`;
    draw(false);
    setView(() => ({ screen: 'wait', title: `Word ${n + 1}`, msg: 'Look at the TV…' }));
    await sleep(1500);
    const multiSide = sides().length > 1;
    while (rows.length < 5 && !solved && !done) {
      const elig = connectedPids().filter((pid) => !multiSide || sideOf(pid)?.id !== lockSide);
      const pid = await waitBuzz({ seconds: hardT(30), eligible: elig, skipLabel: 'Reveal a letter' });
      if (!pid) {
        const idx = known.findIndex((x) => x === null);
        if (idx < 0) { done = true; break; }
        known[idx] = word[idx];
        if (known.every(Boolean)) { done = true; break; }
        banner('💡 Extra letter revealed'); lockSide = null; draw(false); continue;
      }
      banner(`✋ <span class="y">${pname(pid)}</span> is guessing…`);
      const g = await askText(pid, { prompt: `Your ${L}-letter word`, seconds: hardT(20, 0.75), maxLen: L, upper: true, placeholder: known.map((c) => c || '_').join(' ') });
      const guess = String(g || '').toUpperCase().replace(/[^A-Z]/g, '');
      const p = H.players.get(pid);
      let bad = null;
      if (guess.length !== L) bad = guess ? `not ${L} letters` : 'no answer';
      else if (H.words && !H.words.has(guess.toLowerCase()) && !listSet.has(guess)) bad = 'not a word';
      if (bad) rows.push({ guess: guess.padEnd(L, ' ').slice(0, L), marks: Array(L).fill('bad'), who: `${esc(p?.name)} · ${bad}` });
      else {
        const marks = lingoMarks(guess, word);
        rows.push({ guess, marks, who: esc(p?.name) });
        marks.forEach((m, i) => { if (m === 'g') known[i] = word[i]; });
        if (guess === word) solved = { pid, pts: 150 - 25 * (rows.length - 1) };
      }
      lockSide = sideOf(pid)?.id;
      draw(false);
      if (solved) break;
      SFX.bad(); banner(`❌ ${esc(p?.name)}${bad ? ': ' + bad : ''}`);
      await sleep(1300);
    }
    draw(true);
    if (solved) { const s = sideOf(solved.pid); if (s) awardSide(s.id, solved.pts); SFX.good(); banner(`🎉 <span class="g">${pname(solved.pid)}</span> found <span class="y">${word}</span> (+${solved.pts})`); }
    else { SFX.bad(); banner(`The word was <span class="y">${word}</span>`); }
    setView((p) => (solved && solved.pid === p.pid ? { screen: 'wait', title: `🎉 Correct! +${solved.pts}`, msg: word } : { screen: 'wait', title: `The word was ${word}`, msg: '' }));
    await waitControl([{ id: 'next', label: n < words.length - 1 ? 'Next word ▶' : 'See results ▶' }]);
  }
};

/* ---------------- COUNTDOWN ---------------- */
const VOWELS = 'A'.repeat(15) + 'E'.repeat(21) + 'I'.repeat(13) + 'O'.repeat(13) + 'U'.repeat(5);
const CONSONANTS = 'BB' + 'CCC' + 'DDDDDD' + 'FF' + 'GGG' + 'HH' + 'J' + 'K' + 'LLLLL' + 'MMMM' + 'NNNNNNNN' + 'PPPP' + 'Q' + 'RRRRRRRRR' + 'SSSSSSSSS' + 'TTTTTTTTT' + 'V' + 'W' + 'X' + 'Y' + 'Z';
const isVowel = (c) => 'AEIOU'.includes(c);

function canMake(word, letters) {
  const pool = letters.slice();
  for (const ch of word) { const k = pool.indexOf(ch); if (k < 0) return false; pool.splice(k, 1); }
  return true;
}

/* Safe arithmetic parser for the numbers round (no eval). */
function evalExpr(str, nums) {
  const s = String(str || '').replace(/[x×X]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/\s+/g, '');
  if (!s) return { ok: false, err: 'No answer' };
  if (!/^[0-9+\-*/()]+$/.test(s)) return { ok: false, err: 'Invalid characters' };
  let i = 0; const used = [];
  const fail = (m) => { throw new Error(m); };
  function primary() {
    if (s[i] === '(') { i++; const v = expr(); if (s[i] !== ')') fail('Missing )'); i++; return v; }
    const j = i; while (i < s.length && /[0-9]/.test(s[i])) i++;
    if (j === i) fail('Expected a number');
    const n = parseInt(s.slice(j, i), 10); used.push(n); return n;
  }
  function term() {
    let v = primary();
    while (s[i] === '*' || s[i] === '/') {
      const op = s[i++], r = primary();
      if (op === '*') v *= r; else { if (r === 0 || v % r !== 0) fail('Division must be exact'); v /= r; }
    }
    return v;
  }
  function expr() {
    let v = term();
    while (s[i] === '+' || s[i] === '-') { const op = s[i++], r = term(); v = op === '+' ? v + r : v - r; if (v < 0) fail('No negative numbers'); }
    return v;
  }
  try {
    const v = expr();
    if (i !== s.length) fail('Unexpected ' + s[i]);
    const pool = nums.slice();
    for (const n of used) { const k = pool.indexOf(n); if (k < 0) fail(`${n} isn't available (or used twice)`); pool.splice(k, 1); }
    return { ok: true, value: v, expr: s };
  } catch (e) { return { ok: false, err: e.message }; }
}
const prettyExpr = (s) => String(s).replace(/\*/g, ' × ').replace(/\//g, ' ÷ ').replace(/-/g, ' − ').replace(/\+/g, ' + ');

function stripOuter(e) {
  if (e[0] !== '(' || e[e.length - 1] !== ')') return e;
  let d = 0;
  for (let i = 0; i < e.length; i++) { if (e[i] === '(') d++; else if (e[i] === ')') { d--; if (d === 0 && i < e.length - 1) return e; } }
  return e.slice(1, -1);
}
function solveNumbers(nums, target, limit = 1500000) {
  let best = { diff: Infinity, expr: '', value: null }, nodes = 0;
  function rec(items) {
    for (const it of items) { const d = Math.abs(it.v - target); if (d < best.diff) { best = { diff: d, expr: it.e, value: it.v }; if (d === 0) return true; } }
    if (++nodes > limit || items.length < 2) return nodes > limit;
    for (let a = 0; a < items.length; a++) {
      for (let b = a + 1; b < items.length; b++) {
        const x = items[a], y = items[b];
        const rest = items.filter((_, k) => k !== a && k !== b);
        const hi = x.v >= y.v ? x : y, lo = x.v >= y.v ? y : x;
        const c = [{ v: hi.v + lo.v, e: `(${hi.e} + ${lo.e})` }];
        if (lo.v > 1) c.push({ v: hi.v * lo.v, e: `(${hi.e} × ${lo.e})` });
        if (hi.v > lo.v) c.push({ v: hi.v - lo.v, e: `(${hi.e} − ${lo.e})` });
        if (lo.v > 1 && hi.v % lo.v === 0) c.push({ v: hi.v / lo.v, e: `(${hi.e} ÷ ${lo.e})` });
        for (const k of c) { rest.push(k); if (rec(rest)) return true; rest.pop(); }
      }
    }
    return false;
  }
  rec(nums.map((v) => ({ v, e: String(v) })));
  best.expr = stripOuter(best.expr);
  return best;
}

function tilesHTML(arr, total, cls = '') {
  return `<div class="tiles">${Array.from({ length: total }, (_, i) => (arr[i] != null
    ? `<div class="tile ${cls} ${typeof arr[i] === 'number' && arr[i] >= 25 ? 'big' : ''}">${arr[i]}</div>`
    : '<div class="tile empty"></div>')).join('')}</div>`;
}


/* Dictionary definition lookup (free, no key). Prefers the longest word that actually has a definition. */
const DEF_CACHE = {};
async function defineWord(w) {
  if (w in DEF_CACHE) return DEF_CACHE[w];
  let out = null;
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 5000);
    const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w), { signal: ctl.signal });
    clearTimeout(t);
    if (r.ok) {
      const j = await r.json();
      for (const e of (Array.isArray(j) ? j : [])) {
        for (const m of (e.meanings || [])) {
          const d = (m.definitions || [])[0];
          if (d && d.definition) { out = { pos: m.partOfSpeech || '', def: d.definition }; break; }
        }
        if (out) break;
      }
    }
  } catch (e) { out = null; }
  DEF_CACHE[w] = out;
  return out;
}
async function showBestWithDefinition(cands, bestLen) {
  // Check up to 8 of the longest words (same length first, then one shorter) and use the first with a definition.
  const pool = cands.filter((w) => w.length >= bestLen - 1).slice(0, 8);
  const defs = await Promise.all(pool.map((w) => defineWord(w)));
  const box = $('#bestbox'), el = $('#bestdef');
  if (!box || !el) return;
  const i = defs.findIndex((d, k) => d && pool[k].length === bestLen);
  const j = i >= 0 ? i : defs.findIndex(Boolean);
  if (j < 0) { el.textContent = 'No definition found (it might be an obscure one!)'; return; }
  const w = pool[j], d = defs[j];
  box.innerHTML = `<div>Best possible: <b style="color:var(--gold)">${esc(w.toUpperCase())}</b> (${w.length})${w.length < bestLen ? ` <span style="color:var(--muted)">· longest is ${esc(cands[0].toUpperCase())} (${bestLen})</span>` : ''}</div>
    <div class="def"><i>${esc(d.pos)}</i> ${esc(d.def)}</div>`;
}

async function cdLetters(roundNo) {
  const letters = [], vBag = VOWELS.split(''), cBag = CONSONANTS.split('');
  const drawFrom = (bag) => bag.splice(rand(bag.length), 1)[0];
  const draw = () => { $('#cdt').innerHTML = tilesHTML(letters, 9); };
  stage.innerHTML = `<div class="cd"><div class="title">Letters round</div><div id="cdt"></div>
    <div class="subtitle" id="cdsub">Captain: choose vowels and consonants (at least 3 vowels and 4 consonants)</div>
    <div style="width:min(70vw,46em)" id="cdtimer"></div><div class="locked" id="locked"></div><div class="results" id="cdres"></div></div>`;
  draw();
  setView(() => ({ screen: 'wait', title: 'Letters round', msg: 'The captain is picking letters…' }));
  while (letters.length < 9) {
    const v = letters.filter(isVowel).length, c = letters.length - v;
    const btns = [];
    if (v < 5) btns.push({ id: 'v', label: 'Vowel' });
    if (c < 6) btns.push({ id: 'c', label: 'Consonant' });
    btns.push({ id: 'r', label: 'Random rest' });
    const ch = await waitControl(btns);
    if (ch === 'r') {
      while (letters.length < 9) {
        const vv = letters.filter(isVowel).length, cc = letters.length - vv, left = 9 - letters.length;
        let useV;
        if (vv < 3 && left <= 3 - vv) useV = true;
        else if (cc < 4 && left <= 4 - cc) useV = false;
        else useV = vv < 5 && (cc >= 6 || Math.random() < 0.4);
        letters.push(drawFrom(useV ? vBag : cBag));
      }
    } else letters.push(drawFrom(ch === 'v' ? vBag : cBag));
    SFX.reveal(); draw();
  }
  $('#cdsub').textContent = 'Find the longest word! 30 seconds.';
  $('#cdtimer').innerHTML = timerHTML();
  const elig = connectedPids();
  lockedChips(elig, null);
  const answers = await collect({
    seconds: 30, eligible: elig, lockedMsg: 'Word submitted',
    view: () => ({ screen: 'text', title: 'Your longest word', letters, maxLen: 9, upper: true, placeholder: 'Type a word' }),
    onAnswer: (p, a) => lockedChips(elig, a),
  });
  $('#locked').innerHTML = ''; $('#cdtimer').innerHTML = ''; $('#cdsub').textContent = ''; $('.cd').classList.add('done');
  const rows = [];
  for (const pid of elig) {
    const raw = answers.get(pid)?.value;
    const w = String(raw || '').toUpperCase().replace(/[^A-Z]/g, '');
    let ok = true, why = '';
    if (!w) { ok = false; why = 'no answer'; }
    else if (!canMake(w, letters)) { ok = false; why = "letters don't match"; }
    else if (H.words && !H.words.has(w.toLowerCase())) { ok = false; why = 'not in the dictionary'; }
    rows.push({ pid, w, ok, why, len: ok ? w.length : 0 });
  }
  const bestBySide = {};
  for (const r of rows) { const s = sideOf(r.pid); if (s && r.len > (bestBySide[s.id] || 0)) bestBySide[s.id] = r.len; }
  for (const [sid, len] of Object.entries(bestBySide)) awardSide(sid, len === 9 ? 180 : len * 10);
  // All formable dictionary words, longest first, as candidates for "best possible"
  let cands = [];
  if (H.words) {
    const lw = letters.map((l) => l.toLowerCase());
    for (const w of H.words) { if (w.length >= 4 && canMake(w.split(''), lw)) cands.push(w); }
    cands.sort((x, y) => y.length - x.length);
  }
  const bestLen = cands.length ? cands[0].length : 0;
  rows.sort((a, b) => b.len - a.len);
  $('#cdres').innerHTML = rows.map((r) => `<div class="res ${r.ok ? '' : 'bad'} pop"><div>${pname(r.pid)}</div><div><span class="w">${esc(r.w || '-')}</span>${r.ok ? '' : `<span class="why">${esc(r.why)}</span>`}</div><div class="s">${r.ok ? r.len + ' letters' : '0'}</div></div>`).join('')
    + (cands.length ? `<div class="bestbox" id="bestbox"><div>Best possible: <b style="color:var(--gold)">${cands[0].toUpperCase()}</b> (${bestLen})</div><div class="def" id="bestdef">Looking up the definition…</div></div>` : '')
    + (H.words ? '' : '<div class="subtitle">Dictionary not loaded: any word made from the letters counts.</div>');
  if (cands.length) showBestWithDefinition(cands, bestLen);
  SFX.good();
  setView((p) => { const r = rows.find((x) => x.pid === p.pid); return r && r.ok ? { screen: 'wait', title: `✅ ${r.w}`, msg: `${r.len} letters` } : { screen: 'wait', title: '❌ No score', msg: r ? r.why : '' }; });
  await autoNext('Next round ▶');
}

async function cdNumbers() {
  stage.innerHTML = `<div class="cd"><div class="title">Numbers round</div><div id="cdt">${tilesHTML([], 6)}</div>
    <div id="cdtarget"></div><div class="subtitle" id="cdsub">Captain: how many large numbers (25, 50, 75, 100)?</div>
    <div style="width:min(70vw,46em)" id="cdtimer"></div><div class="locked" id="locked"></div><div class="results" id="cdres"></div></div>`;
  setView(() => ({ screen: 'wait', title: 'Numbers round', msg: 'The captain is choosing numbers…' }));
  const nLarge = +(await waitControl([0, 1, 2, 3, 4].map((n) => ({ id: String(n), label: `${n} large` }))));
  const small = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6 - nLarge);
  const nums = [...pick([25, 50, 75, 100], nLarge), ...small];
  const target = 101 + rand(899);
  $('#cdt').innerHTML = tilesHTML(nums, 6);
  $('#cdtarget').innerHTML = `<div class="target pop">${target}</div>`;
  $('#cdsub').textContent = 'Get as close to the target as you can, using the keypad on your phone. 45 seconds.';
  await sleep(300);
  const sol = solveNumbers(nums, target);
  $('#cdtimer').innerHTML = timerHTML();
  const elig = connectedPids();
  lockedChips(elig, null);
  const answers = await collect({
    seconds: 45, eligible: elig, lockedMsg: 'Answer submitted',
    view: () => ({ screen: 'numbers', nums, target }),
    onAnswer: (p, a) => lockedChips(elig, a),
  });
  $('#locked').innerHTML = ''; $('#cdtimer').innerHTML = ''; $('#cdsub').textContent = ''; $('.cd').classList.add('done');
  const rows = elig.map((pid) => {
    const r = evalExpr(answers.get(pid)?.value, nums);
    return { pid, ...r, diff: r.ok ? Math.abs(r.value - target) : Infinity };
  });
  const bestBySide = {};
  for (const r of rows) { const s = sideOf(r.pid); if (s && r.diff < (bestBySide[s.id] ?? Infinity)) bestBySide[s.id] = r.diff; }
  const ptsFor = (d) => (d === 0 ? 100 : d <= 5 ? 70 : d <= 10 ? 50 : 0);
  for (const [sid, d] of Object.entries(bestBySide)) { const pts = ptsFor(d); if (pts) awardSide(sid, pts); }
  rows.sort((a, b) => a.diff - b.diff);
  $('#cdres').innerHTML = rows.map((r) => `<div class="res ${r.ok ? '' : 'bad'} pop"><div>${pname(r.pid)}</div>
      <div><span class="w">${r.ok ? esc(prettyExpr(r.expr)) + ' = ' + r.value : '-'}</span>${r.ok ? `<span class="why">${r.diff === 0 ? 'Spot on!' : r.diff + ' away'}</span>` : `<span class="why">${esc(r.err)}</span>`}</div>
      <div class="s">${r.ok ? ptsFor(r.diff) + ' pts' : '0'}</div></div>`).join('')
    + `<div class="subtitle">${sol.diff === 0 ? 'One way to do it' : `Closest possible (${sol.value})`}: <b style="color:var(--gold)">${esc(sol.expr)}</b></div>`;
  SFX.good();
  setView((p) => { const r = rows.find((x) => x.pid === p.pid); return r && r.ok ? { screen: 'wait', title: r.diff === 0 ? '🎯 Spot on!' : `${r.value}: ${r.diff} away`, msg: `${ptsFor(r.diff)} points` } : { screen: 'wait', title: '❌ No score', msg: r ? r.err : '' }; });
  await autoNext('Next round ▶');
}

async function cdConundrum() {
  const word = freshPick('conundrum', window.QUESTIONS.conundrums.map((w) => String(w).toUpperCase()).filter((w) => /^[A-Z]{9}$/.test(w)), 1)[0];
  if (!word) return;
  let scr; do { scr = shuffle(word.split('')).join(''); } while (scr === word);
  stage.innerHTML = `<div class="cd"><div class="title">Countdown Conundrum</div><div id="cdt">${tilesHTML(scr.split(''), 9)}</div>
    <div style="width:min(70vw,46em)">${timerHTML()}</div><div class="banner" id="banner">Buzz when you've unscrambled it!</div></div>`;
  setView(() => ({ screen: 'wait', title: 'Conundrum', msg: 'Get ready to buzz…' }));
  await sleep(2000);
  const TOTAL = 30, locked = new Set(); let remaining = TOTAL, winner = null;
  while (remaining > 0.5) {
    const elig = connectedPids().filter((pid) => !locked.has(sideOf(pid)?.id));
    if (!elig.length) break;
    const t0 = performance.now();
    const pid = await waitBuzz({ seconds: remaining, total: TOTAL, eligible: elig, skipLabel: 'Reveal answer' });
    remaining -= (performance.now() - t0) / 1000;
    if (!pid) break;
    banner(`✋ <span class="y">${pname(pid)}</span> buzzed!`);
    const a = await askText(pid, { prompt: 'Unscramble it!', seconds: 15, maxLen: 9, upper: true, letters: scr.split('') });
    if (String(a || '').toUpperCase().replace(/[^A-Z]/g, '') === word) { winner = pid; break; }
    SFX.bad(); banner(`❌ ${pname(pid)}: “${esc(a || 'no answer')}”`);
    const s = sideOf(pid); if (s) locked.add(s.id);
    await sleep(1500);
  }
  $('#cdt').innerHTML = tilesHTML(word.split(''), 9);
  if (winner) { const s = sideOf(winner); if (s) awardSide(s.id, 150); SFX.good(); banner(`🎉 <span class="g">${pname(winner)}</span> got it: <span class="y">${word}</span> (+150)`); }
  else { SFX.bad(); banner(`It was <span class="y">${word}</span>`); }
  setView((p) => (p.pid === winner ? { screen: 'wait', title: '🎉 Correct! +150', msg: word } : { screen: 'wait', title: `It was ${word}`, msg: '' }));
  await waitControl([{ id: 'next', label: 'See results ▶' }]);
}

GAMES.countdown = async function () {
  await cdLetters(1);
  await cdNumbers();
  await cdLetters(2);
  await cdNumbers();
  await cdConundrum();
};

/* ---------------- shared helpers for the new games ---------------- */
function matchEntry(guess, entries) {
  const g = normAns(guess); if (!g) return -1;
  const exact = entries.findIndex((e) => [e.a, ...(e.alt || [])].some((k) => normAns(k) === g));
  if (exact >= 0) return exact;
  let best = -1;
  entries.forEach((e, i) => {
    if (best >= 0) return;
    const keys = [e.a, ...(e.alt || [])];
    if (fuzzyMatch(guess, keys)) { best = i; return; }
    for (const k of keys) { const t = normAns(k); if (t.length >= 4 && (g.includes(t) || (g.length >= 4 && t.includes(g)))) { best = i; return; } }
  });
  return best;
}
const money = (v) => '£' + (v >= 100 ? Math.round(v).toLocaleString('en-GB') : v.toFixed(2));

/* ---------------- THE PRICE IS RIGHT ---------------- */
GAMES.price = async function () {
  const items = freshPick('price', window.QUESTIONS.price, 8);
  for (let n = 0; n < items.length; n++) {
    const it = items[n];
    stage.innerHTML = `<div class="cd">
      <div class="subtitle" style="margin:0">Item ${n + 1} of ${items.length}</div>
      <div style="font-size:7em;line-height:1" class="pop">${esc(it.emoji)}</div>
      <div class="title">${esc(it.name)}</div><div class="subtitle" style="margin:0">${esc(it.desc || '')}</div>
      <div id="pr"></div>
      <div style="width:min(70vw,46em)" id="cdtimer">${timerHTML()}</div><div class="locked" id="locked"></div><div class="results" id="cdres"></div></div>`;
    setView(() => ({ screen: 'wait', title: `${it.emoji} ${it.name}`, msg: 'Get your guess ready…' }));
    await sleep(1500);
    const elig = connectedPids();
    lockedChips(elig, null);
    const answers = await collect({
      seconds: 25, eligible: elig, lockedMsg: 'Guess locked in',
      view: () => ({ screen: 'text', title: `${it.emoji} ${it.name}: how much?`, maxLen: 10, numeric: true, placeholder: '£' }),
      onAnswer: (p, a) => lockedChips(elig, a),
    });
    $('#locked').innerHTML = ''; $('#cdtimer').innerHTML = ''; $('.cd').classList.add('done');
    const price = it.price;
    const rows = elig.map((pid) => {
      const v = parseFloat(String(answers.get(pid)?.value ?? '').replace(/[£,\s]/g, ''));
      return { pid, v: isFinite(v) && v >= 0 ? v : null };
    });
    const under = rows.filter((r) => r.v !== null && r.v <= price + 0.001);
    const bestUnder = under.length ? Math.max(...under.map((r) => r.v)) : null;
    for (const r of rows) {
      r.pts = 0;
      if (r.v === null) { r.note = 'no guess'; continue; }
      const exact = Math.abs(r.v - price) < Math.max(0.01, price * 0.005);
      if (r.v > price + 0.001) r.note = 'over';
      else r.note = exact ? 'spot on!' : money(price - r.v) + ' under';
      if (bestUnder !== null && r.v === bestUnder) r.pts = 100 + (exact ? 100 : 0);
      else if (r.v <= price && r.v >= price * 0.9) r.pts = 40;
      if (r.pts) awardEach(r.pid, r.pts);
    }
    rows.sort((a, b) => (b.pts - a.pts) || ((a.v ?? 1e9) - (b.v ?? 1e9)));
    $('#pr').innerHTML = `<div class="target pop">${money(price)}</div>`;
    $('#cdres').innerHTML = rows.map((r) => `<div class="res ${r.pts ? '' : 'bad'} pop"><div>${pname(r.pid)}</div><div><span class="w">${r.v === null ? '-' : money(r.v)}</span><span class="why">${esc(r.note)}</span></div><div class="s">${r.pts} pts</div></div>`).join('')
      + (bestUnder === null ? '<div class="subtitle">Everyone went over! No winner.</div>' : '');
    if (bestUnder !== null) SFX.good(); else SFX.bad();
    setView((p) => { const r = rows.find((x) => x.pid === p.pid); return { screen: 'wait', title: r && r.pts >= 100 ? `🏆 Closest! +${r.pts}` : r && r.pts ? `+${r.pts}` : r && r.note === 'over' ? '❌ You went over' : 'No points', msg: `Actual price: ${money(price)}` }; });
    await autoNext(n < items.length - 1 ? 'Next item ▶' : 'See results ▶');
  }
};

/* ---------------- POINTLESS ---------------- */
GAMES.pointless = async function () {
  const qs = freshPick('pointless', window.QUESTIONS.pointless, 5);
  for (let n = 0; n < qs.length; n++) {
    const q = qs[n];
    stage.innerHTML = `<div class="cd">
      <div class="subtitle" style="margin:0">Question ${n + 1} of ${qs.length} · the LOWER the score, the better</div>
      <div class="qbox pop" style="max-width:40em">${esc(q.q)}</div>
      <div style="width:min(70vw,46em)" id="cdtimer">${timerHTML()}</div><div class="locked" id="locked"></div><div class="ptl" id="ptl"></div><div id="pex" class="subtitle"></div></div>`;
    setView(() => ({ screen: 'wait', title: 'Pointless', msg: 'Think of an answer nobody else will…' }));
    await sleep(1500);
    const elig = connectedPids();
    lockedChips(elig, null);
    const answers = await collect({
      seconds: 30, eligible: elig, lockedMsg: 'Answer locked in',
      view: () => ({ screen: 'text', title: q.q, maxLen: 30, placeholder: 'An obscure answer' }),
      onAnswer: (p, a) => lockedChips(elig, a),
    });
    $('#locked').innerHTML = ''; $('#cdtimer').innerHTML = '';
    const rows = elig.map((pid) => {
      const raw = String(answers.get(pid)?.value || '').trim();
      const i = raw ? matchEntry(raw, q.answers) : -1;
      const e = i >= 0 ? q.answers[i] : null;
      const score = e ? e.n : 100;
      const pts = e ? (e.n === 0 ? 150 : 100 - e.n) : 0;
      return { pid, raw, e, score, pts };
    }).sort((a, b) => a.score - b.score);
    $('#ptl').innerHTML = rows.map((r, i) => `<div class="prow2"><div class="pn">${pname(r.pid)}</div><div class="pa">${r.e ? esc(r.e.a) : `<s>${esc(r.raw || 'no answer')}</s>`}</div>
      <div class="pbar"><div id="pb${i}" style="height:100%"></div></div><div class="ps" id="ps${i}">100</div></div>`).join('');
    await sleep(400);
    // count down each score, like the show's column
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i], bar = $('#pb' + i), num = $('#ps' + i);
      if (!bar) continue;
      bar.style.transition = 'height 1.4s linear'; bar.style.height = r.score + '%';
      const t0 = performance.now();
      await pend((done) => { const iv = setInterval(() => { const f = Math.min(1, (performance.now() - t0) / 1400); num.textContent = Math.round(100 - (100 - r.score) * f); if (f >= 1) { clearInterval(iv); done(); } }, 50); return () => clearInterval(iv); });
      num.textContent = r.e ? (r.score === 0 ? 'POINTLESS!' : r.score) : '✕';
      if (r.e && r.score === 0) SFX.good(); else if (!r.e) SFX.bad(); else SFX.reveal();
      if (r.pts) awardEach(r.pid, r.pts);
      await sleep(300);
    }
    const pointless = q.answers.filter((e) => e.n <= 1).map((e) => e.a);
    logQ(q.q, 'Rarest: ' + q.answers.slice().sort((x, y) => x.n - y.n).slice(0, 3).map((e) => e.a).join(', '), elig, (pid) => { const r = rows.find((x) => x.pid === pid); return { ok: !!(r && r.e), yours: (r && r.raw) || 'No answer' }; });
    $('#pex').innerHTML = pointless.length ? `Pointless (or nearly) answers: <b style="color:var(--gold)">${pointless.slice(0, 8).map(esc).join(', ')}</b>` : '';
    setView((p) => { const r = rows.find((x) => x.pid === p.pid); return !r ? { screen: 'wait', title: '👀 Watch the TV' } : r.e ? { screen: 'wait', title: r.score === 0 ? '🎯 POINTLESS! +150' : `Score ${r.score}: +${r.pts}`, msg: r.e.a } : { screen: 'wait', title: '❌ Not a valid answer', msg: 'Scores 100 and no points' }; });
    await autoNext(n < qs.length - 1 ? 'Next question ▶' : 'See results ▶');
  }
};

/* ---------------- THE 1% CLUB ---------------- */
GAMES.onepct = async function () {
  const levels = [...new Set(window.QUESTIONS.onepct.map((q) => q.pct))].sort((a, b) => b - a).filter((l) => !HARD() || l <= 70);
  const qs = levels.map((l) => freshPick('pct' + l, window.QUESTIONS.onepct.filter((q) => q.pct === l), 1)[0]);
  const alive = new Set(connectedPids());
  for (let n = 0; n < qs.length; n++) {
    const q = qs[n], opts = shuffle(q.a), correct = opts.indexOf(q.a[0]);
    const elig = [...alive].filter((pid) => H.players.get(pid)?.connected);
    if (!elig.length) break;
    stage.innerHTML = `<div class="cd" style="justify-content:center">
      <div class="pctbadge pop">The ${q.pct}% question</div>
      <div class="subtitle" style="margin:0">${q.pct}% of people get this right · still in: ${elig.length}</div>
      <div class="qbox" style="max-width:44em">${esc(q.q)}</div>
      <div class="opts" style="width:min(100%,50em)">${opts.map((t, k) => `<div class="opt" id="opt${k}"><span class="L">${'ABCD'[k]}:</span> ${esc(t)}<span class="who"></span></div>`).join('')}</div>
      <div style="width:min(70vw,50em)">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    lockedChips(elig, null);
    setView((p) => (alive.has(p.pid) ? { screen: 'wait', title: `The ${q.pct}% question`, msg: 'Read it on the TV…' } : { screen: 'wait', title: "You're out", msg: 'Watch and see who makes the 1% Club!' }));
    await sleep(2500);
    const secs = hardT(q.pct <= 10 ? 45 : 30, 0.75);
    const answers = await collect({
      seconds: secs, eligible: elig,
      view: () => ({ screen: 'choice', title: `The ${q.pct}% question`, options: opts.map((t, k) => ({ L: 'ABCD'[k], text: t })) }),
      onAnswer: (p, a) => lockedChips(elig, a),
    });
    banner('<span class="y">Answers locked…</span>'); await sleep(1500);
    for (const [pid, a] of answers) { const who = $(`#opt${a.value} .who`), p = H.players.get(pid); if (who && p) who.insertAdjacentHTML('beforeend', `<span style="background:${p.color}"></span>`); }
    opts.forEach((_, k) => $(`#opt${k}`).classList.add(k === correct ? 'correct' : 'wrong'));
    logQ(q.q, opts[correct], elig, (pid) => { const x = answers.get(pid); return { ok: !!x && !x.pass && x.value === correct, pass: !!(x && x.pass), yours: !x ? 'No answer' : x.pass ? 'Passed' : opts[x.value] }; });
    const out = [];
    for (const pid of elig) {
      if (answers.get(pid)?.value === correct) awardEach(pid, 110 - q.pct);
      else { alive.delete(pid); out.push(pid); }
    }
    const stillIn = elig.filter((pid) => alive.has(pid));
    if (out.length) SFX.bad(); else SFX.good();
    banner(`${stillIn.length ? `<span class="g">✅ Still in: ${stillIn.map(pname).join(', ')}</span>` : '<span class="r">Everyone is out!</span>'}${out.length ? ` &nbsp; <span class="r">❌ Out: ${out.map(pname).join(', ')}</span>` : ''}`);
    setView((p) => (stillIn.includes(p.pid) ? { screen: 'wait', title: '✅ Still in!', msg: `+${110 - q.pct} points` } : out.includes(p.pid) ? { screen: 'wait', title: "❌ You're out", msg: `The answer was ${'ABCD'[correct]}: ${opts[correct]}` } : { screen: 'wait', title: "You're out", msg: 'Watch the TV' }));
    const last = n === qs.length - 1 || !stillIn.length;
    await autoNext(last ? 'Finish ▶' : `Next: the ${qs[n + 1].pct}% question ▶`);
    if (!stillIn.length) break;
  }
  const club = [...alive].filter((pid) => H.players.has(pid));
  if (club.length) {
    club.forEach((pid) => awardEach(pid, 150));
    stage.innerHTML = `<div class="center"><div class="pctbadge pop">Welcome to the 1% Club</div><div class="title">${club.map(pname).join(', ')}</div><div class="subtitle">+150 bonus points each</div></div>`;
    SFX.good();
    setView((p) => (club.includes(p.pid) ? { screen: 'wait', title: "🧠 You're in the 1% Club!", msg: '+150 bonus' } : { screen: 'wait', title: '👀 Watch the TV' }));
    await autoNext('See results ▶');
  }
};

/* ---------------- CONNECT 4 ---------------- */
function c4Win(b, r, c, who) {
  const R = b.length, C = b[0].length;
  for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
    const cells = [[r, c]];
    for (const s of [1, -1]) {
      let rr = r + dr * s, cc = c + dc * s;
      while (rr >= 0 && rr < R && cc >= 0 && cc < C && b[rr][cc] === who) { cells.push([rr, cc]); rr += dr * s; cc += dc * s; }
    }
    if (cells.length >= 4) return cells;
  }
  return null;
}
const C4_COLORS = ['#C9A84C', '#E8ECF3'];
const C4_NAMES = ['Gold', 'White'];
function pickColumn(side, full, seconds, discIdx) {
  return pend((done) => {
    H.viewFn = (p) => (side.members.includes(p.pid)
      ? { screen: 'cols', title: 'Your turn: pick a column', full, color: C4_COLORS[discIdx], colorName: C4_NAMES[discIdx] }
      : { screen: 'wait', title: `${side.name}'s turn`, msg: 'Watch the TV' });
    refreshPhones();
    H.inputHandler = (p, d) => { const v = +d.value; if (d.kind === 'answer' && side.members.includes(p.pid) && v >= 0 && v < full.length && !full[v]) done(v); };
    const stop = runTimer(seconds, () => done(null));
    return () => { stop(); H.inputHandler = null; };
  });
}
async function c4Match(S, m, M) {
  const R = 6, C = 7, b = Array.from({ length: R }, () => Array(C).fill(null));
  let turn = rand(2);
  stage.innerHTML = `<div class="cd">
    <div class="subtitle" style="margin:0">Match ${m} of ${M}</div>
    <div class="title" style="font-size:1.8em"><span style="color:${C4_COLORS[0]}">● ${esc(S[0].name)}</span> &nbsp;vs&nbsp; <span style="color:${C4_COLORS[1]}">● ${esc(S[1].name)}</span></div>
    <div class="c4" id="c4"></div><div style="width:min(60vw,36em)">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
  const draw = (win) => {
    const ws = new Set((win || []).map(([r, c]) => r + ',' + c));
    $('#c4').innerHTML = b.map((row, r) => row.map((v, c) => `<div class="c4cell"><div class="disc ${v === null ? '' : 'on'} ${ws.has(r + ',' + c) ? 'win' : ''}" style="${v === null ? '' : 'background:' + C4_COLORS[v]}"></div></div>`).join('')).join('');
  };
  draw();
  for (let move = 0; move < R * C; move++) {
    const side = S[turn];
    banner(`<span style="color:${C4_COLORS[turn]}">●</span> ${esc(side.name)}'s turn`);
    const full = b[0].map((x) => x !== null);
    let col = await pickColumn(side, full, 30, turn);
    if (col === null) { const open = full.map((f, i) => (f ? -1 : i)).filter((i) => i >= 0); col = open[rand(open.length)]; }
    let r = R - 1; while (b[r][col] !== null) r--;
    b[r][col] = turn; SFX.reveal(); draw();
    const w = c4Win(b, r, col, turn);
    if (w) {
      draw(w); SFX.good();
      banner(`🎉 <span class="y">${esc(side.name)}</span> wins! (+200)`);
      setView((p) => (side.members.includes(p.pid) ? { screen: 'wait', title: '🎉 You won!', msg: '+200' } : { screen: 'wait', title: `${side.name} won`, msg: '' }));
      await waitControl([{ id: 'next', label: m < M ? 'Next match ▶' : 'See results ▶' }]);
      return side;
    }
    turn = 1 - turn;
  }
  banner("It's a draw! (+100 each)");
  setView(() => ({ screen: 'wait', title: "It's a draw", msg: '' }));
  await waitControl([{ id: 'next', label: m < M ? 'Next match ▶' : 'See results ▶' }]);
  return null;
}
GAMES.connect4 = async function () {
  const queue = sides().filter((s) => s.members.some((pid) => H.players.get(pid)?.connected));
  if (queue.length < 2) {
    stageMsg('Connect 4 needs at least 2 players (or 2 teams)', 'Get someone else to join, then try again.');
    await waitControl([{ id: 'next', label: 'Back ▶' }]);
    return;
  }
  const M = queue.length - 1;
  let champ = queue.shift();
  for (let m = 1; m <= M; m++) {
    const chall = queue.shift();
    const S = rand(2) ? [champ, chall] : [chall, champ];
    const res = await c4Match(S, m, M);
    if (!res) { awardSide(champ.id, 100); awardSide(chall.id, 100); queue.push(chall); }
    else { awardSide(res.id, 200); const loser = res === champ ? chall : champ; champ = res; queue.push(loser); }
  }
};

/* ---------------- BOARD GAMES (shared) ---------------- */
async function kingOfHill(title, matchFn) {
  const queue = sides().filter((s) => s.members.some((pid) => H.players.get(pid)?.connected));
  if (queue.length < 2) {
    stageMsg(`${title} needs at least 2 players (or 2 teams)`, 'Get someone else to join, then try again.');
    await waitControl([{ id: 'next', label: 'Back ▶' }]);
    return;
  }
  const M = queue.length - 1;
  let champ = queue.shift();
  for (let m = 1; m <= M; m++) {
    const chall = queue.shift();
    const S = rand(2) ? [champ, chall] : [chall, champ];
    const res = await matchFn(S, m, M);
    if (!res) { awardSide(champ.id, 100); awardSide(chall.id, 100); queue.push(chall); }
    else { awardSide(res.id, 200); const loser = res === champ ? chall : champ; champ = res; queue.push(loser); }
  }
}
// One turn on a tap-the-board phone screen. view(sel) -> phone view for the side; tap(i, sel) -> {sel} to reselect, {done: value} to finish, or null to ignore.
function boardTurn(side, seconds, view, tap) {
  return pend((done) => {
    let sel = null;
    H.viewFn = (p) => (side.members.includes(p.pid) ? view(sel) : { screen: 'wait', title: `${side.name}'s turn`, msg: 'Watch the TV' });
    refreshPhones();
    H.inputHandler = (p, d) => {
      if (!side.members.includes(p.pid) || d.kind !== 'answer') return;
      const r = tap(+d.value, sel);
      if (!r) return;
      if ('done' in r) done(r.done);
      else { sel = r.sel; refreshPhones(); }
    };
    const stop = runTimer(seconds, () => done(null));
    return () => { stop(); H.inputHandler = null; };
  });
}
async function matchEnd(S, winIdx, m, M, why) {
  if (winIdx === null) {
    banner(`It's a draw${why ? ' · ' + why : ''}! (+100 each)`);
    setView(() => ({ screen: 'wait', title: "It's a draw", msg: '+100 each' }));
  } else {
    const side = S[winIdx]; SFX.good();
    banner(`🎉 <span class="y">${esc(side.name)}</span> wins${why ? ' · ' + why : ''}! (+200)`);
    setView((p) => (side.members.includes(p.pid) ? { screen: 'wait', title: '🎉 You won!', msg: '+200' } : { screen: 'wait', title: `${side.name} won`, msg: '' }));
  }
  await waitControl([{ id: 'next', label: m < M ? 'Next match ▶' : 'See results ▶' }]);
  return winIdx === null ? null : S[winIdx];
}

/* ---------------- TIC-TAC-TOE ---------------- */
const TTT_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
async function tttMatch(S, m, M) {
  const wins = [0, 0]; const GAMES_N = 3;
  for (let g = 0; g < GAMES_N; g++) {
    const b = Array(9).fill(null);
    const xSide = g % 2; // who plays X this game (X goes first)
    const mark = (i) => (i === xSide ? 'X' : 'O');
    stage.innerHTML = `<div class="cd">
      <div class="subtitle" style="margin:0">Match ${m} of ${M} · Game ${g + 1} of ${GAMES_N}</div>
      <div class="title" style="font-size:1.6em"><span class="tx">${mark(0)}</span> ${esc(S[0].name)} <b>${wins[0]}</b> &nbsp;–&nbsp; <b>${wins[1]}</b> ${esc(S[1].name)} <span class="to">${mark(1)}</span></div>
      <div class="ttt" id="ttt"></div><div style="width:min(60vw,36em)">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
    const draw = (line) => { const ws = new Set(line || []); $('#ttt').innerHTML = b.map((v, i) => `<div class="tc ${v === null ? '' : (v === xSide ? 'tx' : 'to') + ' pop'} ${ws.has(i) ? 'win' : ''}">${v === null ? '' : mark(v)}</div>`).join(''); };
    draw();
    let turn = xSide, line = null, winner = null;
    for (let mv = 0; mv < 9; mv++) {
      const side = S[turn];
      banner(`<b>${mark(turn)}</b> · ${esc(side.name)}'s turn`);
      let i = await boardTurn(side, 20,
        () => ({ screen: 'board', title: `Your turn · you are ${mark(turn)}`, cols: 3, big: true, cells: b.map((v, k) => ({ i: k, t: v === null ? '' : mark(v), c: v === null ? '' : (v === xSide ? 'tx' : 'to'), en: v === null })) }),
        (k) => (k >= 0 && k < 9 && b[k] === null ? { done: k } : null));
      if (i === null) { const open = b.map((v, k) => (v === null ? k : -1)).filter((k) => k >= 0); i = open[rand(open.length)]; }
      b[i] = turn; SFX.reveal();
      line = TTT_LINES.find((L) => L.every((k) => b[k] === turn));
      draw(line);
      if (line) { winner = turn; break; }
      turn = 1 - turn;
    }
    if (winner !== null) { wins[winner]++; SFX.good(); banner(`<span class="y">${esc(S[winner].name)}</span> takes game ${g + 1}!`); }
    else banner(`Game ${g + 1} is a draw`);
    setView(() => ({ screen: 'wait', title: winner === null ? 'Draw' : `${S[winner].name} won that game`, msg: `${S[0].name} ${wins[0]} – ${wins[1]} ${S[1].name}` }));
    await sleep(2500);
  }
  stage.querySelector('.title').innerHTML = `${esc(S[0].name)} <b>${wins[0]}</b> &nbsp;–&nbsp; <b>${wins[1]}</b> ${esc(S[1].name)}`;
  return matchEnd(S, wins[0] === wins[1] ? null : wins[0] > wins[1] ? 0 : 1, m, M, `${Math.max(...wins)}–${Math.min(...wins)}`);
}
GAMES.tictactoe = () => kingOfHill('Tic-Tac-Toe', tttMatch);

/* ---------------- CHECKERS (English draughts) ---------------- */
const CK_COLORS = ['#C9A84C', '#E8ECF3'];
const CK_NAMES = ['Gold', 'White'];
function ckDirs(p) { return p.k ? [[-1, -1], [-1, 1], [1, -1], [1, 1]] : p.s === 0 ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]]; }
const ckIn = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
function ckJumps(b, r, c) {
  const p = b[r][c], out = [];
  for (const [dr, dc] of ckDirs(p)) {
    const mr = r + dr, mc = c + dc, lr = r + 2 * dr, lc = c + 2 * dc;
    if (ckIn(lr, lc) && b[mr][mc] && b[mr][mc].s !== p.s && !b[lr][lc]) out.push({ to: [lr, lc], cap: [mr, mc] });
  }
  return out;
}
function ckSteps(b, r, c) {
  const p = b[r][c], out = [];
  for (const [dr, dc] of ckDirs(p)) { const nr = r + dr, nc = c + dc; if (ckIn(nr, nc) && !b[nr][nc]) out.push({ to: [nr, nc] }); }
  return out;
}
// Map "r,c" -> list of moves for that piece, respecting forced capture and multi-jump continuation.
function ckLegal(b, s, cont) {
  const res = new Map();
  if (cont) { const j = ckJumps(b, cont[0], cont[1]); if (j.length) res.set(cont.join(','), j); return res; }
  let any = false;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (b[r][c] && b[r][c].s === s) { const j = ckJumps(b, r, c); if (j.length) { any = true; res.set(r + ',' + c, j); } }
  if (any) return res;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (b[r][c] && b[r][c].s === s) { const st = ckSteps(b, r, c); if (st.length) res.set(r + ',' + c, st); }
  return res;
}
async function ckMatch(S, m, M) {
  const b = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => ((r + c) % 2 === 1 && r < 3 ? { s: 1, k: false } : (r + c) % 2 === 1 && r > 4 ? { s: 0, k: false } : null)));
  stage.innerHTML = `<div class="cd">
    <div class="subtitle" style="margin:0">Match ${m} of ${M} · captures are compulsory</div>
    <div class="title" style="font-size:1.6em"><span style="color:${CK_COLORS[0]}">● ${esc(S[0].name)}</span> <b id="ck0">12</b> &nbsp;vs&nbsp; <b id="ck1">12</b> <span style="color:${CK_COLORS[1]}">● ${esc(S[1].name)}</span></div>
    <div class="ck" id="ck"></div><div style="width:min(60vw,36em)">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
  let last = [];
  const count = (s) => b.flat().filter((p) => p && p.s === s).length;
  const draw = () => {
    const hl = new Set(last.map((x) => x.join(',')));
    $('#ck').innerHTML = b.map((row, r) => row.map((p, c) => `<div class="ckc ${(r + c) % 2 ? 'dk' : ''} ${hl.has(r + ',' + c) ? 'lastmv' : ''}">${p ? `<div class="ckp ${p.k ? 'king' : ''}" style="background:${CK_COLORS[p.s]}">${p.k ? '♛' : ''}</div>` : ''}</div>`).join('')).join('');
    $('#ck0').textContent = count(0); $('#ck1').textContent = count(1);
  };
  draw();
  let turn = 0, quiet = 0;
  const QUIET_MAX = 60, MAX_TURNS = 240;
  for (let t = 0; t < MAX_TURNS; t++) {
    const side = S[turn];
    let cont = null, captured = false;
    const startLegal = ckLegal(b, turn, null);
    if (!startLegal.size) { draw(); return matchEnd(S, 1 - turn, m, M, count(turn) ? `${side.name} can't move` : 'all pieces taken'); }
    // a turn can be several jumps by one piece
    for (;;) {
      const legal = ckLegal(b, turn, cont);
      if (!legal.size) break;
      banner(`<span style="color:${CK_COLORS[turn]}">●</span> ${esc(side.name)}'s turn${cont ? ' · keep jumping!' : [...legal.values()][0][0].cap ? ' · you must capture' : ''}`);
      const flip = turn === 1;
      const view = (sel) => {
        const dest = new Map(sel ? (legal.get(sel) || []).map((mv) => [mv.to.join(','), mv]) : []);
        const cells = [];
        for (let rr = 0; rr < 8; rr++) for (let cc = 0; cc < 8; cc++) {
          const r = flip ? 7 - rr : rr, c = flip ? 7 - cc : cc, k = r + ',' + c, p = b[r][c];
          const cl = [(r + c) % 2 ? 'dk' : 'lt'];
          if (p) cl.push(p.s === 0 ? 'pg' : 'pw', p.k ? 'pk' : '');
          if (sel === k) cl.push('sel');
          if (dest.has(k)) cl.push('dest');
          else if (legal.has(k)) cl.push('can');
          cells.push({ i: r * 8 + c, t: p && p.k ? '♛' : '', c: cl.join(' '), en: legal.has(k) || dest.has(k) });
        }
        return { screen: 'board', title: sel ? 'Now tap where to move' : cont ? 'Keep jumping!' : 'Your turn: tap a piece', cols: 8, cells, msg: `You are ● ${CK_NAMES[turn]}${legal.size && [...legal.values()][0][0].cap ? ' · you must capture' : ''}` };
      };
      let mv = await boardTurn(side, 20, view, (i, sel) => {
        const k = Math.floor(i / 8) + ',' + (i % 8);
        if (legal.has(k)) { const ms = legal.get(k); return ms.length === 1 && cont ? { done: { from: k, mv: ms[0] } } : { sel: k }; }
        if (sel) { const mvv = (legal.get(sel) || []).find((x) => x.to.join(',') === k); if (mvv) return { done: { from: sel, mv: mvv } }; }
        return null;
      });
      if (mv === null) { const keys = [...legal.keys()], from = keys[rand(keys.length)], ms = legal.get(from); mv = { from, mv: ms[rand(ms.length)] }; }
      const [fr, fc] = mv.from.split(',').map(Number), [tr, tc] = mv.mv.to;
      const p = b[fr][fc]; b[fr][fc] = null; b[tr][tc] = p;
      last = [[fr, fc], [tr, tc]];
      let crowned = false;
      if (!p.k && ((p.s === 0 && tr === 0) || (p.s === 1 && tr === 7))) { p.k = true; crowned = true; }
      if (mv.mv.cap) { b[mv.mv.cap[0]][mv.mv.cap[1]] = null; captured = true; SFX.good(); } else SFX.reveal();
      draw();
      if (crowned) { banner(`♛ ${esc(side.name)} gets a king!`); await sleep(900); }
      if (!mv.mv.cap || crowned || !ckJumps(b, tr, tc).length) break;
      cont = [tr, tc];
    }
    quiet = captured ? 0 : quiet + 1;
    if (!count(1 - turn)) return matchEnd(S, turn, m, M, 'all pieces taken');
    if (quiet >= QUIET_MAX) break;
    turn = 1 - turn;
  }
  const a0 = count(0), a1 = count(1);
  return matchEnd(S, a0 === a1 ? null : a0 > a1 ? 0 : 1, m, M, `${quiet >= QUIET_MAX ? '30 moves each with no capture' : 'move limit reached'} · ${a0}–${a1} on pieces`);
}
GAMES.checkers = () => kingOfHill('Checkers', ckMatch);

/* ---------------- CASINO (shared) ---------------- */
const gbp = (p) => (p > 0 && p < 100 ? p + 'p' : '£' + (p % 100 ? (p / 100).toFixed(2) : String(p / 100)));
const CHIPS = [20, 100, 500, 2000, 10000];
const MAX_STAKE = 50000;
// Everyone acts at once until they're done or time runs out. input(p, value) returns true if something changed.
function casinoPhase({ secs, elig, view, input, isDone, onChange }) {
  return pend((done) => {
    H.viewFn = (p) => (elig.includes(p.pid) ? view(p) : { screen: 'wait', title: '👀 Watch the TV', msg: 'Sitting this one out' });
    refreshPhones();
    const allDone = () => elig.filter((pid) => H.players.get(pid)?.connected).every(isDone);
    H.inputHandler = (p, d) => {
      if (!elig.includes(p.pid) || d.kind !== 'answer' || isDone(p.pid)) return;
      if (input(p, String(d.value))) { sendView(p); if (onChange) onChange(); }
      if (allDone()) done();
    };
    const stop = runTimer(secs, () => done());
    return () => { stop(); H.inputHandler = null; };
  });
}
function casinoTable(rows) {
  return `<div class="cas-table">${rows.map((r) => `<div class="cas-row ${r.cls || ''}"><span class="av" style="background:${r.color}">${esc(initials(r.name))}</span><b>${esc(r.name)}</b><span class="cas-mid">${r.mid || ''}</span><span class="cas-bal">${r.right || ''}</span></div>`).join('')}</div>`;
}
// £100 (start) = 10 pts; below that scales down to 0; every £1 of profit adds 1 pt.
const casinoPts = (bal, start) => (bal >= start ? 10 + Math.floor((bal - start) / 100) : Math.round((bal / start) * 10));
async function casinoFinish(title, bank, start) {
  const ps = playersSorted().filter((p) => bank[p.pid] !== undefined).sort((x, y) => bank[y.pid] - bank[x.pid]);
  stage.innerHTML = `<div class="cd"><div class="title">${esc(title)}: cashing out</div>
    ${casinoTable(ps.map((p) => { const d = bank[p.pid] - start; return { name: p.name, color: p.color, mid: `<span class="${d >= 0 ? 'g' : 'r'}">${d >= 0 ? '+' : '−'}${gbp(Math.abs(d))}</span> · ${casinoPts(bank[p.pid], start)} pts`, right: gbp(bank[p.pid]) }; }))}
    <div class="subtitle">Finishing on £100 is worth 10 points (less if you lost money). Every £1 of profit on top is worth 1 more point.</div></div>`;
  ps.forEach((p) => awardEach(p.pid, casinoPts(bank[p.pid], start)));
  setView((p) => (bank[p.pid] !== undefined ? { screen: 'wait', title: `You cashed out ${gbp(bank[p.pid])}`, msg: `${casinoPts(bank[p.pid], start)} points` } : { screen: 'wait', title: 'Cashing out', msg: '' }));
  await waitControl([{ id: 'next', label: 'See results ▶' }]);
}

/* ---------------- ROULETTE (European, single zero) ---------------- */
const RL_ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const RL_RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const rlColor = (n) => (n === 0 ? 'green' : RL_RED.has(n) ? 'red' : 'black');
const RL_OUTSIDE = [
  ['red', 'Red', 1, (n) => RL_RED.has(n)], ['black', 'Black', 1, (n) => n > 0 && !RL_RED.has(n)],
  ['odd', 'Odd', 1, (n) => n % 2 === 1], ['even', 'Even', 1, (n) => n > 0 && n % 2 === 0],
  ['low', '1–18', 1, (n) => n >= 1 && n <= 18], ['high', '19–36', 1, (n) => n >= 19],
  ['d1', '1st 12', 2, (n) => n >= 1 && n <= 12], ['d2', '2nd 12', 2, (n) => n >= 13 && n <= 24], ['d3', '3rd 12', 2, (n) => n >= 25],
  ['c1', 'Col 1', 2, (n) => n > 0 && n % 3 === 1], ['c2', 'Col 2', 2, (n) => n > 0 && n % 3 === 2], ['c3', 'Col 3', 2, (n) => n > 0 && n % 3 === 0],
];
// Inside-bet layout for the phone: 6 grid columns (edge, n, line, n, line, n) by rows (zero, line, then number/line rows).
const RL_INSIDE = (() => {
  const cells = [];
  const add = (row, col, nums, span) => cells.push({ row, col, nums: nums.slice().sort((x, y) => x - y), span });
  add(0, 1, [0], 5);
  add(1, 0, [0, 1, 2, 3]); add(1, 1, [0, 1]); add(1, 2, [0, 1, 2]); add(1, 3, [0, 2]); add(1, 4, [0, 2, 3]); add(1, 5, [0, 3]);
  for (let r = 0; r < 12; r++) {
    const a1 = 3 * r + 1, R = 2 + 2 * r;
    add(R, 0, [a1, a1 + 1, a1 + 2]); add(R, 1, [a1]); add(R, 2, [a1, a1 + 1]); add(R, 3, [a1 + 1]); add(R, 4, [a1 + 1, a1 + 2]); add(R, 5, [a1 + 2]);
    if (r < 11) { add(R + 1, 0, [a1, a1 + 1, a1 + 2, a1 + 3, a1 + 4, a1 + 5]); add(R + 1, 1, [a1, a1 + 3]); add(R + 1, 2, [a1, a1 + 1, a1 + 3, a1 + 4]); add(R + 1, 3, [a1 + 1, a1 + 4]); add(R + 1, 4, [a1 + 1, a1 + 2, a1 + 4, a1 + 5]); add(R + 1, 5, [a1 + 2, a1 + 5]); }
  }
  cells.forEach((c) => { c.key = 'x:' + c.nums.join('-'); });
  return cells;
})();
const RL_INSIDE_PAY = { 1: 35, 2: 17, 3: 11, 4: 8, 6: 5 };
const RL_INSIDE_KEYS = new Set(RL_INSIDE.map((c) => c.key));
function rlLabel(k) {
  if (!k.startsWith('x:')) { const o = RL_OUTSIDE.find((x) => x[0] === k); return o ? o[1] : k; }
  const ns = k.slice(2).split('-').map(Number), L = ns.length;
  if (L === 1) return String(ns[0]);
  if (L === 2) return `Split ${ns.join('/')}`;
  if (L === 3) return ns[0] === 0 ? `Trio ${ns.join('/')}` : `Street ${ns[0]}–${ns[2]}`;
  if (L === 4) return ns[0] === 0 ? 'First four' : `Corner ${ns.join('/')}`;
  return `Six line ${ns[0]}–${ns[5]}`;
}
const rlValidKey = (k) => RL_INSIDE_KEYS.has(k) || RL_OUTSIDE.some((o) => o[0] === k);
function rlPayout(key, n) {
  if (key.startsWith('x:')) { const ns = key.slice(2).split('-').map(Number); return ns.includes(n) ? RL_INSIDE_PAY[ns.length] : -1; }
  const o = RL_OUTSIDE.find((x) => x[0] === key);
  return o && o[3](n) ? o[2] : -1;
}
function rlWheelSVG() {
  const A = 360 / 37, R = 100, r0 = 62;
  const pt = (ang, rad) => [Math.sin((ang * Math.PI) / 180) * rad, -Math.cos((ang * Math.PI) / 180) * rad];
  const segs = RL_ORDER.map((n, i) => {
    const a0 = i * A, a1 = a0 + A, [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), [x2, y2] = pt(a1, r0), [x3, y3] = pt(a0, r0);
    const fill = n === 0 ? '#1F6B66' : RL_RED.has(n) ? '#9B2335' : '#0F1A33';
    const [tx, ty] = pt(a0 + A / 2, 86);
    return `<path d="M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 0 0 ${x3},${y3} Z" fill="${fill}" stroke="#C9A84C" stroke-width=".6"/>
      <text x="${tx}" y="${ty}" transform="rotate(${a0 + A / 2} ${tx} ${ty})" text-anchor="middle" dominant-baseline="middle" fill="#E8ECF3" font-size="8.5" font-weight="700">${n}</text>`;
  }).join('');
  return `<div class="rl-wheelwrap"><svg viewBox="-104 -112 208 216" class="rl-svg"><polygon points="0,-102 -6,-112 6,-112" fill="#C9A84C"/>
    <g id="rlWheel">${segs}<circle r="${r0}" fill="#1E2761" stroke="#C9A84C" stroke-width="1"/><circle r="22" fill="#2E4C8C" stroke="#C9A84C"/></g></svg>
    <div class="rl-result" id="rlResult"></div></div>`;
}
GAMES.roulette = async function () {
  const START = 10000, SPINS = 10;
  const bank = {}, last = {};
  const hist = [];
  let spin = 0, rot = 0;
  for (; spin < SPINS; spin++) {
    const elig = connectedPids().filter((pid) => { if (bank[pid] === undefined) bank[pid] = START; return bank[pid] >= 20; });
    if (!elig.length) { stageMsg('Everyone is out of money!', 'The house always wins…'); await sleep(2500); break; }
    const bets = {}, chip = {}, done = new Set(), note = {};
    elig.forEach((pid) => { bets[pid] = {}; chip[pid] = 100; });
    const staked = (pid) => Object.values(bets[pid]).reduce((x, y) => x + y, 0);
    const histHTML = () => hist.slice(-12).map((n) => `<span class="rl-h ${rlColor(n)}">${n}</span>`).join('');
    stage.innerHTML = `<div class="cd rl"><div class="subtitle" style="margin:0">Spin ${spin + 1} of ${SPINS} · place your bets on your phone</div>
      <div class="rl-top">${rlWheelSVG()}<div class="rl-side"><div class="rl-hist" id="rlHist">${histHTML() || '<span class="hint">No spins yet</span>'}</div><div id="rlTable"></div></div></div>
      <div style="width:min(70vw,40em)">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
    const wheel = $('#rlWheel'); wheel.style.transform = `rotate(${rot}deg)`;
    const drawTable = (resultFn) => {
      $('#rlTable').innerHTML = casinoTable(playersSorted().filter((p) => bank[p.pid] !== undefined).map((p) => {
        const st = bets[p.pid] ? staked(p.pid) : 0;
        if (resultFn) return { name: p.name, color: p.color, ...resultFn(p) };
        return { name: p.name, color: p.color, cls: done.has(p.pid) ? 'locked' : '', mid: bets[p.pid] ? (st ? `on the table ${gbp(st)}${done.has(p.pid) ? ' ✓' : ''}` : (done.has(p.pid) ? 'no bet ✓' : '<span class="hint">betting…</span>')) : '<span class="hint">out</span>', right: gbp(bank[p.pid] - st) };
      }));
    };
    drawTable();
    banner('🎰 Place your bets!');
    const view = (p) => {
      const pid = p.pid, st = staked(pid);
      return { screen: 'roulette', title: done.has(pid) ? 'Bets locked ✓' : 'Place your bets', bal: bank[pid] - st, staked: st, chip: chip[pid], chips: CHIPS, bets: bets[pid], note: note[pid] || '', canRepeat: !!last[pid] && !st, keepScroll: true };
    };
    await casinoPhase({
      secs: 45, elig, view, isDone: (pid) => done.has(pid), onChange: () => drawTable(),
      input: (p, v) => {
        const pid = p.pid; note[pid] = '';
        if (v.startsWith('chip:')) { const c = +v.slice(5); if (CHIPS.includes(c)) chip[pid] = c; return true; }
        if (v === 'clear') { bets[pid] = {}; return true; }
        if (v === 'done') { done.add(pid); return true; }
        if (v === 'double') {
          const st = staked(pid);
          if (!st) return true;
          if (st * 2 > MAX_STAKE) { note[pid] = `Can't double: that would be ${gbp(st * 2)}, over the £500 max stake`; return true; }
          if (st * 2 > bank[pid]) { note[pid] = `Can't double: you'd need ${gbp(st * 2)} but you have ${gbp(bank[pid])}`; return true; }
          for (const k of Object.keys(bets[pid])) bets[pid][k] *= 2;
          note[pid] = `⚡ Doubled! You now have ${gbp(st * 2)} on the table`;
          return true;
        }
        if (v === 'repeat') {
          const tot = Object.values(last[pid] || {}).reduce((x, y) => x + y, 0);
          if (tot > Math.min(bank[pid], MAX_STAKE)) { note[pid] = "You can't afford last spin's bets"; return true; }
          bets[pid] = { ...last[pid] }; return true;
        }
        if (v.startsWith('bet:') && rlValidKey(v.slice(4))) {
          const k = v.slice(4), st = staked(pid), c = chip[pid];
          if (st + c > MAX_STAKE) { note[pid] = 'Max stake is £500 per spin'; return true; }
          if (st + c > bank[pid]) { note[pid] = "You haven't got enough money for that chip"; return true; }
          bets[pid][k] = (bets[pid][k] || 0) + c; return true;
        }
        return false;
      },
    });
    elig.forEach((pid) => { done.add(pid); if (staked(pid)) last[pid] = { ...bets[pid] }; });
    // No more bets: spin
    { const tw = $('.rl .timerwrap'); if (tw) tw.style.visibility = 'hidden'; }
    banner('No more bets!'); setView(() => ({ screen: 'wait', title: '🎡 No more bets!', msg: 'Watch the wheel…' }));
    drawTable();
    const n = rand(37), idx = RL_ORDER.indexOf(n), A = 360 / 37;
    const target = -(idx * A + A / 2);
    rot += 360 * 6 + ((((target - rot) % 360) + 360) % 360);
    wheel.style.transition = 'transform 6s cubic-bezier(.12,.6,.12,1)';
    wheel.style.transform = `rotate(${rot}deg)`;
    SFX.reveal();
    await sleep(6300);
    hist.push(n);
    const col = rlColor(n);
    const res = $('#rlResult'); res.className = `rl-result pop ${col}`; res.textContent = n;
    $('#rlHist').innerHTML = histHTML();
    const out = {};
    elig.forEach((pid) => {
      let ret = 0, st = 0, wins = [];
      for (const [k, s] of Object.entries(bets[pid])) { st += s; const m = rlPayout(k, n); if (m >= 0) { ret += s * (m + 1); wins.push(`${rlLabel(k)} ${gbp(s)}→${gbp(s * (m + 1))}`); } }
      bank[pid] += ret - st;
      out[pid] = { st, net: ret - st, wins };
    });
    SFX.good();
    banner(`<span class="rl-h ${col}" style="font-size:1.1em">${n}</span> ${col === 'green' ? 'Zero!' : col === 'red' ? 'Red' : 'Black'}${n ? ` · ${n % 2 ? 'Odd' : 'Even'} · ${n <= 18 ? '1–18' : '19–36'}` : ''}`);
    drawTable((p) => {
      const o = out[p.pid];
      if (!o) return { mid: '<span class="hint">out</span>', right: gbp(bank[p.pid]) };
      return { mid: !o.st ? '<span class="hint">no bet</span>' : o.net > 0 ? `<span class="g">won ${gbp(o.net)}</span>` : o.net === 0 ? 'broke even' : `<span class="r">lost ${gbp(-o.net)}</span>`, right: gbp(bank[p.pid]) };
    });
    setView((p) => {
      const o = out[p.pid];
      if (!o) return { screen: 'wait', title: `It landed on ${n}`, msg: '' };
      const t = !o.st ? `${n} ${col}` : o.net > 0 ? `🎉 ${n} ${col}! You won ${gbp(o.net)}` : o.net === 0 ? `${n} ${col}: you broke even` : `${n} ${col}: you lost ${gbp(-o.net)}`;
      return { screen: 'wait', title: t, msg: `${o.wins.length ? 'Winning bets: ' + o.wins.join(', ') + ' · ' : ''}Balance ${gbp(bank[p.pid])}` };
    });
    if (spin < SPINS - 1) {
      const c = await waitControl([{ id: 'next', label: 'Next spin ▶' }, { id: 'stop', label: 'Cash out now ⏹' }]);
      if (c === 'stop') break;
    } else await sleep(2500);
  }
  await casinoFinish('Roulette', bank, START);
};

/* ---------------- BLACKJACK ---------------- */
const BJ_SUITS = ['♠', '♥', '♦', '♣'], BJ_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
function bjValue(cards) {
  let t = 0, aces = 0;
  for (const c of cards) { if (c.r === 'A') { aces++; t += 11; } else t += ['J', 'Q', 'K'].includes(c.r) ? 10 : +c.r; }
  while (t > 21 && aces) { t -= 10; aces--; }
  return { t, soft: aces > 0 };
}
const bjIsBJ = (cards) => cards.length === 2 && bjValue(cards).t === 21;
const bjCard = (c, hidden) => (hidden ? '<span class="pc back"></span>' : `<span class="pc ${c.s === '♥' || c.s === '♦' ? 'red' : ''} pop">${c.r}<small>${c.s}</small></span>`);
const bjTxt = (c) => c.r + c.s;
GAMES.blackjack = async function () {
  const START = 10000, HANDS = 10;
  const bank = {}, lastBet = {};
  let shoe = [];
  const newShoe = () => { shoe = shuffle(Array.from({ length: 6 }, () => BJ_SUITS.flatMap((s) => BJ_RANKS.map((r) => ({ r, s })))).flat()); };
  newShoe();
  const draw = () => { if (shoe.length < 60) newShoe(); return shoe.pop(); };
  for (let h = 0; h < HANDS; h++) {
    const elig = connectedPids().filter((pid) => { if (bank[pid] === undefined) bank[pid] = START; return bank[pid] >= 20; });
    if (!elig.length) { stageMsg('Everyone is out of money!', 'The house always wins…'); await sleep(2500); break; }
    const bet = {}, chip = {}, done = new Set(), note = {};
    elig.forEach((pid) => { bet[pid] = 0; chip[pid] = 100; });
    let dealer = [], hideHole = true;
    const hand = {}, status = {};
    const render = () => {
      const dv = bjValue(hideHole ? dealer.slice(0, 1) : dealer);
      const boxes = playersSorted().filter((p) => bank[p.pid] !== undefined).map((p) => {
        const pid = p.pid, cs = hand[pid];
        const v = cs ? bjValue(cs) : null;
        const stTxt = { bust: '<span class="r">BUST</span>', bj: '<span class="y">BLACKJACK!</span>', stand: 'stands', double: 'doubled', win: '<span class="g">WIN</span>', lose: '<span class="r">LOSE</span>', push: 'PUSH', bjwin: '<span class="y">BLACKJACK 3:2</span>' }[status[pid]] || '';
        return `<div class="bj-p ${status[pid] === 'play' ? 'act' : ''}"><div class="bj-pn"><span class="av" style="background:${p.color}">${esc(initials(p.name))}</span><b>${esc(p.name)}</b><span class="cas-bal">${gbp(bank[pid])}</span></div>
          <div class="bj-cards">${cs ? cs.map((c) => bjCard(c)).join('') : (bet[pid] !== undefined ? (bet[pid] ? `bet ${gbp(bet[pid])}${done.has(pid) ? ' ✓' : ''}` : (done.has(pid) ? 'sitting out' : '<span class="hint">betting…</span>')) : '<span class="hint">out</span>')}</div>
          <div class="bj-pf">${cs ? `<b>${v.t}</b>${v.soft && v.t < 21 ? ' soft' : ''} · bet ${gbp(bet[pid])}` : ''} ${stTxt}</div></div>`;
      }).join('');
      stage.innerHTML = `<div class="cd bj"><div class="subtitle" style="margin:0">Hand ${h + 1} of ${HANDS} · dealer stands on 17 · blackjack pays 3:2</div>
        <div class="bj-dealer"><div class="bj-dl">Dealer${dealer.length ? ` · <b>${dv.t}</b>${hideHole ? '+?' : ''}` : ''}</div><div class="bj-cards">${dealer.map((c, i) => bjCard(c, hideHole && i === 1)).join('')}</div></div>
        <div class="bj-grid">${boxes}</div><div style="width:min(70vw,40em);${H.timer ? '' : 'visibility:hidden'}">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
    };
    render(); banner('💷 Place your bets on your phone');
    // 1. Betting
    await casinoPhase({
      secs: 30, elig, isDone: (pid) => done.has(pid), onChange: () => { render(); banner('💷 Place your bets on your phone'); },
      view: (p) => ({ screen: 'chipbet', title: done.has(p.pid) ? 'Bet placed ✓' : 'Place your bet', bal: bank[p.pid] - bet[p.pid], bet: bet[p.pid], chip: chip[p.pid], chips: CHIPS, note: note[p.pid] || '', repeat: lastBet[p.pid] && !bet[p.pid] ? lastBet[p.pid] : 0, go: 'Deal me in ✓' }),
      input: (p, v) => {
        const pid = p.pid; note[pid] = '';
        if (v.startsWith('chip:')) { const c = +v.slice(5); if (CHIPS.includes(c)) chip[pid] = c; return true; }
        if (v === 'add') {
          const c = chip[pid];
          if (bet[pid] + c > MAX_STAKE) { note[pid] = 'Max bet is £500'; return true; }
          if (bet[pid] + c > bank[pid]) { note[pid] = "You haven't got enough money for that chip"; return true; }
          bet[pid] += c; return true;
        }
        if (v === 'clear') { bet[pid] = 0; return true; }
        if (v === 'repeat') { const b = lastBet[pid] || 0; if (b > Math.min(bank[pid], MAX_STAKE)) { note[pid] = "You can't afford that bet"; return true; } bet[pid] = b; return true; }
        if (v === 'done') { if (!bet[pid]) { note[pid] = 'Add at least one chip (or let the timer run out to sit out)'; return true; } done.add(pid); return true; }
        return false;
      },
    });
    const players = elig.filter((pid) => bet[pid] > 0);
    if (!players.length) { banner('Nobody bet. Next hand!'); await sleep(1500); continue; }
    players.forEach((pid) => { bank[pid] -= bet[pid]; lastBet[pid] = bet[pid]; hand[pid] = []; status[pid] = 'play'; });
    elig.filter((pid) => !bet[pid]).forEach((pid) => { delete bet[pid]; });
    setView((p) => (hand[p.pid] ? { screen: 'wait', title: 'Dealing…', msg: `Bet ${gbp(bet[p.pid])}` } : { screen: 'wait', title: 'Sitting this hand out', msg: 'Watch the TV' }));
    // 2. Deal
    for (let round = 0; round < 2; round++) {
      for (const pid of players) { hand[pid].push(draw()); render(); SFX.reveal(); await sleep(280); }
      dealer.push(draw()); render(); SFX.reveal(); await sleep(350);
    }
    players.forEach((pid) => { if (bjIsBJ(hand[pid])) status[pid] = 'bj'; });
    render();
    // 3. Dealer peek
    const up = dealer[0];
    let dealerBJ = false;
    if ((up.r === 'A' || bjValue([up]).t === 10) && bjIsBJ(dealer)) { dealerBJ = true; hideHole = false; render(); banner('😱 Dealer has Blackjack!'); await sleep(1800); }
    // 4. Players act (all at once)
    if (!dealerBJ && players.some((pid) => status[pid] === 'play')) {
      banner('Hit, stand or double on your phone');
      const act = players.filter((pid) => status[pid] === 'play');
      await casinoPhase({
        secs: 30, elig: act, isDone: (pid) => status[pid] !== 'play', onChange: () => { render(); banner('Hit, stand or double on your phone'); },
        view: (p) => {
          const pid = p.pid, v = bjValue(hand[pid]);
          const st = status[pid];
          return { screen: 'bjplay', title: st === 'play' ? 'Your move' : st === 'bust' ? '💥 Bust!' : st === 'double' ? 'Doubled ✓' : 'Standing ✓', cards: hand[pid].map(bjTxt), total: v.t, soft: v.soft && v.t < 21, dealer: bjTxt(up), bet: bet[pid], canDouble: st === 'play' && hand[pid].length === 2 && bank[pid] >= bet[pid], live: st === 'play' };
        },
        input: (p, v) => {
          const pid = p.pid;
          if (v === 'hit') { hand[pid].push(draw()); SFX.reveal(); const t = bjValue(hand[pid]).t; if (t > 21) status[pid] = 'bust'; else if (t === 21) status[pid] = 'stand'; return true; }
          if (v === 'stand') { status[pid] = 'stand'; return true; }
          if (v === 'double' && hand[pid].length === 2 && bank[pid] >= bet[pid]) { bank[pid] -= bet[pid]; bet[pid] *= 2; hand[pid].push(draw()); SFX.reveal(); status[pid] = bjValue(hand[pid]).t > 21 ? 'bust' : 'double'; return true; }
          return false;
        },
      });
      act.forEach((pid) => { if (status[pid] === 'play') status[pid] = 'stand'; });
      setView((p) => (hand[p.pid] ? { screen: 'wait', title: "Dealer's turn", msg: `You have ${bjValue(hand[p.pid]).t}` } : { screen: 'wait', title: "Dealer's turn", msg: '' }));
      // 5. Dealer plays
      hideHole = false; render(); banner("Dealer's turn"); await sleep(1000);
      if (players.some((pid) => status[pid] !== 'bust' && status[pid] !== 'bj')) {
        while (bjValue(dealer).t < 17) { dealer.push(draw()); render(); banner("Dealer's turn"); SFX.reveal(); await sleep(900); }
      }
    }
    hideHole = false;
    // 6. Settle
    const dv = bjValue(dealer).t, dBust = dv > 21;
    const net = {};
    players.forEach((pid) => {
      const pv = bjValue(hand[pid]).t, b = bet[pid];
      let res;
      if (status[pid] === 'bust') res = 'lose';
      else if (status[pid] === 'bj') res = dealerBJ ? 'push' : 'bjwin';
      else if (dealerBJ) res = 'lose';
      else if (dBust || pv > dv) res = 'win';
      else if (pv === dv) res = 'push';
      else res = 'lose';
      const ret = res === 'bjwin' ? b + Math.floor(b * 1.5) : res === 'win' ? b * 2 : res === 'push' ? b : 0;
      bank[pid] += ret; net[pid] = ret - b; status[pid] = res;
    });
    render(); SFX.good();
    banner(dealerBJ ? 'Dealer Blackjack' : dBust ? `💥 Dealer busts with ${dv}!` : `Dealer stands on ${dv}`);
    setView((p) => {
      if (!hand[p.pid]) return { screen: 'wait', title: 'Hand over', msg: `Balance ${gbp(bank[p.pid] ?? 0)}` };
      const n = net[p.pid], s = status[p.pid];
      return { screen: 'wait', title: s === 'bjwin' ? `🃏 Blackjack! +${gbp(n)}` : s === 'win' ? `🎉 You win +${gbp(n)}` : s === 'push' ? 'Push: bet returned' : `You lose −${gbp(-n)}`, msg: `You ${bjValue(hand[p.pid]).t} · Dealer ${dv}${dBust ? ' (bust)' : ''} · Balance ${gbp(bank[p.pid])}` };
    });
    if (h < HANDS - 1) {
      const c = await waitControl([{ id: 'next', label: 'Next hand ▶' }, { id: 'stop', label: 'Cash out now ⏹' }]);
      if (c === 'stop') break;
    } else await sleep(2500);
  }
  await casinoFinish('Blackjack', bank, START);
};

/* ---------------- MATCH THE DRINKS ---------------- */
const DRINKS = ['🍺', '🍷', '🥤', '🧃', '☕', '🍸', '🥛', '🍹', '🧋', '🍾'];
GAMES.drinks = async function () {
  const ROUNDS = HARD() ? [6, 7, 8] : [5, 6, 7], SECS = HARD() ? 180 : 150;
  for (let r = 0; r < ROUNDS.length; r++) {
    const n = ROUNDS[r];
    const items = shuffle(DRINKS.slice()).slice(0, n);
    const target = shuffle(Array.from({ length: n }, (_, i) => i));
    const elig = connectedPids();
    const st = {};
    const t0 = performance.now();
    elig.forEach((pid) => {
      let s; do { s = shuffle(target.slice()); } while (s.every((x, i) => x === target[i]));
      st[pid] = { start: s, hist: [], solved: false, time: 0, best: 0 };
    });
    const order = [];
    const render = () => {
      $('#drTable').innerHTML = casinoTable(playersSorted().filter((p) => st[p.pid]).map((p) => {
        const s = st[p.pid], last = s.hist[s.hist.length - 1];
        return { name: p.name, color: p.color, cls: s.solved ? 'locked' : '', mid: s.solved ? `<span class="g">✅ Solved in ${s.hist.length} check${s.hist.length > 1 ? 's' : ''} · ${s.time.toFixed(0)}s</span>` : last ? `last check <b>${last.c}/${n}</b>` : '<span class="hint">swapping…</span>', right: `${s.hist.length} check${s.hist.length === 1 ? '' : 's'}` };
      }));
    };
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">Round ${r + 1} of ${ROUNDS.length} · ${n} drinks</div>
      <div class="title" style="font-size:1.8em">Match the hidden order</div>
      <div class="dr-tv" id="drTarget">${target.map(() => '<span class="dr-cup qcup">?</span>').join('')}</div>
      <div class="dr-tv dim">${items.map((e) => `<span class="dr-cup">${e}</span>`).join('')}</div>
      <div class="subtitle" style="margin:0">Swap the drinks on your phone and press Check. You'll only find out <b>how many</b> are in the right place.</div>
      <div id="drTable" style="width:min(80vw,44em)"></div>
      <div style="width:min(70vw,40em)">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
    render();
    await casinoPhase({
      secs: SECS, elig, isDone: (pid) => st[pid].solved, onChange: render,
      view: (p) => {
        const s = st[p.pid];
        return { screen: 'drinks', round: r, title: s.solved ? `🎉 Solved in ${s.hist.length} checks!` : 'Match the drinks', items, start: s.start, hist: s.hist.slice(-8), solved: s.solved, n, total: s.hist.length };
      },
      input: (p, v) => {
        const s = st[p.pid];
        const arr = v.split(',').map(Number);
        if (arr.length !== n || new Set(arr).size !== n || arr.some((x) => !(x >= 0 && x < n))) return false;
        const c = arr.filter((x, i) => x === target[i]).length;
        s.hist.push({ arr, c }); s.best = Math.max(s.best, c);
        if (c === n) { s.solved = true; s.time = (performance.now() - t0) / 1000; order.push(p.pid); SFX.good(); }
        else SFX.reveal();
        return true;
      },
    });
    // reveal + score
    $('#drTarget').innerHTML = target.map((i) => `<span class="dr-cup pop">${items[i]}</span>`).join('');
    const pts = {};
    elig.forEach((pid) => {
      const s = st[pid];
      if (s.solved) { const place = order.indexOf(pid); pts[pid] = 100 + Math.max(0, 100 - (s.hist.length - 1) * 8) + (place === 0 ? 50 : place === 1 ? 25 : 0); }
      else pts[pid] = s.best * 10;
      awardEach(pid, pts[pid]);
    });
    banner(order.length ? `🏆 <span class="y">${esc(pname(order[0]))}</span> cracked it first!` : 'Nobody cracked it! Here was the order.');
    render();
    setView((p) => {
      const s = st[p.pid];
      if (!s) return { screen: 'wait', title: 'Round over', msg: '' };
      return { screen: 'wait', title: s.solved ? `✅ Solved! +${pts[p.pid]}` : `⏱️ Time! +${pts[p.pid]}`, msg: `The order was ${target.map((i) => items[i]).join(' ')}` };
    });
    await autoNext(r < ROUNDS.length - 1 ? 'Next round ▶' : 'See results ▶', 8);
  }
};

/* ---------------- THE TRAITORS ---------------- */
GAMES.traitors = async function () {
  const all = connectedPids();
  if (all.length < 4) {
    stageMsg('The Traitors needs at least 4 players', 'Get more people to join, then try again.');
    await waitControl([{ id: 'next', label: 'Back ▶' }]);
    return;
  }
  const nT = all.length >= 6 ? 2 : 1;
  const traitors = new Set(shuffle(all.slice()).slice(0, nT));
  const alive = new Set(all);
  const fate = {}; // pid -> 'murdered' | 'banished'
  const isT = (pid) => traitors.has(pid);
  const aliveList = () => [...alive].filter((pid) => H.players.has(pid));
  const tLeft = () => aliveList().filter(isT).length, fLeft = () => aliveList().filter((x) => !isT(x)).length;
  const outView = (p) => (fate[p.pid] ? { screen: 'wait', title: fate[p.pid] === 'murdered' ? '💀 You were murdered' : '⚖️ You were banished', msg: 'You can watch, but no hints, no faces and no talking!' } : { screen: 'wait', title: '👀 Watch the TV', msg: '' });
  const castle = (title, body, timed) => { stage.innerHTML = `<div class="cd trt"><div class="trt-crest">🏰</div><div class="title">${title}</div><div class="trt-body">${body || ''}</div><div style="width:min(70vw,40em)">${timed ? timerHTML() : ''}</div><div class="banner" id="banner"></div><div class="locked" id="locked"></div></div>`; };
  const nameList = (pids) => pids.map((pid) => `<span class="chip"><span class="dot" style="background:${H.players.get(pid)?.color}"></span>${esc(pname(pid))}</span>`).join(' ');
  const roundTableChips = () => `<div class="trt-alive">${playersSorted().filter((p) => all.includes(p.pid)).map((p) => `<span class="chip ${alive.has(p.pid) ? '' : 'dead'}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${fate[p.pid] === 'murdered' ? ' 💀' : fate[p.pid] === 'banished' ? ` ⚖️ ${isT(p.pid) ? 'Traitor' : 'Faithful'}` : ''}</span>`).join('')}</div>`;

  // 1. Roles
  castle('Welcome to the castle', `There ${nT > 1 ? 'are <b>2 Traitors</b>' : 'is <b>1 Traitor</b>'} among you.<br>Look at your phone <b>secretly</b> to find out who you are.`, true);
  await collect({
    seconds: 60, eligible: all, lockedMsg: 'Keep it to yourself… 🤫', outView,
    view: (p) => ({ screen: 'role', traitor: isT(p.pid), mates: isT(p.pid) ? [...traitors].filter((x) => x !== p.pid).map(pname) : [] }),
  });
  let round = 0;
  const winCheck = () => (tLeft() === 0 ? 'faithful' : tLeft() >= fLeft() ? 'traitors' : null);
  let winner = null;
  while (!winner) {
    round++;
    // 2. Night
    castle(`🌙 Night ${round}`, 'The Traitors are choosing who to murder…<br>Everyone, make your choice on your phone. Keep your screen hidden!', true);
    $('.cd.trt').classList.add('night');
    const opts = {};
    const view = (p) => {
      const pid = p.pid;
      if (isT(pid)) {
        opts[pid] = aliveList().filter((x) => !isT(x));
        const mates = aliveList().filter((x) => isT(x) && x !== pid);
        return { screen: 'choice', title: '🌙 Night', note: `🗡️ Choose who to MURDER${mates.length ? ` (with ${mates.map(pname).join(', ')})` : ''}`, options: opts[pid].map((x, k) => ({ L: String(k + 1), text: pname(x) })) };
      }
      opts[pid] = aliveList().filter((x) => x !== pid);
      return { screen: 'choice', title: '🌙 Night', note: '🕯️ Who do you suspect most?', options: opts[pid].map((x, k) => ({ L: String(k + 1), text: pname(x) })) };
    };
    const night = await collect({ seconds: 45, eligible: aliveList(), view, outView, lockedMsg: 'Sleep tight… 😴' });
    const picks = [];
    for (const [pid, a] of night) if (isT(pid) && opts[pid] && opts[pid][a.value]) picks.push(opts[pid][a.value]);
    let victim = null;
    const cand = aliveList().filter((x) => !isT(x));
    if (picks.length) {
      const cnt = {}; picks.forEach((x) => { cnt[x] = (cnt[x] || 0) + 1; });
      const top = Math.max(...Object.values(cnt));
      const tops = Object.keys(cnt).filter((x) => cnt[x] === top);
      victim = tops[rand(tops.length)];
    } else if (cand.length) victim = cand[rand(cand.length)];
    // 3. Breakfast
    castle('☀️ Breakfast', 'Everyone wakes up… but someone is missing.');
    setView((p) => (alive.has(p.pid) ? { screen: 'wait', title: '☀️ Breakfast', msg: 'Who didn\'t make it?' } : outView(p)));
    await sleep(3500);
    if (victim) {
      alive.delete(victim); fate[victim] = 'murdered'; SFX.bad();
      $('.trt-body').innerHTML = `<div class="trt-reveal pop">💀 <b>${esc(pname(victim))}</b> was murdered in the night.</div>`;
      setView((p) => (p.pid === victim ? outView(p) : alive.has(p.pid) ? { screen: 'wait', title: `💀 ${pname(victim)} was murdered`, msg: 'Head to the Round Table…' } : outView(p)));
    }
    winner = winCheck();
    if (winner) break;
    await waitControl([{ id: 'next', label: 'To the Round Table ▶' }]);
    // 4. Round Table discussion
    const DISC = HARD() ? 150 : 180;
    castle('⚔️ The Round Table', `Discuss! Who do you think the Traitor${nT > 1 ? 's are' : ' is'}?${roundTableChips()}`, true);
    setView((p) => (alive.has(p.pid) ? { screen: 'wait', title: '⚔️ Round Table', msg: 'Talk it out. Voting opens soon.' } : outView(p)));
    await pend((done) => {
      setControls([{ id: 'vote', label: 'Start the vote ▶' }]);
      H.onControl = () => done();
      const stop = runTimer(DISC, done);
      return () => { stop(); H.onControl = null; setControls([]); };
    });
    // 5. Vote (with one re-vote on a tie)
    let pool = aliveList(), voters = aliveList(), banished = null;
    for (let attempt = 0; attempt < 2 && !banished; attempt++) {
      castle(attempt ? '⚖️ Tie! Vote again' : '⚖️ Time to vote', `${attempt ? `Only between: ${nameList(pool)}` : 'Vote on your phone for who to banish.'}${roundTableChips()}`, true);
      const vo = {};
      const votes = await collect({
        seconds: 45, eligible: voters, outView, lockedMsg: 'Vote cast 🗳️',
        view: (p) => { vo[p.pid] = pool.filter((x) => x !== p.pid); return { screen: 'choice', title: '⚖️ Banish who?', note: attempt ? 'Re-vote: tied players only' : 'Your vote will be shown to everyone', options: vo[p.pid].map((x, k) => ({ L: String(k + 1), text: pname(x) })) }; },
      });
      setView((p) => (alive.has(p.pid) ? { screen: 'wait', title: '🗳️ Votes are in', msg: 'Watch the TV…' } : outView(p)));
      const tally = {}, lines = [];
      castle('⚖️ The votes', '<div class="trt-votes" id="trtv"></div>');
      for (const pid of voters) {
        const a = votes.get(pid); const tgt = a && vo[pid] ? vo[pid][a.value] : null;
        if (tgt) tally[tgt] = (tally[tgt] || 0) + 1;
        lines.push(`<div class="pop"><b>${esc(pname(pid))}</b> voted for <span class="y">${tgt ? esc(pname(tgt)) : '(no vote)'}</span></div>`);
        $('#trtv').innerHTML = lines.join(''); SFX.reveal();
        await sleep(1400);
      }
      const ks = Object.keys(tally);
      if (!ks.length) { banished = null; break; }
      const top = Math.max(...Object.values(tally)), tops = ks.filter((x) => tally[x] === top);
      if (tops.length === 1) banished = tops[0];
      else if (attempt === 0) { pool = tops; voters = aliveList().filter((x) => !tops.includes(x)); if (!voters.length) voters = aliveList(); banner(`Tie between ${tops.map(pname).join(' & ')}!`); await sleep(2500); }
      else { banished = tops[rand(tops.length)]; banner('Still tied… the castle decides 🎲'); await sleep(2500); }
    }
    if (banished) {
      const wasT = isT(banished);
      castle('⚖️ Banished', `<div class="trt-reveal"><b>${esc(pname(banished))}</b>, you have been banished.<br>Please reveal who you are…</div>`);
      setView((p) => (p.pid === banished ? { screen: 'wait', title: '⚖️ You have been banished', msg: 'Your role is being revealed on the TV…' } : alive.has(p.pid) ? { screen: 'wait', title: `${pname(banished)} is…`, msg: '🥁' } : outView(p)));
      await sleep(3500);
      alive.delete(banished); fate[banished] = 'banished';
      $('.trt-body').innerHTML = `<div class="trt-role ${wasT ? 'red' : 'blue'} pop">${esc(pname(banished))} was a<br><b>${wasT ? '🗡️ TRAITOR' : '🛡️ FAITHFUL'}</b></div>`;
      if (wasT) SFX.good(); else SFX.bad();
      setView((p) => (p.pid === banished ? outView(p) : alive.has(p.pid) ? { screen: 'wait', title: `${pname(banished)} was ${wasT ? 'a TRAITOR 🗡️' : 'FAITHFUL 🛡️'}`, msg: wasT ? 'Got one!' : 'Oh no…' } : outView(p)));
    } else { castle('Nobody was banished', 'No votes were cast.'); }
    winner = winCheck();
    if (winner) { await sleep(3000); break; }
    await waitControl([{ id: 'next', label: 'Night falls… ▶' }]);
  }
  // 6. Ending
  const tNames = [...traitors].map(pname).join(' & ');
  const winners = all.filter((pid) => (winner === 'traitors' ? isT(pid) : !isT(pid)));
  winners.forEach((pid) => awardEach(pid, alive.has(pid) ? (winner === 'traitors' ? 400 : 300) : 100));
  SFX.good();
  castle(winner === 'traitors' ? '🗡️ The Traitors win!' : '🛡️ The Faithful win!', `<div class="trt-reveal">The Traitor${nT > 1 ? 's were' : ' was'} <b class="y">${esc(tNames)}</b>.</div>${roundTableChips()}
    <div class="subtitle">Winners still in the game: ${winner === 'traitors' ? 400 : 300} pts · winners who were murdered or banished: 100 pts</div>`);
  setView((p) => {
    const won = winners.includes(p.pid);
    return { screen: 'wait', title: won ? '🏆 You won!' : 'You lost', msg: `The Traitor${nT > 1 ? 's were' : ' was'} ${tNames}` };
  });
  await waitControl([{ id: 'next', label: 'See results ▶' }]);
};

/* ---------------- DEAL OR NO DEAL ---------------- */
const DOND_VALUES = [1, 10, 50, 100, 500, 1000, 5000, 10000, 25000, 50000, 75000, 100000, 300000, 500000, 1000000, 1500000, 2000000, 3500000, 5000000, 7500000, 10000000, 25000000]; // pence
const dondFmt = (p) => (p < 100 ? p + 'p' : '£' + (p / 100).toLocaleString('en-GB'));
const dondPts = (p) => Math.max(0, Math.round(20 * Math.log10(Math.max(1, p))));
GAMES.dond = async function () {
  const players = connectedPids();
  const N = 22;
  const vals = shuffle(DOND_VALUES.slice()); // vals[box-1]
  const owner = {}, mine = {}, opened = new Set(), dealt = {};
  const remainingVals = () => vals.filter((_, i) => !opened.has(i + 1));
  const openable = () => Array.from({ length: N }, (_, i) => i + 1).filter((b) => !opened.has(b) && !owner[b]);
  const isHigh = (p) => p >= 100000;
  const draw = (sub, offer, timed) => {
    const rem = new Set(remainingVals());
    const side = (lo) => DOND_VALUES.filter((v) => isHigh(v) !== lo).map((v) => `<div class="dv ${lo ? 'lo' : 'hi'} ${rem.has(v) ? '' : 'gone'}">${dondFmt(v)}</div>`).join('');
    const boxes = Array.from({ length: N }, (_, i) => {
      const b = i + 1, o = owner[b];
      if (opened.has(b)) return `<div class="dbox open ${isHigh(vals[i]) ? 'hi' : 'lo'}"><small>${b}</small>${dondFmt(vals[i])}</div>`;
      return `<div class="dbox ${o ? 'own' : ''}" ${o ? `style="border-color:${H.players.get(o)?.color}"` : ''}><b>${b}</b>${o ? `<small>${esc(pname(o))}</small>` : ''}</div>`;
    }).join('');
    stage.innerHTML = `<div class="cd dond"><div class="subtitle" style="margin:0">${sub || ''}</div>
      <div class="dond-wrap"><div class="dcol">${side(true)}</div><div class="dboard">${boxes}</div><div class="dcol">${side(false)}</div></div>
      ${offer || ''}<div style="width:min(60vw,40em)">${timed ? timerHTML() : ''}</div><div class="banner" id="banner"></div></div>`;
  };
  const statusView = (p, title) => {
    const b = mine[p.pid];
    if (!b) return { screen: 'wait', title: title || 'Deal or No Deal', msg: '' };
    return { screen: 'wait', title: title || '📦 Deal or No Deal', msg: dealt[p.pid] !== undefined ? `You DEALT for ${dondFmt(dealt[p.pid])} (box ${b})` : `Your box: ${b} · still playing` };
  };
  // 1. Everyone picks a box (first come, first served)
  draw('Pick your box on your phone!', '', true);
  banner('📦 Everyone choose a box');
  await pend((done) => {
    const boardView = () => ({ screen: 'board', title: 'Choose your box', cols: 6, cells: Array.from({ length: N }, (_, i) => ({ i: i + 1, t: owner[i + 1] ? '🔒' : String(i + 1), c: owner[i + 1] ? 'dtaken' : 'dfree', en: !owner[i + 1] })) });
    H.viewFn = (p) => (!players.includes(p.pid) ? { screen: 'wait', title: 'Watch the TV', msg: '' } : mine[p.pid] ? { screen: 'wait', title: `📦 Box ${mine[p.pid]} is yours`, msg: 'Waiting for the others…' } : boardView());
    refreshPhones();
    const finish = () => {
      players.forEach((pid) => { if (!mine[pid]) { const free = Array.from({ length: N }, (_, i) => i + 1).filter((b) => !owner[b]); const b = free[rand(free.length)]; owner[b] = pid; mine[pid] = b; } });
      done();
    };
    H.inputHandler = (p, d) => {
      if (!players.includes(p.pid) || mine[p.pid] || d.kind !== 'answer') return;
      const b = +d.value; if (!(b >= 1 && b <= N) || owner[b]) return;
      owner[b] = p.pid; mine[p.pid] = b; SFX.lock();
      draw('Pick your box on your phone!', '', true); banner('📦 Everyone choose a box');
      refreshPhones();
      if (players.every((x) => mine[x] || !H.players.get(x)?.connected)) finish();
    };
    const stop = runTimer(30, finish);
    return () => { stop(); H.inputHandler = null; };
  });
  // 2. Rounds: take turns opening, then the Banker calls
  const plan = [5, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1];
  let turn = rand(players.length), r = 0, factor = 0.18;
  while (openable().length) {
    const k = Math.min(plan[r] || 1, openable().length);
    for (let j = 0; j < k; j++) {
      let pid = null;
      for (let t = 0; t < players.length; t++) { const c = players[(turn + t) % players.length]; if (H.players.get(c)?.connected) { pid = c; turn = (turn + t + 1) % players.length; break; } }
      if (!pid) pid = players[0];
      const left = k - j;
      draw(`Round ${r + 1} · ${left} box${left > 1 ? 'es' : ''} to open before the Banker calls`, '', true);
      banner(`👉 <span class="y">${esc(pname(pid))}</span>, open a box`);
      const side = { name: pname(pid), members: [pid] };
      let b = await boardTurn(side, 20,
        () => ({ screen: 'board', title: 'Open a box', cols: 6, cells: Array.from({ length: N }, (_, i) => { const n = i + 1; return { i: n, t: opened.has(n) ? '·' : owner[n] ? (owner[n] === pid ? '★' : '🔒') : String(n), c: opened.has(n) ? 'dgone' : owner[n] ? 'dtaken' : 'dfree', en: !opened.has(n) && !owner[n] }; }), msg: `Your box is ${mine[pid]} (★). You can't open anyone's own box.` }),
        (n) => (n >= 1 && n <= N && !opened.has(n) && !owner[n] ? { done: n } : null));
      if (b === null) { const o = openable(); b = o[rand(o.length)]; }
      // suspense
      banner(`📦 Opening box ${b}…`); setView((p) => statusView(p, `Box ${b}…`));
      await sleep(1500);
      opened.add(b);
      const v = vals[b - 1];
      if (isHigh(v)) SFX.bad(); else SFX.good();
      draw(`Box ${b} contained…`);
      banner(`Box ${b}: <span class="${isHigh(v) ? 'r' : 'g'}" style="font-size:1.3em">${dondFmt(v)}</span>${v >= 3500000 ? ' 😱' : v <= 1000 ? ' 🎉' : ''}`);
      setView((p) => statusView(p, `Box ${b}: ${dondFmt(v)}`));
      await sleep(2200);
    }
    r++;
    if (!openable().length) break;
    // Banker's offer to everyone still in
    const still = players.filter((pid) => dealt[pid] === undefined && H.players.get(pid)?.connected);
    const rem = remainingVals();
    const ev = rem.reduce((x, y) => x + y, 0) / rem.length;
    factor = Math.min(0.95, factor + 0.13 + Math.random() * 0.06);
    let offer = ev * factor;
    offer = offer >= 100000 ? Math.round(offer / 10000) * 10000 : offer >= 10000 ? Math.round(offer / 1000) * 1000 : Math.max(1, Math.round(offer / 100) * 100);
    draw('☎️ The Banker is calling…');
    banner('☎️ Ring ring…'); setView((p) => statusView(p, '☎️ The Banker is calling…'));
    await sleep(2500);
    if (!still.length) {
      draw("The Banker's offer would have been…", `<div class="doffer">${dondFmt(offer)}</div>`); await sleep(2500);
      continue;
    }
    draw(`The Banker offers ${still.length > 1 ? 'everyone still in' : esc(pname(still[0]))}…`, `<div class="doffer pop">${dondFmt(offer)}</div>`, true);
    banner('Deal or No Deal? Decide on your phone');
    const res = await collect({
      seconds: 25, eligible: still, lockedMsg: 'Locked in. Wait for the reveal…',
      view: (p) => ({ screen: 'choice', title: `☎️ The Banker offers ${dondFmt(offer)}`, note: `Your box is ${mine[p.pid]}. ${rem.length} values left.`, options: [{ L: '✅', text: 'DEAL' }, { L: '❌', text: 'NO DEAL' }] }),
      outView: (p) => statusView(p),
    });
    const takers = still.filter((pid) => res.get(pid)?.value === 0);
    takers.forEach((pid) => { dealt[pid] = offer; });
    banner(takers.length ? `🤝 DEAL! ${takers.map(pname).join(', ')} take${takers.length === 1 ? 's' : ''} ${dondFmt(offer)}` : '❌ NO DEAL from everyone!');
    if (takers.length) SFX.good(); else SFX.reveal();
    setView((p) => statusView(p));
    await waitControl([{ id: 'next', label: 'Keep playing ▶' }]);
  }
  // 3. Final reveal of each player's box
  draw('Time to open your own boxes!');
  const lines = [];
  for (const pid of players) {
    const b = mine[pid], v = vals[b - 1];
    opened.add(b);
    const won = dealt[pid] !== undefined ? dealt[pid] : v;
    const verdict = dealt[pid] !== undefined ? (v > dealt[pid] ? `<span class="r">dealt too early!</span>` : `<span class="g">good deal!</span>`) : '';
    lines.push(`<div class="pop"><b>${esc(pname(pid))}</b> · box ${b} had <b class="${isHigh(v) ? 'r' : 'g'}">${dondFmt(v)}</b>${dealt[pid] !== undefined ? ` · dealt for <b class="y">${dondFmt(dealt[pid])}</b> ${verdict}` : ''} → wins <b class="y">${dondFmt(won)}</b> (+${dondPts(won)} pts)</div>`);
    awardEach(pid, dondPts(won));
    draw('Opening your boxes…', `<div class="dfinal">${lines.join('')}</div>`);
    SFX.reveal();
    await sleep(2200);
  }
  setView((p) => { if (!mine[p.pid]) return { screen: 'wait', title: 'Game over', msg: '' }; const v = vals[mine[p.pid] - 1], w = dealt[p.pid] ?? v; return { screen: 'wait', title: `You won ${dondFmt(w)}!`, msg: `Your box ${mine[p.pid]} had ${dondFmt(v)} · +${dondPts(w)} pts` }; });
  await waitControl([{ id: 'next', label: 'See results ▶' }]);
};

/* ---------------- STOP THE CLOCK ---------------- */
GAMES.stopclock = async function () {
  const ROUNDS = 3, TARGET = 10, MAXT = 20;
  const show = !HARD();
  const total = {};
  for (let r = 0; r < ROUNDS; r++) {
    const elig = connectedPids();
    const goKey = 'g' + Date.now() + r;
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">Round ${r + 1} of ${ROUNDS} · stop the clock at exactly <b>${TARGET}.00</b> seconds${show ? '' : ' · <b>no timer on Hard!</b>'}</div>
      <div class="sc-big" id="scbig">Get ready…</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    setView((p) => (elig.includes(p.pid) ? { screen: 'stopclock', phase: 'ready', target: TARGET } : { screen: 'wait', title: 'Watch the TV', msg: '' }));
    await sleep(2200);
    for (const n of [3, 2, 1]) {
      $('#scbig').innerHTML = `<span class="sc-count pop">${n}</span>`; SFX.reveal();
      setView((p) => (elig.includes(p.pid) ? { screen: 'stopclock', phase: 'count', n } : { screen: 'wait', title: String(n), msg: '' }));
      await sleep(1000);
    }
    const res = {};
    const t0 = performance.now();
    SFX.good();
    setView((p) => (elig.includes(p.pid) ? { screen: 'stopclock', phase: 'go', goKey, show, target: TARGET, max: MAXT } : { screen: 'wait', title: 'GO!', msg: '' }));
    const chips = () => { $('#locked').innerHTML = elig.map((pid) => { const p = H.players.get(pid); return p ? `<span class="chip ${res[pid] !== undefined ? 'ok' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${res[pid] !== undefined ? ' ⏹' : ''}</span>` : ''; }).join(''); };
    chips();
    await pend((done) => {
      const iv = setInterval(() => {
        const t = (performance.now() - t0) / 1000;
        $('#scbig').innerHTML = show ? `<span class="sc-time">${t.toFixed(2)}</span>` : `<span class="sc-time hidden-t">?? . ??</span>`;
        if (t >= MAXT) done();
      }, 31);
      H.inputHandler = (p, d) => {
        if (!elig.includes(p.pid) || res[p.pid] !== undefined || d.kind !== 'answer') return;
        const ms = Number(d.value); if (!(ms >= 0)) return;
        res[p.pid] = Math.min(MAXT * 1000, ms); SFX.lock(); chips();
        if (elig.every((x) => res[x] !== undefined || !H.players.get(x)?.connected)) done();
      };
      return () => { clearInterval(iv); H.inputHandler = null; };
    });
    elig.forEach((pid) => { if (res[pid] === undefined) res[pid] = MAXT * 1000; });
    // results
    const rows = elig.filter((pid) => H.players.has(pid)).map((pid) => ({ pid, ms: res[pid], diff: Math.abs(res[pid] - TARGET * 1000) })).sort((x, y) => x.diff - y.diff);
    const pts = {};
    rows.forEach((row, i) => { pts[row.pid] = Math.max(0, Math.round(100 - row.diff / 20)) + (i === 0 && rows.length > 1 ? 50 : 0) + (row.diff <= 10 ? 100 : 0); awardEach(row.pid, pts[row.pid]); total[row.pid] = (total[row.pid] || 0) + pts[row.pid]; });
    $('#scbig').innerHTML = `<span class="sc-time">${TARGET}.00</span>`;
    stage.querySelector('.cd').insertAdjacentHTML('beforeend', `<div class="sc-res">${rows.map((row, i) => { const p = H.players.get(row.pid); const s = (row.ms - TARGET * 1000) / 1000; return `<div class="pop" style="animation-delay:${i * 0.15}s"><span class="rk">${i + 1}</span><span class="dot" style="background:${p.color}"></span><b>${esc(p.name)}</b><span class="t">${(row.ms / 1000).toFixed(2)}s</span><span class="${Math.abs(s) < 0.1 ? 'g' : Math.abs(s) < 0.5 ? 'y' : 'r'}">${s >= 0 ? '+' : '−'}${Math.abs(s).toFixed(2)}</span><span class="pp">+${pts[row.pid]}</span></div>`; }).join('')}</div>`);
    $('#locked').innerHTML = '';
    banner(rows.length ? `🎯 Closest: <span class="y">${esc(pname(rows[0].pid))}</span> (${(rows[0].ms / 1000).toFixed(2)}s)${rows[0].diff <= 10 ? ' · PERFECT! +100 bonus' : ''}` : '');
    setView((p) => { const row = rows.find((x) => x.pid === p.pid); if (!row) return { screen: 'wait', title: 'Round over', msg: '' }; const s = (row.ms - TARGET * 1000) / 1000; return { screen: 'wait', title: `You stopped at ${(row.ms / 1000).toFixed(2)}s`, msg: `${s >= 0 ? '+' : '−'}${Math.abs(s).toFixed(2)}s off · ${rows.indexOf(row) + 1}${['st', 'nd', 'rd'][rows.indexOf(row)] || 'th'} place · +${pts[p.pid]}` }; });
    await waitControl([{ id: 'next', label: r < ROUNDS - 1 ? 'Next round ▶' : 'See results ▶' }]);
  }
};

/* ---------------- FAMILY FORTUNES ---------------- */
GAMES.fortunes = async function () {
  const qs = freshPick('fortunes', window.QUESTIONS.fortunes, 5);
  for (let n = 0; n < qs.length; n++) {
    const q = qs[n], A = q.answers.slice().sort((a, b) => b.n - a.n);
    stage.innerHTML = `<div class="cd">
      <div class="subtitle" style="margin:0">Round ${n + 1} of ${qs.length} · We asked 100 people…</div>
      <div class="qbox pop" style="max-width:40em">${esc(q.q)}</div>
      <div class="ffboard">${A.map((e, i) => `<div class="ffrow" id="ff${i}"><span class="ffn">${i + 1}</span><span class="ffa"></span><span class="ffw"></span><span class="ffs"></span></div>`).join('')}</div>
      <div style="width:min(60vw,40em)" id="cdtimer">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    setView(() => ({ screen: 'wait', title: 'Family Fortunes', msg: 'We asked 100 people…' }));
    await sleep(1500);
    const elig = connectedPids();
    lockedChips(elig, null);
    const answers = await collect({
      seconds: 25, eligible: elig, lockedMsg: 'Answer locked in',
      view: () => ({ screen: 'text', title: q.q, maxLen: 30, placeholder: 'Most popular answer' }),
      onAnswer: (p, a) => lockedChips(elig, a),
    });
    $('#locked').innerHTML = ''; $('#cdtimer').innerHTML = '';
    const hits = A.map(() => []), misses = [], res = {};
    for (const pid of elig) {
      const raw = String(answers.get(pid)?.value || '').trim();
      const i = raw ? matchEntry(raw, A) : -1;
      if (i >= 0) { hits[i].push(pid); awardEach(pid, A[i].n); res[pid] = A[i]; } else misses.push({ pid, raw });
    }
    const reveal = (i, who) => {
      const row = $('#ff' + i); if (!row) return;
      row.classList.add('open', 'pop');
      row.querySelector('.ffa').textContent = A[i].a;
      row.querySelector('.ffs').textContent = A[i].n;
      if (who && who.length) row.querySelector('.ffw').textContent = who.map((pid) => H.players.get(pid)?.name || '?').join(', ');
    };
    for (let i = A.length - 1; i >= 0; i--) if (hits[i].length) { reveal(i, hits[i]); SFX.good(); await sleep(900); }
    if (misses.length) { SFX.bad(); banner(`<span class="r">✕ ${misses.map((m) => `${pname(m.pid)} (“${esc(m.raw || '-')}”)`).join(', ')}</span>`); }
    await sleep(1200);
    for (let i = A.length - 1; i >= 0; i--) if (!hits[i].length) { reveal(i); await sleep(450); }
    logQ(q.q, `Top answer: ${A[0].a}`, elig, (pid) => ({ ok: !!res[pid], yours: String(answers.get(pid)?.value || '') || 'No answer' }));
    setView((p) => { const e = res[p.pid]; return e ? { screen: 'wait', title: `✅ ${e.a}`, msg: `${e.n} people said that: +${e.n}` } : { screen: 'wait', title: '✕ Not on the board', msg: `Top answer: ${A[0].a}` }; });
    await autoNext(n < qs.length - 1 ? 'Next round ▶' : 'See results ▶');
  }
};

/* ---------------- BLANKETY BLANK ---------------- */
function normBlank(s) {
  let t = String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9 ]/g, ' ').replace(/\b(the|a|an|some|my|his|her)\b/g, ' ').replace(/\s+/g, ' ').trim();
  t = t.split(' ').map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)).join(' ');
  return t;
}
GAMES.blankety = async function () {
  const prompts = freshPick('blankety', window.QUESTIONS.blankety, 6);
  for (let n = 0; n < prompts.length; n++) {
    const pr = prompts[n];
    const shown = esc(pr).replace('___', '<span class="blank">BLANK</span>');
    stage.innerHTML = `<div class="cd">
      <div class="subtitle" style="margin:0">Round ${n + 1} of ${prompts.length} · match what everyone else writes!</div>
      <div class="qbox pop" style="max-width:44em;font-size:1.9em">${shown}</div>
      <div style="width:min(60vw,40em)" id="cdtimer">${timerHTML()}</div><div class="locked" id="locked"></div><div class="bbgroups" id="bb"></div><div class="banner" id="banner"></div></div>`;
    setView(() => ({ screen: 'wait', title: 'Blankety Blank', msg: 'Read the sentence on the TV…' }));
    await sleep(2000);
    const elig = connectedPids();
    lockedChips(elig, null);
    const answers = await collect({
      seconds: 30, eligible: elig, lockedMsg: 'Answer locked in',
      view: () => ({ screen: 'text', title: pr.replace('___', '______'), maxLen: 24, placeholder: 'Fill in the blank' }),
      onAnswer: (p, a) => lockedChips(elig, a),
    });
    $('#locked').innerHTML = ''; $('#cdtimer').innerHTML = '';
    const groups = [];
    for (const pid of elig) {
      const raw = String(answers.get(pid)?.value || '').trim();
      const key = normBlank(raw);
      if (!key) continue;
      let g = groups.find((x) => x.key === key || (key.length > 4 && lev(x.key, key) <= 1));
      if (!g) { g = { key, label: raw, pids: [] }; groups.push(g); }
      g.pids.push(pid);
    }
    groups.sort((a, b) => b.pids.length - a.pids.length);
    const res = {};
    for (const g of groups) for (const pid of g.pids) { const pts = 50 * (g.pids.length - 1); res[pid] = pts; if (pts) awardEach(pid, pts); }
    $('#bb').innerHTML = groups.map((g) => `<div class="bbg ${g.pids.length > 1 ? 'hit' : ''} pop"><div class="bbw">${esc(g.label)}</div><div class="bbn">${g.pids.map(pname).join(', ')}</div>${g.pids.length > 1 ? `<div class="bbp">+${50 * (g.pids.length - 1)} each</div>` : ''}</div>`).join('') || '<div class="subtitle">No answers!</div>';
    const matched = groups.filter((g) => g.pids.length > 1).length;
    if (matched) SFX.good(); else SFX.bad();
    banner(matched ? '' : '<span class="r">No matches this time!</span>');
    setView((p) => (res[p.pid] ? { screen: 'wait', title: `🎉 Matched! +${res[p.pid]}`, msg: '' } : { screen: 'wait', title: 'No match', msg: 'Nobody wrote the same as you' }));
    await autoNext(n < prompts.length - 1 ? 'Next round ▶' : 'See results ▶');
  }
};

/* ---------------- HANGMAN ---------------- */
function gallowsSVG(w) {
  const parts = [
    '<line x1="10" y1="190" x2="110" y2="190"/>', '<line x1="40" y1="190" x2="40" y2="15"/>', '<line x1="40" y1="15" x2="120" y2="15"/>',
    '<line x1="40" y1="45" x2="70" y2="15"/>', '<line x1="120" y1="15" x2="120" y2="40"/>', '<rect x="105" y="40" width="30" height="30"/>',
    '<line x1="120" y1="70" x2="120" y2="125"/>', '<line x1="120" y1="85" x2="95" y2="105"/>', '<line x1="120" y1="85" x2="145" y2="105"/>',
    '<line x1="120" y1="125" x2="100" y2="160"/>', '<line x1="120" y1="125" x2="140" y2="160"/>',
    '<line x1="111" y1="49" x2="117" y2="55"/><line x1="117" y1="49" x2="111" y2="55"/><line x1="123" y1="49" x2="129" y2="55"/><line x1="129" y1="49" x2="123" y2="55"/><line x1="112" y1="63" x2="128" y2="63"/>',
  ];
  return `<svg viewBox="0 0 160 200" class="gallows"><g fill="none" stroke="#E8ECF3" stroke-width="4" stroke-linecap="square">${parts.slice(0, w).join('')}</g>
    <g fill="none" stroke="rgba(232,236,243,.12)" stroke-width="4">${parts.slice(w).join('')}</g></svg>`;
}
function hangTurn(side, used, seconds) {
  return pend((done) => {
    H.viewFn = (p) => (side.members.includes(p.pid)
      ? { screen: 'hangman', title: 'Your turn: pick a letter', used: [...used] }
      : { screen: 'wait', title: `${side.name}'s turn`, msg: 'Watch the TV' });
    refreshPhones();
    H.inputHandler = (p, d) => {
      if (!side.members.includes(p.pid)) return;
      if (d.kind === 'letter') { const ch = String(d.value || '').toUpperCase(); if (/^[A-Z]$/.test(ch) && !used.has(ch)) done({ type: 'letter', ch, pid: p.pid }); }
      else if (d.kind === 'solve') done({ type: 'solve', pid: p.pid });
    };
    const stop = runTimer(seconds, () => done(null));
    return () => { stop(); H.inputHandler = null; };
  });
}
GAMES.hangman = async function () {
  const words = freshPick('hangman', window.QUESTIONS.hangman, 6).map((w) => String(w).toUpperCase().replace(/[^A-Z ]/g, '').trim());
  const order = sides().filter((s) => s.members.some((pid) => H.players.get(pid)?.connected));
  const MAX = 12; let turn = rand(order.length);
  for (let n = 0; n < words.length; n++) {
    const word = words[n], need = new Set(word.replace(/ /g, '').split(''));
    const used = new Set(); let wrongs = 0, solved = null;
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">Word ${n + 1} of ${words.length} · ${word.split(' ').length > 1 ? word.split(' ').length + ' words' : '1 word'}</div>
      <div class="hangwrap"><div id="gal"></div><div><div class="hword" id="hw"></div><div class="hused" id="hu"></div></div></div>
      <div style="width:min(60vw,40em)">${timerHTML()}</div><div class="banner" id="banner"></div></div>`;
    const draw = (final) => {
      $('#gal').innerHTML = gallowsSVG(wrongs);
      $('#hw').innerHTML = word.split(' ').map((wd) => `<div class="hwd">${wd.split('').map((ch) => `<span class="hl ${used.has(ch) || final ? 'on' : ''} ${final && !used.has(ch) ? 'miss' : ''}">${used.has(ch) || final ? ch : ''}</span>`).join('')}</div>`).join('');
      $('#hu').innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) => `<span class="${used.has(ch) ? (need.has(ch) ? 'ok' : 'no') : ''}">${ch}</span>`).join('');
    };
    draw(false);
    setView(() => ({ screen: 'wait', title: `Hangman: word ${n + 1}`, msg: 'Look at the TV…' }));
    await sleep(1200);
    while (wrongs < MAX && !solved) {
      const side = order[turn % order.length];
      banner(`<span style="color:${side.color}">■</span> ${esc(side.name)}'s turn`);
      const act = await hangTurn(side, used, 25);
      if (!act) { banner(`⏰ ${esc(side.name)} ran out of time`); turn++; await sleep(900); continue; }
      if (act.type === 'letter') {
        used.add(act.ch);
        const count = word.split('').filter((c) => c === act.ch).length;
        if (count) {
          awardSide(side.id, 10 * count); SFX.good(); draw(false);
          if ([...need].every((c) => used.has(c))) { solved = { side, pid: act.pid, pts: 50 }; awardSide(side.id, 50); break; }
          banner(`✅ ${count} × ${act.ch}! ${esc(side.name)} goes again (+${10 * count})`); await sleep(1100);
        } else { wrongs++; SFX.bad(); draw(false); banner(`❌ No ${act.ch}`); turn++; await sleep(1100); }
      } else {
        banner(`🧠 ${pname(act.pid)} is solving…`);
        const g = await askText(act.pid, { prompt: 'Solve it!', seconds: 25, maxLen: 40, upper: true, placeholder: 'Type the whole thing' });
        if (String(g || '').toUpperCase().replace(/[^A-Z]/g, '') === word.replace(/ /g, '')) {
          const hidden = word.replace(/ /g, '').split('').filter((c) => !used.has(c)).length;
          solved = { side, pid: act.pid, pts: 50 + 10 * hidden }; awardSide(side.id, solved.pts); break;
        }
        wrongs++; SFX.bad(); draw(false); banner(`❌ “${esc(g || 'no answer')}” is wrong`); turn++; await sleep(1300);
      }
    }
    draw(true);
    if (solved) { SFX.good(); banner(`🎉 <span class="g">${esc(solved.side.name)}</span> got it: <span class="y">${esc(word)}</span> (+${solved.pts})`); turn++; }
    else { SFX.bad(); banner(`💀 Hanged! It was <span class="y">${esc(word)}</span>`); }
    setView((p) => (solved && solved.side.members.includes(p.pid) ? { screen: 'wait', title: `🎉 Solved! +${solved.pts}`, msg: word } : { screen: 'wait', title: `It was ${word}`, msg: '' }));
    await waitControl([{ id: 'next', label: n < words.length - 1 ? 'Next word ▶' : 'See results ▶' }]);
  }
};

/* ---------------- GUESS THE COUNTRY ---------------- */
async function clueGame({ key, items, noun, unit = 'fact', question, placeholder, logLabel, reveal, match }) {
  const cs = freshPick(key, items, 6);
  const PTS = [100, 80, 60, 40, 20];
  for (let n = 0; n < cs.length; n++) {
    const c = cs[n], names = [c.name, ...(c.alt || [])];
    let shown = 0;
    const solved = new Map(), wrongN = {}, lastMsg = {}, lastT = {}, lastG = {}, tick = {};
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">${noun} ${n + 1} of ${cs.length} · guess as often as you like. Earlier = more points</div>
      <div class="facts" id="facts">${c.facts.slice(0, HARD() ? 4 : 5).map((f, i) => `<div class="fact" id="f${i}"><span class="fnum">${i + 1}</span><span class="ftxt"></span><span class="fpts">${PTS[i]}</span></div>`).join('')}</div>
      <div style="width:min(60vw,44em)">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    const chips = () => {
      $('#locked').innerHTML = connectedPids().map((pid) => { const p = H.players.get(pid), s = solved.get(pid); return `<span class="chip ${s ? 'ok' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${s ? ` ✓ ${unit} ${s.fact}` : wrongN[pid] ? ` ✕${wrongN[pid]}` : ''}</span>`; }).join('');
    };
    const allDone = () => connectedPids().every((pid) => solved.has(pid));
    H.viewFn = (p) => (solved.has(p.pid)
      ? { screen: 'wait', title: `✅ Got it! +${solved.get(p.pid).pts}`, msg: 'Keep it secret… waiting for the others' }
      : { screen: 'text', title: question, msg: lastMsg[p.pid] || `Watch the ${unit}s on the TV. Guess as many times as you like.`, n: wrongN[p.pid] || 0, k: tick[p.pid] || 0, maxLen: 30, placeholder });
    const onGuess = (p, d) => {
      if (d.kind !== 'answer' || solved.has(p.pid) || !shown) return;
      const now = Date.now(); if (lastT[p.pid] && now - lastT[p.pid] < 1000) { wrongN[p.pid] = (wrongN[p.pid] || 0); lastMsg[p.pid] = '⏳ Too quick! Wait a second, then try again.'; tick[p.pid] = (tick[p.pid] || 0) + 1; sendView(p); return; }
      lastT[p.pid] = now;
      const g = String(d.value || '').trim();
      if (g && (match ? match(g, c) : fuzzyMatch(g, names))) { const pts = PTS[shown - 1]; solved.set(p.pid, { pts, fact: shown }); awardEach(p.pid, pts); SFX.lock(); }
      else { lastG[p.pid] = g; wrongN[p.pid] = (wrongN[p.pid] || 0) + 1; lastMsg[p.pid] = `❌ Not “${g || '…'}”. Try again!`; }
      chips(); sendView(p);
    };
    chips();
    const NCL = HARD() ? 4 : 5;
    for (shown = 1; shown <= NCL; shown++) {
      const el = $('#f' + (shown - 1)); el.classList.add('open', 'pop'); el.querySelector('.ftxt').textContent = c.facts[shown - 1]; SFX.reveal();
      refreshPhones();
      const secs = hardT(shown < NCL ? 15 : 20, 0.75);
      await pend((done) => {
        H.inputHandler = (p, d) => { onGuess(p, d); if (allDone()) done(); };
        setControls([{ id: 'next', label: shown < NCL ? `Next ${unit} ▶` : 'Reveal answer ▶' }]);
        H.onControl = () => done();
        const stop = runTimer(secs, done);
        if (allDone()) setTimeout(done, 0);
        return () => { stop(); H.inputHandler = null; H.onControl = null; setControls([]); };
      });
      if (allDone()) break;
    }
    for (let i = 0; i < (HARD() ? 4 : 5); i++) { const el = $('#f' + i); if (el && !el.classList.contains('open')) { el.classList.add('open'); el.querySelector('.ftxt').textContent = c.facts[i]; } }
    SFX.good();
    logQ(logLabel(c), c.name, connectedPids(), (pid) => ({ ok: solved.has(pid), yours: lastG[pid] || 'No answer' }));
    banner(reveal(c));
    setView((p) => { const s = solved.get(p.pid); return s ? { screen: 'wait', title: `✅ ${c.name}! +${s.pts}`, msg: `You got it after ${unit} ${s.fact}` } : { screen: 'wait', title: `It was ${c.name}`, msg: 'No points this time' }; });
    await autoNext(n < cs.length - 1 ? `Next ${noun.toLowerCase()} ▶` : 'See results ▶');
  }
}
GAMES.country = () => clueGame({
  key: 'country', items: window.QUESTIONS.countries, noun: 'Country', unit: 'fact', question: 'Which country is it?', placeholder: 'Country name',
  logLabel: (c) => `Country with: “${c.facts[0]}”`,
  reveal: (c) => `<span style="font-size:1.6em">${esc(c.flag || '')}</span> It's <span class="y">${esc(c.name)}</span>!`,
});
GAMES.bible = () => clueGame({
  key: 'bible', items: window.QUESTIONS.bibleChars, noun: 'Character', unit: 'clue', question: 'Who is this Bible character?', placeholder: 'Name',
  logLabel: (c) => `Bible character: “${c.facts[0]}”`,
  reveal: (c) => `📖 It's <span class="y">${esc(c.name)}</span>!`,
});

/* ---------------- GUESS THE SUPERHERO (Marvel / DC / Combined) ---------------- */
// Numbered books must match the number exactly (1 Samuel ≠ 2 Samuel), then the name loosely.
function bibleBookMatch(g, c) {
  const numOf = (s) => {
    const m = String(s).trim().toLowerCase().match(/^(1|2|3|i{1,3}|first|second|third|1st|2nd|3rd)\b\s*/);
    if (!m) return { n: 0, rest: String(s) };
    const n = { 1: 1, i: 1, first: 1, '1st': 1, 2: 2, ii: 2, second: 2, '2nd': 2, 3: 3, iii: 3, third: 3, '3rd': 3 }[m[1]];
    return { n, rest: String(s).trim().slice(m[0].length) };
  };
  const G = numOf(g);
  return [c.name, ...(c.alt || [])].some((nm) => { const A = numOf(nm); return A.n === G.n && fuzzyMatch(G.rest, [A.rest]); });
}
GAMES.biblebook = () => clueGame({
  key: 'biblebook', items: window.QUESTIONS.bibleBooks, noun: 'Book', unit: 'clue',
  question: '📖 Which book of the Bible?', placeholder: 'e.g. Genesis or 1 Kings',
  logLabel: (c) => 'Bible book', reveal: (c) => `It was <span class="y">${esc(c.name)}</span>`, match: bibleBookMatch,
});

/* ---------------- UNSCRAMBLE THE COUNTRY ---------------- */
const COUNTRY_ALTS = { 'United Kingdom': ['UK', 'Great Britain', 'Britain'], 'United States': ['USA', 'US', 'America', 'United States of America'], 'Czech Republic': ['Czechia'], 'United Arab Emirates': ['UAE'], 'Ivory Coast': ["Cote d'Ivoire"], Eswatini: ['Swaziland'], 'Republic of the Congo': ['Congo'], Myanmar: ['Burma'] };
GAMES.unscramble = async function () {
  const names = Object.keys(REGION_OF).filter((n) => /^[A-Za-z ]+$/.test(n));
  const picks = freshPick('unscramble', names, 10);
  const SECS = hardT(45, 0.75);
  const scrambleWord = (w) => { if (w.length < 2) return w; let s; let tries = 0; do { s = shuffle(w.split('')).join(''); } while (s === w && ++tries < 20); return s; };
  for (let n = 0; n < picks.length; n++) {
    const name = picks[n], answers = [name, ...(COUNTRY_ALTS[name] || [])];
    const words = name.toUpperCase().split(' ');
    const scr = words.map(scrambleWord);
    const tiles = (ws, cls = '') => `<div class="usc">${ws.map((w) => `<div class="uword">${w.split('').map((ch) => `<span class="utile ${cls}">${ch}</span>`).join('')}</div>`).join('')}</div>`;
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">Country ${n + 1} of ${picks.length} · ${words.length > 1 ? words.length + ' words' : name.length + ' letters'} · guess as often as you like</div>
      <div id="uscr">${tiles(scr)}</div><div class="subtitle" id="uhint"></div>
      <div style="width:min(60vw,44em)">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    const solved = new Map(), wrongN = {}, lastMsg = {}, lastT = {}, lastG = {}, tick = {};
    let hint = '';
    const t0 = performance.now();
    const ptsNow = () => Math.max(30, Math.round(100 - 70 * ((performance.now() - t0) / 1000) / SECS));
    const chips = () => { $('#locked').innerHTML = connectedPids().map((pid) => { const p = H.players.get(pid), s = solved.get(pid); return `<span class="chip ${s ? 'ok' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${s ? ' ✓' : wrongN[pid] ? ` ✕${wrongN[pid]}` : ''}</span>`; }).join(''); };
    const allDone = () => connectedPids().every((pid) => solved.has(pid));
    H.viewFn = (p) => (solved.has(p.pid) ? { screen: 'wait', title: `✅ Got it! +${solved.get(p.pid)}`, msg: 'Keep it secret… waiting for the others' }
      : { screen: 'text', title: '🔀 Unscramble the country', letters: scr.join(' ').split(''), msg: lastMsg[p.pid] || (hint ? `💡 ${hint}` : 'Type the country. Guess as many times as you like.'), n: wrongN[p.pid] || 0, k: tick[p.pid] || 0, maxLen: 40, placeholder: 'Country' });
    chips(); refreshPhones();
    await pend((done) => {
      H.inputHandler = (p, d) => {
        if (d.kind !== 'answer' || solved.has(p.pid)) return;
        const now = Date.now(); if (lastT[p.pid] && now - lastT[p.pid] < 1000) { lastMsg[p.pid] = '⏳ Too quick! Wait a second, then try again.'; tick[p.pid] = (tick[p.pid] || 0) + 1; sendView(p); return; }
        lastT[p.pid] = now;
        const g = String(d.value || '').trim();
        if (g && fuzzyMatch(g, answers)) { const pts = ptsNow(); solved.set(p.pid, pts); awardEach(p.pid, pts); SFX.lock(); }
        else { lastG[p.pid] = g; wrongN[p.pid] = (wrongN[p.pid] || 0) + 1; lastMsg[p.pid] = `❌ Not “${g || '…'}”. Try again!`; }
        chips(); sendView(p);
        if (allDone()) done();
      };
      setControls([{ id: 'next', label: 'Reveal answer ▶' }]);
      H.onControl = () => done();
      const ht = HARD() ? null : setTimeout(() => { hint = `It starts with ${words.map((w) => w[0]).join(' … ')}`; $('#uhint').textContent = '💡 ' + hint; SFX.reveal(); refreshPhones(); }, SECS * 500);
      const stop = runTimer(SECS, done);
      return () => { stop(); clearTimeout(ht); H.inputHandler = null; H.onControl = null; setControls([]); };
    });
    $('#uscr').innerHTML = tiles(words, 'on');
    SFX.good();
    logQ(`Unscramble: ${scr.join(' ')}`, name, connectedPids(), (pid) => ({ ok: solved.has(pid), yours: lastG[pid] || 'No answer' }));
    banner(`It was <span class="y">${esc(name)}</span>${solved.size ? ` · solved by ${[...solved.keys()].map(pname).join(', ')}` : ''}`);
    setView((p) => { const s = solved.get(p.pid); return s ? { screen: 'wait', title: `✅ ${name}! +${s}`, msg: '' } : { screen: 'wait', title: `It was ${name}`, msg: 'No points this time' }; });
    await autoNext(n < picks.length - 1 ? 'Next country ▶' : 'See results ▶');
  }
};

GAMES.superhero = async function () {
  stage.innerHTML = `<div class="center"><div style="font-size:5em" class="pop">🦸</div><div class="title">Pick your universe</div>
    <div class="subtitle">Host or captain: choose Marvel, DC or Combined</div></div>`;
  setView(() => ({ screen: 'wait', title: '🦸 Marvel or DC?', msg: 'The captain is choosing…' }));
  const mode = await waitControl([{ id: 'marvel', label: '🔴 Marvel' }, { id: 'dc', label: '🔵 DC' }, { id: 'both', label: '⚡ Combined' }]);
  const items = window.QUESTIONS.heroes.filter((h) => mode === 'both' || h.u === mode);
  const uni = { marvel: 'Marvel', dc: 'DC' };
  await clueGame({
    key: 'hero-' + mode, items, noun: 'Character', unit: 'clue', question: `Who is this ${mode === 'both' ? 'Marvel or DC' : uni[mode]} character?`, placeholder: 'Hero or villain',
    logLabel: (c) => `${uni[c.u]}: “${c.facts[0]}”`,
    reveal: (c) => `🦸 It's <span class="y">${esc(c.name)}</span>! <span style="color:var(--muted)">(${uni[c.u]})</span>`,
  });
};

/* ---------------- WHO SAID IT? (Bible edition) ---------------- */
GAMES.biblequote = () => guessQuiz({
  key: 'biblequote', items: window.QUESTIONS.bibleQuotes, ask: 'Who said it?', secs: 25, after: 10, context: (it) => it.ctx,
  label: (it) => `“${it.q}”`,
  prompt: (it) => `<div class="quote">“${esc(it.q)}”<small>${esc(it.ref)} (KJV)</small></div>`,
});

/* ---------------- MASTERMIND (quiz show) ---------------- */
function chairAnswer(side, opts, title) {
  return pend((done) => {
    H.viewFn = (p) => (side.members.includes(p.pid)
      ? { screen: 'choice', title, options: [...opts.map((t, k) => ({ L: 'ABC'[k], text: t })), { L: '⏭', text: 'Pass' }] }
      : { screen: 'wait', title: `🪑 ${side.name} is in the black chair`, msg: 'Shh… watch the TV' });
    refreshPhones();
    H.inputHandler = (p, d) => { if (d.kind === 'answer' && side.members.includes(p.pid)) done(+d.value); };
    const t = setTimeout(() => done(opts.length), 15000);
    return () => { clearTimeout(t); H.inputHandler = null; };
  });
}
GAMES.mastermind = async function () {
  const Q = window.QUESTIONS;
  const all = [...(Q.mastermind || []), ...Q.chase, ...Q.millionaire.map((q) => ({ q: q.q, a: q.a.slice(0, 3) }))];
  const uniq = [...new Map(all.map((x) => [x.q, x])).values()];
  const mmSeen = seenGet('mastermind');
  let pool = [...shuffle(uniq.filter((x) => !mmSeen.has(itemId(x)))), ...shuffle(uniq.filter((x) => mmSeen.has(itemId(x))))];
  let qi = 0;
  const nextQ = () => {
    const x = pool[qi++ % pool.length];
    if (mmSeen.size >= uniq.length) mmSeen.clear();
    mmSeen.add(itemId(x)); seenSave('mastermind', mmSeen);
    return x;
  };
  const order = sides().filter((s) => s.members.some((pid) => H.players.get(pid)?.connected));
  const SECS = 60;
  for (let t = 0; t < order.length; t++) {
    const side = order[t];
    stage.innerHTML = `<div class="mm"><div class="spot"></div>
      <div class="mmhead"><div class="subtitle" style="margin:0">Contender ${t + 1} of ${order.length}</div>
      <div class="title">🪑 ${esc(side.name)}</div><div class="subtitle">Specialist subject: <b style="color:var(--gold)">General Knowledge</b> · ${SECS} seconds</div></div>
      <div id="mmq"></div><div style="width:min(60vw,44em)" id="mmt"></div>
      <div class="mmscore"><div><span id="mms">0</span><small>points</small></div><div><span id="mmp">0</span><small>passes</small></div></div>
      <div class="banner" id="banner"></div></div>`;
    setView((p) => (side.members.includes(p.pid) ? { screen: 'wait', title: '🪑 Take the black chair', msg: `${SECS} seconds of quick-fire questions. Tap A, B or C, or Pass.` } : { screen: 'wait', title: `🪑 ${side.name} is up next`, msg: 'Watch the TV' }));
    await waitControl([{ id: 'go', label: '⏱ Start the clock' }]);
    let score = 0, passes = 0, timeUp = false;
    $('#mmt').innerHTML = timerHTML();
    const stopT = runTimer(SECS, () => { timeUp = true; banner("<span class='y'>⏰ I've started, so I'll finish…</span>"); });
    try {
      let qn = 0;
      while (!timeUp) {
        const q = nextQ(), opts = shuffle(q.a), correct = opts.indexOf(q.a[0]);
        qn++;
        $('#mmq').innerHTML = `<div class="qbox" style="font-size:1.6em">${esc(q.q)}</div><div class="opts three">${opts.map((o, k) => `<div class="opt" id="opt${k}"><span class="L">${'ABC'[k]}:</span> ${esc(o)}</div>`).join('')}</div>`;
        const a = await chairAnswer(side, opts, `Question ${qn}`);
        if (a === opts.length) { passes++; SFX.reveal(); $(`#opt${correct}`).classList.add('correct'); }
        else if (a === correct) { score++; SFX.good(); $(`#opt${correct}`).classList.add('correct'); }
        else { SFX.bad(); const el = $(`#opt${a}`); if (el) el.classList.add('wrong'); $(`#opt${correct}`).classList.add('correct'); }
        $('#mms').textContent = score; $('#mmp').textContent = passes;
        logQ(q.q, opts[correct], side.members.filter((pid) => H.players.get(pid)), (pid) => ({ ok: a === correct, pass: a === opts.length, yours: a === opts.length ? 'Passed' : (opts[a] || 'No answer') }));
        await sleep(650);
      }
    } finally { stopT(); }
    awardSide(side.id, score * 20);
    $('#mmq').innerHTML = ''; $('#mmt').innerHTML = '';
    banner(`🪑 <span class="y">${esc(side.name)}</span> scored <b>${score}</b> with ${passes} pass${passes === 1 ? '' : 'es'} (+${score * 20})`);
    SFX.good();
    setView((p) => (side.members.includes(p.pid) ? { screen: 'wait', title: `You scored ${score}`, msg: `${passes} passes · +${score * 20} points` } : { screen: 'wait', title: `${side.name} scored ${score}`, msg: '' }));
    await waitControl([{ id: 'next', label: t < order.length - 1 ? 'Next contender ▶' : 'See results ▶' }]);
  }
};

/* ---------------- GUESS THE ... (shared 4-option quiz engine) ---------------- */
/* ---------------- DIFFICULTY ---------------- */
const HARD = () => H.diff !== 'normal';
const hardT = (s, f = 0.7) => (HARD() ? Math.max(8, Math.round(s * f)) : s);
const REGIONS = {
  'West Africa': 'Benin|Burkina Faso|Gambia|Ghana|Guinea|Ivory Coast|Liberia|Mali|Mauritania|Niger|Nigeria|Senegal|Sierra Leone|Togo',
  'Central & East Africa': 'Cameroon|Central African Republic|Chad|DR Congo|Gabon|Republic of the Congo|Eritrea|Ethiopia|Kenya|Rwanda|Somalia|South Sudan|Sudan|Tanzania|Uganda|Angola',
  'Southern Africa': 'Botswana|Eswatini|Lesotho|Madagascar|Malawi|Mauritius|Mozambique|Namibia|Seychelles|South Africa|Zambia|Zimbabwe',
  'North Africa': 'Algeria|Egypt|Libya|Morocco|Tunisia',
  'Middle East': 'Bahrain|Iran|Iraq|Israel|Jordan|Kuwait|Lebanon|Oman|Qatar|Saudi Arabia|Syria|United Arab Emirates|Yemen|Turkey|Cyprus',
  'Western Europe': 'Austria|Belgium|France|Germany|Ireland|Luxembourg|Netherlands|Switzerland|United Kingdom|Portugal|Spain|Italy|Malta|Greece',
  'Northern Europe': 'Denmark|Estonia|Finland|Iceland|Latvia|Lithuania|Norway|Sweden',
  'Eastern Europe & Balkans': 'Albania|Belarus|Bosnia and Herzegovina|Bulgaria|Croatia|Czech Republic|Hungary|Moldova|Montenegro|North Macedonia|Poland|Romania|Russia|Serbia|Slovakia|Slovenia|Ukraine',
  'Central Asia & Caucasus': 'Afghanistan|Armenia|Azerbaijan|Georgia|Kazakhstan|Kyrgyzstan|Tajikistan|Uzbekistan|Mongolia',
  'South Asia': 'Bangladesh|Bhutan|India|Maldives|Nepal|Pakistan|Sri Lanka',
  'East & South-East Asia': 'Cambodia|China|Indonesia|Japan|Laos|Malaysia|Myanmar|Philippines|Singapore|South Korea|Thailand|Vietnam',
  'Oceania': 'Australia|Fiji|New Zealand|Papua New Guinea|Samoa|Vanuatu',
  'North & Central America': 'Canada|United States|Mexico|Costa Rica|El Salvador|Guatemala|Honduras|Nicaragua|Panama',
  'Caribbean': 'Bahamas|Barbados|Cuba|Dominican Republic|Haiti|Jamaica|Trinidad and Tobago',
  'South America': 'Argentina|Bolivia|Brazil|Chile|Colombia|Ecuador|Guyana|Paraguay|Peru|Uruguay|Venezuela',
};
const REGION_OF = {};
Object.entries(REGIONS).forEach(([r, list]) => list.split('|').forEach((c) => { REGION_OF[c] = r; }));
// Hard-mode wrong answers: pick ones that are close to the right one.
function hardDistractors(it, items, pool, similar) {
  const near = pool.filter((x) => similar(x));
  const out = pick(near, Math.min(3, near.length));
  if (out.length < 3) out.push(...pick(pool.filter((x) => !out.includes(x)), 3 - out.length));
  return out;
}

async function guessQuiz({ key, items, n = 10, secs = 20, prompt, ask, label, context, after = 5, similar, fixedSecs }) {
  secs = fixedSecs || hardT(secs);
  const qs = freshPick(key, items, n);
  const allAnswers = [...new Set(items.map((x) => x.a))];
  for (let i = 0; i < qs.length; i++) {
    const it = qs[i];
    const ban = new Set([it.a, ...(it.also || [])]);
    const pool = allAnswers.filter((x) => !ban.has(x));
    const opts = it.opts ? shuffle(it.opts.slice()) : shuffle([it.a, ...(HARD() && similar ? hardDistractors(it, items, pool, (x) => similar(it, x, items)) : pick(pool, 3))]);
    const correct = opts.indexOf(it.a);
    const elig = connectedPids();
    stage.innerHTML = `<div class="cd">
      <div class="subtitle" style="margin:0">Question ${i + 1} of ${qs.length} · ${esc(ask)}</div>
      <div class="gprompt pop">${prompt(it)}</div>
      <div class="opts" style="width:min(100%,52em)">${opts.map((t, k) => `<div class="opt" id="opt${k}"><span class="L">${'ABCD'[k]}:</span> ${esc(t)}<span class="who"></span></div>`).join('')}</div>
      <div style="width:min(70vw,52em)">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div><div class="ctx" id="ctx"></div></div>`;
    lockedChips(elig, null);
    setView(() => ({ screen: 'wait', title: `Question ${i + 1}`, msg: 'Look at the TV…' }));
    await sleep(1500);
    const answers = await collect({
      seconds: secs, eligible: elig,
      view: () => ({ screen: 'choice', title: `${ask} (${i + 1}/${qs.length})`, options: opts.map((t, k) => ({ L: 'ABCD'[k], text: t })) }),
      onAnswer: (p, a) => lockedChips(elig, a),
    });
    const res = {}, winners = [];
    for (const [pid, a] of answers) {
      const ok = a.value === correct;
      const pts = ok ? 50 + Math.round(50 * Math.max(0, 1 - a.ms / (secs * 1000))) : 0;
      if (ok) { awardEach(pid, pts); winners.push(pid); }
      res[pid] = { ok, pts };
      const who = $(`#opt${a.value} .who`), p = H.players.get(pid);
      if (who && p) who.insertAdjacentHTML('beforeend', `<span style="background:${p.color}"></span>`);
    }
    opts.forEach((_, k) => $(`#opt${k}`).classList.add(k === correct ? 'correct' : 'wrong'));
    logQ((label ? label(it) : it.q), opts[correct], elig, (pid) => { const x = answers.get(pid); return { ok: !!x && !x.pass && x.value === correct, pass: !!(x && x.pass), yours: !x ? 'No answer' : x.pass ? 'Passed' : opts[x.value] }; });
    if (winners.length) SFX.good(); else SFX.bad();
    banner(winners.length ? `<span class="g">✅ ${winners.map(pname).join(', ')}</span>` : '<span class="r">Nobody got that one!</span>');
    const cx = context ? context(it) : '';
    if (cx) { const cd = $('.cd'); if (cd) cd.classList.add('revealed'); const el = $('#ctx'); if (el) { el.textContent = cx; el.classList.add('pop'); } $('#locked').innerHTML = ''; }
    setView((p) => { const r = res[p.pid]; const m2 = cx ? ' · ' + cx : ''; return !r ? { screen: 'wait', title: '⏱️ Too slow!', msg: `It was ${it.a}${m2}` } : r.ok ? { screen: 'wait', title: `✅ Correct! +${r.pts}`, msg: cx || it.a } : { screen: 'wait', title: '❌ Wrong', msg: `It was ${it.a}${m2}` }; });
    await autoNext(i < qs.length - 1 ? 'Next question ▶' : 'See results ▶', after);
  }
}
const firstOf = (items, a) => items.find((x) => x.a === a);
GAMES.postcode = () => guessQuiz({
  similar: (it, x, items) => (firstOf(items, x)?.q || '')[0] === it.q[0],
  key: 'postcode', items: window.QUESTIONS.postcodes, ask: 'Which town or city is this postcode area?', label: (it) => `Postcode area ${it.q}`,
  prompt: (it) => `<div class="pcode">${esc(it.q)}1<span>${rand(9) + 1}${'ABDEFGHJLNPQRSTUWXYZ'[rand(20)]}${'ABDEFGHJLNPQRSTUWXYZ'[rand(20)]}</span></div>`,
});
GAMES.londonpc = () => guessQuiz({
  key: 'londonpc', items: window.QUESTIONS.londonPostcodes, ask: 'Which part of London is this postcode?', label: (it) => `London postcode ${it.q}`,
  similar: (it, x, items) => (firstOf(items, x)?.q || '').replace(/\d+/g, '') === it.q.replace(/\d+/g, ''),
  prompt: (it) => `<div class="pcode">${esc(it.q)}<span> ${rand(9) + 1}${'ABDEFGHJLNPQRSTUWXYZ'[rand(20)]}${'ABDEFGHJLNPQRSTUWXYZ'[rand(20)]}</span></div>`,
});
GAMES.currency = () => guessQuiz({
  similar: (it, x) => REGION_OF[x] && REGION_OF[x] === REGION_OF[it.a],
  key: 'currency', items: window.QUESTIONS.currencies, ask: 'Which country uses this currency?', label: (it) => `${it.sym} ${it.name}`,
  prompt: (it) => `<div class="cur"><div class="sym">${esc(it.sym)}</div><div class="cname">${esc(it.name)}</div></div>`,
});
GAMES.dialling = () => guessQuiz({
  similar: (it, x) => (REGION_OF[x] && REGION_OF[x] === REGION_OF[it.a]),
  key: 'dialling', items: window.QUESTIONS.dialling, ask: 'Which country has this dialling code?', label: (it) => `Dialling code ${it.q}`,
  prompt: (it) => `<div class="dial">📞 <b>${esc(it.q)}</b></div>`,
});
GAMES.airport = () => guessQuiz({
  similar: (it, x, items) => { const i = items.indexOf(it), j = items.findIndex((y) => y.a === x); return Math.abs(i - j) <= 10; },
  key: 'airport', items: window.QUESTIONS.airports, ask: 'Which airport has this code?',
  label: (it) => `Airport code ${it.q}`,
  prompt: (it) => `<div class="bpass"><span class="bp1">✈ BOARDING PASS</span><span class="bpcode">${esc(it.q)}</span><span class="bp1">DESTINATION ???</span></div>`,
});
GAMES.outline = async function () {
  if (!window.OUTLINES) {
    stageMsg('🗺️ Loading the map…', 'One moment');
    try { const r = await fetch('outlines.json?v=37'); window.OUTLINES = await r.json(); } catch (e) { window.OUTLINES = null; }
  }
  if (!window.OUTLINES || !window.OUTLINES.length) { stageMsg("Couldn't load the country outlines", 'Check the internet connection and try again.'); await waitControl([{ id: 'next', label: 'Back ▶' }]); return; }
  return guessQuiz({
    key: 'outline', items: window.OUTLINES, ask: 'Which country is this?', label: (it) => `Outline of ${it.a}`,
    similar: (it, x) => REGION_OF[x] && REGION_OF[x] === REGION_OF[it.a],
    prompt: (it) => `<svg class="outline" viewBox="-10 -10 420 420"><path d="${it.d}"/></svg>`,
  });
};
const BOROUGH_AREA = {};
Object.entries({
  Central: 'City of London|Westminster|Camden|Islington|Southwark|Lambeth',
  North: 'Barnet|Enfield|Haringey|Waltham Forest',
  East: 'Barking and Dagenham|Havering|Redbridge|Newham|Tower Hamlets|Hackney',
  'South-East': 'Bexley|Bromley|Greenwich|Lewisham',
  South: 'Croydon|Sutton|Merton|Wandsworth|Kingston upon Thames',
  West: 'Brent|Ealing|Harrow|Hillingdon|Hounslow|Richmond upon Thames|Hammersmith and Fulham|Kensington and Chelsea',
}).forEach(([k, v]) => v.split('|').forEach((b) => { BOROUGH_AREA[b] = k; }));
GAMES.borough = async function () {
  if (!window.BOROUGHS) {
    stageMsg('🗺️ Loading the map…', 'One moment');
    try { const r = await fetch('boroughs.json?v=39'); window.BOROUGHS = await r.json(); } catch (e) { window.BOROUGHS = null; }
  }
  if (!window.BOROUGHS || !window.BOROUGHS.length) { stageMsg("Couldn't load the borough outlines", 'Check the internet connection and try again.'); await waitControl([{ id: 'next', label: 'Back ▶' }]); return; }
  return guessQuiz({
    key: 'borough', items: window.BOROUGHS, ask: 'Which London borough is this?', label: (it) => `Outline of ${it.a}`,
    similar: (it, x) => BOROUGH_AREA[x] && BOROUGH_AREA[x] === BOROUGH_AREA[it.a],
    prompt: (it) => `<svg class="outline" viewBox="-10 -10 420 420"><path d="${it.d}"/></svg>`,
  });
};
/* ---------------- NUMBER SEQUENCES ---------------- */
function makeSequence(hard) {
  const R = (lo, hi) => lo + rand(hi - lo + 1);
  const ordinal = (k) => k + (k % 10 === 1 && k !== 11 ? 'st' : k % 10 === 2 && k !== 12 ? 'nd' : k % 10 === 3 && k !== 13 ? 'rd' : 'th');
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113];
  const easy = [
    () => { const a = R(1, 20), d = R(2, 9), t = [0, 1, 2, 3, 4].map((k) => a + k * d); return { t, ans: a + 5 * d, why: `Add ${d} each time: ${t[4]} + ${d} = ${a + 5 * d}.`, near: [a + 5 * d + 1, a + 5 * d - 1, a + 6 * d, a + 5 * d + d - 1] }; },
    () => { const a = R(60, 120), d = R(3, 12), t = [0, 1, 2, 3, 4].map((k) => a - k * d); return { t, ans: a - 5 * d, why: `Take away ${d} each time: ${t[4]} − ${d} = ${a - 5 * d}.`, near: [a - 5 * d + 1, a - 5 * d - 1, a - 6 * d, a - 4 * d - 2] }; },
    () => { const a = R(1, 5), r = [2, 3][rand(2)], t = [0, 1, 2, 3].map((k) => a * r ** k); const ans = a * r ** 4; return { t, ans, why: `Multiply by ${r} each time: ${t[3]} × ${r} = ${ans}.`, near: [t[3] + (t[3] - t[2]), ans + r, ans - a, ans * 2 / r + t[3]] }; },
    () => { const n = R(1, 6), t = [0, 1, 2, 3, 4].map((k) => (n + k) ** 2); const ans = (n + 5) ** 2; return { t, ans, why: `Square numbers: ${n}², ${n + 1}², ${n + 2}²… so next is ${n + 5}² = ${ans}.`, near: [ans - 1, ans + 1, t[4] + (t[4] - t[3]), ans + 2] }; },
    () => { const a = R(1, 10), s = R(1, 3), t = [a]; for (let k = 0; k < 4; k++) t.push(t[k] + s + k); const ans = t[4] + s + 4; return { t, ans, why: `The gap grows by 1 each time (+${s}, +${s + 1}, +${s + 2}, +${s + 3}), so add ${s + 4}: ${t[4]} + ${s + 4} = ${ans}.`, near: [ans - 1, ans + 1, t[4] + s + 3, ans + 2] }; },
    () => { const a = R(1, 4), b = R(a, a + 4), t = [a, b]; while (t.length < 6) t.push(t.at(-1) + t.at(-2)); const ans = t[4] + t[5]; return { t, ans, why: `Each number is the two before it added together: ${t[4]} + ${t[5]} = ${ans}.`, near: [ans - 1, ans + 1, t[5] + (t[5] - t[4]), t[5] * 2] }; },
    () => { const d = R(2, 6), a = R(1, 9), t = [0, 1, 2, 3, 4].map((k) => a + k * d * (k % 2 ? 1 : 1)); const s2 = R(2, 5); const tt = [a]; for (let k = 1; k < 6; k++) tt.push(tt[k - 1] + (k % 2 ? d : -s2)); const ans = tt[5] + d; void t; return { t: tt, ans, why: `It goes up ${d}, then down ${s2}, again and again. Next is up ${d}: ${tt[5]} + ${d} = ${ans}.`, near: [tt[5] - s2, ans + 1, ans - 1, tt[5] + d - s2] }; },
  ];
  const tough = [
    () => { const a = R(1, 5), t = [a]; for (let k = 0; k < 4; k++) t.push(t[k] * 2 + 1); const ans = t[4] * 2 + 1; return { t, ans, why: `Double it and add 1: ${t[4]} × 2 + 1 = ${ans}.`, near: [t[4] * 2, ans + 2, t[4] + (t[4] - t[3]), ans - 2] }; },
    () => { const a = R(2, 4), t = [a]; for (let k = 0; k < 4; k++) t.push(t[k] * 3 - 1); const ans = t[4] * 3 - 1; return { t, ans, why: `Multiply by 3 and take away 1: ${t[4]} × 3 − 1 = ${ans}.`, near: [t[4] * 3, ans - 1, t[4] * 3 + 1, ans - 2] }; },
    () => { const a = R(1, 9), b = R(20, 40), d1 = R(2, 5), d2 = -R(1, 4), t = []; for (let k = 0; k < 6; k++) t.push(k % 2 ? b + Math.floor(k / 2) * d2 : a + (k / 2) * d1); const ans = a + 3 * d1; return { t, ans, why: `Two sequences are mixed together. 1st, 3rd, 5th…: ${t[0]}, ${t[2]}, ${t[4]} (+${d1} each time), so next is ${ans}. (2nd, 4th, 6th: ${t[1]}, ${t[3]}, ${t[5]} going down ${-d2}.)`, near: [t[5] + d2, ans + d1, ans - 1, t[5] - (t[4] - t[3])] }; },
    () => { const n = R(1, 4), t = [0, 1, 2, 3].map((k) => (n + k) ** 3); const ans = (n + 4) ** 3; return { t, ans, why: `Cube numbers: ${n}³, ${n + 1}³, ${n + 2}³, ${n + 3}³… so next is ${n + 4}³ = ${ans}.`, near: [(n + 4) ** 2, ans - 1, t[3] + (t[3] - t[2]), ans + n + 4] }; },
    () => { const s = R(0, 12), t = primes.slice(s, s + 5); const ans = primes[s + 5]; return { t, ans, why: `Prime numbers (only divisible by 1 and themselves). After ${t[4]} the next prime is ${ans}.`, near: [ans + 1 === primes[s + 6] ? ans + 2 : ans + 1, ans - 1, t[4] + (t[4] - t[3]), ans + 2] }; },
    () => { const c = [-1, 1, 2, 3][rand(4)], n = R(2, 6), t = [0, 1, 2, 3, 4].map((k) => (n + k) ** 2 + c); const ans = (n + 5) ** 2 + c; return { t, ans, why: `Square numbers ${c > 0 ? 'plus ' + c : 'minus ' + -c}: ${n + 5}² = ${(n + 5) ** 2}, ${c > 0 ? '+ ' + c : '− ' + -c} = ${ans}.`, near: [(n + 5) ** 2, ans + 1, t[4] + (t[4] - t[3]), ans - 2] }; },
    () => { const a = R(1, 5), p = R(2, 5), m = R(2, 3), t = [a]; for (let k = 0; k < 5; k++) t.push(k % 2 ? t[k] * m : t[k] + p); const ans = t[5] + p; return { t, ans, why: `Add ${p}, then multiply by ${m}, and repeat. Next is add ${p}: ${t[5]} + ${p} = ${ans}.`, near: [t[5] * m, ans + 1, ans - 1, t[5] + p * m] }; },
    () => { const t = [1, 2, 6, 24, 120]; return { t, ans: 720, why: 'Multiply by 2, then 3, then 4, then 5… next is × 6: 120 × 6 = 720.', near: [600, 240, 840, 480] }; },
    () => { const m = [3, 5, 7][rand(3)], k = R(4, 6), t = [0, 1, 2, 3].map((i) => m * 2 ** (k - i)); const ans = m * 2 ** (k - 4); return { t, ans, why: `Halve it each time: ${t[3]} ÷ 2 = ${ans}.`, near: [ans - 1, ans + m, t[3] - (t[2] - t[3]), ans * 3] }; },
    () => { const a = R(2, 6), st = R(2, 3), t = [a]; let g = R(1, 3); for (let k = 0; k < 4; k++) { t.push(t[k] + g); g += st; } const ans = t[4] + g; return { t, ans, why: `The gaps go up by ${st} each time (${t.slice(1).map((x, i) => '+' + (x - t[i])).join(', ')}), so the next gap is +${g}: ${t[4]} + ${g} = ${ans}.`, near: [t[4] + g - st, ans + 1, ans - 1, ans + st] }; },
    () => { const s = R(1, 8), t = [0, 1, 2, 3, 4].map((k) => (s + k) * (s + k + 1)); const ans = (s + 5) * (s + 6); return { t, ans, why: `Multiply neighbouring numbers: ${s}×${s + 1}, ${s + 1}×${s + 2}… next is ${s + 5}×${s + 6} = ${ans}.`, near: [(s + 5) ** 2, ans + 2, ans - 2, t[4] + (t[4] - t[3])] }; },
  ];
  const gen = hard && Math.random() < 0.75 ? tough[rand(tough.length)] : easy[rand(easy.length)];
  const g = gen();
  const ans = Math.round(g.ans);
  const wrong = [];
  for (const w of [...g.near, ans + 3, ans - 3, ans + 5, ans + 10, ans - 2]) { const x = Math.round(w); if (x !== ans && x >= 0 && !wrong.includes(x) && wrong.length < 3) wrong.push(x); }
  return { q: g.t.join(', ') + ', ?', a: String(ans), opts: [String(ans), ...wrong.map(String)], ctx: g.why, id: 'seq' + Math.random() };
}
GAMES.sequence = () => {
  const items = Array.from({ length: 10 }, () => makeSequence(HARD()));
  return guessQuiz({
    key: 'seq', items, ask: 'What comes next?', label: (it) => it.q, fixedSecs: HARD() ? 15 : 20, after: 8, context: (it) => it.ctx,
    prompt: (it) => `<div class="seqq">${it.q.split(', ').map((x) => `<span class="${x === '?' ? 'qm' : ''}">${x}</span>`).join('')}</div>`,
  });
};
GAMES.flag = () => guessQuiz({
  similar: (it, x) => REGION_OF[x] && REGION_OF[x] === REGION_OF[it.a],
  key: 'flag', items: window.QUESTIONS.flags, ask: 'Which country does this flag belong to?', label: (it) => 'Flag ' + String.fromCodePoint(...it.iso.toUpperCase().split('').map((c) => 127397 + c.charCodeAt(0))),
  prompt: (it) => `<img class="flagimg" src="https://flagcdn.com/w640/${esc(it.iso)}.png" alt="Flag" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'flagemoji',textContent:String.fromCodePoint(...'${esc(it.iso)}'.toUpperCase().split('').map(c=>127397+c.charCodeAt(0)))}))">`,
});

/* ---------------- THE RIDDLER ---------------- */
GAMES.riddler = async function () {
  const rs = freshPick('riddler', window.QUESTIONS.riddles, 8);
  const SECS = 60, HINT_AT = HARD() ? 45 : 30;
  for (let n = 0; n < rs.length; n++) {
    const r = rs[n], names = [r.a, ...(r.alt || [])];
    const solved = new Map(), wrongN = {}, lastMsg = {}, lastT = {}, lastG = {}, myHint = {}, tick = {};
    const HINT_COST = HARD() ? 50 : 30;
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">Riddle ${n + 1} of ${rs.length} · guess as often as you like. Faster = more points</div>
      <div class="riddle pop">🎩 ${esc(r.q)}</div><div class="rhint" id="rhint"></div>
      <div style="width:min(60vw,44em)">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    const t0 = performance.now();
    const ptsNow = () => Math.max(30, Math.round(100 - 70 * ((performance.now() - t0) / 1000) / SECS));
    const chips = () => { $('#locked').innerHTML = connectedPids().map((pid) => { const p = H.players.get(pid), s = solved.get(pid); return `<span class="chip ${s ? 'ok' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${myHint[pid] ? ' 💡' : ''}${s ? ' ✓' : wrongN[pid] ? ` ✕${wrongN[pid]}` : ''}</span>`; }).join(''); };
    const allDone = () => connectedPids().every((pid) => solved.has(pid));
    let hintShown = false;
    H.viewFn = (p) => (solved.has(p.pid)
      ? { screen: 'wait', title: `✅ Got it! +${solved.get(p.pid)}`, msg: 'Keep it secret… waiting for the others' }
      : { screen: 'text', title: '🎩 What am I?', msg: lastMsg[p.pid] || r.q, n: wrongN[p.pid] || 0, k: tick[p.pid] || 0, maxLen: 40, placeholder: 'Your answer',
          hint: (hintShown || myHint[p.pid]) && r.hint ? r.hint : null,
          hintBtn: !hintShown && !myHint[p.pid] && r.hint ? `💡 Get a hint (−${HINT_COST} pts)` : null });
    chips(); refreshPhones();
    await pend((done) => {
      H.inputHandler = (p, d) => {
        if (solved.has(p.pid)) return;
        if (d.kind === 'hint') { if (!myHint[p.pid] && !hintShown && r.hint) { myHint[p.pid] = true; SFX.reveal(); chips(); } sendView(p); return; }
        if (d.kind !== 'answer') return;
        const now = Date.now(); if (lastT[p.pid] && now - lastT[p.pid] < 1000) { wrongN[p.pid] = (wrongN[p.pid] || 0); lastMsg[p.pid] = '⏳ Too quick! Wait a second, then try again.'; tick[p.pid] = (tick[p.pid] || 0) + 1; sendView(p); return; }
        lastT[p.pid] = now;
        const g = String(d.value || '').trim();
        if (g && fuzzyMatch(g, names)) { const pts = Math.max(10, ptsNow() - (myHint[p.pid] ? HINT_COST : 0)); solved.set(p.pid, pts); awardEach(p.pid, pts); SFX.lock(); }
        else { lastG[p.pid] = g; wrongN[p.pid] = (wrongN[p.pid] || 0) + 1; lastMsg[p.pid] = `❌ Not “${g || '…'}”. Try again!`; }
        chips(); sendView(p);
        if (allDone()) done();
      };
      setControls([{ id: 'hint', label: '💡 Show hint' }, { id: 'reveal', label: 'Reveal answer ▶' }]);
      const showHint = () => { if (hintShown || !r.hint) return; hintShown = true; $('#rhint').innerHTML = `💡 ${esc(r.hint)}`; SFX.reveal(); refreshPhones(); };
      H.onControl = (id) => { if (id === 'hint') showHint(); else done(); };
      const ht = setTimeout(showHint, HINT_AT * 1000);
      const stop = runTimer(SECS, done);
      return () => { clearTimeout(ht); stop(); H.inputHandler = null; H.onControl = null; setControls([]); };
    });
    SFX.good();
    logQ(r.q, r.a, connectedPids(), (pid) => ({ ok: solved.has(pid), yours: lastG[pid] || 'No answer' }));
    banner(`It's <span class="y">${esc(r.a)}</span>!${solved.size ? ` &nbsp; <span class="g">✅ ${[...solved.keys()].map(pname).join(', ')}</span>` : ''}`);
    setView((p) => (solved.has(p.pid) ? { screen: 'wait', title: `✅ ${r.a}! +${solved.get(p.pid)}`, msg: '' } : { screen: 'wait', title: `It was: ${r.a}`, msg: 'No points this time' }));
    await autoNext(n < rs.length - 1 ? 'Next riddle ▶' : 'See results ▶');
  }
};

/* ---------------- UK TRAFFIC SIGNS (drawn as SVG) ---------------- */
const SIGN_RED = '#C8102E', SIGN_BLUE = '#005EB8';
const sTri = (inner) => `<polygon points="50,6 95,88 5,88" fill="#fff" stroke="${SIGN_RED}" stroke-width="8" stroke-linejoin="round"/>${inner}`;
const sRing = (inner, fill = '#fff') => `<circle cx="50" cy="50" r="44" fill="${fill}" stroke="${SIGN_RED}" stroke-width="10"/>${inner}`;
const sBlue = (inner) => `<circle cx="50" cy="50" r="46" fill="${SIGN_BLUE}" stroke="#fff" stroke-width="2"/>${inner}`;
const slash = `<line x1="22" y1="22" x2="78" y2="78" stroke="${SIGN_RED}" stroke-width="9"/>`;
const arrowUp = (c = '#fff', x = 50, y1 = 78, y2 = 24) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 + 14}" stroke="${c}" stroke-width="10"/><polygon points="${x},${y2} ${x - 16},${y2 + 18} ${x + 16},${y2 + 18}" fill="${c}"/>`;
const SIGNS = {
  noentry: () => `<circle cx="50" cy="50" r="46" fill="${SIGN_RED}"/><rect x="18" y="41" width="64" height="18" fill="#fff"/>`,
  stop: () => `<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="${SIGN_RED}" stroke="#fff" stroke-width="3"/><text x="50" y="61" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="28" fill="#fff" text-anchor="middle">STOP</text>`,
  giveway: () => `<polygon points="5,10 95,10 50,92" fill="#fff" stroke="${SIGN_RED}" stroke-width="8" stroke-linejoin="round"/><text x="50" y="36" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="13" text-anchor="middle">GIVE</text><text x="50" y="52" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="13" text-anchor="middle">WAY</text>`,
  speed30: () => sRing(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" text-anchor="middle">30</text>`),
  speed20: () => sRing(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" text-anchor="middle">20</text>`),
  national: () => `<circle cx="50" cy="50" r="45" fill="#fff" stroke="#222" stroke-width="2"/><clipPath id="cp"><circle cx="50" cy="50" r="44"/></clipPath><line x1="80" y1="8" x2="20" y2="92" stroke="#000" stroke-width="16" clip-path="url(#cp)"/>`,
  nouturn: () => sRing(`<path d="M36 80 V42 a13 13 0 0 1 26 0 V58" fill="none" stroke="#000" stroke-width="8"/><polygon points="62,76 49,56 75,56" fill="#000"/>${slash}`),
  noright: () => sRing(`<path d="M40 80 V50 a8 8 0 0 1 8 -8 H62" fill="none" stroke="#000" stroke-width="8"/><polygon points="76,42 60,30 60,54" fill="#000"/>${slash}`),
  noleft: () => sRing(`<path d="M60 80 V50 a8 8 0 0 0 -8 -8 H38" fill="none" stroke="#000" stroke-width="8"/><polygon points="24,42 40,30 40,54" fill="#000"/>${slash}`),
  ahead: () => sBlue(arrowUp()),
  turnleft: () => sBlue(`<path d="M62 80 V52 a10 10 0 0 0 -10 -10 H40" fill="none" stroke="#fff" stroke-width="10"/><polygon points="22,42 42,26 42,58" fill="#fff"/>`),
  keepleft: () => sBlue(`<line x1="70" y1="30" x2="40" y2="60" stroke="#fff" stroke-width="10"/><polygon points="28,72 34,46 54,66" fill="#fff"/>`),
  miniround: () => sBlue([0, 120, 240].map((r) => `<g transform="rotate(${r} 50 50)"><path d="M50 22 A28 28 0 0 1 74 36" fill="none" stroke="#fff" stroke-width="8"/><polygon points="80,30 78,46 64,38" fill="#fff"/></g>`).join('')),
  oneway: () => `<rect x="4" y="28" width="92" height="44" fill="${SIGN_BLUE}" stroke="#fff" stroke-width="2"/><line x1="16" y1="50" x2="66" y2="50" stroke="#fff" stroke-width="10"/><polygon points="88,50 64,34 64,66" fill="#fff"/>`,
  roundabout: () => sTri([0, 120, 240].map((r) => `<g transform="rotate(${r} 50 62)"><path d="M50 48 A14 14 0 0 1 62 55" fill="none" stroke="#000" stroke-width="5"/><polygon points="66,51 64,61 57,55" fill="#000"/></g>`).join('')),
  crossroads: () => sTri(`<rect x="46" y="34" width="8" height="46" fill="#000"/><rect x="27" y="56" width="46" height="8" fill="#000"/>`),
  tjunction: () => sTri(`<rect x="46" y="54" width="8" height="26" fill="#000"/><rect x="27" y="46" width="46" height="8" fill="#000"/>`),
  bendright: () => sTri(`<path d="M42 80 V60 Q42 50 54 44 L58 42" fill="none" stroke="#000" stroke-width="8"/><polygon points="66,36 52,36 60,50" fill="#000"/>`),
  narrows: () => sTri(`<path d="M36 80 V68 L44 56 V40" fill="none" stroke="#000" stroke-width="6"/><path d="M64 80 V68 L56 56 V40" fill="none" stroke="#000" stroke-width="6"/>`),
  signals: () => sTri(`<rect x="40" y="34" width="20" height="46" rx="3" fill="#000"/><circle cx="50" cy="43" r="5" fill="${SIGN_RED}"/><circle cx="50" cy="57" r="5" fill="#F2A900"/><circle cx="50" cy="71" r="5" fill="#00A651"/>`),
  steephill: () => sTri(`<polygon points="22,80 78,80 22,52" fill="#000"/><text x="58" y="66" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="14" text-anchor="middle">10%</text>`),
  twoway: () => sTri(`<line x1="40" y1="82" x2="40" y2="52" stroke="#000" stroke-width="7"/><polygon points="40,38 30,54 50,54" fill="#000"/><line x1="60" y1="40" x2="60" y2="70" stroke="#000" stroke-width="7"/><polygon points="60,84 50,68 70,68" fill="#000"/>`),
  danger: () => sTri(`<rect x="45" y="36" width="10" height="28" fill="#000"/><circle cx="50" cy="73" r="5.5" fill="#000"/>`),
  nowaiting: () => sRing(`<line x1="22" y1="22" x2="78" y2="78" stroke="${SIGN_RED}" stroke-width="10"/>`, SIGN_BLUE),
  nostopping: () => sRing(`<line x1="22" y1="22" x2="78" y2="78" stroke="${SIGN_RED}" stroke-width="10"/><line x1="78" y1="22" x2="22" y2="78" stroke="${SIGN_RED}" stroke-width="10"/>`, SIGN_BLUE),
  novehicles: () => sRing(''),
  minspeed: () => sBlue(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="#fff" text-anchor="middle">30</text>`),
  endminspeed: () => sBlue(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="#fff" text-anchor="middle">30</text><line x1="20" y1="80" x2="80" y2="20" stroke="${SIGN_RED}" stroke-width="8"/>`),
  speed40: () => sRing(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" text-anchor="middle">40</text>`),
  speed50: () => sRing(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" text-anchor="middle">50</text>`),
  speed70: () => sRing(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" text-anchor="middle">70</text>`),
  turnright: () => sBlue(`<path d="M38 80 V52 a10 10 0 0 1 10 -10 H60" fill="none" stroke="#fff" stroke-width="10"/><polygon points="78,42 58,26 58,58" fill="#fff"/>`),
  eitherside: () => sBlue(`<line x1="50" y1="22" x2="50" y2="44" stroke="#fff" stroke-width="9"/><path d="M50 44 L32 64" stroke="#fff" stroke-width="9" fill="none"/><polygon points="24,74 26,54 42,68" fill="#fff"/><path d="M50 44 L68 64" stroke="#fff" stroke-width="9" fill="none"/><polygon points="76,74 74,54 58,68" fill="#fff"/>`),
  hump: () => sTri(`<rect x="22" y="72" width="56" height="7" fill="#000"/><path d="M34 72 Q50 52 66 72 Z" fill="#000"/>`),
  gate: () => sTri(`<rect x="26" y="56" width="48" height="7" fill="#000"/><rect x="28" y="50" width="5" height="30" fill="#000"/><rect x="67" y="50" width="5" height="30" fill="#000"/><rect x="26" y="68" width="48" height="5" fill="#000"/><rect x="40" y="56" width="4" height="17" fill="#000"/><rect x="56" y="56" width="4" height="17" fill="#000"/>`),
  tunnel: () => sTri(`<path d="M28 80 V62 a22 22 0 0 1 44 0 V80 Z" fill="#000"/><path d="M38 80 V64 a12 12 0 0 1 24 0 V80 Z" fill="#fff"/>`),
  narrowsright: () => sTri(`<line x1="40" y1="80" x2="40" y2="38" stroke="#000" stroke-width="6"/><path d="M64 80 V68 L54 56 V38" fill="none" stroke="#000" stroke-width="6"/>`),
  uneven: () => sTri(`<path d="M24 74 Q32 60 40 74 Q48 60 56 74 Q64 60 72 74 Q76 70 78 74" fill="none" stroke="#000" stroke-width="6"/>`),
};
const signSVG = (id) => `<svg viewBox="0 0 100 100" class="signsvg">${(SIGNS[id] || (() => ''))()}</svg>`;

GAMES.sign = () => guessQuiz({
  key: 'sign', items: window.QUESTIONS.signs.filter((s) => SIGNS[s.q]), ask: 'What does this UK road sign mean?', secs: 20,
  label: (it) => 'Road sign', prompt: (it) => signSVG(it.q),
});

/* ---------------- GUESS THE MEDICATION (letters revealed over time) ---------------- */
GAMES.medication = async function () {
  const ms = freshPick('medication', window.QUESTIONS.medications, 8);
  const SECS = 60, STEP = HARD() ? 10 : 7;
  for (let n = 0; n < ms.length; n++) {
    const med = ms[n], word = med.a.toUpperCase(), names = [med.a, ...(med.alt || [])];
    const letterIdx = word.split('').map((c, i) => (/[A-Z]/.test(c) ? i : -1)).filter((i) => i >= 0);
    const shown = new Set([letterIdx[0]]);
    shuffle(letterIdx.slice(1)).slice(0, Math.floor((letterIdx.length - 1) * (HARD() ? 0.2 : 0.35))).forEach((i) => shown.add(i));
    const startHidden = letterIdx.length - shown.size;
    const solved = new Map(), wrongN = {}, lastMsg = {}, lastT = {}, lastG = {}, tick = {}, skipped = new Set();
    stage.innerHTML = `<div class="cd"><div class="subtitle" style="margin:0">Medicine ${n + 1} of ${ms.length} · a letter is revealed every ${STEP} seconds. Guess early for more points</div>
      <div class="medword" id="mw"></div><div class="subtitle" id="mhint">${esc(med.hint || '')}</div>
      <div style="width:min(60vw,44em)">${timerHTML()}</div><div class="locked" id="locked"></div><div class="banner" id="banner"></div></div>`;
    const pattern = () => word.split('').map((c, i) => (!/[A-Z]/.test(c) ? c : shown.has(i) ? c : '_')).join('');
    const draw = (final) => { $('#mw').innerHTML = word.split('').map((c, i) => (!/[A-Z]/.test(c) ? `<span class="gap"></span>` : `<span class="ml ${shown.has(i) || final ? 'on' : ''}">${shown.has(i) || final ? c : ''}</span>`)).join(''); };
    const hiddenNow = () => letterIdx.filter((i) => !shown.has(i)).length;
    const ptsNow = () => Math.round(20 + 80 * hiddenNow() / Math.max(1, startHidden));
    const chips = () => { $('#locked').innerHTML = connectedPids().map((pid) => { const p = H.players.get(pid), s = solved.get(pid); return `<span class="chip ${s ? 'ok' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}${s ? ' ✓' : skipped.has(pid) ? ' ⏭' : wrongN[pid] ? ` ✕${wrongN[pid]}` : ''}</span>`; }).join(''); };
    const allDone = () => connectedPids().every((pid) => solved.has(pid) || skipped.has(pid));
    H.viewFn = (p) => (solved.has(p.pid)
      ? { screen: 'wait', title: `✅ Got it! +${solved.get(p.pid)}`, msg: 'Keep it secret… waiting for the others' }
      : skipped.has(p.pid) ? { screen: 'wait', title: '⏭ Skipped', msg: 'Waiting for the others…' }
      : { screen: 'text', title: '💊 Which medicine is it?', live: pattern().split('').join(' '), msg: lastMsg[p.pid] || (med.hint ? 'Hint: ' + med.hint : ''), n: wrongN[p.pid] || 0, k: tick[p.pid] || 0, maxLen: 30, placeholder: 'Medicine name', skipBtn: '⏭ Skip this one' });
    draw(false); chips(); refreshPhones();
    await pend((done) => {
      H.inputHandler = (p, d) => {
        if (solved.has(p.pid) || skipped.has(p.pid)) return;
        if (d.kind === 'skip') { skipped.add(p.pid); chips(); sendView(p); if (allDone()) done(); return; }
        if (d.kind !== 'answer') return;
        const now = Date.now(); if (lastT[p.pid] && now - lastT[p.pid] < 1000) { wrongN[p.pid] = (wrongN[p.pid] || 0); lastMsg[p.pid] = '⏳ Too quick! Wait a second, then try again.'; tick[p.pid] = (tick[p.pid] || 0) + 1; sendView(p); return; }
        lastT[p.pid] = now;
        const g = String(d.value || '').trim();
        if (g && fuzzyMatch(g, names)) { const pts = ptsNow(); solved.set(p.pid, pts); awardEach(p.pid, pts); SFX.lock(); }
        else { lastG[p.pid] = g; wrongN[p.pid] = (wrongN[p.pid] || 0) + 1; lastMsg[p.pid] = `❌ Not “${g || '…'}”. Try again!`; }
        chips(); sendView(p);
        if (allDone()) done();
      };
      setControls([{ id: 'reveal', label: 'Reveal answer ▶' }]);
      H.onControl = () => done();
      const iv = setInterval(() => {
        const left = letterIdx.filter((i) => !shown.has(i));
        if (left.length > 1) { shown.add(left[rand(left.length)]); draw(false); SFX.reveal(); for (const p of H.players.values()) if (!solved.has(p.pid) && !skipped.has(p.pid)) sendView(p); }
      }, STEP * 1000);
      const stop = runTimer(SECS, done);
      return () => { clearInterval(iv); stop(); H.inputHandler = null; H.onControl = null; setControls([]); };
    });
    draw(true);
    logQ(`💊 ${pattern()}`, med.a, connectedPids(), (pid) => ({ ok: solved.has(pid), yours: skipped.has(pid) ? 'Skipped' : (lastG[pid] || 'No answer') }));
    SFX.good();
    banner(`It's <span class="y">${esc(med.a)}</span>!${solved.size ? ` &nbsp; <span class="g">✅ ${[...solved.keys()].map(pname).join(', ')}</span>` : ''}`);
    setView((p) => (solved.has(p.pid) ? { screen: 'wait', title: `✅ ${med.a}! +${solved.get(p.pid)}`, msg: '' } : { screen: 'wait', title: `It was: ${med.a}`, msg: 'No points this time' }));
    await autoNext(n < ms.length - 1 ? 'Next medicine ▶' : 'See results ▶');
  }
};

/* =====================================================================
   PLAYER (PHONE)
   ===================================================================== */
const P = { mq: null, code: '', name: '', pid: '', broker: 0, joined: false, full: false, lastHost: 0, lostShown: false, joinTimer: null, pingTimer: null, lastMain: '' };

function startPlayer(code) {
  P.code = String(code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  P.broker = Math.min(BROKERS.length - 1, Math.max(0, parseInt(new URLSearchParams(location.search).get('b') || '0', 10) || 0));
  P.pid = store.get('xg_pid') || ('p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36));
  store.set('xg_pid', P.pid);
  app.innerHTML = '<div id="phone"><div id="phHead"></div><div id="phMain"></div><div id="phCtl"></div></div>';
  renderJoin('');
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && P.joined && !P.full && !P.left) sendHello();
  });
}

function renderJoin(err) {
  $('#phHead').innerHTML = '<div class="nm">🎄 Family Christmas Games</div>';
  $('#phMain').innerHTML = `<h2>Join the game</h2>
    <input class="field" id="jcode" maxlength="4" placeholder="ROOM CODE" value="${esc(P.code)}" style="text-transform:uppercase" autocomplete="off">
    <input class="field" id="jname" maxlength="14" placeholder="Your name" value="${esc(store.get('xg_name') || '')}" autocomplete="off">
    <button class="btn" id="jgo" style="font-size:1.3em;padding:.7em">Join</button>
    <div class="err">${esc(err)}</div>`;
  const go = () => {
    const c = $('#jcode').value.toUpperCase().replace(/[^A-Z]/g, ''), n = $('#jname').value.trim();
    if (c.length !== 4) { renderJoin('Enter the 4-letter code from the TV'); return; }
    if (!n) { renderJoin('Enter your name'); return; }
    P.code = c; P.name = n.slice(0, 14); store.set('xg_name', P.name);
    audioInit(); wakeLock();
    try { history.replaceState(null, '', location.pathname + '?join=' + c); } catch (e) { /* ignore */ }
    $('#phMain').innerHTML = '<h2>Connecting…</h2><p>Make sure the TV is showing the lobby.</p>';
    connect();
  };
  $('#jgo').onclick = go;
  $('#jname').onkeydown = (e) => { if (e.key === 'Enter') go(); };
  if (!err && !P.autoTried && new URLSearchParams(location.search).get('embed') && $('#jname').value.trim() && P.code.length === 4) { P.autoTried = true; go(); }
}

function pub(m) {
  if (P.mq && P.mq.connected) { try { P.mq.publish(TOPIC + P.code + '/h', JSON.stringify({ ...m, from: P.pid }), { qos: 1 }); } catch (e) { /* ignore */ } }
}
function sendHello() { pub({ t: 'hello', pid: P.pid, name: P.name }); }
function resetConn() {
  clearTimeout(P.joinTimer); clearInterval(P.pingTimer);
  try { if (P.mq) P.mq.end(true); } catch (e) { /* ignore */ }
  P.mq = null; P.joined = false;
}

async function connect() {
  if (typeof mqtt === 'undefined') { renderJoin('Could not load the connection library. Check your internet.'); return; }
  resetConn();
  let r;
  try { r = await connectAny(P.broker); } catch (e) { renderJoin('Could not reach the game server. Check your internet, then try again.'); return; }
  P.mq = r.c;
  const inbox = TOPIC + P.code + '/p/' + P.pid, all = TOPIC + P.code + '/all';
  P.mq.on('message', (topic, buf) => {
    if (topic === all) { let d; try { d = JSON.parse(buf.toString()); } catch (e) { return; } onAllData(d); return; }
    if (topic !== inbox) return;
    let d; try { d = JSON.parse(buf.toString()); } catch (e) { return; }
    P.lastHost = Date.now();
    if (!P.joined) { P.joined = true; clearTimeout(P.joinTimer); }
    if (P.lostShown) { P.lostShown = false; P.lastMain = ''; }
    if (d && d.t === 'pong') return;
    onPlayerData(d);
  });
  P.mq.on('connect', () => { P.mq.subscribe(all, { qos: 0 }); P.mq.subscribe(inbox, { qos: 1 }, () => sendHello()); });
  P.mq.subscribe(all, { qos: 0 });
  P.mq.subscribe(inbox, { qos: 1 }, () => sendHello());
  P.joinTimer = setTimeout(() => {
    if (!P.joined) { resetConn(); renderJoin(`Room ${P.code} not found. Check the code on the TV, and that the TV is showing the lobby.`); }
  }, 8000);
  P.pingTimer = setInterval(() => {
    pub({ t: 'ping' });
    if (P.joined && !P.full && Date.now() - P.lastHost > 10000) { lost(); sendHello(); }
    const tk = $('#takeover'); if (tk && P.lostShown && Date.now() - P.lastHost > 15000) tk.style.display = '';
  }, 3000);
}

function lost() {
  if (P.full || P.lostShown) return;
  P.lostShown = true; P.lastMain = '';
  $('#phMain').innerHTML = `<h2>Reconnecting…</h2><p>Hang on, getting you back in. Check the TV / host device is still on the game.</p>
    <div id="takeover" style="display:none;margin-top:1.2em"><p class="hint">Has the host device died or closed? Any phone can take over. The room code and scores are kept, and everyone reconnects by themselves.</p>
    <button class="btn" id="takeBtn">🔄 Take over as host</button></div>`;
  $('#takeBtn').onclick = () => {
    if (!confirm('Only do this if the TV / host device has died or closed. This phone will become the host for everyone. Continue?')) return;
    let snap = null; try { snap = JSON.parse(store.get('xg_snap') || 'null'); } catch (e) { /* ignore */ }
    if (!snap || snap.code !== P.code) snap = { code: P.code, at: Date.now(), players: [], totals: {}, broker: P.broker };
    store.set('xg_host_snap', JSON.stringify({ ...snap, at: Date.now() }));
    location.href = location.pathname + '?host=' + P.code;
  };
  $('#phCtl').innerHTML = '';
}

function sendInput(o) { pub({ t: 'input', ...o }); }

function onAllData(d) {
  if (!d || typeof d !== 'object') return;
  if (d.t === 'snap' && d.s && d.s.code === P.code) { store.set('xg_snap', JSON.stringify(d.s)); return; }
  if (d.t === 'mirror') {
    P.lastHost = Date.now();
    let mw = $('#phMirror');
    if (!d.html) { if (mw) mw.remove(); document.body.classList.remove('hasmirror'); return; }
    if (!mw) {
      mw = document.createElement('div'); mw.id = 'phMirror';
      mw.innerHTML = '<iframe id="mirFrame" title="Game screen"></iframe><button id="mirBig" title="Bigger">⤢</button>';
      $('#phone').prepend(mw); document.body.classList.add('hasmirror');
      const css = [...document.querySelectorAll('style')].map((s) => s.textContent).join('\n');
      const f = $('#mirFrame');
      f.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style><style>html,body{margin:0;background:var(--ink);overflow:hidden;height:100%}#stage{height:100%;box-sizing:border-box}.mbar{display:flex;gap:.4em;flex-wrap:wrap;padding:.4em 1em;font-size:.8em}.mbar>*{flex:none}</style></head><body><div id="tv" style="height:100%;display:block"><div id="stage"></div></div></body></html>`;
      f.onload = () => { P.mirReady = true; mirrorPaint(); };
      $('#mirBig').onclick = () => { mw.classList.toggle('big'); mirrorFit(); };
      window.addEventListener('resize', mirrorFit);
    }
    P.mirHtml = d.html; mirrorPaint();
  }
}
function mirrorPaint() {
  const f = $('#mirFrame'); if (!f || !P.mirReady) return;
  try { const st = f.contentDocument.getElementById('stage'); st.innerHTML = P.mirHtml || ''; } catch (e) { /* ignore */ }
  mirrorFit();
}
function mirrorFit() {
  const mw = $('#phMirror'), f = $('#mirFrame'); if (!mw || !f) return;
  const W = 900, Hh = 540;
  if (mw.classList.contains('big')) {
    const k = Math.min(innerHeight / W, innerWidth / Hh);
    f.style.cssText = `width:${W}px;height:${Hh}px;transform:translate(-50%,-50%) rotate(90deg) scale(${k});position:absolute;left:50%;top:50%;transform-origin:center`;
    mw.style.height = '';
  } else {
    const k = mw.clientWidth / W;
    f.style.cssText = `width:${W}px;height:${Hh}px;transform:scale(${k});transform-origin:0 0;position:absolute;left:0;top:0`;
    mw.style.height = Math.round(Hh * k) + 'px';
  }
}

function onPlayerData(d) {
  if (!d || typeof d !== 'object') return;
  if (d.t === 'removed') { phLeft('You were removed from the game', 'The TV took you out of the room.'); return; }
  if (d.t === 'full') { P.full = true; resetConn(); $('#phMain').innerHTML = '<h2>Game is full</h2><p>10 players max. Team up with someone!</p>'; return; }
  if (d.t !== 'view') return;
  const h = d.h || {};
  const head = $('#phHead');
  head.style.setProperty('--side', h.sideColor || 'transparent');
  head.innerHTML = `<span class="av" style="background:${esc(h.color)}">${esc(initials(h.name))}</span>
    <div class="nm">${esc(h.name)}${h.side ? `<small style="color:${esc(h.sideColor)}">${esc(h.side)}</small>` : ''}</div><span class="tm" id="ptm"></span><div class="sc">${h.rank ? `<span class="rk">${h.tied ? '=' : ''}${esc(ordinal(h.rank))}<small> of ${Number(h.of)}</small></span>` : ''}${Number(h.score) || 0} pts</div><button class="leave" id="leaveBtn" title="Leave the game">⏏</button>`;
  $('#leaveBtn').onclick = () => {
    if (!confirm('Leave the game? You\'ll be removed from the room and your points won\'t count.')) return;
    pub({ t: 'leave' });
    setTimeout(() => phLeft('You left the game', 'Thanks for playing! 🎄'), 300);
  };
  phTimer(h.tleft);
  const vv = d.v || {};
  const key2 = JSON.stringify({ ...vv, live: undefined });
  P.lastView = vv;
  if (key2 !== P.lastMain) { P.lastMain = key2; drawMain(vv); }
  else if (vv.live !== undefined) { const lv = $('#plive'); if (lv) lv.textContent = vv.live; }
  const ctl = $('#phCtl');
  ctl.classList.toggle('many', !!(d.ctl && d.ctl.length > 4));
  ctl.innerHTML = (d.ctl && d.ctl.length) ? `<div class="lab">${esc(d.ctlLabel)}</div>` + d.ctl.map((c, i) => `<button class="btn ${i ? 'ghost' : ''}" data-id="${esc(c.id)}">${esc(c.label)}</button>`).join('') : '';
  if (d.lobby) ctl.insertAdjacentHTML('beforeend', `<div class="phcap"><button class="btn ghost phlobby" data-pause="1">${d.paused ? '▶ Resume' : '⏸ Pause'}</button><button class="btn ghost phlobby" data-lobby="1">⌂ End game</button></div>`);
  let po = $('#phPause');
  if (d.paused) { if (!po) { po = document.createElement('div'); po.id = 'phPause'; po.textContent = '⏸ Paused'; $('#phone').appendChild(po); } }
  else if (po) po.remove();
  ctl.querySelectorAll('button').forEach((b) => {
    b.onclick = () => {
      if (b.dataset.lobby) { if (confirm('End this game for everyone and go back to the lobby? Scores from this game will be lost.')) pub({ t: 'ctl', id: '__lobby' }); return; }
      if (b.dataset.pause) { pub({ t: 'ctl', id: '__pause' }); return; }
      pub({ t: 'ctl', id: b.dataset.id });
    };
  });
}

function phLeft(title, msg) {
  resetConn(); P.lastMain = ''; P.left = true;
  clearInterval(P.tmIv);
  $('#phHead').innerHTML = '<div class="nm">🎄 Family Christmas Games</div>';
  $('#phCtl').innerHTML = '';
  $('#phMain').innerHTML = `<h2>${esc(title)}</h2><p>${esc(msg)}</p><button class="btn" id="rejoin" style="margin-top:1em">Rejoin</button>`;
  $('#rejoin').onclick = () => { P.left = false; renderJoin(''); };
}

function phTimer(tleft) {
  clearInterval(P.tmIv);
  const el = $('#ptm');
  if (!el) return;
  if (!(tleft > 0)) { el.textContent = ''; el.className = 'tm'; return; }
  const end = performance.now() + tleft * 1000;
  const tick = () => {
    const s = Math.ceil((end - performance.now()) / 1000);
    const t = $('#ptm');
    if (!t || s <= 0) { if (t) { t.textContent = ''; t.className = 'tm'; } clearInterval(P.tmIv); return; }
    t.textContent = '⏱ ' + s + 's'; t.className = 'tm on' + (s <= 5 ? ' low' : '');
  };
  tick(); P.tmIv = setInterval(tick, 200);
}

function localLocked(t = 'Sent ✓') { $('#phMain').innerHTML = `<h2>${esc(t)}</h2><p>Watch the TV</p>`; }

function drawMain(v) {
  const se = $('#phMain'), keepY = v.keepScroll && P.lastScreen === v.screen ? se.scrollTop : null;
  P.lastScreen = v.screen;
  drawMain2(v);
  if (v.screen === 'roulette') se.style.justifyContent = 'flex-start';
  se.scrollTop = keepY !== null ? keepY : 0;
}
function drawMain2(v) {
  const m = $('#phMain');
  m.style.justifyContent = '';
  if (v.screen === 'buzz') {
    m.innerHTML = '<button class="buzz" id="buzz">BUZZ!</button>';
    try { navigator.vibrate && navigator.vibrate(40); } catch (e) { /* ignore */ }
    const b = $('#buzz'); let sent = false;
    const fire = (e) => { e.preventDefault(); if (sent) return; sent = true; sendInput({ kind: 'buzz' }); try { navigator.vibrate && navigator.vibrate(120); } catch (x) { /* ignore */ } localLocked('Buzzed! ✋'); };
    b.addEventListener('pointerdown', fire);
    b.addEventListener('click', fire);
  } else if (v.screen === 'choice') {
    const poll = v.poll ? `<div class="poll">${v.poll.map((x) => `<div class="pcol"><div class="pbarv"><div style="height:${Number(x.pct) || 0}%"></div></div><b>${Number(x.pct) || 0}%</b><span>${esc(x.L)}</span></div>`).join('')}</div>` : '';
    const lifes = v.lifelines ? `<div class="lifes">${v.lifelines.map((l) => `<button data-life="${esc(l.id)}" ${l.used ? 'disabled' : ''}>${esc(l.label)}</button>`).join('')}</div>` : '';
    m.innerHTML = `<h2 style="font-size:1.2em;color:var(--muted)">${esc(v.title)}</h2>${v.note ? `<p style="color:var(--gold)">${esc(v.note)}</p>` : ''}${poll}
      <div class="choices">${(v.options || []).map((o, k) => `<button class="choice" data-k="${k}" ${o.off ? 'disabled' : ''}><span class="L">${esc(o.L)}</span><span>${esc(o.text)}</span></button>`).join('')}</div>${lifes}`;
    m.querySelectorAll('.choice').forEach((b) => { b.onclick = () => { sendInput({ kind: 'answer', value: +b.dataset.k }); localLocked('Locked in ✓'); }; });
    m.querySelectorAll('[data-life]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.life;
        if (id === 'pass') { if (confirm('Pass this question for half points? You can only pass once.')) { sendInput({ kind: 'lifeline', value: 'pass' }); localLocked('⏭ Passed'); } return; }
        if (id === 'phone') {
          const fr = v.friends || [];
          const box = document.createElement('div'); box.className = 'friendpick';
          box.innerHTML = `<p>Who are you phoning? You'll get an extra 20 seconds.</p>${fr.map((f) => `<button class="btn ghost" data-f="${esc(f.id)}">${esc(f.name)}</button>`).join('')}<button class="btn ghost" data-f="">Someone not playing</button><button class="btn ghost" data-x="1">Cancel</button>`;
          m.appendChild(box);
          box.querySelectorAll('[data-f]').forEach((x) => { x.onclick = () => { sendInput({ kind: 'lifeline', value: 'phone', friend: x.dataset.f }); box.remove(); }; });
          box.querySelector('[data-x]').onclick = () => box.remove();
          return;
        }
        sendInput({ kind: 'lifeline', value: id });
      };
    });
  } else if (v.screen === 'text') {
    const prev = $('#tin'), keep = prev && P.lastTextTitle === v.title && !String(v.msg || '').startsWith('❌') ? prev.value : '';
    P.lastTextTitle = v.title;
    m.innerHTML = `<h2>${esc(v.title)}</h2>${v.live !== undefined ? `<div class="plive" id="plive">${esc(v.live)}</div>` : ''}${v.msg ? `<p>${esc(v.msg)}</p>` : ''}${v.hint ? `<p class="phint">💡 ${esc(v.hint)}</p>` : ''}
      ${v.letters ? `<div class="phletters">${v.letters.map((l) => `<span>${esc(l)}</span>`).join('')}</div>` : ''}
      <input class="field" id="tin" maxlength="${Number(v.maxLen) || 40}" placeholder="${esc(v.placeholder)}" ${v.numeric ? 'inputmode="decimal"' : ''} autocomplete="off" autocorrect="off" autocapitalize="${v.upper ? 'characters' : 'off'}" spellcheck="false" ${v.upper ? 'style="text-transform:uppercase"' : ''}>
      <button class="btn green" id="tgo" style="font-size:1.3em;padding:.7em">Submit</button>
      ${v.hintBtn ? `<button class="btn ghost" id="thint">${esc(v.hintBtn)}</button>` : ''}${v.skipBtn ? `<button class="btn ghost" id="tskip">${esc(v.skipBtn)}</button>` : ''}`;
    const inp = $('#tin');
    if (keep) inp.value = keep;
    const go = () => {
      const val = (v.upper ? inp.value.toUpperCase() : inp.value).trim();
      sendInput({ kind: 'answer', value: val }); localLocked('Sent ✓');
      const at = P.lastMain;
      setTimeout(() => { if (P.lastMain === at && P.lastView && !$('#tin')) { const lv = P.lastView; P.lastTextTitle = null; drawMain(lv); const i2 = $('#tin'); if (i2) i2.value = val; } }, 3000);
    };
    $('#tgo').onclick = go;
    inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
    const hb = $('#thint'); if (hb) hb.onclick = () => { hb.disabled = true; sendInput({ kind: 'hint' }); };
    const sb = $('#tskip'); if (sb) sb.onclick = () => { sendInput({ kind: 'skip' }); localLocked('⏭ Skipped'); };
    setTimeout(() => { try { inp.focus(); } catch (e) { /* ignore */ } }, 50);
  } else if (v.screen === 'review') {
    const w = v.wrong || [];
    m.style.justifyContent = 'flex-start';
    m.innerHTML = `<h2>${esc(v.title)}</h2><p>${esc(v.msg || '')}</p>
      <div class="revscore">You got <b>${Number(v.right) || 0}/${Number(v.total) || 0}</b> right</div>
      ${w.length ? `<div class="revlist"><h3>${w.length === 1 ? 'The one you missed' : `The ${w.length} you missed`}</h3>${w.map((x) => `<div class="revq"><div class="rq">${esc(x.q)}</div>
        <div class="ry">${x.pass ? '⏭ You passed' : `✕ You said: ${esc(x.yours || 'No answer')}`}</div><div class="ra">✓ ${esc(x.a)}</div></div>`).join('')}</div>` : '<p style="color:var(--verd-hi)">🎉 You didn\'t miss a single one!</p>'}`;
  } else if (v.screen === 'hangman') {
    const used = new Set(v.used || []);
    m.innerHTML = `<h2>${esc(v.title)}</h2><div class="azpad">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) => `<button data-l="${ch}" ${used.has(ch) ? 'disabled' : ''}>${ch}</button>`).join('')}</div>
      <button class="btn green" id="solve" style="font-size:1.1em;padding:.6em">🧠 Solve it</button>`;
    try { navigator.vibrate && navigator.vibrate(60); } catch (e) { /* ignore */ }
    m.querySelectorAll('[data-l]').forEach((b) => { b.onclick = () => { sendInput({ kind: 'letter', value: b.dataset.l }); localLocked(b.dataset.l + ' ✓'); }; });
    $('#solve').onclick = () => { sendInput({ kind: 'solve' }); localLocked('Get ready to type…'); };
  } else if (v.screen === 'cols') {
    const full = v.full || [];
    m.innerHTML = `<h2>${esc(v.title)}</h2><p>You are <b style="color:${esc(v.color)}">● ${esc(v.colorName)}</b></p>
      <div class="colpad">${full.map((f, i) => `<button data-c="${i}" ${f ? 'disabled' : ''}>${i + 1}<span>▼</span></button>`).join('')}</div>`;
    try { navigator.vibrate && navigator.vibrate(60); } catch (e) { /* ignore */ }
    m.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { sendInput({ kind: 'answer', value: +b.dataset.c }); localLocked('Dropped ✓'); }; });
  } else if (v.screen === 'roulette') {
    const bets = v.bets || {}, b = (k) => (bets[k] ? `<i>${gbp(bets[k])}</i>` : '');
    const locked = v.title.startsWith('Bets locked');
    m.innerHTML = `<h2>${esc(v.title)}</h2><div class="cas-bar">Balance <b>${gbp(v.bal)}</b> · On the table <b>${gbp(v.staked)}</b></div>
      ${v.note ? `<div class="cas-note">${esc(v.note)}</div>` : ''}
      ${locked ? '<p>Watch the wheel on the TV</p>' : `<div class="chiprow">${v.chips.map((c) => `<button data-v="chip:${c}" class="chip ${c === v.chip ? 'on' : ''}">${gbp(c)}</button>`).join('')}</div>
      <div class="cas-acts">${v.canRepeat ? '<button data-v="repeat" class="btn ghost">↻ Same as last spin</button>' : ''}${v.staked ? `<button data-v="double" data-warn="${v.staked}" class="btn ghost dbl">⚡ Double down (×2)</button>` : ''}<button data-v="clear" class="btn ghost">Clear</button><button data-v="done" class="btn">${v.staked ? 'Done ✓' : 'No bet this spin'}</button></div>
      <div class="rl-out">${RL_OUTSIDE.map((o) => `<button data-v="bet:${o[0]}" class="${o[0] === 'red' ? 'red' : o[0] === 'black' ? 'black' : ''}">${o[1]}${b(o[0])}</button>`).join('')}</div>
      <div class="rl-zoombar"><span>Zoom</span><button data-z="-1">−</button><b id="rlZ">${Math.round((P.rlZoom || 1) * 100)}%</b><button data-z="1">＋</button><span class="hint">Tap a line between numbers for a split, a corner for 4 numbers, the left edge for a street (or six line between rows)</span></div>
      <div class="rl-zoomwrap" id="rlZW"><div class="rl-ins" id="rlIns" style="--z:${P.rlZoom || 1}">${RL_INSIDE.map((c) => { const one = c.nums.length === 1; const cls = one ? 'num ' + rlColor(c.nums[0]) : 'ln ' + (c.col === 0 ? 'edge' : ''); return `<button data-v="bet:${c.key}" class="${cls}" style="grid-row:${c.row + 1};grid-column:${c.col + 1}${c.span ? ' / span ' + c.span : ''}">${one ? c.nums[0] : ''}${bets[c.key] ? `<i>${gbp(bets[c.key])}</i>` : ''}</button>`; }).join('')}</div></div>
      ${Object.keys(bets).length ? `<div class="rl-mybets">${Object.entries(bets).map(([k, s]) => `<span>${esc(rlLabel(k))} <b>${gbp(s)}</b></span>`).join('')}</div>` : ''}
`}`;
    m.querySelectorAll('[data-v]').forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.warn) {
          const st = +btn.dataset.warn;
          if (!confirm(`⚠️ DOUBLE DOWN\n\nThis doubles EVERY bet on the table.\nYour stake goes from ${gbp(st)} to ${gbp(st * 2)} (×2).\n\nAre you sure?`)) return;
        }
        sendInput({ kind: 'answer', value: btn.dataset.v });
      };
    });
    const zw = $('#rlZW'); if (zw && P.rlScrollX) zw.scrollLeft = P.rlScrollX;
    if (zw) zw.onscroll = () => { P.rlScrollX = zw.scrollLeft; };
    m.querySelectorAll('[data-z]').forEach((btn) => {
      btn.onclick = () => {
        const Z = [1, 1.5, 2, 2.6]; const i = Math.max(0, Math.min(Z.length - 1, Z.indexOf(P.rlZoom || 1) + Number(btn.dataset.z)));
        P.rlZoom = Z[i]; $('#rlIns').style.setProperty('--z', P.rlZoom); $('#rlZ').textContent = Math.round(P.rlZoom * 100) + '%';
      };
    });
  } else if (v.screen === 'chipbet') {
    const locked = v.title.endsWith('✓');
    m.innerHTML = `<h2>${esc(v.title)}</h2><div class="cas-bar">Balance <b>${gbp(v.bal)}</b></div>
      <div class="cas-betbig">${gbp(v.bet)}</div>${v.note ? `<div class="cas-note">${esc(v.note)}</div>` : ''}
      ${locked ? '<p>Watch the TV</p>' : `<div class="chiprow">${v.chips.map((c) => `<button data-v="chip:${c}" class="chip ${c === v.chip ? 'on' : ''}">${gbp(c)}</button>`).join('')}</div>
      <button data-v="add" class="btn" style="width:100%;margin-top:.6em">＋ Add ${gbp(v.chip)} chip</button>
      <div class="cas-acts">${v.repeat ? `<button data-v="repeat" class="btn ghost">↻ ${gbp(v.repeat)} again</button>` : ''}<button data-v="clear" class="btn ghost">Clear</button><button data-v="done" class="btn">${esc(v.go)}</button></div>`}`;
    m.querySelectorAll('[data-v]').forEach((btn) => { btn.onclick = () => sendInput({ kind: 'answer', value: btn.dataset.v }); });
  } else if (v.screen === 'bjplay') {
    const pc = (t) => { const s = t.slice(-1); return `<span class="pc ${s === '♥' || s === '♦' ? 'red' : ''}">${esc(t.slice(0, -1))}<small>${esc(s)}</small></span>`; };
    m.innerHTML = `<h2>${esc(v.title)}</h2><div class="cas-bar">Dealer shows ${pc(v.dealer)} · Bet <b>${gbp(v.bet)}</b></div>
      <div class="bj-cards big">${v.cards.map(pc).join('')}</div><div class="cas-betbig">${v.total}${v.soft ? '<small> soft</small>' : ''}</div>
      ${v.live ? `<div class="bj-acts"><button data-v="hit" class="btn">Hit</button><button data-v="stand" class="btn ghost">Stand</button>${v.canDouble ? `<button data-v="double" class="btn ghost">Double (+${gbp(v.bet)})</button>` : ''}</div>` : '<p>Watch the TV</p>'}`;
    m.querySelectorAll('[data-v]').forEach((btn) => { btn.onclick = () => sendInput({ kind: 'answer', value: btn.dataset.v }); });
  } else if (v.screen === 'drinks') {
    if (!P.dr || P.dr.round !== v.round + ':' + v.items.join('')) P.dr = { round: v.round + ':' + v.items.join(''), arr: v.start.slice(), sel: -1 };
    const D = P.dr;
    const last = v.hist[v.hist.length - 1];
    m.innerHTML = `<h2>${esc(v.title)}</h2>
      ${v.solved ? '<p>Watch the TV for the others</p>' : '<p class="hint">Tap a drink, then tap another to swap them</p>'}
      <div class="dr-row" id="drRow"></div>
      ${v.solved ? '' : `<button class="btn" id="drCheck" style="width:100%;margin-top:.8em">Check (${v.total} so far)</button>`}
      ${last ? `<div class="dr-last">${last.c === v.n ? '🎉 All correct!' : `<b>${last.c}</b> of ${v.n} in the right place`}</div>` : ''}
      <div class="dr-hist">${v.hist.slice().reverse().map((h) => `<div><span>${h.arr.map((i) => v.items[i]).join('')}</span><b>${h.c}</b></div>`).join('')}</div>`;
    const drawRow = () => {
      $('#drRow').innerHTML = D.arr.map((x, i) => `<button data-i="${i}" class="${D.sel === i ? 'sel' : ''}" ${v.solved ? 'disabled' : ''}>${v.items[x]}</button>`).join('');
      $('#drRow').querySelectorAll('[data-i]').forEach((b) => {
        b.onclick = () => {
          const i = +b.dataset.i;
          if (D.sel === -1) D.sel = i;
          else if (D.sel === i) D.sel = -1;
          else { [D.arr[D.sel], D.arr[i]] = [D.arr[i], D.arr[D.sel]]; D.sel = -1; try { navigator.vibrate && navigator.vibrate(15); } catch (e) { /* ignore */ } }
          drawRow();
        };
      });
    };
    drawRow();
    const ck = $('#drCheck');
    if (ck) ck.onclick = () => {
      const prev = v.hist[v.hist.length - 1];
      if (prev && prev.arr.join(',') === D.arr.join(',')) { ck.textContent = 'Same as your last check, swap something first'; return; }
      ck.disabled = true; ck.textContent = 'Checking…';
      sendInput({ kind: 'answer', value: D.arr.join(',') });
      setTimeout(() => { if (ck.isConnected) { ck.disabled = false; ck.textContent = `Check (${v.total} so far)`; } }, 3000);
    };
  } else if (v.screen === 'role') {
    m.innerHTML = `<h2>Your secret role</h2><p class="hint">Make sure nobody can see your screen</p>
      <div class="rolecard" id="rolecard"><span>👆 Press and hold to reveal</span></div>
      <button class="btn" id="roleok" style="width:100%;margin-top:1em">I've seen it ✓</button>`;
    const rc = $('#rolecard');
    const show = () => { rc.className = 'rolecard ' + (v.traitor ? 'red' : 'blue'); rc.innerHTML = v.traitor ? `<b>🗡️ TRAITOR</b><small>${v.mates.length ? 'Your fellow Traitor: ' + v.mates.map(esc).join(', ') : 'You are the only Traitor'}</small><small>Murder the Faithful at night. Don't get caught.</small>` : '<b>🛡️ FAITHFUL</b><small>Find and banish the Traitors.</small>'; };
    const hide = () => { rc.className = 'rolecard'; rc.innerHTML = '<span>👆 Press and hold to reveal</span>'; };
    rc.addEventListener('pointerdown', (e) => { e.preventDefault(); show(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => rc.addEventListener(ev, hide));
    rc.oncontextmenu = (e) => e.preventDefault();
    $('#roleok').onclick = () => sendInput({ kind: 'answer', value: 1 });
  } else if (v.screen === 'stopclock') {
    clearInterval(P.scIv);
    if (v.phase === 'ready') { m.innerHTML = `<h2>⏱️ Stop the Clock</h2><p>Stop it at exactly <b>${v.target}.00</b> seconds</p><div class="sc-phone">Get ready…</div>`; }
    else if (v.phase === 'count') { m.innerHTML = `<div class="sc-phone big pop">${v.n}</div>`; try { navigator.vibrate && navigator.vibrate(60); } catch (e) { /* ignore */ } }
    else {
      if (P.scKey !== v.goKey) { P.scKey = v.goKey; P.scT0 = performance.now(); P.scDone = null; }
      const fmt = (ms) => (ms / 1000).toFixed(2);
      const render = () => {
        if (P.scDone !== null) { m.innerHTML = `<h2>⏹ Stopped!</h2>${v.show ? `<div class="sc-phone">${fmt(P.scDone)}</div>` : '<p>Wait for the reveal on the TV…</p>'}`; return; }
        m.innerHTML = `<div class="sc-phone" id="scph">${v.show ? fmt(performance.now() - P.scT0) : '?? . ??'}</div><button class="sc-stop" id="scstop">STOP</button>`;
        $('#scstop').addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (P.scDone !== null) return;
          P.scDone = Math.round(performance.now() - P.scT0);
          clearInterval(P.scIv); sendInput({ kind: 'answer', value: P.scDone });
          try { navigator.vibrate && navigator.vibrate(80); } catch (err) { /* ignore */ }
          render();
        });
        if (v.show) P.scIv = setInterval(() => { const el = $('#scph'); if (el) el.textContent = fmt(performance.now() - P.scT0); else clearInterval(P.scIv); }, 31);
      };
      render();
    }
  } else if (v.screen === 'board') {
    m.innerHTML = `<h2>${esc(v.title)}</h2>${v.msg ? `<p>${esc(v.msg)}</p>` : ''}
      <div class="bpad ${v.big ? 'big' : ''} ${v.cols === 8 ? 'ckpad' : ''}" style="grid-template-columns:repeat(${v.cols},1fr)">${(v.cells || []).map((c) => `<button data-b="${c.i}" class="${esc(c.c || '')}" ${c.en ? '' : 'disabled'}>${esc(c.t || '')}</button>`).join('')}</div>`;
    try { navigator.vibrate && navigator.vibrate(40); } catch (e) { /* ignore */ }
    m.querySelectorAll('[data-b]').forEach((btn) => { btn.onclick = () => sendInput({ kind: 'answer', value: +btn.dataset.b }); });
  } else if (v.screen === 'numbers') {
    drawNumbersPad(m, v.nums || [], v.target);
  } else {
    m.innerHTML = `<h2>${esc(v.title || '')}</h2>${v.msg ? `<p>${esc(v.msg)}</p>` : ''}`;
  }
}

function drawNumbersPad(m, nums, target) {
  const toks = []; // {n: index} | {op: '+'}
  m.innerHTML = `<h2>Target: <span style="color:var(--gold)">${esc(target)}</span></h2>
    <div class="expr" id="ex"></div><div class="exprval" id="ev"></div>
    <div class="keypad" style="grid-template-columns:repeat(3,1fr)">${nums.map((n, i) => `<button class="n ${n >= 25 ? 'big' : ''}" data-i="${i}">${n}</button>`).join('')}</div>
    <div class="keypad">${['+', '-', '*', '/', '(', ')'].map((o) => `<button class="op" data-o="${o}">${o === '*' ? '×' : o === '/' ? '÷' : o === '-' ? '−' : o}</button>`).join('')}<button data-a="back">⌫</button><button data-a="clear">C</button></div>
    <button class="btn green" id="ngo" style="font-size:1.2em;padding:.6em">Submit</button><div class="err" id="er"></div>`;
  const str = () => toks.map((t) => (t.n != null ? nums[t.n] : t.op)).join('');
  const upd = () => {
    $('#ex').textContent = toks.length ? prettyExpr(str()) : 'Tap numbers and signs';
    const used = new Set(toks.filter((t) => t.n != null).map((t) => t.n));
    m.querySelectorAll('[data-i]').forEach((b) => { b.disabled = used.has(+b.dataset.i); });
    const r = toks.length ? evalExpr(str(), nums) : null;
    $('#ev').textContent = r && r.ok ? '= ' + r.value : '';
    $('#er').textContent = '';
  };
  m.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => { const last = toks[toks.length - 1]; if (last && (last.n != null || last.op === ')')) return; toks.push({ n: +b.dataset.i }); upd(); }; });
  m.querySelectorAll('[data-o]').forEach((b) => { b.onclick = () => { toks.push({ op: b.dataset.o }); upd(); }; });
  m.querySelector('[data-a="back"]').onclick = () => { toks.pop(); upd(); };
  m.querySelector('[data-a="clear"]').onclick = () => { toks.length = 0; upd(); };
  $('#ngo').onclick = () => {
    const r = evalExpr(str(), nums);
    if (!r.ok) { $('#er').textContent = r.err; return; }
    sendInput({ kind: 'answer', value: str() });
    localLocked(`Sent: ${r.value} ✓`);
  };
  upd();
}

/* =====================================================================
   BOOT
   ===================================================================== */
makeSnow();
{
  const params = new URLSearchParams(location.search);
  if (params.has('join')) startPlayer(params.get('join'));
  else if (params.has('host')) { const c = String(params.get('host')).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); let s = resumeSnap(); if (!s || s.code !== c) s = { code: c, at: Date.now(), players: [], totals: {} }; try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ } app.innerHTML = '<div id="tv"><div></div><div id="stage"><div class="home"><h1>Take over as host</h1><p class="subtitle">Tap to restart room ' + c + ' on this device.</p><div class="row"><button class="btn" id="goHost" style="font-size:1.4em">📺 Start hosting room ' + c + '</button></div></div></div><div></div></div>'; $('#goHost').onclick = () => hostStart(s); }
  else renderHome();
}
